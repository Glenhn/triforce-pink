const VERSION='pink-2027-v2';
const saved = ['./','index.html','manifest.webmanifest','style.css','app.js','exercises.js','plan.js','poses.js',
  'assets/icon-192.png','assets/icon-512.png','assets/training.jpg','assets/tri.jpg','assets/BarlowCondensed-Bold.ttf','assets/OFL.txt',
  ...Array.from({length:13},(_,i)=>'assets/pose-'+(i+1)+'.jpg')];
const namePrefix='triforce@'+self.registration.scope+'#';
const cacheName=namePrefix+VERSION;
let saving;
function fillCache(){
 if(!saving)saving=(async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(saved.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));
 })().finally(()=>{saving=null});
 return saving;
}
self.addEventListener('install', event=>event.waitUntil((async()=>{
 await fillCache();
 await self.skipWaiting();
})()));
self.addEventListener('message',event=>{
 if(event.data!=='verify-offline'||!event.ports[0])return;
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  const verified=async()=>{const entries=await cache.keys();return saved.every(path=>entries.some(q=>q.url===new URL(path,self.registration.scope).href))};
  if(!await verified())await fillCache();
  event.ports[0].postMessage(await verified());
 })().catch(()=>event.ports[0].postMessage(false)));
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(namePrefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  return await cache.match(event.request,{ignoreSearch:true})||fetch(event.request);
 })());
});
