const C='j10-v16',A=['/','/app.css?v=16','/app.js?v=16','/icon.svg','/manifest.webmanifest','/pl.js?v=1'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/a/')||u.pathname.startsWith('/s/')||u.pathname.startsWith('/api/'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:u.pathname=='/'}).then(r=>r||caches.match('/'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.title||'Just 10 Minutes',{body:d.body||'Just 10 minutes? You\'ve got this 💪',icon:'/icon-192.png',badge:'/icon-192.png',data:{url:d.url||'/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l)if('focus'in c)return c.focus();return clients.openWindow(e.notification.data.url||'/')}))});
// Local reminder posted from the page when a planned day's time arrives (no push server).
self.addEventListener('message',e=>{const d=e.data||{};if(d.type!=='reminder')return;e.waitUntil(self.registration.showNotification(d.title||'Just 10 Minutes',{body:d.body||'Time for your 10 minutes. Ready when you are.',icon:'/icon-192.png',badge:'/icon-192.png',tag:'just10-reminder',data:{url:'/'}}))});
