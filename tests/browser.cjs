// Run against a disposable local browser profile, with the server already running.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {practiceBoards,boardForDay,solve}=require('../puzzles.js')
const origin=process.env.WORDRISE_URL||'http://127.0.0.1:4178/'
async function test(){
 const browser=await chromium.launch()
 try{
  const page=await browser.newPage({viewport:{width:375,height:667},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  await page.clock.install({time:new Date(2026,11,11,14,0)})
  const tap=sel=>page.locator(sel).tap()
  const text=sel=>page.locator(sel).textContent()
  const storage=k=>page.evaluate(k=>JSON.parse(localStorage.getItem('wordrise-v1:'+k)),k)
  async function fit(){
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth))
  }
  async function finish(board){
   const paths=solve(board)
   for(const [n,answer] of board.targets.entries()){
    if(n)await tap('[data-n="0"] .plaque')
    const path=paths.find(p=>p.at(-1).next===answer)
    for(const step of path){
     await tap('[data-idx="'+step.index+'"]')
     await tap('[data-gap="'+step.gap+'"]')
     assert.equal(await text('#rack'),step.next)
    }
    assert.equal(await page.locator('.blank.done').count(),n+1)
   }
   await page.waitForSelector('#copy')
   await fit()
   console.log('Three answers and results verified',board.start)
  }
  assert.equal((await page.goto(origin)).status(),200)
  await tap('#skip')
  await tap('#sound')
  await page.evaluate(()=>localStorage.setItem('wordrise-v1:d1','{}'))
  await page.reload()
  assert.equal(await text('#rack'),'PIN')
  await tap('[data-idx="2"]')
  await tap('[data-gap="1"]')
  assert.match(await text('#message'),/No move/)
  await tap('#hint');await tap('#hint')
  assert.equal((await storage('d1')).hints,1)
  await tap('#undo')
  await page.keyboard.press('t')
  await page.keyboard.press('4')
  await page.reload()
  assert.equal(await text('#rack'),'PINT')
  await tap('#reset')
  console.log('Save recovery, dead ends, hints, keyboard and reload verified')
  await finish(boardForDay(1))
  await tap('#replay')
  assert.equal(await text('#rack'),'PIN')
  await tap('#puzzles')
  assert.equal(await page.locator('[data-board]').count(),1+practiceBoards.length)
  await tap('[data-board="day"]')
  await tap('#close')
  assert.equal(await page.locator('.blank.done').count(),3)
  for(const board of practiceBoards){
   await tap('#puzzles')
   await tap('[data-board="'+board.id+'"]')
   await finish(board)
   await tap('#close')
  }
  assert.deepEqual(Object.keys(await storage('wins')),['1'])
  await tap('#puzzles');await tap('[data-board="day"]');await tap('#close')
  await page.clock.fastForward(86400000)
  assert.equal(await text('#date'),'Daily #002')
  assert.equal(await text('#rack'),'PAN')
  assert.equal(await page.locator('.blank.done').count(),0)
  await page.clock.fastForward(7*86400000)
  assert.equal(await text('#date'),'Daily #009')
  assert.equal(await text('#rack'),'END')
  await page.setViewportSize({width:320,height:640})
  await finish(boardForDay(9))
  await tap('#close')
  assert.deepEqual(Object.keys(await storage('wins')),['1','9'])
  await page.clock.fastForward(6*86400000)
  assert.equal(await text('#date'),'Daily #015')
  assert.notEqual(await text('#story'),boardForDay(1).story.replaceAll('~',''))
  await finish(boardForDay(15))
  assert.deepEqual(errors,[])
  console.log('Isolated practice, midnight rollover, days nine and fifteen, and streak records verified')
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
