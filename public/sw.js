const cacheName = 'filament-studio-v0.1.2-ui3';
const paths = [
  './',
  './app.js',
  './ui.js',
  './i18n.js',
  './en.js',
  './ja.js',
  './sv.js',
  './inventory-store.js',
  './sync.js',
  './model.js',
  './guide.js',
  './material-data.js',
  './style.css',
  './logo.svg',
  './app.webmanifest',
  './icon-192.png',
  './icon-512.png',
];
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await Promise.all(
        paths.map(async (path) => {
          const response = await fetch(path, { cache: 'reload' });
          if (!response.ok || response.redirected) throw Error('无法缓存应用');
          await cache.put(path, response);
        }),
      );
    })(),
  ),
);
self.addEventListener('activate', (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('filament-studio-') && k !== cacheName)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
// Cache the application shell only. Account data always goes through the API.
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
    url.origin !== location.origin ||
    url.pathname.startsWith('/api/') ||
    url.pathname.endsWith('/app.webmanifest') ||
    url.pathname.endsWith('/icon-192.png') ||
    url.pathname.endsWith('/icon-512.png')
  ) {
    // Chromium's installer should see the deployed manifest and icons; cached copies remain available offline.
    if (
      event.request.method === 'GET' &&
      url.origin === location.origin &&
      /\/(app\.webmanifest|icon-(192|512)\.png)$/.test(url.pathname)
    ) {
      event.respondWith(
        fetch(event.request).catch(
          async () =>
            (await (await caches.open(cacheName)).match(event.request)) || Response.error(),
        ),
      );
    }
    return;
  }
  // Serve the HTML and modules from the same release while an update is waiting.
  const shellNavigation = event.request.mode === 'navigate' && url.pathname === '/';
  if (shellNavigation || paths.some((p) => new URL(p, location.href).pathname === url.pathname))
    event.respondWith(
      caches
        .open(cacheName)
        .then((cache) =>
          cache.match(shellNavigation ? './' : event.request, { ignoreSearch: true }),
        )
        .then((response) => response || fetch(event.request)),
    );
});
