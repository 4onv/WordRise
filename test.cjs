const assert=require('node:assert/strict')
const {test}=require('node:test')
const {buildings,practiceBoards,solve,transfer,shortest,dailyNumber,boardForDay,dailyDeck,hasMove}=require('./puzzles.js')

const letters=s=>[...s].sort().join('')
for(const b of [...buildings,...practiceBoards]){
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
 assert.equal(hasMove(b,'PAIN',1),false)
 assert.equal(hasMove(b,'PINT',1),true)
})
test('Every scheduled day is distinct and solvable and practice cannot spoil the daily',()=>{
 const keys=new Set(),prompts=new Set(),practiceAnswers=new Set(practiceBoards.flatMap(b=>b.targets))
 const deck=dailyDeck()
 assert.ok(deck.length>=365)
 for(const [i,b] of deck.entries()){
   const key=[b.start,...b.floors].join('-')
   assert.ok(!keys.has(key),key)
   keys.add(key)
   assert.equal(b.story.split('~').length,4)
   assert.ok(!prompts.has(b.story),b.story)
   prompts.add(b.story)
   assert.equal(boardForDay(i+1),b)
   assert.ok(!b.targets.some(t=>practiceAnswers.has(t)))
   const paths=solve(b)
   assert.deepEqual(new Set(paths.map(p=>p[2].next)),new Set(b.targets),key)
   assert.ok(shortest(paths)>=5 && shortest(paths)<=9,key)
   assert.notEqual(boardForDay(i+2).start,b.start)
 }
 assert.equal(boardForDay(deck.length+1),boardForDay(1))
 assert.notDeepEqual(boardForDay(9).floors,boardForDay(1).floors)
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
test('Opening two months have distinct answer sets. Every family gets a turn.',()=>{
 const families=dailyDeck().map(b=>b.targets.slice().sort().join(' '))
 assert.equal(new Set(families.slice(0,62)).size,62)
 assert.equal(new Set(families).size,62)
 assert.equal(families.length,625)
 for(const b of dailyDeck()){
  assert.equal(b.targets.length,3)
  assert.ok(!/[\[\]\/]/.test(b.story),b.story)
  assert.ok(b.floors.every(w=>w.length>=4&&w.length<=5),b.floors.join(' '))
 }
})

const {floorMeanings,nextRoute}=require('./clues.js')
test('Every answer has a definition and every winning transfer has two floor meanings',()=>{
 for(const b of [...dailyDeck(),...practiceBoards]){
  assert.equal(b.definitions.length,3)
  for(const [i,d] of b.definitions.entries()){
   assert.ok(d.length>5)
   assert.ok(!d.toUpperCase().split(/\W+/).includes(b.targets[i]),d)
  }
  for(const p of solve(b))for(const [n,s] of p.entries()){
   assert.ok(floorMeanings[b.floors[n]],b.floors[n])
   assert.ok(floorMeanings[s.rest],s.rest)
  }
 }
})
test('Automatic returns keep the longest usable prefix for every solve order',()=>{
 const depths=new Set()
 for(const b of [...dailyDeck(),...practiceBoards]){
  const routes=solve(b)
  for(const p of routes)for(const solved of [[p[2].next],...b.targets.filter(t=>t!==p[2].next).map(t=>[p[2].next,t])]){
   const {depth,path}=nextRoute(routes,p,solved)
   depths.add(depth)
   assert.ok(!solved.includes(path[2].next))
   const options=routes.filter(r=>!solved.includes(r[2].next))
   assert.ok(options.every(r=>r.findIndex((s,i)=>s.next!==p[i].next)<=depth))
   assert.deepEqual(path.slice(0,depth).map(s=>s.next),p.slice(0,depth).map(s=>s.next))
   assert.ok(path[depth].ok)
  }
  assert.equal(nextRoute(routes,[],b.targets),null)
 }
 assert.deepEqual(depths,new Set([0,1,2]))
})
