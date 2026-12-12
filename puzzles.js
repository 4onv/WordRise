const stories = [
  ["PIN SEAT HEARD SMILE","PAINTS PRINTS SPRINT",
    "Someone spilled the ~, left muddy ~, then broke into a ~.",
    "EAT SAT SET SEA SPIN PINS PINE PAIN PINT HARD HERD HEAD HEAR SPINE PINES PAINS PAINT PRINT MILE SLIM SMILE SPINED SPINES SPINS PINED SINE SPIED"],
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
    "EAT SAT SET SEA HATS HEAT HATE THAT ART CAR CAT CHATS CHEAT HEART USES USER SUES"],
  ["END FLEET BRUSH YEARS","TRENDY BLENDS TRENDS",
    "Our ~ new café ~ tea and predicts fashion ~.",
    "LEND TEND BLEND TREND FLEE FEET RUSH BUSH YEAR EARS TENDS ENDS SEND BEND"],
  ["AGE TIRES TOWN SPORT","RANGER RANGES STAGES",
    "The park ~ crossed two mountain ~ in three ~.",
    "RAGE SAGE RANGE STAGE TEAR TIRES TIES TIRE TOW OWN SPOT PORT GATE AGES PAGE"],
  ["ATE TIMER CHART HEARD","MATTER CREATE CRATER",
    "How much ~ would a meteor need to ~ a ~?",
    "MATE RATE CRATE MATTE TIER TIME HART CHAR HARD HEAD HATE LATE RATED RATES"],
  ["EAR SPIN CLUBS YEARS","PEARLY PEARLS SPEARS",
    "The ~ gates are set with ~ and guarded by silver ~.",
    "PEAR PEARL SPEAR SIN CUBS CLUB YEAR EARS SEAR REAR TEAR BEAR HEAR FEAR EARN"],
  ["DAM HEART LEAST BUSY","DREAMS DRAMAS DREAMY",
    "My ~ are costume ~ starring a very ~ detective.",
    "DRAM DRAMA DREAM HEAT LAST LEST BUS BUY DAME DAMP DAMS"],
  ["ORE SMILE CHAT CARDS","SHORES SCORES SCORED",
    "On distant ~, fans checked the ~. Our keeper had ~!",
    "SORE SHORE SCORE MILE HAT CAT CARD CARS ORES MORE CORE BORE LORE STORE"]
]
// The words donated at each stop must support every ending on the board.
// Donor pools vary the route and introduce alternative moves, including dead ends.
const pools={
 T:'SEAT CART TEAR TONE HEART TRAIN TRAY TAIL STEAM TEARS BOAT TAPE TIDE FLEET',
 AR:'HEARD GRAIN', S:'SMILE STONE SPORT SEAT SCORE SPIN SLIP STAR SPOT SWING STOP SAND STICK STEAM SPARK SKIN SHARE SNAIL SHIP SPARE',
 L:'FLEET PLANT SLIP PLANE COLD CLAMP LATE BOLD BLOW GOLD CLUBS PLAIN',
 ET:'SEAT HEART STAGE', ST:'STEAM SEAT TEARS TOWNS CARTS STICK',
 I:'PLAIN PAINT RAIN IDEAL PAID PAIR',
 BS:'BEARS BEAST BONES BEATS', V:'VEND DOVE VALE VICE VOW VAN',
 R:'CART HEART HEARD BRUSH SPORT GRAIN BRIDE TRIP TRACK RANTS PRAY',
 RNS:'RANTS', P:'SPIN PLANE PLATE PRAY PAIR PART SPILL PLAIN PARK PEAR PINK SPEAR PACE',
 NDS:'BINDS', E:'LEAST HEARD HEART BEARS FEAST PLANE TAPE RATE STAGE SEAT HEAT TEAR BITE PINE STARE',
 BR:'BREAD BRUSH', GS:'WINGS BUGS', MK:'MASKS',
 RS:'SPORT CARTS RANTS TIRES TEARS USERS', ES:'SEAT BEARS WEARS SPINE', CR:'CART CHART',
 LT:'FLEET PLANT', SY:'YEARS BUSY YOURS', NT:'TOWN THEN PANT',
 MR:'TIMER MART', CT:'CART CHART CARTS', ER:'HEART HEARD BEARD',
 LS:'CLUBS SLIP PLANS PLAYS', AE:'LEAST SEAT HEARD', CH:'CHAT CHART', DS:'CARDS BINDS FINDS BANDS'
}
const needs=['T AR S','L ET ST','I ST BS','V R RNS','R P NDS','E BR GS','MK S RS','ES CR RS',
             'LT BR SY','RS NT RS','MR CT ER','P LS SY','R AE SY','S CH DS']
