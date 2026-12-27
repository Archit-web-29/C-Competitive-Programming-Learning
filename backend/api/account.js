import { waitUntil } from "@vercel/functions";
import { storage } from "../store.js";
import { serve } from "../service.js";

export default async function account(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Vary", "Origin");
  if (req.headers.origin !== "https://architranjan.me")
    return res.status(403).end();
  res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Authorization,Content-Type");
  res.setHeader("Access-Control-Max-Age", "3600");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).end();
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || ""))
    return res.status(415).end();
  if (Number(req.headers["content-length"]) > 3500000)
    return res.status(413).json({ error: "Changes too large." });
  let input;
  try {
    input = req.body;
  } catch {
    return res.status(400).end();
  }
  try {
    if (input?.action === "ready")
      return res
        .status(200)
        .json({ ready: Boolean(process.env.BLOB_READ_WRITE_TOKEN) });
    const task = serve(
      storage,
      input,
      req.headers.authorization || "",
      req.headers["x-vercel-forwarded-for"] || req.socket.remoteAddress,
    );
    // Return the same acknowledgement before accessing any matching mailbox.
    if (input?.action === "requestReset") {
      waitUntil(
        task.catch((error) =>
          console.error("Recovery delivery failed", error.name),
        ),
      );
      return res.status(200).json({ ok: true });
    }
    const result = await task;
    res.status(result.status).json(result.body);
  } catch (error) {
    console.error("Account request failed", error.name);
    res.status(503).json({ error: "Sync unavailable. Retry shortly." });
  }
}
