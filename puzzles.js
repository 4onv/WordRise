const stories = [
  ["PIN SEAT HEARD SMILE","PAINTS PRINTS SPRINT",
    "My [cat/pup/fox] tipped the [new/oil/watercolor] ~, left [blue/red/gold] paw ~ and broke into a ~.",
    "EAT SAT SET SEA SPIN PINS PINE PAIN PINT HARD HERD HEAD HEAR SPINE PINES PAINS PAINT PRINT MILE SLIM SMILE SPINED SPINES SPINS PINED SINE SPIED"],
  ["PAN FLEET SEAT STEAM","PLANTS PLANES PLANET",
    "We flew [bean/pea/mint] ~ on [cargo/tiny/silver] ~ to feed a [dusty/red/distant] ~.",
    "FEET FLEE PLAN PANT EAT SAT SET SEA PLANS PLANE PLANT PANTS SEAM STEM TEAM STEAM PANE PANEL"],
  ["RAN PLAIN STICK BEARS","BRAINS TRAINS STRAIN",
    "We racked our ~. Could the [old/iron/stone] bridge carry [two/three/four] ~ under [such/that much] ~?",
    "PLAN PAIN RAIN TICK SICK STICK RAINS TRAIN EARS BARS BEAR"],
  ["DIE VEND CART RANTS","DRIVER DRIVEN DIVERS",
    "Our [bus/taxi/van] ~ had never ~ [six/five/ten] scuba ~ to the [coast/lake/pier].",
    "END DEN DIVE CAT CAR ART DRIVE DIVER ANTS RATS RANT DRIVES"],
  ["ICE CART SPIN BINDS","PRINCE PRICES PRICED",
    "The [young/thrifty/hungry] ~ saw [bread/rice/milk] ~ and ~ his [crown/ring/robe] to sell.",
    "CAT CAR ART RICE CITE SIN PIN SIP SPIN PRICE SPICE BINDS BIDS BINS BIND SPICED SPICES"],
  ["RID LEAST BREAD WINGS","BRIDES RIDERS BRIDGE",
    "Two ~ on [ponies/horses/bikes] raced [six/five/three] other ~ to the [old/stone/wooden] ~.",
    "LAST EAST LEST RIDE RAID ARID READ BEAD BRED BRIDE RIDER RAIDS BRAID WINS WING BRAIDS"],
  ["TEA MASKS STONE SPORT","STEAKS STREAM STREAK",
    "I dropped [two/six/four] ~ in the [cold/nearby/rushing] ~. That ended my [lucky/winning/hot] ~!",
    "ASKS MASS MASK TEAM TEAK TEAS TONE STONE STEAM TEAMS STEAK SPOT PORT SORT STEAMS"],
  ["HAT SEAT CART USERS","HEARTS CHEATS CHARTS",
    "[Jo/Kit/Max] wins ~, catches ~ and tops the [local/weekly/club] [poker/quiz/gaming] ~.",
    "EAT SAT SET SEA HATS HEAT HATE THAT ART CAR CAT CHATS CHEAT HEART USES USER SUES"],
  ["END FLEET BRUSH YEARS","TRENDY BLENDS TRENDS",
    "A ~ [café/bar/shop] ~ [herbs/spices/teas] into [soda/coffee/cocoa] and sets new ~.",
    "LEND TEND BLEND TREND FLEE FEET RUSH BUSH YEAR EARS TENDS ENDS SEND BEND"],
  ["AGE TIRES TOWN SPORT","RANGER RANGES STAGES",
    "The [park/forest/trail] ~ crossed [two/three/four] mountain ~ in [six/eight/nine] ~.",
    "RAGE SAGE RANGE STAGE TEAR TIRES TIES TIRE TOW OWN SPOT PORT GATE AGES PAGE"],
  ["ATE TIMER CHART HEARD","MATTER CREATE CRATER",
    "Could [dark/hot/falling] ~ ~ a [deep/wide/tiny] ~ on [Mars/Earth/the Moon]?",
    "MATE RATE CRATE MATTE TIER TIME HART CHAR HARD HEAD HATE LATE RATED RATES"],
  ["EAR SPIN CLUBS YEARS","PEARLY PEARLS SPEARS",
    "A ~ [shield/shell/crown] set with [six/ten/five] ~ stopped [two/three/four] ~.",
    "PEAR PEARL SPEAR SIN CUBS CLUB YEAR EARS SEAR REAR TEAR BEAR HEAR FEAR EARN"],
  ["DAM HEART LEAST BUSY","DREAMS DRAMAS DREAMY",
    "In my ~, [TV/radio/school] ~ all star a ~ [baker/pilot/doctor] from [Rome/Paris/Lima].",
    "DRAM DRAMA DREAM HEAT LAST LEST BUS BUY DAME DAMP DAMS"],
  ["ORE SMILE CHAT CARDS","SHORES SCORES SCORED",
    "On [rocky/sandy/distant] ~ we checked the [match/final/live] ~. Our [keeper/captain/goalie] had ~!",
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
  "The ~ had parking ~ for a thousand guests but only three ~ to sit.",
  "PACE PLACE PACES SIN CUBS CLUB STEM TEAM ACES LACE RACE MACE SPACE FACE"],
 ["WIN GLOW COAST CARTS","ROWING TOWING SWINGS",
  "We gave up ~ and tried ~ the boat past the playground ~.",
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
function makeBoard(row,id,clueId=id){
 const [setup,answers,story]=row
 const [start,...base]=setup.split(' ')
 return {id,start,floors:base,story:expand(story,0),targets:answers.split(' '),dictionary,definitions:meanings[clueId]}
}
// Definitions follow the answers in each story, then the three practice games.
const meanings=[
  ["Colors in an artist’s kit","Tracks left by paws","A short burst of speed"],
  ["Living things grown from seeds","Winged aircraft","A world orbiting a star"],
  ["What we rack when we think hard","Engines pulling cars on rails","Pressure that tests a limit"],
  ["The person at the wheel","Steered a vehicle, after “had”","People who explore underwater"],
  ["A king’s son","Amounts on the tags","Set a selling value for"],
  ["Women getting married","People in saddles","A crossing over water"],
  ["Thick cuts of meat","A small flowing body of water","An unbroken run of wins"],
  ["Affections, or a red card suit","Players who break the rules","Rankings of top performers"],
  ["Fashionable right now","Mixes ingredients together","Fashions many people follow"],
  ["A guardian of a park","Chains of mountains","Separate legs of a trip"],
  ["Physical stuff that has mass","Bring into existence","A bowl left by an impact"],
  ["Shining like the inside of a shell","Gems made by oysters","Long weapons with pointed tips"],
  ["Stories you see in your sleep","Serious plays or shows","Attractive in a romantic way"],
  ["Edges of land by water","Point totals in games","Put the ball in the net"],
  ["Small market booths","Low land between hills","Metals mixed together"],
  ["Wooden shipping boxes","Flat dishes for food","Build something new"],
  ["The color between red and yellow","Chains of mountains","Platforms for performers"],
  ["Someone who works with words","Puts pen to paper","A control for turning on a light"],
  ["A quick look","A hypnotic state","Follows an outline"],
  ["Used together","Cut a shape out of something","Gave someone a fright"],
  ["Made goals","Left no choice for","Shops that sell goods"],
  ["Visitors from another planet","Sheets and pillowcases","Joined together"],
  ["Devices that weigh things","Thick wires","Flat work surfaces with legs"],
  ["People eating out","The evening meal","Removing water from something"],
  ["Perspires","Eats a lavish meal","Breaks the rules to win"],
  ["Reached the same decision","Grooves that grip the road","Different kinds of baked loaves"],
  ["A main food in a diet","Large marine mammals","Overlapping plates on fish"],
  ["On the ship","Hair on chins","Makers’ labels"],
  ["Makes small adjustments to","A short preview","Cuts of beef"],
  ["Gives off hot vapor","A narrow flowing river","Large cutting scissors"],
  ["Applies color with a brush","Wide stretches of flat land","Sections of a mural"],
  ["Once every twelve months","Long pointed shoots","Large cutting scissors"],
  ["People who look after others","Seats with backs","In short supply"],
  ["Musicians who play pipes","Pointed tops of towers","Backbones"],
  ["Women getting married","People in saddles","Fast rough parts of a river"],
  ["Angry and intense","People who play unfairly","Diagrams displaying results"],
  ["Marks awarded in a test","Retail shops","Strengths combined in a team"],
  ["A fine strand used to sew","Patterns on tires","Types of dogs"],
  ["Indicates with a finger","Large flat grasslands","Prickles on a cactus"],
  ["Names on packages","Kinds of baked loaves","Flat pieces of wood"],
  ["Nobles below viscounts","Hair on chins","Groups that govern"],
  ["Striped big cats","Devices that count down","Wood for building"],
  ["Gives off hot vapor","Takes without permission","A small river"],
  ["Linked cars on rails","Chains of peaks","Funds awarded for a project"],
  ["Flat sections of a roof","Living things with roots","A world in space"],
  ["Set at intervals","Put in position","Tiny amounts"],
  ["Gains a new skill","Hair on chins","Long pointed weapons"],
  ["People who look after others","Used together","Gave someone a fright"],
  ["Directions of change","Parts of a whole split into ten","More anxious"],
  ["People who break the rules","Maps for sailors","Edges of land along the sea"],
  ["Small lucky trinkets","Seats with backs","Displays of rankings"],
  ["Visitors from space","Connected together","Large passenger ships"],
  ["Mixes together","Kinds of loaves","Raises animals for offspring"],
  ["Plant prickles","Sharp pointed rods","Seasonings such as cinnamon"],
  ["Ingenious","Bars that pivot","Things that happen"],
  ["Swears aloud","Bends around","Bent into an arc"],
  ["Sticks down with glue","Soft in color","Only to some extent"],
  ["Hurts sharply","Stitching with a needle","Thin cord"],
  ["Types of loaves","To another country","Fine strand for stitching"],
  ["Paddled a narrow boat","Removes the dirt from","Boats propelled with paddles"],
  ["A touchscreen computer","Wires that carry power","Furniture with flat tops"],
  ["Trees tapped for syrup","A home for horses","Furniture used for meals"],
  ["A royal residence","Empty parking spots","Available seats"],
  ["Using oars","Pulling something along","Seats hanging from chains"],
  ["Takes a shot at the basket","Yells in excitement","Trousers ending above the knee"]
]
const buildings=stories.map((row,id)=>makeBoard(row,id))
const practiceBoards=practiceStories.map((row,id)=>makeBoard(row,id,62+id))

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

// Extended daily library. Each bracket supplies interchangeable details within the same scene.
// Keep the original two launch weeks in order so existing daily saves remain valid.
const additions = [
 ["ALL THEY POETS SEVEN","STALLS VALLEY ALLOYS","Metalworkers set up ~ in the ~ to sell their new ~.","HEY THE POET PETS POTS EVEN SEEN TALL STALL ALLY ALLOY ALLEY"],
 ["ATE LEARN CAMP SEAT","CRATES PLATES CREATE","We stacked [two/four/five] ~ and [tin/paper] ~ to ~ a [robot/rocket/castle].","LEAN EARN AMP CAM EAT SAT RATE CRATE LATE PLATE"],
 ["AGE SPORT TOWN COAST","ORANGE RANGES STAGES","The [sky/sun] glowed ~ over [two/three] mountain ~ as the [festival/concert/fair] ~ lit up.","SPOT PORT TOW OWN COAT CAST RAGE RANGE SAGE STAGE"],
 ["WIT SHORE CARE SPORT","WRITER WRITES SWITCH","A [travel/mystery/comic] ~ ~ by a lamp with a [stuck/broken] ~ in [Rome/Paris].","SHOE SORE CAR ARE PORT SPOT WRIT WRITE WITH WITCH"],
 ["ACE LEARN TOWN WINGS","GLANCE TRANCE TRACES","One ~ puts [Jo/Max/Lee] in a ~ as the hypnotist ~ a [circle/spiral/star] in the air.","LEAN EARN OWN TOW WING WIGS WINS RACE TRACE LACE LANCE"],
 ["ARE CHAT CARDS LIVED","SHARED CARVED SCARED","We ~ a [tent/cabin], ~ a [mask/pumpkin] and ~ the [guide/campers/chef].","HAT CAT CARS CARD LIED LIVE CARE CARED SCARE HARE SHARE"],
 ["ORE FACTS CARTS CARDS","SCORED FORCED STORES","[Mia/Jo/Ava/Liz/Kim] ~ twice and ~ sports ~ to restock her jersey.","FATS ACTS FACT CART ARTS CARS CARD CORE SCORE FORE FORCE SORE STORE"],
 ["LIE BINDS ALONE SKIN","ALIENS LINENS LINKED","Three ~ tied bed ~ together and ~ their ships.","BIND BIDS BINS ALOE LONE SKI KIN SIN LIES LINES LIEN ALIEN LIED LINED"],
 ["ALE BLOGS CART BEARS","SCALES CABLES TABLES","The [shop/lab] keeps [two/four] ~ with [long/red/blue] ~ on sturdy ~.","BLOG LOGS ART CAR BEAR EARS SALE SCALE ABLE CABLE ALES TALES"],
 ["DIN HUGE YEAR RANTS","DINERS DINNER DRYING","The last ~ finished ~ as I was ~ the plates.","HUG HUE YEA EAR RANT ANTS RATS DINE DINER DING DYING"],
 ["EAT HOURS FACTS SWING","SWEATS FEASTS CHEATS","[Jo/Kai/Max] ~ during the [race/match], ~ after it and ~ at the [weigh-in/rematch].","HOUR OURS ACTS FACT FATS WING SING EAST FEAST EATS SEATS HEAT CHEAT"],
 ["RED BEARS GRAIN SEAT","AGREED TREADS BREADS","We ~ to check the tire ~ before delivering the [rye/oat] ~.","BEAR EARS BARS GRIN RAIN SEA EAT SET REDS READS BRED BREAD REED GREED"],
 ["ALE HITS SWING CAMPS","STAPLE WHALES SCALES","[Krill/Squid/Fish] are a ~ for some ~, even though these mammals lack ~.","HIS ITS HIT WING SING CAMS CAMP AMPS TALE STALE HALE WHALE ALES SALES"],
 ["BAD BORNE COAST HEARD","ABOARD BEARDS BRANDS","The sailors ~ had [long/white/grey] ~ and wore [matching/rival] [boot/coat/hat] ~.","BORN BONE BORE COAT CAST HEAD HERD BEAD BEADS BARD BOARD BAND BANDS"],
 ["TEA SKIN WEARS SPORT","TWEAKS TEASER STEAKS","[Jo/Lee/Mia] ~ the [movie/show] ~ to hide the [burnt/raw/missing] ~.","SIN KIN EARS WARS WEAR PORT SPOT TEAK TWEAK TEAS TEASE STEAK"],
 ["SEA CHAMP CART SPORT","STEAMS STREAM SHEARS","[Soup/Rice/Tea] ~ beside the ~ where [Dad/Gran] rinses the [kitchen/garden] ~.","CAMP CHAP CAT CAR PORT SPOT SHEA SHEAR SEAM STEAM"],
 ["PAN SEAT LINKS SAID","PAINTS PLAINS PANELS","[Jo/Lee/Mia] ~ the [grassy/dry] ~ across [two/three/five] wooden ~.","SEA EAT SAT LINK INKS SAD AID PANT PANTS PANS PLANS PANE PANEL"],
 ["EAR PLUSH YEARS WAYS","YEARLY SPEARS SHEARS","[My/Our/Her] ~ job is to cut [bamboo/asparagus] ~ with [garden/kitchen] ~.","PLUS PUSH LUSH YEAR EARS WAY WAS HEAR HEARS EARL EARLY PEAR SPEAR"],
 ["CAR HOURS LIED CARTS","CARERS CHAIRS SCARCE","[Two/Three/Four] ~ brought folding ~ because seats were ~ at the [clinic/hall/park].","HOUR OURS LID LED CATS ARTS CART CARS CARES SCAR SCARE CHAR CHAIR"],
 ["PIE PANTS LIST SPORT","PIPERS SPIRES SPINES","[Two/Three/Five] ~ played below the [tall/twin] ~, sending chills down [our/their] ~.","ANTS PATS PANT LIT SPOT PORT PIPE PIPES PINE PINES PIES SPIES"],
 ["RID LEAST SPORT BLOGS","BRIDES RIDERS RAPIDS","The ~ and [two/three] other ~ led their [ponies/horses/mules] past the [roaring/foaming] ~.","LAST LEST PORT SPOT SORT LOGS BLOG RIDE RIDES RIDER RAID RAPID"],
 ["HAT HEART DICE SEAT","HEATED CHEATS CHARTS","The [debate/argument] got ~ when [two/three/four] ~ [swapped/altered] the score ~.","HART HEAT ICE DIE SAT EAT HATE HATED CHEAT CHART"],
 ["ORE FACTS CARTS LIST","SCORES STORES FORCES","[Low/Poor/Falling] safety ~ made [two/three/four/five] ~ join ~ to fix the problem.","FATS ACTS FACT CART ARTS CARS LIT CORE CORES FORE FORCE SORE STORE"],
 ["RED BEAST SEAT HITS","THREAD TREADS BREEDS","[Blue/Gold] ~ caught in tire ~ led us to a show for [rare/small/local] dog ~.","BEAT EAST BEST SET SAT SEA HIS HIT ITS REDS READS BRED BREED READ TREAD"],
 ["PIN SEAT POETS LINKS","POINTS PLAINS SPINES","[Our/My/Her] guide ~ across the [dry/open] ~ to cacti with [long/sharp] ~.","EAT SET SEA POTS POET PETS LINK INKS PINS PINES PAIN PAINS PINT POINT"],
 ["BAD BORNE COAST SPORT","BRANDS BREADS BOARDS","[Two/Four/Three] ~ of [rye/oat] ~ sat on [oak/pine] cutting ~.","BORN BORE BONE COAT CAST SPOT PORT BEAD BEADS BAND BANDS BARD BOARD"],
 ["BAR BINDS POET CARDS","BARONS BEARDS BOARDS","[Two/Four] ~ with [long/grey/red] ~ sat on [school/town] ~.","BIND BIDS BINS POT PET CARS CARD BARS BEARS BARN BARON BARD BOARD"],
 ["TIE MART GRAIN BLOGS","TIGERS TIMERS TIMBER","[Two/Three/Four] ~ fled when the [two/three] ~ rang by the [stack/pile] of ~.","ART MAT GAIN RAIN BLOG LOGS TIME TIMER TIER TIGER"],
 ["TEA LAMPS TIMES SPORT","STEAMS STEALS STREAM","[Rice/Soup/Tea] ~ as a [fox/crow] ~ my [lunch/snack] by the ~.","LAMP AMPS LAPS TIES TIME PORT SPOT TEAS TEAMS TEAL STEAL TEAM STEAM"],
 ["RAN GRAIN SEAT HATS","TRAINS RANGES GRANTS","[Two/Four/Six] ~ cross [two/three] mountain ~ thanks to [new/local] rail ~.","GRAN RAIN EAT SAT SEA HAS HAT RAINS RANG RANGE GRANT"],
 ["PAN SEAT LEAST TONES","PANELS PLANTS PLANET","[Solar/Glass] ~ keep the [new/young] ~ warm on a [cold/tiny/distant] ~.","SAT SEA EAT EAST TONE TONS ONES PANE PANEL PANT PLANT PANS PLANS"],
 ["ACE PLAYS SPORT TEND","SPACED PLACED TRACES","I ~ the [cups/pots] evenly and ~ ~ of [dye/ink/paint] in each.","LAYS PLAY PAYS PORT SPOT SORT TEN END PACE SPACE ACES RACES LACE PLACE"],
 ["EAR PANTS BOWLS CARDS","LEARNS BEARDS SPEARS","[Jo/Max/Lee] ~ to draw [long/curly] ~ and [gold/silver] ~ for a Viking comic.","PANT PATS ANTS OWLS BOWS BOWL CARS CARD EARS BEARS EARN LEARN PEAR SPEAR"],
 ["ARE CHAT LIST HEARD","CARERS SHARED SCARED","[Two/Three/Four] ~ ~ a [taxi/tent] and ~ [me/us] with ghost stories.","HAT CAT LIT HEAD HEAR CARE CARES SCARE HARE SHARE"],
 ["TEN TENDS SEAT SHORE","TRENDS TENTHS TENSER","[Sales/Price/Market] ~ shifted by [two/three/four/five] ~ and the room grew ~.","TEND ENDS TENS SAT EAT SHOE SORE TENSE TENT TENTS TENDS"],
 ["CAT SPORT HOURS POETS","CHEATS CHARTS COASTS","[Two/Three/Four] ~ copied [old/rare] ~ of [rugged/distant] ~ for a map contest.","PORT SPOT HOUR OURS PETS POTS POET CAST CASTS CATS CHATS CART CHART"],
 ["CAR HITS CHAMP SAID","CHARMS CHAIRS CHARTS","[Gold/Silver] ~ on [two/three/four] ~ marked the winners on the [class/team] ~.","ITS HIT HIS CHAP CAMP AID SAD CHAR CHARM CARS CHARS CART CHART"],
 ["LIE SKIN HEARD SAND","ALIENS LINKED LINERS","[Two/Three/Four] ~ ~ the [ocean/luxury] ~ with a [rope/chain].","SKI SIN HEAD HERD HEAR AND SAD LINE LINER LIEN ALIEN LIKE LIKED"],
 ["BED RANTS LEAST SPORT","BLENDS BREADS BREEDS","[Dad/Gran/Mum] ~ [two/three] flours for ~ and ~ [hens/ducks] for eggs.","RANT RATS ANTS LEST EAST LAST SPOT PORT BEDS BEADS BEND BLEND BRED BREED"],
 ["PIE SKIN LIST SCORE","SPINES SPIKES SPICES","~ on [cacti/thistles] and [iron/wooden/steel] ~ guard the [merchant’s/trader’s] ~.","SKI SIN KIN LIT CORE SORE PINE PINES PIKE SPIKE PIES SPIES"],
 ["EVE DRAWN PLANT SCORE","CLEVER LEVERS EVENTS","A ~ pull on [two/three/four] ~ set off a [chain/series] of [odd/wild] ~.","DAWN DRAW PANT PLAN CORE SORE EVER LEVER EVEN EVENT"],
 ["CUE YEAR SEVEN CARDS","CURSES CURVES CURVED","[Dad/Gran/Mum] ~ as the [road/trail] ~ past a ~ [wall/fence].","YEA EVEN SEEN CARD CARS CURE CURSE CURVE"],
 ["PAT SPORT EVERY LINKS","PASTES PASTEL PARTLY","[Jo/Lee/Max] ~ a ~ [sun/moon] over a ~ [torn/faded] map.","PORT SPOT VERY EVER LINK INKS PAST PASTE PART PARTY"],
 ["SIN SIGN TOWNS HEART","STINGS SEWING STRING","[My/Her/His] thumb ~ after [hours/a day] of ~ [red/gold] ~ onto hats.","SIN TOWN TONS OWNS HEAR HART HEAT SING SINGS SWING STING"],
 ["RAD POET TABLE HEARS","BREADS ABROAD THREAD","[Dad/Mum/Gran] sent [rye/oat] ~ ~ tied with [red/gold] ~.","POT PET TALE ABLE HEAR HERS EARS READ BREAD ROAD BROAD TREAD"],
 ["CAN LEAST POET CARDS","CANOED CLEANS CANOES","[Jo/Lee/Max] ~ [here/home] and now ~ [two/three/four] ~ a day.","LAST EAST PET POT CARD CARS CANE CANOE CLAN CLEAN"],
 ["ALE BRING CART SEAT","TABLET CABLES TABLES","[My/Our/Her] ~ charges through [two/three] ~ under the [oak/pine] ~.","RING CAR ART SEA EAT ABLE TABLE CABLE"],
 ["ALE TIMES PANTS BLOGS","MAPLES STABLE TABLES","[Two/Three/Four] ~ shade the [red/old] ~ and [picnic/garden] ~.","TIES TIME ANTS PANS BLOG LOGS MALE MAPLE SALE STALE ALES TALES"]
]
function expand(template,round){
 return template.replace(/\[([^\]]+)\]/g,(_,group)=>{
  const choices=group.split('/')
  const token=choices[round%choices.length]
  round=Math.floor(round/choices.length)
  return token
 })
}
const extraDictionary=new Set([...dictionary,...additions.flatMap(([s,t,_,w])=>(s+' '+t+' '+w).split(' '))])
const extended=additions.map((row,i)=>({...makeBoard(row,i+buildings.length),dictionary:extraDictionary}))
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
  const story=expand((b.id<buildings.length?stories[b.id]:additions[b.id-buildings.length])[2],round)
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
