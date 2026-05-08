const CACHE_NAME = 'yunqi-v1';
const URLS_TO_CACHE = [
    'index.html',
    'room-detail.html',
    'css/styles.css',
    'js/room-data.js',
    'js/script.js',
    'js/room-detail.js',
    'js/supabase-config.js',
    'manifest.json',
    'icons/icon.svg'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE))
    );
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(names => Promise.all(
            names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n))
        ))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(res => {
            if (res) return res;
            return fetch(event.request).catch(() => {
                if (event.request.mode === 'navigate') {
                    return caches.match('index.html');
                }
                return null;
            });
        })
    );
});
