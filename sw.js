/* Service worker APQ Maroni
   - Pages et contenu (index.html, data.js) : réseau d'abord, copie locale si pas de réseau.
     => une modification publiée sur GitHub arrive automatiquement sur les téléphones.
   - Icônes et polices : copie locale d'abord (rapide, hors ligne).
   Changer VERSION seulement si on modifie ce fichier sw.js lui-même. */
const VERSION = 'apq-v2';
const CORE = ['./', './index.html', './data.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const contenu = req.mode === 'navigate' || /\.(html|js|json)$/.test(url.pathname) || url.pathname.endsWith('/');
  if (url.origin === location.origin && contenu) {
    e.respondWith(
      fetch(req, { cache: 'no-cache' }).then(r => {
        const copie = r.clone(); caches.open(VERSION).then(c => c.put(req, copie)); return r;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
    );
  } else {
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') { const copie = res.clone(); caches.open(VERSION).then(c => c.put(req, copie)); }
        return res;
      }))
    );
  }
});
