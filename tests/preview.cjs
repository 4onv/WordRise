// Read-only smoke test for the hosted project. Never request an email or post a score.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.env.WORDRISE_URL||'http://127.0.0.1:4178/'
async function smoke(){
 const browser=await chromium.launch()
 try{
  const p=await browser.newPage({viewport:{width:320,height:620},hasTouch:true,isMobile:true})
  const hits=[],errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(new URL(r.url()).hostname.endsWith('.supabase.co'))hits.push(new URL(r.url()).pathname)})
  p.setDefaultTimeout(16000)
  await p.goto(root)
  await p.tap('#skip')
  await p.tap('#account')
  assert.equal(await p.locator('#login').count(),0)
  assert.equal(await p.locator('#ranks').isVisible(),false)
  assert.deepEqual(hits,[])
  console.log('Guest view is local only')
  const read=p.waitForResponse(r=>r.url().includes('/rest/v1/rpc/wordrise')&&r.request().method()==='POST')
  await p.goto(root+'?preview=1')
  assert.deepEqual(await (await read).json(),{rows:[],private:true})
  await p.tap('#ranks')
  await p.getByText(/Private test/).waitFor()
  await p.tap('#login')
  await p.getByText('Email me a link').waitFor()
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth))
  await p.tap('#back')
  await p.goto(root+'#error=access_denied&error_code=otp_expired')
  await p.getByText(/Link expired/).waitFor()
  assert.equal(p.url(),root+'?preview=1')
  assert.ok(hits.every(x=>x==='/rest/v1/rpc/wordrise'))
  assert.deepEqual(errors,[])
  console.log('Live private response, login form and expired link recovery passed. No email sent.')
 }finally{await browser.close()}
}
smoke().catch(err=>{console.error(err);process.exitCode=1})
