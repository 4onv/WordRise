// Offline Supabase transport for tests only. Actual supabase-js client and SQL migration.
const {player}=require('./database.cjs')
const host='https://wordrise-test.supabase.co'
async function intercept(page,rpc){
 let pending
 await page.route('**/config.js*',r=>r.fulfill({contentType:'text/javascript',body:"const wordRiseConfig={url:'"+host+"',publishableKey:'sb_publishable_test'}"}))
 await page.route(host+'/**',async r=>{
  const req=r.request(),p=new URL(req.url()).pathname
  const headers={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'POST, GET, OPTIONS'}
  if(req.method()==='OPTIONS')return r.fulfill({status:204,headers})
  const data=req.postDataJSON()??{}
  const response=(json,status=200)=>r.fulfill({status,headers,json})
  if(p==='/auth/v1/logout')return response({})
  if(p==='/auth/v1/otp'){
   if(!data.code_challenge||data.code_challenge_method.toLowerCase()!=='s256')return response({message:'Missing PKCE challenge'},400)
   pending=data
   return response({})
  }
  if(p==='/auth/v1/token'){
   const email=pending?.email,n=email==='one@example.test'?1:2
   const challenge=require('node:crypto').createHash('sha256').update(data.code_verifier||'').digest('base64url')
   if(data.auth_code!=='correct'||!email||challenge!==pending.code_challenge)return response({message:'invalid code'},403)
   pending=null
   return response({access_token:'local-'+n,token_type:'bearer',refresh_token:'local-refresh',expires_in:3600,user:{id:player(n),email,aud:'authenticated'}})
  }
  if(p==='/rest/v1/rpc/wordrise'){
   const n=Number(req.headers().authorization?.match(/local-(\d)$/)?.[1]||0)
   try{return await response(await rpc(n,data))}
   catch(e){return response({message:e.message},400)}
  }
  return response({message:'Unexpected test request '+p},404)
 })
}
module.exports=intercept
