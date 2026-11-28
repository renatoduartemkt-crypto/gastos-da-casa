// Modo offline: guarda as telas e as imagens já vistas, para o app abrir mesmo sem internet.
const CACHE = "minha-saude-v4-7";
const FILES = ["./", "./index.html", "./style.css?v=9", "./app.js", "./v2.js", "./v3.js?v=9", "./suggestions.js", "./workout-session.js",
  "./exercise-cues.js", "./movement-photos.js", "./equipment-icons.js", "./nutrition.js", "./arte.js?v=7", "./aparelhos.js?v=5", "./musculos.js?v=4",
  "./manifest.webmanifest", "./icon-blue-v2-192.png", "./icon-blue-v2-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith("minha-saude-") && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && r.type === "basic" && !r.redirected) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request).then((r) => r || (e.request.mode === "navigate" ? caches.match("./index.html") : Response.error()))));
});
