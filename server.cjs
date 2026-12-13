// Local preview only. For static hosting, deploy index.html, the browser scripts, CSS and assets.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={'.png':'image/png','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.txt':'text/plain'}
http.createServer((req,res)=>{
 const file=req.url.split('?')[0].replace(/^\//,'')||'index.html'
 if(!/^(index\.html|style\.css|(?:art|details|clues|play|puzzles|account|finish|auth|config|tutorial)\.js|assets\/[\w.-]+\.(?:woff2|svg|png|txt|js))$/.test(file))return res.writeHead(404).end()
 fs.readFile(path.join(__dirname,file),(e,data)=>{
  if(e)return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-cache'}).end(data)
 })
}).listen(Number(process.env.PORT||4178),'127.0.0.1',()=>console.log('WordRise ready'))
