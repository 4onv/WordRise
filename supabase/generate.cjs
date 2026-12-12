// Generate legal transitions from the same dictionary and immutable daily order as the client.
const fs=require('node:fs'),path=require('node:path')
const {dailyDeck,transfer}=require('../puzzles.js')
function transitions(b){
 const map={},visited=new Set()
 function visit(w,n){
  if(n===3||visited.has(w))return
  visited.add(w)
  for(let i=0;i<b.floors[n].length;i++)for(let j=0;j<=w.length;j++){
   const step=transfer(b,w,n,i,j)
   if(step?.ok){map[w+i+j]=step.next;visit(step.next,n+1)}
  }
 }
 visit(b.start,0)
 return map
}
const quote=x=>"'"+JSON.stringify(x).replaceAll("'","''")+"'"
const rows=dailyDeck().map((b,i)=>"("+(i+1)+",'"+b.start+"',"+quote(b.targets)+","+quote(transitions(b))+")")
const sql=fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8')+
 '\ninsert into wordrise_private.puzzles(id,start_word,targets,moves) values\n'+rows.join(',\n')+
 '\non conflict(id) do update set start_word=excluded.start_word,targets=excluded.targets,moves=excluded.moves;\ncommit;\n'
if(require.main===module)fs.writeFileSync(path.join(__dirname,'setup.sql'),sql)
module.exports={sql,transitions}
