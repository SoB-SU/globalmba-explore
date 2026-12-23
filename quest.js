/* GlobalMBA Quest — a low-poly 3D level map for GlobalMBA students.
   Levels follow the guide: Checklist (centre) → Before You Come → Arrival → Daily Life → Campus Map → Help → Final Quiz. */
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ======================= text ======================= */
const UI = {
  en: {
    title: 'GlobalMBA Quest', sub: 'Clear every island to get Taipei-ready',
    cleared: 'Levels cleared', stars: 'Stars', focus: 'Go to my level', reset: 'Start over',
    resetQ: 'Start over? Your stars and cleared levels will be erased.',
    level: 'Level {n}', locked: 'Locked', lockedMsg: 'Clear the level before to unlock this island.',
    brief: 'Mission briefing', briefSub: 'Read these first. Tap one to open the full guide.',
    start: 'Start the challenge', open: 'Open the full guide', close: 'Close',
    qOf: 'Question {n} of {t}', next: 'Next', finish: 'See my result', right: 'Correct!', wrong: 'Not quite.',
    passT: 'Level cleared!', failT: 'Almost there!', score: 'You got {c} of {t} right.',
    needs: 'You need {p} correct answers to clear this level.', retry: 'Try again', nextLvl: 'Next level', back: 'Back to the map',
    homeIntro: 'Welcome to Taipei! Boba will guide you around six islands. Each one teaches you something you need before and after you arrive. Every island is open, so explore them in any order: read the briefing, try the challenge and collect stars.',
    checklist: 'Your to-do list', route: 'Airport → campus route (Google Maps)', go: 'Let’s go!',
    finalIntro: 'The final challenge mixes questions from every island. Get {p} of {t} right to earn your certificate.',
    cert: 'Certificate', certT: 'Taipei-Ready Explorer', certB: 'has cleared every island of the GlobalMBA Quest at the School of Business, Soochow University.',
    certName: 'Your name', print: 'Print', allStars: 'Total stars',
    talk0: 'Hi, I’m Boba! Every island is open, tap any one to explore. The glowing one is a good next stop.', talkGo: 'Off we go!', talkLocked: 'That island is still locked. Clear the one before it first!',
    talkPass: 'Great job! The next island is open.', talkFail: 'No worries, read the briefing and try again!', talkDone: 'You cleared everything. You’re ready for Taipei!',
    hint: 'Drag to move · Scroll or pinch to zoom · Tap any island to explore',
    fail3d: 'The 3D map could not load on this device. You can still play every level from this list:',
    loading: 'Loading the islands…'
  },
  zh: {
    title: 'GlobalMBA 闖關島', sub: '闖過每一座島，準備好來台北',
    cleared: '已通關', stars: '星星', focus: '前往目前關卡', reset: '重新開始',
    resetQ: '確定要重新開始嗎？星星和通關紀錄都會清除。',
    level: '第 {n} 關', locked: '未解鎖', lockedMsg: '先通過前一關，才能解鎖這座島。',
    brief: '任務簡報', briefSub: '先看這些重點，點一下可以打開完整說明。',
    start: '開始挑戰', open: '打開完整說明', close: '關閉',
    qOf: '第 {n} 題／共 {t} 題', next: '下一題', finish: '看結果', right: '答對了！', wrong: '差一點！',
    passT: '過關！', failT: '再接再厲！', score: '答對 {c} 題，共 {t} 題。',
    needs: '答對 {p} 題才能過關。', retry: '再挑戰一次', nextLvl: '前往下一關', back: '回到地圖',
    homeIntro: '歡迎來到台北！貓咪 Boba 會帶你走過六座島，每座島都會教你來台灣前後需要知道的事。所有島嶼都已開放，可以依任何順序探索：先看任務簡報，再試試挑戰、收集星星。',
    checklist: '你的待辦清單', route: '機場到學校路線（Google 地圖）', go: '出發！',
    finalIntro: '最終挑戰會混合每座島的題目，答對 {p} 題（共 {t} 題）就能拿到結業證書。',
    cert: '結業證書', certT: '台北生活準備完成', certB: '已完成東吳大學商學院 GlobalMBA 闖關島的所有關卡。',
    certName: '你的名字', print: '列印', allStars: '星星總數',
    talk0: '嗨，我是 Boba！每座島都可以隨時點開探索，發光的那座是建議的下一站。', talkGo: '出發囉！', talkLocked: '這座島還沒解鎖，先通過前一關吧！',
    talkPass: '太棒了！下一座島已經開放。', talkFail: '沒關係，看看任務簡報再試一次！', talkDone: '全部通關！你已經準備好來台北了！',
    hint: '拖曳移動・滾輪或兩指縮放・點任何一座島開始探索',
    fail3d: '這台裝置無法載入 3D 地圖，你還是可以從下面的清單進入每一關：',
    loading: '島嶼載入中…'
  }
};
const L = () => (window.GMBA && window.GMBA.lang === 'zh') ? 'zh' : 'en';
const U = () => UI[L()];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);

/* ======================= levels ======================= */
const LEVELS = [
  { id: 'home', n: 0, c: '#c8102e', x: 0, z: 0, r: 3.6,
    en: { t: 'Checklist', tag: 'Your to-do list before you arrive' }, zh: { t: '待辦清單', tag: '出發前要完成的事' } },
  { id: 'before', n: 1, c: '#e8833a', x: -7.5, z: -7, r: 3, page: 'before.html', src: 'before',
    en: { t: 'Before You Come', tag: 'Visa, weather, plugs, SIM & bank',
      f: [['Visa', 'Make sure your visa-free stay covers your whole exchange period.', 'Visa'],
        ['Weather & Typhoons', 'Typhoon season runs roughly from July to October.', 'Weather & Typhoons'],
        ['Power & Plugs', '110V, 60Hz, with two-prong plugs like the U.S. and Canada.', 'Power & Plugs'],
        ['Mobile & Internet', 'Arrange your own eSIM or SIM card before you arrive.', 'Mobile & Internet'],
        ['Money & Banking', 'Bring some cash. Many small shops and night markets are cash only.', 'Money & Banking']] },
    zh: { t: '行前準備', tag: '簽證、天氣、插頭、SIM 卡與銀行',
      f: [['簽證', '確認免簽停留期限涵蓋整個交換期間。', '簽證'],
        ['天氣與颱風', '颱風季大約在 7 月到 10 月。', '天氣與颱風'],
        ['電壓與插頭', '110V、60Hz，雙平腳插頭，和美國、加拿大一樣。', '電壓與插頭'],
        ['手機與網路', '出發前自行準備 eSIM 或 SIM 卡。', '手機與網路'],
        ['金融相關資訊', '記得帶些現金，很多小店和夜市只收現金。', '金融相關資訊']] } },
  { id: 'arrival', n: 2, c: '#2a8fd6', x: 1.5, z: -14, r: 3, page: 'arrival.html', src: 'arrival',
    en: { t: 'Arrival', tag: 'From the airport to campus',
      f: [['Choose your way', 'Compare the MRT, airport bus and taxi from Taoyuan Airport.', 'Choose your way'],
        ['MRT', 'Airport MRT + Taipei Metro · About 50–65 min', 'MRT'],
        ['Airport Bus', 'About 60–90 min, depending on traffic', 'Airport Bus'],
        ['Taxi', 'About 40–60 min, longer in heavy traffic', 'Taxi']] },
    zh: { t: '抵達台灣', tag: '從機場到學校',
      f: [['選擇你的交通方式', '比較從桃園機場搭捷運、客運巴士和計程車。', '選擇你的交通方式'],
        ['捷運', '機場捷運＋台北捷運・約 50–65 分鐘', '捷運'],
        ['客運巴士', '約 60–90 分鐘，視交通狀況而定', '客運巴士'],
        ['計程車', '約 40–60 分鐘，塞車時會更久', '計程車']] } },
  { id: 'daily', n: 3, c: '#18a36b', x: 9, z: -21, r: 3, page: 'daily-life.html', src: 'daily',
    en: { t: 'Daily Life', tag: 'EasyCard, MRT, bus, YouBike',
      f: [['One card for everything', 'Your student ID card also works as an EasyCard, with the student fare.', 'One card for everything'],
        ['Taipei Metro (MRT)', 'How to ride the MRT around Taipei.', 'Taipei Metro (MRT)'],
        ['City Buses', 'Have the exact change ready. Drivers cannot give change.', 'City Buses'],
        ['YouBike (Public Bicycles)', 'Register first. Never rent a bike with its seat turned backward.', 'YouBike (Public Bicycles)']] },
    zh: { t: '日常生活', tag: '悠遊卡、捷運、公車、YouBike',
      f: [['一張卡走遍台北', '東吳學生證也可以當悠遊卡使用，享有學生票價。', '一張卡走遍台北'],
        ['台北捷運（MRT）', '在台北搭捷運的方法。', '台北捷運（MRT）'],
        ['公車', '付現金要準備剛好的零錢，司機無法找零。', '公車'],
        ['YouBike（公共自行車）', '先註冊會員；座椅轉向後方的車請不要租借。', 'YouBike（公共自行車）']] } },
  { id: 'campus', n: 4, c: '#7b4bb3', x: 2, z: -28.5, r: 3.2, page: 'map.html', src: 'map',
    en: { t: 'Campus Map', tag: 'Find your way around campus',
      f: [['How to Find a Classroom', 'Read the number as Building + Floor + Room number.', 'How to Find a Classroom'],
        ['School of Business office', 'Room 2126, 1F, Twanmoh Memorial Building (Second Building), Downtown Campus', 'School of Business, Soochow University'],
        ['Interactive Map', 'Switch between our two campuses and find nearby places.', 'Interactive Map'],
        ['Campus Building Maps', 'Floor plans of the Downtown and Waishuanghsi campuses.', 'Campus Building Maps']] },
    zh: { t: '校園地圖', tag: '在校園裡找到路',
      f: [['如何找到東吳大學的教室', '教室編號依照「大樓＋樓層＋教室號碼」閱讀。', '如何找到東吳大學的教室'],
        ['商學院辦公室', '城中校區鑄秋大樓（第二大樓）1 樓 2126 室', '東吳大學商學院'],
        ['互動地圖', '切換兩個校區，找到周邊地點。', '互動地圖'],
        ['校園平面圖', '城中校區與外雙溪校區的平面圖。', '校園平面圖']] } },
  { id: 'help', n: 5, c: '#d6336c', x: -7, z: -35, r: 3, page: 'help.html', src: 'help',
    en: { t: 'Help', tag: 'Emergency numbers, doctors, insurance',
      f: [['Emergency Contacts', '119 ambulance & fire, 110 police, and the Campus Security Center.', '#emergency'],
        ['Medical Services', 'Care on campus, and hospitals near both campuses.', '#medical'],
        ['Accident Insurance', 'How to make a claim. Claims take about one month.', '#insurance']] },
    zh: { t: '需要協助', tag: '緊急電話、就醫、保險',
      f: [['緊急聯絡', '救護車與消防 119、警察 110，以及校安中心。', '#emergency'],
        ['就醫資訊', '校內醫療服務，以及兩個校區附近的醫院。', '#medical'],
        ['意外保險', '如何申請理賠，理賠大約需要一個月。', '#insurance']] } },
  { id: 'quiz', n: 6, c: '#e0a400', x: 0.5, z: -42.5, r: 3.4, page: 'quiz.html', final: true,
    en: { t: 'Final Lighthouse', tag: 'The final challenge' }, zh: { t: '終點燈塔', tag: '最終挑戰' } }
];
// the Checklist island sits in the middle; the six topic islands form a ring around it
const RING = { x: 0, z: -13, r: 13 };
LEVELS.forEach((l, k) => { if (!k) { l.x = RING.x; l.z = RING.z; return; } const a = Math.PI / 2 + Math.PI / 6 + (k - 1) * Math.PI / 3; l.x = RING.x + Math.cos(a) * RING.r; l.z = RING.z + Math.sin(a) * RING.r; });
const BY = {}; LEVELS.forEach(l => { BY[l.id] = l; });
// roads: the outer ring first (so routes prefer it), then a spoke from the centre to every island
const LINKS = [];
for (let k = 1; k < LEVELS.length; k++) LINKS.push([k, k % (LEVELS.length - 1) + 1]);
for (let k = 1; k < LEVELS.length; k++) LINKS.push([0, k]);
const NEI = LEVELS.map(() => []); LINKS.forEach(([a, b]) => { NEI[a].push(b); NEI[b].push(a); });
const PLAY = LEVELS.filter(l => l.n > 0);

