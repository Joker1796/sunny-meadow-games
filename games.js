const dishes=['Макароны с сыром','Пюре с котлеткой','Вода','Чай','Апельсиновый сок','Каша','Пирожное','Банан','Морковка','Пицца','Оладушки','Арбуз','Ягоды','Мороженое','Суп','Салат','Киви','Помидоры','Печенье','Апельсин','Яблоко','Вишнёвый сок','Какао','Молоко','Ягодный смузи',"Блинчики с вареньем","Сырники","Салат оливье","Крабовый салат","Шашлык","Рис","Гречка","Борщ","Пельмени","Винегрет","Греческий салат","Курица с пюре","Шоколадное пирожное","Капкейк","Эклер","Пирожное с фруктами","Груша","Персик","Виноград","Сливы","Вишня","Клубника","Ананас","Манго","Огурец","Сладкий перец","Кукуруза","Брокколи","Цветная капуста","Баклажан","Редис","Авокадо"]
const produce=['Апельсин','Банан','Клубника','Морковка','Огурец','Яблоко','Груша','Виноград','Арбуз']
function picture(i,fruit=false){
  const el=document.createElement('span')
  el.className=fruit?'fruit':'food'
  if(!fruit&&i>=9){
    const k=(i-9)%16
    el.style.backgroundImage=i<25?'url(extra.webp)':i<41?'url(menu.webp)':'url(fresh.webp)'
    el.style.backgroundSize='400% 400%'
    el.style.backgroundPosition=(k%4)*100/3+'% '+Math.floor(k/4)*100/3+'%'
    el.style.clipPath=i>=25?'inset(1.3% 1%)':'inset(1%)'
    el.setAttribute('aria-hidden','true')
    return el
  }
  const x=i%3,y=Math.floor(i/3)
  // Atlas rows follow the painted margins.
  el.style.backgroundSize='300% 300%'
  el.style.backgroundPosition=x*50+'% '+(fruit?[0,50,100]:[0,46.8,96])[y]+'%'
  if(!fruit)el.style.clipPath='inset('+(y===1?'4%':y===2?'3%':'0')+' '+(x===0||i===4?'2%':'0')+' '+(y===2?'0':'5%')+' 0)'
  el.setAttribute('aria-hidden','true')
  return el
}
function again(n){
  const b=document.createElement('button')
  b.className='again';b.textContent='Ещё раз';b.onclick=()=>show(n)
  return b
}
function plural(n,one,few,many){
  return n+' '+(n%100>=11&&n%100<=14?many:n%10===1?one:n%10>=2&&n%10<=4?few:many)
}
function bubbles(s,hint){
  main.classList.add('sky')
  const end=performance.now()+60000
  let count=0,lane=0,next=0,finished=false
  const collected=[]
  const bar=document.createElement('div')
  bar.className='score'
  bar.innerHTML='<time>1:00</time><span aria-label="Пузырьки"><i class="orb"></i><b>0</b></span><span aria-label="Урожай"><b>0</b></span>'
  bar.lastChild.prepend(picture(2,true));s.append(bar)
  const [hits,total]=bar.querySelectorAll('b')
  const clock=bar.querySelector('time')
  function finish(){
    finished=true;clearTimeout(timer)
    const card=document.createElement('div')
    card.className='result'
    const msg=(profile.sex==='boy'?'Ты лопнул ':profile.sex==='girl'?'Ты лопнула ':'Пузырьки — ')+plural(count,'пузырёк','пузырька','пузырьков')+(profile.sex==='boy'?' и собрал ':profile.sex==='girl'?' и собрала ':' · Урожай — ')+plural(collected.length,'плод','плода','плодов')+'!'
    card.innerHTML='<strong>Молодец, Вероника!</strong><p>'+msg+'</p><small>Фрукты и овощи</small><div class="harvest"></div>'
    card.querySelector('strong').textContent=clean('Молодец, Вероника!');for(const i of new Set(collected)) card.lastChild.append(picture(i,true))
    card.append(again(1));s.replaceChildren(card)
    $('#hint').textContent='Послушать ещё раз'
    say(profile.sex==='girl'&&count?tracks[0][0][2]:tracks[0][0][51])
  }
  function spawn(){
    const b=document.createElement('button'),w=s.clientWidth
    const size=Math.round(Math.min(w*.29,128)*(profile.age<4?.82+.18*Math.random():.62+.38*Math.random()))
    const x=(lane+.5)*w/3-size/2
    lane=(lane+1)%3
    b.className='bubble';b.setAttribute('aria-label','Пузырёк')
    b.style.cssText='width:'+size+'px;left:'+x+'px;--travel:-'+s.clientHeight+'px;--time:'+(6+Math.random()*2)+'s;--tint:'+['#ffa7da','#97fff2','#ffe2a1','#d2aaff'][Math.floor(Math.random()*4)]
    b.onanimationend=()=>b.remove()
    function pop(){
      if(!b.isConnected||finished||performance.now()>=end)return
      const top=b.getBoundingClientRect().top-s.getBoundingClientRect().top
      b.remove();hits.textContent=++count
      const prize=count===1||Math.random()<.43
      const i=Math.floor(Math.random()*produce.length)
      const effect=prize?picture(i,true):document.createElement('span')
      if(prize){
        collected.push(i);total.textContent=collected.length
        effect.title=produce[i]
      }else effect.className='burst'
      Object.assign(effect.style,{width:size+'px',left:x+'px',top:Math.max(55,Math.min(top,s.clientHeight-size))+'px'})
      effect.onanimationend=()=>effect.remove()
      s.append(effect);ping(prize?810:410+Math.random()*180)
    }
    b.onpointerdown=pop;b.onclick=pop;s.append(b)
  }
  function tick(){
    const now=performance.now(),left=Math.ceil((end-now)/1000)
    if(left<=0)return finish()
    clock.textContent=left===60?'1:00':'0:'+String(left).padStart(2,'0')
    if(now>=next){spawn();next=now+680}
    timer=setTimeout(tick,Math.min(80,end-now))
  }
  hint(tracks[0][0][1])
  tick()
}
let need=0
function kitten(s,tray,hint){
  main.classList.add('pet')
  const wishes=[0,4,16,3,10,12,14,8]
  const words=tracks[0][0].slice(20,28)
  const labels=['Мячик','Мышка','Бабочка','Погладить','Корм','Ложка с кормом','Молочко','Салфетка','Лежанка','Луна','Гулять','Цветочек','Ванна','Губка','Доктор','Вылечить животик','Туалет','Совок','Наполнитель','Градусник','Вода','Плед','Позвать доктора','Подушка','Норка']
  let cat,step,dots,lock,stamp=0
  const lines=tracks[0][0],screen=hint
  const signals={'Погладь меня сверху вниз.':33,'Фыр-р! Гладь от ушек вниз, пожалуйста.':34,'Мур-мур! Ещё!':35,'Покорми меня с ложечки!':36,'Вкусно! Ещё ложечку!':37,'Теперь дай мне молочка для котят.':38,'Вытри мне усики салфеткой.':39,'Спасибо! Усики чистые!':55,'Подбрось мячик пальчиком вверх!':29,'Где мышка? Поймай её, пока она не спряталась!':30,'Проведи бабочку к цветку!':31,'Теперь коснись цветка!':31,'Веди котика пальчиком от цветка к цветку!':32,'Ура! Как высоко я прыгаю!':53,'Нашли мышку!':profile.sex==='girl'?52:51,'Бабочки нашли цветочки!':51,'Как хорошо на полянке!':51,'Котику жарко. Давай измерим температуру.':43,'Доктор осмотрел котика. Дай ему водички.':45,'Теперь уложи котика в кроватку.':46,'Котик отдохнул. Ему уже лучше!':54,'Лоток чистый. Спасибо!':55,'Выключи свет, пожалуйста.':47,'Помой меня губкой!':49,'Теперь вытри меня!':50,'Я чистый и пушистый!':55}
  hint=t=>{if(t==='Котик отдыхает…'){$('#hint').textContent=t;return}screen(lines[signals[t]]||t)}
  const observe=e=>{if(cat?.isConnected)watchCat(s,cat,e.clientX,e.clientY)}
  main.addEventListener('pointermove',observe)
  main.addEventListener('pointerdown',observe)
  petCleanup=()=>{stamp++;main.removeEventListener('pointermove',observe);main.removeEventListener('pointerdown',observe);petCleanup=()=>{}}
  function later(fn,ms){const id=stamp;setTimeout(()=>{if(stamp===id&&s.isConnected)fn()},ms)}
  function delight(){
    cat.classList.add('happy');sparkle(s,65,38)
    later(()=>cat.classList.remove('happy'),950)
  }
  function prop(i){
    const p=document.createElement('span')
    if(i>=16){
      const k=i-16;p.className='prop care';p.style.backgroundPosition=(k%3)*50+'% '+[0,49,100][Math.floor(k/3)]+'%';return p
    }
    p.className='prop';p.style.backgroundPosition=(i%4)*100/3+'% '+Math.floor(i/4)*100/3+'%'
    return p
  }
  function place(i,x,y,w){
    const p=prop(i)
    Object.assign(p.style,{left:x+'%',top:y+'%',width:w+'%'})
    s.append(p);return p
  }
  function button(i,fn){
    const b=document.createElement('button')
    b.setAttribute('aria-label',labels[i]);b.append(prop(i));b.onclick=fn
    tray.append(b);return b
  }
  function reset(){
    stamp++;s.onpointermove=null;s.onpointerdown=null;clearTimeout(timer);s.className='';s.replaceChildren();tray.replaceChildren()
    cat=document.createElement('div');cat.className='kit';cat.innerHTML=drawKitty();s.append(cat);cat.onpointerleave=()=>cat.style.setProperty('--lean','0deg')
    step=0;lock=false
    dots=document.createElement('span');dots.className='dots';s.append(dots)
  }
  function menu(){
    reset()
    const task=wishes[need]
    if(task===0)cat.classList.add('sad')
    if(task===16)cat.classList.add('tummy')
    if(task===14)cat.classList.add('fever')
    if(task!==0){
    const wish=document.createElement('button');wish.className='wish'
    wish.append(prop(wishes[need]));wish.setAttribute('aria-label',words[need])
    wish.onclick=()=>choose(wishes[need]);s.append(wish)
    }
    wishes.forEach((i,j)=>{if(need!==0&&j===need)button(i,()=>choose(i)).className='want';else button(i,()=>choose(i))})
    cat.onclick=()=>{if(task===0){sparkle(s,60,23,'?');cat.animate([{rotate:'0deg'},{rotate:'-6deg'},{rotate:'0deg'}],560)}else if(task===16||task===14)hint(words[need]);else{cat.classList.add('wave');sparkle(s,70,27);later(()=>cat.classList.remove('wave'),850)}}
    hint(words[need])
  }
  function back(){
    const b=document.createElement('button');b.textContent='К желаниям';b.className='back';b.onclick=menu;tray.append(b)
  }
  function done(msg){
    lock=true;need=(need+1)%wishes.length
    cat.onpointerdown=cat.onpointerup=cat.onpointermove=null
    tray.replaceChildren();back();dots.textContent=''
    if(!cat.classList.contains('asleep'))delight();hint(msg);ping(670)
    timer=setTimeout(menu,3600)
  }
  function progress(max){
    dots.textContent='●'.repeat(step)+'○'.repeat(max-step)
  }
  function gesture(fn){
    let start
    cat.onpointerdown=e=>{
      if(lock||!e.isPrimary)return
      cat.setPointerCapture(e.pointerId)
      start={x:e.clientX,y:e.clientY,id:e.pointerId}
    }
    cat.onpointercancel=()=>start=null
    cat.onpointerup=e=>{
      if(!start||start.id!==e.pointerId||lock)return
      const dx=e.clientX-start.x,dy=e.clientY-start.y
      start=null;fn(dx,dy)
    }
  }
  function pet(){
    progress(3);hint('Погладь меня сверху вниз.')
    const guide=document.createElement('span');guide.className='guide';cat.append(guide)
    gesture((x,y)=>{
      if(Math.abs(y)<30||Math.abs(y)<Math.abs(x))return
      clearTimeout(timer)
      if(y<0){
        cat.className='kit mad';hint('Фыр-р! Гладь от ушек вниз, пожалуйста.')
        timer=setTimeout(()=>cat.className='kit',1600)
      }else{
        cat.className='kit';delight();ping();step++;progress(3)
        if(step===3){guide.remove();done('Мур-мур! Как приятно!')}
        else hint('Мур-мур! Ещё!')
      }
    })
    back()
  }
  function tool(i,fn){
    tray.replaceChildren()
    const item=button(i,()=>{if(!lock)fn()});back()
    let ghost,first
    item.onpointerdown=e=>{
      if(lock||!e.isPrimary)return
      first=e.clientY;item.setPointerCapture(e.pointerId)
    }
    item.onpointermove=e=>{
      if(first==null||lock)return
      if(!ghost&&first-e.clientY<8)return
      if(!ghost){ghost=prop(i);ghost.classList.add('dragprop');s.append(ghost)}
      const r=s.getBoundingClientRect()
      ghost.style.left=e.clientX-r.left-ghost.offsetWidth/2+'px'
      ghost.style.top=e.clientY-r.top-ghost.offsetWidth/2+'px'
    }
    item.onpointerup=e=>{
      first=null
      if(!ghost)return
      ghost.remove();ghost=null;item.onclick=null
      const r=s.getBoundingClientRect()
      if(!lock&&e.clientY>r.top&&e.clientY<r.bottom&&e.clientX>r.left&&e.clientX<r.right)fn()
      later(()=>{item.onclick=()=>{if(!lock)fn()}},300)
    }
    item.onpointercancel=()=>{ghost?.remove();first=null;ghost=null}
  }
  function serve(){
    hint('Покорми меня с ложечки!');progress(3)
    const bowl=place(4,6,72,25)
    tool(5,()=>{
      lock=true;ping()
      const spoon=place(5,12,69,33);later(()=>{cat.classList.add('eating');bowl.style.transform='scale('+(1-step*.17)+')'},380);later(()=>cat.classList.remove('eating'),1150)
      const r=cat.getBoundingClientRect(),a=s.getBoundingClientRect()
      const anim=spoon.animate([{transform:'translate(0,0)'},{transform:'translate('+(r.left-a.left+r.width*.54-a.width*.20)+'px,'+(r.top-a.top+r.height*.43-a.height*.69-a.width*.18)+'px)'}],{duration:700,fill:'forwards'})
      timer=setTimeout(()=>{
        anim.cancel();spoon.remove();step++;progress(3);lock=false
        if(step<3)return hint('Вкусно! Ещё ложечку!')
        bowl.remove();dots.textContent='';hint('Теперь дай мне молочка для котят.')
        tool(6,()=>{
          const milk=place(6,32,70,36);ping();cat.classList.add('milk','eating');later(()=>cat.classList.remove('eating'),1200)
          hint('Вытри мне усики салфеткой.');gesture((x,y)=>{if(Math.abs(x)>18)tray.firstChild.click()})
          tool(7,()=>{
            lock=true
            cat.onpointerup=null;const cloth=place(7,37,35,26)
            const c=cat.getBoundingClientRect(),box=s.getBoundingClientRect()
            cloth.style.top=c.top-box.top+c.width*.45-box.width*.13+'px'
            cloth.animate([{transform:'translateX(-45%)'},{transform:'translateX(60%)'},{transform:'translateX(-45%)'}],{duration:1050})
            timer=setTimeout(()=>{cloth.remove();milk.remove();cat.classList.remove('milk');done('Спасибо! Усики чистые!')},1050)
          })
        })
      },730)
    })
  }
  function field(text,max){
    reset();back();s.className='outside';hint(text);progress(max)
    cat.className='kit run ready'
  }
  function moveKit(x,y,jump=false){
    const right=x>cat.offsetLeft/s.clientWidth*100+16
    cat.style.transform=right?'none':'scaleX(-1)'
    cat.className='kit run'+(jump?' jump':' sprint')
    const moment=performance.now();cat.lastMove=moment
    later(()=>{if(moment===cat.lastMove)cat.className='kit run ready'},jump?850:470)
    cat.style.left=Math.max(0,Math.min(63,x-(right?28:9)))+'%'
    cat.style.bottom=Math.min(64,Math.max(5,100-y-20))+'%'
  }
  function win(text){
    reset();done(text)
  }
  function touch(i,x,y,w=22){
    const b=document.createElement('button')
    b.setAttribute('aria-label',labels[i])
    b.className='playItem';b.append(prop(i))
    Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%'})
    s.append(b);return b
  }
  function ball(){
    field('Подбрось мячик пальчиком вверх!',4)
    let b=touch(0,61,68,25),start
    function toss(x,power){
      if(lock)return
      lock=true
      const end=Math.max(13,Math.min(87,x))
      const height=Math.min(59,Math.max(32,power))
      const from=b.offsetLeft/s.clientWidth*100
      const to=end-12.5
      const a=b.animate([
        {left:from+'%',top:'68%',transform:'rotate(0)',easing:'ease-out'},
        {left:to+'%',top:68-height+'%',transform:'rotate(220deg)',offset:.49,easing:'ease-in'},
        {left:to+'%',top:'68%',transform:'rotate(340deg)',offset:.85},
        {left:to+'%',top:'61%',offset:.92},
        {left:to+'%',top:'68%'}],{duration:1180,fill:'forwards'})
      later(()=>moveKit(end,84-height,true),105);ping(410)
      timer=setTimeout(()=>{
        ping(780);progressAfter()
        cat.style.bottom='5%'
        timer=setTimeout(()=>{
          a.cancel();b.style.left=to+'%';lock=false
          if(step===4)win('Ура! Как высоко я прыгаю!')
        },620)
      },560)
    }
    function progressAfter(){step++;progress(4)}
    b.onpointerdown=e=>{
      if(lock)return
      b.setPointerCapture(e.pointerId);start=e.clientY
    }
    b.onpointerup=e=>{
      if(start==null)return
      const dy=start-e.clientY;start=null
      const rect=s.getBoundingClientRect()
      toss(dy>18?(e.clientX-rect.left)/rect.width*100:step%2?74:26,dy>18?dy/s.clientHeight*120:43)
    }
    b.onpointercancel=()=>start=null
    b.onclick=e=>{if(e.detail===0)toss(step%2?74:26,43)}
  }
  function mouse(){
    field('Где мышка? Поймай её, пока она не спряталась!',4)
    const holes=[[5,26],[63,25],[35,56]]
    holes.forEach(([x,y])=>place(24,x,y,30))
    cat.style.width='29%'
    let last=-1
    function peek(){
      const k=last<0?Math.floor(Math.random()*3):(last+1+Math.floor(Math.random()*2))%3
      last=k
      const [x,y]=holes[k],b=touch(1,x,y,30)
      b.classList.add('peek');const r=b.getBoundingClientRect();watchCat(s,cat,r.left,r.top)
      b.onclick=()=>{
        if(lock||!b.isConnected)return
        clearTimeout(timer);lock=true;b.remove();moveKit(x+15,y+19)
        ping(800);step++;progress(4)
        timer=setTimeout(()=>{lock=false;if(step===4)win('Нашли мышку!');else peek()},620)
      }
      timer=setTimeout(()=>{b.remove();peek()},2850)
    }
    peek()
  }
  function butterfly(){
    field('Проведи бабочку к цветку!',3)
    let traced=0
    function sparkleTrail(e){if(performance.now()-traced<125)return;traced=performance.now();const r=s.getBoundingClientRect();sparkle(s,100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height,'✦')}
    function fly(){
      const left=step%2===0
      const x=left?7:67, y=left?52:20
      const fx=left?65:5,fy=left?20:54
      const flower=touch(11,fx,fy,29),bug=touch(2,x,y,25)
      bug.classList.add('flutter')
      let held=false
      function drag(e){
        if(!held||lock)return
        const rect=s.getBoundingClientRect()
        sparkleTrail(e);const cx=Math.min(87,Math.max(13,(e.clientX-rect.left)/rect.width*100))
        const cy=Math.min(85,Math.max(12,(e.clientY-rect.top)/rect.height*100))
        bug.style.left=cx-12+'%';bug.style.top=cy-12+'%'
        moveKit(cx,82)
        if(Math.hypot(cx-fx-14,cy-fy-12)<19)land()
      }
      function land(){
        if(lock)return
        lock=true;held=false;bug.style.transition='top .38s,left .38s'
        bug.style.left=fx+2+'%';bug.style.top=fy-5+'%'
        moveKit(fx+14,fy+12,true);ping(760);step++;progress(3)
        timer=setTimeout(()=>{
          bug.remove();flower.remove();lock=false;cat.style.bottom='5%'
          if(step===3)win('Бабочки нашли цветочки!');else fly()
        },910)
      }
      bug.onpointerdown=e=>{held=true;bug.setPointerCapture(e.pointerId)}
      bug.onpointermove=drag
      bug.onpointerup=bug.onpointercancel=()=>{held=false}
      bug.onclick=()=>{if(!lock)hint('Теперь коснись цветка!')}
      flower.onclick=land
    }
    fly()
  }
  function walk(){
    field('Веди котика пальчиком от цветка к цветку!',4)
    place(10,0,3,32)
    const positions=[[70,54],[36,23],[7,49],[44,68]]
    function next(){
      const [x,y]=positions[step]
      const flower=touch(11,x,y,21)
      function reach(){
        if(lock)return
        lock=true;flower.remove();moveKit(x+10,y+14);step++;progress(4);ping()
        timer=setTimeout(()=>{lock=false;if(step===4)win('Как хорошо на полянке!');else next()},520)
      }
      flower.onclick=reach
      s.onpointermove=e=>{
        if(lock||!e.buttons)return
        const r=s.getBoundingClientRect(),u=(e.clientX-r.left)*100/r.width,v=(e.clientY-r.top)*100/r.height
        moveKit(u,v)
        if(Math.hypot(u-x-10,v-y-10)<16)reach()
      }
    }
    next()
  }
  function clinic(){
    cat.className='kit fever'
    progress(4)
    hint('Котику жарко. Давай измерим температуру.')
    tool(19,()=>{
      lock=true
      const meter=place(19,35,35,38)
      meter.animate([{transform:'translateY(95%)'},{transform:'translateY(0)'}],640)
      const read=document.createElement('strong');read.className='temp';read.textContent='…';s.append(read)
      timer=setTimeout(()=>{
        step++;progress(4);lock=false;ping(850)
        read.textContent='40 °C';meter.remove()
        hint('У котика жар! Позови доктора.')
        tool(22,()=>{
          step++;progress(4);read.remove()
          const doc=place(22,2,12,33)
          hint('Доктор осмотрел котика. Дай ему водички.')
          tool(20,()=>{
            step++;progress(4);doc.remove();ping()
            place(20,34,69,33)
            hint('Теперь уложи котика в кроватку.')
            tool(8,()=>{
              reset();s.className='dark';place(8,10,39,80)
              cat.className='kit asleep';cat.style.zIndex=1
              hint('Котик отдыхает…');lock=true;back()
              timer=setTimeout(()=>win('Котик отдохнул. Ему уже лучше!'),2300)
            })
          })
        })
      },1500)
    })
  }
  function potty(){s.className='washroom';
    cat.className='kit tummy'
    cat.style.width='53%';cat.style.bottom='34%'
    const pan=place(16,25,60,50)
    pan.style.filter='grayscale(.7)'
    hint('Насыпь наполнитель в лоток.')
    tool(18,()=>{
      lock=true;const bag=place(18,50,32,31)
      bag.animate([{transform:'rotate(0)'},{transform:'rotate(-110deg)'},{transform:'rotate(0)'}],980)
      timer=setTimeout(()=>{
        bag.remove();pan.style.filter='';lock=false
        hint('Отведи котика в лоток.')
        function sit(){
          if(lock)return
          lock=true;cat.onpointerup=null;cat.onclick=null;pan.onclick=null
          cat.style.transition='bottom .48s';cat.style.bottom='21%'
          timer=setTimeout(()=>{
            cat.className='kit';cat.style.bottom='38%';lock=false
            hint('Убери комочки совочком.')
            tray.replaceChildren();back();step=0;progress(3)
            for(const x of [32,44,56]){
              const clump=document.createElement('button')
              clump.className='clump';clump.style.left=x+'%';clump.setAttribute('aria-label','Убрать комочек')
              s.append(clump)
              clump.onclick=()=>{
                clump.remove();ping()
                const scoop=place(17,x-4,53,25)
                scoop.animate([{transform:'translateY(30%)'},{transform:'translateY(-35%)'}],440)
                setTimeout(()=>scoop.remove(),460)
                step++;progress(3)
                if(step===3)win('Лоток чистый. Спасибо!')
              }
            }
          },1300)
        }
        tool(16,sit);cat.onclick=sit;pan.style.pointerEvents='auto';pan.onclick=sit
        gesture((dx,dy)=>{if(dy>25)sit()})
      },1000)
    })
  }
  function choose(i){
    reset()
    if(i===0){
      cat.classList.add('wave');later(()=>cat.classList.remove('wave'),1080)
      hint('Во что поиграем?')
      for(let j=0;j<3;j++)button(j,[ball,mouse,butterfly][j])
      back()
    }else if(i===4)serve()
    else if(i===3)pet()
    else if(i===10)walk()
    else if(i===16)potty()
    else if(i===8){
      place(8,10,42,80);cat.style.zIndex=1
      hint('Выключи свет, пожалуйста.')
      tool(9,()=>{s.className='dark';cat.className='kit asleep';place(9,5,5,23);done('Сладких снов!')})
    }else if(i===14)clinic()
    else{
      s.className='washroom';cat.style.bottom='17%'
      place(12,14,48,72)
      hint('Помой меня губкой!');progress(3)
      const wash=()=>{
        if(lock)return
        step++;progress(3);ping()
        const sponge=place(13,20+step*10,28,24)
        delight()
        for(let n=0;n<6;n++){
          const p=document.createElement('i');p.className='foam'
          p.style.left=(15+Math.random()*57)+'%';p.style.top=(42+Math.random()*26)+'%'
          p.style.width=(7+Math.random()*11)+'%';s.append(p)
        }
        sponge.animate([{transform:'translateX(-50%)'},{transform:'translateX(50%)'}],550)
        setTimeout(()=>sponge.remove(),550)
        if(step===3){cat.onpointerup=null;hint('Теперь вытри меня!');tool(7,()=>{s.querySelectorAll('.prop,.foam').forEach(p=>p.remove());cat.style.bottom='8%';done('Я чистый и пушистый!')});gesture((x,y)=>{if(Math.hypot(x,y)>25)tray.firstChild.click()})}
      }
      tool(13,wash);gesture(wash)
    }
  }
  menu()
}
