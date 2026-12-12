// Results never include unrevealed story words. The share card uses stats only.
function timeLeft(now=new Date()){
 const next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)
 const s=Math.max(0,Math.ceil((next-now)/1000))
 return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(v=>String(v).padStart(2,'0')).join(':')
}
function updateClock(){
 document.querySelectorAll('[data-countdown]').forEach(t=>t.textContent=timeLeft())
}
setInterval(updateClock,1000)
function countdown(){
 return '<div class="countdown">Next daily in <b data-countdown>'+timeLeft()+'</b></div>'
}
function currentRun(){
 const days=account?.alias?[...account.days]:Object.keys(read('wins',{})).map(Number)
 if(!practice&&finished()&&!days.includes(day))days.push(day)
 return stats(days.filter(n=>n>0&&n<=day).sort((a,b)=>a-b))[1]
}
function rankName(best){
 if(state.moves===best)return state.hints?'Optimal route':'Perfect ascent'
 if(state.moves<=best+2)return 'Smooth ride'
 return 'Rooftop reached'
}
function celebrate(){
 if(still.matches)return
 const sky=document.createElement('div')
 sky.className='fireworks';sky.setAttribute('aria-hidden','true')
 document.body.append(sky)
 const lift=document.createElement('div')
 lift.className='victoryLift'
 lift.innerHTML='<i>'+icon('lift')+'</i>'+friends()
 lift.querySelectorAll('canvas').forEach(resident)
 const cab=$('cab').getBoundingClientRect(),roof=$('roof').getBoundingClientRect()
 lift.style.top=cab.y+'px'
 sky.append(lift)
 lift.animate([{transform:'translate(-50%,0)',opacity:0},{opacity:1,offset:.12},{transform:'translate(-50%,'+(roof.top-cab.y)+'px)',offset:.7,opacity:1},{transform:'translate(-50%,'+(roof.top-cab.y-12)+'px)',opacity:0}],{duration:1480,fill:'both',easing:'ease-in-out'})
 for(let b=0;b<3;b++)for(let i=0;i<24;i++){
  const p=document.createElement('span'),a=Math.PI*i/12,r=42+Math.random()*70
  p.style.cssText='left:'+([23,77,50][b])+'%;top:'+(roof.y+[35,42,0][b])+'px;background:'+['#fff59d','#ff9854','#49ecc5','#fff','#fe80a6'][i%5]
  sky.append(p)
  p.animate([{transform:'scale(.4)',opacity:0},{opacity:1,offset:.08},{transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r+35)+'px)',opacity:0}],{duration:790,delay:490+140*b,fill:'both',easing:'ease-out'})
 }
 setTimeout(()=>sky.remove(),1610)
}
function scoreData(best){
 return {name:label(),title:rankName(best),moves:state.moves,hints:state.hints,best,streak:practice?null:currentRun()}
}
function scoreText(s){
 return ['WordRise · '+s.name,'🛗 '+s.title,'🟩 🟩 🟩  '+s.moves+' moves · '+s.best+' optimal · '+s.hints+' hints',
  s.streak===null?'Practice':'🔥 '+s.streak+' day streak','https://4onv.github.io/WordRise/'].join('\n')
}
async function scoreImage(s){
 await document.fonts.ready
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 c.width=1080;c.height=1080
 ctx.imageSmoothingEnabled=false
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 const title=(str,x,y,size,color,face='Jersey')=>{
  ctx.font=(face==='Nunito'?'900 ':'')+size+'px '+face
  ctx.textAlign='center';ctx.fillStyle=color;ctx.fillText(str,x,y)
 }
 const ink='#302949',cream='#fff9e7'
 const g=ctx.createLinearGradient(0,0,0,1080)
 g.addColorStop(0,'#75c9ff');g.addColorStop(1,'#ffebc9')
 rect(0,0,1080,1080,g)
 for(const [x,y] of [[-50,110],[825,46],[50,280],[756,314]]){
  rect(x,y,280,30,cream);rect(x+50,y-33,160,35,cream);rect(x+83,y-57,80,28,cream)
 }
 for(let i=0;i<14;i++){
  const y=670+(i*89)%195
  rect(i*80,y,78,1080-y,['#8d93c9','#6583b2','#a7add7'][i%3])
  for(let j=0;j<5;j++)rect(i*80+18,y+25+j*60,22,29,'#ffe3a0')
 }
 const logoImage=new Image()
 const svg=$('logo').cloneNode(true)
 svg.setAttribute('shape-rendering','crispEdges')
 svg.setAttribute('xmlns','http://www.w3.org/2000/svg')
 svg.setAttribute('width','820');svg.setAttribute('height','175')
 logoImage.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))
 await logoImage.decode()
 ctx.drawImage(logoImage,130,40,820,175)
 title(s.name.toUpperCase(),540,274,44,ink,'Nunito')
 for(let i=0;i<3;i++){
  const sprite=document.createElement('canvas')
  sprite.width=15;sprite.height=14;resident(sprite,i)
  ctx.drawImage(sprite,250+i*200,302,180,168)
 }
 rect(76,456,928,516,ink);rect(88,468,904,478,cream);rect(88,946,904,12,'#efbb91')
 title(s.title,540,588,118,ink)
 title('ALL THREE WORDS FOUND',540,651,36,'#166b63','Nunito')
 ;[[s.moves,'MOVES'],[s.hints,'HINTS'],[s.streak??s.best,s.streak===null?'OPTIMAL':'STREAK']].forEach(([v,t],i)=>{
  const x=260+280*i
  rect(x-124,695,248,203,ink);rect(x-116,703,232,179,i===2?'#ffcf66':'#81e5d5')
  title(String(v),x,811,115,ink);title(t,x,862,32,ink,'Nunito')
 })
 rect(0,989,1080,91,ink)
 title('4onv.github.io/WordRise',540,1050,43,cream,'Nunito')
 return new Promise((resolve,reject)=>c.toBlob(blob=>blob?resolve(blob):reject(Error('Image unavailable')),'image/png'))
}
function shareCard(s){
 show('Share your ride','<div id="cardPreview">Drawing your card…</div><p>No puzzle answers included.</p><button id="send" class="key primary gone">Share image</button><a class="key primary big gone" id="download">Save image</a><button class="plain" id="backResult">Back to results</button>')
 const preview=$('cardPreview')
 $('backResult').onclick=results
 scoreImage(s).then(blob=>{
  if(!preview.isConnected||!modal.open)return
  const url=URL.createObjectURL(blob),link=$('download'),send=$('send')
  const file=new File([blob],'wordrise-'+s.name.replace(/[^a-z0-9]+/ig,'-')+'.png',{type:'image/png'})
  preview.innerHTML='<img alt="WordRise score card">'
  preview.firstChild.src=url
  link.href=url;link.download=file.name;link.classList.remove('gone')
  if(navigator.canShare?.({files:[file]})){
   send.classList.remove('gone')
   send.onclick=async()=>{try{await navigator.share({files:[file],title:'WordRise'})}catch(e){if(e.name!=='AbortError')send.textContent='Use Save image below'}}
  }
  modal.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
 }).catch(()=>{preview.textContent=scoreText(s)})
}