const practiceStories=[
 ["ACE SPIN CLUBS STEAM","PALACE SPACES PLACES",
  "The royal ~ has plenty of parking ~ but no ~ to sit.",
  "PACE PLACE PACES SIN CUBS CLUB STEM TEAM ACES LACE RACE MACE SPACE FACE"],
 ["WIN GLOW COAST CARTS","ROWING TOWING SWINGS",
  "We tried ~, then ~ the boat back to the playground ~.",
  "WING OWING WINGS SWING LOW CAST COAT CART CATS ARTS TWIN WINS WINE WIND WINK"],
 ["HOT STONE SMILE ROUT","SHOOTS SHOUTS SHORTS",
  "She ~, the crowd ~, and I spill soda on my ~.",
  "SHOT SHOTS HOST HOSTS TONE MILE OUT RUT ROT HOOT HOTS SHOE SHORT SHOOT SHOUT"]
]
const extras=`ACE AGE AGES AID AIL AIR ALE ALL AN AND ANT ANTS APE ARE ARK ARM ART ARTS ASK ASKS
ATE BAND BANS BARD BARS BEAD BEAR BEAT BEATS BED BEDS BENT BIDE BIDS BIND BINS
BIRD BIT BLEND BLEW BLUE BOA BOAT BOD BOLD BONE BOW BRAN BROKE BUG BUS BUSH BUY
CAGE CAMP CAR CARD CARS CARTS CARVE CAT CATS CHAIR CHAR CHASE CITY CLAIM CLAN CLIP
COAT COD CORE COST CRY CUBS CUTE DARE DEAL DEAN DICE DIE DIET DINE DINER DOE DONE
DRAM DROVE DUE EAR EARLY EARN EARS EARTH EAST EAT EATS EEL END FAST FAT FEAST FEET
FIGHT FILL FIND FINDS FINE FINS FLAT FLEE FLOW FOLD GAIN GAMER GATE GO GOD GOLD
GRACE GRIN HARD HARE HART HAT HATE HATS HEAD HEAR HEART HEAT HEN HERD HERE HIDE
HIP HIT HITS HOME HOOT HOPE HOPS HOST ICE IDE ILL INK KIN KIT LAIN LAMP LAND LANE
LAST LATE LEND LEST LID LIDE LIE LIFT LINE LIP LOT LOVE LOW MAPS MASK MASS MAT
MEAT METAL MILE MIST MIX MOON NAIL NOTE OLD ONE ONES ORE OURS OW OWE OWN OWNS PACT
PAD PAGE PAIN PAINT PAINTS PAIRS PAN PANE PANS PANT PANTS PAR PARE PARK PASS PAT
PAY PAYS PEAR PEST PILOT PIN PINE PINES PINS PINT PINTS PIT PLAIN PLAN PLANET
PLANK PLANT PLAY PLOT PLUM POND PORE PORT POT PRINT PRINTS RACE RAG RAGE RAIL RAIN
RANK RANT RAP RAT RATE RATS RAY READ RED RENT REST RICE RID RIDE RIDER RIDES RISE
ROTE RUN RUSH SAGE SALE SAND SAT SCARE SCOPE SEA SEAL SEAM SEAR SEE SEND SET SHADE
SHARE SHARP SHE SHEAR SHOP SHORE SIDE SILL SIN SINK SIP SIRE SITE SITS SKIN SLATE
SLIDE SLIP SNORE SOIL SONG SONS SORE SPAN SPARE SPIN SPINE SPINES SPINS SPIT SPORT
SPOT SPRINT STAG STAGE STAIN STAIR STAR STAT STEAM STICK STIR STOLE STONE STOP
STOVE TACK TAIL TALE TAP TAR TARE TART TARTS TEA TEAM TEAR TEARS TEAS TENT TEST
THE THIN THIS TICK TIDE TIE TIED TIER TIES TILE TIM TIME TIP TIPS TIRE TONE TOP
TORN TOW TOWNS TRAIN TRAP TRAY TRIM TRIP TRY USER USES VAST WAGE WANT WARS WAV
WEAR WIN WING WINS WORD WORE YEAR YOUR`
// One shared vocabulary so the same transfer is treated consistently across boards.
const dictionary=new Set([extras,...Object.values(pools),...[...stories,...practiceStories].flatMap(([setup,answers,,words])=>[setup,answers,words])].join(' ').toUpperCase().split(/\s+/))
function makeBoard(row,id,floors){
 const [setup,answers,story]=row
 const [start,...base]=setup.split(' ')
 return {id,start,floors:floors??base,story,targets:answers.split(' '),dictionary}
}
const buildings=stories.map((row,id)=>makeBoard(row,id))
const practiceBoards=practiceStories.map((row,id)=>makeBoard(row,id))

