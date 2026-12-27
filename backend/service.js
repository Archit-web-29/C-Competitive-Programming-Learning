import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { deliver, validEmail, issue, consume } from "./recovery.js";
import { Conflict } from "./store.js";
const derive = promisify(scrypt);
const hash = (value) => createHash("sha256").update(value).digest("hex");
const passwordHash = (password, salt) =>
  derive(password, salt, 32, {
    N: 32768,
    r: 8,
    p: 3,
    maxmem: 64 * 1024 * 1024,
  });
const ttl = 30 * 86400000;
const buckets = new Map();
function limit(ip) {
  const now = Date.now();
  if (buckets.size > 5000)
    for (const [id, b] of buckets) if (b.until < now) buckets.delete(id);
  let bucket = buckets.get(ip);
  if (!bucket || bucket.until < now) {
    if (buckets.size > 10000) return false;
    bucket = { count: 0, until: now + 60000 };
    buckets.set(ip, bucket);
  }
  return ++bucket.count <= 16;
}
const failure = (status, error) => ({ status, body: { error } });
const invalid = failure(400, "Invalid request.");
const denied = failure(401, "Invalid username or password.");
const expired = failure(401, "Sign in again to sync.");
const slow = failure(429, "Too many attempts. Please try again later.");
const idOk = (id) => Number.isInteger(id) && id >= 1 && id <= 500;
function apply(progress, changes) {
  if (!Array.isArray(changes) || changes.length > 1500) return false;
  const lists = {
    solved: new Set(progress.solved),
    saved: new Set(progress.saved),
  };
  for (const item of changes) {
    if (!Array.isArray(item) || item.length !== 3) return false;
    const [field, id, value] = item;
    if (!idOk(id)) return false;
    if (field === "notes") {
      if (typeof value !== "string" || value.length > 3000) return false;
      if (value) progress.notes[id] = value;
      else delete progress.notes[id];
    } else if (
      (field === "solved" || field === "saved") &&
      typeof value === "boolean"
    ) {
      if (value) lists[field].add(id);
      else lists[field].delete(id);
    } else return false;
  }
  for (const field of ["solved", "saved"])
    progress[field] = [...lists[field]].sort((a, b) => a - b);
  return true;
}
const passwordOK = (p) =>
  typeof p === "string" && p.length >= 12 && p.length <= 128;
