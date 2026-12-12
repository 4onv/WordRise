const assert=require('node:assert/strict')
const {test}=require('node:test')
const {buildings,solve,transfer,shortest,dailyNumber}=require('./puzzles.js')

const letters=s=>[...s].sort().join('')
for(const b of buildings){
 test('Three reachable story answers from '+b.start,()=>{
  assert.equal(b.story.split('~').length,4)
  assert.equal(b.targets.length,3)
  const routes=solve(b)
  assert.deepEqual(new Set(routes.map(r=>r.at(-1).next)),new Set(b.targets))
  assert.ok(shortest(routes)>=5 && shortest(routes)<=9)
  for(const path of routes){
   let current=b.start
   path.forEach(({letter,rest,next,index,gap},f)=>{
    const from=b.floors[f]
    assert.equal(from[index],letter)
    assert.equal(rest,from.slice(0,index)+from.slice(index+1))
    assert.equal(next,current.slice(0,gap)+letter+current.slice(gap))
    assert.equal(letters(from+current),letters(rest+next))
    assert.equal(next.length,current.length+1)
    assert.ok(b.dictionary.has(rest)&&b.dictionary.has(next))
    current=next
   })
  }
 })
}
test('A legal detour and an invalid transfer are distinct',()=>{
 const b=buildings[0]
 assert.equal(transfer(b,'PIN',0,0,0).next,'SPIN')
 assert.ok(transfer(b,'PIN',0,0,0).ok)
 assert.ok(!solve(b).some(p=>p[0].next==='SPIN'))
 assert.equal(transfer(b,'PIN',0,1,0).ok,false)
 assert.equal(transfer(b,'PIN',0,3,5),null)
})
test('Two final gaps give different endings, saving a trip',()=>{
 const b=buildings[0]
 assert.equal(transfer(b,'PRINT',2,0,0).next,'SPRINT')
 assert.equal(transfer(b,'PRINT',2,0,5).next,'PRINTS')
 assert.equal(shortest(solve(b)),6)
})
test('New daily at local midnight, including year boundary',()=>{
 assert.equal(dailyNumber(new Date(2026,11,11,23,59)),1)
 assert.equal(dailyNumber(new Date(2026,11,12)),2)
 assert.equal(dailyNumber(new Date(2027,0,1)),22)
})
