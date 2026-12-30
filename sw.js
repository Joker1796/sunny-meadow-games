const root=new URL('./',self.location.href)
const key='meadow-'+root.pathname+'-v11'
const assets=['./','treasures.webp','friends.webp','groom.webp','sparkles.webp','winter.js','winter.webp','baubles.webp','nursery.webp','family.webp','outfits.webp','vet.webp','paint.webp','turn.webp','menu.webp','fresh.webp','purr.webp','play.js','rooms.webp','zoo.webp','pals.webp','icon.png','girl.webp','food.webp','extra.webp','fruits.webp','kit.webp','toys.webp','mood.webp','care.webp','lunch.js','lunch-audio.js','games.js','games.css']
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(key)
  await cache.addAll(assets.map(a=>new URL(a,root).href))
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url)
  if(e.request.method!=='GET'||url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return
  const suffix=url.pathname.slice(root.pathname.length)
  const file=!suffix||suffix==='index.html'?'./':suffix
  if(!assets.includes(file))return
  e.respondWith((async()=>{
    const cache=await caches.open(key)
    const local=new URL(file,root).href
    if(file!=='./'){
      const response=await cache.match(local)
      if(response)return response
    }
    try{return await fetch(e.request)}catch{return cache.match(local)}
  })())
})
