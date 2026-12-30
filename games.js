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
  const labels=['Мячик','Мышка','Бабочка','Погладить','Корм','Ложка с кормом','Молочко','Салфетка','Лежанка','Луна','Гулять','Цветочек','Ванна','Губка','Доктор','Вылечить животик','Туалет','Совок','Наполнитель','Градусник','Вода','Плед','Позвать доктора','Подушка','Норка','Стетоскоп','Лекарство','Фонарик','Отоскоп','Лупа','Компресс','Душ','Колючка','Фен','Расчёска']
  let cat,step,dots,lock,stamp=0
  const lines=tracks[0][0],screen=hint
  const signals={'Подбрось мячик пальчиком вверх!':29,'Где мышка? Поймай её, пока она не спряталась!':30,'Проведи бабочку к цветку!':31,'Теперь коснись цветка!':31,'Веди котика пальчиком от цветка к цветку!':32,'Ура! Как высоко я прыгаю!':53,'Нашли мышку!':profile.sex==='girl'?52:51,'Бабочки нашли цветочки!':51,'Как хорошо на полянке!':51}
  hint=t=>{if(t==='Котик отдыхает…'){$('#hint').textContent=t;return}screen(lines[signals[t]]||t)}
  const observe=e=>{if(!carrying&&cat?.isConnected)watchCat(s,cat,e.clientX,e.clientY)}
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
    if(i===33||i===34)return gem(i-27)
    if(i===3||i>=25){const k=i===3?0:i-24;p.className='prop vet';p.style.backgroundPosition=(k%3)*50+'% '+Math.floor(k/3)*50+'%';return p}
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
    stamp++;carrying=false;main.querySelector(".floatingTool")?.remove();s.onpointermove=null;s.onpointerdown=null;clearTimeout(timer);s.className='';s.replaceChildren();tray.replaceChildren()
    cat=document.createElement('div');cat.className='kit';cat.innerHTML=drawKitty();s.append(cat)
    cat.querySelector('.coat').insertAdjacentHTML('beforeend','<svg class="whisk" viewBox="0 0 100 100"><path d="M43 39Q30 35 15 36M43 41Q25 40 12 44M44 43Q26 46 19 51M63 39Q77 34 92 35M63 41Q82 40 96 43M62 43Q77 45 89 50"/></svg>')
    cat.onpointerleave=()=>cat.style.setProperty('--lean','0deg')
    step=0;lock=false
    dots=document.createElement('span');dots.className='dots';s.append(dots)
  }
  // Gestures use coordinates relative to the displayed character or object.
  let carrying=false
  function point(e,node=cat){
    const r=node.getBoundingClientRect()
    return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]
  }
  function near(e,x,y,r,node){
    const [u,v]=point(e,node)
    return Math.hypot(u-x,v-y)<r
  }
  function drag(b,id,move,drop=()=>{},restore=()=>{}){
    let first,last,ghost
    function clear(){
      first=null;carrying=false;ghost?.remove();ghost=null;b.classList.remove('held')
      restore()
    }
    b.onpointerdown=e=>{
      if(lock||carrying||!e.isPrimary||b.disabled)return
      e.preventDefault();carrying=true;first=last=e
      b.setPointerCapture(e.pointerId)
    }
    b.onpointermove=e=>{
      if(!first||e.pointerId!==first.pointerId||lock)return
      const dx=e.clientX-first.clientX,dy=e.clientY-first.clientY
      if(Math.hypot(dx,dy)<5&&last===first)return
      if(id!=null&&!ghost){
        ghost=prop(id);ghost.classList.add('floatingTool')
        main.append(ghost);b.classList.add('held')
      }
      if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
      const length=Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY)
      last=e
      if(move(e,dx,dy,length)){clear()}
    }
    b.onpointerup=e=>{
      if(!first||first.pointerId!==e.pointerId)return
      const dx=e.clientX-first.clientX,dy=e.clientY-first.clientY
      clear()
      if(!lock&&Math.hypot(dx,dy)>15)drop(e,dx,dy)
    }
    b.onlostpointercapture=b.onpointercancel=e=>{if(first&&e.pointerId===first.pointerId)clear()}
  }
  function tool(id,accept,finish){
    tray.replaceChildren()
    const b=button(id,null);back()
    drag(b,id,()=>false,e=>{if(accept(e))finish(e)})
    return b
  }
  function menu(){
    reset()
    const task=wishes[need]
    if(task===0)cat.classList.add('sad')
    if(task===16)cat.classList.add('tummy')
    if(task===14)cat.classList.add('fever')
    let length=0
    function affection(){
      if(!dots.firstChild)dots.innerHTML='<span class="hearts"><b></b></span>'
      dots.firstChild.firstChild.style.width=Math.min(100,length/3)+'%'
    }
    if(task===3)affection()
    function stroke(e,dx,dy,d){
      if(!near(e,52,48,49))return
      length+=Math.min(d,50)
      const previous=step
      affection()
      step=Math.floor(length/50)
      if(previous===step)return
      if(!cat.classList.contains('happy')){delight();ping(340)}
      else sparkle(s,...point(e,s))
      if(step>=6){
        lock=true;hint(lines[35]);if(task===3)need=4;later(menu,1600);return true
      }
    }
    drag(cat,null,stroke)
    function hand(b){
      drag(b,3,stroke)
      b.onclick=null
    }
    if(task!==0){
      const wish=document.createElement('button');wish.className='wish'
      wish.append(prop(task));wish.setAttribute('aria-label',words[need])
      if(task===3)hand(wish);else wish.onclick=()=>choose(task)
      s.append(wish)
    }
    wishes.forEach(i=>{
      const b=button(i,()=>choose(i))
      if(i===3)hand(b)
      if(task!==0&&i===task)b.className='want'
    })
    hint(words[need])
  }
  function back(){
    const b=document.createElement('button');b.textContent='↩';b.setAttribute('aria-label','К желаниям');b.className='back';b.onclick=menu;tray.append(b)
  }
  function done(msg){
    lock=true;need=(need+1)%wishes.length
    tray.replaceChildren();back();dots.textContent=''
    if(!cat.matches('.asleep,.brushed'))delight()
    hint(msg);ping(670);timer=setTimeout(menu,3000)
  }
  function progress(max){dots.textContent='●'.repeat(step)+'○'.repeat(max-step)}
  function mark(className,x,y,size,parent=cat){
    const p=document.createElement('span');p.className=className
    Object.assign(p.style,{left:x+'%',top:y+'%',width:size+'%'})
    parent.append(p);return p
  }
  function scrub(id,spots,finish){
    tray.replaceChildren();const b=button(id,null);back()
    step=0;progress(spots.length)
    drag(b,id,(e,dx,dy,d)=>{
      for(const p of spots){
        if(!p.isConnected||!near(e,50,50,87,p))continue
        p.rub=(p.rub||0)+Math.min(16,d)
        p.style.opacity=Math.max(.18,1-p.rub/36)
        if(p.rub<30)continue
        p.remove();ping(530+step*75);step++;progress(spots.length)
        sparkle(s,...point(e,s),'✦')
        if(step===spots.length){step=0;dots.textContent='';finish();return true}
      }
    })
  }
  function serve(){
    hint(lines[36]);progress(3)
    const bowl=place(4,3,75,27)
    const mouth=e=>near(e,53,41,18)
    tool(5,mouth,()=>{
      lock=true;ping();cat.classList.add('eating')
      step++;progress(3);bowl.style.scale=1-step*.14
      later(()=>{
        cat.classList.remove('eating');lock=false
        if(step<3)return hint(lines[37])
        bowl.remove();dots.textContent='';hint(lines[38])
        tool(6,mouth,()=>{
          ping();cat.classList.add('eating');lock=true
          later(()=>{
            lock=false;cat.classList.remove('eating');hint(lines[39])
            cat.classList.add('whiskered')
            const drops=[-1,1,Math.random()>.5?1:-1].map((dir,n)=>{
              const x=54+dir*(n===2?8+Math.random()*5:16+Math.random()*10)
              const p=mark('milkDrop',x,38+Math.random()*6+(n===2?5:0),10+Math.random()*3)
              p.append(gem(11));return p
            })
            scrub(7,drops,()=>{done(lines[55])})

          },850)
        })
      },850)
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
      if(dy>18)toss((e.clientX-rect.left)/rect.width*100,dy/s.clientHeight*120)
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
      drag(b,null,(e,dx,dy)=>{b.style.translate=dx+"px "+dy+"px"},(e,dx,dy)=>{
        if(lock||!b.isConnected)return
        clearTimeout(timer);lock=true;b.remove();moveKit(x+15,y+19)
        ping(800);step++;progress(4)
        timer=setTimeout(()=>{lock=false;if(step===4)win('Нашли мышку!');else peek()},620)
      })
      function hide(){if(carrying){timer=setTimeout(hide,300);return}b.remove();peek()}timer=setTimeout(hide,2850)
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

    }
    fly()
  }
  function walk(){
    field('Веди котика пальчиком от цветка к цветку!',4)
    place(10,0,3,32)
    let walking=null
    const positions=[[70,54],[36,23],[7,49],[44,68]]
    function next(){
      const [x,y]=positions[step]
      const flower=touch(11,x,y,21)
      function reach(){
        if(lock)return
        lock=true;flower.remove();moveKit(x+10,y+14);step++;progress(4);ping()
        timer=setTimeout(()=>{lock=false;if(step===4)win('Как хорошо на полянке!');else next()},520)
      }
      s.onpointerdown=e=>{walking=null;if(near(e,50,50,62,cat)){walking=e.pointerId;s.setPointerCapture(e.pointerId)}}
      s.onpointermove=e=>{
        if(lock||walking!==e.pointerId||!s.hasPointerCapture(e.pointerId))return
        const r=s.getBoundingClientRect(),u=(e.clientX-r.left)*100/r.width,v=(e.clientY-r.top)*100/r.height
        moveKit(u,v)
        if(Math.hypot(u-x-10,v-y-10)<16)reach()
      }
    }
    next()
  }
  function grooming(from,to,id,finish){
    tray.replaceChildren()
    const brush=button(id,null);back()
    hint(speech9[id===33?10:11])
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=500;canvas.className='coatCanvas';cat.append(canvas)
    const paint=canvas.getContext('2d')
    const off=document.createElement('canvas');off.width=off.height=500
    const layer=off.getContext('2d'),pic=new Image()
    const areas=[[36,18],[69,17],[54,40],[25,69],[54,69],[72,78]]
    let covered=new Set(),last=null,ready=false
    function draw(c,k){
      const w=pic.naturalWidth/2,h=pic.naturalHeight/2
      c.drawImage(pic,k%2*w,Math.floor(k/2)*h,w,h,0,0,500,500)
    }
    function render(){
      paint.clearRect(0,0,500,500)
      draw(paint,to);paint.drawImage(off,0,0)
    }
    pic.onload=()=>{draw(layer,from);render();ready=true}
    pic.src='groom.webp'
    function comb(e){
      if(!ready)return
      const [x,y]=point(e)
      if(x<0||y<0||x>100||y>100)return
      layer.globalCompositeOperation='destination-out'
      const n=last?Math.ceil(Math.hypot(x-last[0],y-last[1])/5):1
      for(let k=1;k<=n;k++){
        const u=5*(last?last[0]+(x-last[0])*k/n:x),v=5*(last?last[1]+(y-last[1])*k/n:y)
        const mask=layer.createRadialGradient(u,v,62,u,v,113)
        mask.addColorStop(0,'black');mask.addColorStop(1,'transparent')
        layer.fillStyle=mask;layer.fillRect(u-114,v-114,228,228)
        areas.forEach(([a,b],i)=>{if(!covered.has(i)&&Math.hypot(a-u/5,b-v/5)<22){
          covered.add(i);sparkle(s,...point(e,s),'✦');ping(380+i*65)
        }})
      }
      last=[x,y];render()
      step=covered.size;progress(areas.length)
      if(step===areas.length){
        step=0;canvas.remove();finish();return true
      }
    }
    step=0;progress(areas.length)
    drag(brush,id,comb,undefined,()=>last=null)
  }
  function bath(){
    s.className='washroom bathing'
    cat.className='kit bathKit shaggy'
    const tub=place(12,9,53,82);cat.style.zIndex=1
    const places=[[29,42],[72,47],[40,69],[65,77]]
    const mud=places.map(([x,y],i)=>{
      const p=mark('splat',x,y,20+Math.random()*4)
      p.append(gem(8+i%2));p.style.rotate=(Math.random()*70-35)+'deg';return p
    })
    hint(speech9[8]);progress(3);back()
    for(const [x,y] of [[68,16],[22,61],[60,57]]){
      const p=mark('burr',x,y,19);p.append(prop(32))
      drag(p,null,(e,dx,dy)=>{
        p.style.translate=dx+'px '+dy+'px'
        if(Math.hypot(dx,dy)<32)return
        p.remove();ping();step++;progress(3);sparkle(s,...point(e,s),'✦')
        if(step===3){
          hint(lines[49])
          scrub(13,mud,()=>{
            hint(speech9[9])
            const foam=places.map(([x,y])=>mark('suds',x,y,21))
            scrub(31,foam,()=>{
              tub.remove();cat.className='kit bathKit soaking'
              hint(lines[50])
              scrub(7,places.map(([x,y])=>mark('wet',x,y,12)),()=>{
                cat.className='kit bathKit drying'
                grooming(1,2,33,()=>grooming(2,3,34,()=>{
                  cat.className='kit bathKit brushed';done(speech9[22])
                }))
              })
            })
          })
        }
        return true
      },undefined,()=>p.style.translate='')
    }
  }

  function heartbeat(){
    if(!sound||!ctx)return
    for(let n=0;n<6;n++){
      const beat=ctx.createOscillator(),volume=ctx.createGain()
      const t=ctx.currentTime+Math.floor(n/2)*.63+(n%2)*.165
      beat.frequency.setValueAtTime(n%2?146:121,t)
      beat.frequency.exponentialRampToValueAtTime(61,t+.13)
      volume.gain.setValueAtTime(0,t)
      volume.gain.linearRampToValueAtTime(n%2?.11:.18,t+.012)
      volume.gain.exponentialRampToValueAtTime(.0001,t+.145)
      beat.connect(volume);volume.connect(ctx.destination)
      beat.start(t);beat.stop(t+.15)
    }
  }
  function clinic(){
    cat.className='kit fever'
    const plan=[
      [19,41,40,32,lines[43],'40 °C'],
      [25,55,60,21,speech9[15],'♥'],
      [27,53,43,15,speech9[16],'А-а-а!'],
      [28,27,17,19,speech9[17],'✓'],
      [29,53,36,14,speech9[18],'✓'],
      [26,53,43,17,speech9[19],'♥'],
      [30,52,18,19,speech9[20],'♥'],
      [20,53,42,18,lines[45],'♥']
    ]
    const tools=new Map()
    const read=document.createElement('strong');read.className='reading';s.append(read)
    function ask(){
      lock=false;read.textContent=''
      const [id,x,y,r,t]=plan[step]
      hint(t);progress(plan.length)
      tools.get(id).classList.add('want')
    }
    for(const [id,x,y,r,t,result] of plan){
      const b=button(id,null);tools.set(id,b)
      drag(b,id,()=>false,e=>{
        const index=plan.findIndex(row=>row[0]===id)
        if(index<step||!(near(e,x,y,r)||id===28&&near(e,75,18,20)))return
        if(index!==step){
          if(!step||step>4||index>4)return
          tools.get(plan[step][0]).classList.remove('want')
          ;[plan[index],plan[step]]=[plan[step],plan[index]]
          hint(t)
        }
        lock=true;b.disabled=true;b.classList.remove('want')
        read.textContent=result
        const show=prop(id)
        show.classList.add('checking');cat.append(show)
        show.style.left=(id===28&&point(e)[0]>50?73:x)+'%';show.style.top=y+'%'
        if(id===25){
          read.classList.add('beat')
          heartbeat()
        }else ping()
        if(id===27||id===26||id===20)cat.classList.add('eating')
        if([27,28,29].includes(id)){
          const lens=mark('exam',id===28?parseFloat(show.style.left):x,y,37)
          lens.innerHTML='<span></span>'
          
          lens.classList.add(id===27?'mouth':id===28?'ear':'nose')
          later(()=>lens.remove(),1550)
        }
        later(()=>{
          read.classList.remove('beat');show.remove();cat.classList.remove('eating')
          if(id===19)cat.className="kit"
          if(++step===plan.length){reset();sleep(true)}
          else ask()
        },id===25?1980:1600)
      })
    }
    back();ask()
  }
  function pull(node,axis,sign,dist,finish){
    drag(node,null,(e,dx,dy)=>{
      const n=Math.max(0,(axis==='x'?dx:dy)*sign)
      node.style.translate=axis==='x'?sign*n+'px 0':'0 '+sign*n+'px'
      if(n>=dist){finish();return true}
    },undefined,()=>node.style.translate='')
  }
  function sleep(healing=false){
    hint(lines[46]);back()
    place(8,12,56,76)
    cat.style.width='54%';cat.style.bottom='39%';cat.style.zIndex=1
    pull(cat,'y',1,Math.max(40,s.clientHeight*.14),()=>{
      cat.style.bottom='14%';cat.className='kit asleep';cat.style.pointerEvents='none'
      ping();hint(speech9[14])
      const blanket=place(21,19,79,62);blanket.classList.add('movable')
      pull(blanket,'y',-1,Math.max(32,s.clientHeight*.10),()=>{
        blanket.style.top='67%';blanket.style.pointerEvents='none'
        hint('Закрой шторы.')
        const windowPane=document.createElement('button')
        windowPane.className='drapes';windowPane.setAttribute('aria-label','Закрой шторы')
        windowPane.innerHTML='<i></i><i></i>';s.append(windowPane)
        function close(){
          if(windowPane.disabled)return
          windowPane.disabled=true;windowPane.classList.add('closed');ping()
          hint(speech9[13])
          const lamp=document.createElement('button')
          lamp.className='lamp';lamp.setAttribute('aria-label','Выключи свет')
          lamp.innerHTML='<i></i>';s.append(lamp)
          lamp.onclick=()=>{
            lamp.remove();s.className='dark';windowPane.classList.add('night')
            done(healing?lines[54]:lines[48])
          }
        }
        windowPane.onclick=close
        drag(windowPane,null,(e,dx)=>{if(Math.abs(dx)>24){close();return true}})
      })
    })
  }
  function potty(){
    s.className='washroom';cat.className='kit tummy'
    cat.style.width='53%';cat.style.bottom='38%'
    const pan=place(16,20,57,60);pan.style.filter='grayscale(.9)'
    hint(lines[40])
    tool(18,e=>near(e,50,48,56,pan),()=>{
      ping();pan.style.filter='';tray.replaceChildren();back();hint(lines[41])
      pull(cat,'y',1,s.clientHeight*.14,()=>{
        cat.style.bottom='21%';lock=true;cat.style.pointerEvents='none'
        later(()=>{
          lock=false;cat.style.bottom='38%';cat.className='kit';hint(lines[42])
          scrub(17,[28,50,72].map(x=>{
            const p=mark('poop',x+Math.random()*8-4,39+Math.random()*15,18+Math.random()*4,pan)
            p.append(gem(10));return p
          }),()=>win(lines[55]))
        },1100)
      })
    })
  }
  function choose(i){
    reset()
    if(i===0){
      cat.classList.add('wave');later(()=>cat.classList.remove('wave'),1080)
      hint(lines[28])
      for(let j=0;j<3;j++)button(j,[ball,mouse,butterfly][j])
      back()
    }else if(i===4)serve()
    else if(i===10)walk()
    else if(i===16)potty()
    else if(i===8)sleep()
    else if(i===14)clinic()
    else bath()
  }
  menu()
}