// extra questions so every island has at least three
const EXTRA = [
  { src: 'arrival', ans: 1,
    en: { q: 'About how long does the Airport MRT + Taipei Metro take from Taoyuan Airport to campus?', o: ['About 20–30 min', 'About 50–65 min', 'About 2 hours', 'About 3 hours'],
      x: 'The Airport MRT plus the Taipei Metro takes about 50–65 minutes.' },
    zh: { q: '從桃園機場搭機場捷運＋台北捷運到學校，大約要多久？', o: ['約 20–30 分鐘', '約 50–65 分鐘', '約 2 小時', '約 3 小時'],
      x: '機場捷運＋台北捷運約 50–65 分鐘。' } },
  { src: 'arrival', ans: 1,
    en: { q: 'About how long does a taxi from Taoyuan Airport to campus take?', o: ['About 10–15 min', 'About 40–60 min, longer in heavy traffic', 'About 2–3 hours', 'Taxis do not go to Taipei'],
      x: 'A taxi takes about 40–60 minutes, and longer in heavy traffic.' },
    zh: { q: '從桃園機場搭計程車到學校，大約要多久？', o: ['約 10–15 分鐘', '約 40–60 分鐘，塞車時更久', '約 2–3 小時', '計程車不能到台北'],
      x: '計程車約 40–60 分鐘，塞車時會更久。' } },
  { src: 'arrival', ans: 2,
    en: { q: 'Which way from the airport to campus usually takes the longest?', o: ['Taxi', 'Airport MRT + Taipei Metro', 'Airport bus'],
      x: 'The airport bus takes about 60–90 minutes, depending on traffic. The MRT takes about 50–65 minutes and a taxi about 40–60 minutes.' },
    zh: { q: '從機場到學校，哪一種方式通常最久？', o: ['計程車', '機場捷運＋台北捷運', '客運巴士'],
      x: '客運巴士約 60–90 分鐘，視交通狀況而定；捷運約 50–65 分鐘；計程車約 40–60 分鐘。' } },
  { src: 'daily', ans: 1,
    en: { q: 'You find a YouBike with its seat turned backward. What should you do?', o: ['Take it, it is the fastest one', 'Choose another bike, do not rent that one', 'Turn the seat around and ride', 'Ask the MRT staff to unlock it'],
      x: 'Never rent a bike with its seat turned backward. Choose another one. Remember to register as a member first.' },
    zh: { q: '你看到一台 YouBike 的座椅轉向後方，應該怎麼做？', o: ['租它，那台最快', '換一台，不要租那台', '把座椅轉回來就騎', '請捷運站人員幫忙解鎖'],
      x: '座椅轉向後方的車請不要租借，換一台就好。記得先註冊會員。' } },
  { src: 'map', ans: 1,
    en: { q: 'How do you read a classroom number at Soochow University?', o: ['Room + Floor + Building', 'Building + Floor + Room number', 'Floor + Building + Room', 'It is a random code'],
      x: 'Read the classroom number as Building + Floor + Room number.' },
    zh: { q: '東吳大學的教室編號要怎麼看？', o: ['教室＋樓層＋大樓', '大樓＋樓層＋教室號碼', '樓層＋大樓＋教室', '隨機編號'],
      x: '教室編號依照「大樓＋樓層＋教室號碼」閱讀。' } },
  { src: 'help', ans: 0,
    en: { q: 'Which number do you call for the police in Taiwan?', o: ['110', '119', '911', '112'],
      x: 'Call 110 for the police, and 119 for an ambulance or fire.' },
    zh: { q: '在台灣報警要打幾號？', o: ['110', '119', '911', '112'],
      x: '報警打 110，救護車與消防打 119。' } },
  { src: 'help', ans: 2,
    en: { q: 'About how long does an accident insurance claim take?', o: ['One day', 'About one week', 'About one month', 'About one year'],
      x: 'Accident insurance claims take about one month.' },
    zh: { q: '意外保險理賠大約需要多久？', o: ['一天', '約一週', '約一個月', '約一年'],
      x: '意外保險理賠大約需要一個月。' } }
];
const ALLQ = () => (window.GMBA_QUIZ || []).concat(EXTRA);
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function questionsFor(l) {
  if (l.final) return shuffle(ALLQ()).slice(0, 8);
  return shuffle(ALLQ().filter(q => q.src === l.src)).slice(0, 3);
}
const PASS = l => l.final ? 6 : 2;
function starsFor(l, c) {
  if (l.final) return c >= 8 ? 3 : c >= 7 ? 2 : c >= 6 ? 1 : 0;
  return c >= 2 ? c : 0;
}

/* checklist + route (same storage as the original guide) */
const CK_KEY = 'scu-gmba-checklist-v2';
const CK = [
  ['reg', 'Complete the Registration Form', '填寫註冊表單'],
  ['flight', 'Complete the Flight Information Form', '填寫班機資訊表單'],
  ['stay', 'Complete the Local Accommodation Form or Apply for the School Dormitory', '填寫校外住宿表單或申請學校宿舍'],
  ['sim', 'Buy a Taiwan SIM card or eSIM', '購買台灣 SIM 卡或 eSIM'],
  ['wa', 'Join the GlobalMBA WhatsApp group', '加入 GlobalMBA WhatsApp 群組'],
  ['cash', 'Prepare Taiwan dollars (TWD) in cash for Accident Insurance', '準備新台幣現金支付意外保險費']
];
const ROUTE = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent('33758桃園市大園區三石里航站南路9號') +
  '&destination=' + encodeURIComponent('100臺北市中正區建國里貴陽街一段56號') + '&travelmode=transit';

/* ======================= progress ======================= */
const KEY = 'gmba-quest-v1';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { stars: {} }; } catch (e) { return { stars: {} }; } }
function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
let S = load(); S.stars = S.stars || {};
const isCleared = id => id === 'home' ? !!S.home : S.stars[id] > 0;
function unlocked() { return true; } // every island is open: this is a guide book, not a locked game
function currentLevel() { for (const l of LEVELS) if (!isCleared(l.id)) return l; return LEVELS[LEVELS.length - 1]; }
const totalStars = () => PLAY.reduce((a, l) => a + (S.stars[l.id] || 0), 0);
const clearedCount = () => PLAY.filter(l => isCleared(l.id)).length;

/* ======================= DOM ======================= */
const $ = id => document.getElementById(id);
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ======================= 3D world ======================= */
const COL = {
  sky1: '#7cc6ef', sky2: '#d9f1fb', sea: '#2f9fd6', sand: '#f1d398', grass: '#86c45a', grass2: '#6fae4c', rock: '#8f8273', rock2: '#a99c8b',
  trunk: '#8a5a3a', leaf: '#4f9b4a', leaf2: '#6cb653', white: '#f7f7f2', brick: '#c45a3f', roof: '#6b3a30', glass: '#9fd3f0', navy: '#1f3b73'
};

/* ---------- art styles (preview switcher) ---------- */
const STYLES = ['poly', 'iso', 'clay', 'brick', 'ceramic', 'pixel'];
let STYLE = new URLSearchParams(location.search).get('style');
try { if (STYLE) localStorage.setItem('gmba-quest-style', STYLE); else STYLE = localStorage.getItem('gmba-quest-style'); } catch (e) {}
if (STYLES.indexOf(STYLE) < 0) STYLE = 'poly';
document.body.classList.add('st-' + STYLE);
const SMOOTH = STYLE === 'clay' || STYLE === 'ceramic';
const DIORAMA = { brick: 'square', ceramic: 'disc' }[STYLE] || null; // small world on a base instead of open sea
const FACET = { poly: 1, iso: 0, clay: 0.7, brick: 0, ceramic: 0.12, pixel: 0.7 }[STYLE];
Object.assign(COL, {
  iso: { sky1: '#eceae6', sky2: '#eceae6', sea: '#8fd3dc', grass: '#a3d18c', grass2: '#8cc277', sand: '#f2dcae', leaf: '#5aa56a', leaf2: '#7cbf6c', rock: '#b8aa98', rock2: '#cbbfae' },
  clay: { sky1: '#f2e3cf', sky2: '#efe0cb', sea: '#8cbfdc', grass: '#a2c47c', grass2: '#8fb46c', sand: '#e8cc9c', leaf: '#6e9d58', leaf2: '#8cb468', rock: '#a39383', rock2: '#b8a898', white: '#f3ece0' },
  brick: { sky1: '#d4e6f6', sky2: '#eef4fa', sea: '#1f6fd1', grass: '#4bb34b', grass2: '#3f9e3f', sand: '#e4cd9e', leaf: '#237841', leaf2: '#4bb34b', rock: '#a0a5a9', rock2: '#6b6e70', trunk: '#7c5032' },
  ceramic: { sky1: '#efe7dc', sky2: '#e3d6c4', sea: '#2f6fae', grass: '#7cb866', grass2: '#6aa856', sand: '#f0dcb4', leaf: '#3f8a52', leaf2: '#5ea860', rock: '#b9ab9b', rock2: '#d2c6b8', white: '#fbf8f2' },
  pixel: { sky1: '#4aa3ff', sky2: '#a6dcff', sea: '#2b6fd6', grass: '#5cc04a', grass2: '#46a63a', sand: '#f4d68a', leaf: '#2f8f3a', leaf2: '#55b947', rock: '#8a8a9a', rock2: '#a8a8b8' }
}[STYLE] || {});
// soft fingerprint-like bumps for the clay look
function clayTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256); const r = rnd(5);
  for (let i = 0; i < 2600; i++) { x.fillStyle = 'rgba(' + (r() > 0.5 ? '255,255,255' : '0,0,0') + ',' + (0.04 + r() * 0.06) + ')'; x.beginPath(); x.arc(r() * 256, r() * 256, 1 + r() * 4, 0, 7); x.fill(); }
  x.lineWidth = 1.2;
  for (let p = 0; p < 7; p++) {
    const cx = r() * 256, cy = r() * 256, a = r() * 3;
    for (let k = 3; k < 34; k += 3) for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) {
      x.strokeStyle = 'rgba(0,0,0,0.13)'; x.beginPath(); x.ellipse(cx + ox, cy + oy, k, k * 0.7, a, 0, Math.PI * 1.6); x.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const TOON = (() => { if (STYLE !== 'pixel') return null; const d = new Uint8Array([90, 170, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const CLAYTEX = STYLE === 'clay' ? clayTexture() : null;
function makeMat(color, extra) {
  extra = extra || {};
  const keep = {}; ['emissive', 'emissiveIntensity', 'side', 'transparent', 'opacity'].forEach(k => { if (k in extra) keep[k] = extra[k]; });
  if (STYLE === 'pixel') return new THREE.MeshToonMaterial(Object.assign({ color, gradientMap: TOON }, keep));
  if (STYLE === 'clay') return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.78, metalness: 0, flatShading: false, bumpMap: CLAYTEX, bumpScale: 3.5 }, keep));
  if (STYLE === 'ceramic') return new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, flatShading: false }, keep));
  if (STYLE === 'brick') return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.33, metalness: 0, flatShading: true }, keep));
  return new THREE.MeshStandardMaterial(Object.assign({ color, flatShading: true, roughness: 0.85, metalness: 0 }, extra));
}
// world-scale texture coordinates so clay bumps look the same size on every object
function posUV(geo) {
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); uv[i * 2] = (x * 0.9 + z * 0.6) * 0.45; uv[i * 2 + 1] = (y * 0.9 + z * 0.35 + x * 0.2) * 0.45; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
const mats = {};
function M(color, extra) {
  const k = color + (extra ? JSON.stringify(extra) : '');
  if (!mats[k]) mats[k] = makeMat(color, extra);
  return mats[k];
}
function rnd(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647, (s - 1) / 2147483646); }
// rough up a geometry so every face catches the light a bit differently
function facet(geo, amt, seed, keepTop) {
  amt *= FACET;
  geo = geo.clone(); geo.deleteAttribute('normal'); geo.deleteAttribute('uv');
  geo = mergeVertices(geo, 0.001);
  const p = geo.attributes.position, r = rnd(seed || 7);
  let top = -Infinity; if (keepTop) for (let i = 0; i < p.count; i++) top = Math.max(top, p.getY(i));
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), flat = keepTop && Math.abs(y - top) < 1e-3;
    p.setXYZ(i, p.getX(i) + (r() - 0.5) * amt, flat ? y + (r() - 0.5) * amt * 0.15 : y + (r() - 0.5) * amt * 0.6, p.getZ(i) + (r() - 0.5) * amt);
  }
  if (!SMOOTH) geo = geo.toNonIndexed();
  geo.computeVertexNormals();
  return geo;
}
function mesh(geo, color, x, y, z, extra) {
  if (CLAYTEX) posUV(geo);
  const m = new THREE.Mesh(geo, typeof color === 'string' ? M(color, extra) : color);
  m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true;
  return m;
}
const box = (w, h, d) => SMOOTH ? new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.22) : new THREE.BoxGeometry(w, h, d);

