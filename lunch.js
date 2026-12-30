const phrases=[11,17,18,12,13,16,19,14,15,19,16,12,17,18,19,19,19,18,19].map(i=>tracks[0][0][i])
const foodGroups={
  meal:[0,1,5,9,10,14,15,25,26,27,28,29,30,31,32,33,34,35,36],
  drink:[2,3,4,21,22,23,24],
  fruit:[7,11,12,16,19,20,41,42,43,44,45,46,47,48],
  treat:[6,13,18,37,38,39,40],
  vegetable:[8,17,49,50,51,52,53,54,55,56]
}
function mix(list){
  const copy=list.slice()
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
let lastNine=[]
function chooseNine(){
  let result
  for(let n=0;n<20;n++){
    result=mix(Object.values(foodGroups).flatMap((items,i)=>mix(items).slice(0,[3,2,2,1,1][i])))
    if(result.every((v,i)=>lastNine[i]!==v))break
  }
  lastNine=result
  return result
}
function category(i){
  if(foodGroups.drink.includes(i))return 'drink'
  if(foodGroups.meal.includes(i)||foodGroups.vegetable.includes(i))return 'meal'
  return 'snack'
}
let stopLunch=()=>{},repeatLunch=()=>{}
const requests=["Хочу макароны с сыром.","Хочу пюре с котлеткой.","Хочу воду.","Хочу чай.","Хочу апельсиновый сок.","Хочу кашу.","Хочу пирожное.","Хочу банан.","Хочу морковку.","Хочу пиццу.","Хочу оладушки.","Хочу арбуз.","Хочу ягоды.","Хочу мороженое.","Хочу суп.","Хочу салат.","Хочу киви.","Хочу помидоры.","Хочу печенье.","Хочу апельсин.","Хочу яблоко.","Хочу вишнёвый сок.","Хочу какао.","Хочу молоко.","Хочу ягодный смузи.","Хочу блинчики с вареньем.","Хочу сырники.","Хочу салат оливье.","Хочу крабовый салат.","Хочу шашлык.","Хочу рис.","Хочу гречку.","Хочу борщ.","Хочу пельмени.","Хочу винегрет.","Хочу греческий салат.","Хочу курицу с пюре.","Хочу шоколадное пирожное.","Хочу капкейк.","Хочу эклер.","Хочу пирожное с фруктами.","Хочу грушу.","Хочу персик.","Хочу виноград.","Хочу сливы.","Хочу вишню.","Хочу клубнику.","Хочу ананас.","Хочу манго.","Хочу огурец.","Хочу сладкий перец.","Хочу кукурузу.","Хочу брокколи.","Хочу цветную капусту.","Хочу баклажан.","Хочу редис.","Хочу авокадо."]
let visit=0
try{visit=Math.max(0,parseInt(localStorage.getItem('mealVisit'),10)||0)}catch{}
function lunch(s,tray,hint){
  chooseMealVoice();main.classList.add('meal','guests')
  const round=visit++,exact=round%2===0,cycle=Math.floor(round/12)
  try{localStorage.setItem('mealVisit',String(visit))}catch{}
  const guest=[0,6,1,7,2,8,3,9,4,10,5,11][(round+cycle)%12]
  const hero=guest%6
  const names=['Девочка','Мальчик','Бабушка','Дедушка','Дядя','Старший братик','Девочка с кудряшками','Мальчик с чёлкой','Бабушка в сари','Дедушка в очках','Рыжеволосый дядя','Старшая сестра']
  const choices=chooseNine()
  const orders=['meal','drink','snack'].map(kind=>choices.find(i=>category(i)===kind))
  const eaten=new Set()
  const line=$('#hint')
  line.setAttribute('aria-live','polite')
  s.setAttribute('aria-label',names[guest])
  s.classList.add('guest'+hero)
  s.style.setProperty('--portrait',guest>=6?'url(friends.webp)':cycle%2?'url(outfits.webp)':'url(family.webp)')
  s.style.setProperty('--frame',hero%3*50+'% '+Math.floor(hero/3)*100+'%')
  const mouth=[43,44,44.5,40.5,39.6,39.2,43,43.5,42,40.5,39.5,39.5][guest]
  if(guest>=6){
    s.style.setProperty('--skin',['#b9653f','#ffcca8','#efa66d','#88452c','#ffbb87','#ffd0af'][hero])
    s.style.setProperty('--lip',['#6c271e','#953824','#aa4030','#58221b','#963730','#ac463a'][hero])
    s.classList.add('visitor')
    if(cycle%2){const shirt=document.createElement('span');shirt.className='shirt';s.append(shirt)}
  }
  s.style.setProperty('--mouth',mouth+'%')
  s.style.setProperty('--offset',(mouth-43)+'%')
  const face=document.createElement('div')
  face.className='face rest'
  face.innerHTML='<span class="smile"></span>'
  s.append(face)
  let active=true,busy=false,current=''
  function request(){
    if(eaten.size===3)return tracks[3][0][58]
    if(exact)return requests[orders[eaten.size]]
    if(!eaten.size)return phrases[0]
    if(!eaten.has('meal'))return tracks[3][0][60]
    if(eaten.has('snack'))return tracks[3][0][59]
    if(eaten.has('drink'))return tracks[3][0][61]
    return tracks[3][0][62]
  }
  function ask(){
    current=request();line.textContent=clean(current)
    if(sound&&window.speechSynthesis)face.className='face talking'
    say(current,face).then(()=>{if(active&&!busy)face.className='face rest'})
  }
  stopLunch=()=>{active=false;repeatLunch=()=>{}}
  repeatLunch=()=>{if(!sound)hush();else if(!busy)ask()}
  line.onclick=repeatLunch
  function allowed(i){
    if(exact)return orders[eaten.size]===i
    const kind=category(i)
    if(eaten.has(kind))return false
    if(!eaten.size)return true
    if(!eaten.has('meal'))return kind==='meal'
    return kind==='drink'||eaten.has('drink')||foodGroups.fruit.includes(i)
  }
  async function feed(i,b){
    if(busy||!active||eaten.size===3)return
    busy=true;hush();face.className='face rest'
    if(!allowed(i)){
      s.classList.add('shaking')
      setTimeout(()=>{s.classList.remove('shaking');busy=false},940)
      return
    }
    eaten.add(category(i))
    line.textContent=dishes[i]
    b.animate([{transform:'scale(.88)'},{transform:'scale(1)'}],270)
    const named=exact?Promise.resolve():say(tracks[3][0][i])
    await Promise.all([taste(s,face,i),named])
    if(!active)return
    busy=false;ask()
    if(eaten.size===3)tray.replaceChildren(again(0))
  }
  choices.forEach(i=>{
    const b=document.createElement('button')
    b.setAttribute('aria-label',dishes[i]);b.append(picture(i))
    b.onclick=()=>feed(i,b);tray.append(b)
  })
  ask()
}
async function taste(s,face,i){
  const wait=t=>new Promise(resolve=>setTimeout(resolve,t))
  const pose=name=>face.setAttribute('class','face '+name)
  const food=picture(i)
  const drink=category(i)==='drink'
  const snack=[7,8,9,11,13,16,17,18,19,20,38,39,40].includes(i)||i>=41
  const motion=(el,frames,ms)=>el.animate(frames,{duration:ms,fill:'both',easing:'ease-in-out'})
  s.append(food)
  if(drink||snack){
    food.classList.add(drink?'sipcup':'nibble',['','','water','tea','juice','','','banana','carrot'][i]||'extra')
    const angle=[0,0,-22,-13,8,0,0,-23,95][i]??(drink?-14:i===9?116:0)
    const atMouth='rotate('+angle+'deg)'
    const low=i===8?'translate(-40%,202%) scale(.94)':'translate(0,152%) scale(.94)'
    motion(food,[{transform:low,opacity:0},{transform:low,opacity:1,offset:.12},{transform:atMouth,offset:.42},{transform:atMouth+' scale(.96)',opacity:1,offset:.68},{transform:low,opacity:0}],1750)
    await wait(430);pose('')
    await wait(300);pose(drink?'sip blink':'chew blink')
    await wait(480);pose(drink?'sip':'chew')
    await wait(540);food.remove()
  }else{
    const spoon=document.createElementNS('http://www.w3.org/2000/svg','svg')
    spoon.setAttribute('viewBox','0 0 560 240')
    spoon.setAttribute('class','utensil')
    const bite=({0:'#fbbc3e',1:'#f4d598',5:'#edceae',6:'#ff98a3',12:'#cb4957',14:'#ffbe47',15:'#97c853',25:'#e69440',26:'#ffd57f',27:'#d0ce87',28:'#ff997d',29:'#a6532c',30:'#fff6e1',31:'#a66e45',32:'#c42738',33:'#f5d5a3',34:'#ac2047',35:'#8fbc44',36:'#f6bc6a',37:'#894229'})[i]||'#e8af68'
    spoon.innerHTML=`<defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#9db7c9"/><stop offset=".45" stop-color="white"/><stop offset="1" stop-color="#8095ad"/></linearGradient></defs>
    <path d="M110 62L478 168Q541 183 520 218Q502 243 459 218L109 86Z" fill="url(#metal)" stroke="#73879d" stroke-width="4"/>
    <path d="M200 95L485 172Q535 185 513 215Q502 230 459 209L198 113Z" fill="#75d5c6"/>
    <ellipse cx="80" cy="68" rx="74" ry="34" fill="url(#metal)" stroke="#8b9da6" stroke-width="4"/>
    <g class="portion"><path d="M18 63Q14 29 42 32Q60 3 86 24Q114 14 121 36Q145 38 143 64Q88 87 18 63" fill="${bite}" stroke="#c28254" stroke-width="4"/>
    <path d="M42 46q17 13 26 -6 M86 54q20 7 27 -8" fill="none" stroke="#fff1b5" stroke-width="9" stroke-linecap="round"/></g>`
    s.append(spoon)
    const down='translate(-12%,148%) rotate(-12deg)'
    motion(spoon,[{transform:down,opacity:0},{transform:down,opacity:1,offset:.19},{transform:'translate(0,0)',offset:.48},{transform:'translate(0,0)',opacity:1,offset:.56},{transform:'translate(60%,95%) rotate(10deg)',opacity:0}],1710)
    await wait(550);pose('')
    await wait(330);spoon.querySelector('.portion').style.opacity=0
    pose('chew blink');await wait(420);pose('chew')
    await wait(530);spoon.remove();food.remove()
  }
  pose('rest');await wait(120)
}
