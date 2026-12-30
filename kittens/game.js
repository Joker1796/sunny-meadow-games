'use strict'
const app=document.querySelector('main')
const names=['Карамелька','Коржик','Компот']
const places=['Кухня','Спальня','Ванная','Игровая','Во дворе','Кондитерская','Магазин','Больница','День рождения','Гардероб','Рыбалка','На море','Поезд','Помогаем маме','Уборка','Чемодан папы','Пикник','Стройка','Дом на дереве','Зарядка','Рисуем']
const sets=[[13,20,2,14,0,1,3,8],[6,5,7,19,9,17],[16,18,15,10,4,12,11]]
const covers=['m0','c7','p0','t2','t3','p9','p10','v1','p13','p18','p24','p20','p23','x12','x10','x0','p11','x15','x17','x24','x18']
const symbols={home:'<path d="M3 11 12 3 21 11M5 10V21H10V15H14V21H19V10" fill="none"/>',sound:'<path d="M3 9H7L12 5V19L7 15H3Z"/><path fill="none" d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>',mute:'<path d="M3 9H7L12 5V19L7 15H3Z"/><path d="M16 9L22 15M16 15L22 9"/>',again:'<path fill="none" d="M4 10A8 8 0 1 1 5 17M4 4V10H10"/>',town:'<path d="M3 9L5 3H19L21 9Q20 14 15 10Q12 14 9 10Q4 14 3 9M5 13V21H19V13M10 21V15H14V21"/>',walk:'<path d="M11 20V5L6 2M11 6H19L22 9L19 12H11M11 14H5L2 17L5 20H11"/>'}
const svg=id=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+symbols[id]+'</svg>'
const atlases={x:['kit3',5,5],g:['friends',3,3],o:['clothes',3,3],p:['things',5,5],k:['family',3,3],t:['nursery',4,3],f:['fruits',3,3],v:['vet',3,3],c:['care',3,3],m:['menu',4,4],a:['fresh',4,4],d:['food',3,3],y:['toys',4,4]}
const labels={x:'Чемодан|Будильник|Свитер|Зонт|Бабочка|Грибочек|Молоко|Хлеб|Капуста|Деньги|Метла|Подушка|Губка|Тарелка|Телефон|Кран|Домик|Дом на дереве|Краска|Лесенка|Шапочка врача|Прививка|Стетоскоп|Скорая помощь|Кроссовок',g:'Сажик|Лапочка|Пончик|Горчица|Гоня|Очки|Доктор|Кассир|Бантик',o:'Сиреневое платье|Дождевик|Морской костюм|Шубка|Комбинезон|Голубое платье|Бантики|Чёлка|Хвостики',p:'Мыло|Душ|Полотенце|Щётка|Пластырь|Миска|Венчик|Яйцо|Мука|Торт|Тележка|Корзина|Касса|Подарок|Шарик|Корона|Бантик|Очки|Панама|Кеды|Замок|Ведёрко|Сундук|Поезд|Рыбка',t:'Пирамидка|Неваляшка|Мишка|Мяч|Паровозик|Зайка|Кукла|Уточка|Машинка|Барабан|Лошадка|Робот',f:'Апельсин|Банан|Клубника|Морковь|Огурец|Яблоко|Груша|Виноград|Арбуз',v:'Лапка|Стетоскоп|Лекарство|Фонарик|Фен|Лупа|Компресс|Душ|Колючка',c:'Лоток|Совок|Песок|Градусник|Вода|Плед|Доктор|Подушка|Домик',m:'Блинчики|Сырники|Оливье|Салат|Шашлык|Рис|Гречка|Борщ|Пельмени|Винегрет|Салат|Курица|Пирожное|Кекс|Эклер|Тарталетка',a:'Груша|Персик|Виноград|Сливы|Вишня|Клубника|Ананас|Манго|Огурец|Перец|Кукуруза|Брокколи|Цветная капуста|Баклажан|Редис|Авокадо',d:'Макароны|Пюре|Вода|Чай|Сок|Каша|Пирожное|Банан|Морковь',y:'Мяч|Мышка|Бабочка|Лапка|Корм|Ложка|Молоко|Салфетка|Лежанка|Луна|Дерево|Цветок|Ванна|Губка|Аптечка|Рыбка'}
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
 if(id[0]==='x')a.style.clipPath='inset(4% 2% 0 2%)';if(id==='p17')a.style.clipPath='inset(8% 6% 8% 1%)'
 if(id==='p19')a.style.clipPath='inset(8% 1% 3% 1%)'
 if(id==='p23')a.style.clipPath='inset(1% 3% 1% 1%)'
 return a
}
function backdrop(n,i){const k=[0,1,2,3,17,5,6,7,8,9,10,11,12,0,1,3,13,13,14,15,4,16,4][i];return paint(n,k<9?'home3':'park3',k%9,3,3)}
function pos(n,x,y,w){
 Object.assign(n.style,{left:x+'%',top:y+'%',width:w+'%'});return n
}
function sample(arr){return arr[Math.floor(Math.random()*arr.length)]}
let sound=true,ctx,decoded,moreAudio,source,speech=0,serial=0
function unlock(){
 if(!sound||!window.AudioContext)return
 ctx??=new AudioContext();ctx.resume().catch(()=>{})
 moreAudio??=ctx.decodeAudioData(Uint8Array.from(atob(extra[2]),c=>c.charCodeAt(0)).buffer).catch(()=>null)
 decoded??=ctx.decodeAudioData(Uint8Array.from(atob(lines[2]),c=>c.charCodeAt(0)).buffer).catch(()=>null)
}
document.addEventListener('pointerdown',unlock,{passive:true})
function quiet(){serial++;if(source){source.stop();source=null}}
async function talk(n){
 quiet();speech=n;const token=serial
 if(!sound)return
 unlock();const audio=await (n>=50?moreAudio:decoded)
 if(!audio||token!==serial)return
 source=ctx.createBufferSource();source.buffer=audio;source.connect(ctx.destination);source.start(0,...(n>=50?extra[1][n-50]:lines[1][n]))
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
 if(i<0)art('x1',homeBtn);else homeBtn.innerHTML=svg('home')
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
 const n=btn(parent,'actor',names[i],()=>{cheer(n);talk(14+Number(n.dataset.kit))})
 n.dataset.kit=i;art('k'+i,n);costume(n,i)
 pos(n,x,y,w);n.firstChild.style.animationDelay=-i*.61+'s'
 return n
}
function home(){
 header(-1)
 const banner=node('section','hero',app);backdrop(node('div','backdrop',banner),22)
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
   const star=art(['k1','k2','k0','k2','k1','k2','k0','g6','k0','k0','k1','k2','k1','k0','k1','k2','g0','k2','k1','g3','k1'][id],pic)
   star.classList.add('previewCat')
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
 hint.innerHTML=svg('sound');hint.append(i>=50?extra[0][i-50]:lines[0][i]);hint.onclick=()=>talk(i)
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
 const b=btn(bar,'',alt||label(id),null);b.dataset.tool=id;art(id,b)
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
 if(i<13&&![2,6,7].includes(i))say(i+1,!introduce)
 ;[kitchen,sleep,bath,playroom,garden,bakery,market,clinic,party,wardrobe,lake,beach,train,helper,tidyRoom,packing,picnic,build,build,gym,drawGame][i]()
 if(introduce)talk(14+who);window.scrollTo(0,0)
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
  action('Готовить',()=>enter(5));action('Помочь маме',()=>enter(13))
 }
 fridge=spot('Холодильник',15,43,24,open,43)
 say(43);tool('f5',open);action('Открыть',open)
}
function sleep(){
 pos(hero,65,67,50)
 const bed=spot('Кроватка',21,54,38,lie,27)
 function lie(){
  bed.remove();pos(hero,20,50,33);hero.style.rotate='-10deg'
  hero.dataset.asleep='yes';pose(hero,2)
  const blanket=pos(art('c5',scene),20,58,33);blanket.classList.add('slot')
  bar.replaceChildren();say(44)
  const lamp=spot('Ночник',52,23,23,night,23)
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
 tool('p11',()=>enter(16),'Пикник')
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
   whisk.remove();say(26);const oven=spot('Печка',19,46,28,bake,25)
   function bake(){
    oven.remove();bar.replaceChildren();bowl.remove();fly('p5',24,37,20);tone(480,.7)
    later(decorate,930)
   }
   action('В печку',bake)
  },1300)
 }
 function decorate(){cakeTable()}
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
  later(()=>{if(i<0){enter(16)}else enter(i)},1720)
 },i<0?'Пикник':places[i])
}
function kitCheck(){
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

function shuffle(list){
 const a=[...list]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function card(id,x,y,w,fn){
 const b=item(id,x,y,w,fn);b.classList.add('card')
 return b
}
function take(n,fn){
 n.disabled=true
 n.animate([{scale:1},{scale:1.18},{scale:0,opacity:0}],330).onfinish=()=>n.remove()
 tone(560,.18,0,860);fn?.()
}
function wrong(n){n.animate([{rotate:'0deg'},{rotate:'-12deg'},{rotate:'10deg'},{rotate:'0deg'}],340);tone(240,.1,0,190)}
function familyMember(j,x,y,w){
 const n=pos(btn(scene,'placed parent',j?'Папа':'Мама',()=>{tone();bounce(n)}),x,y,w)
 paint(node('span','art',n),'parents',j,2,2).style.backgroundSize='200% 100%'
 n.style.zIndex=2
 return n
}
function bounce(n){n.animate([{transform:'none'},{transform:'translateY(-12%) rotate(-5deg)'},{transform:'none'}],430)}
function resetStage(id){
 bar.replaceChildren();scene.replaceChildren();scene.className='scene';backdrop(scene,id)
}
function illustratedList(ids){
 const list=node('div','list',scene)
 for(const id of ids){const q=node('span','listItem',list);art(id,q);q.dataset.id=id}
 return id=>list.querySelector('[data-id="'+id+'"]')?.classList.add('got')
}
function collect(pool,wanted,done,base=60){
 const mark=illustratedList(wanted)
 let found=0
 shuffle(pool).forEach((id,j)=>{
  const b=card(id,18+j%3*32,base+Math.floor(j/3)*23,21,()=>{
   if(!wanted.includes(id)){wrong(b);return}
   mark(id);take(b)
   if(++found===wanted.length)later(done,460)
  })
 })
}
function helper(){
 pos(hero,75,51,43);familyMember(0,33,44,58);say(50)
 tool('x13',wash);tool('x12',wipe);tool('x6',shelve)
 function progress(step){
  if(!bar.dataset.steps)bar.dataset.steps=''
  if(!bar.dataset.steps.includes(step))bar.dataset.steps+=step
  if(bar.dataset.steps.length===3){finish();bar.dataset.steps='';return}
  bar.replaceChildren();cheer();sparkle()
  for(const [i,id,fn] of [['a','x13',wash],['b','x12',wipe],['c','x6',shelve]])if(!bar.dataset.steps.includes(i))tool(id,fn)
 }
 function wash(){
  say(51);bar.replaceChildren()
  const group=[18,50,82].map(x=>item('x13',x,77,31))
  function clean(n){
   if(!group.includes(n))return
   group.splice(group.indexOf(n),1)
   n.replaceChildren();n.classList.add('plate')
   fly('x12',parseFloat(n.style.left),76,21);tone()
   if(!group.length)later(()=>{scene.querySelectorAll('.plate').forEach(el=>el.remove());progress('a')},730)
  }
  group.forEach(n=>n.onclick=()=>clean(n))
  tool('x12',(_,p)=>{if(group.length)clean(nearest(group,p))})
 }
 function wipe(){
  say(52);bar.replaceChildren()
  const wet=[[17,70],[54,83],[81,62]].map(([x,y])=>pos(btn(scene,'placed puddle','Лужица'),x,y,26))
  const dry=n=>{if(!wet.includes(n))return;wet.splice(wet.indexOf(n),1);take(n);if(!wet.length)progress('b')}
  wet.forEach(n=>n.onclick=()=>dry(n));tool('x12',(_,p)=>{if(wet.length)dry(nearest(wet,p))})
 }
 function shelve(){
  say(53);bar.replaceChildren();scene.querySelector('.parent')?.remove()
  const shelf=spot('Холодильник',19,43,20,()=>bar.firstChild?.click(),45)
  let n=0
  for(const id of ['x6','f5','x8'])tool(id,b=>{
   b.remove();const food=item(id,20,29+15*n,14);food.classList.add('stored');tone()
   if(++n===3){shelf.remove();later(()=>{scene.querySelectorAll('.stored').forEach(a=>a.remove());progress('c')},650)}
  })
 }
}
function nearest(list,p){
 if(!p)return list[0]
 const dist=n=>Math.hypot(parseFloat(n.style.left)-p.x,parseFloat(n.style.top)-p.y)
 return [...list].sort((a,b)=>dist(a)-dist(b))[0]
}
function tidyRoom(){
 pos(hero,50,45,40);say(86)
 let trash=[[12,73],[32,87],[50,67],[67,86],[87,71]].map(([x,y],i)=>{
  const b=pos(btn(scene,'placed litter','Мусор'),x,y,17)
  b.innerHTML='<i></i><i></i><i></i>';b.style.rotate=i*65+'deg';return b
 })
 function sweep(n){
  if(!trash.includes(n))return
  trash.splice(trash.indexOf(n),1);fly('x10',parseFloat(n.style.left),parseFloat(n.style.top),25);take(n)
  if(!trash.length){
   say(88);bar.replaceChildren()
   const beds=[[13,36],[15,55],[83,57]]
   for(let j=0;j<3;j++){
    const b=tool('x11',b=>{
     const [x,y]=beds.shift()
     const p=item('x11',x,y,18);p.style.filter=b.style.filter;b.remove();tone()
     if(!beds.length){finish();action('Спать',()=>enter(1))}
    },'Подушка '+(j+1));b.style.filter='hue-rotate('+j*118+'deg)'
   }
  }
 }
 trash.forEach(n=>n.onclick=()=>sweep(n));tool('x10',(_,p)=>{if(trash.length)sweep(nearest(trash,p))})
 later(()=>{if(trash.length)say(87)},2500)
}
function packing(){
 hero.remove();familyMember(1,22,37,42);actor(scene,who,78,38,34);item('x0',50,36,28)
 say(54)
 const things=shuffle(['x1','x2','x3','x4','p19','p3','p17','p2']).slice(0,4)
 collect([...things,'t3','t9'],things,()=>{resetStage(15);familyMember(1,48,46,71);item('x0',67,77,35);finish();action('На поезд',()=>enter(12))},61)
}
function market(){
 pos(hero,23,37,38);item('p10',66,38,32)
 const goods=shuffle(['f5','f3','f1','x8','f4','f2']),order=goods.slice(0,3)
 say(76)
 collect(goods,order,weigh,61)
 function weigh(){
  resetStage(6);say(77)
  hero=actor(scene,who,21,64,44)
  const machine=pos(node('div','slot machine',scene),67,69,52)
  machine.innerHTML='<i></i><b>0 г</b>'
  let selected=null,idx=0
  for(const id of shuffle(goods))tool(id,b=>{
   if(!selected||id!==order[idx]){wrong(b);return}
   tone(1050,.14);take(selected);selected=null
   b.disabled=true;b.classList.add('used')
   if(++idx===3)later(checkout,520);else next()
  })
  function next(){
   const id=order[idx]
   machine.querySelector('b').textContent='0 г';say(77)
   const a=card(id,50,18,26,put)
   function put(){
    if(selected)return
    selected=a;pos(a,67,47,25);a.classList.remove('card');a.style.zIndex='6'
    machine.querySelector('b').textContent=({f5:180,f3:120,f1:240,x8:620,f4:160,f2:80}[id])+' г'
    tone();say(78)
   }
   const place=action('На весы',()=>a.click())
   a.onclick=()=>{put();place.remove()}
   attachDrop(a,put,()=>place.remove())
  }
  next()
 }
 function checkout(){
  resetStage(6);say(28)
  item('g7',73,34,54);item('p12',79,58,31,scan)
  hero=actor(scene,who,18,37,38)
  node('div','belt',scene)
  const goodsOnBelt=order.map((id,i)=>item(id,14+i*21,63,18,scan))
  const scanBtn=action('Пробить',scan)
  function scan(){
   if(!goodsOnBelt.length)return
   const n=goodsOnBelt.shift();tone(1200,.12,0,1200);take(n)
   goodsOnBelt.forEach(g=>g.style.left=(parseFloat(g.style.left)+15)+'%')
   if(!goodsOnBelt.length){
    scanBtn.remove();say(79)
    tool('x9',b=>{b.remove();fly('x9',76,49,32);tone(810);later(pack,720)},'Оплатить')
   }
  }
 }
 function pack(){
  resetStage(6);say(29);hero=actor(scene,who,29,52,51);item('p11',68,70,44)
  for(const id of order)tool(id,b=>{b.remove();fly(id,68,62,22);tone();if(!bar.children.length)later(()=>finish(30),600)})
 }
}
function attachDrop(n,apply,after){
 let point
 n.onpointerdown=e=>{if(e.isPrimary){point=e.clientY;n.setPointerCapture(e.pointerId)}}
 n.onpointermove=e=>{if(point!=null)n.style.transform='translateY('+Math.max(0,e.clientY-point)+'px)'}
 n.onpointercancel=()=>{point=null;n.style.transform=''}
 n.onpointerup=e=>{if(point!=null){const moved=e.clientY-point>12;point=null;n.style.transform='';if(moved){apply();after?.()}}}
}



function bath(){
 pos(hero,50,42,62)
 const tub=node('div','tub',scene)
 tub.innerHTML='<div class="water"></div><div class="rim"></div>'
 const water=tub.firstChild
 say(83)
 const stream=node('div','stream',scene)
 const tap=spot('Душ',50,9,19,fill,15)
 let state=0
 function fill(){
  if(state)return
  state=1;tap.remove();bar.replaceChildren();stream.classList.add('on')
  water.classList.add('full');tone(270,.9,0,610)
  const duck=item('t7',73,64,17,()=>{bounce(duck);tone(800,.11,0,350)})
  duck.classList.add('float');duck.style.zIndex=6
  later(()=>{stream.classList.remove('on');say(84);soap()},1200)
 }
 tool('p1',fill)
 function soap(){
  const spots=[[36,43],[61,48],[49,34]].map(([x,y])=>pos(btn(scene,'placed mess','Пятнышко'),x,y,9))
  function rub(n){
   if(!spots.includes(n))return
   spots.splice(spots.indexOf(n),1)
   const x=parseFloat(n.style.left),y=parseFloat(n.style.top)
   take(n);fly('x12',x,y,20)
   for(let i=0;i<6;i++)pos(node('span','slot bubble float',scene),x+Math.sin(i)*6,y+Math.cos(i)*5,7+Math.random()*4)
   if(!spots.length){
    say(21);bar.replaceChildren()
    tool('p1',()=>{
     bar.replaceChildren();stream.classList.add('on');tone(400,.7)
     scene.querySelectorAll('.bubble').forEach(n=>take(n))
     later(()=>{stream.classList.remove('on');say(22)
      tool('p2',()=>{fly('p2',50,53,38);water.classList.remove('full');bar.replaceChildren();say(85)
       tool('p3',b=>{fly('p3',50,56,26);b.remove();say(23)})
       tool('o4',()=>{closet[who].dress='o4';resetStage(9);hero=actor(scene,who,50,55,73);finish();action('Гардероб',()=>enter(9))})
      })
     },1050)
    })
   }
  }
  spots.forEach(n=>n.onclick=()=>rub(n))
  for(const id of ['p0','x12'])tool(id,(_,p)=>{if(spots.length)rub(nearest(spots,p))})
 }
}
function chooseFriend(line,fn){
 hero.remove();say(line)
 const roster=shuffle(['g0','g1','g2','g3','g4','g5','g8']).slice(0,6)
 roster.forEach((id,i)=>card(id,18+32*(i%3),29+42*Math.floor(i/3),30,()=>fn(id)))
}
function clinic(){
 chooseFriend(70,id=>{
  resetStage(7);say(91);item(id,73,43,44)
  const phone=item('x14',25,67,38,call)
  const ring=phone.animate([{rotate:'-8deg'},{rotate:'8deg'}],{iterations:Infinity,direction:'alternate',duration:260})
  function call(){
   ring.cancel();phone.remove();bar.replaceChildren();tone(760,.32,0,480);say(90)
   const bag=item('y14',33,64,39)
   for(const id of ['c3','x22','p4'])tool(id,b=>{b.remove();fly(id,33,56,20);tone();if(!bar.children.length)later(exam,580)})
  }
  action('Позвонить',call)
  function exam(){
   resetStage(7)
   hero=actor(scene,who,22,53,48);pos(art('x20',hero),50,20,44).classList.add('slot')
   const patient=item(id,74,47,47)
   let step=0
   const tasks=[['c3',71],['x22',72],['x21',73],['p4',74],['c5',75]]
   function next(){
    bar.replaceChildren()
    if(step===tasks.length){
     scene.querySelector('.badge')?.remove();bounce(patient);finish(31);action('Зарядка',()=>enter(19));return
    }
    const [prop,phrase]=tasks[step]
    say(phrase)
    if(phrase===73){
     const doc=item('g6',40,63,50);doc.classList.add('doctor')
     action('Пропустить',()=>{step++;next()})
    }
    const use=(idx=0)=>{
     bar.replaceChildren()
     if(phrase===71){count('37,8 °C');tone(950);fly(prop,68,52,25)}
     if(phrase===72){for(let j=0;j<3;j++)tone(180,.2,.3*j,60);fly(prop,73,47,31)}
     if(phrase===73){fly(prop,62,47,21);tone(450)}
     if(phrase===74){scene.querySelector('.doctor')?.remove();const a=item(prop,65,50,13);a.style.filter='hue-rotate('+idx*105+'deg)';tone()}
     if(phrase===75){count('36,6 °C');item(prop,75,59,47);tone()}
     step++;later(next,1050)
    }
    if(phrase===74){for(let j=0;j<3;j++)tool(prop,()=>use(j),'Пластырь '+(j+1)).style.filter='hue-rotate('+j*105+'deg)'}
    else tool(prop,()=>use())
   }
   next()
  }
 })
 action('Осмотреть котёнка',()=>{resetStage(7);hero=actor(scene,who,50,58,65);kitCheck()})
}
function gym(){
 hero.remove();say(68)
 const runner=item(sample(['g0','g1','g3','g4','g8']),49,49,51)
 node('div','tread',scene)
 let n=0
 const score=count('0 / 8')
 for(const j of [0,1]){
  const b=btn(bar,'paw','Лапка '+(j+1),()=>{
   if(++n===8){runner.style.rotate='0deg';score.textContent='8 / 8';bounce(runner);finish();return}
   score.textContent=n+' / 8';runner.style.rotate=(n%2?8:-8)+'deg'
   runner.animate([{transform:'none'},{transform:'translateY(-14%)'},{transform:'none'}],390)
   tone(320+n*44);scene.querySelector('.tread').style.backgroundPosition=n*17+'px'
   for(const el of bar.children)el.classList.toggle('picked',el!==b)
   if(n===1)say(69)
  })
  b.innerHTML='<svg viewBox="0 0 100 100" fill="'+(j?'#148dc1':'#f07828')+'"><ellipse cx="50" cy="66" rx="30" ry="23"/><ellipse cx="18" cy="41" rx="10" ry="14"/><ellipse cx="38" cy="23" rx="10" ry="15"/><ellipse cx="63" cy="23" rx="10" ry="15"/><ellipse cx="82" cy="41" rx="10" ry="14"/></svg>'
 }
}
function cakeTable(){
 resetStage(5)
 const cats=[1,2,0].map((id,j)=>actor(scene,id,18+j*32,33,j===1?43:39))
 node('div','supper',scene)
 const cake=item('p9',50,68,57)
 const cream=pos(node('div','slot icing',scene),50,53,45)
 const toppings=[]
 say(80)
 for(const col of ['#ff608a','#a6543f','#7b50d9'])colour(col,()=>{cream.style.background=col;tone()})
 const next=action('Позвать друзей',invite)
 for(const id of ['a5','a4','y11','a2'])tool(id,(_,p)=>{
  const a=toppings.length*2.4
  const x=p?Math.min(69,Math.max(31,p.x)):50+Math.sin(a)*16
  const y=p?Math.min(61,Math.max(47,p.y)):54+Math.cos(a)*6
  const fruit=item(id,x,y,12,()=>{fruit.remove();toppings.splice(toppings.indexOf(fruit),1)})
  fruit.style.zIndex=6;toppings.push(fruit);tone(600)
 })
 function invite(){
  bar.replaceChildren();cats.forEach(n=>n.remove());say(81)
  const friends=[]
  for(const id of shuffle(['g0','g1','g2','g3','g4','g5','g8']).slice(0,4))tool(id,b=>{
   b.remove();friends.push(item(id,17+friends.length*33,30,34));tone()
   if(friends.length===3){
    bar.replaceChildren();say(82)
    const feed=n=>{
     if(!friends.includes(n))return
     fly('d6',parseFloat(n.style.left),34,21);bounce(n);tone(720);friends.splice(friends.indexOf(n),1)
     cake.style.scale=.55+.15*friends.length
     cream.hidden=true;toppings.forEach(n=>n.remove())
     if(!friends.length){cake.remove();finish(42)}
    }
    friends.forEach(n=>n.onclick=()=>feed(n))
    cake.onclick=()=>feed(friends[0])
    tool('d6',(_,p)=>feed(nearest(friends,p)))
   }
  })
 }
}
function picnic(){
 resetStage(16)
 chooseFriend(56,id=>{
  resetStage(21);say(57);familyMember(0,24,35,39);item('p11',66,35,34)
  const want=shuffle(['x7','x6','f5','f4','a4','f1'])
  collect(want,want.slice(0,3),()=>fish(3,()=>hunt(id)),60)
 })
 function hunt(id){
  resetStage(16);say(58)
  hero=actor(scene,who,51,44,41);let n=0
  for(const [x,y] of [[14,56],[79,68],[34,81]]){
   const a=item('x5',x,y,16,()=>{take(a);count(++n+' / 3');if(n===3)later(()=>serve(id),550)})
  }
  for(const [x,y] of [[11,80],[83,48],[64,83],[33,59]])item('y11',x,y,14,()=>tone(350))
 }
 function serve(id){
  resetStage(16);say(59)
  const guests=[actor(scene,0,15,42,30),actor(scene,1,39,42,30),actor(scene,2,63,42,30),item(id,86,42,30)]
  const foods=shuffle(['p24','x5','f5','a2'])
  node('div','rug',scene)
  const requests=foods.map((id,j)=>card(id,15+j*23.6,17,17))
  let n=0
  for(const id of shuffle(foods))tool(id,(b,p)=>{
   const i=foods.indexOf(id)
   if(p&&Math.abs(p.x-parseFloat(guests[i].style.left))>18){wrong(b);return}
   b.remove();requests[i].remove();fly(id,15+i*23.6,43,19)
   item(id,15+i*23.6,73,18)
   bounce(guests[i]);tone()
   if(++n===4)finish(42)
  })
 }
}
function lake(){fish(5,()=>{say(38);action('Отпустить',()=>enter(10));action('Пикник',()=>enter(16))})}
function fish(max,done){
 resetStage(10);say(11)
 hero=actor(scene,who,18,28,39)
 let n=0
 const display=count('0 / '+max);display.style.left='auto';display.style.right='4%'
 const rod=pos(node('div','slot rod',scene),50,50,100)
 const draw=(x,y)=>rod.innerHTML='<svg viewBox="0 0 100 100"><path d="M25 36Q32 3 50 12" fill="none" stroke="#88481e" stroke-width="1.4"/><path d="M50 12L'+x+' '+y+'" stroke="white" stroke-width=".55"/><ellipse cx="'+x+'" cy="'+y+'" rx="1.4" ry="2" fill="#ff4535"/></svg>'
 draw(50,49)
 for(let i=0;i<max;i++){
  const a=item('p24',20+i*10,52+39*i/(max-1),19,()=>{
   const box=a.getBoundingClientRect(),r=scene.getBoundingClientRect()
   draw((box.x+box.width/2-r.x)*100/r.width,(box.y+box.height/2-r.y)*100/r.height)
   take(a);cheer();display.textContent=++n+' / '+max
   later(()=>draw(50,49),550)
   if(n===max)later(done,790)
  })
  a.style.filter='hue-rotate('+i*67+'deg)'
  a.animate([{left:'12%',transform:'scaleX(-1)'},{left:'88%',transform:'scaleX(-1)',offset:.49},{left:'88%',transform:'none',offset:.5},{left:'12%',transform:'none'}],{iterations:Infinity,duration:9400+i*480,delay:-i*2300})
 }
}
function colour(col,fn){
 const b=btn(bar,'colour','Цвет '+({'#ff608a':'розовый','#a6543f':'шоколадный','#7b50d9':'фиолетовый','#ff594c':'красный','#ffca34':'жёлтый','#35bb82':'зелёный','#22a5ee':'голубой','#fa78b2':'розовый'}[col]||col),fn)
 b.style.background=col;return b
}



function build(){
 const tree=room===18
 pos(hero,16,80,29);say(tree?62:94)
 const crane=tree?null:item('x15',25,66,47)
 const board=pos(node('div','slot building',scene),tree?50:64,47,tree?94:78)
 const base='<path fill="#be723a" d="M22 65H80V70H22Z"/>'
 const parts=[
 '<rect class="paintable" x="26" y="32" width="50" height="33" fill="#ffd964"/><path d="M27 43H75M27 51H75M27 59H75" stroke="#cf8639" opacity=".6"/>',
 '<path fill="#ff9148" d="M26 34V13L44 29H58L76 13V34Z"/><path class="paintable" fill="#ef5351" d="M21 35L34 22H68L81 35Z"/>',
 '<circle cx="40" cy="47" r="8" fill="#9aeeff"/><path d="M32 47H48M40 39V55"/><path fill="#b4522b" d="M56 65V49Q63 36 70 49V65Z"/><circle fill="#ffe968" cx="60" cy="55" r="1.4"/>',
 '<path d="M32 70L23 98M46 70L37 98M30 76H44M28 82H42M26 88H40M24 94H38" stroke="#663619" stroke-width="2.5"/><path class="paintable" d="M59 67C73 79 65 95 89 96L96 94C80 93 87 74 73 67Z" fill="#ff5349"/>'
 ]
 let j=0
 function render(){
  board.innerHTML='<svg viewBox="0 0 100 100"><g stroke="#713415" stroke-width="1" stroke-linejoin="round">'+(tree?base:'')+parts.slice(0,j).join('')+'</g></svg>'
 }
 function add(){
  if(j>=(tree?4:3))return
  if(crane)crane.animate([{rotate:'0deg'},{rotate:'-9deg'},{rotate:'0deg'}],430)
  j++;render();if(crane){const piece=board.querySelector('svg>g');piece.animate([{opacity:.25,transform:'translate(-20%, -25%)'},{opacity:1,transform:'translate(0,0)'}],500)}tone(350+j*85);bar.replaceChildren()
  board.animate([{translate:'-50% -58%'},{translate:'-50% -50%'}],410)
  if(j<(tree?4:3))step()
  else{
   crane?.remove();say(66)
   let col='#ff594c'
   const sections=[...board.querySelectorAll('.paintable')]
   function recolour(part){part.setAttribute('fill',col);tone()}
   sections.forEach(part=>{part.style.pointerEvents='auto';part.onclick=()=>recolour(part)})
   for(const c of palette)colour(c,()=>{col=c;recolour(sections[0])})
   action('Готово',()=>{
    say(tree?67:95);bar.replaceChildren();sparkle()
    if(tree){
     function ride(){hero.animate([{left:'59%',top:'54%'},{left:'64%',top:'61%'},{left:'80%',top:'83%'}],{duration:1150,easing:'ease-in',fill:'forwards'});tone(820,.8,0,250);cheer()}
     hero.onclick=ride;ride();action('С горки',ride)
    }else{familyMember(1,82,78,38);cheer()}
    restart()
   })
  }
 }
 function step(){
  if(j>0)say([63,64,93,65][j]);else later(()=>{if(!j)say(63)},3000)
  const b=btn(bar,'piece',['Стены','Крыша','Окна и дверь','Лесенка и горка'][j],add)
  b.innerHTML='<svg viewBox="'+['20 22 62 55','17 0 68 58','28 30 48 48','18 43 82 80'][j]+'"><g stroke="#72341d" stroke-width="1.3">'+parts[j]+'</g></svg>'
  tool(tree?'x17':'x15',add)
 }
 render();step()
}
const palette=['#ff594c','#ffca34','#35bb82','#22a5ee','#7b50d9','#fa78b2']
function drawGame(){
 hero.remove();say(89)
 const patterns=[
 'M50 9L61 36L91 38L68 58L75 89L50 72L24 89L31 58L8 38L39 36Z',
 'M50 85C42 76 6 55 9 30C12 8 39 9 50 29C61 9 88 8 91 30C94 55 58 76 50 85Z',
 'M20 75V44L9 44L50 10L91 44H80V86H20ZM41 85V59H59V85',
 'M15 30L36 43Q71 11 93 52Q70 88 36 61L15 76Z'
 ]
 const line=d=>'<svg viewBox="0 0 100 100"><path d="'+d+'" stroke="#675647" stroke-width="2" stroke-dasharray="4 3" fill="none" stroke-linecap="round"/></svg>'
 patterns.forEach((d,i)=>{
  const b=pos(btn(scene,'placed card sketch',['Звезда','Сердце','Дом','Рыбка'][i],()=>start(i)),27+i%2*46,27+Math.floor(i/2)*46,40)
  b.innerHTML=line(d)
 })
 function start(i){
  scene.replaceChildren();say(i===0?61:60)
  const page=node('div','paper',scene);page.innerHTML=line(patterns[i])
  const canvas=node('canvas','',page);canvas.width=canvas.height=800
  const brush=canvas.getContext('2d');let held=null,col=palette[0],last
  const point=e=>{const r=page.getBoundingClientRect();return [(e.clientX-r.x)*800/r.width,(e.clientY-r.y)*800/r.height]}
  function move(e){
   if(e.pointerId!==held)return
   const xy=point(e);brush.lineWidth=29;brush.lineCap='round';brush.strokeStyle=col;brush.beginPath();brush.moveTo(...last);brush.lineTo(...xy);brush.stroke();last=xy
  }
  canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);held=e.pointerId;last=point(e);move(e)}
  canvas.onpointermove=move;canvas.onpointercancel=canvas.onpointerup=()=>held=null
  for(const c of palette){
   const b=colour(c,()=>{col=c;bar.querySelector('.picked')?.classList.remove('picked');b.classList.add('picked');tone()})
   if(c===col)b.classList.add('picked')
  }
  action('Стереть',()=>brush.clearRect(0,0,800,800))
  action('Готово',()=>{
   canvas.style.pointerEvents='none';page.firstChild.remove();page.classList.add('framed')
   hero=actor(scene,1,21,79,42);finish(37)
  })
 }
}

home()
if(location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})


