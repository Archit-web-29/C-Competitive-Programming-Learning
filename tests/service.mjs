import { serve } from "../backend/service.js";
import { Conflict } from "../backend/store.js";
import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
import http from "node:http";

const files = new Map();
const memory = {
  async read(path) {
    return structuredClone(files.get(path));
  },
  async write(path, record, etag) {
    if (files.get(path)?.etag !== etag) throw new Conflict();
    files.set(path, { record: structuredClone(record), etag: randomUUID() });
  },
};
if (process.argv.includes("--browser")) {
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const input = JSON.parse(Buffer.concat(chunks));
    const r =
      input.action === "ready"
        ? { status: 200, body: { ready: true } }
        : await serve(memory, input, req.headers.authorization || "", "test");
    res.writeHead(r.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(r.body));
  });
  server.listen(0, "127.0.0.1", () => console.log(server.address().port));
} else {
  const password = randomUUID();
  const call = (action, props = {}, token = "") =>
    serve(
      memory,
      { user: "first", action, ...props },
      "Bearer " + token,
      "test",
    );
  const first = await call("register", { password });
  const key = first.body.token;
  assert.deepEqual(first.body.progress, { solved: [], saved: [], notes: {} });
  assert.equal((await call("register", { password })).status, 409);
  assert.equal((await call("login", { password: randomUUID() })).status, 401);
  assert.equal((await call("login", { password })).status, 200);
  assert.equal(
    (await call("register", { user: "second", password })).status,
    200,
  );
  assert.equal(
    (await call("sync", { user: "second", changes: [] }, key)).status,
    401,
  );
  assert.equal(
    (await call("sync", { changes: [], revision: 0 }, "x".repeat(64))).status,
    401,
  );
  for (const change of [
    ["notes", 501, "oops"],
    ["notes", 1, "a".repeat(3001)],
    ["__proto__", 2, true],
    ["saved", 1, 42],
  ]) {
    assert.equal(
      (await call("sync", { changes: [change], revision: 0 }, key)).status,
      400,
    );
  }
  const replies = await Promise.all(
    [1, 2].map((id) =>
      call("sync", { changes: [["solved", id, true]], revision: 0 }, key),
    ),
  );
  assert.deepEqual(replies.map((r) => r.status).sort(), [200, 409]);
  assert.equal((await call("logout", {}, key)).status, 200);
  assert.equal((await call("sync", { changes: [] }, key)).status, 401);
  console.log(
    "Registration, sessions, validation, concurrent writes and isolation passed",
  );
}
