// Original pixel sprites, lettering and city. Integer coordinates keep the art crisp.
const $=id=>document.getElementById(id)
const glyphs={
 cup:'M6 3H18V8C18 17 6 17 6 8ZM6 5H2Q2 12 7 11M18 5H22Q22 12 17 11M12 15V20M8 21H16',
 calendar:'M5 5H19V20H5ZM5 10H19M9 3V7M15 3V7M9 14H10M14 14H15',
 down:'M6 9L12 15L18 9',volume:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',
 mute:'M3 9H7L12 5V19L7 15H3ZM16 10L21 15M21 10L16 15',
 stats:'M3 20V12H9V20ZM9 20V4H15V20ZM15 20V9H21V20Z',
 help:'M21.4 12A9.4 9.4 0 1 1 2.6 12A9.4 9.4 0 1 1 21.4 12M9 9A3.1 2.8 0 1 1 13 11.7L12 12.4V13.5M12 17V17.2',
 lift:'M4 11L12 4L20 11M4 20L12 13L20 20',
 undo:'M9 5L3 11L9 17M4 11H14Q20 11 20 17V19',
 hint:'M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17ZM10 21H14',
 reset:'M3 10L12 3L21 10M5 9V20H10V14H14V20H19V9',
 close:'M5 5L19 19M19 5L5 19', check:'M3 12L9 18L21 5',back:'M10 4L3 11L10 18M4 11H21',
 arrow:'M5 12H19M13 6L19 12L13 18', lock:'M6 10H18V20H6ZM8 10V7A4 4 0 1 1 16 7V10'
}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
function logo(){
 const font={
 W:['1100011','1100011','1100011','1101011','1101011','1111111','1111111','1110111','0100010'],
 o:['01110','11011','11011','11011','11011','01110'],
 r:['11011','11111','11100','11000','11000','11000'],
 d:['000011','000011','000011','011111','110011','110011','110011','110011','011111'],
 R:['111110','110011','110011','110011','111110','111100','110110','110011','110011'],
 i:['11','11','00','11','11','11','11','11','11'],
 s:['01111','11000','11110','01111','00011','11110'],
 e:['01110','11011','11111','11000','11000','01111']}
 let x=0,ink='',face=''
 for(const [j,c] of [...'WordRise'].entries()){
  const g=font[c]
  g.forEach((row,y)=>[...row].forEach((v,i)=>{
   if(v==='0')return
   const px=x+i*4,py=(9-g.length+y)*4
   ink+='M'+(px-3)+' '+(py-3)+'h10v14h-10Z'
   face+='<path fill="'+(j<4?(py>=28?'#ffebcb':'#fffdf2'):(py>=28?'#ffa42e':py<6?'#ffeb8e':'#ffd153'))+'" d="M'+px+' '+py+'h4v4h-4Z"/>'
  }))
  x+=g[0].length*4+4
 }
 const star=(a,b)=>'<path fill="#fff2a4" stroke="#302d50" stroke-width="1.6" d="M'+a+' '+b+'h3v4h4v3h-4v4h-3v-4h-4v-3h4Z"/>'
 $('logo').setAttribute('viewBox','-22 -5 '+(x+40)+' 51')
 $('logo').innerHTML='<path fill="#302949" fill-rule="nonzero" d="'+ink+'"/>'+face+star(-16,18)+star(x+3,4)
}
logo()

