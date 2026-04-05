/* ════════════════════════════════════════════════════════
   TYPERIFT  —  game.js
   ════════════════════════════════════════════════════════ */

// ── Stars Background ─────────────────────────────────────
const canvas = document.getElementById('stars-canvas');
const ctx    = canvas.getContext('2d');
let stars    = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initStars() {
  stars = [];
  for (let i = 0; i < 120; i++) {
    stars.push({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 1.4 + 0.3,
      a:  Math.random(),
      da: (Math.random() - 0.5) * 0.005
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    s.a = Math.max(0.1, Math.min(1, s.a + s.da));
    if (s.a <= 0.1 || s.a >= 1) s.da *= -1;
    ctx.globalAlpha = s.a;
    ctx.fillStyle   = '#ffffff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawStars);
}

resizeCanvas();
initStars();
drawStars();
window.addEventListener('resize', () => { resizeCanvas(); initStars(); });

// ── Word List ─────────────────────────────────────────────
const WORDS = [
  // 2-letter
  "am","an","as","at","be","by","do","go","he","hi","if","in","is","it",
  "me","my","no","of","on","or","ox","so","to","up","us","we",
  // 3-letter
  "ace","age","ago","aid","aim","air","ale","ant","ape","arc","arm","art",
  "ash","ask","awe","axe","bay","bed","big","bit","bow","box","bug","bun",
  "bus","but","buy","cab","can","cap","cat","cob","cod","cop","cot","cow",
  "cry","cub","cup","cut","dab","dad","dam","den","dew","did","dig","dim",
  "dip","dog","dot","dry","dub","dug","dye","ear","eat","egg","ego","elf",
  "elm","end","era","eve","ewe","eye","fan","far","fat","fee","few","fig",
  "fin","fit","fix","fly","fog","for","fox","fry","fun","fur","gap","gas",
  "gel","gem","get","god","got","gum","gun","gut","gym","had","ham","has",
  "hat","hay","hem","hen","her","him","hip","hit","hog","hop","hot","how",
  "hub","hug","hum","hut","ice","ill","imp","ink","inn","ion","ivy","jab",
  "jag","jam","jar","jaw","jet","job","jog","joy","jug","jut","keg","key",
  "kid","kit","lab","lag","lap","law","lax","lay","leg","let","lid","lip",
  "lit","log","lot","low","mad","map","mat","men","met","mix","mob","mop",
  "mud","mug","nap","net","nip","nod","nor","now","nun","oak","oar","odd",
  "off","old","one","opt","orb","our","out","own","pad","pal","pan","pat",
  "paw","pay","pea","peg","pen","pet","pie","pig","pin","pit","pod","pop",
  "pot","pow","pro","pub","pun","pup","put","rag","ram","ran","rap","rat",
  "raw","ray","red","ref","rep","rib","rid","rig","rim","rip","rob","rod",
  "rot","row","rub","rug","rum","run","rut","sad","sag","sap","sat","saw",
  "say","set","sew","she","shy","sin","sip","sir","sit","six","ski","sky",
  "sly","sob","son","sow","spa","spy","sub","sue","sum","sun","tab","tan",
  "tap","tar","tax","ten","the","thy","tie","tin","tip","toe","ton","too",
  "top","toy","try","tub","tug","two","urn","use","van","vat","via","vim",
  "vow","war","was","wax","web","wed","wet","who","why","wig","win","wit",
  "woe","wok","won","woo","yam","yap","yew","you","zap","zen","zig","zip","zoo",
  // 4-letter
  "able","acid","aged","also","arch","area","army","aunt","away","axis",
  "back","bail","bait","bake","bald","bale","ball","band","bane","bang",
  "bank","bare","bark","barn","base","bash","bath","bead","beam","bean",
  "bear","beat","beef","been","bell","belt","bend","bile","bill","bind",
  "bird","bite","blot","blow","blue","blur","boil","bold","bolt","bond",
  "bone","boom","boot","bore","born","boss","both","brew","brow","buck",
  "bulk","bull","bump","bunk","burn","bush","cage","cake","calf","call",
  "calm","came","camp","cane","cape","card","care","cart","cash","cast",
  "cave","cell","cent","chin","chip","chop","clam","clap","claw","clay",
  "clip","clog","club","clue","coal","coat","code","coil","coin","cold",
  "comb","come","cone","cook","cope","cord","core","cork","corn","cost",
  "cozy","crab","crew","crop","crow","cube","curb","cure","curl","damp",
  "dare","dark","dart","dash","data","date","dawn","daze","dead","deal",
  "dean","dear","deck","deed","deep","deer","deft","dent","deny","dial",
  "diet","dill","dime","dine","dire","dirt","disk","dive","dock","dome",
  "done","doom","door","dose","dove","down","drag","draw","drip","drop",
  "drug","drum","dual","duke","dull","dumb","dump","dune","dusk","duty",
  "each","earl","earn","ease","east","edge","emit","even","exam","face",
  "fact","fade","fail","fair","fake","fame","farm","fast","fate","fawn",
  "feel","fell","felt","fend","fern","file","fill","film","find","fine",
  "fire","firm","fist","five","flag","flat","flaw","flea","fled","flew",
  "flex","flip","flow","foam","foil","fold","folk","fond","font","fool",
  "ford","fore","fork","foul","four","free","frog","from","fuel","full",
  "fume","fund","fuse","fuzz","gain","gale","gall","gash","gate","gave",
  "gaze","gear","gene","gild","gill","gird","girl","give","glee","glen",
  "glow","glue","glum","gnat","gold","golf","gone","gore","gown","grab",
  "gram","gray","grew","grid","grim","grin","grip","grit","grow","grub",
  "gulf","gull","gulp","guru","gust","hack","hail","hair","hale","half",
  "hall","halt","hand","hang","hard","hare","harm","harp","hash","haul",
  "have","hawk","haze","head","heal","heap","hear","heat","heel","heft",
  "held","helm","help","hemp","herd","here","hers","hike","hill","hint",
  "hire","hive","hoax","hold","hole","home","hood","hoof","hook","horn",
  "hose","host","hour","huge","hulk","hull","hump","hung","hunt","hurl",
  "hymn","icon","idea","idle","inch","info","into","iris","iron","itch",
  "item","jade","jail","jest","jolt","junk","just","keen","keep","kelp",
  "kilt","kind","king","knew","knit","knob","knot","know","lack","laid",
  "lame","lamp","land","lane","lard","lark","lash","last","late","laud",
  "lava","lawn","lead","lean","leap","lend","lens","lest","lick","lied",
  "lien","life","lift","like","limb","lime","line","link","lion","list",
  "live","load","loam","lock","loft","loin","lone","long","loom","loop",
  "lore","love","luck","lull","lure","lurk","lust","lute","mace","made",
  "maid","mail","main","make","male","malt","mane","many","mare","mark",
  "mast","mate","maze","meal","mean","meat","melt","memo","mend","mere",
  "mesh","mild","milk","mill","mime","mind","mine","mint","mist","moan",
  "mode","mole","monk","mood","moon","moor","more","moss","most","moth",
  "move","much","mule","muse","must","mute","myth","nail","name","nave",
  "navy","near","neat","neck","need","newt","next","nice","nine","node",
  "none","norm","nose","note","noun","nude","null","numb","oath","obey",
  "omen","once","only","open","oral","oval","oven","over","pace","pack",
  "page","pain","pair","pant","park","part","pass","past","path","peak",
  "peat","peck","peel","peer","pelt","perk","pick","pile","pine","pink",
  "pipe","plan","plod","plot","plow","ploy","plug","plum","plus","poem",
  "poet","pole","poll","pond","pool","pore","pork","port","pose","post",
  "pour","prey","prod","prop","pull","pulp","pump","pure","push","rack",
  "rage","raid","rail","rain","rake","ramp","rang","rank","rant","rare",
  "rash","rate","read","real","reap","reel","rely","rend","rent","rest",
  "rice","rich","ride","rife","rift","ring","rink","riot","rise","risk",
  "roam","roar","robe","rock","rode","role","romp","roof","room","root",
  "rope","rose","rove","ruin","rule","ruse","rush","rust","safe","sage",
  "sail","sake","sale","salt","same","sand","sane","sang","sank","save",
  "scam","scan","scar","seam","seat","sect","seed","seem","self","sell",
  "sent","shed","shin","ship","shoe","shop","shot","show","shun","shut",
  "sick","side","sigh","sign","silk","sill","sing","sink","site","size",
  "skid","skin","skip","slab","slam","slap","slim","slip","slot","slow",
  "slug","slum","smug","snap","snob","snow","soak","soar","sock","soft",
  "soil","sole","song","soot","sore","sort","soul","span","spin","spit",
  "spot","star","stay","stem","step","stew","stop","stub","stud","such",
  "suit","sulk","sung","sunk","swap","swat","sway","swim","tale","tall",
  "tame","tang","taut","teak","teal","tell","tend","tent","term","than",
  "that","them","then","they","thin","this","thud","thus","tide","tidy",
  "tile","till","time","tint","tire","toad","told","toll","tomb","tone",
  "tool","torn","tote","tray","trek","trim","trio","true","tuck","tuft",
  "tusk","twin","type","ugly","undo","unit","upon","urge","used","vale",
  "vane","vary","vast","veil","vein","very","vest","veto","vibe","view",
  "vile","vine","vise","void","vote","wade","wage","wake","wane","ward",
  "warm","warp","wary","wave","weak","weed","week","weld","well","welt",
  "went","wept","west","whim","whip","wide","wild","will","wilt","wily",
  "wind","wine","wing","wink","wire","wise","wish","wisp","woke","wolf",
  "wood","word","wore","worm","worn","wren","writ","yank","yard","yarn",
  "yell","your","zeal","zero","zest","zinc","zone","zoom",
  // 5-letter
  "abide","abort","above","abuse","acorn","acute","adept","admit","adopt",
  "adult","after","again","agent","agile","agony","agree","ahead","aisle",
  "alarm","album","alert","alien","align","alley","allow","alone","along",
  "aloof","altar","amber","ample","angel","anger","angle","angry","ankle",
  "apart","apple","apply","arena","argue","arise","array","arrow","aside",
  "atlas","attic","audio","avoid","awake","award","awful","azure","badge",
  "basic","basin","basis","batch","beach","beard","beast","began","begin",
  "being","below","bench","black","blade","blame","bland","blank","blaze",
  "bleak","bleed","blend","bless","blind","block","blood","bloom","blown",
  "board","braid","brain","brake","brand","brave","bread","break","breed",
  "brick","brief","brine","brisk","broth","brown","brush","build","built",
  "bulge","bunch","burst","cadet","candy","carry","catch","cause","cedar",
  "chain","chalk","chaos","charm","chart","chase","cheap","check","cheek",
  "chess","chest","chief","child","chill","chime","clash","clasp","class",
  "clean","clear","clerk","click","cliff","cling","clock","clone","close",
  "cloth","cloud","coach","cobra","crack","craft","crash","crazy","cream",
  "creek","crest","crime","crisp","cross","crowd","crown","cruel","crush",
  "crust","cycle","daily","dance","death","debut","decoy","delay","depot",
  "depth","digit","disco","doubt","dough","draft","drain","drape","dream",
  "dress","drift","drink","drove","dwarf","early","earth","elite","ember",
  "empty","enemy","enjoy","enter","entry","equal","equip","erupt","essay",
  "event","every","exact","exist","extra","fable","fairy","faith","fancy",
  "feast","fetch","fever","fiber","field","fifth","fifty","fight","final",
  "first","fixed","flame","flank","flare","flash","flask","flock","flood",
  "floor","flora","flour","fluid","flute","focus","force","forge","forth",
  "forum","found","frame","frank","freak","fresh","front","froth","froze",
  "fruit","fully","funny","gauge","ghost","giant","given","gland","glare",
  "glass","glide","globe","gloom","gloss","going","grace","grade","grain",
  "grand","grant","grasp","grass","grave","graze","greed","greet","grind",
  "groan","gross","group","grove","growl","guard","guess","guest","guide",
  "guild","guile","gusto","habit","happy","harsh","hatch","haven","heart",
  "hence","herbs","heron","hoist","holly","honor","horse","hotel","hover",
  "human","humor","hurry","hyper","ideal","image","imply","index","indie",
  "infer","inner","input","intro","issue","ivory","jewel","joint","juice",
  "juicy","karma","kayak","knack","knife","kneel","known","label","lance",
  "large","laser","later","laugh","layer","learn","least","leave","ledge",
  "legal","lemon","level","light","limit","liner","liver","local","lodge",
  "logic","lotus","lower","loyal","lucky","lunar","lunch","magic","manor",
  "maple","marsh","match","mayor","medal","media","merge","merit","merry",
  "micro","might","minor","minus","mixed","model","money","month","moral",
  "motor","motto","mount","mouse","mouth","movie","music","naive","nasty",
  "nerve","never","night","ninja","noble","noise","north","notch","novel",
  "occur","ocean","offer","often","olive","onion","onset","opera","orbit",
  "order","other","otter","outer","ozone","paint","panel","panic","paper",
  "pasta","patch","pause","pearl","pedal","penny","perch","phase","phone",
  "photo","piano","piece","pilot","pixel","pizza","place","plain","plant",
  "plate","plaza","plead","pluck","plume","point","polar","porch","pouch",
  "power","price","pride","prime","print","prior","prism","probe","proud",
  "prove","prowl","pupil","purse","quest","queue","quick","quiet","quota",
  "quote","radar","radio","raise","rally","ranch","reach","realm","rebel",
  "refer","reign","relax","repay","reply","resin","rider","ridge","right",
  "rigid","risky","rival","river","rivet","robot","rocky","rough","round",
  "route","royal","rugby","ruler","rural","rusty","saint","salad","sauce",
  "scale","scope","score","scout","seize","sense","serve","seven","shade",
  "shaft","shake","shall","shame","shape","share","shark","sharp","shear",
  "sheep","shelf","shell","shift","shine","shore","short","shout","skill",
  "skull","slate","slave","sleep","slice","slide","slope","smart","smash",
  "smell","smile","smoke","snake","snarl","sneak","snore","solar","solid",
  "solve","space","spark","speak","speed","spend","spill","spine","spite",
  "split","spoke","spoon","spore","spray","squad","squat","stack","staff",
  "stage","stain","stale","stalk","stamp","stand","stare","stark","start",
  "state","steel","steep","steer","stern","sting","stone","stool","store",
  "storm","story","stout","stove","strap","straw","stray","strip","strut",
  "stuck","study","stump","stung","style","sugar","suite","sunny","super",
  "surge","swamp","swear","sweep","sweet","swept","swift","sword","syrup",
  "table","taboo","talon","teach","teeth","tense","tenth","theft","their",
  "theme","there","these","thick","thing","think","thorn","those","three",
  "threw","throw","tiger","tight","timer","title","today","token","tonic",
  "topic","torch","total","touch","tough","towel","tower","toxic","track",
  "trade","trail","train","trait","trash","trend","trial","tribe","trick",
  "troop","truck","truly","trust","truth","under","union","unity","until",
  "upper","upset","urban","usual","utter","vague","valid","valor","valve",
  "venue","verse","vigil","viral","visit","vital","vivid","vocal","voice",
  "waste","watch","water","weary","wedge","weigh","weird","whale","wheat",
  "wheel","where","which","while","whirl","white","whole","whose","widen",
  "wield","witch","witty","woman","women","world","worry","worth","would",
  "wound","wrath","write","wrong","yacht","yield","young","yours","youth",
  "zebra"
];

// ── Colors ────────────────────────────────────────────────
const COLORS = [
  '#00e5ff','#ff00aa','#ffd600','#00ff88',
  '#ff6d00','#b400ff','#ff1744','#40c4ff','#69ff47','#ff6e40'
];

// ── Difficulty Settings ───────────────────────────────────
const DIFF = {
  easy:   { speed: 18, spawnRate: 2400, wordLen: [2, 4] },
  normal: { speed: 12, spawnRate: 1700, wordLen: [2, 6] },
  hard:   { speed: 8,  spawnRate: 1200, wordLen: [3, 8] },
  insane: { speed: 5,  spawnRate: 800,  wordLen: [4, 12] }
};

// ── Game State ────────────────────────────────────────────
let gameActive    = false;
let score         = 0;
let combo         = 1;
let maxCombo      = 1;
let lives         = 5;
let level         = 1;
let wpm           = 0;
let timeLeft      = 60;
let totalDuration = 60;
let wordsBlasted  = 0;
let wordsTyped    = 0;
let wordsWrong    = 0;
let gameTimer     = null;
let spawnTimer    = null;
let activeWords   = [];     // { el, word, x, color, fallDist, duration, startTime }
let difficulty    = 'normal';
let gameStartTime = 0;

// ── DOM References ────────────────────────────────────────
const gameArea       = document.getElementById('game-area');
const typeInput      = document.getElementById('type-input');
const scoreEl        = document.getElementById('score-val');
const comboEl        = document.getElementById('combo-val');
const levelEl        = document.getElementById('level-val');
const wpmEl          = document.getElementById('wpm-val');
const livesEl        = document.getElementById('lives-val');
const timeEl         = document.getElementById('time-val');
const progBar        = document.getElementById('progress-bar');
const menuScreen     = document.getElementById('menu-screen');
const gameoverScreen = document.getElementById('gameover-screen');
const flash          = document.getElementById('flash');

// ── Helpers ───────────────────────────────────────────────
function rand(a, b)  { return Math.floor(Math.random() * (b - a + 1)) + a; }
function randColor() { return COLORS[rand(0, COLORS.length - 1)]; }
function pick(arr)   { return arr[rand(0, arr.length - 1)]; }

function getWordPool() {
  const [minL, maxL] = DIFF[difficulty].wordLen;
  return WORDS.filter(w => w.length >= minL && w.length <= maxL);
}

function flashScreen(color = 'rgba(0,229,255,0.1)') {
  flash.style.background = color;
  flash.classList.add('active');
  setTimeout(() => flash.classList.remove('active'), 150);
}

function spawnParticles(x, y, color) {
  for (let i = 0; i < 10; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${x}px;
      top:  ${y}px;
      background: ${color};
      --dx: ${rand(-60, 60)}px;
      --dy: ${rand(-60, 10)}px;
    `;
    gameArea.appendChild(p);
    setTimeout(() => p.remove(), 700);
  }
}

// ── Word Spawn ────────────────────────────────────────────
function spawnWord() {
  if (!gameActive) return;

  const pool = getWordPool();
  const word = pick(pool);
  if (activeWords.some(w => w.word === word)) return; // no duplicates

  const color       = randColor();
  const el          = document.createElement('div');
  el.className      = 'word';
  el.style.color    = color;
  el.innerHTML      = word.split('').map(c => `<span>${c}</span>`).join('');

  const areaW       = gameArea.offsetWidth;
  const areaH       = gameArea.offsetHeight;
  const x           = rand(10, areaW - 130);
  const spd         = DIFF[difficulty].speed - (level - 1) * 0.8;
  const actualSpeed = Math.max(4, spd);
  const fallDist    = areaH - 20;
  const duration    = (fallDist / actualSpeed) * 1000;

  el.style.left     = x + 'px';
  el.style.top      = '0px';
  el.style.setProperty('--fall-dist', fallDist + 'px');
  el.style.animationDuration       = duration + 'ms';
  el.style.animationTimingFunction = 'linear';

  gameArea.appendChild(el);

  const startTime = performance.now();
  const obj = { el, word, x, color, fallDist, duration, startTime };
  activeWords.push(obj);

  // Word reaches bottom → lose a life
  el.addEventListener('animationend', () => {
    if (!gameActive) return;
    if (activeWords.includes(obj)) {
      removeWord(obj);
      loseLife();
    }
  });
}

function removeWord(obj) {
  activeWords = activeWords.filter(w => w !== obj);
  if (obj.el.parentNode) obj.el.parentNode.removeChild(obj.el);
}

function getCurrentY(obj) {
  const elapsed  = performance.now() - obj.startTime;
  const progress = Math.min(elapsed / obj.duration, 1);
  return progress * obj.fallDist;
}

// ── Blast a Word ──────────────────────────────────────────
function blastWord(typed) {
  const lower = typed.toLowerCase().trim();
  if (!lower) return false;

  const match = activeWords.find(w => w.word === lower);
  if (!match) return false;

  const y = getCurrentY(match);
  spawnParticles(match.x + 30, y + 10, match.color);

  match.el.classList.add('matched');
  activeWords = activeWords.filter(w => w !== match);
  setTimeout(() => { if (match.el.parentNode) match.el.remove(); }, 400);

  wordsBlasted++;
  wordsTyped++;
  combo    = Math.min(combo + 1, 8);
  maxCombo = Math.max(maxCombo, combo);
  score   += match.word.length * 10 * combo;

  const elapsed = (Date.now() - gameStartTime) / 60000;
  wpm = elapsed > 0 ? Math.round(wordsTyped / elapsed) : 0;

  level = Math.floor(wordsBlasted / 10) + 1;

  updateHUD();
  flashScreen(match.color + '22');
  return true;
}

// ── Partial Highlight ─────────────────────────────────────
function highlightPartial(typed) {
  const lower = typed.toLowerCase();
  activeWords.forEach(obj => {
    const spans = obj.el.querySelectorAll('span');
    spans.forEach((sp, i) => {
      sp.style.color = (lower && obj.word.startsWith(lower) && i < lower.length)
        ? '#ffffff'
        : obj.color;
    });
  });
}

// ── Lives ─────────────────────────────────────────────────
function loseLife() {
  lives = Math.max(0, lives - 1);
  combo = 1;
  updateHUD();
  flashScreen('rgba(255,23,68,0.2)');
  if (lives <= 0) endGame();
}

// ── HUD Update ────────────────────────────────────────────
function updateHUD() {
  scoreEl.textContent = score;
  comboEl.textContent = 'x' + combo;
  levelEl.textContent = level;
  wpmEl.textContent   = wpm;
  livesEl.textContent = '♥'.repeat(lives) + '♡'.repeat(5 - lives);
  timeEl.textContent  = timeLeft;
  progBar.style.width = (timeLeft / totalDuration * 100) + '%';
}

// ── Start Game ────────────────────────────────────────────
function startGame() {
  score         = 0;
  combo         = 1;
  maxCombo      = 1;
  lives         = 5;
  level         = 1;
  wpm           = 0;
  wordsBlasted  = 0;
  wordsTyped    = 0;
  wordsWrong    = 0;
  activeWords   = [];
  gameArea.innerHTML = '';
  typeInput.value    = '';

  difficulty    = document.getElementById('difficulty-select').value;
  totalDuration = parseInt(document.getElementById('duration-select').value);
  timeLeft      = totalDuration;
  gameActive    = true;
  gameStartTime = Date.now();

  document.getElementById('hud').style.display               = 'flex';
  document.getElementById('progress-bar-wrap').style.display = 'block';
  document.getElementById('input-area').style.display        = 'flex';

  menuScreen.classList.add('hidden');
  gameoverScreen.classList.add('hidden');
  updateHUD();
  typeInput.focus();

  spawnWord();
  spawnTimer = setInterval(spawnWord, DIFF[difficulty].spawnRate);

  gameTimer = setInterval(() => {
    timeLeft--;
    updateHUD();
    if (timeLeft <= 0) endGame();
  }, 1000);
}

// ── End Game ──────────────────────────────────────────────
function endGame() {
  gameActive = false;
  clearInterval(gameTimer);
  clearInterval(spawnTimer);

  activeWords.forEach(w => { if (w.el.parentNode) w.el.remove(); });
  activeWords = [];

  document.getElementById('go-score').textContent = score;
  document.getElementById('go-words').textContent = wordsBlasted;
  document.getElementById('go-combo').textContent = 'x' + maxCombo;
  document.getElementById('go-wpm').textContent   = wpm;
  document.getElementById('go-wrong').textContent = wordsWrong;

  gameoverScreen.classList.remove('hidden');
}

// ── Input Handling ────────────────────────────────────────
typeInput.addEventListener('input', e => {
  if (!gameActive) return;
  highlightPartial(e.target.value);
});

typeInput.addEventListener('keydown', e => {
  if (!gameActive) return;
  if (e.key !== 'Enter') return;

  const typed   = typeInput.value;
  const success = blastWord(typed);

  if (success) {
    typeInput.value = '';
    highlightPartial('');
  } else if (typed.trim()) {
    wordsWrong++;
    typeInput.value = '';
    highlightPartial('');
    combo = Math.max(1, combo - 1);
    typeInput.classList.add('error');
    setTimeout(() => typeInput.classList.remove('error'), 400);
    updateHUD();
  }
});

// ── Buttons ───────────────────────────────────────────────
document.getElementById('start-btn').addEventListener('click', startGame);

document.getElementById('go-play-again').addEventListener('click', () => {
  gameoverScreen.classList.add('hidden');
  menuScreen.classList.remove('hidden');
});

// Keep input focused during gameplay
document.addEventListener('click', () => {
  if (gameActive) typeInput.focus();
});

// Hide HUD + input until game starts
document.getElementById('hud').style.display               = 'none';
document.getElementById('progress-bar-wrap').style.display = 'none';
document.getElementById('input-area').style.display        = 'none';
