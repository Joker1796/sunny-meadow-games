let profile={name:'Вероника',age:3,sex:'girl'},level=0
try{const p=JSON.parse(localStorage.getItem('meadowProfile'));if(p&&typeof p.name==='string'&&p.name.trim()&&p.age>=2&&p.age<=8&&['girl','boy','any'].includes(p.sex))profile=p;level=Number(localStorage.getItem('meadowLevel'))||0;if(!(level>=0&&level<=8&&Number.isInteger(level)))level=0}catch{}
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
function speakText(t){
  return new Promise(resolve=>{
    if(!window.speechSynthesis)return resolve()
    const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';u.rate=.91
    const voices=speechSynthesis.getVoices().filter(v=>/^ru/i.test(v.lang))
    const local=voices.find(v=>v.localService)
    if(local)u.voice=local
    u.onend=u.onerror=resolve;finishVoice=resolve
    speechSynthesis.speak(u)
  })
}
async function say(t,face){
  hush();const id=sequence
  voice=t
  if(!sound)return
  const what=clean(t)
  if(!keys.has(t)||what!==t)return speakText(what)
  const [k,i]=keys.get(t),[offset,duration]=tracks[k][1][i]
  let buffer
  try{buffer=await warm(k)}catch{}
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
    try{localStorage.setItem('meadowProfile',JSON.stringify(profile));localStorage.setItem('meadowLevel',level)}catch{}
    d.close();show();say(tracks[0][0][0])
  }
  d.showModal()
}
const paints=['#37b452','#f23838','#224fe0','#ffe024','#fff','#864324','#23202a','#ff8a13','#822fcd','#ff82ba','#6ecbff','#888c97','#08c9ba','#9cdb24','#8e1837','#e6ca9b','#be99ee','#ffb783','#d40965','#d7a320','#c1ccd5']
const colorNames=["зелёный","красный","синий","жёлтый","белый","коричневый","чёрный","оранжевый","фиолетовый","розовый","голубой","серый","бирюзовый","салатовый","бордовый","бежевый","сиреневый","персиковый","малиновый","золотой","серебристый"]
function drawing(n,c){
 const face='<g fill="#422c31" stroke="white" stroke-width="1"><circle cx="39" cy="56" r="4"/><circle cx="61" cy="56" r="4"/><path d="M46 64Q50 70 54 64" stroke="#683833" fill="none" stroke-width="2.7"/></g>'
 const shapes=[
 '<circle cx="50" cy="50" r="42"/><path d="M14 30Q53 55 86 30M14 70Q54 45 86 70" fill="none" stroke="white" opacity=".55" stroke-width="5"/>',
 '<path d="M64 32Q98 18 91 49Q87 63 66 66" fill="none" stroke="currentColor" stroke-width="12"/><path d="M8 25H75V54Q75 82 42 82T8 54Z"/><ellipse cx="41" cy="25" rx="33" ry="7" fill="#ffefd1"/><path d="M10 85H76" stroke-linecap="round" stroke-width="6"/>',
 '<circle cx="23" cy="24" r="17"/><circle cx="77" cy="24" r="17"/><ellipse cx="50" cy="54" rx="42" ry="37"/>'+face,
 '<rect x="15" y="21" width="70" height="66" rx="12"/><ellipse cx="50" cy="82" rx="34" ry="8"/><ellipse cx="50" cy="21" rx="35" ry="10" stroke="#a9acb2" stroke-width="5"/><path d="M19 28Q40 44 73 30V50Q63 60 62 44Q31 51 24 39Z" fill="white" opacity=".32"/>',
 '<path d="M11 44L16 7L42 26H58L84 7L89 44Q101 91 50 91T11 44Z"/>'+face,
 '<path d="M7 58Q6 39 25 37L36 19H67L80 39Q96 40 95 71H5Z"/><path d="M40 25H63L71 39H31Z" fill="#def5ff"/><g fill="#514451"><circle cx="26" cy="73" r="12"/><circle cx="76" cy="73" r="12"/></g>',
 '<path d="M50 43C-1 -30 -9 62 22 56C-5 95 47 98 50 62C54 98 104 95 78 56C109 62 101 -30 50 43Z"/><path d="M50 43Q32 6 32 28M50 43Q68 6 68 28M50 40V73" fill="none" stroke="#59414a" stroke-width="4"/>',
 '<path d="M50 7L63 32L94 38L72 60L78 91L50 77L22 91L28 60L6 38L37 32Z"/>'+face,
 '<path d="M25 46Q2 -4 27 5Q40 7 45 37H55Q60 7 73 5Q98 -4 75 46Q112 94 50 94T25 46Z"/>'+face]
 return '<svg viewBox="0 0 100 100" style="color:'+c+'" fill="currentColor" stroke="#633c484a" stroke-width="2" stroke-linejoin="round">'+shapes[n]+'<ellipse cx="31" cy="40" rx="7" ry="4" fill="white" opacity=".42" stroke="none"/></svg>'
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
   try{localStorage.setItem('meadowLevel',level)}catch{}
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
 const pair=x=>x+'<g class="mirror" transform="translate(300 0) scale(-1 1)">'+x+'</g>'
 const ear='<g class="ear"><path d="M59 102Q38 -2 66 12Q101 19 125 60Z" fill="url(#ginger)"/><path d="M67 78Q58 24 71 29Q101 41 102 59Z" fill="#f58d86" stroke="none"/></g>'
 const paw='<g class="paw"><path d="M99 187Q91 215 100 252Q123 279 140 250L138 202" fill="url(#ginger)"/><ellipse cx="120" cy="252" rx="25" ry="18" fill="#fff4e3"/><path d="M113 267v-6m12 6v-6" stroke="#dbb8a2" stroke-width="3"/></g>'
 const eye='<g class="eye"><ellipse cx="108" cy="111" rx="21" ry="26" fill="#fff" stroke="none"/><g class="gaze"><ellipse cx="108" cy="112" rx="18" ry="22" fill="url(#iris)" stroke="none"/><ellipse cx="108" cy="108" rx="13" ry="18" fill="#281722" stroke="none"/><circle cx="102" cy="100" r="6.5" fill="white" stroke="none"/><circle cx="115" cy="116" r="3" fill="white" stroke="none"/></g></g><path class="closed" d="M88 117Q107 92 125 117" fill="none" stroke="#562b23" stroke-width="6"/><path class="brow" d="M85 86Q108 83 121 72" stroke="#8c4624" stroke-width="6" fill="none"/><path class="angry" d="M88 82L124 103" stroke="#762e22" stroke-width="9"/>'
 return `<svg viewBox="0 0 300 300" aria-hidden="true">
 <defs>
 <radialGradient id="ginger" cx=".46" cy=".27" r=".78"><stop stop-color="#ffd99a"/><stop offset=".6" stop-color="#ffac5a"/><stop offset="1" stop-color="#e87739"/></radialGradient>
 <linearGradient id="iris" x2="0" y2="1"><stop stop-color="#271927"/><stop offset=".8" stop-color="#79421f"/><stop offset="1" stop-color="#fabb6c"/></linearGradient>
 <radialGradient id="rouge"><stop stop-color="#ff7767"/><stop offset="1" stop-color="#ff7767" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="150" cy="263" rx="110" ry="18" fill="#64332031"/>
 <g stroke="#a9522f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
 <g class="tail" fill="none"><path d="M184 244Q253 262 248 203Q239 156 269 158" stroke-width="34"/><path d="M184 244Q253 262 248 203Q239 156 269 158" stroke="#ffac59" stroke-width="28"/><path d="M248 218L248 213M246 189L246 185" stroke="#d96c30" stroke-width="27"/><path d="M255 164L269 158" stroke="#fff0cd" stroke-width="28"/></g>
 <g class="body">
 <ellipse cx="150" cy="205" rx="74" ry="64" fill="url(#ginger)"/>
 ${pair('<ellipse cx="82" cy="238" rx="28" ry="25" fill="url(#ginger)"/><ellipse cx="86" cy="251" rx="23" ry="15" fill="#fff0d7"/>')}
 <ellipse cx="150" cy="214" rx="47" ry="51" fill="#fff3da" stroke="none"/>
 ${pair(paw)}
 <path d="M93 163Q150 185 207 163" stroke="#269e95" stroke-width="13" fill="none"/>
 <circle cx="150" cy="185" r="13" fill="#ffd54f" stroke="#bd7121"/><path d="M145 181h3" stroke="white" stroke-width="5"/><path d="M150 192v4" stroke-width="5"/>
 <g class="head">${pair(ear)}
 <path d="M54 98Q62 41 131 38L126 28Q142 28 153 39L169 25L171 39Q230 43 246 98L257 111L249 114L255 129Q232 176 150 174Q68 176 45 129L51 114L43 111Z" fill="url(#ginger)"/>
 ${pair('<path fill="#d97132" stroke="none" d="M55 95L78 106L53 105ZM52 116L76 121L54 126ZM108 48Q129 39 128 43L128 70Z"/><ellipse cx="85" cy="133" rx="30" ry="17" fill="url(#rouge)" stroke="none"/>')}
 <path d="M141 43Q150 40 159 43L151 73Z" fill="#db7536" stroke="none"/>
 ${pair(eye)}
 <path d="M99 143Q116 118 150 125Q185 118 201 143Q196 170 150 171Q106 170 99 143" fill="#fffae9" stroke="none"/>
 ${pair('<path d="M96 141L39 134M96 148L45 157" stroke="#955338" fill="none" stroke-width="2.3"/>')}
 <path d="M141 129Q150 124 159 129L150 138Z" fill="#ff8f90" stroke="#974c40"/>
 <g stroke="#67342a" fill="none"><path class="smile" d="M133 144Q142 154 150 138Q158 154 167 144"/><path class="sigh" d="M138 152Q150 141 162 152"/><path class="lick" fill="#f88089" d="M137 141H163Q150 176 137 141"/></g>
 <path class="milkMark" stroke="white" stroke-width="9" fill="none" d="M121 142Q134 137 143 141M157 141Q171 137 180 142"/>
 <g class="heat">${pair('<ellipse cx="87" cy="132" rx="32" ry="23" fill="url(#rouge)" stroke="none"/>')}<path d="M75 59Q53 87 75 87Q93 87 75 59" fill="#92dfff" stroke="white"/></g>
 </g></g></g></svg>`
}
function watchCat(s,cat,x,y){
 const box=cat.getBoundingClientRect()
 const dx=Math.max(-4,Math.min(4,(x-box.left-box.width*.5)*.055)),dy=Math.max(-3,Math.min(4,(y-box.top-box.height*.4)*.055))
 cat.querySelectorAll('.gaze').forEach((p,i)=>p.style.transform='translate('+(i?-dx:dx)+'px,'+dy+'px)')
}
function sparkle(s,x,y,glyph='♥'){
 const p=document.createElement('span')
 p.textContent=glyph;p.className='droplet'
 p.style.left=x+'%';p.style.top=y+'%'
 s.append(p);setTimeout(()=>p.remove(),1000)
}
