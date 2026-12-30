'use strict'
const app=document.querySelector('main')
const names=['Карамелька','Коржик','Компот']
const places=['Кухня','Спальня','Ванная','Игровая','Во дворе','Кондитерская','Магазин','Больница','День рождения','Гардероб','Рыбалка','На море','Поезд']
const sets=[[0,1,2,3,8],[5,6,7,9],[4,10,11,12]]
const covers=['m0','c7','p0','t2','t3','p9','p10','v1','p13','p18','p24','p20','p23']
const symbols={home:'<path d="M3 11 12 3 21 11M5 10V21H10V15H14V21H19V10" fill="none"/>',sound:'<path d="M3 9H7L12 5V19L7 15H3Z"/><path fill="none" d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>',mute:'<path d="M3 9H7L12 5V19L7 15H3Z"/><path d="M16 9L22 15M16 15L22 9"/>',again:'<path fill="none" d="M4 10A8 8 0 1 1 5 17M4 4V10H10"/>',town:'<path d="M3 9L5 3H19L21 9Q20 14 15 10Q12 14 9 10Q4 14 3 9M5 13V21H19V13M10 21V15H14V21"/>',walk:'<path d="M11 20V5L6 2M11 6H19L22 9L19 12H11M11 14H5L2 17L5 20H11"/>'}
const svg=id=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+symbols[id]+'</svg>'
const atlases={o:['clothes',3,3],p:['things',5,5],k:['family',3,3],t:['nursery',4,3],f:['fruits',3,3],v:['vet',3,3],c:['care',3,3],m:['menu',4,4],a:['fresh',4,4],d:['food',3,3],y:['toys',4,4]}
const labels={o:'Сиреневое платье|Дождевик|Морской костюм|Шубка|Комбинезон|Голубое платье|Бантики|Чёлка|Хвостики',p:'Мыло|Душ|Полотенце|Щётка|Пластырь|Миска|Венчик|Яйцо|Мука|Торт|Тележка|Корзина|Касса|Подарок|Шарик|Корона|Бантик|Очки|Панама|Кеды|Замок|Ведёрко|Сундук|Поезд|Рыбка',t:'Пирамидка|Неваляшка|Мишка|Мяч|Паровозик|Зайка|Кукла|Уточка|Машинка|Барабан|Лошадка|Робот',f:'Апельсин|Банан|Клубника|Морковь|Огурец|Яблоко|Груша|Виноград|Арбуз',v:'Лапка|Стетоскоп|Лекарство|Фонарик|Фен|Лупа|Компресс|Душ|Колючка',c:'Лоток|Совок|Песок|Градусник|Вода|Плед|Доктор|Подушка|Домик',m:'Блинчики|Сырники|Оливье|Салат|Шашлык|Рис|Гречка|Борщ|Пельмени|Винегрет|Салат|Курица|Пирожное|Кекс|Эклер|Тарталетка',a:'Груша|Персик|Виноград|Сливы|Вишня|Клубника|Ананас|Манго|Огурец|Перец|Кукуруза|Брокколи|Цветная капуста|Баклажан|Редис|Авокадо',d:'Макароны|Пюре|Вода|Чай|Сок|Каша|Пирожное|Банан|Морковь',y:'Мяч|Мышка|Бабочка|Лапка|Корм|Ложка|Молоко|Салфетка|Лежанка|Луна|Дерево|Цветок|Ванна|Губка|Аптечка|Рыбка'}
const label=id=>labels[id[0]]?.split('|')[+id.slice(1)]||'Играть'
function node(tag,cls='',parent){
 const n=document.createElement(tag);n.className=cls;parent?.append(n);return n
}
function btn(parent,cls,name,fn){
 const b=node('button',cls,parent);b.setAttribute('aria-label',name);b.onclick=fn;return b
}
function paint(n,file,i,cols,rows){
 n.style.backgroundImage='url('+file+'.webp)'
 n.style.backgroundSize=cols*100+'% '+rows*100+'%'
 n.style.backgroundPosition=(i%cols)*100/(cols-1)+'% '+Math.floor(i/cols)*100/(rows-1)+'%'
 return n
}
function art(id,parent){
 const [file,w,h]=atlases[id[0]]
 const a=paint(node('span','art',parent),file,Number(id.slice(1)),w,h)
 if(id==='p17')a.style.clipPath='inset(8% 6% 8% 1%)'
 if(id==='p19')a.style.clipPath='inset(8% 1% 3% 1%)'
 if(id==='p23')a.style.clipPath='inset(1% 3% 1% 1%)'
 return a
}
function backdrop(n,i){return i<4?paint(n,'rooms',i,2,2):paint(n,'town',i-4,3,3)}
function pos(n,x,y,w){
 Object.assign(n.style,{left:x+'%',top:y+'%',width:w+'%'});return n
}
function sample(arr){return arr[Math.floor(Math.random()*arr.length)]}
let sound=true,ctx,decoded,source,speech=0,serial=0
function unlock(){
 if(!sound||!window.AudioContext)return
 ctx??=new AudioContext();ctx.resume().catch(()=>{})
 decoded??=ctx.decodeAudioData(Uint8Array.from(atob(lines[2]),c=>c.charCodeAt(0)).buffer).catch(()=>null)
}
document.addEventListener('pointerdown',unlock,{passive:true})
function quiet(){serial++;if(source){source.stop();source=null}}
async function talk(n){
 quiet();speech=n;const token=serial
 if(!sound)return
 unlock();const audio=await decoded
 if(!audio||token!==serial)return
 source=ctx.createBufferSource();source.buffer=audio;source.connect(ctx.destination);source.start(0,...lines[1][n])
}
function tone(hz=620,d=.15,wait=0,end=hz*1.22){
 if(!ctx||!sound)return
 const osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+wait
 osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(end,t+d)
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.085,t+.018);g.gain.exponentialRampToValueAtTime(.001,t+d)
 osc.connect(g);g.connect(ctx.destination);osc.start(t);osc.stop(t+d+.01)
}
let tab=0,room=-1,who=0,scene,bar,hint,hero,epoch=0,ghost
const closet=[{},{},{}]
const later=(fn,ms)=>{const token=epoch;setTimeout(()=>{if(token===epoch)fn()},ms)}
function header(i){
 epoch++;ghost?.remove();quiet();app.replaceChildren();app.className=i<0?'':'inside';room=i
 const h=node('header','',app)
 const homeBtn=btn(h,'round',i<0?'Позвать котят':'Домой',()=>i<0?talk(0):home())
 if(i<0)art('y0',homeBtn);else homeBtn.innerHTML=svg('home')
 const title=node(i<0?'h1':'h2','',h)
 title.innerHTML=i<0?'Три <em>кота</em>':places[i]
 const audio=btn(h,'round','Звук',()=>{sound=!sound;audio.innerHTML=svg(sound?'sound':'mute');if(sound)talk(speech);else quiet()})
 audio.innerHTML=svg(sound?'sound':'mute')
}
function costume(n,i){
 n.querySelectorAll('.wear').forEach(a=>a.remove())
 for(const [key,id] of Object.entries(closet[i])){
  const coords={dress:[50,75,[35,39,47][i]],hair:[50,26,54],hat:[50,19,44],bow:[65,26,22],eyes:[[54,46,48],[47,44,53],[46,41,51]][i],shoes:[50,91,24]}[key]
  const a=pos(art(id,n),...coords);a.classList.add('wear','slot',key)
  if(key==='dress'){a.style.height='26%';a.style.zIndex='3'}
  if(key==='hair'){a.style.height='32%';a.style.zIndex='4'}
 }
}
function pose(n,k=0){
 const id=+n.dataset.kit
 paint(n.firstChild,'family',id+k*3,3,3)
 n.classList.toggle('joy',k===1);n.classList.toggle('asleep',k===2)
 n.querySelectorAll('.wear').forEach(w=>w.hidden=k===2)
}
function cheer(n=hero){
 if(!n?.isConnected||n.dataset.asleep)return
 pose(n,1);const count=n.turn=(n.turn||0)+1
 later(()=>{if(n.turn===count&&!n.dataset.asleep)pose(n)},970)
}
function actor(parent,i,x,y,w){
 const n=btn(parent,'actor',names[i],()=>{cheer(n);talk(14+i)})
 n.dataset.kit=i;art('k'+i,n);costume(n,i)
 pos(n,x,y,w);n.firstChild.style.animationDelay=-i*.61+'s'
 return n
}
function home(){
 header(-1)
 const banner=node('section','hero',app);backdrop(node('div','backdrop',banner),4)
 for(const [j,x] of [[0,28],[1,71]]){
  const adult=btn(banner,'adult',j?'Папа':'Мама',()=>{tone(j?330:620);adult.animate([{rotate:'0deg'},{rotate:'-6deg'},{rotate:'7deg'},{rotate:'0deg'}],660)})
  adult.style.left=x+'%'
  paint(node('span','art',adult),'parents',j,2,2).style.backgroundSize='200% 100%'
 }
 for(const [i,x] of [[0,22],[1,50],[2,78]]){
  const n=actor(banner,i,x,0,34);n.style.removeProperty('top');n.style.removeProperty('width')
  if(i===1)pose(n,1)
 }
 const tabs=node('nav','tabs',app),tiles=node('section','tiles',app)
 function choose(i){
  tab=i;[...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  tiles.replaceChildren()
  for(const id of sets[i]){
   const b=btn(tiles,'',places[id],()=>enter(id))
   const pic=backdrop(node('span','picture',b),id)
   art(covers[id],pic);b.append(places[id])
  }
 }
 ;['Дом','Город','Поездки'].forEach((s,i)=>{
  const b=btn(tabs,'',s,()=>{choose(i);tone(460+i*70)})
  b.innerHTML=svg(['home','town','walk'][i])+s
 })
 choose(tab);speech=0
}
function say(i,speak=true){
 hint.innerHTML=svg('sound');hint.append(lines[0][i]);hint.onclick=()=>talk(i)
 if(speak)talk(i);else speech=i
}
function sparkle(x=50,y=45){
 tone(580);tone(860,.19,.1)
 for(let i=0;i<7;i++){
  const a=pos(node('i','star',scene),x,y,6);a.textContent=i%2?'✦':'♥'
  if(i%2===0)a.style.color='#ed6080'
  const angle=i*Math.PI*2/7
  a.animate([{transform:'scale(.3)'},{transform:'translate('+Math.cos(angle)*80+'px,'+Math.sin(angle)*80+'px) scale(1.15)',opacity:0}],{duration:820,easing:'ease-out'}).onfinish=()=>a.remove()
 }
}
function item(id,x,y,w,fn,alt){
 const n=pos(btn(scene,'placed',alt||label(id),fn),x,y,w);art(id,n);return n
}
function spot(name,x,y,w,fn,h=w){
 const b=pos(btn(scene,'placed glow',name,fn),x,y,w);b.style.height=h+'%';return b
}
function action(text,fn){
 const b=btn(bar,'label',text,fn);b.textContent=text;return b
}
function restart(){action('Ещё раз',()=>enter(room))}
function finish(n=42){
 bar.replaceChildren();cheer();sparkle();say(n);restart()
}
function count(txt){let n=scene.querySelector('.badge')||node('div','badge',scene);n.textContent=txt;return n}
function tool(id,fn,alt){
 const b=btn(bar,'',alt||label(id),null);art(id,b)
 let start=null,lastTouch=-1000
 const reset=()=>{start=null;ghost?.remove();ghost=null;b.style.opacity=''}
 b.onpointerdown=e=>{
  if(!e.isPrimary||b.disabled)return
  start=[e.clientX,e.clientY];b.setPointerCapture(e.pointerId)
 }
 b.onpointermove=e=>{
  if(!start||!e.isPrimary)return
  if(!ghost&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<7)return
  if(!ghost){ghost=art(id,app);ghost.classList.add('ghost');b.style.opacity='.5'}
  ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'
 }
 b.onpointerup=e=>{
  if(!start||!e.isPrimary)return
  const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height
  const drag=!!ghost;lastTouch=performance.now();reset()
  if(!drag||x>=-6&&x<=106&&y>=-6&&y<=106)fn(b,drag?{x,y}:null)
 }
 b.onlostpointercapture=b.onpointercancel=reset
 b.onclick=e=>{if(e.detail===0&&performance.now()-lastTouch>400)fn(b,null)}
 return b
}
function fly(id,x,y,w){
 const a=pos(art(id,scene),x,y,w);a.classList.add('slot')
 a.animate([{transform:'translateY(38cqw) scale(1.35)'},{transform:'scale(1)',offset:.7},{transform:'scale(.15)',opacity:0}],{duration:610,easing:'ease-out'}).onfinish=()=>{a.remove()}
}
function enter(i,introduce=false){
 header(i)
 const faces=node('div','faces',app)
 names.forEach((name,j)=>{
  const b=btn(faces,'',name,()=>{if(j!==who){
   who=j
   if([7,8].includes(i)||!hero.isConnected){enter(i,true);return}
   hero.dataset.kit=j;hero.setAttribute('aria-label',names[j]);costume(hero,j);pose(hero,hero.dataset.asleep?2:0)
   Array.from(faces.children).forEach((face,k)=>face.setAttribute('aria-pressed',j===k))
  }
  cheer();talk(14+j)})
  art('k'+j,b);b.append(name);b.setAttribute('aria-pressed',j===who)
 })
 scene=backdrop(node('section','scene',app),i)
 hint=btn(app,'hint','Повторить подсказку',null);bar=node('section','controls',app)
 hero=actor(scene,who,50,58,65)
 say(i+1,!introduce)
 ;[kitchen,sleep,bath,playroom,garden,bakery,market,clinic,party,wardrobe,lake,beach,train][i]()
 if(introduce)talk(14+who)
}

function kitchen(){
 pos(hero,61,60,66)
 let fridge,menu=0
 const choices=[['m0','d5','f5','d4'],['m1','m7','d0','m13'],['f2','a3','f8','a4']]
 function open(){
  fridge?.remove();tone();say(1)
  bar.replaceChildren()
  for(const id of choices[menu])tool(id,()=>{fly(id,62,51,24);later(()=>{cheer();talk(17);sparkle(60,43)},520)})
  action('Другая еда',()=>{menu=(menu+1)%3;open()})
  action('Готовить',()=>enter(5))
 }
 fridge=spot('Холодильник',15,43,24,open,43)
 say(43);tool('f5',open);action('Открыть',open)
}
function sleep(){
 pos(hero,65,67,50)
 const bed=spot('Кроватка',28,49,49,lie,27)
 function lie(){
  bed.remove();pos(hero,30,40,41);hero.style.rotate='-10deg'
  hero.dataset.asleep='yes';pose(hero,2)
  const blanket=pos(art('c5',scene),32,54,42);blanket.classList.add('slot')
  bar.replaceChildren();say(44)
  const lamp=spot('Лампа',88,37,19,night,23)
  function night(){
   lamp.remove();scene.classList.add('night');bar.replaceChildren();say(18)
   for(const j of [0,1,2]){
    const z=pos(node('span','star',scene),45+6*j,27-6*j,8)
    z.textContent='z';z.style.color='white';z.classList.add('float')
   }
   const wake=()=>{enter(1);say(19);cheer()}
   hero.onclick=wake;tool('y9',wake);action('Разбудить',wake)
  }
  tool('y9',night);action('Выключить свет',night)
 }
 tool('c7',lie);action('Спать',lie)
}
function bath(){
 const dirt=[[36,47],[63,46],[52,72]].map(([x,y])=>pos(node('span','slot mess',scene),x,y,7))
 let foam=[],water=[],wet=false,brushed=false,clean=false
 function bubbles(){
  dirt.forEach(n=>n.remove())
  if(!foam.length)for(let j=0;j<24;j++){
   const angle=j*2.4
   const p=pos(node('span','slot bubble float',scene),50+Math.cos(angle)*(10+Math.random()*12),60+Math.sin(angle)*20,5+Math.random()*9)
   p.style.animationDelay=-j*.17+'s';p.onclick=()=>p.remove();p.style.pointerEvents='auto';foam.push(p)
  }
  tone(810);say(21);clean=false
 }
 tool('p0',bubbles)
 tool('p1',()=>{
  if(!foam.length&&!wet){bubbles();return}
  foam.forEach(n=>n.remove());foam=[];wet=true
  for(let j=0;j<16;j++){
   const p=pos(node('span','slot bubble',scene),29+Math.random()*42,30,3)
   p.animate([{translate:'0 -50px'},{translate:'0 150px',opacity:0}],{duration:600,delay:j*33}).onfinish=()=>p.remove()
  }
  if(!water.length)for(const [x,y] of [[34,52],[64,54],[47,73],[55,38]])water.push(pos(node('span','slot bubble',scene),x,y,5))
  say(22)
 })
 tool('p2',()=>{
  if(!wet||foam.length){say(foam.length?21:3);return}
  water.forEach(n=>n.remove());water=[];wet=false;clean=true;fly('p2',50,60,40)
  cheer();sparkle();if(brushed)finish();else say(42)
 })
 tool('p3',()=>{
  const p=pos(art('p3',scene),50,54,34);p.classList.add('slot')
  p.animate([{translate:'-40% -50%'},{translate:'-65% -50%'}],{duration:230,direction:'alternate',iterations:6}).onfinish=()=>p.remove()
  brushed=true;say(23);tone()
  if(clean)later(()=>finish(),1600)
 })
}
function playroom(){
 pos(hero,50,42,50)
 const toys=[]
 const basket=item('p11',82,80,29,tidy)
 function tidy(){
  if(!toys.length){tone(300);return}
  const n=toys.pop();n.animate([{transform:'none'},{transform:'translate('+(82-parseFloat(n.style.left))+'cqw,'+(80-parseFloat(n.style.top))+'cqw) scale(.2)'}],390).onfinish=()=>n.remove()
  tone(550);if(!toys.length){cheer();sparkle();say(42)}
 }
 function add(id,p){
  const n=item(id,p?Math.min(84,Math.max(14,p.x)):17+(toys.length%3)*20,p?Math.min(86,Math.max(14,p.y)):78-Math.floor(toys.length/3)*16,24,()=>{
   n.animate(id==='t3'?[{translate:'-50% -50%'},{translate:'-50% -230%'},{translate:'-50% -50%'}]:[{rotate:'-15deg'},{rotate:'14deg'},{rotate:'0deg'}],580)
   if(id==='t9'){tone(160,.19,0,55);tone(180,.21,.18,55)}else tone(480)
   cheer()
  })
  toys.push(n);basket.style.zIndex=6
  if(toys.length>=6)say(49)
 }
 for(const id of ['t3','t9','t5','t11'])tool(id,(_,p)=>{if(toys.length<6){add(id,p);say(45)}else tidy()})
 action('Убрать игрушки',tidy)
}
function garden(){
 pos(hero,49,74,43)
 let moving=false
 function ride(swing){
  if(moving)return
  moving=true;pos(hero,50,73,38);pose(hero,1)
  const frames=swing?[{left:'26%',top:'41%',rotate:'0deg'},{left:'14%',top:'37%',rotate:'12deg'},{left:'33%',top:'38%',rotate:'-10deg'},{left:'26%',top:'41%',rotate:'0deg'}]:[{left:'87%',top:'25%'},{left:'82%',top:'28%'},{left:'63%',top:'52%'},{left:'50%',top:'73%'}]
  hero.animate(frames,{duration:swing?1550:1900,iterations:swing?2:1,easing:'ease-in-out'})
  tone(250,.7,0,750);tone(750,.7,.7,270)
  later(()=>{moving=false;pose(hero);sparkle()},swing?3100:1900)
 }
 spot('Качели',26,46,24,()=>ride(true),24)
 spot('Горка',79,43,25,()=>ride(false),34)
 action('Качели',()=>ride(true));action('Горка',()=>ride(false))
 tool('p11',picnic,'Пикник')
}
function picnic(){
 scene.replaceChildren();bar.replaceChildren()
 for(let j=0;j<3;j++)actor(scene,j,19+31*j,46,37)
 const rug=pos(node('div','slot',scene),50,78,89)
 rug.style.cssText+=';height:32%;border-radius:18%;background:repeating-linear-gradient(0deg,#ee766f66 0 12px,transparent 12px 24px),repeating-linear-gradient(90deg,#ee766f66 0 12px,white 12px 24px);z-index:1'
 say(41)
 for(const id of ['f5','m0','d4','f8'])tool(id,(_,p)=>{
  const x=p?Math.min(85,Math.max(15,p.x)):20+Math.random()*60
  const n=item(id,x,72+Math.random()*13,19,()=>{n.remove();cheer(scene.querySelectorAll('.actor')[Math.min(2,Math.floor(x/33))]);talk(17)})
  tone()
 })
 restart()
}
function bakery(){
 pos(hero,75,56,46)
 const bowl=item('p5',45,73,47)
 let added=0
 say(24)
 for(const id of ['p7','p8'])tool(id,b=>{
  b.disabled=true;b.classList.add('used');fly(id,44,64,23);tone()
  if(++added===2){
   say(25);bar.replaceChildren();tool('p6',stir)
  }
 })
 function stir(){
  bar.replaceChildren()
  const whisk=item('p6',48,56,31)
  whisk.animate([{rotate:'-38deg'},{rotate:'14deg'}],{duration:250,direction:'alternate',iterations:5})
  tone(300);later(()=>{
   whisk.remove();say(26);const oven=spot('Печка',24,36,28,bake,25)
   function bake(){
    oven.remove();bar.replaceChildren();bowl.remove();fly('p5',24,37,20);tone(480,.7)
    later(decorate,930)
   }
   action('В печку',bake)
  },1300)
 }
 function decorate(){
  const cake=item('p9',46,66,59)
  let n=0;say(27)
  for(const id of ['a4','a5','a2','y11'])tool(id,(_,p)=>{
   const a=n++*2.4
   const x=p?Math.min(67,Math.max(25,p.x)):46+Math.sin(a)*18
   const y=p?Math.min(60,Math.max(42,p.y)):49+Math.cos(a)*6
   const fruit=item(id,x,y,12,()=>fruit.remove());tone()
  })
  action('Угостить',()=>{cake.style.scale='.93';finish(17)})
 }
}
function market(){
 pos(hero,25,50,49)
 const cart=item('p10',66,70,51)
 const order=[],goods=['f5','f3','a10','f6','a4','a11','f2','f1'].sort(()=>Math.random()-.5).slice(0,4)
 let paying=false
 const badge=count('0 / 3')
 for(const id of goods)tool(id,()=>{
  if(order.length===3)return
  const n=item(id,52+order.length*13,63,19);n.style.zIndex=5
  order.push(n);tone(480+order.length*90);badge.textContent=order.length+' / 3'
  if(order.length===3)weigh()
 })
 function weigh(){
  bar.replaceChildren();badge.textContent='Весы'
  const scale=pos(btn(scene,'placed','Взвесить',weighAll),24,80,36)
  scale.innerHTML='<svg viewBox="0 0 120 110"><path d="M17 99L29 40H91L103 99Z" fill="#34af9d" stroke="#117571" stroke-width="4"/><path d="M5 18Q60 24 115 18Q107 46 60 46Q13 46 5 18" fill="#ffbe48" stroke="#ab6829" stroke-width="3"/><rect x="31" y="55" width="58" height="29" rx="8" fill="ivory"/></svg>'
  const display=node('b','',scale);display.style.cssText='position:absolute;left:0;right:0;top:50%;font-size:4cqw'
  display.textContent='0 г'
  const b=action('Взвесить',weighAll)
  function weighAll(){
   b.disabled=scale.disabled=true;order.forEach((n,j)=>pos(n,15+j*9,65,14))
   const weight=sample([450,520,610,750]);display.textContent=weight+' г';badge.textContent=weight+' г';tone(900)
   later(()=>{scale.remove();order.forEach((n,j)=>pos(n,52+j*13,63,19));bar.replaceChildren();pay()},1200)
  }
 }
 function pay(){
  bar.replaceChildren();say(28)
  const register=item('p12',24,77,36,scan)
  let i=0
  function scan(){
   if(paying)return
   const n=order[i++];tone(1200,.11,0,1200);pos(n,15+i*18,25,20)
   badge.textContent=i+' / 3'
   if(i===3){
    paying=true;bar.replaceChildren();register.remove();cart.remove();say(29)
    const basket=item('p11',62,73,47)
    function pack(){
     if(!order.length)return
     const n=order.pop();n.remove();tone(530);badge.textContent=3-order.length+' / 3'
     if(!order.length){basket.onclick=null;finish(30)}
    }
    order.forEach(n=>n.onclick=()=>{if(!n.isConnected)return;order.splice(order.indexOf(n),1);order.push(n);pack()})
    basket.onclick=pack;action('В корзинку',pack)
   }
  }
  action('Пробить',scan)
 }
}
function clinic(){
 const [side,y,part,remedy]=[[35,71,'Лапка','p4'],[72,37,'Ушко','v6'],[51,55,'Зубки','p3']][who]
 const sore=pos(node('span','slot',scene),side,y,8)
 count(part)
 sore.style.cssText+=';border-radius:50%;background:#f36c72aa;box-shadow:0 0 9px #eb4242'
 const tasks=[['c3',62,51,'36,6 °C'],['v1',50,64,'♥'],['v5',side,y,part],[remedy,side,y,'♥']]
 let done=0
 for(const [id,x,y,title] of tasks)tool(id,b=>{
  if(b.disabled)return
  b.classList.add('used');b.disabled=true;done++
  count(title);tone(420)
  if(id==='v1')for(let j=0;j<3;j++){tone(125,.15,j*.48,58);tone(100,.13,j*.48+.16,60)}
  if(id===remedy){sore.remove();if(id==='p4')item(id,x,y,19);else fly(id,x,y,22)}
  else fly(id,x,y,24)
  if(done===tasks.length)finish(31)
 })
}
function party(){
 pos(hero,50,39,43)
 const balloons=[]
 say(32)
 function inflate(){
  if(balloons.length>=3)return
  const i=balloons.length,n=item('p14',[14,85,50][i],[25,25,15][i],24)
  n.style.filter='hue-rotate('+i*90+'deg)';n.classList.add('float')
  n.animate([{scale:.15},{scale:1}],450);tone(300,.37,0,860);balloons.push(n)
  if(balloons.length===3){
   bar.replaceChildren();say(33)
   for(let k=0;k<3;k++)if(k!==who){
    const b=btn(bar,'',names[k],()=>{
     actor(scene,k,scene.querySelectorAll('.actor').length===1?18:82,51,37)
     b.remove();tone();if(!bar.children.length)cake()
    })
    art('k'+k,b)
   }
  }
 }
 tool('p14',inflate)
 function cake(){
  const dessert=item('p9',50,77,44)
  say(34)
  const candles=[40,50,60].map(x=>pos(node('button','placed candle',scene),x,59,3))
  function blow(n){
   n.remove();tone(370,.19,0,100)
   if(!scene.querySelector('.candle')){
    dessert.remove();bar.replaceChildren();sparkle();say(35)
    const gift=item('p13',50,76,40,()=>{gift.remove();item(sample(['t2','t4','t7','t10']),50,77,40);scene.querySelectorAll('.actor').forEach(n=>cheer(n));finish(36)})
   }
  }
  for(const n of candles){n.setAttribute('aria-label','Свеча');n.onclick=()=>blow(n)}
  action('Задуть',()=>blow(scene.querySelector('.candle')))
 }
}
function wardrobe(){
 pos(hero,50,57,73)
 let page=0
 function draw(){
  bar.replaceChildren()
  const lists=[['p15','p16','p17','p18','p19'],['o0','o1','o2','o3','o4','o5'],['o6','o7','o8']]
  for(const id of lists[page]){
   const key=page===0?['hat','bow','eyes','hat','shoes'][+id.slice(1)-15]:page===1?'dress':'hair'
   const button=tool(id,()=>{
    if(closet[who][key]===id)delete closet[who][key]
    else closet[who][key]=id
    costume(hero,who);sparkle(58,36);say(37);draw()
   })
   button.classList.toggle('picked',closet[who][key]===id)
  }
  action('Снять всё',()=>{closet[who]={};costume(hero,who);tone();draw()})
  const nav=node('div','wardnav',bar)
  ;['Украшения','Одежда','Причёски'].forEach((title,k)=>{
   const b=btn(nav,'',title,()=>{page=k;draw()})
   b.textContent=title;b.setAttribute('aria-pressed',page===k)
  })
 }
 draw()
}
function lake(){
 pos(hero,15,32,34)
 let caught=0
 const badge=count('0 / 5')
 for(let i=0;i<5;i++){
  const n=item('p24',25+12*i,47+i*10,19,()=>{
   n.remove();tone(580,.28,0,990);cheer();badge.textContent=++caught+' / 5'
   if(caught===5){say(38);action('Отпустить',()=>enter(10))}
  })
  n.style.filter='hue-rotate('+i*57+'deg)'
  n.animate([{left:i%2?'14%':'86%',transform:i%2?'scaleX(-1)':'none'},{left:i%2?'86%':'14%',transform:i%2?'scaleX(-1)':'none'}],{iterations:Infinity,direction:'alternate',duration:5200+i*430,easing:'ease-in-out'})
 }
 action('Пикник',picnic)
}
function beach(){
 pos(hero,73,54,42)
 let level=0
 const castle=item('p20',34,74,16);castle.hidden=true
 const badge=count('0 / 3')
 function build(){
  castle.hidden=false;level++;tone(320+level*90);pos(castle,34,83-level*5,18+level*11)
  badge.textContent=level+' / 3'
  if(level===3){
   bar.replaceChildren();say(39);cheer()
   const lucky=Math.floor(Math.random()*3)
   for(let i=0;i<3;i++){
    const n=spot('Искать в песке',20+i*30,89,21,()=>{
     n.remove();tone()
     if(i===lucky){
      scene.querySelectorAll('.glow').forEach(g=>g.remove())
      item('p22',63,77,40);finish(36)
     }else item('y11',20+i*30,89,15)
    },14)
   }
  }
 }
 tool('p21',build);castle.onclick=build
}
function train(){
 pos(hero,23,63,37)
 const engine=item('p23',56,71,44)
 for(const [id,i] of [['p24',10],['p21',11],['t3',4],['p11',-1]])tool(id,()=>{
  bar.replaceChildren();say(40);tone(490,.45,0,770);tone(630,.5,.49,930)
  for(const n of [hero,engine])n.animate([{transform:'translateX(0)'},{transform:'translateX(110cqw)'}],{duration:1650,easing:'ease-in',fill:'forwards'})
  later(()=>{if(i<0){enter(4);picnic()}else enter(i)},1720)
 },i<0?'Пикник':places[i])
}
home()
if(location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})


