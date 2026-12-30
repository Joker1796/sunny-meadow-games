let profile={name:'Вероника',age:3,sex:'girl'},level=0
try{const p=JSON.parse(localStorage.getItem('meadowProfile'));if(p&&typeof p.name==='string'&&p.name.trim()&&p.age>=2&&p.age<=8&&['girl','boy','any'].includes(p.sex))profile=p}catch{}
const clean=t=>t.replaceAll('Вероника',()=>profile.name)
const audioBuffers=[],keys=new Map()
tracks.forEach(([rows],k)=>rows.forEach((t,i)=>keys.set(t,[k,i])))
let playing,sequence=0,finishVoice,petCleanup=()=>{}
function hush(){
  sequence++;window.speechSynthesis?.cancel()
  if(playing){playing.onended=null;playing.stop();playing=null}
  if(finishVoice){finishVoice();finishVoice=null}
}
function warm(k){
  if(!window.AudioContext)return
  ctx??=new AudioContext()
  ctx.resume().catch(()=>{})
  if(!audioBuffers[k]){
    const bytes=Uint8Array.from(atob(tracks[k][2]),x=>x.charCodeAt(0))
    audioBuffers[k]=ctx.decodeAudioData(bytes.buffer).catch(()=>null)
  }
  return audioBuffers[k]
}
let mealVoice
function chooseMealVoice(){
 const ru=window.speechSynthesis?.getVoices().filter(v=>/^ru/i.test(v.lang)&&v.localService)||[]
 mealVoice=ru.find(v=>/premium|enhanced|natural|улучш/i.test(v.name))||ru.find(v=>/milena|katya|irina|svetlana/i.test(v.name))||ru[0]||null
}
function speakText(t){
  return new Promise(resolve=>{
    if(!window.speechSynthesis)return resolve()
    const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';u.rate=.91
    const voices=speechSynthesis.getVoices().filter(v=>/^ru/i.test(v.lang))
    const local=voices.find(v=>v.localService)
    if(game===0){if(mealVoice)u.voice=mealVoice}else if(local)u.voice=local
    const complete=()=>{if(finishVoice===complete)finishVoice=null;clearTimeout(limit);resolve()}
    const limit=setTimeout(complete,Math.max(6500,t.length*160))
    u.onend=u.onerror=complete;finishVoice=complete
    speechSynthesis.speak(u)
  })
}
async function say(t,face){
  hush();const id=sequence
  voice=t
  if(!sound)return
  const what=clean(t)
  if(game===0&&window.speechSynthesis)return speakText(what)
  if(!keys.has(t)||what!==t)return speakText(what)
  const [k,i]=keys.get(t),[offset,duration]=tracks[k][1][i]
  let buffer
  try{buffer=await warm(k)}catch{}
  if(id!==sequence)return
  if(buffer&&ctx.state==='suspended')try{await ctx.resume()}catch{}
  if(id!==sequence)return
  if(!buffer||ctx.state!=='running')return speakText(what)
  const src=ctx.createBufferSource()
  src.buffer=buffer;src.connect(ctx.destination);playing=src
  return new Promise(resolve=>{
    finishVoice=resolve
    src.onended=()=>{if(playing===src){playing=null;finishVoice=null}resolve()}
    const start=ctx.currentTime
    src.start(start,offset,duration)
    if(face){
      const samples=buffer.getChannelData(0)
      function lips(){
        if(playing!==src)return
        const a=Math.floor((ctx.currentTime-start+offset)*buffer.sampleRate)
        let peak=0
        for(let n=a;n<a+buffer.sampleRate*.05;n+=9)peak=Math.max(peak,Math.abs(samples[n]||0))
        face.setAttribute('class',peak>.1?'face':'face rest')
        requestAnimationFrame(lips)
      }
      lips()
    }
  })
}
function settings(){
  const d=document.createElement('dialog')
  d.innerHTML=`<form><h2>Настройки</h2><label>Имя ребёнка<input required maxlength="30" autocomplete="off" name="kid"></label><button type="button" class="listen">Послушать имя</button><label>Возраст<select name="age">${[2,3,4,5,6,7,8].map(v=>'<option value="'+v+'">'+v+(v<5?' года':' лет')+'</option>').join('')}</select></label><label>Пол<select name="sex"><option value="girl">Девочка</option><option value="boy">Мальчик</option><option value="any">Не указывать</option></select></label><p>Возраст меняет размер пузырьков и число картинок в игре с цветами. Настройки хранятся на этом устройстве.</p><footer><button type="button">Закрыть</button><button class="save">Сохранить</button></footer></form>`
  document.body.append(d)
  const f=d.querySelector('form'),fields=f.elements
  fields.kid.value=profile.name;fields.age.value=profile.age;fields.sex.value=profile.sex
  d.querySelector('.listen').onclick=()=>{hush();const n=fields.kid.value.trim();if(n)speakText('Привет, '+n+'!')}
  d.querySelector('footer button').onclick=()=>d.close()
  d.onclose=()=>d.remove()
  f.onsubmit=e=>{
    e.preventDefault();const name=fields.kid.value.trim()
    if(!name)return fields.kid.focus()
    if(name!==profile.name){level=0;need=0}
    profile={name,age:Number(fields.age.value),sex:fields.sex.value}
    try{localStorage.setItem('meadowProfile',JSON.stringify(profile))}catch{}
    d.close();show();say(tracks[0][0][0])
  }
  d.showModal()
}
const paints=['#37b452','#f23838','#224fe0','#ffe024','#ffffff','#864324','#23202a','#ff8a13','#822fcd','#ff82ba','#6ecbff','#888c97','#08c9ba','#9cdb24','#8e1837','#e6ca9b','#be99ee','#ffb783','#d40965','#d7a320','#c1ccd5']
const colorNames=["зелёный","красный","синий","жёлтый","белый","коричневый","чёрный","оранжевый","фиолетовый","розовый","голубой","серый","бирюзовый","салатовый","бордовый","бежевый","сиреневый","персиковый","малиновый","золотой","серебристый"]
// One painted sprite per level. The middle tones carry the target color.
function drawing(n,c){
 const [x,y,w,h]=[[26,27,377,371],[428,42,406,354],[844,6,387,403],[32,426,363,388],[398,413,402,396],[814,418,448,383],[4,855,414,373],[420,828,411,397],[874,810,365,428]][n]
 const id='ink'+c.slice(1)
 const channels=['R','G','B'].map((ch,i)=>{
   const v=parseInt(c.slice(1+2*i,3+2*i),16)/255
   const a=[.035,.065,v*.39+.06,v*.68,v*.89,v,Math.min(1,v*1.045+.035),v+(1-v)*.59,1]
   return '<feFunc'+ch+' type="table" tableValues="'+a.join(' ')+'"/>'
 }).join('')
 const size=Math.max(w,h)*1.12
 return '<svg viewBox="'+[x+(w-size)/2,y+(h-size)/2,size,size].join(' ')+'" aria-hidden="true"><defs><clipPath id="crop'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath><filter id="'+id+'" color-interpolation-filters="sRGB"><feComponentTransfer>'+channels+'</feComponentTransfer></filter></defs><g clip-path="url(#crop'+id+')"><image x="0" y="0" width="1263" height="1246" href="paint.webp" filter="url(#'+id+')"/></g></svg>'
}
function colorsGame(s,tray,hint){
 main.classList.add('colors')
 const count=level?5+level*2:4
 const n=profile.age<3?2:profile.age<5?3:4
 const pool=Array.from({length:count},(_,i)=>i)
 const zoo=['Коала','Носорог','Павлин','Верблюд','Бегемот','Лев','Паук','Таракан','Лиса']
 let queue=[],deadline=0,errors=0,hits=0,lock=false,current=-1
 function nextButton(t,fn){const b=document.createElement('button');b.className='again';b.textContent=t;b.onclick=fn;tray.append(b)}
 function finish(){
   clearTimeout(timer);lock=true
   s.replaceChildren();tray.replaceChildren()
   if(errors>1||hits===0){
     s.innerHTML='<div class="retry">'+drawing(level,paints[current])+'<p>Верных ответов — '+hits+'</p></div>'
     hint(tracks[1][0][30]);nextButton('Ещё раз',()=>show(4));return
   }
   const won=level
   s.innerHTML='<article><h2>'+zoo[won]+'</h2><div class="wild" style="background-position:'+won%3*50+'% '+Math.floor(won/3)*50+'%"></div></article>'
   hint(tracks[1][0][21+won])
   level=(won+1)%9
   
   nextButton(won===8?'С первого уровня':'Дальше',()=>show(4))
   s.onclick=()=>say(tracks[1][0][21+won])
 }
 function question(){
   if(performance.now()>=deadline)return finish()
   if(!queue.length){
     queue=mix(pool)
     const fresh=level===0?pool:pool.slice(level===1?-3:-2)
     if(!hits)queue=[...mix(fresh),...queue.filter(x=>!fresh.includes(x))]
     if(queue[0]===current)queue.push(queue.shift())
   }
   current=queue.shift();lock=false
   const options=mix([current,...mix(pool.filter(x=>x!==current)).slice(0,n-1)])
   const grid=s.querySelector('.choices');grid.replaceChildren()
   hint(tracks[1][0][current])
   for(const id of options){
     const b=document.createElement('button')
     b.setAttribute('aria-label',colorNames[id]);b.innerHTML=drawing(level,paints[id])
     b.onclick=()=>{
       if(lock||performance.now()>=deadline)return
       if(id!==current){
         errors++;b.disabled=true;b.animate([{rotate:'-8deg'},{rotate:'8deg'},{rotate:'0deg'}],370)
         ping(230);return
       }
       lock=true;hits++;joy('⭐');s.querySelector('b').textContent='★ '+hits
       b.animate([{scale:1},{scale:1.13},{scale:1}],500)
       setTimeout(()=>{if(grid.isConnected&&s.isConnected)question()},690)
     }
     grid.append(b)
   }
 }
 s.innerHTML='<div class="status"><span>Уровень '+(level+1)+'</span><time>0:35</time><b>★ 0</b></div><progress max="35" value="35"></progress><div class="choices" style="--cols:'+(n===4?2:n)+'"></div>'
 function tick(){
   const left=(deadline-performance.now())/1000
   if(left<=0)return finish()
   s.querySelector('time').textContent='0:'+String(Math.ceil(left)).padStart(2,'0')
   s.querySelector('progress').value=left
   timer=setTimeout(tick,Math.min(120,1000*left))
 }
 deadline=performance.now()+35000;question();tick()
}
function drawKitty(){
 return '<span class="shadow"></span><span class="coat"><span class="blink"></span></span>'
}
function watchCat(s,cat,x,y){
 if(cat.classList.contains('run'))return
 const b=cat.getBoundingClientRect()
 const dx=(x-b.left-b.width/2)/b.width
 cat.style.setProperty('--lean',Math.max(-6,Math.min(6,dx*11))+'deg')
}
function sparkle(s,x,y,glyph='♥'){
 const p=document.createElement('span')
 p.textContent=glyph;p.className='droplet'
 p.style.left=x+'%';p.style.top=y+'%'
 s.append(p);setTimeout(()=>p.remove(),1000)
}