let renderer, scene, camera, controls, sea, seaBase, clock, boba, marker, raycaster, pointer, beam, plane3d;
const islandGroups = [], labels = [], clouds = [], boats = [];
const TOP = 0.3; // height of the grass

function tree(seed) {
  const r = rnd(seed), g = new THREE.Group(), tall = r() > 0.45, s = 0.75 + r() * 0.5;
  g.add(mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.5, 5), COL.trunk, 0, 0.25, 0));
  if (tall) {
    g.add(mesh(facet(new THREE.ConeGeometry(0.55, 1.1, SMOOTH ? 12 : 6), 0.08, seed), r() > 0.5 ? COL.leaf : COL.leaf2, 0, 0.95, 0));
    g.add(mesh(facet(new THREE.ConeGeometry(0.42, 0.8, SMOOTH ? 12 : 6), 0.06, seed + 1), COL.leaf2, 0, 1.45, 0));
  } else {
    g.add(mesh(facet(new THREE.IcosahedronGeometry(0.55, SMOOTH ? 2 : 0), 0.12, seed), r() > 0.5 ? COL.leaf : COL.leaf2, 0, 0.95, 0));
  }
  g.scale.setScalar(s); g.rotation.y = r() * 6;
  return g;
}
function rock(seed, s) { const m = mesh(facet(new THREE.DodecahedronGeometry(0.35, SMOOTH ? 1 : 0), 0.12, seed), rnd(seed)() > 0.5 ? COL.rock : COL.rock2, 0, 0, 0); m.scale.set(s, s * 0.7, s); return m; }

// toy-brick island: stacked plates with studs on top
function studs(w, d, y, color, step) {
  step = step || 0.42; const nx = Math.max(1, Math.floor(w / step)), nz = Math.max(1, Math.floor(d / step));
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 10), M(color), nx * nz), o = new THREE.Object3D();
  let i = 0; for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { o.position.set(-w / 2 + (a + 0.5) * w / nx, y + 0.05, -d / 2 + (b + 0.5) * d / nz); o.updateMatrix(); im.setMatrixAt(i++, o.matrix); }
  im.castShadow = true; im.receiveShadow = true; return im;
}
function brickIsland(r) {
  const g = new THREE.Group(), s = r * 1.95;
  g.add(mesh(box(s * 0.8, 1.2, s * 0.8), COL.rock2, 0, -1.6, 0));
  g.add(mesh(box(s, 0.5, s), COL.rock, 0, -0.75, 0));
  g.add(mesh(box(s * 1.08, 0.35, s * 1.08), COL.sand, 0, -0.32, 0));
  g.add(studs(s * 1.08, s * 1.08, -0.15, COL.sand));
  g.add(mesh(box(s * 0.9, 0.3, s * 0.9), COL.grass, 0, 0.15, 0));
  g.add(studs(s * 0.9, s * 0.9, 0.3, COL.grass));
  return g;
}
function islandBase(r, seed) {
  if (STYLE === 'brick') return brickIsland(r);
  const g = new THREE.Group();
  g.add(mesh(facet(new THREE.CylinderGeometry(r * 1.1, r * 0.55, 2.4, SMOOTH ? 22 : 9, 2), 0.35, seed), COL.rock, 0, -1.75, 0));
  g.add(mesh(facet(new THREE.CylinderGeometry(r * 1.12, r * 1.2, 0.5, SMOOTH ? 24 : 10, SMOOTH ? 2 : 1), 0.3, seed + 1, true), COL.sand, 0, -0.35, 0));
  g.add(mesh(facet(new THREE.CylinderGeometry(r * 0.9, r * 0.98, 0.5, SMOOTH ? 22 : 9, SMOOTH ? 2 : 1), 0.28, seed + 2, true), COL.grass, 0, 0.05, 0));
  const r2 = rnd(seed + 3);
  for (let k = 0; k < 5; k++) { const a = r2() * 6.28, d = r * (1.05 + r2() * 0.12); const rk = rock(seed + k, 0.6 + r2() * 0.8); rk.position.set(Math.cos(a) * d, -0.15, Math.sin(a) * d); g.add(rk); }
  return g;
}
function addTrees(g, r, seed, keep) {
  const rr = rnd(seed); let n = 0, tries = 0;
  const pts = [];
  while (n < Math.round(r * 2.2) && tries++ < 200) {
    const a = rr() * 6.28, d = r * (0.45 + rr() * 0.38), x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (keep(x, z)) continue;
    if (pts.some(p => Math.hypot(p[0] - x, p[1] - z) < 0.9)) continue;
    pts.push([x, z]); const t = tree(seed * 13 + n); t.position.set(x, TOP, z); g.add(t); n++;
  }
}

