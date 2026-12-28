/* GlobalMBA Quest — a low-poly 3D level map for GlobalMBA students.
   Levels follow the guide: Checklist (centre) → Before You Come → Arrival → Daily Life → Campus Map → Help → Final Quiz. */
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/* ======================= text ======================= */
const UI = {
  en: {
    title: 'GlobalMBA Program', sub: 'Your island guide to studying in Taipei',
    cleared: 'Levels cleared', stars: 'Stars', focus: 'Go to my level', reset: 'Start over',
    resetQ: 'Start over? Your stars and cleared levels will be erased.',
    level: 'Level {n}', locked: 'Locked', lockedMsg: 'Clear the level before to unlock this island.',
    brief: 'Mission briefing', briefSub: 'Tap a card to show or hide the details.',
    start: 'Start the challenge', toTop: 'Back to top', collapse: 'Collapse all', backInfo: 'Back to the info', close: 'Close',
    qOf: 'Question {n} of {t}', next: 'Next', finish: 'See my result', right: 'Correct!', wrong: 'Not quite.',
    passT: 'Level cleared!', failT: 'Almost there!', score: 'You got {c} of {t} right.',
    needs: 'You need {p} correct answers to clear this level.', retry: 'Try again', nextLvl: 'Next level', back: 'Back to the map',
    homeIntro: 'Welcome to Taipei!\nBoba will guide you around six islands.\nEach one teaches you something you need before and after you arrive. Every island is open, so explore them in any order and open any topic you need.',
    checklist: 'Your to-do list', route: 'Airport → campus route (Google Maps)', go: 'All done!', ckReset: 'Start over',
    finalIntro: 'Test what you have learned on this website.',
    cert: 'Certificate', certT: 'Taipei-Ready Explorer', certB: 'has cleared every island of the GlobalMBA Quest at the School of Business, Soochow University.',
    certName: 'Your name', print: 'Print', allStars: 'Total stars',
    talk0: 'Hi, I’m Boba!\nEvery island is open, tap any one to explore.\nExplore whatever you need, in any order.', talkGo: 'Off we go!', talkLocked: 'That island is still locked. Clear the one before it first!',
    talkPass: 'Great job! The next island is open.', talkFail: 'No worries, read the briefing and try again!', talkDone: 'You cleared everything. You’re ready for Taipei!',
    hint: 'Drag to move · Scroll or pinch to zoom · Tap any island to explore',
    fail3d: 'The 3D map could not load on this device. You can still play every level from this list:',
    loading: 'Loading the islands…'
  },
  zh: {
    title: 'GlobalMBA Program', sub: '你的台北留學島嶼指南',
    cleared: '已通關', stars: '星星', focus: '前往目前關卡', reset: '重新開始',
    resetQ: '確定要重新開始嗎？星星和通關紀錄都會清除。',
    level: '第 {n} 關', locked: '未解鎖', lockedMsg: '先通過前一關，才能解鎖這座島。',
    brief: '任務簡報', briefSub: '點一下卡片即可展開或收合詳細內容。',
    start: '開始挑戰', toTop: '回到頂端', collapse: '全部收起', backInfo: '回到資訊頁面', close: '關閉',
    qOf: '第 {n} 題／共 {t} 題', next: '下一題', finish: '看結果', right: '答對了！', wrong: '差一點！',
    passT: '過關！', failT: '再接再厲！', score: '答對 {c} 題，共 {t} 題。',
    needs: '答對 {p} 題才能過關。', retry: '再挑戰一次', nextLvl: '前往下一關', back: '回到地圖',
    homeIntro: '歡迎來到台北！\n貓咪 Boba 會帶你走過六座島。\n每座島都會教你來台灣前後需要知道的事。所有島嶼都已開放，可以依任何順序探索，點開你需要的主題。',
    checklist: '你的待辦清單', route: '機場到學校路線（Google 地圖）', go: '全部完成！', ckReset: '重新開始',
    finalIntro: '測驗一下你在這個網站學到了什麼。',
    cert: '結業證書', certT: '台北生活準備完成', certB: '已完成東吳大學商學院 GlobalMBA 闖關島的所有關卡。',
    certName: '你的名字', print: '列印', allStars: '星星總數',
    talk0: '嗨，我是 Boba！\n每座島都可以隨時點開探索。\n依照自己的需要自由探索吧。', talkGo: '出發囉！', talkLocked: '這座島還沒解鎖，先通過前一關吧！',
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
    en: { t: 'Quiz', tag: 'How ready are you for Taipei?' }, zh: { t: '測驗', tag: '你準備好來台北了嗎？' } }
];
// the Checklist island sits in the middle; the six topic islands form a ring around it
const RING = { x: 0, z: -13, r: 13 };
// the final lighthouse island stands on its own behind the ring
const RINGED = LEVELS.filter(l => l.n > 0 && !l.final).length;
LEVELS.forEach((l, k) => { if (!k) { l.x = RING.x; l.z = RING.z; return; } if (l.final) { l.x = RING.x; l.z = RING.z - RING.r - 10; return; } const a = Math.PI / 2 + (k - 1) * 2 * Math.PI / RINGED; l.x = RING.x + Math.cos(a) * RING.r; l.z = RING.z + Math.sin(a) * RING.r; });
const BY = {}; LEVELS.forEach(l => { BY[l.id] = l; });
// roads: the outer ring first (so routes prefer it), then a spoke from the centre to every island
const LINKS = [];
for (let k = 1; k <= RINGED; k++) LINKS.push([k, k % RINGED + 1]);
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
const ADDR_UI = {
  en: { k: 'Campus address', n: 'Downtown Campus', a: 'No. 56, Sec. 1, Guiyang St., Zhongzheng Dist., Taipei City', z: '臺北市中正區貴陽街一段56號', cp: 'Copy address', ok: 'Copied!' },
  zh: { k: '校區地址', n: '城中校區', a: '臺北市中正區貴陽街一段56號', z: '', cp: '複製地址', ok: '已複製！' }
};
const CP_IC = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
function addrHTML() {
  const a = ADDR_UI[L()];
  return '<div class="q-addr"><span class="q-addr-k">' + esc(a.k) + '</span><div class="q-addr-h"><h3>' + esc(a.n) + '</h3><button type="button" class="q-addr-cp" data-copy="' + esc(a.a) + '">' + CP_IC + '<span>' + esc(a.cp) + '</span></button></div><p class="q-addr-a">' + esc(a.a) + '</p>' + (a.z ? '<p class="q-addr-z" lang="zh-Hant">' + esc(a.z) + '</p>' : '') + '<p class="q-addr-r"><a class="q-link" href="' + ROUTE + '" target="_blank" rel="noopener">' + esc(U().route) + ' ↗</a></p></div>';
}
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

/* ---------- low-poly materials ---------- */
function makeMat(color, extra) {
  extra = extra || {};
  return new THREE.MeshStandardMaterial(Object.assign({ color, flatShading: true, roughness: 0.85, metalness: 0 }, extra));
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
  geo = geo.clone(); geo.deleteAttribute('normal'); geo.deleteAttribute('uv');
  geo = mergeVertices(geo, 0.001);
  const p = geo.attributes.position, r = rnd(seed || 7);
  let top = -Infinity; if (keepTop) for (let i = 0; i < p.count; i++) top = Math.max(top, p.getY(i));
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), flat = keepTop && Math.abs(y - top) < 1e-3;
    p.setXYZ(i, p.getX(i) + (r() - 0.5) * amt, flat ? y + (r() - 0.5) * amt * 0.15 : y + (r() - 0.5) * amt * 0.6, p.getZ(i) + (r() - 0.5) * amt);
  }
  geo = geo.toNonIndexed();
  geo.computeVertexNormals();
  return geo;
}
function mesh(geo, color, x, y, z, extra) {
  const m = new THREE.Mesh(geo, typeof color === 'string' ? M(color, extra) : color);
  m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true;
  return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

let renderer, scene, camera, controls, sea, seaBase, clock, boba, raycaster, pointer, beam, plane3d, swimRing;
const isletGroups = [], LANDS = []; // small scenery islands Boba can also visit
const islandGroups = [], labels = [], clouds = [], boats = [];
const TOP = 0.3; // height of the grass

function tree(seed) {
  const r = rnd(seed), g = new THREE.Group(), tall = r() > 0.45, s = 0.75 + r() * 0.5;
  g.add(mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.5, 5), COL.trunk, 0, 0.25, 0));
  if (tall) {
    g.add(mesh(facet(new THREE.ConeGeometry(0.55, 1.1, 6), 0.08, seed), r() > 0.5 ? COL.leaf : COL.leaf2, 0, 0.95, 0));
    g.add(mesh(facet(new THREE.ConeGeometry(0.42, 0.8, 6), 0.06, seed + 1), COL.leaf2, 0, 1.45, 0));
  } else {
    g.add(mesh(facet(new THREE.IcosahedronGeometry(0.55, 0), 0.12, seed), r() > 0.5 ? COL.leaf : COL.leaf2, 0, 0.95, 0));
  }
  g.scale.setScalar(s); g.rotation.y = r() * 6;
  return g;
}
function rock(seed, s) { const m = mesh(facet(new THREE.DodecahedronGeometry(0.35, 0), 0.12, seed), rnd(seed)() > 0.5 ? COL.rock : COL.rock2, 0, 0, 0); m.scale.set(s, s * 0.7, s); return m; }

