import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { Conflict } from "./store.js";
const hash = (value) => createHash("sha256").update(value).digest("hex");
const sender = "ascent-ioi-archit@agentmail.to";
const rejected = {
  status: 400,
  body: { error: "Invalid or expired code. Request a new one if needed." },
};
const limited = {
  status: 429,
  body: { error: "Please wait before requesting a new code." },
};
const ok = { status: 200, body: { ok: true } };
const ttl = 600000;

export function validEmail(email) {
  return (
    typeof email === "string" &&
    email.length <= 254 &&
    /^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(
      email,
    ) &&
    email.split("@")[0].length <= 64
  );
}
export async function deliver(email, code, purpose) {
  const verb =
    purpose === "verify" ? "verify your recovery email" : "reset your password";
  const response = await fetch(
    "https://api.agentmail.to/v0/inboxes/" +
      encodeURIComponent(sender) +
      "/messages/send",
    {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
      headers: {
        Authorization: "Bearer " + process.env.AGENTMAIL_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: [email],
        subject:
          purpose === "verify"
            ? "Verify your Ascent email"
            : "Reset your Ascent password",
        text:
          "Use this code to " +
          verb +
          " on Ascent (architranjan.me).\n\n" +
          code +
          "\n\nIt expires in 10 minutes and works once. Do not share it. If you did not request this, ignore this message.",
      }),
    },
  );
  if (!response.ok)
    throw Error("Email delivery failed (" + response.status + ")");
}
// Enforce a destination-wide limit, even across accounts and function instances.
async function reserve(store, email, now) {
  const path = "limits/" + hash(email) + ".json";
  for (let attempt = 0; attempt < 3; attempt++) {
    const previous = await store.read(path);
    const times = (previous?.record.times || []).filter(
      (t) => t > now - 3600000,
    );
    if (times.length >= 6 || times.at(-1) > now - 60000) return false;
    try {
      await store.write(path, { times: [...times, now] }, previous?.etag);
      return true;
    } catch (error) {
      if (!(error instanceof Conflict)) throw error;
    }
  }
  return false;
}
export async function issue({
  store,
  account,
  save,
  email,
  purpose,
  now,
  session,
  send,
}) {
  if (account.nextCodeAt > now || !(await reserve(store, email, now)))
    return limited;
  const code = randomBytes(8).toString("hex").toUpperCase();
  account[purpose] = {
    digest: hash(code),
    email,
    expires: now + ttl,
    remaining: 5,
    session,
  };
  account.nextCodeAt = now + 60000;
  await save();
  await send(email, code, purpose);
  return ok;
}
export async function consume({
  account,
  save,
  code,
  now,
  purpose,
  session,
  change,
}) {
  const challenge = account?.[purpose];
  if (
    !challenge ||
    challenge.expires <= now ||
    challenge.session !== session ||
    (purpose === "reset" && challenge.email !== account.email) ||
    typeof code !== "string" ||
    !/^\w{16}$/.test(code)
  )
    return rejected;
  if (
    !timingSafeEqual(
      Buffer.from(challenge.digest, "hex"),
      Buffer.from(hash(code.toUpperCase()), "hex"),
    )
  ) {
    if (--challenge.remaining <= 0) delete account[purpose];
    await save();
    return rejected;
  }
  if (purpose === "verify") account.email = challenge.email;
  else await change();
  delete account.verify;
  delete account.reset;
  await save();
  return ok;
}