/* ---------- landmarks (all simple polygon shapes) ---------- */
function prismRoof(w, h, d, color) { // a triangular roof along x
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); geo.translate(0, 0, -d / 2);
  return mesh(geo, color);
}
function windows(g, w, h, y, z, cols, color) {
  for (let i = 0; i < cols; i++) g.add(mesh(box(w * 0.6 / cols, h, 0.05), color || COL.glass, -w / 2 + (i + 0.5) * w / cols, y, z));
}
function hall(w, h, d) {
  const g = new THREE.Group();
  g.add(mesh(box(w, h, d), COL.brick, 0, h / 2, 0));
  g.add(mesh(box(w + 0.1, 0.12, d + 0.1), COL.white, 0, h, 0));
  windows(g, w, 0.28, h * 0.62, d / 2 + 0.01, Math.max(3, Math.round(w * 2.2)), '#ffe9a8');
  windows(g, w, 0.28, h * 0.28, d / 2 + 0.01, Math.max(3, Math.round(w * 2.2)), '#ffe9a8');
  return g;
}
const LANDMARK = {
  home() {
    const g = new THREE.Group();
    const h = hall(2.4, 1.1, 1.2); h.position.set(-0.9, 0, -0.4); g.add(h);
    const r = prismRoof(2.6, 0.6, 1.3, COL.roof); r.position.set(-0.9, 1.15, -0.4); g.add(r);
    g.add(mesh(box(0.4, 0.6, 0.06), '#5a2a20', -0.9, 0.3, 0.22));
    // Taipei 101: stacked tapered blocks
    const t = new THREE.Group(); t.position.set(1.4, 0, -0.6);
    t.add(mesh(box(0.7, 0.6, 0.7), '#3f86c6', 0, 0.3, 0));
    for (let k = 0; k < 7; k++) t.add(mesh(new THREE.CylinderGeometry(0.36, 0.26, 0.42, 4), k % 2 ? '#4f98d4' : '#3f8bc9', 0, 0.8 + k * 0.42, 0));
    t.children.forEach((c, i) => { if (i) c.rotation.y = Math.PI / 4; });
    t.add(mesh(box(0.2, 0.35, 0.2), '#4f98d4', 0, 3.85, 0));
    t.add(mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.9, 4), '#cfe3f3', 0, 4.45, 0));
    g.add(t);
    const flag = new THREE.Group(); flag.position.set(0.5, 0, 0.6);
    flag.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 5), '#8a7b6c', 0, 0.9, 0));
    const f = mesh(box(0.6, 0.38, 0.03), '#c8102e', 0.3, 1.6, 0); f.userData.flag = true; flag.add(f);
    g.add(flag);
    return g;
  },
  before() {
    const g = new THREE.Group();
    const s = new THREE.Group(); s.position.set(-0.4, 0, 0); s.rotation.y = 0.3;
    s.add(mesh(box(1.2, 1.4, 0.6), '#f0883a', 0, 0.8, 0));
    s.add(mesh(box(1.22, 0.1, 0.62), '#c45f1c', 0, 1.1, 0)); s.add(mesh(box(1.22, 0.1, 0.62), '#c45f1c', 0, 0.55, 0));
    s.add(mesh(new THREE.TorusGeometry(0.22, 0.05, 4, 8, Math.PI), '#7a3d14', 0, 1.5, 0));
    s.add(mesh(box(0.3, 0.2, 0.02), COL.white, -0.3, 1.25, 0.31));
    [-0.45, 0.45].forEach(x => s.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 6), '#333', x, 0.06, 0.2)));
    g.add(s);
    const p = new THREE.Group(); p.position.set(0.8, 0, 0.3); p.rotation.set(-0.15, -0.4, 0.15);
    p.add(mesh(box(0.65, 0.9, 0.08), COL.navy, 0, 0.5, 0));
    p.add(mesh(new THREE.TorusGeometry(0.15, 0.03, 4, 8), '#e6c15a', 0, 0.55, 0.05));
    g.add(p);
    return g;
  },
  arrival() {
    const g = new THREE.Group();
    const tw = new THREE.Group(); tw.position.set(-0.9, 0, -0.3);
    tw.add(mesh(new THREE.CylinderGeometry(0.22, 0.32, 2.2, 6), COL.white, 0, 1.1, 0));
    tw.add(mesh(new THREE.CylinderGeometry(0.55, 0.38, 0.5, 8), '#3f8fd0', 0, 2.4, 0));
    tw.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 8), COL.glass, 0, 2.65, 0));
    tw.add(mesh(new THREE.ConeGeometry(0.58, 0.25, 8), '#2a6aa6', 0, 2.95, 0));
    const b = mesh(new THREE.SphereGeometry(0.07, 6, 4), '#ff4d4d', 0, 3.15, 0, { emissive: '#ff2222', emissiveIntensity: 1 }); b.userData.beacon = true; tw.add(b);
    g.add(tw);
    const tm = new THREE.Group(); tm.position.set(0.7, 0, 0);
    tm.add(mesh(box(2, 0.7, 1), COL.white, 0, 0.35, 0));
    tm.add(mesh(box(1.8, 0.3, 0.02), COL.glass, 0, 0.45, 0.51));
    const roof = mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.1, 6, 1, false, 0, Math.PI), '#3f8fd0', 0, 0.7, 0); roof.rotation.z = Math.PI / 2; roof.scale.set(1, 1, 0.9); tm.add(roof);
    g.add(tm);
    return g;
  },
  daily() {
    const g = new THREE.Group();
    const bus = new THREE.Group(); bus.position.set(-0.3, 0, 0); bus.rotation.y = -0.25;
    bus.add(mesh(box(2.2, 0.9, 0.9), COL.white, 0, 0.6, 0));
    bus.add(mesh(box(2.22, 0.22, 0.92), '#18a36b', 0, 0.42, 0));
    bus.add(mesh(box(2.0, 0.3, 0.02), '#2c4a5c', 0, 0.82, 0.46));
    bus.add(mesh(box(0.02, 0.4, 0.7), '#2c4a5c', 1.11, 0.78, 0));
    [-0.7, 0.7].forEach(x => [0.42, -0.42].forEach(z => bus.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 8), '#333', x, 0.16, z))));
    bus.children.filter(c => c.geometry.type === 'CylinderGeometry').forEach(c => { c.rotation.x = Math.PI / 2; });
    g.add(bus);
    const bike = new THREE.Group(); bike.position.set(1.3, 0, 0.7); bike.rotation.y = 0.6;
    [-0.3, 0.3].forEach(x => { const w = mesh(new THREE.TorusGeometry(0.2, 0.035, 4, 10), '#333', x, 0.22, 0); bike.add(w); });
    bike.add(mesh(box(0.6, 0.05, 0.05), '#f2b705', 0, 0.36, 0));
    bike.add(mesh(box(0.05, 0.3, 0.05), '#f2b705', -0.05, 0.5, 0));
    bike.add(mesh(box(0.2, 0.05, 0.1), '#333', -0.05, 0.66, 0));
    bike.add(mesh(box(0.05, 0.05, 0.3), '#333', 0.3, 0.62, 0));
    g.add(bike);
    return g;
  },
  campus() {
    const g = new THREE.Group();
    g.add(hall(3, 1.1, 1.1));
    const tw = new THREE.Group();
    tw.add(mesh(box(0.9, 2.3, 0.9), COL.brick, 0, 1.15, 0.1));
    tw.add(mesh(box(0.95, 0.1, 0.95), COL.white, 0, 2.3, 0.1));
    const roof = mesh(new THREE.ConeGeometry(0.72, 0.8, 4), '#4c5f78', 0, 2.75, 0.1); roof.rotation.y = Math.PI / 4; tw.add(roof);
    const clk = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 10), COL.white, 0, 1.8, 0.56); clk.rotation.x = Math.PI / 2; tw.add(clk);
    tw.add(mesh(box(0.03, 0.2, 0.02), '#333', 0, 1.86, 0.6)); tw.add(mesh(box(0.15, 0.03, 0.02), '#333', 0.06, 1.8, 0.6));
    tw.add(mesh(box(0.35, 0.55, 0.05), '#5a2a20', 0, 0.28, 0.56));
    g.add(tw);
    const fl = new THREE.Group(); fl.position.set(0, 3.15, 0.1);
    fl.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 4), '#6b5a4a', 0, 0.3, 0));
    const f = mesh(box(0.4, 0.25, 0.02), '#7b4bb3', 0.2, 0.48, 0); f.userData.flag = true; fl.add(f);
    g.add(fl);
    return g;
  },
  help() {
    const g = new THREE.Group();
    g.add(mesh(box(2, 1.3, 1.1), COL.white, -0.2, 0.65, -0.2));
    g.add(mesh(box(2.1, 0.12, 1.2), '#3f8fd0', -0.2, 1.3, -0.2));
    windows(g, 2, 0.25, 0.95, 0.36, 4); windows(g, 2, 0.25, 0.55, 0.36, 4);
    g.children.slice(-8).forEach(c => { c.position.x -= 0.2; });
    g.add(mesh(box(0.45, 0.6, 0.05), COL.glass, -0.2, 0.3, 0.36));
    const cross = new THREE.Group(); cross.position.set(-0.2, 1.85, -0.2);
    cross.add(mesh(box(0.7, 0.7, 0.12), COL.white, 0, 0, 0));
    cross.add(mesh(box(0.5, 0.16, 0.14), '#d6336c', 0, 0, 0)); cross.add(mesh(box(0.16, 0.5, 0.14), '#d6336c', 0, 0, 0));
    cross.userData.spin = true; g.add(cross);
    const ring = mesh(new THREE.TorusGeometry(0.32, 0.12, 4, 8), '#ef5b4a', 1.3, 0.5, 0.5); ring.rotation.set(0.2, -0.5, 0); g.add(ring);
    return g;
  },
  quiz() {
    const g = new THREE.Group();
    const lh = new THREE.Group(); lh.position.set(0, 0, -0.2);
    for (let k = 0; k < 4; k++) lh.add(mesh(new THREE.CylinderGeometry(0.5 - (k + 1) * 0.06, 0.5 - k * 0.06, 0.75, 8), k % 2 ? '#d93a3a' : COL.white, 0, 0.375 + k * 0.75, 0));
    lh.add(mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 8), '#3a4654', 0, 3.05, 0));
    const lamp = mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.45, 8), '#fff6c8', 0, 3.32, 0, { emissive: '#ffe56b', emissiveIntensity: 0.9 }); lh.add(lamp);
    lh.add(mesh(new THREE.ConeGeometry(0.38, 0.45, 8), '#c8102e', 0, 3.78, 0));
    lh.add(mesh(box(0.25, 0.4, 0.05), '#6a4a3a', 0, 0.2, 0.47));
    beam = new THREE.Mesh(new THREE.ConeGeometry(0.9, 6, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3a8', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
    beam.rotation.z = Math.PI / 2; beam.position.set(3, 0, 0);
    const pivot = new THREE.Group(); pivot.position.y = 3.32; pivot.add(beam); pivot.userData.beamPivot = true; lh.add(pivot);
    g.add(lh);
    const q = mesh(new THREE.OctahedronGeometry(0.35, 0), '#ffd166', 1.2, 1.2, 0.4, { emissive: '#e0a400', emissiveIntensity: 0.3 }); q.userData.spin = true; g.add(q);
    return g;
  }
};