function islandBase(r, seed) {
  const g = new THREE.Group();
  g.add(mesh(facet(new THREE.CylinderGeometry(r * 1.1, r * 0.55, 2.4, 9, 2), 0.35, seed), COL.rock, 0, -1.75, 0));
  g.add(mesh(facet(new THREE.CylinderGeometry(r * 1.12, r * 1.2, 0.5, 10, 1), 0.3, seed + 1, true), COL.sand, 0, -0.35, 0));
  g.add(mesh(facet(new THREE.CylinderGeometry(r * 0.9, r * 0.98, 0.5, 9, 1), 0.28, seed + 2, true), COL.grass, 0, 0.05, 0));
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
    // a parked plane, nose pointing right
    const pl = new THREE.Group(); pl.position.set(0.95, TOP, 0.05); pl.rotation.y = 0.5; pl.scale.setScalar(0.75);
    const Y = 0.5;
    const body = mesh(new THREE.CylinderGeometry(0.26, 0.26, 1.9, 8), COL.white, 0, Y, 0); body.rotation.z = Math.PI / 2; pl.add(body);
    const nose = mesh(new THREE.ConeGeometry(0.26, 0.45, 8), COL.white, 1.17, Y, 0); nose.rotation.z = -Math.PI / 2; pl.add(nose);
    const tail = mesh(new THREE.ConeGeometry(0.26, 0.6, 8), COL.white, -1.25, Y + 0.04, 0); tail.rotation.z = Math.PI / 2; pl.add(tail);
    pl.add(mesh(box(0.22, 0.1, 0.4), '#2c4a5c', 1.12, Y + 0.12, 0));
    pl.add(mesh(box(1.3, 0.08, 0.02), COL.glass, 0.05, Y + 0.08, 0.25));
    pl.add(mesh(box(1.3, 0.08, 0.02), COL.glass, 0.05, Y + 0.08, -0.25));
    pl.add(mesh(box(1.9, 0.07, 0.02), '#3f8fd0', 0, Y - 0.08, 0.26));
    pl.add(mesh(box(0.55, 0.06, 2.3), '#d9e3ec', 0.05, Y - 0.06, 0));
    pl.add(mesh(box(0.3, 0.05, 0.95), '#d9e3ec', -1.25, Y + 0.08, 0));
    pl.add(mesh(box(0.42, 0.55, 0.06), '#c8102e', -1.3, Y + 0.38, 0));
    [-0.65, 0.65].forEach(z => { const en = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.4, 8), '#9fb3c4', 0.2, Y - 0.2, z); en.rotation.z = Math.PI / 2; pl.add(en); });
    [[0.85, 0], [-0.15, 0.18], [-0.15, -0.18]].forEach(p => {
      pl.add(mesh(box(0.04, 0.2, 0.04), '#555', p[0], 0.2, p[1]));
      const w = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.07, 8), '#333', p[0], 0.08, p[1]); w.rotation.x = Math.PI / 2; pl.add(w);
    });
    g.add(pl);
    return g;
  },
  daily() {
    const g = new THREE.Group();
    const bus = new THREE.Group(); bus.position.set(-0.6, TOP, 0.6); bus.rotation.y = -0.25;
    bus.add(mesh(box(2.2, 0.9, 0.9), COL.white, 0, 0.6, 0));
    bus.add(mesh(box(2.22, 0.22, 0.92), '#18a36b', 0, 0.42, 0));
    bus.add(mesh(box(2.0, 0.3, 0.02), '#2c4a5c', 0, 0.82, 0.46));
    bus.add(mesh(box(0.02, 0.4, 0.7), '#2c4a5c', 1.11, 0.78, 0));
    [-0.7, 0.7].forEach(x => [0.42, -0.42].forEach(z => bus.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 8), '#333', x, 0.16, z))));
    bus.children.filter(c => c.geometry.type === 'CylinderGeometry').forEach(c => { c.rotation.x = Math.PI / 2; });
    g.add(bus);
    const bike = new THREE.Group(); bike.position.set(1.05, TOP, 1.05); bike.rotation.y = 0.6;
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
    return g;
  }
};

/* ---------- Boba the cat, made of polygons ---------- */
// a round, all-black cartoon cat (cream eyes, pink ears and nose, tail behind)
function makeChubbyCat() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const fur = '#3b3337', fur2 = '#463e42', pink = '#efa3a8';
  const CM = col => M(col), DET = 1; // low-poly: faceted balls, flat shading
  const S = (geo, col, x, y, z) => mesh(geo, CM(col), x, y, z);
  const ball = (r, d) => new THREE.IcosahedronGeometry(r, d == null ? DET : Math.min(d, DET));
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
  const dome = (grp, r, col, z, x, y) => { const m = mesh(new THREE.SphereGeometry(r, 16, 10), CM(col), x || 0, y || 0, z); m.scale.z = 0.25; m.castShadow = false; grp.add(m); };
  [-1, 1].forEach(sd => {
    const eye = stick(sd * 0.27, 0.04);
    dome(eye, 0.128, '#f3d98f', 0);                                  // cream iris
    dome(eye, 0.094, '#2a1f1d', 0.02, -sd * 0.022, 0.012);             // big dark pupil, looking in and up
    dome(eye, 0.03, '#ffffff', 0.036, -sd * 0.022 + 0.035, 0.045);    // highlight
  });
  const nose = stick(0, -0.13); const nm = mesh(new THREE.ConeGeometry(0.045, 0.05, 3), CM('#c9787e'), 0, 0, 0.012); nm.rotation.x = -Math.PI / 2; nm.rotation.z = Math.PI; nm.scale.set(1.3, 1, 0.5); nose.add(nm);
  const mouth = stick(0, -0.2);
  [-1, 1].forEach(sd => { const a = mesh(new THREE.TorusGeometry(0.035, 0.008, 4, 10, Math.PI), CM('#1a1416'), sd * 0.035, 0.012, 0.006); a.rotation.z = Math.PI; mouth.add(a); });
  [-1, 1].forEach(sd => [-0.06, 0, 0.06].forEach((dy, i) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.32, 4), new THREE.MeshBasicMaterial({ color: '#5a5256' }));
    w.position.set(sd * 0.68, -0.14 + dy * 0.6, 0.12); w.rotation.z = Math.PI / 2 + sd * (dy * 2.2); head.add(w);
  }));
  g.userData = { body, tail, head, legs, arms: [new THREE.Group(), new THREE.Group()] };
  g.scale.setScalar(0.82);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function makeBoba() { return makeChubbyCat(); } // one cat design for every style


