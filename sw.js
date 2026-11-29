// Fa funzionare il sito anche senza connessione.
// Con rete prova a scaricare la versione aggiornata (max 3 secondi), altrimenti usa la copia salvata.
const CACHE = "schede-v1";
const FILES = ["./", "index.html", "schede.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const rete = fetch(req, { cache: "no-cache" }).then(r => {
      if (r.ok) cache.put(req, r.clone());
      return r;
    });
    e.waitUntil(rete.catch(() => {}));
    const timeout = new Promise(res => setTimeout(res, 3000));
    try {
      const r = await Promise.race([rete, timeout]);
      if (r) return r;
    } catch (err) {}
    const salvata = await cache.match(req, { ignoreSearch: true });
    return salvata || rete;
  })());
});
