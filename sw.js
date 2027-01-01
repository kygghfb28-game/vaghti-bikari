// نصب آفلاین: اول اینترنت (تا همیشه تازه باشد)، بدون اینترنت از حافظه
const C='vb-v5';
const FILES=['./','index.html','coup.html','style.css','manifest.json','icon-192.png','icon-512.png',...'vendor-supabase app supabase realtime room game stickers rounds scores invite look bluff anim coup history account home polish medals skins light credit full coup-net icons fx'.split(' ').map(n=>n+'.js')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||Response.error()))});
