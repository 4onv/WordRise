let account=null,problem='',saving=null
const guestKey='wordrise-v1:'
function failure(e){
 problem=e.name==='Error'?e.message:'Can’t reach the leaderboard. Check your connection and retry.'
 badge()
}
function badge(){
 $('account').textContent=account?.alias?(problem?'Sync paused · Retry':account.alias+' · My streak'):'My streak · Sign in'
}
function applyAccount(data){
 account=data
 problem=''
 if(data.alias){
  storeKey=guestKey+data.alias+':'
  if(data.score){
   save('d'+day,data.score)
   const wins=read('wins',{})
   wins[day]={moves:data.score.moves,hints:data.score.hints}
   save('wins',wins)
  }
 }
 badge()
}
async function boot(){
 const resume=online&&callback&&await finishLogin()
 const guest=read('d'+day,null),welcomed=read('welcomed',false)
 if(!online){$('ranks').classList.add('gone');$('account').textContent='My streak'}
 else try{applyAccount(await requestDay(day))}catch(e){failure(e)}
 if(resume&&account?.alias&&guest&&!read('d'+day,null))save('d'+day,guest)
 if(welcomed||resume)save('welcomed',true)
 document.querySelectorAll('[inert]').forEach(el=>el.inert=false)
 $('loadingGame').remove()
 start()
 if(account?.alias&&finished()&&!account.score)syncScore()
 if(resume)leaderboard()
 else if(online&&callback)login('Link expired or opened in another browser. Request a new link here.')
 else if(!read('welcomed',false)&&!state.moves&&!account?.days?.length)welcome()
}
async function refreshAccount(payload){
 const target=day
 try{
  const data=await requestDay(target,payload)
  if(day!==target)return
  if(account?.alias!==data.alias){
   problem='Sign-in changed. Reload to switch profiles.'
   badge()
   return
  }
  applyAccount(data)
  if(!practice&&data.score&&!drag&&(!finished()||state.moves!==data.score.moves||state.hints!==data.score.hints)){
   state=data.score;pick=tip=null;notes='';paint()
  }
 }catch(e){failure(e)}
}
function syncScore(){
 if(!account?.alias)return
 const daily=restore('d'+day,boardForDay(day))
 if(daily.solved.length!==3||account.score)return
 saving=refreshAccount({action:'save',log:daily.log,hints:daily.hints})
 return saving
}
function stats(days){
 let cur=0,longest=0,prior=0
 for(const d of days){cur=prior===d-1?cur+1:1;prior=d;longest=Math.max(longest,cur)}
 if(prior<day-1)cur=0
 return [days.length,cur,longest]
}
const signIn='<button class="key primary big" id="login">Sign in with email</button>'
const signOut='<button class="plain" id="logout">Sign out</button>'
function profile(){
 const signed=account?.alias
 const days=signed?account.days:Object.keys(read('wins',{})).map(Number).filter(n=>n>0&&n<=day).sort((a,b)=>a-b)
 const [wins,current,best]=stats(days)
 show('My streak','<div class="counts"><span><strong>'+wins+'</strong>Solved</span><span><strong>'+current+'</strong>Streak</span><span><strong>'+best+'</strong>Best streak</span></div>'+
 countdown()+'<p>Finish all three blanks by local midnight. Missing a day resets your streak.</p>'+
 (signed?'<strong>'+signed+'</strong><p>Daily wins sync across devices. Unfinished games and practice stay in this browser.</p>':
 !online?'<p>Saved in this browser on this device. Practice and tutorial games don’t count.</p>':
 '<p>Guest progress is saved in this browser. Clearing site data erases it.</p>'+signIn+'<small>Bring today’s puzzle with you and sync future wins. Earlier guest streaks stay here.</small>')+
 (online?'<button class="key big" id="scores">Daily leaderboard</button>':'')+(signed||problem?signOut:'')+'<div id="status" role="status"></div>')
 bindAuth()
 if($('scores'))$('scores').onclick=leaderboard
 if(problem)retryMessage()
 else if(saving&&!account?.score){
  $('status').textContent='Saving your win…'
  saving.then(()=>{saving=null;if(modal.open&&$('scores'))profile()})
 }
}
function retryMessage(){
 $('status').textContent=problem
 const retry=document.createElement('button')
 retry.className='plain';retry.textContent=account?'Retry':'Reload'
 retry.onclick=()=>account?leaderboard():location.reload()
 $('status').append(retry)
}
async function leaderboard(action){
 const choice=typeof action==='string'?action:null
 const target=day
 show('Leaderboard','<p id="loading" role="status">Checking '+today()+'…</p>')
 const loader=$('loading')
 await saving
 if(choice)await refreshAccount({action:choice})
 else{
  await refreshAccount()
  if(!problem)await syncScore()
 }
 if(!modal.open||!loader.isConnected||day!==target)return
 if(problem){
  show('Leaderboard','<p id="status" role="status"></p><button id="back" class="key">Back to game</button>')
  $('back').onclick=()=>modal.close()
  retryMessage()
  return
 }
 const {alias,listed,score,rows}=account
 const table=account.private?'<p>Private test · Sign in with an invited email.</p>':rows.length?'<table><thead><tr><th>Rank</th><th>Player</th><th>Moves</th><th>Hints</th></tr></thead><tbody>'+
 rows.map(r=>'<tr class="'+(r.mine?'mine':'')+'"><td>'+r.place+'</td><td>'+r.alias+(r.mine?' (you)':'')+'</td><td>'+r.moves+'</td><td>'+r.hints+'</td></tr>').join('')+
 '</tbody></table>':'<div class="empty">'+friends()+'No scores yet today.</div>'
 const actionRow=!alias?signIn+'<small>Sign in to save today’s win. Joining the board is optional.</small>':
 !score?'<p>Finish today’s story to enter as <strong>'+alias+'</strong>.</p><button class="key primary big" id="goDay">Play daily puzzle</button>':
 '<p>'+(!listed?'Private score':'On the board')+' · '+score.moves+' moves · '+score.hints+' hints</p>'+
 '<button class="key primary big" id="visibility">'+(listed?'Hide my score':'Join as '+alias)+'</button>'+
 '<small>Only your nickname, moves and hints are shared for this puzzle.</small>'
 show('Leaderboard','<strong>'+today()+'</strong><p>Fewest moves wins. Fewer hints break ties. Equal scores share a rank.</p>'+table+actionRow+'<button id="myStats" class="plain">My streak &amp; account</button>')
 drawFriends()
 bindAuth()
 $('myStats').onclick=profile
 if($('visibility'))$('visibility').onclick=()=>leaderboard(listed?'hide':'list')
 if($('goDay'))$('goDay').onclick=()=>start()
}
window.addEventListener('online',()=>{if(state&&account?.alias&&problem)syncScore()})
