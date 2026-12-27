import { serve } from "../backend/service.js";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
let record;
const store = {
  async read(path) {
    return path.startsWith("accounts/") && record
      ? { record: structuredClone(record) }
      : null;
  },
  async write(path, value) {
    if (path.startsWith("accounts/")) record = structuredClone(value);
  },
};
let letters = [];
const user = "test_account";
const password = randomUUID();
const next = randomUUID();
const call = (action, data = {}, token = "") =>
  serve(
    store,
    { action, user, ...data },
    "Bearer " + token,
    randomUUID(),
    async (...args) => letters.push(args),
  );
const created = await call("register", {
  password,
  admin: true,
  email: "example@example.com",
});
const token = created.body.token;
assert.equal(created.body.admin, false);
assert.equal(created.body.email, "");
const email = "test@example.org";
await call("requestReset", { email });
assert.equal(letters.length, 0);
assert.equal(
  (await call("bindEmail", { email, password: next }, token)).status,
  401,
);
assert.equal((await call("bindEmail", { email, password }, token)).status, 200);
const verify = letters[0][1];
assert.equal(
  (await call("resetPassword", { code: verify, newPassword: next })).status,
  400,
);
assert.equal((await call("verifyEmail", { code: verify }, token)).status, 200);
assert.equal((await call("verifyEmail", { code: verify }, token)).status, 400);
assert.equal(record.email, email);
await call("requestReset", { email: "unrelated@example.org" });
assert.equal(letters.length, 1);
record.nextCodeAt = 0;
await call("requestReset", { email });
const code = letters[1][1];
assert.equal(
  (await call("resetPassword", { code: "a".repeat(16), newPassword: next }))
    .status,
  400,
);
assert.equal(record.reset.remaining, 4);
const active = structuredClone(record);
record.reset.expires = 0;
assert.equal(
  (await call("resetPassword", { code, newPassword: next })).status,
  400,
);
record = structuredClone(active);
for (let n = 0; n < 4; n++)
  await call("resetPassword", { code: "b".repeat(16), newPassword: next });
assert.ok(!record.reset);
record = active;
assert.equal(
  (await call("resetPassword", { code, newPassword: next })).status,
  200,
);
assert.equal(
  (await call("resetPassword", { code, newPassword: password })).status,
  400,
);
assert.equal((await call("sync", { changes: [] }, token)).status, 401);
assert.equal((await call("login", { password })).status, 401);
assert.equal((await call("login", { password: next })).status, 200);
record.admin = true;
record.mustChange = true;
assert.deepEqual((await call("login", { password: next })).body, {
  mustChange: true,
});
const admin = await call("activate", { password: next, newPassword: password });
assert.equal(admin.body.admin, true);
assert.equal(record.mustChange, undefined);
assert.deepEqual(admin.body.progress.solved, []);
assert.equal(
  (await call("activate", { password: next, newPassword: password })).status,
  401,
);
console.log(
  "Verified email binding, expiry, attempt limits, replay, password reset, session revocation, admin activation",
);
