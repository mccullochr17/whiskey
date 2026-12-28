/* keeps the whole app on the phone, so it opens with no signal */
const NAME='whiskey-map-26',FILES=["./", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(async k=>{const old=k.filter(n=>n.startsWith('whiskey-map-')&&n!==NAME);await Promise.all(old.map(n=>caches.delete(n)));await self.clients.claim();
 /* anyone still looking at a build from before the shelf gets this one now, not next time. So does a page that was opened to hand over a list, since only this build can read it. */
 const early=old.some(n=>+n.split('-').pop()<20);if(old.length)for(const c of await self.clients.matchAll({type:'window'})){const list=c.url.includes('#a=')?'?26#'+c.url.split('#')[1]:'';if(early||list)c.navigate?.('./'+list).catch(()=>{})}})));
/* answer from the phone first, then fetch a fresh copy for next time */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;const key=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(NAME).then(async c=>{const kept=await c.match(key,{ignoreSearch:true}),fresh=fetch(r.mode==='navigate'?'./':r).then(a=>{if(a.ok)c.put(key,a.clone());return a});if(kept){e.waitUntil(fresh.catch(()=>{}));return kept}return fresh}))});
