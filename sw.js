// Pizza Kart Service Worker: speichert alle Dateien, damit das Spiel offline läuft.
const CACHE='pizzakart-pizzakart-v10';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./lib/three.module.js", "./lib/addons/environments/RoomEnvironment.js", "./lib/addons/geometries/RoundedBoxGeometry.js", "./lib/addons/loaders/GLTFLoader.js", "./lib/addons/utils/BufferGeometryUtils.js", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(req,{ignoreSearch:true});
    const net=fetch(req).then(res=>{if(res&&res.ok)c.put(req,res.clone());return res;}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit;}
    const res=await net;return res||c.match('./index.html');
  }));
});