let bobaPic = '';
const bobaImg = () => bobaPic ? '<img src="' + bobaPic + '" alt="" width="72" height="72">' : '<svg viewBox="0 0 60 70" width="62" height="72"><use href="#boba-art"/></svg>';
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
    bobaPic = r.domElement.toDataURL('image/png'); document.querySelectorAll('.q-ck-boba').forEach(el => { el.innerHTML = bobaImg(); });
    const img = new Image(); img.src = r.domElement.toDataURL('image/png'); img.alt = ''; img.width = 56; img.height = 56;
    const av = $('q-talk-av'); av.querySelectorAll('svg, img').forEach(x => x.remove()); av.appendChild(img);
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
    el.innerHTML = '<span class="q-n">' + (l.final ? '★' : ok ? String(l.n).padStart(2, '0') : '🔒') + '</span><b>' + esc(t) + '</b>';
    el.classList.toggle('lock', !ok);
    el.setAttribute('aria-label', (l.n ? fmt(u.level, { n: l.n }) + ' ' : '') + t + (ok ? '' : ' · ' + u.locked));
  });
  $('q-title').textContent = u.title; $('q-sub').textContent = u.sub;
  if ($('q-reset')) $('q-reset').lastChild.textContent = ' ' + u.reset;
  $('q-hint').textContent = u.hint;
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
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  const bg = document.createElement('canvas'); bg.width = 2; bg.height = 256;
  const cx = bg.getContext('2d'), gr = cx.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, COL.sky1); gr.addColorStop(1, COL.sky2);
  cx.fillStyle = gr; cx.fillRect(0, 0, 2, 256);
  const bgt = new THREE.CanvasTexture(bg); bgt.colorSpace = THREE.SRGBColorSpace; scene.background = bgt;
  scene.fog = new THREE.Fog(COL.sky2, 45, 110);
  const narrow = $('q-world').clientWidth < 700;
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400); camera.position.set(0, narrow ? 25 : 18, narrow ? 28 : 20);

  scene.add(new THREE.HemisphereLight('#e8f6ff', '#5f8a5a', 1.1));
  const sun = new THREE.DirectionalLight('#fff4dc', 2.1); sun.position.set(14, 26, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 90 });
  sun.target.position.set(0, 0, -20); scene.add(sun, sun.target);

  // faceted sea
  const sg = new THREE.PlaneGeometry(220, 220, 70, 70); sg.rotateX(-Math.PI / 2);
  sea = new THREE.Mesh(sg.toNonIndexed(), M(COL.sea, { roughness: 0.55 })); sea.position.set(0, -0.6, -20); sea.receiveShadow = true;
  seaBase = Float32Array.from(sea.geometry.attributes.position.array); scene.add(sea);

  // islands
  LEVELS.forEach((l, k) => {
    const g = new THREE.Group(); g.position.set(l.x, 0, l.z); g.userData.id = l.id;
    g.add(islandBase(l.r, 11 + k * 17));
    const lm = LANDMARK[l.id](); lm.position.z = -l.r * 0.15; lm.traverse(o => { if (o.isMesh) o.userData.lm = true; }); g.add(lm);
    // keep trees off the paths from Boba's spot to both bridges
    const sp = [0, l.r * 0.45], ends = NEI[k].map(j => LEVELS[j]).map(b => { const dx = b.x - l.x, dz = b.z - l.z, d = Math.hypot(dx, dz); return [dx / d * l.r, dz / d * l.r]; });
    const nearSeg = (x, z, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz))); return Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t) < 0.85; };
    const nBefore = g.children.length;
    addTrees(g, l.r, 5 + k * 31, (x, z) => (Math.abs(x) < l.r * 0.62 && z < l.r * 0.25) || (Math.abs(x) < 0.7 && z > 0) || ends.some(e => nearSeg(x, z, sp, e)));
    if (l.id === 'daily') {
      // the trees left of the bus hid its front: keep one fewer and move the rest behind the bus
      const left = g.children.slice(nBefore).filter(t => t.position.x < -0.9 && t.position.z > -1.6).sort((a, b) => b.position.z - a.position.z);
      if (left.length) g.remove(left.shift());
      left.forEach((t, i) => t.position.set(-1.55 + i * 0.9, TOP, -1.75));
      // the front-right tree hid the bike: make it smaller
      g.children.slice(nBefore).forEach(t => { if (t.position.x > 1 && t.position.z > 0.8) { t.scale.setScalar(0.6); t.position.z = 0.35; } });
    }
    // lock shown on locked islands
    const lock = new THREE.Group();
    lock.add(mesh(box(0.9, 0.75, 0.4), '#9aa5b1', 0, 1.0, 0));
    const sh = mesh(new THREE.TorusGeometry(0.3, 0.08, 4, 8, Math.PI), '#7d8894', 0, 1.38, 0); lock.add(sh);
    lock.add(mesh(box(0.14, 0.25, 0.42), '#4a5560', 0, 0.98, 0));
    lock.userData.bob = true; g.add(lock); g.userData.lock = lock;
    g.traverse(o => { o.userData.level = l.id; });
    islandGroups.push(g); scene.add(g);
  });

  // no bridges: Boba swims between islands (see tick)
  swimRing = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 6, 24), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7 }));
  swimRing.rotation.x = -Math.PI / 2; swimRing.visible = false; scene.add(swimRing);

  // scenery: islets, mountains, Taipei skyline, clouds, boats
  const r = rnd(99);
  [[-24, -4, 2], [24, -10, 2.4], [-25, -24, 1.6], [25, -30, 2], [-20, -40, 2.2], [20, 7, 1.4], [-17, 9, 1.2], [14, -44, 1.6]].forEach(([x, z, s], k) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.add(islandBase(s, 300 + k * 7)); addTrees(g, s, 400 + k, () => false); scene.add(g); isletGroups.push(g); LANDS.push({ x, z, r: s });
  });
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
  [[0, 4, '#f59aa6'], [9, -40, '#ffd166'], [-20, -30, '#7fd3f0'], [19, 3, '#9be29b']].forEach(([x, z, sail], k) => {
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

  controls = new MapControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.screenSpacePanning = false;
  controls.minDistance = 8; controls.maxDistance = 45; controls.maxPolarAngle = 1.15; controls.minPolarAngle = 0.5;
  controls.target.set(0, 0, -6);
  controls.addEventListener('change', () => { // keep the camera over the islands
    const t = controls.target;
    const cx = Math.max(-20, Math.min(20, t.x)), cz = Math.max(-42, Math.min(8, t.z));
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
    const hit = raycaster.intersectObjects(islandGroups.concat(isletGroups, [sea]), true)[0];
    const lvl = hit && BY[hit.object.userData.level];
    if (lvl && hit.object.userData.lm) tapLevel(lvl); // a building: go to the stand point and open the level
    else if (lvl) { // anywhere on a level island: walk to that spot, then open its mission card
      const dx = hit.point.x - lvl.x, dz = hit.point.z - lvl.z, d = Math.hypot(dx, dz), m = Math.min(1, lvl.r * 0.82 / (d || 1));
      walkTo(lvl, () => openLevel(lvl), new THREE.Vector3(lvl.x + dx * m, TOP, lvl.z + dz * m));
    } else if (hit) { // water or a scenery islet: Boba goes straight there
      walkTo(null, null, new THREE.Vector3(Math.max(-60, Math.min(60, hit.point.x)), TOP, Math.max(-70, Math.min(40, hit.point.z))));
    }
    else if (raycaster.intersectObject(boba, true).length) hopBoba();
  });
  window.addEventListener('resize', resize);
  makeLabels(); resize();
  placeBobaAt(BY.home); focusOn(BY.home, true); // Boba always starts on the Checklist island in the middle
  clock = new THREE.Clock();
  renderer.setAnimationLoop(tick);
  tick();
}

function resize() {
  const w = $('q-world').clientWidth, h = $('q-world').clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.fov = w < 700 ? 52 : 40;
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
const isLand = (x, z) => LEVELS.concat(LANDS).some(l => Math.hypot(x - l.x, z - l.z) < l.r * 0.93);
function walkTo(l, then, dest) {
  // Boba teleports: vanishes, then pops up at the tapped spot (swimming if it is water)
  dest = dest || stand(l);
  const far = Math.hypot(dest.x - boba.position.x, dest.z - boba.position.z) > 8;
  if (l) { S.at = l.id; save(S); }
  if (reduce) { boba.position.copy(dest); if (then) then(); return; }
  walk = null; boba.position.set(dest.x, isLand(dest.x, dest.z) ? TOP : -0.95, dest.z); boba.rotation.y = 0;
  pop = 1; if (then) setTimeout(then, 250);
  if (l && far) focusOn(l);
}
function hopBoba() { if (!walk) jump = 1; }
let jump = 0, pop = 0;

function tick() {
  const dt = clock ? Math.min(0.05, clock.getDelta()) : 0.016, t = clock ? clock.elapsedTime : 0;
  // sea
  if (!reduce) {
    const p = sea.geometry.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { const x = seaBase[i], z = seaBase[i + 2]; p[i + 1] = Math.sin(x * 0.45 + t * 1.2) * 0.12 + Math.cos(z * 0.5 + t * 0.9) * 0.12; }
    sea.geometry.attributes.position.needsUpdate = true; sea.geometry.computeVertexNormals();
  }
  // walking
  if (walk) {
    const tgt = walk.pts[walk.i], d = tgt.clone().sub(boba.position); d.y = 0;
    const len = d.length(), mv = 22 * dt;
    if (len > 0.001) boba.rotation.y = Math.atan2(d.x, d.z);
    if (len <= mv) { boba.position.x = tgt.x; boba.position.z = tgt.z; walk.i++; }
    else { boba.position.addScaledVector(d.normalize(), mv); }
    walk.dist += mv;
    // swim when Boba is off an island: sink into the water and paddle
    const onLand = isLand(boba.position.x, boba.position.z);
    boba.position.y += ((onLand ? TOP : -0.95) - boba.position.y) * Math.min(1, dt * 12);
    boba.userData.body.position.y = Math.abs(Math.sin(walk.dist * 3.2)) * 0.22;
    if (walk.i >= walk.pts.length) { const cb = walk.then; walk = null; boba.userData.body.position.y = 0; boba.position.y = isLand(boba.position.x, boba.position.z) ? TOP : -0.95; boba.rotation.y = 0; if (cb) cb(); }
  } else if (pop > 0) { // teleport pop: grow back with a little overshoot
    pop = Math.max(0, pop - dt * 4); const k = 1 - pop; boba.userData.body.scale.setScalar(k < 1 ? 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2) : 1); boba.userData.body.position.y = 0;
  } else if (jump > 0) {
    jump = Math.max(0, jump - dt * 2.2); boba.userData.body.position.y = Math.sin(jump * Math.PI) * 0.7;
  } else {
    boba.userData.body.position.y = Math.abs(Math.sin(t * 2)) * 0.03;
  }
  { const sw = walk ? Math.sin(walk.dist * 6.4) * 0.6 : 0, u = boba.userData;
    u.legs[0].rotation.x = sw; u.legs[1].rotation.x = -sw; u.arms[0].rotation.x = -sw * 0.8; u.arms[1].rotation.x = sw * 0.8; }
  boba.userData.tail.rotation.z = Math.sin(t * 3) * 0.3;
  { const sw = boba.position.y < -0.2; swimRing.visible = sw; if (sw) { swimRing.position.set(boba.position.x, -0.5, boba.position.z); swimRing.scale.setScalar(1 + Math.sin(t * 8) * 0.12); } }
  boba.userData.head.rotation.z = Math.sin(t * 1.3) * 0.06;
  // camera glide
  if (camAnim) {
    camAnim.t = Math.min(1, camAnim.t + dt * 1.4); const e = camAnim.t < 0.5 ? 2 * camAnim.t * camAnim.t : 1 - Math.pow(-2 * camAnim.t + 2, 2) / 2;
    const nt = camAnim.from.clone().lerp(camAnim.to, e), off = camera.position.clone().sub(controls.target);
    controls.target.copy(nt); camera.position.copy(nt).add(off);
    if (camAnim.t >= 1) camAnim = null;
  }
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
function say(text, key) { if (key) talkKey = key; else talkKey = null; const t = $('q-talk-t'); t.innerHTML = esc(text).replace(/\n/g, '<br>'); const b = $('q-talk'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }

function openLevel(l, keep) {
  openId = l.id; const u = U(), T = l[L()];
  $('q-p-num').textContent = '★'; $('q-p-num').style.display = l.n && !l.final ? 'none' : ''; $('q-p-num').style.background = l.c;
  $('q-p-title').textContent = T.t; $('q-p-tag').textContent = T.tag;
  const body = $('q-p-body');
  if (!keep || !run) {
    run = null;
    if (l.id === 'home') body.innerHTML = homeHTML();
    else if (l.final) body.innerHTML = quizHTML(l);
    else { body.innerHTML = briefHTML(l); if (EMBED[l.id]) loadIcons(l); }
  } else renderQ();
  $('q-panel').hidden = false; $('q-dim').hidden = false; document.body.classList.add('q-open');
  if (!keep) setTimeout(() => $('q-p-x').focus(), 30);
}
function closePanel() { $('q-panel').hidden = true; $('q-dim').hidden = true; openId = null; run = null; document.body.classList.remove('q-open'); }
function homeHTML() {
  const u = U(); let ck = {}; try { ck = JSON.parse(localStorage.getItem(CK_KEY)) || {}; } catch (e) {}
  return '<span class="q-ck-bw"><span class="q-ck-boba" aria-hidden="true">' + bobaImg() + '</span><b class="q-ck-name">Boba</b></span><p class="q-intro">' + esc(u.homeIntro).replace(/\n/g, '<br>') + '</p><h3>' + esc(u.checklist) + '</h3><ul class="q-ck">' +
    CK.map(c => '<li><label><input type="checkbox" data-ck="' + c[0] + '"' + (ck[c[0]] ? ' checked' : '') + '><span>' + esc(L() === 'zh' ? c[2] : c[1]) + '</span></label></li>').join('') +
    '</ul><div class="q-act"><button class="q-btn" data-act="home">' + esc(u.go) + '</button><button class="q-btn ghost" data-act="ckreset"><span aria-hidden="true" style="margin-right:6px">↺</span>' + esc(u.ckReset) + '</button></div>';
}
// which part of each guide page every briefing card shows when opened (see embed mode in main.js)
const EMBED = {
  before: ['#b-visa', '#b-weather', '#b-power', '#b-mobile', '#b-money'],
  arrival: ['.way-h2|.tgrid', '#route-mrt', '#route-bus', '#route-taxi'],
  daily: ['.dcard.intro', '[data-anchor=mrt]', '[data-anchor=bus]', '[data-anchor=youbike]'],
  campus: ['.rg', '.addr', 'range:[data-i18n=imT]', 'range:[data-i18n=bmT]'],
  help: ['range:#emergency', 'range:#medical', 'range:#insurance']
};
function toggleFact(btn) {
  const li = btn.parentElement, box = li.querySelector('.q-fx-b'), open = btn.getAttribute('aria-expanded') !== 'true', l = BY[openId];
  btn.setAttribute('aria-expanded', open ? 'true' : 'false'); li.classList.toggle('open', open); box.hidden = !open;
  if (open && !box.firstChild && l && EMBED[l.id]) {
    const f = document.createElement('iframe'); f.className = 'q-fx-frame'; f.title = btn.querySelector('b').textContent; f.setAttribute('scrolling', 'no');
    f.src = l.page + '?noic=1&embed=' + encodeURIComponent(EMBED[l.id][+btn.dataset.fx]); box.appendChild(f);
  }
}
// icons for the card titles, read once per island from the guide page itself
const ICONS = {}, iconFrames = {};
// simple stand-in icons for the parts whose guide section has no icon of its own
const ICP = d => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
const ICON_FB = {
  arrival: [ICP('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>')],
  campus: [ICP('<path d="M4 21V5l8-2 8 2v16"/><path d="M9 21v-5h6v5M9 9h.01M15 9h.01M9 12.5h.01M15 12.5h.01"/>'), null, ICP('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'), ICP('<path d="M9 4 3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>')],
  help: [ICP('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'), ICP('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'), ICP('<path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>')]
};
function paintIcons(l) {
  const ics = ICONS[l.id]; if (!ics || openId !== l.id) return;
  document.querySelectorAll('#q-p-body .q-fx-h').forEach(b => {
    const k = +b.dataset.fx, fb = (ICON_FB[l.id] || [])[k], ic = ics[k] || (fb && { svg: fb, bg: '#004a6d', fg: '#ffffff' }), s = b.querySelector('.q-fx-ic'); if (!ic || !s) return;
    s.innerHTML = ic.svg; s.style.background = ic.bg; s.style.color = ic.fg; b.classList.add('has-ic');
  });
}
function loadIcons(l) {
  if (ICONS[l.id]) return paintIcons(l);
  if (iconFrames[l.id]) return;
  const f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
  f.style.cssText = 'position:absolute;left:-9999px;top:0;width:420px;height:300px;visibility:hidden;border:0';
  f.src = l.page + '?icons=' + encodeURIComponent(EMBED[l.id].join('||')); iconFrames[l.id] = f; document.body.appendChild(f);
}
// embedded guide parts report their height so each card grows to fit
window.addEventListener('message', e => {
  if (e.data && e.data.gmbaIcons) {
    for (const id in iconFrames) if (iconFrames[id].contentWindow === e.source) { ICONS[id] = e.data.gmbaIcons; iconFrames[id].remove(); delete iconFrames[id]; paintIcons(BY[id]); }
    return;
  }
  if (e.data && e.data.gmbaGoto && openId && EMBED[openId]) {
    // "See route" inside a card: open the matching card and scroll to it
    const k = EMBED[openId].indexOf(e.data.gmbaGoto); if (k < 0) return;
    const btn = document.querySelector('#q-p-body .q-fx-h[data-fx="' + k + '"]'); if (!btn) return;
    if (btn.getAttribute('aria-expanded') !== 'true') toggleFact(btn);
    setTimeout(() => btn.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60);
    return;
  }
  if (e.data && e.data.gmbaMarkTop != null && markFor && markFor.contentWindow === e.source) {
    const body = $('q-p-body'), r = markFor.getBoundingClientRect(), br = body.getBoundingClientRect();
    body.scrollTo({ top: body.scrollTop + r.top - br.top + e.data.gmbaMarkTop - 60, behavior: reduce ? 'auto' : 'smooth' }); markFor = null; return;
  }
  if (e.data && e.data.gmbaEmbedH && markFor && markFor.contentWindow === e.source && askTerms.length) markFor.contentWindow.postMessage({ gmbaMark: askTerms }, '*');
  if (!e.data || !e.data.gmbaEmbedH) return;
  document.querySelectorAll('.q-fx-frame').forEach(f => { if (f.contentWindow === e.source) f.style.height = e.data.gmbaEmbedH + 'px'; });
});
function briefHTML(l) {
  const u = U(), T = l[L()];
  return '<p class="q-muted">' + esc(u.briefSub) + '</p>' + (l.id === 'arrival' ? addrHTML() : '') + '<ul class="q-facts" style="--lc:' + l.c + '">' +
    T.f.map((f, k) => '<li class="q-fx"><button type="button" class="q-fx-h" aria-expanded="false" data-fx="' + k + '"><span class="q-fx-ic" aria-hidden="true"></span><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#14304d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></i></button><div class="q-fx-b" hidden></div></li>').join('') +
    '</ul><div class="q-act"><button class="q-btn navy" data-act="top"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:4px"><path d="M12 19V5M6 11l6-6 6 6"/></svg>' + esc(u.toTop) + '</button><button class="q-btn ghost" data-act="collapse"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:4px"><path d="m7 11 5-5 5 5M7 18l5-5 5 5"/></svg>' + esc(u.collapse) + '</button></div>';
}
function startRun(l) { run = { l, qs: questionsFor(l), i: 0, c: 0, picked: null }; renderQ(); }
function renderQ() {
  if (run.done) return renderResult();
  const u = U(), r = run, q = r.qs[r.i], Q = q[L()];
  let h = '<button type="button" class="q-back" data-act="brief"><span aria-hidden="true">\u2039</span> ' + esc(u.backInfo) + '</button>' + '<div class="q-prog"><span>' + esc(fmt(u.qOf, { n: r.i + 1, t: r.qs.length })) + '</span><div class="q-dots">' + r.qs.map((x, k) => '<i class="' + (k < r.i ? 'd' : k === r.i ? 'n' : '') + '"></i>').join('') + '</div></div>';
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
/* ======================= ask Boba (typed or spoken) ======================= */
const ASK_UI = {
  en: { ph: 'Ask Boba a question…', go: 'Ask', mic: 'Ask by voice', micStop: 'Stop listening',
    found: 'Here’s what I found:', none: 'Sorry, I couldn’t find that on the islands.',
    scu: 'Not what you need? Visit the Soochow University English website', scuUrl: 'https://www.scu.edu.tw/ENGLISH/', back: 'Go Back',
    listening: 'I’m listening…', noMic: 'Voice input isn’t supported in this browser. Please type your question.',
    micErr: 'I didn’t catch that. Try again, or type your question.', micDenied: 'Microphone access is blocked. Please type your question.',
    tryT: 'Try:', tries: ['office hours', 'ambulance', 'EasyCard', 'typhoon', 'SIM card'] },
  zh: { ph: '有問題就問 Boba…', go: '送出', mic: '用語音提問', micStop: '停止聆聽',
    found: '我找到這些內容：', none: '抱歉，島上搜尋不到相關內容。',
    scu: '沒有找到需要的資訊？前往東吳大學官網', scuUrl: 'https://www.scu.edu.tw/', back: '返回',
    listening: '我在聽喔…', noMic: '這個瀏覽器不支援語音輸入，請改用打字提問。',
    micErr: '沒聽清楚，請再試一次或改用打字。', micDenied: '麥克風權限被封鎖了，請改用打字提問。',
    tryT: '試試看：', tries: ['辦公時間', '救護車', '悠遊卡', '颱風', 'SIM 卡'] }
};
const AU = () => ASK_UI[L()];
const ASK_SYN = {
  '捷運': 'mrt metro', '地鐵': 'mrt metro', '公車': 'bus', '巴士': 'bus', '客運': 'bus', '計程車': 'taxi', '小黃': 'taxi',
  '腳踏車': 'youbike bike', '單車': 'youbike bike', '自行車': 'youbike bike', '簽證': 'visa', '天氣': 'weather', '颱風': 'typhoon weather',
  '插頭': 'plug power', '插座': 'plug power', '電壓': 'voltage power', '網路': 'internet mobile', '手機': 'mobile sim', '銀行': 'bank money',
  '現金': 'cash money', '換錢': 'money cash', '錢': 'money cash', '醫院': 'hospital medical', '看病': 'medical doctor', '看醫生': 'medical doctor',
  '生病': 'medical', '醫療': 'medical', '保險': 'insurance', '理賠': 'insurance claim', '緊急': 'emergency', '警察': 'police emergency',
  '救護車': 'ambulance emergency', '教室': 'classroom room', '地圖': 'map', '校區': 'campus', '悠遊卡': 'easycard', '機場': 'airport',
  '宿舍': 'dormitory', '住宿': 'accommodation', '註冊': 'registration', '班機': 'flight', '測驗': 'quiz', '警衛': 'security'
};
const ASK_EN_SYN = { subway: 'mrt', metro: 'mrt', train: 'mrt', cab: 'taxi', uber: 'taxi', doctor: 'medical', hospital: 'medical', sick: 'medical',
  clinic: 'medical', police: 'emergency', ambulance: 'emergency', bicycle: 'youbike', bike: 'youbike', cycling: 'youbike', atm: 'bank', cash: 'money',
  phone: 'mobile', wifi: 'internet', esim: 'sim', sim: 'mobile', internet: 'mobile', adapter: 'plug', outlet: 'plug', socket: 'plug', rain: 'weather', typhoon: 'weather',
  room: 'classroom', dorm: 'dormitory', housing: 'accommodation' };
const ASK_STOP = new Set('what where how the an is are do does my to in on of for can get about me you and or it need want should find info tell with at from there any which when who be will please much does is'.split(' '));
let askDocs = null, askLoading = null;
function askBase() {
  const docs = [];
  LEVELS.forEach(l => {
    if (l.id === 'home') { docs.push({ l, k: -1, t: [l.en.t, l.zh.t].join(' '), s: CK.map(c => c[1] + ' ' + c[2]).join(' '), b: '' }); return; }
    if (!EMBED[l.id]) { docs.push({ l, k: -1, t: [l.en.t, l.zh.t].join(' '), s: l.en.tag + ' ' + l.zh.tag, b: '' }); return; }
    l.en.f.forEach((f, k) => docs.push({ l, k, t: f[0] + ' ' + l.zh.f[k][0], s: f[1] + ' ' + l.zh.f[k][1] + ' ' + l.en.t + ' ' + l.zh.t, b: '' }));
  });
  return docs;
}
function askPick(doc, spec) {
  const out = [];
  spec.split('|').forEach(p => {
    if (p.indexOf('range:') === 0) {
      const el = doc.querySelector(p.slice(6)); if (!el) return; out.push(el);
      for (let n = el.nextElementSibling; n && !(n.tagName === el.tagName && n.className === el.className); n = n.nextElementSibling) out.push(n);
    } else doc.querySelectorAll(p).forEach(e => out.push(e));
  });
  return out.map(e => e.textContent).join(' ').replace(/\s+/g, ' ');
}
function askLoad() {
  if (askDocs) return Promise.resolve(askDocs);
  if (askLoading) return askLoading;
  const docs = askBase();
  askLoading = Promise.all(LEVELS.filter(l => EMBED[l.id]).map(l => fetch(l.page).then(r => r.text()).then(h => {
    const d = new DOMParser().parseFromString(h, 'text/html');
    EMBED[l.id].forEach((spec, k) => { const x = docs.find(o => o.l === l && o.k === k); if (x) x.b = askPick(d, spec); });
  }).catch(() => {}))).then(() => (askDocs = docs));
  return askLoading;
}
function askSearch(q, docs) {
  const low = q.toLowerCase(), toks = new Set();
  (low.match(/[a-z0-9]+/g) || []).forEach(w => { if (w.length > 1 && !ASK_STOP.has(w)) { toks.add(w); if (ASK_EN_SYN[w]) toks.add(ASK_EN_SYN[w]); if (w.length > 3 && w.endsWith('s')) toks.add(w.slice(0, -1)); } });
  Object.keys(ASK_SYN).forEach(z => { if (q.indexOf(z) >= 0) ASK_SYN[z].split(' ').forEach(w => toks.add(w)); });
  const cjk = (q.match(/[\u4e00-\u9fff]+/g) || []).join(''), bi = [];
  askTerms = Array.from(toks).concat(Object.keys(ASK_SYN).filter(z => q.indexOf(z) >= 0), q.match(/[\u4e00-\u9fff]{2,}/g) || []);
  for (let i = 0; i < cjk.length - 1; i++) bi.push(cjk.slice(i, i + 2));
  const res = docs.map(d => {
    const t = d.t.toLowerCase(), s = d.s.toLowerCase(), b = d.b.toLowerCase(); let sc = 0;
    toks.forEach(w => { if (t.indexOf(w) >= 0) sc += 5; else if (s.indexOf(w) >= 0) sc += 2; else if (b.indexOf(w) >= 0) sc += 1; });
    bi.forEach(w => { if (d.t.indexOf(w) >= 0) sc += 4; else if (d.s.indexOf(w) >= 0) sc += 2; });
    return { d, sc };
  }).filter(r => r.sc >= 2).sort((a, b) => b.sc - a.sc);
  if (!res.length) return [];
  return res.filter(r => r.sc >= res[0].sc * 0.5).slice(0, 3).map(r => r.d);
}
let askHits = [], askTerms = [], markFor = null;
const hl = s => { let h = esc(s); askTerms.filter(t => t.length > 1).sort((a, b) => b.length - a.length).forEach(t => { h = h.replace(new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![^<]*>)', 'gi'), '<mark>$1</mark>'); }); return h; };
const tryHTML = () => { const a = AU(); return '<span class="q-try-l">' + esc(a.tryT) + '</span>' + a.tries.map(x => '<button type="button" class="q-try-c" data-try="' + esc(x) + '">' + esc(x) + '</button>').join(''); };
const chatBtn = () => '<button type="button" class="q-chat" data-chat="1"><svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>' + esc(AU().back) + '</button>';
function sayHTML(html) { talkKey = null; $('q-talk-t').innerHTML = html; const b = $('q-talk'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
function ask(q) {
  q = (q || '').trim(); if (!q) return;
  askLoad().then(docs => {
    const a = AU(); askHits = askSearch(q, docs);
    if (askHits.length) {
      sayHTML(esc(a.found) + '<ul class="q-ans">' + askHits.map((d, i) => {
        const T = d.l[L()], name = d.k >= 0 ? T.f[d.k][0] : T.t;
        return '<li><button type="button" data-ans="' + i + '"><b>' + hl(name) + '</b>' + (d.k >= 0 ? '<span>' + esc(T.t) + '</span>' : '') + '</button></li>';
      }).join('') + '</ul>' + chatBtn());
    } else {
      sayHTML(esc(a.none) + '<br><a class="q-scu" href="' + a.scuUrl + '" target="_blank" rel="noopener">' + esc(a.scu) + ' ↗</a>' + '<br>' + chatBtn());
    }
  });
}
function goAnswer(d) {
  // show the answer right away; Boba hops over to that island afterwards
  if (!unlocked(d.l)) { tapLevel(d.l); return; }
  openLevel(d.l); $('q-ask-q').blur();
  setTimeout(() => walkTo(d.l), 400);
  if (d.k < 0) return;
  let tries = 0, t = 0;
  const show = () => {
    const btn = document.querySelector('#q-p-body .q-fx-h[data-fx="' + d.k + '"]');
    if (btn && openId === d.l.id) {
      clearInterval(t);
      if (btn.getAttribute('aria-expanded') !== 'true') toggleFact(btn);
      const f = btn.parentElement.querySelector('.q-fx-frame'); markFor = f;
      if (f && f.contentWindow) f.contentWindow.postMessage({ gmbaMark: askTerms }, '*');
      setTimeout(() => btn.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60);
      return true;
    } else if (++tries > 40) clearInterval(t);
  };
  if (!show()) t = setInterval(show, 100);
}
const QZ = [
  { src: 'before', ans: 2,
    en: { q: 'You entered Taiwan visa-free. Can you later extend your stay or change to a visitor or resident visa?',
      o: ['Yes, at any immigration office', 'Yes, if the school applies for you', 'No, this is not allowed', 'Only during typhoon season'],
      x: 'After entering visa-free, you may not extend your stay or change to a visitor or resident visa. Make sure your visa-free stay covers your entire exchange period.' },
    zh: { q: '你以免簽方式入境台灣，之後可以延長停留，或改換停留簽證、居留簽證嗎？',
      o: ['可以，到任何移民署辦公室辦理', '可以，只要學校幫你申請', '不可以', '只有颱風季可以'],
      x: '免簽入境後，期滿不得延期，也不能改換停留簽證或居留簽證。請確認免簽停留期限涵蓋整個交換期間。' } },
  { src: 'before', ans: 1,
    en: { q: 'The city government announces that classes are suspended because of a typhoon. What should you do?',
      o: ['Go to campus as usual', 'Stay indoors and watch for government updates', 'Go out and buy snacks for your classmates', 'Wait at the classroom door for your instructor'],
      x: 'Do not go to campus. Stay indoors where it is safe and watch for updates. Your instructor will let you know if a make-up class is needed.' },
    zh: { q: '市政府宣布因颱風停課，你應該怎麼做？',
      o: ['照常到學校', '待在室內，留意政府公告', '出門幫同學買零食', '到教室門口等老師'],
      x: '不要到學校，待在安全的室內並留意最新公告。如果需要補課，老師會再通知。' } },
  { src: 'before', ans: 0,
    en: { q: 'What voltage do electrical outlets in Taiwan use?',
      o: ['110V', '220V', '230V', '240V'],
      x: 'Outlets in Taiwan use 110V and 60Hz, with the same two-prong plugs used in the U.S. and Canada.' },
    zh: { q: '台灣的插座電壓是多少？',
      o: ['110V', '220V', '230V', '240V'],
      x: '台灣插座為 110V、60Hz，插頭是和美國、加拿大相同的雙平腳插頭。' } },
  { src: 'before', ans: 1,
    en: { q: 'Why is it a good idea to carry some cash in Taiwan?',
      o: ['Credit cards do not work in Taiwan', 'Many small shops, food stalls and night markets accept cash only', 'The MRT only accepts cash', 'There are no ATMs in Taipei'],
      x: 'Many stores accept cards and mobile payments, but many small shops, food stalls and night markets accept cash only.' },
    zh: { q: '為什麼在台灣最好隨身帶些現金？',
      o: ['台灣不能用信用卡', '很多小店、小吃攤和夜市只收現金', '捷運只收現金', '台北沒有提款機'],
      x: '很多商店可以刷卡或行動支付，但不少小店、小吃攤和夜市只收現金。' } },
  { src: 'before', ans: 3,
    en: { q: 'Can you open a bank or post office account in Taiwan?',
      o: ['Yes, at any bank with your passport', 'Yes, but only at a post office', 'Yes, if the school opens it for you', 'No, you cannot open one'],
      x: 'No. Opening a bank or post office account requires an Alien Resident Certificate (ARC), which is generally available only to people staying in Taiwan for more than 180 days. Students in this program stay for a shorter time, so they cannot get an ARC.' },
    zh: { q: '你可以在台灣開立銀行或郵局帳戶嗎？',
      o: ['可以，帶護照到任何銀行就能辦', '可以，但只能在郵局開戶', '可以，由學校幫你開戶', '不可以'],
      x: '不可以。在台灣開立銀行或郵局帳戶需要外僑居留證（ARC），ARC 一般只核發給在台停留超過 180 天的外籍人士。本課程同學停留時間較短，無法申請 ARC。' } },
  { src: 'before', ans: 2,
    en: { q: 'How do you get mobile and internet service in Taiwan?',
      o: ['Soochow University gives you a SIM card when you arrive', 'Your student ID card includes mobile data', 'You arrange it yourself; Soochow University does not provide this service', 'The School of Business office sets up a phone plan for you'],
      x: 'You need to arrange your own mobile and internet service. Soochow University does not provide it. You can buy an eSIM, or get a SIM card from a provider such as Chunghwa Telecom, Taiwan Mobile or Far EasTone.' },
    zh: { q: '在台灣的手機與網路該怎麼處理？',
      o: ['東吳大學會在你抵達時發 SIM 卡', '學生證內含行動網路', '自行申辦，東吳大學不提供這項服務', '商學院辦公室會幫你辦門號'],
      x: '手機與網路需要自行申辦，東吳大學不提供這項服務。可以購買 eSIM，或向中華電信、台灣大哥大、遠傳電信等業者辦理 SIM 卡。' } },
  { src: 'daily', ans: 1,
    en: { q: 'What can your Soochow University student ID card also be used as?',
      o: ['A credit card', 'An EasyCard, with the student fare', 'A passport', 'A SIM card'],
      x: 'Your student ID card also works as an EasyCard with the student fare. Remember to add money to it before your first ride.' },
    zh: { q: '東吳大學學生證還可以當什麼用？',
      o: ['信用卡', '悠遊卡，並享有學生票價', '護照', 'SIM 卡'],
      x: '學生證也可以當悠遊卡使用，並享有學生票價。第一次搭乘前記得先儲值。' } },
  { src: 'daily', ans: 1,
    en: { q: 'You want to pay for a city bus in cash. What should you do?',
      o: ['Pay with a large bill and get change', 'Have the exact change ready', 'Pay the driver after you get off', 'Pay at the next MRT station'],
      x: 'Have the exact change ready, because drivers cannot give change. You can also tap a smart card when you get on and off.' },
    zh: { q: '搭公車想付現金，應該怎麼做？',
      o: ['給大鈔，讓司機找零', '準備好剛好的零錢', '下車後再付給司機', '到下一個捷運站再付'],
      x: '請準備好剛好的零錢，因為司機無法找零。也可以用電子票證，上下車各刷一次。' } },
  { src: 'map', ans: 0,
    en: { q: 'Where is the School of Business office?',
      o: ['Room 2126, 1F, Twanmoh Memorial Building (Second Building)', 'Room 6105, Sixth Building', 'Room 5117, Fifth Building', 'Room 2610, Second Building'],
      x: 'The School of Business office is in Room 2126, 1F, Twanmoh Memorial Building (Second Building), Downtown Campus.' },
    zh: { q: '商學院辦公室在哪裡？',
      o: ['鑄秋大樓(第二大樓)1 樓 2126 室', '第六大樓 6105 室', '第五大樓 5117 室', '第二大樓 2610 室'],
      x: '商學院辦公室在城中校區鑄秋大樓(第二大樓)1 樓 2126 室。' } },
  { src: 'map', ans: 1,
    en: { q: 'Which two MRT stations are closest to the Downtown Campus?',
      o: ['Taipei Main and Shandao Temple', 'Ximen and Xiaonanmen', 'Zhongshan and Beimen', 'Zhongxiao Fuxing and Dongmen'],
      x: 'Ximen Station (Bannan Line and Songshan–Xindian Line) and Xiaonanmen Station (Songshan–Xindian Line) are both within walking distance of the Downtown Campus.' },
    zh: { q: '離城中校區最近的兩個捷運站是哪兩站？',
      o: ['台北車站和善導寺站', '西門站和小南門站', '中山站和北門站', '忠孝復興站和東門站'],
      x: '西門站（板南線、松山新店線）和小南門站（松山新店線）都在城中校區步行可到的範圍內。' } },
  { src: 'help', ans: 1,
    en: { q: 'Which number do you call for an ambulance anywhere in Taiwan?',
      o: ['110', '119', '911', '112'],
      x: 'Call 119 for an ambulance or fire. Dial 119 directly from any phone; no country code is needed. Call 110 for the police.' },
    zh: { q: '在台灣叫救護車要打幾號？',
      o: ['110', '119', '911', '112'],
      x: '救護車和消防打 119，直接撥 119 即可，不需加國碼。警察打 110。' } },
  { src: 'help', ans: 1,
    en: { q: 'You want to claim accident insurance, but your medical certificate only says “normal.” What happens?',
      o: ['The claim is paid in full', 'The claim will not be paid', 'Half of the claim is paid', 'The claim is paid the next day'],
      x: 'The medical certificate must state your condition. If it only says “normal” or “no abnormality,” the claim will not be paid. Claims take about one month to process. Visits to a psychiatry clinic are covered, but psychological counseling is not.' },
    zh: { q: '申請意外保險理賠，但診斷證明書上只寫「正常」，會怎樣？',
      o: ['全額理賠', '不予理賠', '理賠一半', '隔天就理賠'],
      x: '診斷證明書一定要寫出你的狀況；只寫「正常」或「無異常」不予理賠。理賠大約需要一個月。精神科門診可以理賠，但心理諮商不理賠。' } }
];
/* the Quiz island: all 12 questions from quiz.html listed right in the panel */
const QZ_UI = {
  en: { meta: '12 questions · About 3 minutes', qn: n => 'Question ' + n, correct: 'Correct!', wrong: 'Not quite.',
    ansLabel: 'Correct answer: ', more: 'Learn more: ', score: (s, t) => 'Your score: ' + s + ' / ' + t, left: n => n + ' to go', again: 'Try again',
    res: [['Excellent!', 'You are ready for Taipei. Have a great time in the GlobalMBA Program!'],
      ['Good job!', 'You know most of the basics. Take another look at the pages for the questions you missed.'],
      ['Keep exploring!', 'Review the pages on this website, then try the quiz again.']] },
  zh: { meta: '共 12 題，大約 3 分鐘', qn: n => '第 ' + n + ' 題', correct: '答對了！', wrong: '答錯了。',
    ansLabel: '正確答案：', more: '了解更多：', score: (s, t) => '你的分數：' + s + ' / ' + t, left: n => '還剩 ' + n + ' 題', again: '再試一次',
    res: [['太厲害了！', '你已經準備好來台北了，祝你在 GlobalMBA Program 一切順利！'],
      ['做得很好！', '大部分的基本資訊你都知道了，答錯的題目可以再回到對應頁面看看。'],
      ['再多看看吧！', '先瀏覽網站各頁內容，再回來挑戰一次。']] }
};
const QZ_ISLAND = { before: 'before', daily: 'daily', map: 'campus', help: 'help' };
const QZ_L = ['A', 'B', 'C', 'D'];
let qzPick = {};
function quizHTML(l) {
  const u = U(), z = QZ_UI[L()], lg = L();
  let h = '<p class="q-intro">' + esc(u.finalIntro) + '<br><span class="q-qz-meta">' + esc(z.meta) + '</span></p><ol class="q-qz">';
  let done = 0, score = 0;
  QZ.forEach((q, i) => {
    const d = q[lg], p = qzPick[i], ans = p !== undefined;
    if (ans) { done++; if (p === q.ans) score++; }
    h += '<li class="q-qz-q' + (ans ? (p === q.ans ? ' ok' : ' no') : '') + '" id="q-qz-' + i + '"><p class="q-qz-n">' + esc(z.qn(i + 1)) + '</p><h4>' + esc(d.q) + '</h4><div class="q-qz-o">';
    d.o.forEach((o, k) => {
      let c = 'q-qz-b';
      if (ans) { if (k === q.ans) c += ' is-ok'; else if (k === p) c += ' is-no'; }
      h += '<button type="button" class="' + c + '" data-qz="' + i + ':' + k + '"' + (ans ? ' disabled' : '') + '><span class="q-qz-l">' + QZ_L[k] + '</span><span>' + esc(o) + '</span></button>';
    });
    h += '</div>';
    if (ans) {
      const isl = LEVELS.find(x => x.id === QZ_ISLAND[q.src]);
      h += '<div class="q-qz-fb"><b>' + esc(p === q.ans ? z.correct : z.wrong) + '</b>' + (p === q.ans ? '' : '<p class="q-qz-ca">' + esc(z.ansLabel + QZ_L[q.ans] + '. ' + d.o[q.ans]) + '</p>') +
        '<p>' + esc(d.x) + '</p>' + (isl ? '<button type="button" class="q-link q-qz-more" data-qz-go="' + isl.id + '">' + esc(z.more + isl[lg].t) + ' →</button>' : '') + '</div>';
    }
    h += '</li>';
  });
  h += '</ol><div class="q-qz-sum"><b>' + esc(z.score(score, QZ.length)) + '</b>';
  if (done === QZ.length) { const band = score >= 10 ? 0 : score >= 6 ? 1 : 2; h += '<h4>' + esc(z.res[band][0]) + '</h4><p>' + esc(z.res[band][1]) + '</p>'; }
  else h += '<span>' + esc(z.left(QZ.length - done)) + '</span>';
  h += '<div class="q-act"><button type="button" class="q-btn" data-qz-again="1">↺ ' + esc(z.again) + '</button></div></div>';
  return h;
}
function quizClick(e) {
  const b = e.target.closest('[data-qz]');
  if (b) {
    const [i, k] = b.dataset.qz.split(':').map(Number); if (qzPick[i] !== undefined) return;
    qzPick[i] = k; const body = $('q-p-body'), y = body.scrollTop; body.innerHTML = quizHTML(); body.scrollTop = y; return true;
  }
  if (e.target.closest('[data-qz-again]')) { qzPick = {}; $('q-p-body').innerHTML = quizHTML(); $('q-p-body').scrollTop = 0; return true; }
  const g = e.target.closest('[data-qz-go]');
  if (g) { const l = LEVELS.find(x => x.id === g.dataset.qzGo); if (l) { openLevel(l); setTimeout(() => walkTo(l), 400); } return true; }
}
const ASK_SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let askRec = null;
function askVoice() {
  const a = AU(), btn = $('q-ask-mic');
  if (!ASK_SR) { say(a.noMic); return; }
  if (askRec) { try { askRec.stop(); } catch (e) {} return; }
  askRec = new ASK_SR(); askRec.lang = L() === 'zh' ? 'zh-TW' : 'en-US'; askRec.interimResults = true; askRec.maxAlternatives = 1;
  btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); btn.setAttribute('aria-label', a.micStop);
  say(a.listening);
  let got = '';
  askRec.onresult = e => { let s = ''; for (let i = 0; i < e.results.length; i++) s += e.results[i][0].transcript; $('q-ask-q').value = s; got = s; };
  askRec.onerror = e => { say((e.error === 'not-allowed' || e.error === 'service-not-allowed') ? a.micDenied : a.micErr); got = ''; };
  askRec.onend = () => {
    askRec = null; btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-label', AU().mic);
    if (got) ask(got); else if ($('q-talk-t').textContent === a.listening) say(a.micErr);
  };
  try { askRec.start(); } catch (e) { askRec = null; say(a.micErr); }
}
function askLabels() {
  const a = AU(); $('q-ask-q').placeholder = a.ph; $('q-ask-q').setAttribute('aria-label', a.ph); $('q-ask-try').innerHTML = tryHTML();
  $('q-ask-mic').setAttribute('aria-label', askRec ? a.micStop : a.mic); $('q-ask-mic').title = a.mic;
  $('q-ask-go').setAttribute('aria-label', a.go); $('q-ask-go').title = a.go;
}
function bindAsk() {
  $('q-talk-t').addEventListener('mousedown', e => { if (e.target.closest('[data-ans],[data-chat]')) e.preventDefault(); });
  $('q-ask-try').addEventListener('mousedown', e => { if (e.target.closest('[data-try]')) e.preventDefault(); });
  $('q-ask-try').addEventListener('click', e => { const tb = e.target.closest('[data-try]'); if (tb) { $('q-ask-q').value = tb.dataset.try; ask(tb.dataset.try); } });
  askLabels();
  $('q-ask').addEventListener('submit', e => { e.preventDefault(); ask($('q-ask-q').value); });
  $('q-ask-mic').addEventListener('click', askVoice);
  $('q-talk-t').addEventListener('click', e => { if (e.target.closest('[data-chat]')) { $('q-ask-q').value = ''; askTerms = []; say(U().talk0, 'talk0'); return; } const b = e.target.closest('[data-ans]'); if (b && askHits[+b.dataset.ans]) goAnswer(askHits[+b.dataset.ans]); });
  document.addEventListener('gmba:langchange', () => { askLabels(); });
}

/* ======================= big map viewer (opened from Campus Building Maps) ======================= */
const ZV_UI = { en: { out: 'Zoom out', in: 'Zoom in', reset: 'Reset zoom', close: 'Close', hint: 'Drag the slider, scroll, pinch or use + / − to zoom. Drag to move around.', slider: 'Zoom level' },
  zh: { out: '縮小', in: '放大', reset: '重設縮放', close: '關閉', hint: '拖動滑桿、滾動滑鼠、雙指縮放或按 + / − 調整大小，拖曳可移動地圖。', slider: '縮放比例' } };
let zv = null;
function zoomViewer(o) {
  const u = ZV_UI[L()];
  if (!zv) {
    const el = document.createElement('div'); el.className = 'q-zv'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = '<div class="q-zv-in"><div class="q-zv-h"><b class="q-zv-t"></b><div class="q-zv-tools">' +
      '<button type="button" data-z="out">−</button><input type="range" class="q-zv-r" min="100" max="400" step="5" value="100"><span class="q-zv-p">100%</span><button type="button" data-z="in">+</button>' +
      '<button type="button" data-z="reset">↺</button><button type="button" class="q-zv-x" data-z="close">×</button></div></div>' +
      '<div class="q-zv-img"><img alt="" draggable="false"></div><p class="q-zv-hint"></p></div>';
    document.body.appendChild(el);
    const box = el.querySelector('.q-zv-img'), img = box.querySelector('img');
    zv = { el, box, img, s: 1, x: 0, y: 0 };
    const apply = () => {
      const bw = box.clientWidth, bh = box.clientHeight, iw = img.offsetWidth * zv.s, ih = img.offsetHeight * zv.s;
      const mx = Math.max(0, (iw - bw) / 2), my = Math.max(0, (ih - bh) / 2);
      zv.x = Math.max(-mx, Math.min(mx, zv.x)); zv.y = Math.max(-my, Math.min(my, zv.y));
      img.style.transform = 'translate(' + zv.x + 'px,' + zv.y + 'px) scale(' + zv.s + ')';
      el.querySelector('.q-zv-p').textContent = Math.round(zv.s * 100) + '%';
      const rg = el.querySelector('.q-zv-r'); rg.value = Math.round(zv.s * 100); rg.style.setProperty('--v', ((zv.s - 1) / 3 * 100) + '%');
      box.classList.toggle('can-drag', zv.s > 1);
    };
    zv.apply = apply;
    const zoomTo = (s, cx, cy) => {
      s = Math.max(1, Math.min(4, s)); const r = box.getBoundingClientRect();
      const px = (cx == null ? r.width / 2 : cx - r.left) - r.width / 2, py = (cy == null ? r.height / 2 : cy - r.top) - r.height / 2;
      zv.x = px - (px - zv.x) * s / zv.s; zv.y = py - (py - zv.y) * s / zv.s; zv.s = s; apply();
    };
    el.querySelector('.q-zv-r').addEventListener('input', e => zoomTo(e.target.value / 100));
    zv.close = () => { el.hidden = true; document.removeEventListener('keydown', zv.key, true); };
    zv.key = e => { if (e.key === 'Escape') { e.stopPropagation(); zv.close(); } else if (e.key === '+' || e.key === '=') zoomTo(zv.s * 1.25); else if (e.key === '-') zoomTo(zv.s / 1.25); };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-z]');
      if (b) { const z = b.dataset.z; if (z === 'in') zoomTo(zv.s * 1.25); else if (z === 'out') zoomTo(zv.s / 1.25); else if (z === 'reset') { zv.s = 1; zv.x = zv.y = 0; apply(); } else zv.close(); }
      else if (e.target === el) zv.close();
    });
    box.addEventListener('wheel', e => { e.preventDefault(); zoomTo(zv.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); }, { passive: false });
    box.addEventListener('dblclick', e => zoomTo(zv.s > 1.5 ? 1 : 2, e.clientX, e.clientY));
    const pts = new Map(); let last = null, pinch = 0;
    box.addEventListener('pointerdown', e => { box.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); last = [e.clientX, e.clientY]; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    box.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomTo(zv.s * d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; }
      else if (last) { zv.x += e.clientX - last[0]; zv.y += e.clientY - last[1]; last = [e.clientX, e.clientY]; apply(); }
    });
    const up = e => { pts.delete(e.pointerId); pinch = 0; last = pts.size ? [...pts.values()][0] : null; };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    img.addEventListener('load', apply); window.addEventListener('resize', () => { if (!el.hidden) apply(); });
  }
  const el = zv.el;
  el.querySelector('.q-zv-t').textContent = o.title || ''; el.setAttribute('aria-label', o.title || '');
  el.querySelector('.q-zv-hint').textContent = u.hint;
  el.querySelector('.q-zv-r').setAttribute('aria-label', u.slider); [['out', u.out], ['in', u.in], ['reset', u.reset], ['close', u.close]].forEach(p => { const b = el.querySelector('[data-z="' + p[0] + '"]'); b.setAttribute('aria-label', p[1]); b.title = p[1]; });
  zv.img.alt = o.alt || ''; zv.s = 1; zv.x = zv.y = 0; zv.img.style.transform = ''; zv.img.src = o.src;
  el.hidden = false; zv.apply();
  document.addEventListener('keydown', zv.key, true);
  el.querySelector('.q-zv-x').focus();
}
window.addEventListener('message', e => { if (e.data && e.data.gmbaZoom && e.data.gmbaZoom.src) zoomViewer(e.data.gmbaZoom); });

function bindUI() {
  bindAsk();
  $('q-p-x').addEventListener('click', closePanel);
  $('q-dim').addEventListener('click', closePanel);
  if ($('q-reset')) $('q-reset').addEventListener('click', () => { if (confirm(U().resetQ)) { S = { stars: {} }; save(S); placeBobaAt(LEVELS[0]); focusOn(LEVELS[0]); relabel(); say(U().talk0, 'talk0'); } });
  $('q-talk-av').addEventListener('click', hopBoba);
  $('q-p-body').addEventListener('click', e => {
    if (openId === 'quiz' && quizClick(e)) return;
    const cpb = e.target.closest('[data-copy]'); if (cpb) { const done = () => { const s = cpb.querySelector('span'); s.textContent = ADDR_UI[L()].ok; cpb.classList.add('done'); setTimeout(() => { s.textContent = ADDR_UI[L()].cp; cpb.classList.remove('done'); }, 1800); }; if (navigator.clipboard) navigator.clipboard.writeText(cpb.dataset.copy).then(done, done); else done(); return; }
    const fx = e.target.closest('.q-fx-h'); if (fx) return toggleFact(fx);
    const o = e.target.closest('[data-opt]'); if (o) return pick(+o.dataset.opt);
    const a = e.target.closest('[data-act]'); if (!a) return;
    const l = BY[openId], act = a.dataset.act;
    if (act === 'start' || act === 'retry') startRun(l);
    else if (act === 'next') nextQ();
    else if (act === 'home') { S.home = 1; save(S); relabel(); closePanel(); burst(30); const n = LEVELS[1]; say(U().talkPass, 'talkPass'); setTimeout(() => tapLevel(n), 400); }
    else if (act === 'nextlvl') { closePanel(); const n = LEVELS[l.n + 1]; if (n) setTimeout(() => tapLevel(n), 300); }
    else if (act === 'cert') showCert();
    else if (act === 'brief') openLevel(l);
    else if (act === 'top') $('q-p-body').scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else if (act === 'ckreset') { try { localStorage.removeItem(CK_KEY); } catch (er) {} document.querySelectorAll('#q-p-body [data-ck]').forEach(c => { c.checked = false; }); }
    else if (act === 'collapse') document.querySelectorAll('#q-p-body .q-fx.open .q-fx-h').forEach(toggleFact);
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
document.addEventListener('gmba:langchange', () => { if (!started) start(); else { relabel(); if (talkKey) say(U()[talkKey], talkKey); if (!$('q-fallback').hidden) fallback(); if (openId) { const ol = LEVELS.find(x => x.id === openId); if (ol) openLevel(ol, true); } } });
if (window.GMBA) start(); else setTimeout(() => { if (!started) start(); }, 400);
window.GMBA_QUEST = { levels: LEVELS, state: () => S, render: () => tick(), boba: () => boba };
