const modal=$('modal'), content=$('content')
let storeKey='wordrise-v1:'
function read(key,alt){
 try{
  const data=JSON.parse(localStorage.getItem(storeKey+key))??alt
  if(key==='wins'&&(typeof data!=='object'||Array.isArray(data)))return {}
  return data
 }catch{return alt}
}
function save(key,val){try{localStorage.setItem(storeKey+key,JSON.stringify(val))}catch{}}
let sound=read('sound',true),audio,board,state,paths,key,day=dailyNumber(),practice=false
let pick=null,tip=null,drag=null,notes='',firstLoad=true
const word=()=>state.trip.at(-1)?.next??board.start
const finished=()=>state.solved.length===3
const current=()=>state.trip.length
const today=()=> 'Daily #'+String(day).padStart(3,'0')
const label=()=> training?'Tutorial':!practice?today():key.startsWith('replay')?'Replay #'+day:'Practice '+(board.id+1)
const still=matchMedia('(prefers-reduced-motion: reduce)')
function tone(notes=[392,523],dur=.105){
 if(!sound||!window.AudioContext)return
 try{
  audio??=new AudioContext()
  if(audio.state==='suspended')audio.resume()
  notes.forEach((hz,i)=>{
   const oscillator=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime+i*dur
   oscillator.type='triangle';oscillator.frequency.value=hz
   gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+dur*1.75)
   oscillator.connect(gain).connect(audio.destination);oscillator.start(now);oscillator.stop(now+dur*2)
  })
 }catch{}
}
function setSound(){
 $('sound').innerHTML='<i>'+icon(sound?'volume':'mute')+'</i>'
 $('sound').title=sound?'Mute sound':'Enable sound'
 $('sound').setAttribute('aria-label',$('sound').title)
}
$('sound').onclick=()=>{sound=!sound;setSound();save('sound',sound);tone()}
setSound()

