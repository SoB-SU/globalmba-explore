/* GlobalMBA Explorer — the interactive island map (index.html) */
(function () {
  'use strict';

  /* ================= text ================= */
  var UI = {
    en: {
      pageTitle: 'GlobalMBA Explorer — Soochow University',
      title: 'GlobalMBA Explorer', sub: 'Your Taipei island guide · School of Business, Soochow University',
      mapLabel: 'Island map. Use the arrow keys to walk, or Tab to each island.',
      explored: 'Islands explored', passport: 'Open my passport', ctlLabel: 'Map controls',
      zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Show the whole map',
      next: 'Keep exploring', random: 'Random island', night: 'Night view', day: 'Day view',
      islands: 'Islands', close: 'Close', tipBtn: 'Another tip from Boba',
      hintKeys: 'Arrow keys or WASD to walk · Enter to explore · J to jump · Drag to move the map',
      hintTouch: 'Tap an island to explore · Drag to move · Pinch to zoom',
      explore: 'Explore {x}',
      landT: "What you'll find here", landS: 'Tap a topic to jump straight to it.',
      chT: 'Mini challenge', chS: 'Answer correctly to earn this island’s star.',
      chGot: 'You already have this island’s star. Try another question for fun!',
      right: 'Correct! You earned a star ★', right2: 'Correct!', wrong: 'Not quite.', ansL: 'Correct answer: ',
      another: 'Try another question', openGuide: 'Open the full guide', nextIsl: 'Next island',
      passportT: 'My GlobalMBA Passport',
      passportS: 'Visit each island to collect its stamp. Answer its mini challenge to earn a star.',
      allDone: 'You explored every island and earned every star. See U @ Soochow!',
      allVisited: 'You visited every island! Now try to collect all the stars.',
      resetT: 'Reset my progress', resetQ: 'Clear all your stamps and stars?',
      visited: 'Visited', notYet: 'Not visited yet', star: 'Star earned',
      factsT: 'Quick Facts about Taiwan', f1: 'Power', f2: 'Currency', f3: 'Country code', f4: 'Emergency',
      f4a: 'Ambulance & fire', f4b: 'Police', f4n: 'No country code needed',
      ckT: 'Checklist', ckS: 'Tick things off as you go.', ckDone: '{n} / {t} done', ckReset: 'Reset checklist',
      ckAll: 'All done, See U @ Soochow!',
      ckNote: 'The forms mentioned above will be sent to GlobalMBA students by email or posted in the WhatsApp group, so please keep a close eye on your messages.',
      route: 'Plan your airport route', start: 'Start the journey',
      quizGo: 'Start the full quiz', quizInfo: '12 questions · About 3 minutes',
      greet: 'Hi, I’m Boba! Tap an island to explore it, or walk me around with the arrow keys.',
      greetTouch: 'Hi, I’m Boba! Tap an island to explore it.',
      welcome: 'Welcome to {x}!', finished: 'Amazing, you explored every island! 🎉',
      tips: [
        'Outlets in Taiwan use 110V with two-prong plugs, like the U.S. and Canada.',
        'Carry some cash. Many night markets and small food stalls are cash only.',
        'Your student ID card also works as an EasyCard, with the student fare.',
        'Paying for the bus in cash? Have the exact change ready. Drivers cannot give change.',
        'A YouBike with its seat turned backward is waiting for repair. Please don’t rent it.',
        'Call 119 for an ambulance or fire, and 110 for the police. No country code needed.',
        'If classes are suspended for a typhoon, stay indoors and watch for updates.',
        'The School of Business office is Room 2126, 1F, Second Building, Downtown Campus.',
        'Classroom numbers read Building + Floor + Room. 5216 = Fifth Building, 2F, Room 16.'
      ]
    },
    zh: {
      pageTitle: 'GlobalMBA 探索地圖 — 東吳大學',
      title: 'GlobalMBA 探索地圖', sub: '台北留學群島指南・東吳大學商學院',
      mapLabel: '島嶼地圖。用方向鍵走動，或按 Tab 切換島嶼。',
      explored: '已探索島嶼', passport: '打開我的護照', ctlLabel: '地圖控制',
      zoomIn: '放大', zoomOut: '縮小', fit: '顯示整張地圖',
      next: '繼續探索', random: '隨機一島', night: '夜景', day: '白天',
      islands: '島嶼列表', close: '關閉', tipBtn: '請 Boba 再說一個小提醒',
      hintKeys: '方向鍵或 WASD 走路・Enter 探索・J 跳一下・拖曳移動地圖',
      hintTouch: '點島嶼開始探索・拖曳移動地圖・雙指縮放',
      explore: '探索{x}',
      landT: '這座島上有什麼', landS: '點主題，直接跳到那一段。',
      chT: '小挑戰', chS: '答對就能拿到這座島的星星。',
      chGot: '你已經拿到這座島的星星了，可以再換一題玩玩看！',
      right: '答對了！獲得一顆星 ★', right2: '答對了！', wrong: '再想想。', ansL: '正確答案：',
      another: '換一題', openGuide: '打開完整指南', nextIsl: '下一座島',
      passportT: '我的 GlobalMBA 護照',
      passportS: '造訪每座島就能蓋章，答對小挑戰可以拿到星星。',
      allDone: '你探索了所有島嶼，也拿到所有星星，東吳見！',
      allVisited: '所有島嶼都造訪過了！再挑戰看看能不能拿到全部星星。',
      resetT: '重設探索紀錄', resetQ: '要清除所有印章和星星嗎？',
      visited: '已造訪', notYet: '尚未造訪', star: '已獲得星星',
      factsT: '台灣生活須知', f1: '電壓', f2: '貨幣', f3: '國碼', f4: '緊急電話',
      f4a: '緊急救護與消防', f4b: '警察報案', f4n: '不需撥國碼',
      ckT: '待辦事項', ckS: '完成就打勾', ckDone: '已完成 {n} / {t}', ckReset: '重設待辦事項',
      ckAll: '全部完成，東吳見！',
      ckNote: '上述所提及的表單會以email寄給GlobalMBA的學生，或傳送到WhatsApp群組，請同學再密切注意訊息。',
      route: '規劃從機場到學校的路線', start: '出發去第一站',
      quizGo: '開始完整測驗', quizInfo: '12 題・約 3 分鐘',
      greet: '嗨，我是 Boba！點一座島開始探索，或用方向鍵帶我走走。',
      greetTouch: '嗨，我是 Boba！點一座島開始探索吧。',
      welcome: '歡迎來到{x}！', finished: '太厲害了，你探索完所有島嶼！🎉',
      tips: [
        '台灣插座是 110V，雙平腳插頭，和美國、加拿大一樣。',
        '記得帶些現金，很多夜市和小吃攤只收現金。',
        '東吳學生證也可以當悠遊卡用，還有學生票價。',
        '搭公車付現金要準備剛好的零錢，司機無法找零。',
        '座椅轉向後方的 YouBike 是待修車，請不要租借。',
        '救護車和消防打 119，警察打 110，不需加國碼。',
        '颱風停課時請待在室內，留意最新公告。',
        '商學院辦公室在城中校區第二大樓 1 樓 2126 室。',
        '教室編號是「大樓＋樓層＋教室號碼」，5216 就是第五大樓 2 樓 16 號教室。'
      ]
    }
  };

  /* ================= islands ================= */
  // world is 1600 × 1000; x / y is the middle of each island
  var ISL = [
    { id: 'home', n: '00', x: 800, y: 505, rx: 160, ry: 84, c: '#c8102e',
      en: { t: 'Home Base', tag: 'Start here: quick facts, your checklist and the airport route.' },
      zh: { t: '出發基地', tag: '從這裡出發：台灣生活須知、待辦事項和機場路線。' } },
    { id: 'before', n: '01', x: 370, y: 290, rx: 132, ry: 70, c: '#e8833a', page: 'before.html',
      en: { t: 'Before You Come', tag: 'Visa, weather, plugs, SIM & bank',
        land: [['Visa', 'Make sure your visa-free stay covers your whole exchange period.', 'Visa'],
          ['Weather & Typhoons', 'Typhoon season runs roughly from July to October.', 'Weather & Typhoons'],
          ['Power & Plugs', '110V, 60Hz, with two-prong plugs like the U.S. and Canada.', 'Power & Plugs'],
          ['Mobile & Internet', 'Arrange your own eSIM or SIM card before you arrive.', 'Mobile & Internet'],
          ['Money & Banking', 'Bring some cash. Many small shops and night markets are cash only.', 'Money & Banking']] },
      zh: { t: '行前準備', tag: '簽證、天氣、插頭、SIM 卡與銀行',
        land: [['簽證', '確認免簽停留期限涵蓋整個交換期間。', '簽證'],
          ['天氣與颱風', '颱風季大約在 7 月到 10 月。', '天氣與颱風'],
          ['電壓與插頭', '110V、60Hz，雙平腳插頭，和美國、加拿大一樣。', '電壓與插頭'],
          ['手機與網路', '出發前自行準備 eSIM 或 SIM 卡。', '手機與網路'],
          ['金融相關資訊', '記得帶些現金，很多小店和夜市只收現金。', '金融相關資訊']] } },
    { id: 'arrival', n: '02', x: 800, y: 160, rx: 128, ry: 66, c: '#2a8fd6', page: 'arrival.html',
      en: { t: 'Arrival', tag: 'Airport to campus',
        land: [['Choose your way', 'Compare the MRT, airport bus and taxi from Taoyuan Airport.', 'Choose your way'],
          ['MRT', 'Airport MRT + Taipei Metro · About 50–65 min', 'MRT'],
          ['Airport Bus', 'About 60–90 min, depending on traffic', 'Airport Bus'],
          ['Taxi', 'About 40–60 min, longer in heavy traffic', 'Taxi']] },
      zh: { t: '抵達台灣', tag: '從機場到學校，選擇你的交通方式',
        land: [['選擇你的交通方式', '比較從桃園機場搭捷運、客運巴士和計程車。', '選擇你的交通方式'],
          ['捷運', '機場捷運＋台北捷運・約 50–65 分鐘', '捷運'],
          ['客運巴士', '約 60–90 分鐘，視交通狀況而定', '客運巴士'],
          ['計程車', '約 40–60 分鐘，塞車時會更久', '計程車']] } },
    { id: 'daily', n: '03', x: 1230, y: 290, rx: 132, ry: 70, c: '#18a36b', page: 'daily-life.html',
      en: { t: 'Daily Life', tag: 'EasyCard, MRT, bus, YouBike',
        land: [['One card for everything', 'Your student ID card also works as an EasyCard, with the student fare.', 'One card for everything'],
          ['Taipei Metro (MRT)', 'How to ride the MRT around Taipei.', 'Taipei Metro (MRT)'],
          ['City Buses', 'Have the exact change ready. Drivers cannot give change.', 'City Buses'],
          ['YouBike (Public Bicycles)', 'Register first. Never rent a bike with its seat turned backward.', 'YouBike (Public Bicycles)']] },
      zh: { t: '日常生活', tag: '悠遊卡、捷運、公車、YouBike',
        land: [['一張卡走遍台北', '東吳學生證也可以當悠遊卡使用，享有學生票價。', '一張卡走遍台北'],
          ['台北捷運（MRT）', '在台北搭捷運的方法。', '台北捷運（MRT）'],
          ['公車', '付現金要準備剛好的零錢，司機無法找零。', '公車'],
          ['YouBike（公共自行車）', '先註冊會員；座椅轉向後方的車請不要租借。', 'YouBike（公共自行車）']] } },
    { id: 'campus', n: '04', x: 1240, y: 720, rx: 136, ry: 72, c: '#7b4bb3', page: 'map.html',
      en: { t: 'Campus Map', tag: 'Explore the campus and surrounding area',
        land: [['How to Find a Classroom', 'Read the number as Building + Floor + Room number.', 'How to Find a Classroom'],
          ['School of Business office', 'Room 2126, 1F, Twanmoh Memorial Building (Second Building), Downtown Campus', 'School of Business, Soochow University'],
          ['Interactive Map', 'Switch between our two campuses and find nearby places.', 'Interactive Map'],
          ['Campus Building Maps', 'Floor plans of the Downtown and Waishuanghsi campuses.', 'Campus Building Maps']] },
      zh: { t: '校園地圖', tag: '探索校園與周遭環境',
        land: [['如何找到東吳大學的教室', '教室編號依照「大樓＋樓層＋教室號碼」閱讀。', '如何找到東吳大學的教室'],
          ['商學院辦公室', '城中校區鑄秋大樓（第二大樓）1 樓 2126 室', '東吳大學商學院'],
          ['互動地圖', '切換兩個校區，找到周邊地點。', '互動地圖'],
          ['校園平面圖', '城中校區與外雙溪校區的平面圖。', '校園平面圖']] } },
    { id: 'help', n: '05', x: 800, y: 850, rx: 128, ry: 66, c: '#d6336c', page: 'help.html',
      en: { t: 'Help', tag: 'Save emergency numbers to your phone',
        land: [['Emergency Contacts', '119 ambulance & fire, 110 police, and the Campus Security Center.', '#emergency'],
          ['Medical Services', 'Care on campus, and hospitals near both campuses.', '#medical'],
          ['Accident Insurance', 'How to make a claim. Claims take about one month.', '#insurance']] },
      zh: { t: '需要協助', tag: '把緊急電話存進手機',
        land: [['緊急聯絡', '救護車與消防 119、警察 110，以及校安中心。', '#emergency'],
          ['就醫資訊', '校內醫療服務，以及兩個校區附近的醫院。', '#medical'],
          ['意外保險', '如何申請理賠，理賠大約需要一個月。', '#insurance']] } },
    { id: 'quiz', n: '06', x: 360, y: 720, rx: 126, ry: 66, c: '#e0a400', page: 'quiz.html',
      en: { t: 'Quiz Lighthouse', tag: 'Think you’re ready for Taipei? Take the quiz and find out!' },
      zh: { t: '測驗燈塔', tag: '準備好來台北了嗎？做個小測驗就知道！' } }
  ];
  var BY = {}; ISL.forEach(function (i) { BY[i.id] = i; });
  var RING = ['before', 'arrival', 'daily', 'campus', 'help', 'quiz'];
  var EDGES = [];
  RING.forEach(function (id, k) { EDGES.push([id, RING[(k + 1) % RING.length]]); EDGES.push(['home', id]); });

  // extra mini-challenge for the Arrival island (the quiz has none)
  var EXTRA_Q = [
    { src: 'arrival', ans: 1,
      en: { q: 'About how long does the Airport MRT + Taipei Metro take from Taoyuan Airport to campus?',
        o: ['About 20–30 min', 'About 50–65 min', 'About 2 hours', 'About 3 hours'],
        x: 'The Airport MRT plus the Taipei Metro takes about 50–65 minutes. The airport bus takes about 60–90 minutes, and a taxi about 40–60 minutes.' },
      zh: { q: '從桃園機場搭機場捷運＋台北捷運到學校，大約要多久？',
        o: ['約 20–30 分鐘', '約 50–65 分鐘', '約 2 小時', '約 3 小時'],
        x: '機場捷運＋台北捷運約 50–65 分鐘；客運巴士約 60–90 分鐘；計程車約 40–60 分鐘。' } }
  ];
  var SRC = { before: 'before', arrival: 'arrival', daily: 'daily', campus: 'map', help: 'help' };
  function questionsFor(id) {
    var all = (window.GMBA_QUIZ || []).concat(EXTRA_Q);
    if (id === 'quiz') return all;
    return all.filter(function (q) { return q.src === SRC[id]; });
  }

  /* checklist (same items and storage as the original home page) */
  var CK_KEY = 'scu-gmba-checklist-v2';
  var CK = [
    ['reg', 'Complete the Registration Form', 'Please submit it by the required deadline.', '填寫註冊表單', '請於規定期限內繳交。'],
    ['flight', 'Complete the Flight Information Form', 'Let us know when you land.', '填寫班機資訊表單', '讓我們知道你何時抵達。'],
    ['stay', 'Complete the Local Accommodation Form or Apply for the School Dormitory', "Tell us where you'll stay.", '填寫校外住宿表單或申請學校宿舍', '告訴我們你會住在哪裡。'],
    ['sim', 'Buy a Taiwan SIM card or eSIM', 'You need to arrange your own internet and mobile service in Taiwan.', '購買台灣 SIM 卡或 eSIM', '同學需自行申辦及處理在台灣所需的網路及電信服務。'],
    ['wa', 'Join the GlobalMBA WhatsApp group', 'Classmates, news, and quick help.', '加入 GlobalMBA WhatsApp 群組', '同學交流、最新消息與即時協助。'],
    ['cash', 'Prepare Taiwan dollars (TWD) in cash for Accident Insurance', 'Pay at orientation to get your Student ID card.', '準備新台幣現金支付意外保險費', '於新生說明會繳費後領取學生證。']
  ];
  var ORIGIN = '33758桃園市大園區三石里航站南路9號';
  var DEST = '100臺北市中正區建國里貴陽街一段56號';

  /* ================= helpers ================= */
  var NS = 'http://www.w3.org/2000/svg';
  var $ = function (id) { return document.getElementById(id); };
  function L() { return (window.GMBA && window.GMBA.lang === 'zh') ? 'zh' : 'en'; }
  function U() { return UI[L()]; }
  function T(i) { return i[L()]; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k]; }); }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function svg(parent, markup) {
    var g = el('g', {}, parent);
    g.innerHTML = markup;
    return g;
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;

  /* ================= progress ================= */
  var STUB = { load: function () { return {}; }, save: function () {}, mark: function () { return {}; }, reset: function () {} };
  var X = {
    load: function () { return (window.GMBA_EXPLORE || STUB).load(); },
    mark: function (a, b) { return (window.GMBA_EXPLORE || STUB).mark(a, b); },
    reset: function () { return (window.GMBA_EXPLORE || STUB).reset(); }
  };
  function state() { var s = X.load(); s.visited = s.visited || {}; s.stars = s.stars || {}; return s; }

  /* ================= drawing ================= */
  var LANDMARK = {
    home:
      // Taipei-101-style tower + red-brick hall + flag
      '<ellipse cx="0" cy="0" rx="60" ry="14" fill="#000" opacity=".08"/>' +
      '<g transform="translate(-58 -4)"><rect x="-34" y="-46" width="68" height="46" rx="3" fill="#b5523b"/><path d="M-40-46h80l-40-20z" fill="#7c2e22"/><g class="win"><rect x="-24" y="-36" width="10" height="12" rx="2"/><rect x="-5" y="-36" width="10" height="12" rx="2"/><rect x="14" y="-36" width="10" height="12" rx="2"/></g><rect x="-7" y="-18" width="14" height="18" rx="2" fill="#5a2018"/></g>' +
      '<g transform="translate(36 0)"><rect x="-18" y="-22" width="36" height="22" fill="#2f7f7a"/>' +
      '<path d="M-17-22l-4-20h42l-4 20zM-19-42l-4-20h46l-4 20zM-21-62l-4-20h50l-4 20zM-23-82l-4-20h54l-4 20z" fill="#3f9b94" stroke="#2c726c" stroke-width="2"/>' +
      '<rect x="-12" y="-114" width="24" height="12" fill="#2f7f7a"/><rect x="-3" y="-150" width="6" height="36" fill="#9fd5d1"/>' +
      '<g class="win"><rect x="-10" y="-36" width="20" height="4"/><rect x="-12" y="-56" width="24" height="4"/><rect x="-14" y="-76" width="28" height="4"/><rect x="-16" y="-96" width="32" height="4"/></g></g>' +
      '<g transform="translate(96 -6)"><rect x="-1.5" y="-70" width="3" height="70" fill="#7a6a5a"/><path class="flag" d="M1.5-70h30l-6 9 6 9h-30z" fill="#c8102e"/></g>',
    before:
      '<ellipse cx="0" cy="0" rx="54" ry="12" fill="#000" opacity=".08"/>' +
      '<g transform="translate(-14 0)"><rect x="-38" y="-78" width="76" height="78" rx="12" fill="#f08a3c" stroke="#c4621c" stroke-width="3"/><path d="M-14-78v-12a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v12" fill="none" stroke="#7a3d12" stroke-width="5"/>' +
      '<path d="M-38-40h76" stroke="#c4621c" stroke-width="3"/><circle cx="-18" cy="-58" r="9" fill="#ffd166"/><rect x="6" y="-66" width="22" height="14" rx="3" fill="#7fd3f0"/><rect x="-26" y="-28" width="26" height="12" rx="3" fill="#fff" opacity=".9"/>' +
      '<circle cx="-24" cy="0" r="5" fill="#333"/><circle cx="24" cy="0" r="5" fill="#333"/></g>' +
      '<g transform="translate(46 -2) rotate(12)"><rect x="-17" y="-46" width="34" height="46" rx="4" fill="#1f3b73"/><circle cx="0" cy="-26" r="8" fill="none" stroke="#e6c15a" stroke-width="2.4"/><path d="M-8-26h16M0-34v16" stroke="#e6c15a" stroke-width="1.6"/><rect x="-10" y="-10" width="20" height="3" fill="#e6c15a"/></g>',
    arrival:
      '<ellipse cx="0" cy="0" rx="50" ry="12" fill="#000" opacity=".08"/>' +
      '<g transform="translate(-22 0)"><rect x="-9" y="-80" width="18" height="80" fill="#e9eef3" stroke="#b8c4cf" stroke-width="2"/><path d="M-24-80h48l-6-24h-36z" fill="#2a8fd6"/><rect x="-18" y="-100" width="36" height="12" rx="2" class="win"/><rect x="-1.5" y="-118" width="3" height="14" fill="#6b7785"/><circle cx="0" cy="-120" r="4" class="beacon" fill="#ff4d4d"/></g>' +
      '<g transform="translate(40 -6)"><rect x="-26" y="-24" width="52" height="24" rx="4" fill="#ffffff" stroke="#b8c4cf" stroke-width="2"/><path d="M-26-24h52v-6h-52z" fill="#2a8fd6"/><g class="win"><rect x="-20" y="-18" width="10" height="9" rx="2"/><rect x="-5" y="-18" width="10" height="9" rx="2"/><rect x="10" y="-18" width="10" height="9" rx="2"/></g></g>' +
      '<g class="plane"><g transform="translate(0 -150)"><path d="M-36 0c0-5 4-8 10-8h46c8 0 14 4 14 8s-6 8-14 8h-46c-6 0-10-3-10-8z" fill="#fff" stroke="#9aa8b6" stroke-width="2"/><path d="M-6-6l-12-22h8l22 22zM-6 6l-12 22h8l22-22z" fill="#2a8fd6"/><path d="M-34-4l-8-14h6l10 14z" fill="#c8102e"/><g fill="#7fb7e6"><circle cx="8" cy="-1" r="2"/><circle cx="16" cy="-1" r="2"/><circle cx="0" cy="-1" r="2"/></g></g></g>',
    daily:
      '<ellipse cx="0" cy="0" rx="58" ry="12" fill="#000" opacity=".08"/>' +
      '<path d="M-74-2h120" stroke="#8a7a6a" stroke-width="4"/><path d="M-70 0v-4M-50 0v-4M-30 0v-4M-10 0v-4M10 0v-4M30 0v-4" stroke="#8a7a6a" stroke-width="3"/>' +
      '<g class="train"><path d="M-68-8v-40a12 12 0 0 1 12-12h70a20 20 0 0 1 20 20v32z" fill="#fff" stroke="#9aa8b6" stroke-width="2"/><rect x="-68" y="-26" width="102" height="7" fill="#18a36b"/>' +
      '<g class="win"><rect x="-60" y="-50" width="16" height="16" rx="3"/><rect x="-38" y="-50" width="16" height="16" rx="3"/><rect x="-16" y="-50" width="16" height="16" rx="3"/><path d="M8-50h10a14 14 0 0 1 14 14v2H8z"/></g>' +
      '<circle cx="-50" cy="-6" r="5" fill="#444"/><circle cx="14" cy="-6" r="5" fill="#444"/></g>' +
      '<g transform="translate(66 -2)"><circle cx="-12" cy="-10" r="10" fill="none" stroke="#333" stroke-width="3"/><circle cx="14" cy="-10" r="10" fill="none" stroke="#333" stroke-width="3"/><path d="M-12-10l9-18h14l3 18M-3-28l-3-6M11-28l5-6" fill="none" stroke="#f2b705" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>',
    campus:
      '<ellipse cx="0" cy="0" rx="66" ry="13" fill="#000" opacity=".08"/>' +
      '<rect x="-66" y="-54" width="132" height="54" fill="#b5523b"/><rect x="-70" y="-58" width="140" height="8" fill="#f1e3cf"/>' +
      '<g class="win"><rect x="-56" y="-44" width="12" height="16" rx="2"/><rect x="-36" y="-44" width="12" height="16" rx="2"/><rect x="24" y="-44" width="12" height="16" rx="2"/><rect x="44" y="-44" width="12" height="16" rx="2"/></g>' +
      '<g fill="#f6efe4"><rect x="-17" y="-48" width="6" height="48"/><rect x="-3" y="-48" width="6" height="48"/><rect x="11" y="-48" width="6" height="48"/></g>' +
      '<rect x="-22" y="-108" width="44" height="54" fill="#a8452f"/><path d="M-28-108h56l-28-26z" fill="#5a2a1f"/><circle cx="0" cy="-86" r="12" fill="#fff" stroke="#5a2a1f" stroke-width="2.5"/><path d="M0-86v-8M0-86l6 3" stroke="#333" stroke-width="2" stroke-linecap="round"/>' +
      '<g transform="translate(0 -134)"><rect x="-1.2" y="-22" width="2.4" height="22" fill="#6b5a4a"/><path class="flag" d="M1.2-22h20l-4 6 4 6h-20z" fill="#7b4bb3"/></g>',
    help:
      '<ellipse cx="0" cy="0" rx="58" ry="12" fill="#000" opacity=".08"/>' +
      '<rect x="-50" y="-66" width="86" height="66" rx="4" fill="#fbfcfd" stroke="#c9d3dc" stroke-width="2"/><rect x="-54" y="-72" width="94" height="10" rx="3" fill="#d6336c"/>' +
      '<g class="win"><rect x="-42" y="-54" width="14" height="12" rx="2"/><rect x="14" y="-54" width="14" height="12" rx="2"/><rect x="-42" y="-34" width="14" height="12" rx="2"/><rect x="14" y="-34" width="14" height="12" rx="2"/></g>' +
      '<rect x="-12" y="-24" width="24" height="24" rx="2" fill="#8fc6e8"/><g transform="translate(-7 -100)"><rect x="-16" y="-16" width="32" height="32" rx="7" fill="#fff" stroke="#d6336c" stroke-width="3"/><path d="M0-10v20M-10 0h20" stroke="#d6336c" stroke-width="7" stroke-linecap="round"/></g>' +
      '<g transform="translate(58 -18)"><circle r="18" fill="none" stroke="#ff6b4a" stroke-width="9"/><circle r="18" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="14.1 14.1"/></g>',
    quiz:
      '<ellipse cx="0" cy="0" rx="44" ry="11" fill="#000" opacity=".08"/>' +
      '<g class="beam"><path d="M0-128L260-170v84z" fill="url(#g-beam)"/></g>' +
      '<path d="M-24 0l8-112h32l8 112z" fill="#fff" stroke="#c9d3dc" stroke-width="2"/><path d="M-22-28h44l-2-22h-40zM-19-72h38l-1.6-20h-34.8z" fill="#e0a400"/>' +
      '<rect x="-22" y="-130" width="44" height="20" rx="3" class="lamp" fill="#fff6c8" stroke="#555" stroke-width="2"/><path d="M-26-130h52l-26-20z" fill="#c8102e"/><rect x="-6" y="-16" width="12" height="16" rx="5" fill="#7a6a5a"/>' +
      '<g transform="translate(52 -24)"><circle r="20" fill="#ffd166" stroke="#e0a400" stroke-width="3"/><text x="0" y="9" text-anchor="middle" font-size="26" font-weight="800" fill="#7a4d00" font-family="Poppins,Arial">?</text></g>'
  };

  var TREES = [[-0.62, -0.18], [-0.78, 0.12], [0.62, 0.22], [0.8, -0.05], [-0.4, 0.42], [0.42, -0.4]];

  function drawIsland(i, parent) {
    var g = el('g', { class: 'isl', 'data-id': i.id, transform: 'translate(' + i.x + ' ' + i.y + ')', tabindex: '0', role: 'button' }, parent);
    var bob = el('g', { class: 'isl-bob', style: 'animation-delay:-' + (Math.abs(i.x * 7 + i.y) % 40) / 10 + 's' }, g);
    var rx = i.rx, ry = i.ry;
    svg(bob,
      '<ellipse class="isl-shallow" cx="0" cy="14" rx="' + (rx + 30) + '" ry="' + (ry + 24) + '"/>' +
      '<ellipse cx="0" cy="22" rx="' + (rx + 4) + '" ry="' + (ry + 4) + '" fill="#000" opacity=".12"/>' +
      '<ellipse class="isl-cliff" cx="0" cy="16" rx="' + rx + '" ry="' + ry + '"/>' +
      '<ellipse class="isl-sand" cx="0" cy="0" rx="' + rx + '" ry="' + ry + '"/>' +
      '<ellipse class="isl-grass" cx="0" cy="-5" rx="' + (rx - 18) + '" ry="' + (ry - 13) + '"/>' +
      '<ellipse class="isl-grass2" cx="-' + rx * 0.18 + '" cy="-12" rx="' + (rx - 50) + '" ry="' + (ry - 34) + '"/>' +
      '<ellipse class="isl-ring" cx="0" cy="0" rx="' + (rx + 8) + '" ry="' + (ry + 8) + '" stroke="' + i.c + '"/>');
    var trees = el('g', { class: 'trees' }, bob);
    TREES.forEach(function (p, k) {
      if (i.id === 'quiz' && k > 3) return;
      var tx = p[0] * rx, ty = p[1] * ry, s = 0.8 + ((k * 37) % 5) / 10;
      svg(trees, '<g transform="translate(' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ') scale(' + s + ')"><rect x="-2.5" y="-14" width="5" height="14" fill="#8a5a3a"/>' +
        (k % 2 ? '<path d="M0-44l14 24h-28z" fill="#2f8f57"/><path d="M0-34l12 20h-24z" fill="#3aa766"/>' : '<circle cx="0" cy="-24" r="14" fill="#3aa766"/><circle cx="-6" cy="-28" r="6" fill="#5cc07f"/>') + '</g>');
    });
    var lm = el('g', { class: 'lm', transform: 'translate(0 ' + (-ry * 0.12) + ')' }, bob);
    lm.innerHTML = LANDMARK[i.id];
    // label
    var lab = el('g', { class: 'isl-lab', transform: 'translate(0 ' + (ry + 46) + ')' }, g);
    el('rect', { class: 'lab-bg', x: -80, y: -19, width: 160, height: 38, rx: 19 }, lab);
    el('circle', { class: 'lab-num', cx: -60, cy: 0, r: 14, fill: i.c }, lab);
    var n = el('text', { class: 'lab-n', x: -60, y: 5, 'text-anchor': 'middle' }, lab); n.textContent = i.n;
    el('text', { class: 'lab-t', x: -40, y: 6 }, lab);
    var badge = el('g', { class: 'isl-badge', transform: 'translate(' + (rx * 0.72) + ' ' + (-ry * 0.9) + ')' }, g);
    svg(badge, '<circle r="15" fill="#fff" stroke="' + i.c + '" stroke-width="3"/><path class="bd-chk" d="M-6 0l4 4 8-8" fill="none" stroke="' + i.c + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><text class="bd-star" x="0" y="6" text-anchor="middle" font-size="17" fill="#e0a400">★</text>');
    i.g = g;
    return g;
  }

  function sizeLabel(i) {
    var lab = i.g.querySelector('.isl-lab'), t = lab.querySelector('.lab-t');
    t.textContent = T(i).t;
    var w = 0;
    try { w = t.getComputedTextLength(); } catch (e) { w = T(i).t.length * 9; }
    var full = w + 74;
    lab.querySelector('.lab-bg').setAttribute('x', -full / 2);
    lab.querySelector('.lab-bg').setAttribute('width', full);
    lab.querySelector('.lab-num').setAttribute('cx', -full / 2 + 20);
    lab.querySelector('.lab-n').setAttribute('x', -full / 2 + 20);
    t.setAttribute('x', -full / 2 + 42);
    i.g.setAttribute('aria-label', i.n + ' ' + T(i).t);
  }

  function stand(i) { return { x: i.x, y: i.y + i.ry * 0.42 }; }

  function drawBridges(parent) {
    EDGES.forEach(function (e) {
      var a = stand(BY[e[0]]), b = stand(BY[e[1]]);
      var cls = e[0] === 'home' ? 'br br-home' : 'br';
      svg(parent, '<line class="br-rope" x1="' + a.x + '" y1="' + (a.y + 9) + '" x2="' + b.x + '" y2="' + (b.y + 9) + '"/>' +
        '<line class="' + cls + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>' +
        '<line class="br-plank" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>');
    });
  }

  function drawDeco(parent) {
    // little boats, rocks and fish around the map
    var boats = [[560, 470, 1], [1060, 520, -1], [190, 500, 1], [1440, 500, -1], [600, 960, 1]];
    boats.forEach(function (b, k) {
      svg(parent, '<g class="boat" style="animation-delay:-' + k * 3 + 's"><g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] + ' 1)">' +
        '<path d="M-22 0h44l-8 10h-28z" fill="#7a4d2b"/><path d="M0-2v-34l20 30z" fill="#fff"/><path d="M-2-2v-26l-16 24z" fill="' + ['#ffd166', '#7fd3f0', '#f59aa6', '#9be29b', '#ffd166'][k] + '"/></g></g>');
    });
    var rocks = [[120, 180], [1500, 160], [1480, 880], [110, 880], [1000, 40], [560, 30]];
    rocks.forEach(function (r) {
      svg(parent, '<g transform="translate(' + r[0] + ' ' + r[1] + ')"><ellipse cx="0" cy="6" rx="26" ry="9" class="isl-shallow"/><path d="M-16 4q4-20 16-18q12 2 14 18z" fill="#8c9aa6"/><path d="M-6-6q4-6 8-4" stroke="#b7c3cc" stroke-width="3" fill="none"/></g>');
    });
    [[640, 620], [980, 380], [250, 420], [1380, 600]].forEach(function (f, k) {
      svg(parent, '<g class="fish" style="animation-delay:-' + k * 1.7 + 's"><g transform="translate(' + f[0] + ' ' + f[1] + ')"><path d="M-10 0q10-10 20 0q-10 10-20 0zM-10 0l-8-6v12z" fill="#ff9f5a"/></g></g>');
    });
  }

  /* ================= camera ================= */
  var cam = { x: 0, y: 0, k: 1 };
  var W = 0, H = 0, camEl, svgEl;
  var WORLD = { w: 1600, h: 1000 };

  function fitK() {
    var k = Math.min(W / 1640, H / 1130);
    if (W < 700) k = Math.max(k, 0.42);
    return k;
  }
  function applyCam() {
    camEl.setAttribute('transform', 'translate(' + cam.x.toFixed(1) + ' ' + cam.y.toFixed(1) + ') scale(' + cam.k.toFixed(4) + ')');
  }
  function clampCam() {
    var mx = W * 0.5, my = H * 0.5;
    var minX = W - WORLD.w * cam.k - mx, maxX = mx;
    var minY = H - WORLD.h * cam.k - my, maxY = my;
    if (minX > maxX) { cam.x = (W - WORLD.w * cam.k) / 2; } else cam.x = Math.min(maxX, Math.max(minX, cam.x));
    if (minY > maxY) { cam.y = (H - WORLD.h * cam.k) / 2; } else cam.y = Math.min(maxY, Math.max(minY, cam.y));
  }
  function zoomAt(k, sx, sy) {
    k = Math.min(2.4, Math.max(0.3, k));
    var wx = (sx - cam.x) / cam.k, wy = (sy - cam.y) / cam.k;
    cam.k = k; cam.x = sx - wx * k; cam.y = sy - wy * k;
    clampCam(); applyCam();
  }
  var camAnim = null;
  function camTo(tx, ty, k, ms) {
    // center the world point (tx, ty) on screen
    k = k || cam.k;
    var goal = { x: W / 2 - tx * k, y: H / 2 - ty * k, k: k };
    if (reduce || !ms) { cam.x = goal.x; cam.y = goal.y; cam.k = k; clampCam(); applyCam(); return; }
    var from = { x: cam.x, y: cam.y, k: cam.k }, t0 = performance.now();
    cancelAnimationFrame(camAnim);
    (function step(now) {
      var p = Math.min(1, (now - t0) / ms), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      cam.x = from.x + (goal.x - from.x) * e; cam.y = from.y + (goal.y - from.y) * e; cam.k = from.k + (goal.k - from.k) * e;
      clampCam(); applyCam();
      if (p < 1) camAnim = requestAnimationFrame(step);
    })(t0);
  }
  function fit(ms) { camTo(800, 500, fitK(), ms); }
  function follow() {
    // keep Boba inside the middle of the screen while walking
    var sx = cam.x + boba.x * cam.k, sy = cam.y + boba.y * cam.k;
    var px = W * 0.28, py = H * 0.28;
    var dx = 0, dy = 0;
    if (sx < px) dx = px - sx; else if (sx > W - px) dx = W - px - sx;
    if (sy < py) dy = py - sy; else if (sy > H - py) dy = H - py - sy;
    if (dx || dy) { cam.x += dx * 0.12; cam.y += dy * 0.12; clampCam(); applyCam(); }
  }

  /* ================= Boba ================= */
  var boba = { x: 800, y: 540, face: 1, at: 'home', hop: 0, jump: 0, walking: false };
  var bobaEl, bobaBody;
  function drawBoba() {
    bobaEl = $('xp-boba');
    bobaEl.innerHTML = '<ellipse class="boba-sh" cx="0" cy="2" rx="18" ry="6"/><g class="boba-b"><g class="boba-legs"><path d="M-8 0v-10M8 0v-10" stroke="#5a3a28" stroke-width="5" stroke-linecap="round"/></g><use href="#boba-art" x="-24" y="-66" width="48" height="56"/></g>';
    bobaBody = bobaEl.querySelector('.boba-b');
    placeBoba();
  }
  function placeBoba() {
    var lift = boba.hop + boba.jump;
    bobaEl.setAttribute('transform', 'translate(' + boba.x.toFixed(1) + ' ' + boba.y.toFixed(1) + ')');
    bobaBody.setAttribute('transform', 'translate(0 ' + (-lift).toFixed(1) + ') scale(' + boba.face + ' 1)');
    bobaEl.querySelector('.boba-sh').setAttribute('rx', (18 - lift * 0.25).toFixed(1));
  }

  function inEllipse(p, i, s) {
    var dx = (p.x - i.x) / (i.rx * s), dy = (p.y - i.y) / (i.ry * s);
    return dx * dx + dy * dy <= 1;
  }
  function nearSeg(p, a, b, d) {
    var vx = b.x - a.x, vy = b.y - a.y, wx = p.x - a.x, wy = p.y - a.y;
    var t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / (vx * vx + vy * vy)));
    var cx = a.x + vx * t - p.x, cy = a.y + vy * t - p.y;
    return cx * cx + cy * cy <= d * d;
  }
  function walkable(p) {
    for (var k = 0; k < ISL.length; k++) if (inEllipse(p, ISL[k], 0.9)) return true;
    for (var j = 0; j < EDGES.length; j++) if (nearSeg(p, stand(BY[EDGES[j][0]]), stand(BY[EDGES[j][1]]), 14)) return true;
    return false;
  }
  function islandAt(p) {
    for (var k = 0; k < ISL.length; k++) if (inEllipse(p, ISL[k], 0.9)) return ISL[k];
    return null;
  }
  function nearestIsland(p) {
    var best = null, bd = 1e9;
    ISL.forEach(function (i) { var s = stand(i), d = Math.hypot(s.x - p.x, s.y - p.y); if (d < bd) { bd = d; best = i; } });
    return best;
  }

  // route over the bridges (breadth-first search)
  function route(fromId, toId) {
    var prev = {}, q = [fromId], seen = {}; seen[fromId] = 1;
    while (q.length) {
      var cur = q.shift();
      if (cur === toId) break;
      EDGES.forEach(function (e) {
        var nb = e[0] === cur ? e[1] : e[1] === cur ? e[0] : null;
        if (nb && !seen[nb]) { seen[nb] = 1; prev[nb] = cur; q.push(nb); }
      });
    }
    var path = [toId], c = toId;
    while (c !== fromId && prev[c]) { c = prev[c]; path.unshift(c); }
    return path;
  }

  var walkTok = 0;
  function walkTo(id, then) {
    var tok = ++walkTok;
    var start = nearestIsland(boba).id;
    var ids = route(start, id);
    var pts = [{ x: boba.x, y: boba.y }].concat(ids.map(function (k) { return stand(BY[k]); }));
    if (reduce) { var e = pts[pts.length - 1]; boba.x = e.x; boba.y = e.y; boba.at = id; placeBoba(); camTo(e.x, e.y - 40, null, 0); if (then) then(); return; }
    var seg = 1, speed = 0.42, last = performance.now(), dist = 0;
    boba.walking = true;
    (function step(now) {
      if (tok !== walkTok) return;
      var dt = Math.min(48, now - last); last = now;
      var a = pts[seg - 1], b = pts[seg];
      var dx = b.x - boba.x, dy = b.y - boba.y, d = Math.hypot(dx, dy), mv = speed * dt;
      if (Math.abs(dx) > 2) boba.face = dx > 0 ? 1 : -1;
      if (d <= mv) { boba.x = b.x; boba.y = b.y; seg++; }
      else { boba.x += dx / d * mv; boba.y += dy / d * mv; }
      dist += mv; boba.hop = Math.abs(Math.sin(dist / 22)) * 7;
      placeBoba(); follow();
      if (seg < pts.length) requestAnimationFrame(step);
      else { boba.walking = false; boba.hop = 0; boba.at = id; placeBoba(); if (then) then(); }
      void a;
    })(last);
  }

  function jump() {
    if (boba.jumping) return;
    boba.jumping = true;
    var t0 = performance.now();
    (function step(now) {
      var p = (now - t0) / 520;
      boba.jump = p < 1 ? Math.sin(p * Math.PI) * 34 : 0;
      placeBoba();
      if (p < 1) requestAnimationFrame(step); else boba.jumping = false;
    })(t0);
  }

  /* keyboard walking */
  var keys = {}, kbLoop = null, kbLast = 0, kbDist = 0;
  var DIRS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
  function kbStep(now) {
    var dt = Math.min(48, now - kbLast); kbLast = now;
    var vx = 0, vy = 0;
    for (var k in keys) if (keys[k] && DIRS[k]) { vx += DIRS[k][0]; vy += DIRS[k][1]; }
    if (!vx && !vy) { kbLoop = null; boba.hop = 0; placeBoba(); checkHere(); return; }
    var n = Math.hypot(vx, vy), sp = 0.36 * dt;
    var nx = boba.x + vx / n * sp, ny = boba.y + vy / n * sp;
    if (walkable({ x: nx, y: ny })) { boba.x = nx; boba.y = ny; }
    else if (walkable({ x: nx, y: boba.y })) boba.x = nx;
    else if (walkable({ x: boba.x, y: ny })) boba.y = ny;
    if (vx) boba.face = vx > 0 ? 1 : -1;
    kbDist += sp; boba.hop = Math.abs(Math.sin(kbDist / 22)) * 7;
    placeBoba(); follow(); checkHere();
    kbLoop = requestAnimationFrame(kbStep);
  }

  var hereId = null;
  function checkHere() {
    var i = islandAt(boba), p = $('xp-prompt');
    var id = i ? i.id : null;
    if (id === hereId) return;
    hereId = id;
    if (!i) { p.hidden = true; return; }
    boba.at = i.id;
    p.hidden = false;
    p.style.setProperty('--c', i.c);
    p.innerHTML = '<span class="k">Enter</span> ' + esc(fmt(U().explore, { x: T(i).t }));
  }

  /* ================= talking ================= */
  var tipN = -1, talkTimer;
  function say(text) {
    var t = $('xp-talk-t');
    t.textContent = text;
    var box = $('xp-talk');
    box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
  }
  function nextTip() { var tips = U().tips; tipN = (tipN + 1) % tips.length; say(tips[tipN]); }

  /* ================= panel ================= */
  var openId = null, qState = {};
  function panelHTML(i) {
    var u = U(), t = T(i), s = state(), h = '';
    if (i.id === 'home') {
      h += '<section class="xp-sec"><h3>' + esc(u.factsT) + '</h3><div class="xp-facts">' +
        '<div><span>' + esc(u.f1) + '</span><b>110V</b></div><div><span>' + esc(u.f2) + '</span><b>TWD (NT$)</b></div>' +
        '<div><span>' + esc(u.f3) + '</span><b>+886</b></div><div class="em"><span>' + esc(u.f4) + '</span><b>119 <small>' + esc(u.f4a) + '</small></b><b>110 <small>' + esc(u.f4b) + '</small></b><em>' + esc(u.f4n) + '</em></div></div></section>';
      h += '<section class="xp-sec"><div class="xp-ck-top"><h3>' + esc(u.ckT) + '</h3><button type="button" class="xp-link" id="xp-ck-reset">' + esc(u.ckReset) + '</button></div><p class="xp-muted">' + esc(u.ckS) + '</p>' +
        '<div class="xp-ck-bar"><i id="xp-ck-fill"></i></div><p class="xp-ck-cnt" id="xp-ck-cnt" aria-live="polite"></p><ul class="xp-ck" id="xp-ck"></ul><p class="xp-note">' + esc(u.ckNote) + '</p></section>';
      h += '<div class="xp-acts"><a class="xp-btn ghost" target="_blank" rel="noopener" href="' + esc(routeUrl()) + '">' + esc(u.route) + ' <span aria-hidden="true">↗</span></a>' +
        '<button type="button" class="xp-btn" data-go="before">' + esc(u.start) + ' <span aria-hidden="true">→</span></button></div>';
      return h;
    }
    if (t.land) {
      h += '<section class="xp-sec"><h3>' + esc(u.landT) + '</h3><p class="xp-muted">' + esc(u.landS) + '</p><ul class="xp-land">' +
        t.land.map(function (l) {
          var href = l[2].charAt(0) === '#' ? i.page + l[2] : i.page + '#find=' + encodeURIComponent(l[2]);
          return '<li><a href="' + esc(href) + '"><b>' + esc(l[0]) + '</b><span>' + esc(l[1]) + '</span><i aria-hidden="true">→</i></a></li>';
        }).join('') + '</ul></section>';
    }
    if (i.id === 'quiz') {
      h += '<section class="xp-sec xp-quiz-go"><p>' + esc(u.quizInfo) + '</p><a class="xp-btn" href="quiz.html">' + esc(u.quizGo) + ' <span aria-hidden="true">→</span></a></section>';
    }
    h += '<section class="xp-sec xp-ch" id="xp-ch"></section>';
    h += '<div class="xp-acts">' + (i.page && i.id !== 'quiz' ? '<a class="xp-btn" href="' + i.page + '">' + esc(u.openGuide) + ' <span aria-hidden="true">→</span></a>' : '') +
      '<button type="button" class="xp-btn ghost" data-go="' + nextOf(i.id) + '">' + esc(u.nextIsl) + ': ' + esc(T(BY[nextOf(i.id)]).t) + ' <span aria-hidden="true">→</span></button></div>';
    void s;
    return h;
  }
  function nextOf(id) { var k = RING.indexOf(id); return RING[(k + 1) % RING.length]; }
  function routeUrl() {
    return 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(ORIGIN) + '&destination=' + encodeURIComponent(DEST) + '&hl=' + (L() === 'zh' ? 'zh-TW' : 'en');
  }

  function renderChallenge(id) {
    var box = $('xp-ch');
    if (!box) return;
    var u = U(), qs = questionsFor(id), st = qState[id];
    if (!qs.length) { box.remove(); return; }
    if (!st) { st = qState[id] = { k: Math.floor(Math.random() * qs.length), pick: null }; }
    var q = qs[st.k], t = q[L()], s = state(), got = !!s.stars[id] && !st.newStar;
    var h = '<h3><span aria-hidden="true">★</span> ' + esc(u.chT) + '</h3><p class="xp-muted">' + esc(got ? u.chGot : u.chS) + '</p>' +
      '<p class="xp-q">' + esc(t.q) + '</p><div class="xp-opts">' +
      t.o.map(function (o, k) {
        var cls = '';
        if (st.pick != null) { if (k === q.ans) cls = ' ok'; else if (k === st.pick) cls = ' no'; }
        return '<button type="button" class="xp-opt' + cls + '" data-k="' + k + '"' + (st.pick != null ? ' disabled' : '') + '><span>' + 'ABCD'[k] + '</span>' + esc(o) + '</button>';
      }).join('') + '</div>';
    if (st.pick != null) {
      var right = st.pick === q.ans;
      h += '<div class="xp-fb ' + (right ? 'ok' : 'no') + '" role="status"><b>' + esc(right ? (st.newStar ? u.right : u.right2) : u.wrong) + '</b>' +
        (right ? '' : '<span>' + esc(u.ansL + t.o[q.ans]) + '</span>') + '<p>' + esc(t.x) + '</p></div>' +
        (qs.length > 1 ? '<button type="button" class="xp-link" id="xp-ch-next">' + esc(u.another) + ' ↻</button>' : '');
    }
    box.innerHTML = h;
  }

  function renderChecklist() {
    var ul = $('xp-ck');
    if (!ul) return;
    var done = {};
    try { done = JSON.parse(localStorage.getItem(CK_KEY) || '{}') || {}; } catch (e) {}
    var zh = L() === 'zh', n = 0;
    ul.innerHTML = CK.map(function (it) {
      var on = !!done[it[0]]; if (on) n++;
      return '<li><label class="xp-ck-i' + (on ? ' on' : '') + '"><input type="checkbox" data-ck="' + it[0] + '"' + (on ? ' checked' : '') + '><span class="b" aria-hidden="true"></span><span class="tx"><b>' + esc(zh ? it[3] : it[1]) + '</b><small>' + esc(zh ? it[4] : it[2]) + '</small></span></label></li>';
    }).join('');
    $('xp-ck-fill').style.width = (n / CK.length * 100) + '%';
    $('xp-ck-cnt').textContent = n === CK.length ? U().ckAll : fmt(U().ckDone, { n: n, t: CK.length });
  }

  function openPanel(id, focus) {
    var i = BY[id], u = U(), t = T(i);
    openId = id;
    var p = $('xp-panel');
    p.style.setProperty('--c', i.c);
    $('xp-p-num').textContent = i.id === 'home' ? '★' : i.n;
    $('xp-p-title').textContent = t.t;
    $('xp-p-tag').textContent = t.tag;
    $('xp-p-body').innerHTML = panelHTML(i);
    renderChallenge(id);
    renderChecklist();
    p.hidden = false;
    $('xp-dim').hidden = false;
    document.body.classList.add('xp-open');
    if (W >= 860 && focus !== false) camTo(i.x + 250 / cam.k, i.y + 10, null, 450);
    requestAnimationFrame(function () { p.classList.add('on'); $('xp-dim').classList.add('on'); });
    $('xp-p-body').scrollTop = 0;
    if (id !== 'home') {
      var before = state();
      var firstTime = !before.visited[id];
      X.mark(id);
      updateProgress();
      if (firstTime) { burst(i.c, 18); say(fmt(u.welcome, { x: t.t })); }
      var s = state();
      if (firstTime && RING.every(function (k) { return s.visited[k]; })) setTimeout(function () { say(u.finished); burst('#ffd166', 60); }, 600);
    }
    if (focus !== false) setTimeout(function () { $('xp-p-title').focus(); }, 60);
    ISL.forEach(function (k) { k.g.classList.toggle('sel', k.id === id); });
  }
  function closePanel() {
    var p = $('xp-panel');
    if (p.hidden) return;
    p.classList.remove('on'); $('xp-dim').classList.remove('on');
    document.body.classList.remove('xp-open');
    setTimeout(function () { if (!p.classList.contains('on')) { p.hidden = true; $('xp-dim').hidden = true; } }, 260);
    var was = openId; openId = null;
    ISL.forEach(function (k) { k.g.classList.remove('sel'); });
    if (was && BY[was].g) BY[was].g.focus({ preventScroll: true });
  }

  function goIsland(id, open) {
    closePanel();
    if (touch || W < 860) camTo(BY[id].x, BY[id].y + 20, Math.max(cam.k, W < 700 ? 0.62 : cam.k), 500);
    walkTo(id, function () { checkHere(); if (open !== false) openPanel(id); });
  }

  /* ================= progress / passport ================= */
  function updateProgress() {
    var s = state();
    var v = RING.filter(function (k) { return s.visited[k]; }).length;
    var st = RING.filter(function (k) { return s.stars[k]; }).length;
    $('xp-count').textContent = v + '/' + RING.length;
    $('xp-bar').style.width = (v / RING.length * 100) + '%';
    $('xp-starn').textContent = st + '/' + RING.length;
    ISL.forEach(function (i) {
      i.g.classList.toggle('done', !!s.visited[i.id]);
      i.g.classList.toggle('star', !!s.stars[i.id]);
    });
    renderList();
    if (!$('xp-pass').hidden) renderPassport();
  }
  function renderList() {
    var s = state(), ol = $('xp-list');
    ol.innerHTML = ISL.map(function (i) {
      var on = s.visited[i.id] ? ' on' : '', star = s.stars[i.id] ? '<span class="st" aria-label="★">★</span>' : '';
      return '<li><button type="button" class="xp-li' + on + '" data-go="' + i.id + '" style="--c:' + i.c + '"><span class="n">' + i.n + '</span><span class="t">' + esc(T(i).t) + '</span>' + star +
        (s.visited[i.id] ? '<span class="ok" aria-hidden="true">✓</span>' : '') + '</button></li>';
    }).join('');
  }
  function renderPassport() {
    var s = state(), u = U();
    $('xp-stamps').innerHTML = RING.map(function (id) {
      var i = BY[id], v = !!s.visited[id], st = !!s.stars[id];
      return '<li class="' + (v ? 'v' : '') + '" style="--c:' + i.c + '"><button type="button" data-go="' + id + '"><span class="stamp"><span class="sn">' + i.n + '</span>' + (st ? '<span class="ss">★</span>' : '') + '</span><b>' + esc(T(i).t) + '</b><small>' + esc(st ? u.star : v ? u.visited : u.notYet) + '</small></button></li>';
    }).join('');
    var v = RING.every(function (k) { return s.visited[k]; }), a = RING.every(function (k) { return s.stars[k]; });
    var d = $('xp-alldone');
    d.hidden = !v;
    d.textContent = a ? u.allDone : u.allVisited;
  }
  var passOpener = null;
  function openPassport() { passOpener = document.activeElement; renderPassport(); $('xp-pass').hidden = false; $('xp-pass').querySelector('.xp-x').focus(); }
  function closePassport() { $('xp-pass').hidden = true; if (passOpener && passOpener.focus) passOpener.focus(); }

  /* ================= confetti ================= */
  function burst(color, n) {
    if (reduce) return;
    var box = $('xp-confetti'), cols = [color, '#ffd166', '#7fd3f0', '#f59aa6', '#9be29b'];
    for (var k = 0; k < n; k++) {
      var b = document.createElement('i');
      b.style.left = (40 + Math.random() * 20) + '%';
      b.style.background = cols[k % cols.length];
      b.style.setProperty('--dx', (Math.random() * 2 - 1) * 46 + 'vw');
      b.style.setProperty('--dy', (-20 - Math.random() * 50) + 'vh');
      b.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      b.style.animationDelay = (Math.random() * 0.15) + 's';
      box.appendChild(b);
      setTimeout(function (x) { return function () { x.remove(); }; }(b), 1700);
    }
  }

  /* ================= wiring ================= */
  function resize() {
    var r = svgEl.getBoundingClientRect();
    var first = !W;
    W = r.width; H = r.height;
    if (first) return;
    clampCam(); applyCam();
  }

  function bindPointer() {
    var pts = {}, drag = null, pinch = null, moved = false, downT = null;
    svgEl.addEventListener('pointerdown', function (e) {
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 1) { drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; moved = false; downT = e.target; }
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: cam.k }; drag = null; moved = true;
      }
      svgEl.setPointerCapture(e.pointerId);
    });
    svgEl.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (pinch && ids.length >= 2) {
        var a = pts[ids[0]], b = pts[ids[1]], r = svgEl.getBoundingClientRect();
        zoomAt(pinch.k * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        return;
      }
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.hypot(dx, dy) > 6) { moved = true; svgEl.classList.add('dragging'); cancelAnimationFrame(camAnim); }
      if (moved) { cam.x = drag.cx + dx; cam.y = drag.cy + dy; clampCam(); applyCam(); }
    });
    function up(e) {
      if (!pts[e.pointerId]) return;
      delete pts[e.pointerId];
      if (Object.keys(pts).length === 0) {
        svgEl.classList.remove('dragging');
        if (!moved && downT) {
          var g = downT.closest && downT.closest('.isl');
          if (g) goIsland(g.getAttribute('data-id'));
          else if (downT.closest && downT.closest('#xp-boba')) jump();
        }
        drag = null; pinch = null; downT = null;
      }
    }
    svgEl.addEventListener('pointerup', up);
    svgEl.addEventListener('pointercancel', up);
    svgEl.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = svgEl.getBoundingClientRect();
      cancelAnimationFrame(camAnim);
      zoomAt(cam.k * Math.pow(1.0015, -e.deltaY), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
  }

  function typing(e) {
    var t = e.target;
    return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  }

  function bindKeys() {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('xp-pass').hidden) { closePassport(); return; }
        if (!$('xp-panel').hidden) { closePanel(); return; }
      }
      if (typing(e) || e.altKey || e.ctrlKey || e.metaKey) return;
      if (!$('xp-pass').hidden || (document.getElementById('gs') && !document.getElementById('gs').hidden)) return;
      var inPanel = e.target.closest && e.target.closest('#xp-panel');
      if (inPanel) return;
      var onIsland = e.target.closest && e.target.closest('.isl');
      if ((e.key === 'Enter' || e.key === ' ') && onIsland) { e.preventDefault(); goIsland(onIsland.getAttribute('data-id')); return; }
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') { if (e.key === 'Enter' || e.key === ' ') return; }
      if (DIRS[e.code]) {
        if (e.target.tagName === 'BUTTON' && /^Arrow/.test(e.key)) return;
        e.preventDefault();
        walkTok++; // stop any automatic walk
        keys[e.code] = true;
        if (!kbLoop) { kbLast = performance.now(); kbLoop = requestAnimationFrame(kbStep); }
        return;
      }
      if (e.code === 'KeyJ' || (e.code === 'Space' && !onIsland)) { e.preventDefault(); jump(); return; }
      if ((e.key === 'Enter' || e.code === 'KeyE') && hereId) { e.preventDefault(); openPanel(hereId); }
    });
    document.addEventListener('keyup', function (e) { if (DIRS[e.code]) keys[e.code] = false; });
    window.addEventListener('blur', function () { keys = {}; });
  }

  function bindUI() {
    $('xp-zin').addEventListener('click', function () { zoomAt(cam.k * 1.25, W / 2, H / 2); });
    $('xp-zout').addEventListener('click', function () { zoomAt(cam.k / 1.25, W / 2, H / 2); });
    $('xp-fit').addEventListener('click', function () { fit(500); });
    $('xp-rand').addEventListener('click', function () {
      var pool = RING.filter(function (k) { return k !== boba.at; });
      goIsland(pool[Math.floor(Math.random() * pool.length)]);
    });
    $('xp-next').addEventListener('click', function () {
      var s = state();
      var id = RING.filter(function (k) { return !s.visited[k]; })[0] || RING.filter(function (k) { return !s.stars[k]; })[0] || nextOf(RING.indexOf(boba.at) >= 0 ? boba.at : 'quiz');
      goIsland(id);
    });
    $('xp-night').addEventListener('click', function () { setNight(!document.body.classList.contains('night')); });
    $('xp-pass-btn').addEventListener('click', openPassport);
    $('xp-pass').addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) { closePassport(); return; }
      var go = e.target.closest('[data-go]');
      if (go) { closePassport(); goIsland(go.getAttribute('data-go')); }
    });
    $('xp-reset').addEventListener('click', function () {
      if (!window.confirm(U().resetQ)) return;
      X.reset(); qState = {}; updateProgress(); renderPassport();
    });
    $('xp-p-x').addEventListener('click', closePanel);
    $('xp-dim').addEventListener('click', closePanel);
    $('xp-prompt').addEventListener('click', function () { if (hereId) openPanel(hereId); });
    $('xp-talk-av').addEventListener('click', function () { nextTip(); jump(); });
    $('xp-legend-tg').addEventListener('click', function () {
      var on = !$('xp-legend').classList.contains('open');
      $('xp-legend').classList.toggle('open', on);
      $('xp-legend-tg').setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    $('xp-list').addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]');
      if (!b) return;
      if (W < 860) { $('xp-legend').classList.remove('open'); $('xp-legend-tg').setAttribute('aria-expanded', 'false'); }
      goIsland(b.getAttribute('data-go'));
    });
    $('xp-panel').addEventListener('click', function (e) {
      var go = e.target.closest('[data-go]');
      if (go) { goIsland(go.getAttribute('data-go')); return; }
      var opt = e.target.closest('.xp-opt');
      if (opt && openId) {
        var st = qState[openId], q = questionsFor(openId)[st.k];
        st.pick = +opt.getAttribute('data-k');
        st.newStar = false;
        if (st.pick === q.ans) {
          var s = state();
          if (!s.stars[openId]) { st.newStar = true; X.mark(openId, 'stars'); burst(BY[openId].c, 40); jump(); }
          updateProgress();
          var s2 = state();
          if (st.newStar && RING.every(function (k) { return s2.stars[k]; })) setTimeout(function () { burst('#ffd166', 80); say(U().allDone); }, 500);
        }
        renderChallenge(openId);
        var fb = document.querySelector('#xp-ch .xp-fb');
        if (fb) fb.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
        return;
      }
      if (e.target.closest('#xp-ch-next') && openId) {
        var qs = questionsFor(openId), st2 = qState[openId], k = st2.k;
        if (qs.length > 1) while (k === st2.k) k = Math.floor(Math.random() * qs.length);
        qState[openId] = { k: k, pick: null };
        renderChallenge(openId);
        var first = document.querySelector('#xp-ch .xp-opt');
        if (first) first.focus();
        return;
      }
      if (e.target.closest('#xp-ck-reset')) {
        try { localStorage.removeItem(CK_KEY); } catch (er) {}
        renderChecklist();
      }
    });
    $('xp-panel').addEventListener('change', function (e) {
      var id = e.target.getAttribute && e.target.getAttribute('data-ck');
      if (!id) return;
      var done = {};
      try { done = JSON.parse(localStorage.getItem(CK_KEY) || '{}') || {}; } catch (er) {}
      if (e.target.checked) done[id] = true; else delete done[id];
      try { localStorage.setItem(CK_KEY, JSON.stringify(done)); } catch (er) {}
      renderChecklist();
      var inp = document.querySelector('[data-ck="' + id + '"]');
      if (inp) inp.focus();
      var n = Object.keys(done).length;
      if (n === CK.length) burst('#c8102e', 50);
    });
    window.addEventListener('resize', resize);
  }

  function setNight(on) {
    document.body.classList.toggle('night', on);
    $('xp-night').setAttribute('aria-pressed', on ? 'true' : 'false');
    $('xp-night-l').textContent = on ? U().day : U().night;
    document.querySelector('.xp-night-ic').textContent = on ? '☀️' : '🌙';
    try { localStorage.setItem('gmba-explore-night', on ? '1' : ''); } catch (e) {}
  }

  function relabel() {
    var u = U();
    ISL.forEach(sizeLabel);
    $('xp-hint').textContent = touch ? u.hintTouch : u.hintKeys;
    $('xp-night-l').textContent = document.body.classList.contains('night') ? u.day : u.night;
    $('xp-pass-btn').setAttribute('aria-label', u.explored + ' ' + $('xp-count').textContent + ', ★ ' + $('xp-starn').textContent + '. ' + u.passport);
    renderList();
    if (!$('xp-pass').hidden) renderPassport();
    if (openId) { var keep = openId; var sc = $('xp-p-body').scrollTop; openPanel(keep, false); $('xp-p-body').scrollTop = sc; }
    if (hereId) { var h = hereId; hereId = null; checkHere(); void h; }
    say(tipN < 0 ? (touch ? u.greetTouch : u.greet) : u.tips[tipN]);
  }

  window.PAGE_I18N = { en: UI.en, zh: UI.zh };

  var started = false;
  function start() {
    svgEl = $('xp-svg'); camEl = $('xp-cam');
    drawDeco($('xp-deco'));
    drawBridges($('xp-bridges'));
    ISL.forEach(function (i) { drawIsland(i, $('xp-islands')); });
    drawBoba();
    var r = svgEl.getBoundingClientRect(); W = r.width; H = r.height;
    try { if (localStorage.getItem('gmba-explore-night')) setNight(true); } catch (e) {}
    // arriving back from a content page: stand on that island
    var m = /island=(\w+)/.exec(location.hash);
    if (m && BY[m[1]]) {
      var p = stand(BY[m[1]]); boba.x = p.x; boba.y = p.y; boba.at = m[1]; placeBoba();
      history.replaceState(null, '', location.pathname + location.search);
      if (W < 860) camTo(p.x, p.y - 30, 0.62, 0); else fit(0);
      setTimeout(checkHere, 50);
    } else {
      var hp = stand(BY.home); boba.x = hp.x; boba.y = hp.y + 6; placeBoba();
      if (W < 860) camTo(800, 520, fitK(), 0); else fit(0);
    }
    bindPointer(); bindKeys(); bindUI();
    updateProgress();
    started = true;
  }

  document.addEventListener('gmba:langchange', function () {
    if (!started) start();
    relabel();
  });
})();
