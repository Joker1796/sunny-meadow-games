const key='kittens-v3',files=["./","index.html","game.js","speech.js","style.css","icon.png","care.webp","clothes.webp","family.webp","food.webp","fresh.webp","friends.webp","fruits.webp","home3.webp","kit3.webp","menu.webp","nursery.webp","parents.webp","park3.webp","rooms.webp","things.webp","town.webp","toys.webp","vet.webp"]
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 e.respondWith(fetch(e.request).catch(async()=>{const cache=await caches.open(key);return await cache.match(e.request,{ignoreSearch:true})||cache.match('./')}))
})