function restore(which,game){
 const data=read(which,null)
 const fresh={trip:[],solved:[],hints:0,moves:0,routes:{},seen:[],log:[]}
 if(which==='tutorial')return fresh
 if(Array.isArray(data?.log))fresh.log=data.log
 if(!data||typeof data!=='object')return fresh
 // Rebuild moves from their indexes. Never render unchecked saved words or HTML.
 const valid=solve(game)
 if(Array.isArray(data.solved)){
  for(const t of game.targets){
   if(!data.solved.includes(t))continue
   const routes=valid.filter(p=>p.at(-1).next===t).map(p=>[game.start,...p.map(x=>x.next)])
   fresh.routes[t]=routes.find(p=>Array.isArray(data.routes?.[t])&&p.join()===data.routes[t].join())??routes[0]
   fresh.solved.push(t)
  }
 }
 let from=game.start
 if(Array.isArray(data.trip))for(const step of data.trip.slice(0,3)){
   if(!Number.isInteger(step?.index)||!Number.isInteger(step.gap))break
   const move=transfer(game,from,fresh.trip.length,step.index,step.gap)
   if(!move?.ok||move.next!==step.next)break
   fresh.trip.push(move);from=move.next
 }
 for(const field of ['moves','hints'])if(Number.isSafeInteger(data[field])&&data[field]>=0)fresh[field]=data[field]
 if(Array.isArray(data.seen))fresh.seen=data.seen.filter(x=>typeof x==='string')
 return fresh
}
function start(id=null){
 training=id==='tutorial'
 document.body.classList.toggle('training',training)
 $('exitLesson').classList.toggle('gone',!training)
 $('exitLesson').textContent=returnBoard===null?'Skip tutorial':'Back to puzzle'
 practice=id!==null
 board=training?lesson:practice&&id!=='replay'?practiceBoards[id]:boardForDay(day)
 paths=solve(board)
 key=training?'tutorial':!practice?'d'+day:id==='replay'?'replay'+day:'practice-'+id
 state=restore(key,board)
 pick=tip=drag=null;notes=''
 modal.close();paint()
 if(!firstLoad&&finished())results()
 firstLoad=false
}
function tile(ch){return '<span class="tile">'+ch+'</span>'}
function paint(){
 $('date').textContent=label()
 $('progress').textContent=(finished()?'Story complete':'Fill the story')+' · '+state.solved.length+'/3'
 $('puzzles').setAttribute('aria-label',training?'Tutorial, exit to puzzle':label()+', choose puzzle')
 const parts=board.story.split('~')
 $('story').innerHTML=parts.map((part,i)=>{
  if(i)part=part.replace(/^[.,!?]/,'')
  if(!board.targets[i])return part
  const found=state.solved.includes(board.targets[i])
  const punctuation=parts[i+1].match(/^[.,!?]/)?.[0]??''
  return part+'<span class="nowrap"><span class="blank'+(found?' done':'')+'" '+(found?'':'role="img" aria-label="missing word"')+'>'+(found?board.targets[i]:'')+'</span>'+punctuation+'</span>'
 }).join('')
 $('floors').innerHTML=[2,1,0].map(n=>{
  const past=n<current(),active=n===current()&&!finished()
  const source=past?state.trip[n].rest:board.floors[n]
  const tiles=[...source].map((ch,j)=>active?
   '<button class="tile" data-idx="'+j+'" aria-pressed="false" aria-label="Take '+ch+' from '+source+'">'+ch+'</button>':tile(ch)).join('')
  const rewind=past&&!finished()
  return '<div class="floor '+(active?'active':past?'past':'waiting')+'" data-n="'+n+'">'+
  (rewind?'<button class="plaque" title="Return to floor '+(n+1)+'" aria-label="'+(n+1)+'F, return to this floor">'+icon('back'):'<span class="plaque">')+
  (n+1)+'F'+(rewind?'</button>':'</span>')+
  '<div class="word">'+tiles+'</div><div class="window"><canvas width="15" height="14" aria-hidden="true"></canvas></div></div>'
 }).join('')
 document.querySelectorAll('.floor').forEach(el=>{
  const n=Number(el.dataset.n)
  resident(el.querySelector('canvas'),n)
  if(n<current()&&!finished())el.onclick=()=>rewind(n)
 })
 $('dots').innerHTML=board.targets.map(t=>'<span class="'+(state.solved.includes(t)?'lit':'')+'"></span>').join('')
 $('dots').setAttribute('aria-label',state.solved.length+' of 3 answers found')
 $('undo').disabled=finished()||(!current()&&pick===null)
 $('reset').disabled=finished()||!current()
 $('hint').innerHTML=finished()?'<i>'+icon('stats')+'</i>Results':'<i>'+icon('hint')+'</i>Hint'
 $('reset').title='Return to the lobby and keep your answers'
 drawRack()
}
function guidance(){
 if(finished())return 'Story complete! All three words found.'
 if(current()===3)return 'Tap a floor to find another ending.'
 if(pick!==null)return 'Choose a gap in '+word()+' for '+board.floors[current()][pick]+'.'
 if(current()>0 && !hasMove(board,word(),current()))return 'No move from '+word()+'. Undo to try another route.'
 return 'Move a letter from '+board.floors[current()]+' to '+word()+'. Keep both words real.'
}
function drawRack(){
 if(training)coach()
 document.querySelectorAll('[data-idx]').forEach(t=>{
  const idx=+t.dataset.idx
  t.classList.toggle('selected',pick===idx)
  t.classList.toggle('clued',tip?.index===idx&&pick===null)
  t.setAttribute('aria-pressed',pick===idx?'true':'false')
 })
 const w=word(),box=$('rack')
 box.classList.toggle('choosing',pick!==null)
 box.style.setProperty('--length',w.length)
 box.classList.toggle('full',w.length===6)
 const gap=j=>{
  if(pick===null)return ''
  const l=board.floors[current()][pick]
  const preview=w.slice(0,j)+l+w.slice(j)
  return '<button class="gap '+(tip?.gap===j&&tip?.index===pick?'clued':'')+'" data-gap="'+j+'" data-letter="'+l+'" aria-label="Make '+preview+'"></button>'
 }
 box.innerHTML=gap(0)+[...w].map((ch,j)=>tile(ch)+gap(j+1)).join('')
 $('undo').disabled=finished()||(!current()&&pick===null)
 $('message').textContent=notes||guidance()
}
function select(i){
 if(finished()||current()===3)return
 if(training&&i!==tip.index){lessonError();return}
 pick=pick===i?null:i;notes='';drawRack();tone([pick===null?310:514],.06)
}
function rewind(n){
 if(finished())return
 if(training&&(current()!==3||n!==2)){lessonError();return}
 state.trip.length=n;pick=tip=null;notes=''
 if(!training)save(key,state)
 paint();tone([440,330],.065)
}
function undo(){if(pick!==null)select(pick);else if(current())rewind(current()-1)}
function play(j){
 if(pick===null||current()===3||finished())return
 if(training&&j!==tip.gap){lessonError();return}
 const keyboard=document.activeElement?.matches('.gap:focus-visible')
 let step=transfer(board,word(),current(),pick,j)
 if(!step)return
 if(!step.ok){
  const fail=!board.dictionary.has(step.rest)?step.rest:step.next
  notes=fail+' isn’t on the word list. Try another '+(fail===step.rest?'letter.':'gap or letter.')
  if(fail===step.rest)pick=null
  drawRack()
  $('cab').classList.remove('shake');void $('cab').offsetWidth;$('cab').classList.add('shake')
  tone([196,147],.08);return
 }
 let old=document.querySelector('.active .selected').getBoundingClientRect()
 if(!practice)state.log.push([current(),pick,j])
 state.trip.push(step);state.moves++;notes=''
 pick=tip=null
 if(current()===3){
  if(!board.targets.includes(step.next))notes=step.next+' doesn’t fit the story. Tap a floor to retry.'
  else if(state.solved.includes(step.next))notes='Already found '+step.next+'. Try another route.'
  else{
   state.solved.push(step.next)
   state.routes[step.next]=[board.start,...state.trip.map(t=>t.next)]
   notes=finished()?'Story complete! All three words found.':step.next+' found! Tap a floor to rewind.'
   if(finished()&&!practice){
    const wins=read('wins',{})
    wins[day]={moves:state.moves,hints:state.hints}
    save('wins',wins)
   }
  }
 }
 if(!training)save(key,state)
 paint()
 if(!practice&&finished()&&online)syncScore()
 tone(current()===3?[523,659,784,1046]:[392+current()*70,523+current()*70])
 if(!still.matches){
  const el=$('rack').children[j],dest=el.getBoundingClientRect()
  el.animate([{transform:'translate('+(old.x-dest.x)+'px,'+(old.y-dest.y)+'px)',background:'#ffce62'},{transform:'translate(0,0)'}],{duration:330,easing:'cubic-bezier(.2,.8,.25,1)'})
  document.querySelector('.signal i').animate([{transform:'translateY(5px)'},{transform:'translateY(-7px)'},{transform:'translateY(0)'}],{duration:350})
  document.querySelector('.active .word')?.animate([{filter:'brightness(1.55)'},{filter:'none'}],{duration:340})
 }
 if(finished()){
  const ride=state
  if(!training)celebrate()
  setTimeout(()=>{if(ride===state&&finished()&&!modal.open)results()},training||still.matches?450:1530)
 }
 else if(keyboard)(current()===3?training?document.querySelector('.plaque.clued'):$('undo'):document.querySelector('.active .tile'))?.focus({preventScroll:true})
}
function hint(){
 if(training)return
 if(finished())return results()
 let routes=paths.filter(p=>!state.solved.includes(p[2].next))
 let depth=current()
 const matching=d=>routes.filter(p=>p.slice(0,d).every((step,i)=>step.next===state.trip[i].next))
 while(depth>0&&!matching(depth).length)depth--
 const step=matching(depth)[0][depth]
 if(depth!==current()){
  notes='Go back to floor '+(depth+1)+' for a new answer.'
  document.querySelector('[data-n="'+depth+'"] .plaque').classList.add('clued')
 }else if(tip?.index===step.index||pick===step.index){
  pick=step.index;tip=step
  notes='Place '+step.letter+' to make '+step.next+'.'
 }else{
  pick=null;tip={index:step.index}
  notes='Take '+step.letter+' from '+board.floors[depth]+'. Where does it go?'
 }
 const hintId=state.trip.map(m=>m.next).join('-')+'|'+notes
 if(!state.seen.includes(hintId)){
  state.seen.push(hintId);state.hints++
  save(key,state)
 }
 drawRack();tone([650],.12)
}
$('hint').onclick=hint
$('undo').onclick=undo
$('reset').onclick=()=>rewind(0)
$('rack').onclick=e=>{let g=e.target.closest('.gap');if(g)play(+g.dataset.gap)}
// Taps, drags and keyboard activation all commit through play().
$('floors').addEventListener('click',e=>{
 const t=e.target.closest('[data-idx]')
 if(t&&e.detail===0)select(+t.dataset.idx)
})
$('floors').onpointerdown=e=>{
 const t=e.target.closest('[data-idx]')
 if(!t||e.button!==0||drag)return
 e.preventDefault()
 drag={t,id:e.pointerId,x:e.clientX,y:e.clientY,i:+t.dataset.idx}
 t.setPointerCapture(e.pointerId)
}
function nearest(x,y){
 const r=$('rack').getBoundingClientRect()
 if(x<r.left-12||x>r.right+12||y<r.top-25||y>r.bottom+25)return null
 let min=Infinity,best=null
 document.querySelectorAll('.gap').forEach(t=>{
  const b=t.getBoundingClientRect(),d=Math.abs(b.x+b.width/2-x)
  if(d<min){min=d;best=t}
 })
 return best
}
window.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const {clientX:x,clientY:y}=e
 if(!drag.ghost){
  if(Math.hypot(x-drag.x,y-drag.y)<7)return
  if(pick!==drag.i)select(drag.i)
  const ghost=document.createElement('div')
  ghost.className='tile ghost';ghost.textContent=drag.t.textContent
  document.body.append(ghost);drag.ghost=ghost
 }
 drag.ghost.style.left=x+'px';drag.ghost.style.top=y+'px'
 document.querySelector('.hot')?.classList.remove('hot')
 nearest(x,y)?.classList.add('hot')
})
function endDrag(e){
 if(!drag||e.pointerId!==drag.id)return
 const {ghost,i}=drag;drag=null
 ghost?.remove();document.querySelector('.hot')?.classList.remove('hot')
 if(e.type==='pointercancel')return
 if(ghost){
  const g=nearest(e.clientX,e.clientY)
  if(g)play(+g.dataset.gap)
 }else select(i)
}
window.addEventListener('pointerup',endDrag)
window.addEventListener('pointercancel',endDrag)
window.addEventListener('keydown',e=>{
 if(!state||modal.open||drag||e.metaKey||e.ctrlKey||e.altKey)return
 const k=e.key.toUpperCase()
 if(k==='BACKSPACE'||k==='ESCAPE'){e.preventDefault();undo();return}
 if(finished()||current()===3)return
 const i=board.floors[current()].indexOf(k)
 if(k.length===1&&i>=0){select(i);return}
 if(pick!==null){
  if(/^[1-6]$/.test(k))play(+k-1)
  else if(k==='ARROWLEFT'||k==='ARROWRIGHT'){
   e.preventDefault()
   const gaps=[...document.querySelectorAll('.gap')]
   let x=gaps.indexOf(document.activeElement),d=k==='ARROWLEFT'?-1:1
   gaps[x<0?(d<0?gaps.length-1:0):(x+d+gaps.length)%gaps.length].focus()
  }
 }
})
function show(title,html){
 $('modalTitle').textContent=title;content.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('help').onclick=()=>{
 show('How to play','<p>Ride the lift three times to fill in the missing words in today’s story.</p><div class="example">CAR<b>T</b> + RAIN → CAR + <b>T</b>RAIN</div><ol><li>Take one letter from the lit floor. Tap a + in the lift or drag it into a gap.</li><li>Both words must stay real. Other letters stay in order.</li><li>At the roof, your six-letter word must fit a blank. Find all three endings.</li><li>Stuck? Tap a previous floor to replay it. Lobby starts a fresh ride. Solved words stay put.</li></ol><small>Keyboard · Type a letter, then a gap number from 1 on the left. Backspace undoes.</small><button class="key primary" id="got">Let’s play</button>')
 $('got').insertAdjacentHTML('beforebegin','<p>Expert goal · Find all three in '+shortest(paths)+' moves. Rewind for free. Only successful transfers count. A repeated hint is free.</p>')
 $('got').onclick=()=>modal.close()
 if(!training){
  $('got').insertAdjacentHTML('beforebegin','<button class="key primary" id="learn">Play tutorial</button>')
  $('got').remove()
  $('learn').onclick=beginLesson
 }
}
$('puzzles').onclick=()=>{
 if(training)return leaveLesson()
 const daily=restore('d'+day,boardForDay(day))
 const row=(id,name,s)=>'<button class="key wide '+(id==='day'?'primary':'')+'" data-board="'+id+'"><span>'+name+'</span><span>'+s.length+' / 3</span></button>'
 show('Choose a puzzle',row('day',today(),daily.solved)+'<p>Practice · No effect on your streak</p>'+practiceBoards.map(b=>row(b.id,'Practice '+(b.id+1)+' · '+b.start,restore('practice-'+b.id,b).solved)).join(''))
 content.querySelectorAll('[data-board]').forEach(el=>el.onclick=()=>start(el.dataset.board==='day'?null:+el.dataset.board))
}
$('stats').onclick=$('account').onclick=profile
$('ranks').onclick=leaderboard
function results(){
 if(training)return graduation()
 const best=shortest(paths)
 const score=scoreData(best)
 const streak=practice?'':('<div class="run">'+score.streak+' day streak</div>'+countdown())
 show(score.title+'!', '<div class="resultHead">'+score.name+' · '+score.moves+' moves · '+score.hints+' hints</div>'+
 '<div class="resultScene">'+friends()+'</div>'+streak+
 '<details id="routes"><summary>My routes · '+best+' moves possible</summary><p>'+board.story.split('~').map((s,i)=>s+'<strong>'+(board.targets[i]??'').toLowerCase()+'</strong>').join('')+'</p>'+board.targets.map(t=>'<div class="answerline">'+state.routes[t].join(' → ')+'</div>').join('')+'</details>'+
 '<div class="split"><button class="key primary" id="card">Share card</button><button class="key" id="copy">Copy score</button></div><small id="copied" role="status"></small><button class="key big" id="more">More puzzles</button><button id="replay">Replay in practice</button>')
 drawFriends()
 $('card').onclick=()=>shareCard(score)
 $('replay').onclick=()=>{
   // Keep the daily result intact even if the player replays it.
   const replay=!practice||key.startsWith('replay')
   save(replay?'replay'+day:key,null)
   start(replay?'replay':board.id)
 }
 $('more').onclick=$('puzzles').onclick
 if(!practice&&online){
  $('more').insertAdjacentHTML('beforebegin','<button class="key wide primary" id="place"><i>'+icon('cup')+'</i>Daily leaderboard</button>')
  $('place').onclick=leaderboard
  $('copy').classList.remove('primary')
 }
 $('copy').onclick=async()=>{
  const txt=scoreText(score)
  try{await navigator.clipboard.writeText(txt);$('copied').textContent='Score copied!'}catch{$('copied').textContent=txt}
 }
}
function midnight(){
 if(!state||day===dailyNumber()||drag)return
 day=dailyNumber()
 if(account){account.score=null;account.listed=false;account.rows=[]}
 if(training&&returnBoard==='replay')returnBoard=null
 if(!practice||key.startsWith('replay'))start()
 else if(modal.open)modal.close()
 if(online)refreshAccount()
}
document.addEventListener('visibilitychange',midnight)
setInterval(midnight,1000)
boot()
