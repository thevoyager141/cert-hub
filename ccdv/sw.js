/* 예전 주소(cert-hub/ccdv)의 오프라인 저장 해제
   사이트는 https://thevoyager141.github.io/ccdv-academy/ 로 옮김.
   이 주소에서 저장했던 화면을 지우고 스스로 등록을 해제함. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k === "ccdv-v1").map(k => caches.delete(k)));
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: "window" });
    wins.forEach(c => { try { c.navigate(c.url); } catch (err) {} });
  })());
});