function painter(c){
 const ctx=c.getContext('2d')
 return (x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
}
function dice(seed){return n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}}
function skyline(){
 const c=$('city'),unit=Math.max(2,Math.round(innerWidth/510))
 let w=c.width=Math.ceil(innerWidth/unit),h=c.height=Math.ceil(innerHeight/unit)
 const p=painter(c),rng=dice(116)
 const darkSky=document.body.classList.contains('midnight')
 const clouds=$('clouds')
 clouds.width=w;clouds.height=h
 const drawCloud=painter(clouds)
 if(darkSky){
  const stars=dice(9931)
  for(let n=0;n<w*.53;n++){
   const x=stars(w),y=stars(Math.ceil(h*.59)),t=stars(9)
   if(t===0){p(x-1,y,3,1,'#b9bbff');p(x,y-1,1,3,'#b9bbff')}
   p(x,y,1,1,t<4?'#fff7be':'#8b92d7')
  }
  // Draw the moon in offset pixel rows, in the margin even on phones.
  const mobile=innerWidth<=680,r=mobile?7:13
  const mx=mobile?12:w*.78,my=mobile?(innerHeight<=740?38:48):h*.20
  for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
   const d=x*x+y*y
   if(d>r*r||(x-r*.49)**2+(y+r*.32)**2<(r*.91)**2)continue
   p(mx+x,my+y,1,1,d>(r-1.5)**2?'#ffd08a':'#fff6c2')
  }
 }
 const cloud=(x,y,s)=>{
  const pieces=[[0,0,47,2],[5,-3,35,4],[8,-6,8,5],[14,-9,15,9],[17,-12,9,6],[27,-5,8,5],[38,-2,5,3],[-5,1,7,1],[49,1,4,1]]
  for(let [a,b,d,e] of pieces)drawCloud(x+a*s,y+b*s,d*s,e*s,darkSky?'#716ba9':'#fffcf1')
  for(let [a,b,d,e] of [[0,1,47,1],[4,2,37,1],[6,-1,4,1],[22,0,15,1],[26,-1,6,1],[29,-3,2,2]])drawCloud(x+a*s,y+b*s,d*s,e*s,darkSky?'#534f86':'#d9f1fb')
 }
 cloud(-8,h*.27,1.85);cloud(w*.22,h*.16,.94);cloud(w*.75,h*.25,1.65);cloud(w-39,h*.14,.84)
 cloud(w*.09,h*.52,1.2);cloud(w-47,h*.49,1.85);cloud(-22,h*.68,2.6);cloud(w*.65,h*.64,1.1)
 // Stepped silhouettes and little lit windows, with atmospheric perspective.
 const layers=darkSky?[
 ['#505290','#625eaa','#9e83c8','#555290','#ffcbac'],
 ['#333564','#494584','#8f70ae','#393966','#ffc878'],
 ['#23244e','#323368','#685589','#292853','#ffdf88']]:[
 ['#aab8e2','#bac9ed','#c7d9f6','#a3b4e2','#cfcef1'],
 ['#858ec9','#9cabe0','#bdd0eb','#8191cd','#ffe2bc'],
 ['#64679e','#7b82bc','#a4abe0','#60639b','#ffe2ac']]
 layers.forEach(([edge,wall,rim,dark,light],z)=>{
  let x=-5
  while(x<w){
   let bw=11+z*6+rng(14),bh=Math.floor(h*(.16+.12*(1-z)+rng(16)/100)),y=h-bh
   if(z===2)y-=Math.floor(h*.1)
   if(z===2 && Math.abs(x+bw/2-w/2)<80)y+=h*.09
   if(rng(3)==0){p(x+4,y-10,1,10,edge);p(x+3,y-4,3,5,edge);p(x+4,y-11,1,1,light)}
   if(rng(2))p(x+3,y-3,bw*.53,4,edge)
   p(x,y,bw,bh+80,edge);p(x+1,y+1,bw*.7,bh+80,wall);p(x,y,bw,1,rim)
   let style=rng(3)
   for(let k=x+3;k<x+bw-3;k+=4)for(let j=y+4;j<h;j+=style===2?6:5){
    if(style===1&&k===x+7)continue
    p(k,j,2,style===0?2:3,rng(6)===1?light:rng(2)?dark:darkSky&&k%3===1?light:rim)
   }
   x+=bw-1
  }
 })
 // Foreground silhouettes of neighboring roofs and trees.
 function tree(x,y,size){
   for(let i=0;i<22;i++){
    let dx=rng(size*2)-size,dy=rng(7)+Math.floor(dx*dx/(size*1.6))
    let a=x+dx,b=y+dy
    p(a,b+3,11,h-b,darkSky?'#242546':'#354764');p(a+1,b+1,8,4,darkSky?'#242546':'#354764')
    p(a+1,b+3,9,6,darkSky?'#1c405a':'#387678');p(a+2,b+2,6,3,darkSky?'#285975':'#52a17f');p(a+3,b+2,3,1,darkSky?'#5480a4':'#81c285')
    p(a+5,b+5,2,1,darkSky?'#36718a':'#56aa82')
   }
 }
 for(const side of [0,1]){
  const rw=Math.floor(w*.14),x=side?w-rw:0,y=h-Math.round(h*(side?.14:.10))
  p(x,y,rw,h,darkSky?'#23234e':'#414573');p(x,y+2,rw,2,'#7977af')
  for(let i=x+5;i<x+rw-6;i+=9){p(i,y+7,6,13,'#28294d');p(i+1,y+8,4,7,'#ffbf86');p(i+1,y+10,4,1,'#a46871')}
  for(let j=0;j<4;j++)tree(side?w-3-j*14:j*14-7,y-15+j*7,14)
 }
}
skyline()
window.addEventListener('resize',skyline)

