/* A compact dictionary per building keeps acceptance deterministic, including false trails.
   Only words that can occur during these three moves need to be included. */
const buildings = [
  ["PIN SEAT HEARD SMILE","PAINTS PRINTS SPRINT",
    "Someone spilled the ~, left muddy ~, then broke into a ~.",
    "EAT SAT SET SEA SPIN PINS PINE PAIN PINT HARD HERD HEAD HEAR SPINE PINES PAINS PAINT PRINT MILE SLIM SMILE SPINED SPINES SPINS PINED SINE SPIED PINER PINERS"],
  ["PAN FLEET SEAT STEAM","PLANTS PLANES PLANET",
    "I watered my ~, watched the ~ take off, and dreamed of another ~.",
    "FEET FLEE PLAN PANT EAT SAT SET SEA PLANS PLANE PLANT PANTS SEAM STEM TEAM STEAM PANE PANEL"],
  ["RAN PLAIN STICK BEARS","BRAINS TRAINS STRAIN",
    "Zombies want our ~. We fled on separate ~. Our friendship is under ~.",
    "PLAN PAIN RAIN TICK SICK STICK RAINS TRAIN EARS BARS BEAR"],
  ["DIE VEND CART RANTS","DRIVER DRIVEN DIVERS",
    "Our bus ~ had never ~ a group of deep-sea ~ before.",
    "END DEN DIVE CAT CAR ART DRIVE DIVER ANTS RATS RANT DRIVES"],
  ["ICE CART SPIN BINDS","PRINCE PRICES PRICED",
    "The ~ gasped at the ~. Even the crown was ~ too high.",
    "CAT CAR ART RICE CITE SIN PIN SIP SPIN PRICE SPICE BINDS BIDS BINS BIND SPICED SPICES"],
  ["RID LEAST BREAD WINGS","BRIDES RIDERS BRIDGE",
    "Two ~ and six horseback ~ crossed the old stone ~.",
    "LAST EAST LEST RIDE RAID ARID READ BEAD BRED BRIDE RIDER RAIDS BRAID WINS WING BRAIDS"],
  ["TEA MASKS STONE SPORT","STEAKS STREAM STREAK",
    "I dropped the ~ in the ~. So ends my winning ~.",
    "ASKS MASS MASK TEAM TEAK TEAS TONE STONE STEAM TEAMS STEAK SPOT PORT SORT STEAMS"],
  ["HAT SEAT CART USERS","HEARTS CHEATS CHARTS",
    "She wins our ~, never ~, and tops the music ~.",
    "EAT SAT SET SEA HATS HEAT HATE THAT ART CAR CAT CHATS CHEAT HEART USES USER SUES"]
].map(([setup,answers,story,words],i)=>{
  const [start,...floors]=setup.split(' ')
  const targets=answers.split(' ')
  const dictionary=new Set([...targets,...words.split(' ')])
  return {id:i,start,floors,story,targets,dictionary}
})

function transfer(board,word,floor,index,gap) {
  const source=board.floors[floor]
  if(!source || !source[index] || gap<0 || gap>word.length) return null
  const rest=source.slice(0,index)+source.slice(index+1)
  const next=word.slice(0,gap)+source[index]+word.slice(gap)
  return {index,gap,rest,next,letter:source[index],ok:board.dictionary.has(rest)&&board.dictionary.has(next)}
}
function solve(board,word=board.start,path=[],out=[]) {
  const n=path.length
  if (n===3) { if(board.targets.includes(word)) out.push(path); return out }
  for(let i=0;i<board.floors[n].length;i++) for(let j=0;j<=word.length;j++) {
    const step=transfer(board,word,n,i,j)
    if (step.ok) solve(board,step.next,[...path,step],out)
  }
  return out
}
// Rewinding is free. A new trip can retain a prefix of the previous ride.
// Try each order and each alternate route to compute an attainable minimum.
function shortest(paths,previous=[],visited=[]){
  if(visited.length===3)return 0
  let best=Infinity
  for(const path of paths){
    const answer=path.at(-1).next
    if(visited.includes(answer))continue
    let shared=0
    while(shared<3 && previous[shared]?.next===path[shared].next)shared++
    best=Math.min(best,3-shared+shortest(paths,path,[...visited,answer]))
  }
  return best
}
function dailyNumber(d=new Date()){
  return Math.max(1,1+Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,11))/86400000))
}
if(typeof module!=='undefined')module.exports={buildings,transfer,solve,shortest,dailyNumber}
