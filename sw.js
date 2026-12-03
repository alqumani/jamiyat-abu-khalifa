// Service worker مُعطَّل نهائياً — لا تخزين مؤقت ولا اعتراض على أي طلب.
// هذا الملف موجود فقط لإلغاء تسجيل أي service worker قديم مثبّت على أجهزة
// فتحت النسخ السابقة، حتى لا يقدّم نسخة قديمة مخزّنة من الصفحة.
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(self.registration.unregister().then(() => self.clients.claim()));
});
