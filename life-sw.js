/* LIFE JOURNAL 365 の通知専用。画面やデータの保存はしない */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { }
  e.waitUntil(self.registration.showNotification(d.title || 'LIFE JOURNAL 365', { body: d.body || '', icon: 'lj-icon-192.png', badge: 'lj-icon-192.png', tag: d.tag || 'lj', data: { url: d.url || 'life-journal.html' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const u = new URL(e.notification.data.url, self.registration.scope);
  e.waitUntil((async () => { for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) if (c.url.includes('life-journal.html')) { await c.focus(); c.postMessage({ type: 'lj-open', hash: u.hash }); return; } await self.clients.openWindow(u.href); })());
});
