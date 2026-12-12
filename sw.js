// Offline: the app itself is saved at install; the voices follow in the background, one file per subject.
const ID = "yousr-8d143dd50d", CORE = ["./","app.css","font/baloo.woff2","font/fredoka.woff2","font/naskh.woff2","font/plex5.woff2","font/plex6.woff2","img/1f.webp","img/1m.webp","img/2f.webp","img/2m.webp","img/crest.png","img/icon-180.png","img/icon-192.png","img/icon-512.png","img/icon-mask.png","js/assets.js","js/audio.js","js/core.js","js/draw.js","js/games.js","js/report.js","js/store.js","js/strokes.js","js/ui.js","licences.txt","manifest.webmanifest","packs/ar1.js","packs/ar2.js","packs/index.js","packs/ma1.js","packs/ma2.js","packs/util.js","packs/words.js"], VOICE = ["audio/c-3c05c9ec.bin","audio/ar1-57007fac.bin","audio/ma1-77722512.bin","audio/ar2-f53fe1da.bin","audio/ma2-1a44afa1.bin"], VC = "yousr-voice";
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
