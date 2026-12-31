// Guarda la libreta en el teléfono para que abra sin internet.
// Cuando hay señal, revisa si index.html cambió y avisa a la página.
const C = 'libreta';
const F = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-borde-512.png',
  'barlow-latin-400-normal.woff2', 'barlow-latin-500-normal.woff2', 'barlow-latin-600-normal.woff2', 'barlow-latin-700-normal.woff2',
  'barlow-condensed-latin-600-normal.woff2', 'barlow-condensed-latin-700-normal.woff2', 'patrick-hand-latin-400-normal.woff2'];
const inicio = new URL('./', self.registration.scope).href;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function revisa() {
  try {
    const r = await fetch(inicio, { cache: 'no-cache' });
    if (!r.ok || r.redirected) return;
    const c = await caches.open(C), viejo = await c.match(inicio);
    const nuevo = await r.clone().text();
    // Solo se acepta la libreta misma, no la página de entrada de un wifi público.
    if (!nuevo.includes('<title>Libreta de cocina</title>') || (viejo && await viejo.text() === nuevo)) return;
    await c.put(inicio, r);
    for (const w of await self.clients.matchAll()) w.postMessage('nueva');
  } catch {}
}
self.addEventListener('message', e => { if (e.data === 'revisa') e.waitUntil(revisa()); });

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.match(inicio).then(r => r || fetch(e.request)));
    // Espera a que la página esté lista para recibir el aviso.
    e.waitUntil(new Promise(r => setTimeout(r, 2500)).then(revisa));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(async n => {
    if (n.ok) (await caches.open(C)).put(e.request, n.clone());
    return n;
  })));
});