/* ---------- Boba the cat, made of polygons ---------- */
// isometric style: a round, all-black cartoon cat (cream eyes, pink ears and nose, tail wrapped around)
function makeChubbyCat() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const fur = '#3b3337', fur2 = '#463e42', pink = '#efa3a8', soft = { flatShading: false, roughness: 0.75 };
  const S = (geo, col, x, y, z) => mesh(geo, M(col, soft), x, y, z);
  const ball = (r, d) => new THREE.IcosahedronGeometry(r, d == null ? 3 : d);
  const torso = S(ball(0.5), fur, 0, 0.47, 0); torso.scale.set(1.15, 0.95, 0.92); body.add(torso);
  [-1, 1].forEach(sd => { const hip = S(ball(0.24), fur, sd * 0.34, 0.2, -0.02); hip.scale.set(0.9, 0.75, 1.15); body.add(hip); });
  const legs = [];
  [-1, 1].forEach(sd => {
    const leg = new THREE.Group(); leg.position.set(sd * 0.16, 0.32, 0.34); body.add(leg); legs.push(leg);
    const arm = S(ball(0.11), fur, 0, -0.12, 0.04); arm.scale.set(1, 1.6, 1); leg.add(arm);
    const paw = S(ball(0.11), fur2, 0, -0.26, 0.08); paw.scale.set(1.05, 0.7, 1.2); leg.add(paw);
  });
  // tail behind the body: out along the ground, then curling up
  const tail = new THREE.Group(); tail.position.set(0.12, 0.12, -0.36); tail.rotation.y = 0.35; body.add(tail);
  let tp = tail;
  [-1.75, 0.15, 0.2, 0.35, 0.4, 0.35].forEach((rx, k) => {
    const seg = new THREE.Group(); seg.position.y = k ? 0.15 : 0; seg.rotation.x = rx; tp.add(seg);
    const rr = 0.085 - k * 0.004;
    seg.add(S(new THREE.CylinderGeometry(rr, rr + 0.004, 0.17, 12), fur, 0, 0.075, 0)); seg.add(S(ball(rr, 2), fur, 0, 0.15, 0)); tp = seg;
  });
  // head
  const head = new THREE.Group(); head.position.y = 1.1; body.add(head);
  const skull = S(ball(0.5), fur, 0, 0.04, 0); skull.scale.set(1.26, 1.0, 1.02); head.add(skull);
  [-1, 1].forEach(sd => {
    const earGeo = s => new THREE.LatheGeometry([[0.2, 0], [0.19, 0.08], [0.16, 0.17], [0.11, 0.25], [0.05, 0.3], [0, 0.32]].map(p => new THREE.Vector2(p[0] * s, p[1] * s)), 12);
    const ear = S(earGeo(1.08), fur, sd * 0.37, 0.31, -0.06); ear.rotation.set(0, 0, -sd * 0.42); ear.scale.z = 0.7; head.add(ear);
    const inner = S(earGeo(0.68), pink, sd * 0.39, 0.35, 0.02); inner.rotation.set(0.15, 0, -sd * 0.42); inner.scale.z = 0.35; head.add(inner);
  });
  head.updateMatrixWorld(true);
  const rc = new THREE.Raycaster(), onHead = (x, y) => {
    rc.set(new THREE.Vector3(x, 1.1 + y, 3), new THREE.Vector3(0, 0, -1));
    const hit = rc.intersectObject(skull, false)[0]; if (!hit) return null;
    const n = hit.face.normal.clone().transformDirection(skull.matrixWorld);
    return { p: head.worldToLocal(hit.point.clone()), n };
  };
  const stick = (x, y) => { const h = onHead(x, y); const o = new THREE.Group(); if (h) { o.position.copy(h.p); o.lookAt(h.p.clone().add(h.n)); } head.add(o); return o; };
  const dome = (grp, r, col, z, x, y) => { const m = mesh(new THREE.SphereGeometry(r, 16, 10), M(col, soft), x || 0, y || 0, z); m.scale.z = 0.25; m.castShadow = false; grp.add(m); };
  [-1, 1].forEach(sd => {
    const eye = stick(sd * 0.27, 0.04);
    dome(eye, 0.128, '#f3d98f', 0);                                  // cream iris
    dome(eye, 0.094, '#2a1f1d', 0.02, -sd * 0.022, 0.012);             // big dark pupil, looking in and up
    dome(eye, 0.03, '#ffffff', 0.036, -sd * 0.022 + 0.035, 0.045);    // highlight
  });
  const nose = stick(0, -0.13); const nm = mesh(new THREE.ConeGeometry(0.045, 0.05, 3), M('#c9787e', soft), 0, 0, 0.012); nm.rotation.x = -Math.PI / 2; nm.rotation.z = Math.PI; nm.scale.set(1.3, 1, 0.5); nose.add(nm);
  const mouth = stick(0, -0.2);
  [-1, 1].forEach(sd => { const a = mesh(new THREE.TorusGeometry(0.035, 0.008, 4, 10, Math.PI), M('#1a1416', soft), sd * 0.035, 0.012, 0.006); a.rotation.z = Math.PI; mouth.add(a); });
  [-1, 1].forEach(sd => [-0.06, 0, 0.06].forEach((dy, i) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.32, 4), new THREE.MeshBasicMaterial({ color: '#5a5256' }));
    w.position.set(sd * 0.68, -0.14 + dy * 0.6, 0.12); w.rotation.z = Math.PI / 2 + sd * (dy * 2.2); head.add(w);
  }));
  g.userData = { body, tail, head, legs, arms: [new THREE.Group(), new THREE.Group()] };
  g.scale.setScalar(0.82);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function makeBoba() {
  if (STYLE === 'iso') return makeChubbyCat();
  // Boba: low-poly tuxedo cat with softened edges (big head, green eyes, blue hoodie, yellow bandana, green backpack)
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const black = '#26262c', white = '#f4f1ea', blue = '#5aa9e6', blueD = '#4a95d2', yellow = '#f4c430', green = '#6aaa3c', greenD = '#558f2f', pink = '#e98a8a';
  const rb = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 2, r || Math.min(w, h, d) * 0.3);
  const ball = (r, d) => new THREE.IcosahedronGeometry(r, d == null ? 2 : d);
  // legs: black trousers and big white feet, pivot at the hip so they can swing
  const legs = [];
  [-0.13, 0.13].forEach(x => {
    const leg = new THREE.Group(); leg.position.set(x, 0.48, 0); body.add(leg); legs.push(leg);
    leg.add(mesh(rb(0.19, 0.36, 0.2), black, 0, -0.18, 0));
    leg.add(mesh(rb(0.23, 0.14, 0.31, 0.06), white, 0, -0.41, 0.04));
  });
  body.add(mesh(rb(0.46, 0.16, 0.3), black, 0, 0.47, 0));
  // hoodie
  const torso = mesh(new THREE.CylinderGeometry(0.32, 0.37, 0.5, 12), blue, 0, 0.74, 0); torso.scale.z = 0.82; body.add(torso);
  const shoulders = mesh(ball(0.32, 1), blue, 0, 0.97, 0); shoulders.scale.set(1, 0.32, 0.82); body.add(shoulders);
  const band = mesh(new THREE.CylinderGeometry(0.375, 0.375, 0.08, 12), blueD, 0, 0.5, 0); band.scale.z = 0.82; body.add(band);
  body.add(mesh(rb(0.32, 0.15, 0.06, 0.025), blueD, 0, 0.62, 0.27));
  [-0.06, 0.06].forEach(x => body.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.15, 5), white, x, 0.87, 0.27)));
  const hood = mesh(ball(0.22, 1), blue, 0, 1.0, -0.17); hood.scale.set(1.35, 0.6, 0.8); body.add(hood);
  // arms: blue sleeves and white paws, pivot at the shoulder
  const arms = [];
  [-1, 1].forEach(sd => {
    const arm = new THREE.Group(); arm.position.set(sd * 0.36, 0.92, 0); arm.rotation.z = sd * 0.28; body.add(arm); arms.push(arm);
    arm.add(mesh(rb(0.17, 0.36, 0.18, 0.07), blue, 0, -0.16, 0));
    arm.add(mesh(ball(0.1, 1), white, 0, -0.38, 0.01));
  });
  // yellow bandana: collar, front triangle, two tips to the side
  const collar = mesh(new THREE.TorusGeometry(0.25, 0.055, 6, 12), yellow, 0, 1.0, 0); collar.rotation.x = Math.PI / 2; collar.scale.y = 0.85; body.add(collar);
  const tri = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, -h); s.lineTo(-w / 2, 0); const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1 }); geo.translate(0, 0, -0.015); return geo; };
  [0, 1].forEach(k => { const tip = mesh(tri(0.15, 0.28), yellow, 0.27, 1.02 - k * 0.04, -0.12 - k * 0.08); tip.rotation.set(0, -0.5 - k * 0.5, Math.PI / 2 + 0.25 - k * 0.35); body.add(tip); });
  // green backpack with flap, buckle and shoulder straps
  body.add(mesh(rb(0.46, 0.46, 0.22, 0.08), green, 0, 0.76, -0.37));
  body.add(mesh(rb(0.48, 0.15, 0.25, 0.05), greenD, 0, 0.95, -0.37));
  body.add(mesh(rb(0.1, 0.06, 0.03, 0.01), '#3f6e22', 0, 0.86, -0.49));
  [-0.18, 0.18].forEach(x => body.add(mesh(rb(0.07, 0.05, 0.56, 0.02), greenD, x, 1.0, -0.08)));
  // head
  const head = new THREE.Group(); head.position.y = 1.47; body.add(head);
  const skull = mesh(ball(0.46, 2), black, 0, 0, 0); skull.scale.set(1.14, 0.92, 0.95); head.add(skull);
  const muzzle = mesh(ball(0.22, 1), white, 0, -0.17, 0.3); muzzle.scale.set(1.45, 0.85, 0.75); head.add(muzzle);
  const chin = mesh(ball(0.17, 1), white, 0, -0.27, 0.24); chin.scale.set(1.3, 0.6, 0.8); head.add(chin);
  [-1, 1].forEach(sd => {
    const earGeo = s => new THREE.LatheGeometry([[0.19, 0], [0.18, 0.08], [0.15, 0.16], [0.1, 0.24], [0.05, 0.29], [0, 0.31]].map(p => new THREE.Vector2(p[0] * s, p[1] * s)), 8);
    const ear = mesh(earGeo(1), black, sd * 0.3, 0.24, -0.04); ear.rotation.set(0, 0, -sd * 0.3); ear.scale.z = 0.75; head.add(ear);
    const inner = mesh(earGeo(0.6), pink, sd * 0.32, 0.29, 0.05); inner.scale.z = 0.35; inner.rotation.set(0.12, 0, -sd * 0.3); head.add(inner);
  });
  // eyes and nose sit exactly on the head surface (found by casting a ray at the head), so nothing pokes through
  head.updateMatrixWorld(true);
  const rc = new THREE.Raycaster(), onHead = (x, y, target) => {
    rc.set(new THREE.Vector3(x, y, 3), new THREE.Vector3(0, 0, -1));
    const hit = rc.intersectObjects(target, false)[0]; if (!hit) return null;
    const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    return { p: head.worldToLocal(hit.point.clone()), n };
  };
  [-1, 1].forEach(sd => {
    const h = onHead(sd * 0.2, 1.47 + 0.04, [skull]); if (!h) return;
    const eye = new THREE.Group(); eye.position.copy(h.p); eye.lookAt(h.p.clone().add(h.n)); head.add(eye);
    const dome = (r, col, z, x, y) => { const m = mesh(new THREE.SphereGeometry(r, 12, 8), col, x || 0, y || 0, z); m.scale.z = 0.22; m.castShadow = false; eye.add(m); };
    dome(STYLE === 'iso' ? 0.14 : 0.12, '#a6d83a', 0);
    if (STYLE === 'poly') { // cartoon eyes: thin green ring, big white centre, no highlights
      dome(0.088, '#ffffff', 0.012, -sd * 0.022, -0.004); // white centre nudged toward the nose
    } else if (STYLE === 'iso') { // big shiny kitten eyes: black pupil sitting high, green crescent below, two highlights
      dome(0.122, '#111114', 0.012, 0, 0.014); dome(0.05, '#ffffff', 0.03, -0.04, 0.05); dome(0.02, '#ffffff', 0.03, 0.05, -0.025);
    } else { dome(0.092, '#111114', 0.014); dome(0.028, '#ffffff', 0.032, -0.03, 0.035); }
  });
  const nh = onHead(0, 1.47 - 0.1, [muzzle]);
  const nose = mesh(new THREE.ConeGeometry(0.042, 0.05, 3), pink, 0, -0.1, 0.48); nose.rotation.x = Math.PI;
  if (nh) nose.position.copy(nh.p).add(new THREE.Vector3(0, 0, 0.012));
  head.add(nose);
  // tail: black, curls back and up, white tip
  const tail = new THREE.Group(); tail.position.set(0.14, 0.5, -0.2); tail.rotation.y = 0.9; body.add(tail);
  let parent = tail;
  for (let k = 0; k < 6; k++) {
    const seg = new THREE.Group(); seg.position.set(0, k ? 0.16 : 0, 0); seg.rotation.x = k === 0 ? -2.0 : (k < 3 ? 0.45 : 0.2); parent.add(seg);
    const rr = 0.075 - k * 0.003;
    seg.add(mesh(new THREE.CylinderGeometry(rr, rr + 0.004, 0.2, 7), black, 0, 0.08, 0));
    seg.add(mesh(ball(rr, 1), black, 0, 0.18, 0)); parent = seg;
  }
  parent.add(mesh(ball(0.14, 1), white, 0, 0.26, 0));
  g.userData = { body, tail, head, legs, arms };
  g.scale.setScalar(0.82);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}


/* draw a small picture of the 3D Boba for the speech bubble */
function snapAvatar() {
  try {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(160, 160); r.outputColorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Scene(), b = makeBoba(); b.scale.setScalar(1); b.rotation.y = -0.35; s.add(b);
    s.add(new THREE.HemisphereLight('#ffffff', '#8a9aa8', 1.3));
    const l = new THREE.DirectionalLight('#fff4dc', 2); l.position.set(2, 3, 4); s.add(l);
    const c = new THREE.PerspectiveCamera(30, 1, 0.1, 50); c.position.set(0.25, 1.4, 2.9); c.lookAt(0, 1.22, 0);
    r.render(s, c);
    const img = new Image(); img.src = r.domElement.toDataURL('image/png'); img.alt = ''; img.width = 56; img.height = 56;
    const av = $('q-talk-av'); av.innerHTML = ''; av.appendChild(img);
    r.dispose(); r.forceContextLoss();
  } catch (e) { /* keep the drawn avatar */ }
}

