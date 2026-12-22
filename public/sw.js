/* MONIX Offline-First Service Worker (Shell + Static Assets + Local Hero Video Cache) */
const SHELL_CACHE = 'monix-shell-v1';
const RUNTIME_CACHE = 'monix-runtime-v1';
const MEDIA_CACHE = 'monix-media-v1';

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/favicon.ico',
  '/assets/favicon-64.png',
  '/assets/favicon-192.png',
  '/assets/aura-icon.webp',
  '/assets/hero-portrait.webp',
  '/assets/hero-landscape.webp',
  '/assets/load.mp4',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => undefined)
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const allowed = new Set([SHELL_CACHE, RUNTIME_CACHE, MEDIA_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !allowed.has(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function isBypassHost(url) {
  return (
    url.hostname.includes('api.telegram.org') ||
    url.hostname.includes('script.google.com') ||
    url.hostname.includes('script.googleusercontent.com') ||
    url.hostname.includes('generativelanguage.googleapis.com')
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (isBypassHost(url)) return;

  // Handle cached MP4 videos (supports offline & Range requests)
  if (url.origin === self.location.origin && url.pathname.endsWith('.mp4')) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(url.pathname);
        if (cached) {
          const rangeHeader = req.headers.get('range');
          if (!rangeHeader) return cached;

          const buf = await cached.arrayBuffer();
          const bytes = rangeHeader.replace(/bytes=/, '').split('-');
          const start = parseInt(bytes[0], 10) || 0;
          const end = bytes[1] ? Math.min(parseInt(bytes[1], 10), buf.byteLength - 1) : buf.byteLength - 1;
          const slice = buf.slice(start, end + 1);
          return new Response(slice, {
            status: 206,
            statusText: 'Partial Content',
            headers: {
              'Content-Type': 'video/mp4',
              'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
              'Accept-Ranges': 'bytes',
              'Content-Length': String(slice.byteLength),
            },
          });
        }

        // Not cached yet — stream from network cleanly (HeroSection downloads full copy locally in background)
        try {
          return await fetch(req);
        } catch {
          return (await caches.match(url.pathname)) || Response.error();
        }
      })
    );
    return;
  }

  // SPA navigation: network-first, offline fallback to cached /index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put('/index.html', copy)).catch(() => undefined);
          return res;
        })
        .catch(async () => (await caches.match('/index.html')) || (await caches.match('/')))
    );
    return;
  }

  // Same-origin JS/CSS/images & Google Fonts: stale-while-revalidate
  const isStaticSameOrigin =
    url.origin === self.location.origin &&
    /\.(?:js|css|webp|png|jpg|jpeg|svg|ico|woff2?|ttf)$/.test(url.pathname);
  const isFontHost =
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  if (isStaticSameOrigin || isFontHost) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const networkPromise = fetch(req)
          .then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) {
              cache.put(req, res.clone()).catch(() => undefined);
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkPromise;
      })
    );
  }
});
