// Project Replay: stores the site's content (games, featured game, text).
// GET  /.netlify/functions/config            -> saved content (404 if nothing saved yet)
// GET  /.netlify/functions/config?verify=1   -> checks the admin password
// POST /.netlify/functions/config            -> saves content (admin password required)
// Set ADMIN_PASSWORD in Netlify: Site configuration > Environment variables.
import { getStore } from "@netlify/blobs";
import { timingSafeEqual, createHash } from "node:crypto";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const hash = (s) => createHash("sha256").update(String(s)).digest();
function isAdmin(req) {
  const pass = process.env.ADMIN_PASSWORD || "";
  const given = req.headers.get("x-admin-key") || "";
  if (!pass || !given) return false;
  return timingSafeEqual(hash(pass), hash(given));
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default async (req) => {
  const store = getStore({ name: "project-replay", consistency: "strong" });
  const url = new URL(req.url);

  if (req.method === "GET") {
    if (url.searchParams.has("verify")) {
      if (!process.env.ADMIN_PASSWORD) return json({ ok: false, error: "ADMIN_PASSWORD is not set on Netlify" }, 500);
      if (isAdmin(req)) return json({ ok: true });
      await wait(800); // slow down password guessing
      return json({ ok: false }, 401);
    }
    const data = await store.get("config", { type: "json" });
    return data ? json(data) : json({ error: "nothing saved yet" }, 404);
  }

  if (req.method === "POST") {
    if (!isAdmin(req)) { await wait(800); return json({ ok: false }, 401); }
    const text = await req.text();
    if (text.length > 5_000_000) return json({ ok: false, error: "too large" }, 413);
    let body;
    try { body = JSON.parse(text); } catch { return json({ ok: false, error: "bad JSON" }, 400); }
    if (!body || !Array.isArray(body.games) || typeof body.site !== "object") {
      return json({ ok: false, error: "missing games or site" }, 400);
    }
    await store.setJSON("config", body);
    return json({ ok: true });
  }

  return json({ error: "method not allowed" }, 405);
};
