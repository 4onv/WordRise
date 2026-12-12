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

// Extended daily library. Each bracket supplies interchangeable parts of a written clue.
// Keep the original two launch weeks in order so existing daily saves remain valid.
const additions = [
 ["ALL THEY POETS SEVEN","STALLS VALLEY ALLOYS","[Market/Food/Craft] ~ fill the [wide/green] ~ where [two/three] ~ are made.","HEY THE POET PETS POTS EVEN SEEN TALL STALL ALLY ALLOY ALLEY"],
 ["ATE LEARN CAMP SEAT","CRATES PLATES CREATE","We [stack/pile] ~ and [paper/tin] ~ to ~ a [fort/castle/tower].","LEAN EARN AMP CAM EAT SAT RATE CRATE LATE PLATE"],
 ["AGE SPORT TOWN COAST","ORANGE RANGES STAGES","The [sky/sun] turns ~ over [two/three/five] mountain ~ and [both/all] festival ~.","SPOT PORT TOW OWN COAT CAST RAGE RANGE SAGE STAGE"],
 ["WIT SHORE CARE SPORT","WRITER WRITES SWITCH","The [mystery/travel] ~ ~ about a [light/secret] ~ that [sings/glows/hums].","SHOE SORE CAR ARE PORT SPOT WRIT WRITE WITH WITCH"],
 ["ACE LEARN TOWN WINGS","GLANCE TRANCE TRACES","One [quick/sideways] ~ puts me in a ~ as [Dad/Mum] ~ the [map/route/maze].","LEAN EARN OWN TOW WING WIGS WINS RACE TRACE LACE LANCE"],
 ["ARE CHAT CARDS LIVED","SHARED CARVED SCARED","We ~ a [tent/cabin/room], ~ a [pumpkin/mask] and ~ the [dog/cat].","HAT CAT CARS CARD LIED LIVE CARE CARED SCARE HARE SHARE"],
 ["ORE FACTS CARTS CARDS","SCORED FORCED STORES","[Mia/Sam] ~ twice and ~ [two/three] sports ~ to [restock/reorder/sell out].","FATS ACTS FACT CART ARTS CARS CARD CORE SCORE FORE FORCE SORE STORE"],
 ["LIE BINDS ALONE SKIN","ALIENS LINENS LINKED","[Two/Three/Four] ~ in [blue/green] ~ ~ [arms/hands] and took off.","BIND BIDS BINS ALOE LONE SKI KIN SIN LIES LINES LIEN ALIEN LIED LINED"],
 ["ALE BLOGS CART BEARS","SCALES CABLES TABLES","The [lab/shop] has [two/four] ~ with [long/red/blue] ~ on wooden ~.","BLOG LOGS ART CAR BEAR EARS SALE SCALE ABLE CABLE ALES TALES"],
 ["DIN HUGE YEAR RANTS","DINERS DINNER DRYING","[Two/Three] ~ [finished/loved] ~ while I was ~ the [plates/cups/pans].","HUG HUE YEA EAR RANT ANTS RATS DINE DINER DING DYING"],
 ["EAT HOURS FACTS SWING","SWEATS FEASTS CHEATS","[Mia/Ava/Leah] ~ when she [runs/trains], ~ after [practice/school], and ~ at [cards/chess].","HOUR OURS ACTS FACT FATS WING SING EAST FEAST EATS SEATS HEAT CHEAT"],
 ["RED BEARS GRAIN SEAT","AGREED TREADS BREADS","We ~ to [check/inspect] the tire ~ before [loading/packing] [three/four/five] ~.","BEAR EARS BARS GRIN RAIN SEA EAT SET REDS READS BRED BREAD REED GREED"],
 ["ALE HITS SWING CAMPS","STAPLE WHALES SCALES","[Krill/Squid/Fish] are a ~ for some ~, whose [skin/hide] [lacks/has no] ~.","HIS ITS HIT WING SING CAMS CAMP AMPS TALE STALE HALE WHALE ALES SALES"],
 ["BAD BORNE COAST HEARD","ABOARD BEARDS BRANDS","[All/Both] the men ~ had [long/white/grey] ~ and wore [rival/matching] ~.","BORN BONE BORE COAT CAST HEAD HERD BEAD BEADS BARD BOARD BAND BANDS"],
 ["TEA SKIN WEARS SPORT","TWEAKS TEASER STEAKS","[Mia/Lee] ~ the [film/show] ~ to feature [burnt/searing/flying] ~.","SIN KIN EARS WARS WEAR PORT SPOT TEAK TWEAK TEAS TEASE STEAK"],
 ["SEA CHAMP CART SPORT","STEAMS STREAM SHEARS","[Tea/Soup/Rice] ~ by the ~ where [Dad/Gran] lost the [garden/kitchen] ~.","CAMP CHAP CAT CAR PORT SPOT SHEA SHEAR SEAM STEAM"],
 ["PAN SEAT LINKS SAID","PAINTS PLAINS PANELS","[Mia/Jo] ~ [green/gold] ~ across [two/five/six] wooden ~.","SEA EAT SAT LINK INKS SAD AID PANT PANTS PANS PLANS PANE PANEL"],
 ["EAR PLUSH YEARS WAYS","YEARLY SPEARS SHEARS","[My/Our/Her] ~ task is to [trim/cut] [asparagus/bamboo] ~ with ~.","PLUS PUSH LUSH YEAR EARS WAY WAS HEAR HEARS EARL EARLY PEAR SPEAR"],
 ["CAR HOURS LIED CARTS","CARERS CHAIRS SCARCE","[Two/Three/Four] ~ [found/said] that [empty/spare] ~ were ~.","HOUR OURS LID LED CATS ARTS CART CARS CARES SCAR SCARE CHAR CHAIR"],
 ["PIE PANTS LIST SPORT","PIPERS SPIRES SPINES","[Two/Four/Six] ~ [played/stood] under the ~, sending chills down [our/their] ~.","ANTS PATS PANT LIT SPOT PORT PIPE PIPES PINE PINES PIES SPIES"],
 ["RID LEAST SPORT BLOGS","BRIDES RIDERS RAPIDS","[Two/Both/Three] ~ and [three/five] horse ~ [crossed/braved] the ~.","LAST LEST PORT SPOT SORT LOGS BLOG RIDE RIDES RIDER RAID RAPID"],
 ["HAT HEART DICE SEAT","HEATED CHEATS CHARTS","The [debate/argument] got ~ when [two/three/five] ~ [swapped/changed] the ~.","HART HEAT ICE DIE SAT EAT HATE HATED CHEAT CHART"],
 ["ORE FACTS CARTS LIST","SCORES STORES FORCES","[Low/Poor/New] ~ put [two/three] ~ under pressure from [market/outside] ~.","FATS ACTS FACT CART ARTS CARS LIT CORE CORES FORE FORCE SORE STORE"],
 ["RED BEAST SEAT HITS","THREAD TREADS BREEDS","[Red/Blue/Gold] ~ [caught/snagged] on tire ~ at a show for [rare/small] dog ~.","BEAT EAST BEST SET SAT SEA HIS HIT ITS REDS READS BRED BREED READ TREAD"],
 ["PIN SEAT POETS LINKS","POINTS PLAINS SPINES","[My/Our/Her] guide ~ [past/beyond] the [dry/open] ~ at cacti with long ~.","EAT SET SEA POTS POET PETS LINK INKS PINS PINES PAIN PAINS PINT POINT"],
 ["BAD BORNE COAST SPORT","BRANDS BREADS BOARDS","[Two/Three/Four] ~ of [fresh/rye] ~ sit on [oak/pine] cutting ~.","BORN BORE BONE COAT CAST SPOT PORT BEAD BEADS BAND BANDS BARD BOARD"],
 ["BAR BINDS POET CARDS","BARONS BEARDS BOARDS","[Two/Three/Four] ~ with [grey/long] ~ sat on [rival/local] school ~.","BIND BIDS BINS POT PET CARS CARD BARS BEARS BARN BARON BARD BOARD"],
 ["TIE MART GRAIN BLOGS","TIGERS TIMERS TIMBER","[Two/Three/Four] ~ [watched/sniffed] the ~ on a [heap/stack] of ~.","ART MAT GAIN RAIN BLOG LOGS TIME TIMER TIER TIGER"],
 ["TEA LAMPS TIMES SPORT","STEAMS STEALS STREAM","[Rice/Soup/Tea] ~ as a [fox/crow] ~ my [lunch/snack] by the ~.","LAMP AMPS LAPS TIES TIME PORT SPOT TEAS TEAMS TEAL STEAL TEAM STEAM"],
 ["RAN GRAIN SEAT HATS","TRAINS RANGES GRANTS","[Two/Four/Six] ~ cross [both/three/five] mountain ~ thanks to [new/local] ~.","GRAN RAIN EAT SAT SEA HAS HAT RAINS RANG RANGE GRANT"],
 ["PAN SEAT LEAST TONES","PANELS PLANTS PLANET","[Solar/Glass] ~ [protect/shield] the ~ on a [red/distant/tiny] ~.","SAT SEA EAT EAST TONE TONS ONES PANE PANEL PANT PLANT PANS PLANS"],
 ["ACE PLAYS SPORT TEND","SPACED PLACED TRACES","I ~ the [pots/cups] evenly and ~ [tiny/faint] ~ of [ink/paint/dye] inside.","LAYS PLAY PAYS PORT SPOT SORT TEN END PACE SPACE ACES RACES LACE PLACE"],
 ["EAR PANTS BOWLS CARDS","LEARNS BEARDS SPEARS","[Mia/Leo/Sam] ~ to [draw/sketch] [long/curly] ~ and pointed ~.","PANT PATS ANTS OWLS BOWS BOWL CARS CARD EARS BEARS EARN LEARN PEAR SPEAR"],
 ["ARE CHAT LIST HEARD","CARERS SHARED SCARED","[Two/Three/Four] ~ ~ a [taxi/tent] and ~ [me/us/them] with a ghost story.","HAT CAT LIT HEAD HEAR CARE CARES SCARE HARE SHARE"],
 ["TEN TENDS SEAT SHORE","TRENDS TENTHS TENSER","[Market/Sales/Price] ~ shift by [two/five] ~ as the [room/crowd] grows ~.","TEND ENDS TENS SAT EAT SHOE SORE TENSE TENT TENTS TENDS"],
 ["CAT SPORT HOURS POETS","CHEATS CHARTS COASTS","[Two/Three/Four] ~ [copied/stole] ~ of [both/distant/rugged] ~.","PORT SPOT HOUR OURS PETS POTS POET CAST CASTS CATS CHATS CART CHART"],
 ["CAR HITS CHAMP SAID","CHARMS CHAIRS CHARTS","[Gold/Silver] ~ [hung/dangled] from [two/three/five] ~ beside the wall ~.","ITS HIT HIS CHAP CAMP AID SAD CHAR CHARM CARS CHARS CART CHART"],
 ["LIE SKIN HEARD SAND","ALIENS LINKED LINERS","[Two/Four/Six] ~ ~ [our/the] [ocean/luxury] ~ with a rope.","SKI SIN HEAD HERD HEAR AND SAD LINE LINER LIEN ALIEN LIKE LIKED"],
 ["BED RANTS LEAST SPORT","BLENDS BREADS BREEDS","[Dad/Gran/Mum] ~ [two/three] flours for ~ and ~ [hens/ducks] out back.","RANT RATS ANTS LEST EAST LAST SPOT PORT BEDS BEADS BEND BLEND BRED BREED"],
 ["PIE SKIN LIST SCORE","SPINES SPIKES SPICES","[Long/Sharp] ~ and ~ [guard/protect] a [stash/box/bag] of ~.","SKI SIN KIN LIT CORE SORE PINE PINES PIKE SPIKE PIES SPIES"],
 ["EVE DRAWN PLANT SCORE","CLEVER LEVERS EVENTS","[One/A] ~ [pull/lift] of [two/three/five] ~ set off a chain of ~.","DAWN DRAW PANT PLAN CORE SORE EVER LEVER EVEN EVENT"],
 ["CUE YEAR SEVEN CARDS","CURSES CURVES CURVED","[My/Our/Her] driver ~ as the [road/trail] ~ past a ~ [wall/fence].","YEA EVEN SEEN CARD CARS CURE CURSE CURVE"],
 ["PAT SPORT EVERY LINKS","PASTES PASTEL PARTLY","[Mia/Leo] ~ a ~ [sun/moon] on a [blue/pink], ~ [torn/faded] page.","PORT SPOT VERY EVER LINK INKS PAST PASTE PART PARTY"],
 ["SIN SIGN TOWNS HEART","STINGS SEWING STRING","[My/Her/His] thumb ~ after a [long/short] day of ~ [gold/red] ~ onto hats.","SIN TOWN TONS OWNS HEAR HART HEAT SING SINGS SWING STING"],
 ["RAD POET TABLE HEARS","BREADS ABROAD THREAD","[Mum/Dad/Gran] sent ~ ~ [wrapped/tied] with [red/gold] ~.","POT PET TALE ABLE HEAR HERS EARS READ BREAD ROAD BROAD TREAD"],
 ["CAN LEAST POET CARDS","CANOED CLEANS CANOES","[Sam/Ava] ~ [here/home] and now ~ [two/three/five] ~ a day.","LAST EAST PET POT CARD CARS CANE CANOE CLAN CLEAN"],
 ["ALE BRING CART SEAT","TABLET CABLES TABLES","[My/Our/Her] ~ [needs/uses] [two/three/five] ~ to charge under the ~.","RING CAR ART SEA EAT ABLE TABLE CABLE"],
 ["ALE TIMES PANTS BLOGS","MAPLES STABLE TABLES","[Two/Three/Four] ~ [shade/shelter] the [old/red] ~ and picnic ~.","TIES TIME ANTS PANS BLOG LOGS MALE MAPLE SALE STALE ALES TALES"]
]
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

