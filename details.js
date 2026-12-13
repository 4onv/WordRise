// The scene owns only temporary decorations. The puzzle, scores and saves never depend on it.
const tower=(()=>{
 const ink='#302949'
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const frames=new Set()
 function animate(el,keyframes,duration,delay=0){
  if(motion.matches)return
  const a=el.animate(keyframes,{duration,delay,easing:'ease-out'})
  frames.add(a)
  a.onfinish=a.oncancel=()=>frames.delete(a)
 }
 motion.addEventListener('change',()=>{if(motion.matches)for(const a of frames)a.cancel()})
 const palette={'#':ink,y:'#ffca47',w:'#fffed5',r:'#ff677d',g:'#65ebbd',o:'#ff9049'}
 function sprite(parent,rows,name){
  const c=document.createElement('canvas')
  c.className=name;c.width=rows[0].length;c.height=rows.length
  c.setAttribute('aria-hidden','true')
  const p=painter(c)
  rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(palette[v])p(x,y,1,1,palette[v])}))
  parent.append(c)
  return c
 }
 const heart=['.##.##.','#ww#rr#','#wrrrr#','#rrrrr#','.#rrr#.','..#r#..','...#...']
 const note=['...####','...#yy#','...####','...#y#.','..##y#.','.#yyy#.','.#yy#..','..##...']
 const star=['...#...','..#w#..','..#w#..','##wyw##','..#w#..','..#w#..','...#...']
 const crown=['.....#.....','.#..#w#..#.','#w##yyy##w#','#yygyyyryy#','.#yyyyyyy#.','.#ooooooo#.','.#########.']
 const windowAt=n=>document.querySelector('[data-n="'+n+'"] .window')
 function hop(el,delay=0){
  animate(el,[{transform:'translateY(0)'},{transform:'translateY(-17%) rotate(-6deg)',offset:.33},
   {transform:'translateY(0) scaleY(.92)',offset:.75},{transform:'none'}],380,delay)
 }
 function floatIcon(parent,rows,delay=0){
  parent.querySelector('.charm')?.remove()
  const c=sprite(parent,rows,'charm')
  if(delay&&!motion.matches)c.style.animationDelay=delay+'ms'
  setTimeout(()=>c.remove(),delay+920)
 }
 // Three notes form a chord. The windows remain independent of rewind controls.
 let tune=0
 function visit(n){
  if(drag)return
  tune=n===tune?tune+1:Number(n===0)
  const el=windowAt(n)
  if(tune<3){
   tone([[523,659,784][n]],.14)
   floatIcon(el,heart)
   hop(el.querySelector('canvas'))
   return
  }
  tune=0
  tone([523,659,784,1046,988,784,659,1046],.115)
  for(let j=0;j<3;j++){
   const win=windowAt(j)
   floatIcon(win,note,100*j)
   hop(win.querySelector('canvas'),100*j)
   hop(win.querySelector('canvas'),440+100*j)
  }
 }
 let taps=0
 $('brand').onclick=()=>{
  if(drag)return
  taps++
  hop($('logo'))
  $('brand').dataset.beat=taps
  if(taps<3){tone([taps===1?659:784],.08);return}
  taps=0
  const night=document.body.classList.toggle('midnight')
  document.querySelector('meta[name="theme-color"]').content=night?'#191d49':'#8fd6fc'
  skyline()
  tone(night?[784,659,523,392]:[392,523,659,784],.11)
 }
 // Keep responsive motion on small transparent layers, without repainting the city every frame.
 for(const [i,[x,y]] of [[0,8],[14,0],[28,12]].entries()){
  const bird=document.createElement('span')
  bird.style.cssText='left:'+x+'px;top:'+y+'px;animation-delay:-'+(i*.29)+'s'
  $('flock').append(bird)
 }
 let blossoms=0
 const bed=$('garden'),plants=bed.querySelector('canvas')
 bed.onclick=()=>{
  if(drag)return
  blossoms=(blossoms+1)%4
  const p=painter(plants)
  plants.getContext('2d').clearRect(0,0,34,20)
  const colors=['#ff768d','#ffcb42','#bf94fc']
  for(let i=0;i<blossoms;i++){
   const x=[7,20,13][i],y=[6,7,3][i]
   p(x-1,y,3,13-y,ink);p(x,y,1,12-y,'#91ce68')
   p(x-3,y-1,7,3,ink);p(x-1,y-3,3,7,ink);p(x-2,y-2,5,5,ink)
   p(x-2,y-1,5,3,colors[i]);p(x-1,y-2,3,5,colors[i]);p(x-1,y-1,2,2,'#fff7d7')
  }
  bed.querySelector('.bee')?.remove()
  if(blossoms===3)sprite(bed,['..##.##...','.#ww#ww#..','..#####...', '.#y#y#y##.','#yy#y#yyw#','.#######..'],'bee')
  tone(blossoms===3?[784,988,1175]:[blossoms?440+blossoms*110:330],.1)
  animate(plants,[{transform:'scaleY(.62)'},{transform:'scaleY(1.12)'},{transform:'none'}],340)
 }
 function arrive(answer){
  const floor=document.querySelector('.floor.active')
  if(floor){
   hop(floor.querySelector('canvas'),60)
   animate(floor.querySelector('.plaque'),[{transform:'scale(.9)'},{transform:'scale(1.08)'},{transform:'none'}],320)
   const tiles=floor.querySelectorAll('.tile')
   tiles.forEach((tile,i)=>animate(tile,[{backgroundColor:'#ffdd75',transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'none'}],235,32*i))
  }
  if(answer<0)return
  const dot=$('dots').children[answer]
  animate(dot,[{transform:'scale(.5)'},{transform:'scale(1.5)'},{transform:'none'}],400)
  const word=document.querySelector('[data-solved="'+answer+'"]')
  for(const side of [-1,1]){
   const c=sprite(word,star,'glint')
   c.style.left=side<0?'0%':'85%'
   c.style.top=side<0?'45%':'-38%'
   setTimeout(()=>c.remove(),760)
  }
 }
 function crownScene(){
  const stage=document.querySelector('.resultScene .friends')
  stage.classList.add('champions')
  const residents=stage.querySelectorAll('canvas')
  residents.forEach((el,i)=>{
   const box=document.createElement('span')
   el.replaceWith(box);box.append(el)
   sprite(box,crown,'crown')
   hop(box,i*112)
  })
 }
 return {visit,arrive,crown:crownScene}
})()
