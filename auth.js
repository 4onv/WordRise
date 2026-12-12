// Email opens the configured Site URL. Only a browser with the matching PKCE verifier can redeem the link.
const query=new URLSearchParams(location.search)
const authCode=query.get('code')
const authFailed=query.has('error')||new URLSearchParams(location.hash.slice(1)).has('error')
const callback=Boolean(authCode||authFailed)
const online=Boolean(wordRiseConfig.url&&wordRiseConfig.publishableKey&&
 (!wordRiseConfig.previewOnly||query.get('preview')==='1'||callback))
if(callback)history.replaceState(null,'',location.pathname+(wordRiseConfig.previewOnly?'?preview=1':''))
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
   auth:{flowType:'pkce',storageKey:'wordrise-auth-v1',detectSessionInUrl:false}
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
async function finishLogin(){
 if(!authCode||authFailed)return false
 try{
  const sb=await connect()
  const {data,error}=await sb.auth.exchangeCodeForSession(authCode)
  return Boolean(!error&&data.session)
 }catch{return false}
}
function login(message=''){
 show('Sign in','<p>Open a one-time link in this browser to sync daily wins. Your email stays off the board.</p>'+
  (wordRiseConfig.previewOnly?'<small>Private test · Only the project owner can sign in.</small>':'')+
  '<form id="authForm"><label for="entry">Email address</label><input required id="entry" type="email" autocomplete="email" placeholder="you@example.com">'+
  '<button class="key primary big" id="submitAuth">Email me a link</button></form>'+
  '<div role="status" id="status"></div><button class="plain" id="back">Back to game</button>')
 $('status').textContent=message
 $('back').onclick=()=>modal.close()
 $('entry').focus()
 $('authForm').onsubmit=async e=>{
  e.preventDefault()
  const input=$('entry').value.trim(),submit=$('submitAuth'),msg=$('status')
  submit.disabled=true;msg.textContent='Sending…'
  try{
   const sb=await connect()
   const {error}=await sb.auth.signInWithOtp({email:input})
   if(error)throw Error(error.status===429?'Email limit reached. Wait and try again.':'Could not send the link. Check the invited address and try again.')
   if(!submit.isConnected||!modal.open)return
   show('Check your inbox','<p>Open the newest sign-in link sent to <strong id="emailLabel"></strong> on this device in this browser.</p>'+
    '<p>Look in spam if you don’t see it. The link works once.</p><button class="key primary big" id="back">Back to game</button>'+
    '<button class="plain" id="another">Use another email</button>')
   $('emailLabel').textContent=input
   $('back').onclick=()=>modal.close()
   $('another').onclick=()=>login()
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