function transfer(board,word,floor,index,gap) {
  const source=board.floors[floor]
  if(!source || !source[index] || gap<0 || gap>word.length) return null
  const rest=source.slice(0,index)+source.slice(index+1)
  const next=word.slice(0,gap)+source[index]+word.slice(gap)
  return {index,gap,rest,next,letter:source[index],ok:board.dictionary.has(rest)&&board.dictionary.has(next)}
}
function hasMove(board,word,floor){
  for(let i=0;i<board.floors[floor].length;i++){
    for(let j=0;j<=word.length;j++)if(transfer(board,word,floor,i,j)?.ok)return true
  }
  return false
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

// Four openings, four middles and three endings per family. Preserve the
// original launch prompts. Cycling the three fragments on different periods
// changes the clue text on subsequent visits without a remote text service.
const captions=[
  ['The cat spilled the ~|A raccoon opened my ~|My dog found the ~|A mouse tipped the ~',
   'left bright paw ~|made blue ~|left tiny ~|made fresh ~',
   'and broke into a ~.|then won the hallway ~.|before a midnight ~.'],
  ['I grew ~|We raised ~|They studied ~|I found strange ~',
   'aboard paper ~|under passing ~|in grounded ~|beside crashed ~',
   'on a tiny ~.|on an icy ~.|on a distant ~.'],
  ['It takes ~|You need ~|It takes real ~|It takes serious ~',
   'to run three ~|to run night ~|to run toy ~|to run two ~',
   'under such ~.|without the ~.|despite the ~.'],
  ['Our taxi ~|The bus ~|A van ~|My favorite ~',
   'has ~ six|has ~ four|has ~ two|has ~ ten',
   'scuba ~ home.|~ to the reef.|~ to the pier.'],
  ['The young ~|Our frugal ~|A visiting ~|The crown ~',
   'checked the ~|saw the ~|compared ~|studied ~',
   'and ~ his crown.|and ~ his robes.|and ~ his castle.'],
  ['Two ~|Both ~|The runaway ~|The laughing ~',
   'raced six ~|passed two ~|met three ~|overtook the ~',
   'on the old ~.|by a stone ~.|on the rope ~.'],
  ['I grilled ~|We ate ~|We cooked ~|I served ~',
   'by a ~|beside the ~|near a cold ~|across the ~',
   'to end a losing ~.|on a lucky ~.|during a hot ~.'],
  ['She wins ~|He charms ~|She breaks ~|He steals ~',
   'catches ~|exposes ~|spots ~|outsmarts ~',
   'and tops the ~.|and studies star ~.|and reads sea ~.'],
  ['Our ~ café|A ~ chef|The ~ baker|My ~ uncle',
   '~ spices|~ teas|~ herbs|~ coffee',
   'and sets ~.|and follows ~.|and ignores ~.'],
  ['A park ~|The new ~|Our lead ~|A lone ~',
   'hiked two ~|mapped three ~|crossed four ~|explored two ~',
   'in six ~.|in five ~.|in eight ~.'],
  ['Could dark ~|Could hot ~|Can falling ~|Can space ~',
   '~ a tiny|~ a vast|~ a new|~ a deep',
   '~ on Mars?|~ on Earth?|~ on the moon?'],
  ['A ~ shell|A ~ crown|A ~ shield|A ~ statue',
   'set with ~|covered in ~|inlaid with ~|ringed by ~',
   'hid two ~.|deflected ~.|sat beside six ~.'],
  ['In my ~|In her ~|In his ~|In our ~',
   'TV ~|school ~|radio ~|courtroom ~',
   'star a ~ cat.|have ~ music.|star a ~ chef.'],
  ['On rocky ~|On sandy ~|On faraway ~|On icy ~',
   'fans saw the ~.|we read the ~.|I saw the ~.|we saw the ~.',
   'Our goalie ~!|Nobody ~!|Both teams ~!']
]
function caption(id,round){
  const n=(round*13+id*5)%48
  const bits=captions[id].map((s,i)=>s.split('|')[[n%4,Math.floor(n/4)%4,Math.floor(n/16)][i]])
  if(id===0||id===7){bits[0]+=',';bits[1]+=','}
  if(id===12)bits[0]+=','
  return bits.join(' ')
}

// Fixed order makes a given calendar date identical on every device.
let schedule
function dailyDeck(){
 if(schedule)return schedule
 const used=new Set()
 function distinct(row){
   const words=[row.start,...row.floors]
   const key=words.join('-')
   if(new Set(words).size!==4||used.has(key))return false
   used.add(key)
   return true
 }
 const list=buildings.filter(distinct)
 const queues=needs.map((spec,id)=>{
   const [a,b,c]=spec.split(' ').map(k=>pools[k].split(' '))
   const queue=[]
   for(const x of a)for(const y of b)for(const z of c){
     const entry=makeBoard(stories[id],id,[x,y,z])
     if(distinct(entry))queue.push(entry)
   }
   let seed=173+id
   for(let i=queue.length-1;i>0;i--){
     seed=(Math.imul(seed,1664525)+1013904223)>>>0
     const j=seed%(i+1)
     ;[queue[i],queue[j]]=[queue[j],queue[i]]
   }
   // Cap each family to avoid months of a single repeated answer set.
   return queue.slice(0,47)
 })
 for(let round=0;queues.some(q=>q.length);round++){
   for(const q of queues)if(q.length){
     const next=q.pop()
     next.story=caption(next.id,round)
     list.push(next)
   }
 }
 schedule=list
 return schedule
}
function boardForDay(day){const deck=dailyDeck();return deck[(day-1)%deck.length]}
if(typeof module!=='undefined')module.exports={buildings,practiceBoards,transfer,solve,shortest,dailyNumber,dailyDeck,boardForDay,hasMove}
