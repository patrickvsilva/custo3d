// Mude a versão se a lista de arquivos mudar.
// O prefixo importa: o Cache Storage é compartilhado com os outros sites em patrickvsilva.github.io,
// então só apagamos caches que começam com "custo3d-".
const PREFIXO = 'custo3d-';
const CACHE = `${PREFIXO}v1`;

// Tailwind fixado numa versão: a página depende dele para ter estilo, inclusive offline.
const TAILWIND = 'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  TAILWIND,
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Tailwind (versão fixa, nunca muda): cache primeiro.
  if (req.url === TAILWIND) {
    event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
    return;
  }

  // Arquivos do próprio site: rede primeiro (sempre a versão mais nova), cache como reserva offline.
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return response;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
