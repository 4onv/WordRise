// Test the full daily victory and spoiler-free share flow in a clean browser.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {boardForDay,solve}=require('../puzzles.js')
const url=process.env.WORDRISE_URL||'http://127.0.0.1:4178/'
async function main(){
 const browser=await chromium.launch()
 try{
  for(const [day,width,height] of [[2,320,640],[15,390,844],[62,1366,768]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:width<600,permissions:['clipboard-read','clipboard-write']})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.on('response',r=>{if(r.status()>=400)errors.push(r.status())})
   await p.clock.install({time:new Date(2026,11,10+day,18)})
   await p.goto(url)
   const tap=sel=>p.locator(sel).tap()
   await tap('#skip')
   const game=boardForDay(day),paths=solve(game)
   assert.equal(await p.locator('#rack').innerText().then(t=>t.replace(/\s/g,'')),game.start)
   for(const [i,target] of game.targets.entries()){
    if(i&&await p.locator('#reset').isEnabled())await tap('#reset')
    for(const step of paths.find(r=>r[2].next===target)){
     await tap('[data-idx="'+step.index+'"]')
     await tap('[data-gap="'+step.gap+'"]')
    }
   }
   await p.waitForSelector('.victoryLift',{state:'attached'})
   await p.waitForSelector('#card')
   assert.equal(await p.locator('.run').textContent(),'1 day streak')
   assert.equal(await p.locator('.resultScene canvas').count(),3)
   await tap('#copy')
   await p.waitForFunction(()=>document.querySelector('#copied').textContent.length>0)
   const text=await p.evaluate(()=>navigator.clipboard.readText())
   assert.ok(!game.targets.some(t=>text.toUpperCase().includes(t)))
   assert.match(text,/9 moves/)
   await tap('#card')
   const saved=p.waitForEvent('download')
   await tap('#download')
   const dl=await saved
   assert.equal(await dl.failure(),null)
   assert.equal(await p.locator('#cardPreview img').evaluate(t=>t.naturalWidth),1080)
   await tap('#backResult')
   await tap('summary')
   assert.equal(await p.locator('.answerline').count(),3)
   assert.ok(await p.evaluate(()=>modal.scrollWidth<=modal.clientWidth))
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/final'+width+'.png'})
   await p.clock.fastForward(6*3600000)
   assert.equal(await p.locator('#date').textContent(),'Daily #'+String(day+1).padStart(3,'0'))
   assert.equal(await p.locator('dialog[open]').count(),0)
   await tap('#stats')
   assert.equal(await p.locator('.counts strong').nth(1).textContent(),'1')
   assert.match(await p.locator('[data-countdown]').textContent(),/^23:/)
   assert.deepEqual(errors,[])
   console.log('Day',day,'at width',width,'celebration, copy, download and midnight passed')
   await p.close()
  }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
