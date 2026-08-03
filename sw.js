/**
 * Service Worker - 浮白
 * 缓存应用壳，不缓存任何用户数据路径
 * 支持更新检测与提示
 */

const CACHE_NAME = 'fubai-v2'; // 更新文件后递增版本号
const CORE_ASSETS = [
    '/',
    '/index.html',
    '/night.html',
    '/dawn.html',
    '/gallery.html',
    '/css/style.css',
    '/js/app.js',
    '/js/speech.js',
    '/js/mirror.js',
    '/js/storage.js',
    '/js/poem.js',
    '/manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    if (url.pathname.includes('/api/')) return;
    event.respondWith(
        fetch(event.request)
            .then(response => {
                if (event.request.method === 'GET' && response.status === 200) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                }
                return response;
            })
            .catch(() => caches.match(event.request))
    );
});

// 监听页面消息，用于手动触发 skipWaiting
self.addEventListener('message', (event) => {
    if (event.data === 'skipWaiting') {
        self.skipWaiting();
    }
});