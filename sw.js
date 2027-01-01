const CACHE='zigs-pages-v28';
const shell=['./','./test-tone.mp3','./index.html','./accounts.js?v=28','./app.js?v=28','./device.js?v=28','./vault.js','./strength.js','./library.js','./listens.js','./music.css?v=28','./icon.svg','./icon-192.png','./icon-512.png','./manifest.json','./fonts/Inter-400Regular.woff','./fonts/Inter-700Bold.woff','./art/fjord.webp',...Array.from({length:6},(_,i)=>'./art/cover-'+i+'.webp')];
const known=new Set(shell.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^zigs-pages-v[0-9]/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.mode==="navigate"&&new URL(e.request.url).pathname===new URL(self.registration.scope).pathname){e.respondWith(fetch(e.request,{cache:"no-cache"}).catch(()=>caches.match("./")));return}
  if(e.request.method!=='GET'||!known.has(e.request.url))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async response=>{
    if(response.ok&&!response.redirected)try{await (await caches.open(CACHE)).put(e.request,response.clone())}catch{}
    return response;
  }).catch(()=>caches.match(e.request)));
});
