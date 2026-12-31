// 티업메이트 홈 화면 앱용 서비스 워커
// 원칙: 항상 인터넷에서 최신 파일을 먼저 받고(데이터가 자주 바뀌므로),
// 인터넷이 끊겼을 때만 마지막으로 받아 둔 파일을 보여 준다.
const CACHE = 'teeupmate-v1';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icons/icon-192.png', '/ms-icons.woff', '/scan.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'tm-share').map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // 다른 앱에서 '공유'로 보낸 스코어 사진·글: 기기 안에 잠시 담고 앱 화면을 염 (서버로 보내지 않음)
  if (req.method === 'POST' && new URL(req.url).pathname === '/share-target') {
    e.respondWith((async () => {
      try {
        const form = await req.formData(), c = await caches.open('tm-share');
        const img = form.get('image'), text = [form.get('title'), form.get('text'), form.get('url')].filter(Boolean).join('\n');
        if (img && img.size) await c.put('/shared-image', new Response(img, { headers: { 'content-type': img.type } }));
        else if (text) await c.put('/shared-text', new Response(text));
      } catch (err) {}
      return Response.redirect('/?shared=1', 303);
    })());
    return;
  }
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 다른 사이트(지도·로그인·글꼴 등)와 서버 기능(/api)은 건드리지 않음
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('/index.html')))
  );
});
