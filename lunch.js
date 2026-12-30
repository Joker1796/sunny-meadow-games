const phrases=["Вероника, угости меня!","Как вкусно! Теперь я хочу попить или съесть банан.","Нет, я уже наелась. Можно мне попить или банан?","Спасибо! А теперь я хочу кушать.","Я уже попила. Давай теперь покушаем!","Можно мне попить?","А теперь я хочу банан, морковку или пирожное.","Спасибо, Вероника! Я наелась!","Давай сначала покушаем!","Спасибо, я уже попила. Можно мне банан или морковку?","Я наелась. Дай мне, пожалуйста, попить.","Как вкусно! А теперь давай покушаем.","Как вкусно! Теперь хочется попить или съесть фрукт.","Нет, я уже наелась. Можно мне попить или какой-нибудь фрукт?","А теперь угости́ меня фруктами или ягодами!","Спасибо, я уже попила. Можно мне что-нибудь на десерт?","А теперь я хочу что-нибудь на десерт!","Давай оставим сладкое на потом. Дай мне, пожалуйста, попить.","Спасибо! Сейчас я хочу фрукт или ягодку."]
const foodGroups={
  meal:[0,1,5,9,10,14,15],
  drink:[2,3,4,21,22,23,24],
  fruit:[7,11,12,16,19,20],
  treat:[6,13,18],
  vegetable:[8,17]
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
let mealBuffer,stopLunch=()=>{},repeatLunch=()=>{}
function prepareVoice(){
  if(typeof lunchAudio==='undefined'||!window.AudioContext)return
  ctx??=new AudioContext()
  ctx.resume().catch(()=>{})
  if(!mealBuffer){
    const binary=atob(lunchAudio)
    const pcm=new DataView(Uint8Array.from(binary,c=>c.charCodeAt(0)).buffer,44)
    mealBuffer=ctx.createBuffer(1,pcm.byteLength/2,24000)
    const samples=mealBuffer.getChannelData(0)
    for(let i=0;i<samples.length;i++)samples[i]=pcm.getInt16(i*2,true)/32768
  }
}
function lunch(s,tray){
  main.classList.add('meal')
  const types=dishes.map((_,i)=>category(i))
  const eaten=new Set()
  const line=$('#hint')
  line.setAttribute('aria-live','polite')
  s.innerHTML=`<svg class="face rest" viewBox="0 0 1254 1254" aria-hidden="true">
  <defs>
    <radialGradient id="skin"><stop offset="0" stop-color="#ffcca6"/><stop offset=".7" stop-color="#ffcca6"/><stop offset="1" stop-color="#ffcca6" stop-opacity="0"/></radialGradient>
    <radialGradient id="pink"><stop stop-color="#ff7967" stop-opacity=".63"/><stop offset="1" stop-color="#ff9780" stop-opacity="0"/></radialGradient>
  </defs>
  <g class="blush" fill="url(#pink)"><ellipse cx="467" cy="510" rx="107" ry="75"/><ellipse cx="793" cy="510" rx="107" ry="75"/></g>
  <g class="jaw">
    <ellipse cx="632" cy="545" rx="105" ry="69" fill="url(#skin)"/>
    <path class="lip" d="M586 530Q628 567 674 529" stroke="#ad503c" stroke-width="10" stroke-linecap="round" fill="none"/>
  </g>
  <g class="lid">
    <ellipse cx="518" cy="411" rx="105" ry="78" fill="url(#skin)"/>
    <ellipse cx="743" cy="410" rx="105" ry="78" fill="url(#skin)"/>
    <path d="M470 426Q516 376 563 425 M694 425Q741 373 788 421" fill="none" stroke="#683623" stroke-width="15" stroke-linecap="round"/>
  </g></svg>`
  const face=s.firstChild
  let player,frame,active=true,busy=false,current=0,lastSpeech=Promise.resolve()
  function silence(){
    cancelAnimationFrame(frame)
    if(player){player.stop();player=null}
    window.speechSynthesis?.cancel()
    face.setAttribute('class','face rest')
  }
  function speak(i){
    current=i;voice=phrases[i];line.textContent=voice
    if(!sound||!active)return
    try{prepareVoice()}catch{}
    if(!mealBuffer||ctx.state==='closed'){say(voice);return}
    const [start,length]=lunchCuts[i]
    const src=ctx.createBufferSource()
    src.buffer=mealBuffer;src.connect(ctx.destination)
    const at=ctx.currentTime
    const samples=mealBuffer.getChannelData(0)
    player=src
    lastSpeech=new Promise(resolve=>{
      src.onended=()=>{
        if(player===src){player=null;cancelAnimationFrame(frame);face.setAttribute('class','face rest')}
        resolve()
      }
    })
    function lips(){
      if(player!==src)return
      const t=ctx.currentTime-at
      const from=Math.floor((start+t)*24000)
      let peak=0
      for(let k=0;k<1400;k+=5)peak=Math.max(peak,Math.abs(samples[from+k]||0))
      face.setAttribute('class',peak>.116?'face':'face rest')
      frame=requestAnimationFrame(lips)
    }
    src.start(at,start,length);lips()
  }
  stopLunch=()=>{active=false;silence();repeatLunch=()=>{}}
  repeatLunch=()=>{if(!sound)silence();else if(!player&&!busy)speak(current)}
  line.onclick=repeatLunch
  function allowed(i){
    if(eaten.has(types[i]))return false
    if(!eaten.size)return true
    if(!eaten.has('meal'))return types[i]==='meal'
    return types[i]==='drink'||eaten.has('drink')||foodGroups.fruit.includes(i)
  }
  function response(kind,accepted){
    if(eaten.size===3)return 7
    if(!eaten.has('meal')){
      if(!accepted)return kind==='drink'&&eaten.has('drink')?4:8
      return kind==='drink'?3:11
    }
    if(eaten.has('snack'))return 10
    if(eaten.has('drink'))return !accepted&&kind==='drink'?15:16
    return accepted?12:kind==='snack'?17:13
  }
  async function feed(i,b){
    if(busy||!active)return
    busy=true
    if(sound){try{prepareVoice()}catch{}}
    const ok=allowed(i)
    const kind=types[i]
    if(ok)b.animate([{transform:'scale(.88)'},{transform:'scale(1)'}],270)
    else b.animate([{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'},{transform:'none'}],350)
    // Let the current spoken sentence finish before the next bite.
    if(player&&ctx.state==='running')await lastSpeech
    else if(player)silence()
    if(!active)return
    if(ok){
      eaten.add(kind)
      line.textContent=dishes[i]
      await taste(s,face,i)
      if(!active)return
      
    }
    const answer=response(kind,ok)
    speak(answer)
    if(answer===7)tray.replaceChildren(again(0))
    busy=false
  }
  chooseNine().forEach(i=>{
    const label=dishes[i]
    const b=document.createElement('button')
    b.setAttribute('aria-label',label);b.append(picture(i))
    b.onclick=()=>feed(i,b);tray.append(b)
  })
  speak(0)
}
async function taste(s,face,i){
  const wait=t=>new Promise(resolve=>setTimeout(resolve,t))
  const pose=name=>face.setAttribute('class','face '+name)
  const food=picture(i)
  const drink=category(i)==='drink'
  const snack=[7,8,9,11,13,16,17,18,19,20].includes(i)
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
    const bite=({0:'#fbbc3e',1:'#f4d598',5:'#edceae',6:'#ff98a3',12:'#cb4957',14:'#ffbe47',15:'#97c853'})[i]||'#e8af68'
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
