// Pradeep Sarkari News Service Worker (PWA Offline & Fast Cache)
const CACHE_NAME = 'psn-cache-v1.1.1';
const CORE_ASSETS = [
  './',
  './index.html',
  './all-jobs.html',
  './job-details.html',
  './tools.html',
  './about.html',
  './contact.html',
  './privacy-policy.html',
  './terms.html',
  './disclaimer.html',
  './css/style.css',
  './js/data.js',
  './js/data-latest-jobs.js',
  './js/data-archive-jobs.js',
  './js/data-admit-cards.js',
  './js/data-results.js',
  './js/app.js',
  './js/tools.js',
  './js/auto-fetch.js',
  './manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png'
];

// Install Event - Pre-cache core files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Pre-caching core assets');
      return cache.addAll(CORE_ASSETS).catch(err => {
        console.warn('[ServiceWorker] Some assets could not be pre-cached:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate Event - Clean up obsolete caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[ServiceWorker] Removing old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Network First with Cache Fallback for dynamic updates, Cache first for static assets
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);

  // For same-origin requests or core files
  if (requestUrl.origin === location.origin) {
    // If request is HTML or JSON data, try network first so latest vacancies show up
    if (event.request.headers.get('accept')?.includes('text/html') || requestUrl.pathname.endsWith('.json') || requestUrl.pathname.endsWith('.js')) {
      event.respondWith(
        fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache));
            }
            return networkResponse;
          })
          .catch(() => {
            return caches.match(event.request).then((cachedResponse) => {
              if (cachedResponse) return cachedResponse;
              // Fallback to index.html if navigation
              if (event.request.mode === 'navigate') {
                return caches.match('./index.html');
              }
            });
          })
      );
      return;
    }

    // For styles, images, fonts: Cache first, fallback to network
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache));
          }
          return networkResponse;
        });
      })
    );
  } else {
    // External CDNs (Google Fonts, Font Awesome) - Stale while revalidate
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache));
          }
          return networkResponse;
        }).catch(() => null);

        return cachedResponse || fetchPromise;
      })
    );
  }
});
