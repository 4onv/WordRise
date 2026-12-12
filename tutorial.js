// A small, deterministic board. Tutorial moves never enter a daily save.
let training=false,returnBoard=null
const lesson={
 start:'ATE',floors:['CART','GOLD','CARDS'],
 story:'Dad ~ cheese. I washed the ~ and scrubbed the grill ~.',
 targets:['GRATED','GRATER','GRATES'],
 dictionary:new Set('CAT RATE OLD GRATE CARS GRATED CADS GRATER CARD GRATES'.split(' '))
}
function friends(){
 return '<div class="friends" aria-hidden="true">'+
 [0,1,2].map(()=>'<canvas width="15" height="14"></canvas>').join('')+'</div>'
}
function drawFriends(){content.querySelectorAll('.friends canvas').forEach(resident)}
function welcome(){
 show('WordRise',friends()+
 '<p>One story. Three missing words.</p><p>Take one letter from each floor to grow the word in the lift. Keep both words real.</p>'+
 '<button class="key primary big" id="learn">Play tutorial</button><button class="plain" id="skip">Skip to today’s puzzle</button>')
 drawFriends()
 const mark=$('logo').cloneNode(true)
 mark.removeAttribute('id')
 $('modalTitle').textContent=''
 $('modalTitle').setAttribute('aria-label','WordRise')
 $('modalTitle').append(mark)
 $('learn').focus({preventScroll:true})
 $('learn').onclick=beginLesson
 $('skip').onclick=()=>modal.close()
 // Escape and the close button count as choosing to play directly.
 modal.onclose=()=>{
  $('modalTitle').removeAttribute('aria-label')
  modal.onclose=null
  if(!training)save('welcomed',true)
 }
}
function beginLesson(){
 returnBoard=!practice?null:key.startsWith('replay')?'replay':board.id
 start('tutorial')
}
function leaveLesson(){
 save('welcomed',true)
 start(returnBoard)
}
$('exitLesson').onclick=leaveLesson
function coach(){
 const n=current(),count=state.solved.length
 const next=[
  [2,0,'Take R from CART on 1F. That leaves CAT.','Tap the gold R before ATE to make RATE.'],
  [0,0,'Two real words! Now take G from GOLD.','Put G before RATE. GOLD becomes OLD.'],
  [3,5,'Take D from CARDS to finish the first word.','Add D after GRATE to make GRATED.'],
  [2,5,'Your first answer stayed! Take R from CARDS.','Add R at the end to make GRATER.'],
  [4,5,'Last blank. Take S from CARDS.','Add S at the end to make GRATES.']
 ]
 if(n===3){
  tip=null
  if(finished()){
   notes='Three words found! You’re ready for the daily.'
   $('exitLesson').textContent='Finish tutorial'
  }else{
   document.querySelector('[data-n="2"] .plaque').classList.add('clued')
   notes=state.trip[2].next+' fits! Tap 3F to rewind and try a new ending.'
  }
  return
 }
 const [index,gap,take,place]=next[n===2?2+count:n]
 tip={index,gap}
 notes=pick===null?take:place
}
function lessonError(){
 tone([196],.07)
 $('message').textContent='Try again. '+notes
}
function graduation(){
 show('Ready to rise!',friends()+'<p>Five moves, three answers. You can rewind any floor for free. Some stories need a different route from the very first floor.</p><p>Finish all three blanks each day to build a streak.</p><button class="key primary big" id="daily">'+(returnBoard===null?'Play today’s puzzle':'Back to puzzle')+'</button>')
 drawFriends()
 $('daily').onclick=leaveLesson
 modal.onclose=()=>{
  modal.onclose=null
  if(training)leaveLesson()
 }
}
