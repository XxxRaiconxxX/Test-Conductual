const CACHE = 'trazo-v2';
const ASSETS = ['./', './index.html', './test.css', './test.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './screenshots/desktop.png', './screenshots/mobile.png'];

self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => {
    if (event.request.method === 'GET') event.respondWith(
        fetch(event.request).then(response => {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy));
            return response;
        }).catch(() => caches.match(event.request))
    );
});
