// 얼마파라 서비스워커: 설치(홈 화면 추가)용. 캐시 없이 항상 최신 파일을 네트워크에서 받음.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate")return;
  e.respondWith(fetch(e.request).catch(()=>new Response("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><p style='font:18px sans-serif;padding:24px'>인터넷 연결 확인 필요. 연결 후 다시 열기.</p>",{headers:{"Content-Type":"text/html; charset=utf-8"}})));
});
