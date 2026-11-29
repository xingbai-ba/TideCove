// TideCove Service Worker：让 PWA 可安装 + 断网时还能打开壳。
// 注意：第 1 行永远别把注释和代码挤在一起——旧版就是注释吞掉了 `const CACHE`，
// 整个 SW 一装就抛 ReferenceError 死掉，手机于是长期跑着旧缓存页面。
const CACHE = 'tidecove-20261127a';
const SHELL = ['/', '/index.html', '/manifest.json', '/icon-192.png', '/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(SHELL).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // API 和上传文件一律走网络，不缓存
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/uploads/')) return;
  // 只处理同源
  if (url.origin !== location.origin) return;

  // 网络优先：页面永远先拿新的，只有断网才退回缓存。
  // 手机端最怕「一直跑旧前端」，宁可多等一点也不要缓存命中旧 JS。
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('/index.html')))
  );
});
