// SjakkOla: lar appen starte uten nett. Appen selv hentes fra nett først (så nye versjoner kommer med en gang),
// Stockfish og biblioteker fra lager. Lichess hentes alltid fra nett.
const V='sjakkola-v2';
const SKALL=['./','index.html','manifest.webmanifest','sf/stockfish-19-lite-single.js','sf/stockfish-19-lite-single.wasm','ikon/ikon-192.png','ikon/ikon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SKALL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/')){
      e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
    e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));return}
  if(CDN.test(r.url)){
    e.respondWith(caches.open(V).then(x=>x.match(r).then(h=>{const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque')x.put(r,res.clone());return res}).catch(()=>h);return h||f})));}
});