function expand(template,round){
 return template.replace(/\[([^\]]+)\]/g,(_,group)=>{
  const choices=group.split('/')
  const token=choices[round%choices.length]
  round=Math.floor(round/choices.length)
  return token
 })
}
const extraDictionary=new Set([...dictionary,...additions.flatMap(([s,t,_,w])=>(s+' '+t+' '+w).split(' '))])
const extended=additions.map((row,i)=>({...makeBoard(row,i+buildings.length),dictionary:extraDictionary,story:expand(row[2],0)}))
// A replacement floor must support all of the original winning routes.
function donorOptions(b){
 const routes=solve(b)
 const pool=[...new Set([...Object.values(pools).flatMap(s=>s.split(' ')),...extended.flatMap(x=>x.floors),...[...b.dictionary].filter(w=>w.length===4||w.length===5)])]
 return b.floors.map((word,n)=>{
  const needed=new Set(routes.map(p=>p[n].letter))
  const options=pool.filter(w=>w.length>=4&&w.length<=5&&w!==word&&w!==b.start&&!b.targets.some(t=>t.includes(w))&&[...needed].every(c=>w.includes(c)&&b.dictionary.has(w.replace(c,''))))
  const off=(b.id*13+n*7)%Math.max(options.length,1)
  return [word,...options.slice(off),...options.slice(0,off)]
 })
}
let schedule
function dailyDeck(){
 if(schedule)return schedule
 const families=[...buildings,...extended],options=families.map(donorOptions)
 const used=new Set(),list=[]
 for(let round=0;round<18;round++)for(const b of families){
  if(round>=10&&b.id>=14)continue
  const [a,c,d]=options[b.id]
  let floors
  for(let j=0;j<a.length*c.length*d.length;j++){
   const candidate=[a[(round+j)%a.length],c[(round+Math.floor(j/a.length))%c.length],d[(round+Math.floor(j/a.length/c.length))%d.length]]
   const key=[b.start,...candidate].join(' ')
   if(used.has(key)||new Set([b.start,...candidate]).size!==4)continue
   floors=candidate
   used.add(key)
   break
  }
  if(!floors)continue
  const story=b.id<buildings.length?(round===0?b.story:caption(b.id,round-1)):expand(additions[b.id-buildings.length][2],round)
  list.push({...b,floors,story})
 }
 // Preserve the two launch weeks, then space out each family according to
 // how many different boards it supports. Avoid repeating nearby answers.
 const queues=families.map(b=>list.filter(x=>x.id===b.id))
 const count=queues.map(q=>q.length)
 const last=families.map(()=>-100)
 const sequence=[]
 while(sequence.length<list.length){
  const n=sequence.length
  const recent=sequence.slice(-4).flatMap(b=>b.targets)
  let best=-Infinity,index=-1
  for(let i=0;i<queues.length;i++){
   const b=queues[i][0]
   if(!b)continue
   const served=count[i]-queues[i].length
   const score=n<14?(i===n?1:0):
    (served===0?10000:0)+(n-last[i])*count[i]/list.length
    -b.targets.filter(t=>recent.includes(t)).length*1.2
    -(sequence.at(-1).start===b.start?20000:0)
   if(score>best){best=score;index=i}
  }
  sequence.push(queues[index].shift())
  last[index]=n
 }
 schedule=sequence
 return schedule
}
function boardForDay(day){const deck=dailyDeck();return deck[(day-1)%deck.length]}
if(typeof module!=='undefined')module.exports={buildings,practiceBoards,transfer,solve,shortest,dailyNumber,dailyDeck,boardForDay,hasMove,extended}
