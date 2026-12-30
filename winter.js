function sprite8(i,toy=false){
  const p=document.createElement('span')
  if(i>=16){p.style.backgroundImage='url(treasures.webp)';i-=16}
  p.className=toy?'toyArt':'ornament'
  p.style.backgroundPosition=(i%4)*100/3+'% '+Math.floor(i/4)*(toy?50:100/3)+'%'
  return p
}
function positioned(parent,node,x,y,w){
  Object.assign(node.style,{left:x+'%',top:y+'%',width:w+'%'})
  parent.append(node);return node
}
const speech9=tracks[7][0]
function gem(i){
  const p=document.createElement('span')
  p.className='gem';p.style.backgroundPosition=i%4*100/3+'% '+Math.floor(i/4)*100/3+'%'
  return p
}
function bulbs(kind,preview=false){
  const group=document.createElement('span')
  group.className='strand'
  let paths=''
  for(let row=0;row<(preview?1:4);row++){
    const width=preview?88:25+row*16
    const count=preview?3:4+row*2
    const y=preview?25:17+row*17
    const depth=preview?23:7
    paths+='M'+(50-width/2)+' '+y+' q'+width/2+' '+(2*depth)+' '+width+' 0 '
    for(let j=0;j<count;j++){
      const t=(j+.32)/(count-.36)
      const p=positioned(group,gem(kind),50+width*(t-.5),y+4*t*(1-t)*depth,preview?32:6.8)
      p.style.animationDelay=-j*.31+'s'
    }
  }
  group.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="'+paths+'" fill="none" stroke="#473f24" stroke-width="'+(preview?2:.55)+'"/></svg>')
  return group
}
function newYear(s,tray,hint){
  main.classList.add('holiday')
  const speech=speech9
  const labels=['Звезда','Красный шар','Сосулька','Розовая погремушка','Шишка','Снегурочка','Ракета','Огурчик','Колокольчик','Снеговик','Грибок','Голубой шар','Красная погремушка','Белочка','Кукуруза','Часы']
  labels.push('Петушок','Земляника','Чайник','Домик','Зайчик','Самолёт','Рыбка','Варежка','Балерина','Месяц','Валенок','Лошадка','Космонавт','Бабочка','Лимон','Леденец')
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
    b.onclick=e=>{if(e.detail===0)drop(50,art.classList.contains('ornament')&&tray.children.length>1?45:10,b)}
    return b
  }
  function hang(id,x,y,size=16){
    const p=positioned(s,sprite8(id),x,y,size)
    p.classList.add(id?'hung':'topper')
    sparkle(s,x,y,'✦');ping(id?510+id*23:960)
  }
  function finish(k){
    tray.replaceChildren(again(7));s.append(bulbs(k));s.classList.add('lit')
    hint(speech[3])
    for(let i=0;i<24;i++){
      const p=positioned(s,document.createElement('i'),Math.random()*100,-8,Math.random()*1.4+.5)
      p.className='flake';p.style.animationDelay=-Math.random()*6+'s';p.style.animationDuration=4+Math.random()*5+'s'
    }
    s.onclick=()=>{s.classList.toggle('lit');ping()}
  }
  function garland(){
    tray.replaceChildren();hint(speech[2])
    ;['Звёздочки','Капельки','Сердечки','Шарики','Снежинки','Фонарики'].forEach((name,k)=>{
      const b=item(name,bulbs(k,true),()=>finish(k))
      b.onclick=()=>{if(b.isConnected)finish(k)}
    })
  }
  function decorations(){
    tray.replaceChildren();hint(speech[1])
    const pool=Array.from({length:31},(_,i)=>i+1)
    const ids=mix(pool).slice(0,5)
    const next=document.createElement('button')
    next.textContent='Далее ›';next.className='nextTree';next.onclick=garland;next.disabled=true
    
    ids.forEach((_,i)=>{
      item(labels[ids[i]],sprite8(ids[i]),(x,y,b)=>{
        hang(ids[i],Math.max(6,Math.min(94,x)),Math.max(7,Math.min(93,y)),14)
        ids[i]=mix(pool.filter(n=>!ids.includes(n)))[0]
        art.style.cssText=sprite8(ids[i]).style.cssText
        b.setAttribute('aria-label',labels[ids[i]])
        next.disabled=false
        next.textContent='Далее ›'
      })
      const art=tray.lastChild.firstChild
    })
    next.textContent='Далее ›';tray.append(next)
  }
  hint(speech[0])
  item(labels[0],sprite8(0),(x,y)=>{
    if(y>42||Math.abs(x-50)>30)return
    hang(0,50,10,17);decorations()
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


function shadowArt(id){
  if(id<32)return sprite8(id)
  if(id<44)return sprite8(id-32,true)
  return picture([1,2,3,4,6,8,5][id-44],true)
}
// Alternatives share a silhouette, not just a colour or a category.
const shapeFamilies=[
  [1,35,50],[11,15,35,1],[17,45,30,48],[3,12,2],[4,14,46,2],
  [7,47,31],[44,25,49],[0,29,24],[8,10,32],[5,9,33],[28,34,38],
  [20,37,34],[6,43,28],[13,16,39],[18,22,40],[21,36,40],
  [19,41,32],[23,26,31],[27,42,20],[45,48,50]
]
function shadowRounds(){
  const used=new Set(),rounds=[]
  for(const family of [[1,35,50],...mix(shapeFamilies.slice(1))]){
    const answer=mix(family).find(i=>!used.has(i))
    if(answer===undefined)continue
    used.add(answer)
    rounds.push({answer,choices:mix([answer,...mix(family.filter(i=>i!==answer)).slice(0,2)])})
    if(rounds.length===10)break
  }
  return mix(rounds)
}
function silhouettes(s,tray,hint){
  main.classList.add('shadows')
  const rounds=shadowRounds()
  let n=0
  function round(){
    if(!s.isConnected)return
    const {answer,choices}=rounds[n], target=shadowArt(answer)
    target.classList.add('shade')
    const count=document.createElement('small');count.textContent=(n+1)+' / '+rounds.length
    s.replaceChildren(count,target);tray.replaceChildren()
    for(const option of choices){
      const b=document.createElement('button')
      b.append(shadowArt(option));b.setAttribute('aria-label','Вариант '+(tray.children.length+1));tray.append(b)
      b.onclick=()=>{
        if(answer!==option){b.animate([{rotate:'0deg'},{rotate:'-11deg'},{rotate:'10deg'},{rotate:'0deg'}],400);return}
        for(const item of tray.children)item.disabled=true
        target.classList.remove('shade');ping(750)
        if(++n===rounds.length){
          hint('Молодец!');tray.replaceChildren(again(10))
          count.textContent='10 из 10'
        }else timer=setTimeout(round,380)
      }
    }
  }
  hint('Чья это тень?')
  $('#hint').onclick=()=>say(speech9[6])
  round()
}
function mazeMap(size){
  const last=size*size-1,flipX=Math.random()<.5,flipY=Math.random()<.5
  const cell=k=>(flipY?size-1-Math.floor(k/size):Math.floor(k/size))*size+(flipX?size-1-k%size:k%size)
  const neighbours=k=>[k-1,k+1,k-size,k+size].filter(v=>v>=0&&v<=last&&Math.abs(v%size-k%size)<=1)
  // First build the inner tree. Each corner endpoint gets exactly one connection.
  const start=mix(neighbours(0))[0], end=mix(neighbours(last))[0]
  const edges=[[0,start],[end,last]], parent=new Map([[start,0]])
  const frontier=[]
  function expand(k){
    for(const v of neighbours(k))if(v!==0&&v!==last&&!parent.has(v))frontier.push([k,v])
  }
  expand(start)
  while(frontier.length){
    const [u,v]=frontier.splice(Math.floor(Math.random()*frontier.length),1)[0]
    if(parent.has(v))continue
    parent.set(v,u);edges.push([u,v]);expand(v)
  }
  const route=[last]
  for(let k=end;k!==undefined;k=parent.get(k))route.unshift(k)
  return {size,edges:edges.map(pair=>pair.map(cell)),route:route.map(cell)}
}
let previousPaths=[],mazeQueue=[]
function mazeRounds(){
  if(mazeQueue.length)return mazeQueue.splice(0,5)
  const ids=[],maps=[]
  for(const size of Array(3).fill([3,3,4,4,5]).flat()){
    let map,key
    for(let attempt=0;attempt<80;attempt++){
      map=mazeMap(size);key=size+':'+map.route.join()
      if(!ids.includes(key)&&!previousPaths.includes(key)&&map.route.length<=size*3)break
    }
    ids.push(key);maps.push(map)
  }
  previousPaths=ids
  mazeQueue=maps;return mazeQueue.splice(0,5)
}
function mazes(s,tray,hint){
  main.classList.add('paths')
  const maps=mazeRounds(),heroes=mix([5,2,4,8,10]),goals=mix([1,3,6,7,9])
  const colours=[['#bfdf94','#7dab63'],['#a9e0eb','#589dae'],['#e4c8f4','#ac88c9'],['#ffceac','#db9369'],['#a6e1ce','#55a990']]
  let index=0
  function start(){
    const {size,edges,route}=maps[index]
    const xy=k=>[(k%size+.5)*100/size,(Math.floor(k/size)+.5)*100/size]
    const d=edges.map(([a,b])=>'M'+xy(a)+'L'+xy(b)).join('')
    const [bg,line]=colours[index]
    s.style.background=bg
    s.innerHTML='<svg viewBox="0 0 100 100"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="'+line+'" stroke-width="'+76/size+'" d="'+d+'"/><path stroke="#fff3ca" stroke-width="'+66/size+'" d="'+d+'"/><path stroke="#e9bd75" stroke-dasharray=".3 3" stroke-width="1.1" d="'+d+'"/><path class="trail" stroke="#fa8a52" stroke-width="'+31/size+'"/></g></svg>'
    const trail=s.querySelector('.trail')
    const goal=positioned(s,sprite8(goals[index],true),...xy(route.at(-1)),72/size)
    goal.classList.add('destination')
    const player=positioned(s,sprite8(heroes[index],true),...xy(route[0]),79/size)
    let step=0,held=null,finished=false
    function move(e){
      if(held!==e.pointerId||finished)return
      const r=s.getBoundingClientRect(),x=100*(e.clientX-r.left)/r.width,y=100*(e.clientY-r.top)/r.height
      const [a,b]=xy(route[step]),[u,v]=xy(route[step+1])
      const t=Math.max(0,Math.min(1,((x-a)*(u-a)+(y-b)*(v-b))*size*size/10000))
      let px=a+t*(u-a),py=b+t*(v-b)
      if(Math.hypot(x-px,y-py)>48/size)return
      const finalLeg=step===route.length-2
      if(finalLeg?Math.hypot(x-u,y-v)<=20/size:t>.72){
        step++;px=u;py=v;ping(330+step*20)
      }
      player.style.left=px+'%';player.style.top=py+'%'
      trail.setAttribute('d','M'+route.slice(0,step+1).map(xy).join('L')+'L'+px+','+py)
      if(step===route.length-1){
        finished=true;held=null;goal.remove();sparkle(s,px,py,'✦');hint('Молодец!')
        if(index+1<maps.length)timer=setTimeout(()=>{if(s.isConnected){index++;start()}},1450)
        else tray.replaceChildren(again(9))
      }
    }
    s.onpointerdown=e=>{
      if(finished||!e.isPrimary)return
      const p=player.getBoundingClientRect()
      if(Math.hypot(e.clientX-p.left-p.width/2,e.clientY-p.top-p.height/2)>p.width*.85)return
      s.setPointerCapture(e.pointerId);held=e.pointerId;move(e)
    }
    s.onpointermove=move
    s.onpointercancel=s.onpointerup=s.onlostpointercapture=e=>{if(e.pointerId===held)held=null}
    const count=document.createElement('strong')
    count.textContent=(index+1)+' / '+maps.length
    tray.replaceChildren(count)
    hint(speech9[4])
  }
  start()
}