/* ---------- labels drawn as HTML on top of the canvas ---------- */
function makeLabels() {
  const box = $('q-labels'); box.innerHTML = '';
  LEVELS.forEach(l => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'q-lab'; b.style.setProperty('--c', l.c); b.dataset.id = l.id;
    box.appendChild(b); labels.push({ l, el: b });
    b.addEventListener('click', () => tapLevel(l));
  });
  relabel();
}
function relabel(skipPanel) {
  const u = U();
  labels.forEach(({ l, el }) => {
    const t = l[L()].t, ok = unlocked(l), st = S.stars[l.id] || 0;
    const stars = l.n ? '<span class="q-st">' + '★★★'.slice(0, st) + '<i>' + '★★★'.slice(st) + '</i></span>' : '';
    el.innerHTML = '<span class="q-n">' + (ok ? String(l.n).padStart(2, '0') : '🔒') + '</span><b>' + esc(t) + '</b>' + (ok && isCleared(l.id) ? stars : '');
    el.classList.toggle('lock', !ok);
    el.classList.toggle('cur', l === currentLevel() && ok);
    el.setAttribute('aria-label', (l.n ? fmt(u.level, { n: l.n }) + ' ' : '') + t + (ok ? '' : ' · ' + u.locked));
  });
  $('q-title').textContent = u.title; $('q-sub').textContent = u.sub;
  $('q-cl-l').textContent = u.cleared; $('q-st-l').textContent = u.stars;
  $('q-cl').textContent = clearedCount() + '/' + PLAY.length; $('q-stn').textContent = totalStars() + '/' + PLAY.length * 3;
  $('q-bar').style.width = (clearedCount() / PLAY.length * 100) + '%';
  $('q-focus').lastChild.textContent = ' ' + u.focus; $('q-reset').lastChild.textContent = ' ' + u.reset;
  $('q-hint').textContent = u.hint;
  renderStyles();
  if (!skipPanel && !$('q-panel').hidden && openId) openLevel(BY[openId], true);
  islandGroups.forEach(g => setLocked(g, !unlocked(BY[g.userData.id])));
}
function setLocked(g, lock) {
  g.traverse(o => { if (o.isMesh && o.userData.lm) o.visible = !lock; });
  g.userData.lock.visible = lock;
}

/* ---------- build everything ---------- */
function build() {
  const canvas = $('q-canvas');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: STYLE !== 'pixel' });
  renderer.setPixelRatio(STYLE === 'pixel' ? 0.3 : Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  const bg = document.createElement('canvas'); bg.width = 2; bg.height = 256;
  const cx = bg.getContext('2d'), gr = cx.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, COL.sky1); gr.addColorStop(1, COL.sky2);
  cx.fillStyle = gr; cx.fillRect(0, 0, 2, 256);
  if (STYLE === 'pixel') { const a = new THREE.Color(COL.sky1), b = new THREE.Color(COL.sky2); for (let k = 0; k < 6; k++) { cx.fillStyle = '#' + a.clone().lerp(b, k / 5).getHexString(); cx.fillRect(0, k * 256 / 6, 2, 256 / 6 + 1); } }
  const bgt = new THREE.CanvasTexture(bg); bgt.colorSpace = THREE.SRGBColorSpace; scene.background = bgt;
  if (!DIORAMA && STYLE !== 'iso') scene.fog = new THREE.Fog(COL.sky2, 45, 110);
  const narrow = $('q-world').clientWidth < 700;
  if (STYLE === 'iso') { camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400); camera.position.set(0, 40, 36); }
  else { camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400); camera.position.set(0, narrow ? 25 : 18, narrow ? 28 : 20); }
  if (STYLE === 'ceramic') { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }

  scene.add(new THREE.HemisphereLight('#e8f6ff', '#5f8a5a', STYLE === 'ceramic' ? 0.5 : STYLE === 'iso' ? 1.7 : STYLE === 'clay' ? 1.6 : 1.1));
  const sun = new THREE.DirectionalLight(STYLE === 'clay' ? '#ffe6c4' : '#fff4dc', STYLE === 'ceramic' ? 1.6 : 2.1); sun.position.set(14, 26, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 90 });
  sun.target.position.set(0, 0, -20); scene.add(sun, sun.target);

  // faceted sea
  const sg = DIORAMA === 'square' ? new THREE.PlaneGeometry(46, 46, 30, 30) : DIORAMA === 'disc' ? new THREE.RingGeometry(0.01, 24, 72, 24) : new THREE.PlaneGeometry(220, 220, 70, 70); sg.rotateX(-Math.PI / 2);
  sea = new THREE.Mesh(SMOOTH ? sg : sg.toNonIndexed(), M(COL.sea, { roughness: 0.55 })); sea.position.set(0, -0.6, DIORAMA ? RING.z : -20); sea.receiveShadow = true;
  if (DIORAMA) { // the base the little world stands on
    const base = DIORAMA === 'disc' ? mesh(new THREE.CylinderGeometry(24.6, 25.6, 2.2, 72), COL.white, 0, -2.0, RING.z) : mesh(box(46, 3, 46), STYLE === 'brick' ? '#1a5fb4' : '#6aaebb', 0, -2.15, RING.z);
    scene.add(base);
    if (STYLE === 'brick') { const st = studs(46, 46, -0.6, COL.sea, 0.9); st.position.z = RING.z; scene.add(st); }
    if (DIORAMA === 'disc') { const rim = mesh(new THREE.TorusGeometry(24.4, 0.55, 12, 120), COL.white, 0, -0.7, RING.z); rim.rotation.x = Math.PI / 2; scene.add(rim); }
    if (STYLE === 'iso') scene.add(mesh(box(46.4, 0.5, 46.4), '#d9cfc0', 0, -3.9, RING.z));
  }
  seaBase = Float32Array.from(sea.geometry.attributes.position.array); scene.add(sea);

  // islands
  LEVELS.forEach((l, k) => {
    const g = new THREE.Group(); g.position.set(l.x, 0, l.z); g.userData.id = l.id;
    g.add(islandBase(l.r, 11 + k * 17));
    const lm = LANDMARK[l.id](); lm.position.z = -l.r * 0.15; lm.traverse(o => { if (o.isMesh) o.userData.lm = true; }); g.add(lm);
    // keep trees off the paths from Boba's spot to both bridges
    const sp = [0, l.r * 0.45], ends = NEI[k].map(j => LEVELS[j]).map(b => { const dx = b.x - l.x, dz = b.z - l.z, d = Math.hypot(dx, dz); return [dx / d * l.r, dz / d * l.r]; });
    const nearSeg = (x, z, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz))); return Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t) < 0.85; };
    addTrees(g, l.r, 5 + k * 31, (x, z) => (Math.abs(x) < l.r * 0.62 && z < l.r * 0.25) || (Math.abs(x) < 0.7 && z > 0) || ends.some(e => nearSeg(x, z, sp, e)));
    // lock shown on locked islands
    const lock = new THREE.Group();
    lock.add(mesh(box(0.9, 0.75, 0.4), '#9aa5b1', 0, 1.0, 0));
    const sh = mesh(new THREE.TorusGeometry(0.3, 0.08, 4, 8, Math.PI), '#7d8894', 0, 1.38, 0); lock.add(sh);
    lock.add(mesh(box(0.14, 0.25, 0.42), '#4a5560', 0, 0.98, 0));
    lock.userData.bob = true; g.add(lock); g.userData.lock = lock;
    g.traverse(o => { o.userData.level = l.id; });
    islandGroups.push(g); scene.add(g);
  });

  // bridges between levels
  LINKS.forEach(([ia, ib]) => {
    const a = LEVELS[ia], b = LEVELS[ib];
    const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d;
    const s = a.r * 0.85, e = d - b.r * 0.85, len = e - s, ang = Math.atan2(dx, dz);
    const br = new THREE.Group(); br.position.set(a.x + ux * s, 0, a.z + uz * s); br.rotation.y = ang;
    const n = Math.floor(len / 0.32);
    for (let i = 0; i < n; i++) { const p = mesh(box(1.1, 0.08, 0.26), i % 2 ? '#b88552' : '#a8743f', 0, 0.12 + Math.sin(i / n * Math.PI) * 0.15, i * 0.32 + 0.16); p.rotation.y = (i % 3 - 1) * 0.04; br.add(p); }
    [-0.55, 0.55].forEach(x => { for (let i = 0; i <= n; i += 4) br.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.9, 5), '#7a5226', x, -0.1, i * 0.32)); });
    scene.add(br);
  });

  // scenery: islets, mountains, Taipei skyline, clouds, boats
  const r = rnd(99);
  if (!DIORAMA) {
  [[-24, -4, 2], [24, -10, 2.4], [-25, -24, 1.6], [25, -30, 2], [-20, -40, 2.2], [20, 7, 1.4], [-17, 9, 1.2], [14, -44, 1.6]].forEach(([x, z, s], k) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.add(islandBase(s, 300 + k * 7)); addTrees(g, s, 400 + k, () => false); scene.add(g);
  });
  if (STYLE !== 'iso') { // far mountains, skyline and clouds do not suit the flat isometric camera
  for (let k = 0; k < 9; k++) {
    const m = mesh(facet(new THREE.ConeGeometry(8 + r() * 7, 10 + r() * 9, 7), 1.2, 500 + k), k % 2 ? '#6e9f7a' : '#5a8c6a', -60 + k * 15 + r() * 6, 2, -100 - r() * 10);
    scene.add(m);
  }
  const city = new THREE.Group(); city.position.set(0, -0.6, -84);
  for (let k = 0; k < 40; k++) { const h = 2 + r() * 7, w = 1.4 + r() * 1.6; city.add(mesh(box(w, h, w), r() > 0.5 ? '#c9dcec' : '#b3cde3', -38 + k * 1.9 + r(), h / 2, r() * 4)); }
  const t101 = new THREE.Group(); t101.position.set(8, 0, 1);
  for (let k = 0; k < 9; k++) { const c = mesh(new THREE.CylinderGeometry(1.1, 0.8, 1.6, 4), '#5d9fd6', 0, 1.6 + k * 1.6, 0); c.rotation.y = Math.PI / 4; t101.add(c); }
  t101.add(mesh(new THREE.CylinderGeometry(0.1, 0.15, 4, 4), '#dfeefa', 0, 17, 0)); city.add(t101); scene.add(city);
  for (let k = 0; k < 9; k++) {
    const c = new THREE.Group();
    for (let j = 0; j < 4; j++) c.add(mesh(facet(new THREE.IcosahedronGeometry(1 + r(), 0), 0.2, 600 + k * 5 + j), '#ffffff', j * 1.3 - 2, r() * 0.6, r() - 0.5, { roughness: 1 }));
    c.position.set(-40 + r() * 80, 15 + r() * 4, -30 - r() * 45); c.scale.setScalar(0.7); c.userData.v = 0.4 + r() * 0.5; c.traverse(o => { o.castShadow = false; });
    clouds.push(c); scene.add(c);
  }
  }
  }
  [[0, 4, '#f59aa6'], [0, -31, '#ffd166'], [-20, -30, '#7fd3f0'], [19, 3, '#9be29b']].filter(p => !DIORAMA || (Math.abs(p[0]) < 18 && Math.abs(p[1] - RING.z) < 18)).forEach(([x, z, sail], k) => {
    const b = new THREE.Group();
    b.add(mesh(box(1.3, 0.3, 0.5), '#9b5a35', 0, 0, 0));
    b.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 4), '#6b4a33', 0, 0.85, 0));
    const sl = new THREE.Shape(); sl.moveTo(0, 0); sl.lineTo(0.75, 0); sl.lineTo(0, 1.2); sl.lineTo(0, 0);
    const sm = mesh(new THREE.ShapeGeometry(sl), sail, 0.03, 0.25, 0, { side: THREE.DoubleSide }); b.add(sm);
    b.position.set(x, -0.45, z); b.userData = { x0: x, ph: k * 1.7, v: 0.6 + k * 0.1 }; boats.push(b); scene.add(b);
  });
  // a little plane circling the airport
  plane3d = new THREE.Group();
  plane3d.add(mesh(box(1.2, 0.22, 0.22), COL.white, 0, 0, 0));
  plane3d.add(mesh(box(0.3, 0.05, 1.4), '#3f8fd0', 0.05, 0, 0));
  plane3d.add(mesh(box(0.2, 0.35, 0.05), '#c8102e', -0.55, 0.18, 0));
  scene.add(plane3d);

  boba = makeBoba(); scene.add(boba);
  snapAvatar();
  marker = new THREE.Group();
  marker.add(mesh(new THREE.OctahedronGeometry(0.4, 0), '#ffd166', 0, 0, 0, { emissive: '#e0a400', emissiveIntensity: 0.45 }));
  scene.add(marker);

  controls = new MapControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.screenSpacePanning = false;
  controls.minDistance = 8; controls.maxDistance = 45; controls.maxPolarAngle = 1.15; controls.minPolarAngle = 0.5;
  if (STYLE === 'iso') { controls.minZoom = 0.6; controls.maxZoom = 3; }
  controls.target.set(0, 0, -6);
  controls.addEventListener('change', () => { // keep the camera over the islands
    const t = controls.target;
    const cx = Math.max(-20, Math.min(20, t.x)), cz = Math.max(-30, Math.min(8, t.z));
    if (cx !== t.x || cz !== t.z) { camera.position.x += cx - t.x; camera.position.z += cz - t.z; t.x = cx; t.z = cz; }
  });

  raycaster = new THREE.Raycaster(); pointer = new THREE.Vector2();
  let down = null;
  canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const rc = canvas.getBoundingClientRect();
    pointer.set((e.clientX - rc.left) / rc.width * 2 - 1, -(e.clientY - rc.top) / rc.height * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(islandGroups, true)[0];
    if (hit && hit.object.userData.lm) tapLevel(BY[hit.object.userData.level]); // a building: go there and open the level
    else if (hit) { // anywhere else on an island: just walk there
      const l = BY[hit.object.userData.level], dx = hit.point.x - l.x, dz = hit.point.z - l.z, d = Math.hypot(dx, dz), m = Math.min(1, l.r * 0.82 / (d || 1));
      walkTo(l, null, new THREE.Vector3(l.x + dx * m, TOP, l.z + dz * m));
    }
    else if (raycaster.intersectObject(boba, true).length) hopBoba();
  });
  window.addEventListener('resize', resize);
  makeLabels(); resize();
  const cur = currentLevel(); placeBobaAt(BY[S.at] && unlocked(BY[S.at]) ? BY[S.at] : cur); focusOn(cur, true);
  clock = new THREE.Clock();
  renderer.setAnimationLoop(tick);
  tick();
}

