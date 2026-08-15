/* Service worker do Deutsch Lerner.
   - Páginas/HTML: network-first (sempre pega a versão nova quando o servidor está ativo;
     cai no cache só quando offline). Evita ficar preso a uma versão antiga.
   - Demais arquivos: stale-while-revalidate (serve do cache e atualiza em segundo plano).
   Funciona 100% offline depois de visitado ao menos uma vez.
   Troque a versão abaixo se quiser forçar uma limpeza total do cache. */
const CACHE = "deutsch-lerner-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function ehNavegacao(req) {
  return req.mode === "navigate" ||
    (req.method === "GET" && req.headers.get("accept") || "").includes("text/html");
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  // HTML / navegação: rede primeiro, cache como reserva (offline)
  if (ehNavegacao(req)) {
    event.respondWith(
      fetch(req)
        .then(resp => {
          const copy = resp.clone();
          caches.open(CACHE).then(c => c.put("./index.html", copy)).catch(() => {});
          return resp;
        })
        .catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
    );
    return;
  }

  // Demais arquivos: serve do cache e revalida em segundo plano
  event.respondWith(
    caches.match(req).then(cached => {
      const rede = fetch(req).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return resp;
      }).catch(() => cached);
      return cached || rede;
    })
  );
});