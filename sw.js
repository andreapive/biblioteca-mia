'use strict';
const CACHE='biblioteca-mia-shell-v082';
const SHELL=['./','./index.html','./style.css?v=082','./app.js?v=082','./manifest.json','./icon.svg','./icon-192.png','./icon.svg?v=082','./icon-192.png?v=082','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k.startsWith('biblioteca-mia-shell-')||k==='biblioteca-v1')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 // Navigation is network-first so an update is seen on the next visit. Offline fallback is the installed shell.
 if(req.mode==='navigate'){event.respondWith(fetch(req).then(async response=>{if(response.ok){let cache=await caches.open(CACHE);await cache.put('./index.html',response.clone());}return response;}).catch(async()=>await caches.match('./index.html')||Response.error()));return;}
 // Versioned local assets are safe to serve from cache. Never cache searches or personal data.
 if(SHELL.some(path=>new URL(path,self.registration.scope).href===u.href))event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