function roof(){
 const p=painter($('roof')),ink='#302949'
 function planter(x,y){
  p(x+1,y+6,12,7,ink);p(x+2,y+7,10,5,'#ba5261');p(x+2,y+8,7,3,'#f17d5e')
  for(const [a,b] of [[0,4],[3,2],[6,0],[9,4],[5,5]]){
   p(x+a,y+b,5,4,ink);p(x+a+1,y+b-1,3,6,ink)
   p(x+a+1,y+b,3,4,'#439775');p(x+a+1,y+b,2,2,'#91ce68')
  }
 }
 planter(11,7);planter(22,9)
 for(let [x,y] of [[171,9],[184,13]]){
  p(x,y,9,15,ink);p(x+1,y,7,15,'#bc6265');p(x-1,y-1,11,4,ink);p(x,y,9,1,'#ffa06a');p(x+1,y+3,2,8,'#ef966e')
 }
 p(164,5,1,15,ink);p(160,7,9,1,ink);p(161,4,7,1,ink);p(164,2,1,1,'#e77060')
}
roof()
const creatures=[
 ['...###...###...','..#www#.#www#..','..#wpw#.#wpw#..','..#wpw#.#wpw#..','..#wpww#wwpw#..','..#wwwwwwwww#..','.#wwwwwwwwwww#.','.#ww#wwwww#ww#.','.#ww#wwnww#ww#.','.#ppww###wwpp#.','..#wwwwwwwww#..','...##swwws##...','..#ww#ccc#ww#..','..############.'],
 ['..###.....###..','.#bbb#####bbb#.','.#btbbbbbbbtb#.','..#bbbbbbbbb#..','.#bbbbbbbbbbb#.','.#bb#bbbbb#bb#.','.#bb#bwwwb#bb#.','.#ppbw###wbpp#.','.#bbwwb#wwwbb#.','..#bbwwwwwbb#..','..###bbbbb###..','.#bbb#yyy#bbb#.','..############.'],
 ['.#.........#...','.#g#.....#g#...','.#gg#####gg#...','.#gpgogrggpg#..','.#gggogrgggg#..','.#ggggwwggggg#.','.#g##gwwg##gg#.','.#ggwwwnwwwgg#.','.#ppww###wwpp#.','..#gwwwwwwwg#..','...##wwwww##...','..#ww#www#ww#..','..############.']
]
function resident(c,n){
 const p=painter(c),colors={'#':'#352943',g:'#ffac49',r:'#ee793d',o:'#ed7437',w:'#fff9e7',s:'#e6c7be',p:'#ff9a98',n:'#663749',b:'#b76c43',t:'#e4a46a',c:'#64d8cb',y:'#ffc955'}
 const rows=creatures[n]
 rows.forEach((row,i)=>[...row].forEach((v,j)=>{if(colors[v])p(j,14-rows.length+i,1,1,colors[v])}))
}
