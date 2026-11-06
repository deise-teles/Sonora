/*
 * Service worker do SONORA.
 * Armazena somente a interface (HTML, JS, CSS, manifest e ícone).
 * O áudio aberto pelo usuário usa uma blob: URL temporária e NÃO entra no cache.
 * Referência: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
 */
const CACHE = "sonora-app-shell-v2";
const CORE = [
  "/", "/index.html", "/manifest.webmanifest", "/icon.svg",
  "/icon-192.png", "/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // No build Vite, os nomes dos JS/CSS incluem hash. Extraímos do HTML publicado.
    const page = await fetch("/index.html", { cache: "reload" });
    if (!page.ok) throw new Error("HTML inicial indisponível");
    const html = await page.clone().text();
    await cache.put("/index.html", page);
    const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)]
      .map((match) => match[1]);
    // Erros individuais de ícones não impedem instalar o shell básico.
    await Promise.allSettled([...CORE.filter((path) => path !== "/index.html"), ...assets]
      .map(async (path) => {
        const response = await fetch(path, { cache: "reload" });
        if (response.ok) await cache.put(path, response);
      }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("sonora-app-shell-") && key !== CACHE)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Nunca interceptar URLs blob:, de serviços externos ou de músicas locais.
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // Usar rede primeiro permite atualizar o app; a interface offline é fallback.
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match("/index.html")) || Response.error();
    }));
    return;
  }

  if (!url.pathname.startsWith("/assets/") &&
      url.pathname !== "/manifest.webmanifest" &&
      url.pathname !== "/icon.svg") return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
