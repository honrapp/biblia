/// <reference lib="webworker" />
/* Service worker da Honra (Workbox, estratégia injectManifest).
   - App shell (HTML, JS, CSS, ícones, texto bíblico) em precache.
   - Navegação: app shell do cache; sem ele, página offline.
   - Dados do Supabase (REST): rede primeiro, cache como reserva.
   - Mídia pública, fontes e mapas: cache atualizado em segundo plano.
   - Atualização: o app pergunta ao usuário e envia SKIP_WAITING. */
import { cleanupOutdatedCaches, matchPrecache, precacheAndRoute } from "workbox-precaching";
import { NavigationRoute, registerRoute, setCatchHandler } from "workbox-routing";
import { NetworkFirst, NetworkOnly, StaleWhileRevalidate } from "workbox-strategies";
import { ExpirationPlugin } from "workbox-expiration";
import { CacheableResponsePlugin } from "workbox-cacheable-response";
import { clientsClaim } from "workbox-core";

declare const self: ServiceWorkerGlobalScope & { __WB_MANIFEST: Array<{ url: string; revision: string | null }> };

precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();
clientsClaim();

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") void self.skipWaiting();
});

const isSupabase = (url: URL) => url.hostname.endsWith(".supabase.co");

// Autenticação nunca vem do cache
registerRoute(({ url }) => isSupabase(url) && url.pathname.startsWith("/auth/v1/"), new NetworkOnly());

// Dados (GET): network-first
registerRoute(
  ({ url, request }) => isSupabase(url) && (url.pathname.startsWith("/rest/v1/") || url.pathname.startsWith("/functions/v1/")) && request.method === "GET",
  new NetworkFirst({
    cacheName: "supabase-api",
    networkTimeoutSeconds: 6,
    plugins: [new CacheableResponsePlugin({ statuses: [200] }), new ExpirationPlugin({ maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 7 })],
  }),
);

// Mídia pública do Storage
registerRoute(
  ({ url }) => isSupabase(url) && url.pathname.startsWith("/storage/v1/object/public/"),
  new StaleWhileRevalidate({
    cacheName: "supabase-media",
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] }), new ExpirationPlugin({ maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 30 })],
  }),
);

// Fontes
registerRoute(
  ({ url }) => url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com",
  new StaleWhileRevalidate({
    cacheName: "google-fonts",
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] }), new ExpirationPlugin({ maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 })],
  }),
);

// Mapas do Atlas (Leaflet e blocos)
registerRoute(
  ({ url }) => url.hostname === "cdnjs.cloudflare.com" || /tile|basemaps|arcgisonline|cartocdn/.test(url.hostname),
  new StaleWhileRevalidate({
    cacheName: "mapas",
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] }), new ExpirationPlugin({ maxEntries: 400, maxAgeSeconds: 60 * 60 * 24 * 30 })],
  }),
);

// Navegação (SPA): app shell do precache; sem ele, página offline
registerRoute(
  new NavigationRoute(
    async () => (await matchPrecache("/index.html")) ?? (await matchPrecache("/offline.html")) ?? Response.error(),
    { denylist: [/^\/auth\//, /\/[^/?]+\.[a-z0-9]+$/i] },
  ),
);

setCatchHandler(async ({ request }) => {
  if (request.destination === "document") return (await matchPrecache("/offline.html")) ?? Response.error();
  return Response.error();
});
