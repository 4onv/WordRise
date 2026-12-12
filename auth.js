// GitHub Pages serves the game. Supabase Auth exchanges a one-time email code on this page.
const online=Boolean(wordRiseConfig.url&&wordRiseConfig.publishableKey&&
 (!wordRiseConfig.previewOnly||new URLSearchParams(location.search).get("preview")==="1"))
let client
async function connect(){
 if(!client){
  if(!window.supabase){
   const sdk=document.createElement('script')
   sdk.src='assets/supabase.js'
   await new Promise((resolve,reject)=>{
    sdk.onload=resolve;sdk.onerror=()=>reject(Error('Unable to load sign-in. Reload to retry.'))
    document.head.append(sdk)
   })
  }
  client=window.supabase.createClient(wordRiseConfig.url,wordRiseConfig.publishableKey,{
   auth:{storageKey:'wordrise-auth-v1',detectSessionInUrl:false}
  })
 }
 return client
}
function hydrate(number,score){
 const board=boardForDay(number),trip=[],solved=[],routes={}
 for(const [n,index,gap] of score.log){
  trip.length=n
  const step=transfer(board,trip.at(-1)?.next??board.start,n,index,gap)
  if(!step?.ok)throw Error('Reload for the latest puzzle.')
  trip.push(step)
  if(n===2&&board.targets.includes(step.next)&&!solved.includes(step.next)){
   routes[step.next]=[board.start,...trip.map(m=>m.next)]
   solved.push(step.next)
  }
 }
 return {...score,trip,solved,routes,seen:[],moves:score.log.length}
}
async function requestDay(number,payload){
 const sb=await connect()
 const {data,error}=await sb.rpc('wordrise',{p_day:number,p_action:payload?.action??'read',p_turns:payload?.log,p_hints:payload?.hints})
  .abortSignal(AbortSignal.timeout(7000))
 if(error){
  if(error.message.includes('invited email'))throw Error('Private test. Sign out and use an invited email.')
  if(error.message.includes('date'))throw Error('Check your device date, then retry.')
  if(error.message.includes('Invalid')||error.message.includes('Incomplete'))throw Error('This score could not be verified. It stays on your device.')
  throw Error('Can’t reach the leaderboard. Check your connection and retry.')
 }
 if(data.score)data.score=hydrate(number,data.score)
 if(![data.alias,...data.rows.map(r=>r.alias)].every(x=>x===undefined||/^[A-Za-z]+-[a-f0-9]{6}$/.test(x)))throw Error('Invalid scoreboard response.')
 return data
}
function login(email=''){
 const verify=Boolean(email)
 show(verify?'Check your inbox':'Sign in',
  '<p>'+(verify?'Enter the one-time code we sent to <strong id="emailLabel"></strong>.':'Save daily wins across devices. Your email stays off the leaderboard.')+'</p>'+
  '<form id="authForm"><label for="entry">'+(verify?'Email code':'Email address')+'</label><input required id="entry" '+
  (verify?'inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10"':'type="email" autocomplete="email" placeholder="you@example.com"')+
  '><button class="key primary big" id="submitAuth">'+(verify?'Verify code':'Email me a code')+'</button></form>'+
  '<div role="status" id="status"></div><button class="plain" id="back">'+(verify?'Use another email':'Back to game')+'</button>')
 if(verify)$('emailLabel').textContent=email
 $('back').onclick=()=>verify?login():modal.close()
 $('entry').focus()
 $('authForm').onsubmit=async e=>{
  e.preventDefault()
  const input=$('entry').value.trim(),submit=$('submitAuth'),msg=$('status')
  submit.disabled=true;msg.textContent=verify?'Checking…':'Sending…'
  try{
   const sb=await connect()
   const {error}=verify?await sb.auth.verifyOtp({email,token:input,type:'email'}):await sb.auth.signInWithOtp({email:input})
   if(error)throw Error(error.status===429?'Too many requests. Wait and try again.':verify?'That code is invalid or expired. Check your inbox and try again.':'Could not send a code. For private testing, use an invited address.')
   if(verify){
    sessionStorage.setItem('wordrise-entered','1')
    location.reload()
   }else if(submit.isConnected&&modal.open)login(input)
  }catch(err){
   msg.textContent=err.name==='Error'?err.message:'Check your connection and try again.'
   submit.disabled=false
  }
 }
}
async function logout(){
 const sb=await connect()
 const {error}=await sb.auth.signOut({scope:'local'})
 if(error){$('status').textContent='Unable to sign out. Reconnect and try again.';return}
 location.reload()
}
function bindAuth(){
 if($('login'))$('login').onclick=()=>login()
 if($('logout'))$('logout').onclick=logout
}
