/* Service worker: guarda o aplicativo para uso offline.
   O build substitui 20261102173527 para que cada publicação renove o cache. */
const CACHE = "biblia-20261102173527";
const SHELL = ["./", "index.html", "biblia-nvi.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-maskable-512.png", "icons/logo-96.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("biblia-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Páginas: rede primeiro (para receber atualizações), cache se offline.
   Demais arquivos e fontes: cache primeiro, atualizando em segundo plano. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || (url.hostname === "cdnjs.cloudflare.com" && url.pathname.includes("/leaflet/"));
  if (!sameOrigin && !isFont) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put("index.html", copy)); return res; })
      .catch(() => caches.match("index.html").then(r => r || caches.match("./"))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req);
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