function resize() {
  const w = $('q-world').clientWidth, h = $('q-world').clientHeight;
  renderer.setSize(w, h, false);
  if (camera.isOrthographicCamera) { const vh = w < 700 ? 50 : 38, a = w / h; Object.assign(camera, { left: -vh * a / 2, right: vh * a / 2, top: vh / 2, bottom: -vh / 2 }); }
  else { camera.aspect = w / h; camera.fov = w < 700 ? 52 : 40; }
  camera.updateProjectionMatrix();
}

/* ---------- movement ---------- */
const stand = l => new THREE.Vector3(l.x, TOP, l.z + l.r * 0.45);
let walk = null;
function placeBobaAt(l) { const p = stand(l); boba.position.copy(p); boba.rotation.y = 0; S.at = l.id; }
function focusOn(l, now) {
  const side = $('q-world').clientWidth > 860 ? 3.5 : 0, tx = l.x + side, tz = l.z + (side ? 1.5 : 3.5);
  const off = camera.position.clone().sub(controls.target);
  if (now || reduce) { controls.target.set(tx, 0, tz); camera.position.set(tx + off.x, off.y, tz + off.z); controls.update(); return; }
  camAnim = { from: controls.target.clone(), to: new THREE.Vector3(tx, 0, tz), t: 0 };
}
let camAnim = null;
// shortest chain of islands between two islands, along the roads
function route(a, b) {
  const prev = { [a]: -1 }, q = [a];
  while (q.length) { const c = q.shift(); if (c === b) break; NEI[c].forEach(n => { if (!(n in prev)) { prev[n] = c; q.push(n); } }); }
  const out = []; for (let c = b; c !== -1 && c !== undefined; c = prev[c]) out.unshift(c);
  return out[0] === a ? out : [a];
}
// a point on an island's walking circle, in a given direction from its centre
const rim = (l, ang, k) => new THREE.Vector3(l.x + Math.cos(ang) * l.r * k, TOP, l.z + Math.sin(ang) * l.r * k);
// walk across one island from p to q, curving round the buildings in the middle when needed
function crossIsland(l, p, q, out) {
  const a0 = Math.atan2(p.z - l.z, p.x - l.x), a1 = Math.atan2(q.z - l.z, q.x - l.x);
  let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
  if (Math.abs(da) > 0.9) { const n = Math.ceil(Math.abs(da) / 0.45); for (let i = 0; i <= n; i++) out.push(rim(l, a0 + da * i / n, 0.72)); }
  out.push(q);
}
function walkTo(l, then, dest) {
  const fromI = LEVELS.indexOf(BY[S.at] || LEVELS[0]), toI = LEVELS.indexOf(l), chain = route(fromI, toI), path = [];
  dest = dest || stand(l);
  let p = boba.position.clone(); p.y = TOP;
  for (let k = 0; k < chain.length - 1; k++) {
    const a = LEVELS[chain[k]], b = LEVELS[chain[k + 1]], ang = Math.atan2(b.z - a.z, b.x - a.x);
    const exit = rim(a, ang, 0.82), entry = rim(b, ang + Math.PI, 0.82);
    crossIsland(a, p, exit, path); path.push(entry); p = entry;
  }
  crossIsland(l, p, dest, path);
  S.at = l.id; save(S);
  if (reduce) { boba.position.copy(dest); if (then) then(); return; }
  walk = { pts: path, i: 0, then, dist: 0 };
  if (chain.length > 1) { focusOn(l); say(U().talkGo, 'talkGo'); }
}
function hopBoba() { if (!walk) jump = 1; }
let jump = 0;

function tick() {
  const dt = clock ? Math.min(0.05, clock.getDelta()) : 0.016, t = clock ? clock.elapsedTime : 0;
  // sea
  if (!reduce && STYLE !== 'brick') {
    const p = sea.geometry.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { const x = seaBase[i], z = seaBase[i + 2]; p[i + 1] = Math.sin(x * 0.45 + t * 1.2) * 0.12 + Math.cos(z * 0.5 + t * 0.9) * 0.12; }
    sea.geometry.attributes.position.needsUpdate = true; sea.geometry.computeVertexNormals();
  }
  // walking
  if (walk) {
    const tgt = walk.pts[walk.i], d = tgt.clone().sub(boba.position); d.y = 0;
    const len = d.length(), mv = 11 * dt;
    if (len > 0.001) boba.rotation.y = Math.atan2(d.x, d.z);
    if (len <= mv) { boba.position.x = tgt.x; boba.position.z = tgt.z; walk.i++; }
    else { boba.position.addScaledVector(d.normalize(), mv); }
    walk.dist += mv;
    boba.userData.body.position.y = Math.abs(Math.sin(walk.dist * 3.2)) * 0.22;
    if (walk.i >= walk.pts.length) { const cb = walk.then; walk = null; boba.userData.body.position.y = 0; boba.rotation.y = 0; if (cb) cb(); }
  } else if (jump > 0) {
    jump = Math.max(0, jump - dt * 2.2); boba.userData.body.position.y = Math.sin(jump * Math.PI) * 0.7;
  } else {
    boba.userData.body.position.y = Math.abs(Math.sin(t * 2)) * 0.03;
  }
  { const sw = walk ? Math.sin(walk.dist * 6.4) * 0.6 : 0, u = boba.userData;
    u.legs[0].rotation.x = sw; u.legs[1].rotation.x = -sw; u.arms[0].rotation.x = -sw * 0.8; u.arms[1].rotation.x = sw * 0.8; }
  boba.userData.tail.rotation.z = Math.sin(t * 3) * 0.3;
  boba.userData.head.rotation.z = Math.sin(t * 1.3) * 0.06;
  // camera glide
  if (camAnim) {
    camAnim.t = Math.min(1, camAnim.t + dt * 1.4); const e = camAnim.t < 0.5 ? 2 * camAnim.t * camAnim.t : 1 - Math.pow(-2 * camAnim.t + 2, 2) / 2;
    const nt = camAnim.from.clone().lerp(camAnim.to, e), off = camera.position.clone().sub(controls.target);
    controls.target.copy(nt); camera.position.copy(nt).add(off);
    if (camAnim.t >= 1) camAnim = null;
  }
  // marker over the level to play
  const cur = currentLevel(); marker.visible = unlocked(cur) && !(cur.final && isCleared(cur.id));
  marker.position.set(cur.x, 4.6 + Math.sin(t * 2.5) * 0.25 + (cur.id === 'home' ? 1.2 : 0), cur.z - cur.r * 0.15);
  marker.rotation.y = t * 1.8;
  // little things that move
  islandGroups.forEach(g => g.traverse(o => {
    if (o.userData.flag) o.rotation.y = Math.sin(t * 4 + g.position.x) * 0.35;
    if (o.userData.spin) o.rotation.y = t * 1.2;
    if (o.userData.beamPivot) o.rotation.y = t * 0.8;
    if (o.userData.bob) o.position.y = Math.sin(t * 2 + g.position.z) * 0.12;
    if (o.userData.beacon) o.material.emissiveIntensity = (Math.sin(t * 5) + 1) / 2;
  }));
  clouds.forEach(c => { c.position.x += c.userData.v * dt; if (c.position.x > 50) c.position.x = -50; });
  boats.forEach(b => { const u = b.userData; b.position.x = u.x0 + Math.sin(t * 0.25 * u.v + u.ph) * 4; b.rotation.y = Math.cos(t * 0.25 * u.v + u.ph) > 0 ? 0 : Math.PI; b.rotation.z = Math.sin(t * 1.5 + u.ph) * 0.06; b.position.y = -0.45 + Math.sin(t * 1.7 + u.ph) * 0.06; });
  const a = BY.arrival; plane3d.position.set(a.x + Math.cos(t * 0.5) * 6, 6 + Math.sin(t) * 0.3, a.z + Math.sin(t * 0.5) * 6); plane3d.rotation.y = -t * 0.5 - Math.PI / 2 + Math.PI; plane3d.rotation.z = 0.25;
  controls.update();
  renderer.render(scene, camera);
  placeLabels();
}
const tmpV = new THREE.Vector3();
function placeLabels() {
  const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
  labels.forEach(({ l, el }) => {
    tmpV.set(l.x, -0.4, l.z + l.r * 1.25).project(camera);
    const vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.2 && Math.abs(tmpV.y) < 1.2;
    el.style.display = vis ? '' : 'none';
    if (vis) el.style.transform = 'translate(-50%,-50%) translate(' + ((tmpV.x + 1) / 2 * w).toFixed(1) + 'px,' + ((1 - tmpV.y) / 2 * h).toFixed(1) + 'px)';
  });
}

