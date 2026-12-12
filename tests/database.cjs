const {PGlite}=require('@electric-sql/pglite')
const {sql}=require('../supabase/generate.cjs')
const assert=require('node:assert/strict')
const {dailyNumber,boardForDay,solve}=require('../puzzles.js')
const day=dailyNumber(),b=boardForDay(day)
const player=n=>'00000000-0000-4000-8000-00000000000'+n
async function database(){
 const db=new PGlite()
 await db.exec(`create schema auth; create role anon; create role authenticated;
 create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz);
 create function auth.uid() returns uuid language sql as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 insert into auth.users values ('${player(1)}','one@example.test',now()),('${player(2)}','two@example.test',now()),('${player(3)}','three@example.test',now());`)
 await db.exec(sql)
 await db.exec("insert into wordrise_private.testers values ('one@example.test'),('two@example.test')")
 async function rpc(n,{p_day=day,p_action='read',p_turns,p_hints}={}){
  return db.transaction(async tx=>{
   await tx.exec("set local role "+(n?'authenticated':'anon'))
   await tx.query("select set_config('request.jwt.claim.sub',$1,true)",[n?player(n):''])
   return (await tx.query('select public.wordrise($1,$2,$3,$4) as data',[p_day,p_action,JSON.stringify(p_turns)??null,p_hints??null])).rows[0].data
  })
 }
 return {db,rpc}
}
async function test(){
 const {db,rpc}=await database()
 try{
  assert.ok((await rpc(0)).private)
  await assert.rejects(rpc(3),/invited/)
  await assert.rejects(rpc(1,{p_day:day+2}),/date/)
  await assert.rejects(rpc(1,{p_action:'list'}),/Finish/)
  const turns=b.targets.flatMap(t=>solve(b).find(p=>p[2].next===t).map((s,i)=>[i,s.index,s.gap]))
  const save={p_action:'save',p_turns:turns,p_hints:1}
  await assert.rejects(rpc(1,{...save,p_turns:turns.slice(1)}),/floor/)
  await assert.rejects(rpc(1,{...save,p_turns:turns.slice(0,6)}),/Incomplete/)
  await assert.rejects(rpc(1,{...save,p_hints:-1}),/Invalid/)
  const one=await rpc(1,save)
  assert.equal(one.score.log.length,9)
  assert.equal((await rpc(1,{...save,p_hints:0})).score.hints,1)
  assert.equal((await rpc(2)).rows.length,0)
  await rpc(1,{p_action:'list'})
  await rpc(2,save)
  const two=await rpc(2,{p_action:'list'})
  assert.deepEqual(two.rows.map(r=>r.place),[1,1])
  assert.equal(two.rows.filter(r=>r.mine).length,1)
  await db.exec('update wordrise_private.settings set open_play=true')
  const guest=await rpc(0)
  assert.equal(guest.rows.length,2)
  assert.ok(!JSON.stringify(guest).includes('@'))
  assert.equal(guest.score,undefined)
  await assert.rejects(rpc(0,save),/Sign in/)
  await rpc(1,{p_action:'hide'})
  assert.equal((await rpc(0)).rows.length,1)
  console.log('Postgres migration, private testers, route checks, duplicate saves, ties, public read and hide passed')
 }finally{await db.close()}
}
if(require.main===module)test().catch(e=>{console.error(e.message,e.where);process.exitCode=1})
module.exports={database,player}
