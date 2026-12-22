/* Offline support: keeps every file of the app on the phone.
   Files come from the phone first and are refreshed in the background when online.
   A new version of this file (new CACHE name) is how an update reaches installed apps. */
const CACHE = 'trip-planner-66a41c048d';
const FILES = [
 "./index.html",
 "./assets/index-CExUBhJB.js",
 "./assets/index-DPkTwGpF.css",
 "./fonts/barlow-400.woff2",
 "./fonts/barlow-500.woff2",
 "./fonts/barlow-600.woff2",
 "./fonts/barlow-700.woff2",
 "./fonts/barlow-condensed-600.woff2",
 "./fonts/barlow-condensed-700.woff2",
 "./fonts/caveat-500.woff2",
 "./icons/apple-touch-icon.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/maskable-512.png",
 "./manifest.webmanifest"
];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's short-term cache, so an update never stores an old copy.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('trip-planner-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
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
