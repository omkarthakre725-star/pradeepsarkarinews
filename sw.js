/**
 * Pradeep Sarkari News - High Performance Service Worker (v2.0)
 * Full Offline & Instant Load for Mobile App & Desktop PWA
 */

const CACHE_NAME = 'psn-cache-v5.2';
const CORE_ASSETS = [
  './',
  'index.html',
  'css/style.css',
  'js/data.js',
  'js/data-latest-jobs.js',
  'js/data-admit-cards.js',
  'js/data-results.js',
  'js/auto-fetch.js',
  'js/static-job-slugs.js',
  'js/tools.js',
  'js/app.js',
  'manifest.json',
  'assets/icons/icon-192.png'
];

// Install Event - Pre-cache core shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch(e => console.warn('PWA Cache item failed:', e));
    }).then(() => self.skipWaiting())
  );
});

// Activate Event - Clean up stale caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Stale-While-Revalidate for local assets, Network-First for live feeds
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Network-first for dynamic live RSS / external API calls
  if (url.origin.includes('rss2json') || url.origin.includes('google.com') || event.request.method !== 'GET') {
    return;
  }

  // Network-First with 1.5s timeout for HTML & JSON so slow networks never hang page load
  if (url.pathname.endsWith('.html') || url.pathname === '/' || url.pathname.endsWith('.json')) {
    event.respondWith(
      Promise.race([
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 2000))
      ]).catch(() => caches.match(event.request).then(cached => cached || fetch(event.request)))
    );
    return;
  }

  // Stale-While-Revalidate for JS, CSS, Fonts, Icons (instant load from cache)
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request, { cache: 'reload' }).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      }).catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
