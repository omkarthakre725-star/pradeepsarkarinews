/**
 * Pradeep Sarkari News - High Performance Service Worker (v2.0)
 * Full Offline & Instant Load for Mobile App & Desktop PWA
 */

const CACHE_NAME = 'psn-cache-v2.2';
const CORE_ASSETS = [
  './',
  'index.html',
  'job-details.html',
  'about.html',
  'privacy-policy.html',
  'terms.html',
  'disclaimer.html',
  'contact.html',
  'cpct-exam.html',
  'cpct-typing.html',
  'css/style.css',
  'js/data.js',
  'js/auto-fetch.js',
  'js/tools.js',
  'js/app.js',
  'js/test-questions.js',
  'js/test-series.js',
  'js/ebook-store.js',
  'js/cpct-passages.js',
  'js/cpct-typing.js',
  'js/cpct-exam-questions.js',
  'js/cpct-exam-engine.js',
  'manifest.json',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png'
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

  // Stale-While-Revalidate for CSS, JS, HTML, Fonts
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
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