/* ======================= game flow ======================= */
let openId = null, run = null;
function tapLevel(l) {
  if (!unlocked(l)) { say(U().talkLocked, 'talkLocked'); shake(l); return; }
  walkTo(l, () => openLevel(l));
}
function shake(l) { const lab = labels.find(x => x.l === l); if (lab) { lab.el.classList.remove('shake'); void lab.el.offsetWidth; lab.el.classList.add('shake'); } }
let talkKey = null;
function say(text, key) { if (key) talkKey = key; else talkKey = null; const t = $('q-talk-t'); t.textContent = text; const b = $('q-talk'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }

function openLevel(l, keep) {
  openId = l.id; const u = U(), T = l[L()];
  $('q-p-num').textContent = l.n ? fmt(u.level, { n: l.n }) : '★'; $('q-p-num').style.background = l.c;
  $('q-p-title').textContent = T.t; $('q-p-tag').textContent = T.tag;
  const body = $('q-p-body');
  if (!keep || !run) {
    run = null;
    if (l.id === 'home') body.innerHTML = homeHTML();
    else if (l.final) body.innerHTML = '<p class="q-intro">' + esc(fmt(u.finalIntro, { p: PASS(l), t: 8 })) + '</p><div class="q-act"><button class="q-btn" data-act="start">' + esc(u.start) + '</button><a class="q-btn ghost" href="quiz.html">' + esc(u.open) + '</a></div>';
    else body.innerHTML = briefHTML(l);
  } else renderQ();
  $('q-panel').hidden = false; $('q-dim').hidden = false; document.body.classList.add('q-open');
  if (!keep) setTimeout(() => $('q-p-x').focus(), 30);
}
function closePanel() { $('q-panel').hidden = true; $('q-dim').hidden = true; openId = null; run = null; document.body.classList.remove('q-open'); }
function homeHTML() {
  const u = U(); let ck = {}; try { ck = JSON.parse(localStorage.getItem(CK_KEY)) || {}; } catch (e) {}
  return '<p class="q-intro">' + esc(u.homeIntro) + '</p><h3>' + esc(u.checklist) + '</h3><ul class="q-ck">' +
    CK.map(c => '<li><label><input type="checkbox" data-ck="' + c[0] + '"' + (ck[c[0]] ? ' checked' : '') + '><span>' + esc(L() === 'zh' ? c[2] : c[1]) + '</span></label></li>').join('') +
    '</ul><p><a class="q-link" href="' + ROUTE + '" target="_blank" rel="noopener">' + esc(u.route) + ' ↗</a></p>' +
    '<div class="q-act"><button class="q-btn" data-act="home">' + esc(u.go) + '</button></div>';
}
function briefHTML(l) {
  const u = U(), T = l[L()];
  return '<h3>' + esc(u.brief) + '</h3><p class="q-muted">' + esc(u.briefSub) + '</p><ul class="q-facts">' +
    T.f.map(f => '<li><a href="' + l.page + (f[2].charAt(0) === '#' ? f[2] : '#find=' + encodeURIComponent(f[2])) + '"><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span><i aria-hidden="true">→</i></a></li>').join('') +
    '</ul><p class="q-muted">' + esc(fmt(u.needs, { p: PASS(l) })) + '</p><div class="q-act"><button class="q-btn" data-act="start">' + esc(u.start) + '</button><a class="q-btn ghost" href="' + l.page + '">' + esc(u.open) + '</a></div>';
}
function startRun(l) { run = { l, qs: questionsFor(l), i: 0, c: 0, picked: null }; renderQ(); }
function renderQ() {
  if (run.done) return renderResult();
  const u = U(), r = run, q = r.qs[r.i], Q = q[L()];
  let h = '<div class="q-prog"><span>' + esc(fmt(u.qOf, { n: r.i + 1, t: r.qs.length })) + '</span><div class="q-dots">' + r.qs.map((x, k) => '<i class="' + (k < r.i ? 'd' : k === r.i ? 'n' : '') + '"></i>').join('') + '</div></div>';
  h += '<p class="q-q">' + esc(Q.q) + '</p><div class="q-opts">' + Q.o.map((o, k) => {
    let cls = ''; if (r.picked !== null) { if (k === q.ans) cls = ' ok'; else if (k === r.picked) cls = ' no'; }
    return '<button type="button" class="q-opt' + cls + '" data-opt="' + k + '"' + (r.picked !== null ? ' disabled' : '') + '><span>' + 'ABCD'[k] + '</span>' + esc(o) + '</button>';
  }).join('') + '</div>';
  if (r.picked !== null) {
    const ok = r.picked === q.ans;
    h += '<div class="q-fb ' + (ok ? 'ok' : 'no') + '"><b>' + esc(ok ? u.right : u.wrong) + '</b> ' + esc(Q.x) + '</div>';
    h += '<div class="q-act"><button class="q-btn" data-act="next">' + esc(r.i + 1 < r.qs.length ? u.next : u.finish) + '</button></div>';
  }
  $('q-p-body').innerHTML = h;
}
function pick(k) {
  const r = run; if (r.picked !== null) return;
  r.picked = k; if (k === r.qs[r.i].ans) { r.c++; burst(14); }
  renderQ();
}
function nextQ() {
  const r = run; r.i++; r.picked = null;
  if (r.i >= r.qs.length) { r.done = true; r.stars = starsFor(r.l, r.c); if (r.stars > (S.stars[r.l.id] || 0)) S.stars[r.l.id] = r.stars; save(S); relabel(true); }
  renderQ();
}
function renderResult() {
  const u = U(), r = run, l = r.l, pass = r.stars > 0;
  let h = '<div class="q-res ' + (pass ? 'pass' : 'fail') + '"><div class="q-big">' + '★★★'.slice(0, r.stars) + '<i>' + '★★★'.slice(r.stars) + '</i></div>' +
    '<h3>' + esc(pass ? u.passT : u.failT) + '</h3><p>' + esc(fmt(u.score, { c: r.c, t: r.qs.length })) + (pass ? '' : ' ' + esc(fmt(u.needs, { p: PASS(l) }))) + '</p></div><div class="q-act">';
  if (pass && l.final) h += '<button class="q-btn" data-act="cert">' + esc(u.cert) + '</button>';
  else if (pass) h += '<button class="q-btn" data-act="nextlvl">' + esc(u.nextLvl) + '</button>';
  h += '<button class="q-btn ghost" data-act="retry">' + esc(u.retry) + '</button></div>';
  $('q-p-body').innerHTML = h;
  if (r.shown) return; r.shown = true;
  if (pass) { burst(60); say(l.final ? u.talkDone : u.talkPass, l.final ? 'talkDone' : 'talkPass'); jump = 1; } else say(u.talkFail, 'talkFail');
}
function showCert() {
  const u = U(); closePanel();
  $('q-cert-h').textContent = u.certT; $('q-cert-b').textContent = u.certB; $('q-cert-l').textContent = u.certName;
  $('q-cert-s').textContent = u.allStars + ': ' + totalStars() + ' / ' + PLAY.length * 3 + ' ★';
  $('q-cert-d').textContent = new Date().toLocaleDateString(L() === 'zh' ? 'zh-TW' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  $('q-cert-p').textContent = u.print; $('q-cert-x').setAttribute('aria-label', u.close);
  $('q-cert').hidden = false; burst(90);
}

function burst(n) {
  if (reduce) return;
  const box = $('q-confetti'), cols = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#f78c6b', '#c8102e'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    s.style.left = (40 + Math.random() * 20) + '%'; s.style.background = cols[i % cols.length];
    s.style.setProperty('--dx', (Math.random() * 600 - 300) + 'px'); s.style.setProperty('--dy', (-200 - Math.random() * 300) + 'px'); s.style.setProperty('--r', (Math.random() * 720) + 'deg');
    s.style.animationDelay = (Math.random() * 0.15) + 's';
    box.appendChild(s); setTimeout(() => s.remove(), 1800);
  }
}

/* ======================= wiring ======================= */
function bindUI() {
  $('q-p-x').addEventListener('click', closePanel);
  $('q-dim').addEventListener('click', closePanel);
  $('q-focus').addEventListener('click', () => { const c = currentLevel(); focusOn(c); });
  $('q-reset').addEventListener('click', () => { if (confirm(U().resetQ)) { S = { stars: {} }; save(S); placeBobaAt(LEVELS[0]); focusOn(LEVELS[0]); relabel(); say(U().talk0, 'talk0'); } });
  $('q-talk-av').addEventListener('click', hopBoba);
  $('q-p-body').addEventListener('click', e => {
    const o = e.target.closest('[data-opt]'); if (o) return pick(+o.dataset.opt);
    const a = e.target.closest('[data-act]'); if (!a) return;
    const l = BY[openId], act = a.dataset.act;
    if (act === 'start' || act === 'retry') startRun(l);
    else if (act === 'next') nextQ();
    else if (act === 'home') { S.home = 1; save(S); relabel(); closePanel(); burst(30); const n = LEVELS[1]; say(U().talkPass, 'talkPass'); setTimeout(() => tapLevel(n), 400); }
    else if (act === 'nextlvl') { closePanel(); const n = LEVELS[l.n + 1]; if (n) setTimeout(() => tapLevel(n), 300); }
    else if (act === 'cert') showCert();
  });
  $('q-p-body').addEventListener('change', e => {
    const c = e.target.closest('[data-ck]'); if (!c) return;
    let ck = {}; try { ck = JSON.parse(localStorage.getItem(CK_KEY)) || {}; } catch (er) {}
    ck[c.dataset.ck] = c.checked; try { localStorage.setItem(CK_KEY, JSON.stringify(ck)); } catch (er) {}
  });
  $('q-cert-x').addEventListener('click', () => { $('q-cert').hidden = true; });
  $('q-cert-p').addEventListener('click', () => window.print());
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('q-cert').hidden) $('q-cert').hidden = true; else if (openId) closePanel(); }
  });
}
const STYLE_NAMES = { poly: ['Low-poly', '低多邊形'], iso: ['Isometric', '等角插畫'], clay: ['Clay', '黏土定格'], brick: ['Bricks', '積木玩具'], ceramic: ['Ceramic', '陶瓷公仔'], pixel: ['Pixel', '像素'] };
function renderStyles() {
  const z = L() === 'zh' ? 1 : 0;
  $('q-styles').innerHTML = '<span>' + (z ? '風格' : 'Style') + '</span>' + STYLES.map(s => '<a href="?style=' + s + '"' + (s === STYLE ? ' aria-current="true"' : '') + '>' + STYLE_NAMES[s][z] + '</a>').join('');
}
function fallback() {
  const u = U();
  $('q-fallback').hidden = false;
  $('q-fallback').innerHTML = '<p>' + esc(u.fail3d) + '</p><ol>' + LEVELS.map(l => '<li><a href="' + (l.page || '#') + '" data-fb="' + l.id + '">' + esc(l[L()].t) + '</a></li>').join('') + '</ol>';
}

let started = false;
function start() {
  if (started) { relabel(); return; }
  started = true;
  bindUI();
  try { build(); $('q-loading').hidden = true; } catch (e) { console.error(e); $('q-loading').hidden = true; fallback(); return; }
  const k0 = clearedCount() === PLAY.length ? 'talkDone' : 'talk0'; say(U()[k0], k0);
}
document.addEventListener('gmba:langchange', () => { if (!started) start(); else { relabel(); if (talkKey) $('q-talk-t').textContent = U()[talkKey]; if (!$('q-fallback').hidden) fallback(); } });
if (window.GMBA) start(); else setTimeout(() => { if (!started) start(); }, 400);
window.GMBA_QUEST = { levels: LEVELS, state: () => S, render: () => tick() };
