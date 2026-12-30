function sprite8(i,toy=false){
  const p=document.createElement('span')
  p.className=toy?'toyArt':'ornament'
  p.style.backgroundPosition=(i%4)*100/3+'% '+Math.floor(i/4)*(toy?50:100/3)+'%'
  return p
}
function positioned(parent,node,x,y,w){
  Object.assign(node.style,{left:x+'%',top:y+'%',width:w+'%'})
  parent.append(node);return node
}
const strings8=[['#ff5047','#ffdc38','#44e7ff','#a5ff58'],['#ffbb42','#fffbc2'],['#7aeaff','#eee5ff','#ef84ff']]
function bulbs(kind,preview=false){
  const group=document.createElement('span')
  group.className='strand'
  for(let row=0;row<(preview?1:4);row++){
    const width=preview?88:23+row*15
    const count=preview?6:6+row*3
    for(let j=0;j<count;j++){
      const t=j/(count-1),colors=strings8[kind]
      const p=positioned(group,document.createElement('i'),50+width*(t-.5),(preview?32:20+row*17)+Math.sin(t*Math.PI)*(preview?32:7),preview?11:2.8)
      p.style.setProperty('--glow',colors[(row+j)%colors.length])
      p.style.animationDelay=-j*.21+'s'
    }
  }
  return group
}
let lastDecor=[]
function newYear(s,tray,hint){
  main.classList.add('holiday')
  const speech=tracks[4][0]
  const labels=['Звезда','Красный шар','Сосулька','Розовая погремушка','Шишка','Снегурочка','Ракета','Огурчик','Колокольчик','Снеговик','Грибок','Голубой шар','Красная погремушка','Белочка','Кукуруза','Часы']
  const free=[[41,27],[59,29],[32,45],[50,48],[68,44],[23,67],[42,72],[63,68]]
  let held=false
  function item(label,art,drop){
    const b=document.createElement('button');b.setAttribute('aria-label',label)
    b.append(art);tray.append(b)
    let copy,pointer
    function reset(){
      copy?.remove();copy=null;b.classList.remove('lifting');held=false;pointer=null
    }
    function move(e){copy.style.left=e.clientX+'px';copy.style.top=e.clientY+'px'}
    b.onpointerdown=e=>{
      if(held||!e.isPrimary)return
      held=true;pointer=e.pointerId;b.setPointerCapture(pointer)
      copy=art.cloneNode(true);copy.classList.add('lifted');main.append(copy)
      b.classList.add('lifting');move(e)
    }
    b.onpointermove=e=>{if(pointer===e.pointerId)move(e)}
    b.onpointercancel=b.onlostpointercapture=e=>{if(pointer===e.pointerId)reset()}
    b.onpointerup=e=>{
      if(pointer!==e.pointerId)return
      reset()
      const r=s.getBoundingClientRect()
      const x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height
      if(y>=-6&&y<=103&&x>=-3&&x<=103)drop(x,y,b)
    }
    b.onclick=e=>{if(e.detail===0)drop(50,10,b)}
  }
  function hang(id,x,y,size=16){
    const p=positioned(s,sprite8(id),x,y,size)
    p.classList.add(id?'hung':'topper')
    sparkle(s,x,y,'✦');ping(id?510+id*23:960)
  }
  function finish(k){
    tray.replaceChildren(again(7));s.prepend(bulbs(k));s.classList.add('lit')
    hint(speech[3])
    for(let i=0;i<24;i++){
      const p=positioned(s,document.createElement('i'),Math.random()*100,-8,Math.random()*1.4+.5)
      p.className='flake';p.style.animationDelay=-Math.random()*6+'s';p.style.animationDuration=4+Math.random()*5+'s'
    }
    s.onclick=()=>{s.classList.toggle('lit');ping()}
  }
  function garland(){
    tray.replaceChildren();hint(speech[2])
    ;['Разноцветная','Золотая','Ледяная'].forEach((name,k)=>item(name,bulbs(k,true),()=>finish(k)))
  }
  function decorations(){
    tray.replaceChildren();hint(speech[1])
    let ids
    do{ids=mix(Array.from({length:15},(_,i)=>i+1)).slice(0,8)}while(ids.every(i=>lastDecor.includes(i)))
    lastDecor=ids
    for(const id of ids)item(labels[id],sprite8(id),(x,y,b)=>{
      const d=([u,v])=>Math.hypot(x-u,y-v)
      free.sort((a,b)=>d(a)-d(b))
      hang(id,...free.shift());b.disabled=true
      if(!free.length)garland()
    })
  }
  hint(speech[0])
  item(labels[0],sprite8(0),(x,y)=>{
    if(y>42||Math.abs(x-50)>30)return
    hang(0,50,10,21);decorations()
  })
}
function hideToys(s,tray,hint){
  main.classList.add('seek')
  const speech=tracks[4][0]
  const places=[[27,64,19],[76,49,26],[26,39,23],[78,84,23],[77,8,16],[24,86,22]]
  const toys=mix(Array.from({length:12},(_,i)=>i)).slice(0,6)
  const order=mix([0,1,2,3,4,5])
  let index=0,locked=false
  function ask(){locked=false;hint(speech[5+order[index]])}
  function pause(t){return new Promise(resolve=>setTimeout(resolve,t))}
  const dots=document.createElement('div');dots.className='found';tray.append(dots)
  for(const [i,id] of toys.entries()){
    const b=positioned(s,document.createElement('button'),...places[i])
    const label=speech[12+id]
    b.className='hiddenToy';b.setAttribute('aria-label',label.slice(0,-1))
    b.append(sprite8(id,true));b.style.animationDelay=-i*.4+'s'
    dots.append(document.createElement('span'))
    b.onclick=async()=>{
      if(locked||!s.isConnected)return
      if(order[index]!==i){
        b.animate([{rotate:'0deg'},{rotate:'-13deg'},{rotate:'12deg'},{rotate:'0deg'}],430)
        return
      }
      locked=true;index++;b.disabled=true
      b.classList.add('foundToy');sparkle(s,...places[i].slice(0,2),'✦')
      $('#hint').textContent=label
      const word=say(label)
      await pause(620)
      if(!s.isConnected)return
      b.remove();dots.children[index-1].append(sprite8(id,true))
      await word
      if(!s.isConnected)return
      if(index===6){hint(speech[11]);joy('⭐');tray.append(again(8))}
      else ask()
    }
  }
  $('#hint').textContent=speech[4]
  say(speech[4]).then(()=>{if(s.isConnected&&!locked&&!index)ask()})
}
