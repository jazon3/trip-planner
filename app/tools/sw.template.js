/* Offline support: keeps every file of the app on the phone.
   Files come from the phone first and are refreshed in the background when online.
   A new version of this file (new CACHE name) is how an update reaches installed apps. */
const CACHE = 'trip-planner-__VERSION__';
const FILES = __FILES__;
/* Paintings live in a cache of their own that updates leave alone. The page asks for the ones coming up; others are kept once seen. */
const PICTURES = 'planner-pictures-__PICHASH__';
const PICS = __PICS__;
const isPicture = url => PICS.some(p => new URL(p, self.location).pathname === url.pathname);
const picture = async req => {
  const cache = await caches.open(PICTURES), have = await cache.match(req);
  if (have) return have;
  const res = await fetch(req);
  if (res.ok) await cache.put(req, res.clone());
  return res;
};
self.addEventListener('message', e => {
  const want = Array.isArray(e.data && e.data.pictures) ? e.data.pictures.filter(p => PICS.includes(p)) : [];
  if (want.length) e.waitUntil((async () => { for (const p of want) await picture(new Request(p)); })().catch(() => {}));  // offline: it asks again next time
});

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's short-term cache, so an update never stores an old copy.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => (k.startsWith('trip-planner-') && k !== CACHE) || (k.startsWith('planner-pictures-') && k !== PICTURES)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (isPicture(url)) { e.respondWith(picture(req).catch(() => new Response('', { status: 503 }))); return; }
  const isPage = req.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = isPage ? './index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: isPage });
    // Pages are refreshed from index.html itself, so a redirect (like /app to /app/) is never cached.
    const fresh = fetch(isPage ? './index.html' : req, { cache: 'no-cache' }).then(res => {
      if (res && res.ok && res.type === 'basic') cache.put(key, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    const res = await fresh;
    return res || new Response('Offline, and this file was not saved yet.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  })());
});

/* Tapping a reminder opens the app, or brings it forward if it's already open. */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(all => all.length ? all[0].focus() : self.clients.openWindow('./')));
});