const profile = (a) => ({ admin: a.admin === true, email: a.email || "" });
async function replacePassword(account, password) {
  const salt = randomBytes(16).toString("hex");
  account.digest = (await passwordHash(password, salt)).toString("hex");
  account.salt = salt;
  account.failures = 0;
  account.blockedUntil = 0;
  account.sessions = [];
  delete account.mustChange;
  delete account.reset;
  delete account.verify;
}
export async function serve(store, input, authorization, ip, send = deliver) {
  const { action, user, password, changes, revision } = input ?? {};
  const auth = ["register", "login", "activate"].includes(action);
  const email =
    typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
  if (
    ["requestReset", "resetPassword", "bindEmail", "verifyEmail"].includes(
      action,
    ) &&
    !limit(ip)
  )
    return slow;
  if (["requestReset", "bindEmail"].includes(action) && !validEmail(email))
    return failure(400, "Enter a valid email address.");
  if (
    ["activate", "resetPassword"].includes(action) &&
    !passwordOK(input.newPassword)
  )
    return failure(400, "Use 12 to 128 characters.");
  if (action === "activate" && input.newPassword === password)
    return failure(400, "Choose a different password.");
  if (typeof user !== "string" || !/^[a-z0-9_]{3,32}$/.test(user))
    return invalid;
  if (auth) {
    if (!limit(ip)) return slow;
    if (
      typeof password !== "string" ||
      password.length < 12 ||
      password.length > 128
    )
      return invalid;
  } else if (
    !["requestReset", "resetPassword"].includes(action) &&
    !/^Bearer [a-f0-9]{64}$/.test(authorization)
  )
    return expired;
  const path = "accounts/" + hash(user) + ".json";
  for (let attempt = 0; attempt < 4; attempt++) {
    const current = await store.read(path);
    let account = current?.record;
    const now = Date.now();
    const save = () => store.write(path, account, current?.etag);
    try {
      if (action === "requestReset") {
        if (account?.email === email)
          await issue({
            store,
            account,
            save,
            email,
            purpose: "reset",
            now,
            send,
          });
        return { status: 200, body: { ok: true } };
      }
      if (action === "resetPassword")
        return await consume({
          account,
          save,
          code: input.code,
          now,
          purpose: "reset",
          change: () => replacePassword(account, input.newPassword),
        });
      if (auth) {
        if (action === "register" && account)
          return failure(409, "Username unavailable. Try another or sign in.");
        if (account?.blockedUntil > now) return slow;
        const salt = account?.salt ?? randomBytes(16).toString("hex");
        const digest = await passwordHash(password, salt);
        if (action === "register") {
          account = {
            salt,
            digest: digest.toString("hex"),
            sessions: [],
            revision: 0,
            progress: { solved: [], saved: [], notes: {} },
          };
        } else {
          if (!account) return denied;
          if (!timingSafeEqual(digest, Buffer.from(account.digest, "hex"))) {
            account.failures = (account.failures || 0) + 1;
            if (account.failures >= 8) {
              account.blockedUntil = now + 300000;
              account.failures = 0;
            }
            await save();
            return denied;
          }
        }
        if (account.mustChange) {
          if (action !== "activate")
            return { status: 200, body: { mustChange: true } };
          await replacePassword(account, input.newPassword);
        } else if (action === "activate") return invalid;
        account.failures = 0;
        const token = randomBytes(32).toString("hex");
        account.sessions = account.sessions
          .filter((s) => s.until > now)
          .slice(-15);
        account.sessions.push({ digest: hash(token), until: now + ttl });
        await save();
        return {
          status: 200,
          body: {
            ...profile(account),
            token,
            revision: account.revision,
            progress: account.progress,
          },
        };
      }
      const digest = hash(authorization.slice(7));
      if (!account?.sessions.some((s) => s.digest === digest && s.until > now))
        return expired;
      if (action === "bindEmail") {
        if (!passwordOK(password)) return invalid;
        if (account.blockedUntil > now) return slow;
        const proof = await passwordHash(password, account.salt);
        if (!timingSafeEqual(proof, Buffer.from(account.digest, "hex"))) {
          account.failures = (account.failures || 0) + 1;
          if (account.failures >= 8) {
            account.blockedUntil = now + 300000;
            account.failures = 0;
          }
          await save();
          return denied;
        }
        return await issue({
          store,
          account,
          save,
          email,
          purpose: "verify",
          now,
          session: digest,
          send,
        });
      }
      if (action === "verifyEmail")
        return await consume({
          account,
          save,
          code: input.code,
          now,
          purpose: "verify",
          session: digest,
        });
      if (action === "logout") {
        account.sessions = account.sessions.filter((s) => s.digest !== digest);
        await save();
        return { status: 200, body: {} };
      }
      if (action !== "sync" || !Array.isArray(changes)) return invalid;
      if (changes.length) {
        if (revision !== account.revision)
          return {
            status: 409,
            body: { revision: account.revision, progress: account.progress },
          };
        if (!apply(account.progress, changes)) return invalid;
        if (Buffer.byteLength(JSON.stringify(account.progress)) > 3000000)
          return failure(
            413,
            "Account limit reached. Shorten notes and retry.",
          );
        account.revision++;
        await save();
      }
      return {
        status: 200,
        body: {
          ...profile(account),
          revision: account.revision,
          progress:
            revision === account.revision ? undefined : account.progress,
        },
      };
    } catch (error) {
      if (!(error instanceof Conflict)) throw error;
    }
  }
  return failure(503, "Busy. Retry shortly.");
}
