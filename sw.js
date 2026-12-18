// Offline: the app itself is saved at install; the voices follow in the background, one file per subject.
const ID = "yousr-b5c18b53ba", CORE = ["./","app.css","font/baloo.woff2","font/fredoka.woff2","font/naskh.woff2","font/plex5.woff2","font/plex6.woff2","img/1f.webp","img/1m.webp","img/2f.webp","img/2m.webp","img/crest.png","img/icon-180.png","img/icon-192.png","img/icon-512.png","img/icon-mask.png","js/assets.js","js/audio.js","js/core.js","js/draw.js","js/games.js","js/report.js","js/store.js","js/strokes.js","js/ui.js","licences.txt","manifest.webmanifest","packs/ar1.js","packs/ar1b.js","packs/ar2.js","packs/ar2b-text.js","packs/ar2b.js","packs/index.js","packs/ma1.js","packs/ma1b.js","packs/ma2.js","packs/ma2b.js","packs/util.js","packs/words.js"], VOICE = ["audio/c-5734e369.bin","audio/ar1-3a901357.bin","audio/ar1b-42c0b7ce.bin","audio/ma1-c17fbabc.bin","audio/ma1b-1b33d6d5.bin","audio/ar2-2394b7ea.bin","audio/ar2b-51cce3f1.bin","audio/ma2-97a03f77.bin","audio/ma2b-b48f56a0.bin"], VC = "yousr-voice";
self.addEventListener("install", (e) => e.waitUntil(caches.open(ID).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
const voices = async () => { const c = await caches.open(VC); for (const u of VOICE) if (!(await c.match(u))) try { await c.add(u); } catch (e) {} };
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("yousr-") && k !== ID && k !== VC) await caches.delete(k);
  const c = await caches.open(VC), keep = new Set(VOICE.map((u) => new URL(u, self.registration.scope).href)); for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
  await self.clients.claim(); voices();
})()));
self.addEventListener("message", (e) => { if (e.data === "voices") e.waitUntil(voices()); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const hit = await caches.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true }); if (hit) return hit;
    const r = await fetch(e.request); if (r.ok && u.pathname.endsWith(".bin")) (await caches.open(VC)).put(e.request, r.clone()); return r;
  })());
});
