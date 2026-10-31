// Sdílené úložiště appky: vlastní fotky receptů a záznamy „uvařeno“ (Netlify Blobs).
import { getStore } from "@netlify/blobs";

const ID = /^[a-z0-9-]{1,60}$/;
const decodeWho = (v) => { try { return decodeURIComponent(v || "").slice(0, 40); } catch { return ""; } };
const json = (d, status = 200) =>
  new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default async (req) => {
  const store = getStore({ name: "kucharka", consistency: "strong" });
  const parts = new URL(req.url).pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  const [kind, id] = parts;

  if (kind === "state" && req.method === "GET") {
    const photos = {};
    const { blobs: pb } = await store.list({ prefix: "photo/" });
    for (const b of pb) photos[b.key.slice(6)] = (b.etag || "").replace(/\W/g, "").slice(-12) || "1";
    const cooked = {};
    const { blobs: cb } = await store.list({ prefix: "cooked/" });
    for (const b of cb) {
      const [, rid, stamp = ""] = b.key.split("/");
      const c = cooked[rid] || (cooked[rid] = { n: 0, last: "" });
      c.n++;
      const d = stamp.slice(0, 10);
      if (d > c.last) c.last = d;
    }
    return json({ photos, cooked });
  }

  if (!id || !ID.test(id)) return json({ error: "Neplatný recept" }, 400);

  if (kind === "photo") {
    const key = "photo/" + id;
    if (req.method === "GET") {
      const res = await store.getWithMetadata(key, { type: "arrayBuffer" });
      if (!res) return new Response("Not found", { status: 404 });
      return new Response(res.data, {
        headers: { "content-type": res.metadata?.type || "image/jpeg", "cache-control": "private, max-age=31536000" },
      });
    }
    if (req.method === "PUT") {
      const type = req.headers.get("content-type") || "";
      if (!type.startsWith("image/")) return json({ error: "Není to obrázek" }, 415);
      const buf = await req.arrayBuffer();
      if (buf.byteLength > 4_000_000) return json({ error: "Fotka je moc velká" }, 413);
      await store.set(key, buf, {
        metadata: { type, who: decodeWho(req.headers.get("x-who")), at: new Date().toISOString() },
      });
      const meta = await store.getMetadata(key);
      return json({ v: (meta?.etag || "").replace(/\W/g, "").slice(-12) || String(Date.now()) });
    }
    if (req.method === "DELETE") {
      await store.delete(key);
      return json({ ok: true });
    }
  }

  if (kind === "cooked" && req.method === "POST") {
    let who = "";
    try { who = String((await req.json()).who || "").slice(0, 40); } catch {}
    const at = new Date().toISOString();
    // jeden záznam = jeden klíč, žádné přepisování počítadla
    await store.setJSON(`cooked/${id}/${at}-${Math.random().toString(36).slice(2, 7)}`, { who, at });
    return json({ ok: true });
  }

  return json({ error: "Nenalezeno" }, 404);
};

export const config = { path: "/api/*" };
