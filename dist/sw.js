const CACHE_VERSION = 'psicogeri-v14';
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './style.css',
  './clinical-profiles.css',
  './scales.css',
  './entrega3.css',
  './clinical-upgrade.css',
  './fonts.css',
  './fonts/dm-sans-latin.woff2',
  './fonts/dm-sans-latin-ext.woff2',
  './fonts/instrument-serif-latin.woff2',
  './fonts/instrument-serif-latin-ext.woff2',
  './fonts/instrument-serif-italic-latin.woff2',
  './fonts/instrument-serif-italic-latin-ext.woff2',
  './data.js',
  './formulary.js',
  './clinical-catalog.js',
  './clinical-safety.js',
  './syndromes.js',
  './cognitive.js',
  './clinical.js',
  './monitoring.js',
  './transitions.js',
  './psychiatrienet.js',
  './psychiatrienet-switches.js',
  './psychiatrienet-combinations.js',
  './switch-guide.js',
  './associations.js',
  './presentations.js',
  './dosing.js',
  './retail-prices.js',
  './hypersomnia.js',
  './radar.js',
  './clinical-profiles-data.js',
  './clinical-profiles.js',
  './prior-trials.js',
  './scenario-state.js',
  './scales-data.js',
  './interactions-data.js',
  './deprescribing-data.js',
  './dysphagia.js',
  './practical-monitoring.js',
  './acute-alerts-data.js',
  './app.js',
  './scales.js',
  './interactions.js',
  './deprescribing.js',
  './acute-alerts.js',
  './dose-controls.js',
  './workflows.js',
  './favicon-cerebro.png',
  './psicogeriatria-marca-cerebro.png',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './og-image.png',
];

const NETWORK_FIRST = /\.(?:html|js|css|webmanifest)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(PRECACHE);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isFontOrIcon(url) {
  return /\.(?:woff2|png|ico|svg)$/i.test(url.pathname) || url.pathname.includes('/fonts/');
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_VERSION);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true })
      || await cache.match('./index.html')
      || await cache.match('./');
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_VERSION);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  const fresh = await fetch(request);
  if (fresh && fresh.ok) cache.put(request, fresh.clone());
  return fresh;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;

  if (request.mode === 'navigate' || NETWORK_FIRST.test(url.pathname) || url.pathname.endsWith('/')) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (isFontOrIcon(url)) {
    event.respondWith(cacheFirst(request));
    return;
  }
  event.respondWith(networkFirst(request));
});
