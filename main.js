/* GlobalMBA Program — shared script: language switch (EN / 中文) */
(function () {
  'use strict';

  var LANG_KEY = 'scu-gmba-lang';

  // Text shared by every page (header + footer)
  var SHARED = {
    en: {
      navHome: 'Quest Map', navBefore: 'Before You Come', navArrival: 'Arrival',
      navDaily: 'Daily Life', navMap: 'Map', navHelp: 'Help',
      langLabel: 'Language', mainNav: 'Main',
      disc: 'This website is for reference only. Please refer to the respective official websites for the latest information.',
      upd: 'Last updated:', lastUpd: 'December 15, 2026',
      comingSoon: 'Content coming soon.'
    },
    zh: {
      navHome: '闖關地圖', navBefore: '行前準備', navArrival: '抵達台灣',
      navDaily: '日常生活', navMap: '地圖', navHelp: 'Help',
      langLabel: '語言', mainNav: '主選單',
      disc: '本網站僅供參考，最新資訊請以各官方網站公告為準。',
      upd: '最後更新：', lastUpd: '2026/12/15',
      comingSoon: '內容即將推出。'
    }
  };

  window.GMBA_SHARED = SHARED;

  function readLang() {
    try {
      var v = window.localStorage.getItem(LANG_KEY);
      return v === 'zh' ? 'zh' : 'en';
    } catch (e) { return 'en'; }
  }

  function saveLang(l) {
    try { window.localStorage.setItem(LANG_KEY, l); } catch (e) {}
  }

  function dict(lang) {
    var page = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
    var out = {}, k;
    for (k in SHARED[lang]) out[k] = SHARED[lang][k];
    for (k in page) out[k] = page[k];
    return out;
  }

  function apply(lang) {
    var t = dict(lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n-html')];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    if (t.pageTitle) document.title = t.pageTitle;
    var lu = document.getElementById('last-updated');
    if (lu) lu.textContent = t.lastUpd;

    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    window.GMBA.lang = lang;
    window.GMBA.t = t;
    document.dispatchEvent(new CustomEvent('gmba:langchange', { detail: { lang: lang, t: t } }));
  }

  window.GMBA = {
    lang: 'en',
    t: {},
    setLang: function (l) { l = l === 'zh' ? 'zh' : 'en'; saveLang(l); apply(l); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { window.GMBA.setLang(b.getAttribute('data-lang')); });
    });
    apply(readLang());
  });
})();

/* GlobalMBA Program — site search (text + voice) */
(function () {
  'use strict';

  var PAGES = [
    { href: 'before.html', key: 'navBefore' },
    { href: 'arrival.html', key: 'navArrival' },
    { href: 'daily-life.html', key: 'navDaily' },
    { href: 'map.html', key: 'navMap' },
    { href: 'help.html', key: 'navHelp' }
  ];
  var SCU_SEARCH = 'https://www.google.com/search?q=';
  var SCU_SITES = ' site:www-en.scu.edu.tw OR site:web-en.scu.edu.tw';

  var UI = {
    en: {
      open: 'Search', title: 'Search this website', close: 'Close search',
      ph: 'Ask a question, e.g. How do I call an ambulance?',
      mic: 'Search by voice', micStop: 'Stop listening', listening: 'Listening… speak now.',
      noMic: 'Voice search is not supported in this browser. Please try Chrome, Edge or Safari.',
      micDenied: 'Please allow microphone access to use voice search.',
      micErr: 'Sorry, we could not hear you. Please try again.',
      loading: 'Loading…', tryT: 'Try:', tries: ['ambulance', 'EasyCard', 'office hours', 'typhoon', 'SIM card'],
      found: function (n) { return n + (n === 1 ? ' result' : ' results') + ' on this website'; },
      none: 'We could not find this on the GlobalMBA website.',
      scuBtn: 'Search the Soochow University English website',
      scuMore: 'Not what you need? Visit the Soochow University English website',
      scuNote: 'Opens Google results from the Soochow University English website in a new tab.'
    },
    zh: {
      open: '搜尋', title: '搜尋本網站', close: '關閉搜尋',
      ph: '輸入問題，例如：怎麼叫救護車？',
      mic: '語音搜尋', micStop: '停止收音', listening: '正在聆聽，請說話…',
      noMic: '這個瀏覽器不支援語音搜尋，請改用 Chrome、Edge 或 Safari。',
      micDenied: '請允許使用麥克風，才能使用語音搜尋。',
      micErr: '抱歉，沒有聽清楚，請再試一次。',
      loading: '載入中…', tryT: '試試看：', tries: ['救護車', '悠遊卡', '辦公時間', '颱風', 'SIM 卡'],
      found: function (n) { return '在本網站找到 ' + n + ' 筆結果'; },
      none: '在 GlobalMBA 網站上找不到相關內容。',
      scuBtn: '到東吳大學英文網站搜尋',
      scuMore: '沒有找到需要的資訊？前往東吳大學官網',
      scuNote: '會在新分頁開啟 Google，顯示東吳大學英文網站的搜尋結果。'
    }
  };

  var STOP_EN = ' a an the is are am was were be do does did how what where when which who whom why can could should would will shall may might i me my we our you your it its to of in on at for from by with and or if there this that these those about need get go have has had any some much many please tell know want call ';
  var STOP_ZH = ['請問', '如何', '怎麼', '怎樣', '哪裡', '哪邊', '什麼', '甚麼', '可以', '需要', '應該', '是否', '有沒有', '我們', '我', '你', '的', '嗎', '呢', '吧', '是', '要', '在', '有', '去', '到', '和', '與', '了', '該', '能', '會', '想'];

  var index = null, loading = null, last = '';
  var $ = function (id) { return document.getElementById(id); };

  function L() { return (window.GMBA && window.GMBA.lang === 'zh') ? 'zh' : 'en'; }
  function U() { return UI[L()]; }
  function norm(s) { return String(s || '').normalize('NFKC').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* --- pull the PAGE_I18N object literal out of a script without running the script --- */
  function extractI18n(src) {
    var at = src.indexOf('PAGE_I18N');
    if (at < 0) return null;
    var i = src.indexOf('{', at);
    if (i < 0) return null;
    var depth = 0, q = null, j;
    for (j = i; j < src.length; j++) {
      var ch = src[j];
      if (q) {
        if (ch === '\\') { j++; continue; }
        if (ch === q) q = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; }
      if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) break; }
    }
    try { return (new Function('return (' + src.slice(i, j + 1) + ');'))(); } catch (e) { return null; }
  }

  /* A "block" is the nearest non-inline element that owns some text. */
  var INLINE = /^(SPAN|B|STRONG|EM|I|U|A|MARK|SMALL|CODE|SUP|SUB|LABEL|ABBR|TIME|BUTTON|BR|S)$/;
  function blockOf(node, root) {
    var n = node.nodeType === 1 ? node : node.parentElement;
    while (n && n !== root && INLINE.test(n.tagName)) n = n.parentElement;
    return n;
  }
  function textOf(el) {
    var parts = [], w = el.ownerDocument.createTreeWalker(el, 4);
    while (w.nextNode()) parts.push(w.currentNode.nodeValue);
    return norm(parts.join(' ')).replace(/ ([,.:;!?，。：；！？、）)])/g, '$1').replace(/([（(]) /g, '$1');
  }
  function blocksOf(root, visibleOnly) {
    var map = new Map(), w = root.ownerDocument.createTreeWalker(root, 4);
    while (w.nextNode()) {
      var tn = w.currentNode;
      if (!tn.nodeValue.trim()) continue;
      var b = blockOf(tn, root);
      if (!b || b === root) continue;
      if (visibleOnly && !b.offsetParent) continue;
      if (!map.has(b)) map.set(b, []);
      map.get(b).push(tn.nodeValue);
    }
    var out = [];
    map.forEach(function (parts, el) {
      var t = norm(parts.join(' ')).replace(/ ([,.:;!?，。：；！？、）)])/g, '$1').replace(/([（(]) /g, '$1');
      out.push({ el: el, text: t });
    });
    return out;
  }

  function headingOf(el) {
    var n = el;
    while (n && n.nodeType === 1) {
      var p = n.previousElementSibling;
      while (p) {
        if (/^H[1-3]$/.test(p.tagName)) return p;
        var h = p.querySelector && p.querySelector('h2,h3');
        if (h && !/^H/.test(el.tagName)) { var hs = p.querySelectorAll('h2,h3'); return hs[hs.length - 1]; }
        p = p.previousElementSibling;
      }
      n = n.parentElement;
      if (n && n.querySelector) { var own = n.querySelector(':scope > h2, :scope > h3, :scope > .ch h2, :scope > .ch h3'); if (own && own !== el) return own; }
    }
    return null;
  }

  function buildPage(pg, html, extra) {
    var shared = window.GMBA_SHARED || { en: {}, zh: {} };
    var i18n = null, srcs = [];
    var doc0 = new DOMParser().parseFromString(html, 'text/html');
    doc0.querySelectorAll('script:not([src])').forEach(function (s) { srcs.push(s.textContent); });
    if (extra) srcs.push(extra);
    for (var k = 0; k < srcs.length && !i18n; k++) i18n = extractI18n(srcs[k]);
    var out = [];
    ['en', 'zh'].forEach(function (lang) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var t = {}, key;
      for (key in shared[lang]) t[key] = shared[lang][key];
      if (i18n && i18n[lang]) for (key in i18n[lang]) t[key] = i18n[lang][key];
      doc.querySelectorAll('[data-i18n]').forEach(function (el) { var v = t[el.getAttribute('data-i18n')]; if (typeof v === 'string') el.textContent = v; });
      doc.querySelectorAll('[data-i18n-html]').forEach(function (el) { var v = t[el.getAttribute('data-i18n-html')]; if (typeof v === 'string') el.innerHTML = v; });
      doc.querySelectorAll(lang === 'zh' ? '.en-only' : '.zh-only').forEach(function (el) { el.remove(); });
      doc.querySelectorAll('header, footer, nav, script, style, svg, [hidden], .lb, .sr').forEach(function (el) { el.remove(); });
      var main = doc.querySelector('main') || doc.body;
      blocksOf(main).forEach(function (bl) {
        var el = bl.el, txt = bl.text;
        if (txt.length < 2) return;
        var isH = /^H[1-4]$/.test(el.tagName);
        var h = isH ? el : headingOf(el);
        out.push({ lang: lang, page: pg, text: txt, head: h ? textOf(h) : '', isHead: isH });
      });
    });
    return out;
  }

  function loadIndex() {
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    loading = Promise.all(PAGES.map(function (pg) {
      var fetchText = function (u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }); };
      return Promise.all([fetchText(pg.href), pg.js ? fetchText(pg.js) : Promise.resolve('')]).then(function (r) { return r[0] ? buildPage(pg, r[0], r[1]) : []; });
    })).then(function (lists) {
      index = [].concat.apply([], lists);
      // drop exact duplicates
      var seen = {};
      index = index.filter(function (b) { var id = b.lang + '|' + b.page.href + '|' + b.text; if (seen[id]) return false; seen[id] = 1; return true; });
      return index;
    });
    return loading;
  }

  var SYN = {
    ambulance: ['119', 'emergency'], fire: ['119'], police: ['110'], emergency: ['119', '110', 'security'],
    top: ['add money', 'adding value'], topup: ['add money', 'adding value'], recharge: ['add money', 'adding value'], reload: ['add money', 'adding value'],
    hospital: ['clinic', 'medical'], doctor: ['clinic', 'medical', 'hospital'], sick: ['clinic', 'medical', 'hospital'], ill: ['clinic', 'medical'],
    metro: ['mrt'], subway: ['mrt'], train: ['mrt'], bike: ['youbike'], bicycle: ['youbike'], cycling: ['youbike'],
    phone: ['sim', 'mobile'], internet: ['sim', 'esim', 'wi-fi', 'wifi'], wifi: ['wi-fi'], data: ['sim', 'esim'],
    money: ['cash', 'atm', 'currency'], bank: ['atm', 'account'], plug: ['outlet', 'voltage'], electricity: ['voltage', 'outlet'], power: ['voltage', 'outlet'],
    weather: ['typhoon', 'rain', 'temperature'], rain: ['typhoon', 'weather'], insurance: ['claim'], office: ['room 2126'],
    sim: ['esim'], esim: ['sim'], tuition: ['fee'],
    classroom: ['room'], room: ['classroom'], building: ['room'], campus: ['downtown', 'waishuanghsi']
  };

  function terms(q) {
    q = norm(q).toLowerCase();
    var out = [];
    var words = q.match(/[a-z0-9][a-z0-9'’\-]*/g) || [];
    var kept = words.filter(function (w) { return STOP_EN.indexOf(' ' + w + ' ') < 0 && w.length > 1; });
    if (!kept.length) kept = words;
    kept.forEach(function (w) { w = w.replace(/['’]s$/, ''); var base = w.replace(/s$/, ''); out.push({ t: w, latin: true, alt: SYN[w] || SYN[base] || [] }); });
    var runs = q.match(/[\u3400-\u9fff]+/g) || [];
    runs.forEach(function (r) {
      STOP_ZH.forEach(function (s) { r = r.split(s).join(' '); });
      r.split(' ').forEach(function (seg) {
        if (!seg) return;
        if (seg.length === 1) out.push({ t: seg });
        else for (var i = 0; i < seg.length - 1; i++) out.push({ t: seg.substr(i, 2) });
      });
    });
    var seen = {};
    return out.filter(function (x) { if (seen[x.t]) return false; seen[x.t] = 1; return true; });
  }

  function hitOne(text, w, latin) {
    if (latin) return new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text);
    return text.indexOf(w) >= 0;
  }
  // 2 = the word itself, 1 = a related word, 0 = none
  function hit(text, term) {
    if (hitOne(text, term.t, term.latin)) return 2;
    if (term.alt) for (var i = 0; i < term.alt.length; i++) if (new RegExp('(^|[^a-z0-9])' + term.alt[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])', 'i').test(text)) return 1.5;
    return 0;
  }

  function search(q) {
    var ts = terms(q);
    if (!ts.length || !index) return [];
    var lang = L(), cjk = ts.some(function (t) { return !t.latin; });
    var need = cjk ? Math.max(1, Math.ceil(ts.length * 0.5)) : Math.max(1, Math.ceil(ts.length / 2));
    var groups = {}, total = 0;
    // rarer words count for more (e.g. "SIM" beats "card")
    var df = ts.map(function () { return 0; });
    index.forEach(function (b) {
      if (b.lang !== lang) return;
      total++;
      var low = (b.head + ' ' + b.text).toLowerCase();
      ts.forEach(function (t, k) { if (hit(low, t)) df[k]++; });
    });
    var w = df.map(function (d) { var x = 1 + Math.log((total + 1) / (d + 1)); return x * x; });
    index.forEach(function (b) {
      var low = b.text.toLowerCase(), head = b.head.toLowerCase(), n = 0, s = 0;
      ts.forEach(function (t, k) {
        var inT = hit(low, t), inH = hit(head, t);
        if (inT || inH) n++;
        s += (inT + inH * 0.6) * w[k];
      });
      if (n < need) return;
      s += n * 2;
      if (b.lang === lang) s += 0.5;
      if (b.isHead) s += 0.3;
      var g = b.page.href + '|' + (b.head || b.text) + '|' + b.lang;
      if (!groups[g] || groups[g].s < s) groups[g] = { b: b, s: s };
    });
    var arr = Object.keys(groups).map(function (k) { return groups[k]; });
    // prefer current-language blocks; map other-language hits onto their page
    arr.sort(function (a, c) { return c.s - a.s || a.b.text.length - c.b.text.length; });
    var res = [], seenPage = {};
    arr.forEach(function (x) {
      if (x.b.lang !== lang) return;
      var k = x.b.page.href + '|' + x.b.head;
      if (seenPage[k]) return;
      seenPage[k] = 1;
      res.push(x.b);
    });
    if (!res.length) {
      // query matched only the other language: show those blocks anyway
      arr.forEach(function (x) { var k = x.b.page.href + '|' + x.b.head; if (!seenPage[k]) { seenPage[k] = 1; res.push(x.b); } });
    }
    return res.slice(0, 8);
  }

  function highlight(text, ts) {
    // mark ranges on the plain text first, then escape, so markup is never matched
    var low = text.toLowerCase(), on = new Array(text.length + 1).join('0').split('');
    ts.forEach(function (t) {
      var words = [t.t].concat(t.alt || []);
      words.forEach(function (wd) {
        var from = 0, i;
        while ((i = low.indexOf(wd, from)) >= 0) {
          var okStart = !t.latin || i === 0 || !/[a-z0-9]/.test(low[i - 1]);
          var end = i + wd.length;
          if (t.latin) while (end < low.length && /[a-z0-9]/.test(low[end])) end++;
          if (okStart) for (var k = i; k < end; k++) on[k] = '1';
          from = i + wd.length;
        }
      });
    });
    var out = '', open = false;
    for (var j = 0; j < text.length; j++) {
      if (on[j] === '1' && !open) { out += '<mark class="gs-hl">'; open = true; }
      if (on[j] !== '1' && open) { out += '</mark>'; open = false; }
      out += esc(text[j]);
    }
    return out + (open ? '</mark>' : '');
  }

  function snippet(text, ts) {
    if (text.length <= 190) return text;
    var low = text.toLowerCase(), at = -1;
    ts.some(function (t) { var i = low.indexOf(t.t); if (i >= 0) { at = i; return true; } return false; });
    var start = Math.max(0, at - 60);
    var s = text.substr(start, 190);
    return (start > 0 ? '…' : '') + s + (start + 190 < text.length ? '…' : '');
  }

  function scuLink(q) { return SCU_SEARCH + encodeURIComponent(norm(q) + SCU_SITES); }

  function render() {
    var q = $('gs-q').value, u = U(), box = $('gs-res'), t = (window.GMBA && window.GMBA.t) || {};
    last = q;
    if (!norm(q)) {
      box.innerHTML = '<p class="gs-try"><span>' + u.tryT + '</span>' + u.tries.map(function (x) { return '<button type="button" class="gs-chip">' + esc(x) + '</button>'; }).join('') + '</p>';
      if ($('gs-status').textContent === u.loading) $('gs-status').textContent = '';
      return;
    }
    if (!index) { $('gs-status').textContent = u.loading; return; }
    var ts = terms(q), res = search(q);
    var scu = scuLink(q);
    if (!res.length) {
      $('gs-status').textContent = u.none;
      box.innerHTML = '<div class="gs-none"><a class="gs-scu" href="' + esc(scu) + '" target="_blank" rel="noopener">' + u.scuBtn + ' <span aria-hidden="true">↗</span></a><p class="gs-note">' + u.scuNote + '</p></div>';
      return;
    }
    $('gs-status').textContent = u.found(res.length);
    box.innerHTML = '<ul class="gs-list">' + res.map(function (b) {
      var find = b.text.slice(0, 80);
      var href = b.page.href + '#find=' + encodeURIComponent(find);
      var head = b.head && b.head !== b.text ? '<span class="gs-h">' + highlight(b.head, ts) + '</span>' : '';
      return '<li><a href="' + esc(href) + '"><span class="gs-pg">' + esc(t[b.page.key] || b.page.href) + '</span>' + head +
        '<span class="gs-tx">' + highlight(snippet(b.text, ts), ts) + '</span></a></li>';
    }).join('') + '</ul><a class="gs-more" href="' + (L() === 'zh' ? 'https://www.scu.edu.tw/' : 'https://www.scu.edu.tw/ENGLISH/') + '" target="_blank" rel="noopener">' + u.scuMore + ' <span aria-hidden="true">↗</span></a>';
  }

  /* --- voice --- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null;
  function stopVoice() { if (rec) { try { rec.stop(); } catch (e) {} } }
  function voice() {
    var u = U(), btn = $('gs-mic');
    if (!SR) { $('gs-status').textContent = u.noMic; return; }
    if (rec) { stopVoice(); return; }
    rec = new SR();
    rec.lang = L() === 'zh' ? 'zh-TW' : 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); btn.setAttribute('aria-label', u.micStop);
    $('gs-status').textContent = u.listening;
    var got = false;
    rec.onresult = function (e) {
      var s = '';
      for (var i = 0; i < e.results.length; i++) s += e.results[i][0].transcript;
      $('gs-q').value = s; got = true;
      if (e.results[e.results.length - 1].isFinal) { loadIndex().then(render); }
    };
    rec.onerror = function (e) {
      $('gs-status').textContent = (e.error === 'not-allowed' || e.error === 'service-not-allowed') ? u.micDenied : u.micErr;
    };
    rec.onend = function () {
      rec = null;
      btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-label', U().mic);
      if (got) loadIndex().then(render);
      else if ($('gs-status').textContent === u.listening) $('gs-status').textContent = u.micErr;
    };
    try { rec.start(); } catch (e) { rec = null; $('gs-status').textContent = u.micErr; }
  }

  /* --- open / close --- */
  var opener = null;
  function open() {
    opener = document.activeElement;
    $('gs').hidden = false;
    document.documentElement.classList.add('gs-lock');
    $('gs-q').focus();
    render();
    loadIndex().then(function () { if ($('gs').hidden === false) render(); });
  }
  function close() {
    stopVoice();
    $('gs').hidden = true;
    document.documentElement.classList.remove('gs-lock');
    if (opener && opener.focus) opener.focus();
  }

  function labels() {
    var u = U();
    var b = document.querySelector('.gs-open');
    if (b) { b.setAttribute('aria-label', u.open); b.title = u.open; }
    if (!$('gs')) return;
    $('gs-t').textContent = u.title;
    $('gs-q').placeholder = u.ph;
    $('gs-q').setAttribute('aria-label', u.title);
    $('gs-x').setAttribute('aria-label', u.close);
    $('gs-mic').setAttribute('aria-label', rec ? u.micStop : u.mic);
    $('gs-mic').title = u.mic;
    if (!$('gs').hidden) render();
  }

  var ICON = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  var MIC = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var X = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function mount() {
    var top = document.querySelector('.top-in'), lang = document.querySelector('.top-in .lang');
    if (!top || !lang) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'gs-open'; b.innerHTML = ICON;
    top.insertBefore(b, lang);
    b.addEventListener('click', open);

    var m = document.createElement('div');
    m.className = 'gs'; m.id = 'gs'; m.hidden = true;
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'gs-t');
    m.innerHTML = '<div class="gs-back" data-gs-close></div><div class="gs-panel">' +
      '<h2 class="sr" id="gs-t"></h2>' +
      '<div class="gs-bar"><span class="gs-ic">' + ICON + '</span>' +
      '<input id="gs-q" type="search" autocomplete="off" enterkeyhint="search">' +
      '<button type="button" class="gs-mic" id="gs-mic" aria-pressed="false">' + MIC + '</button>' +
      '<button type="button" class="gs-x" id="gs-x" data-gs-close>' + X + '</button></div>' +
      '<p class="gs-status" id="gs-status" aria-live="polite"></p>' +
      '<div class="gs-res" id="gs-res"></div></div>';
    document.body.appendChild(m);

    var timer;
    $('gs-q').addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { loadIndex().then(render); }, 180); });
    $('gs-q').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var a = document.querySelector('.gs-list a'); if (a) a.focus(); } });
    $('gs-mic').addEventListener('click', voice);
    m.addEventListener('click', function (e) {
      if (e.target.closest('[data-gs-close]')) { close(); return; }
      var c = e.target.closest('.gs-chip');
      if (c) { $('gs-q').value = c.textContent; loadIndex().then(render); $('gs-q').focus(); }
      if (e.target.closest('.gs-list a')) close();
    });
    m.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(m.querySelectorAll('input,button,a[href]')).filter(function (x) { return x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    labels();
  }

  /* --- arriving from a search result: scroll to the matching text --- */
  function findTarget() {
    var h = location.hash;
    if (h.indexOf('#find=') !== 0) return;
    var want;
    try { want = norm(decodeURIComponent(h.slice(6))); } catch (e) { return; }
    history.replaceState(null, '', location.pathname + location.search);
    if (!want) return;
    var main = document.querySelector('main');
    if (!main) return;
    var bl = blocksOf(main, true), pick = null, i;
    for (i = 0; i < bl.length && !pick; i++) if (bl[i].text.indexOf(want) === 0) pick = bl[i].el;
    for (i = 0; i < bl.length && !pick; i++) if (bl[i].text.indexOf(want.slice(0, 30)) >= 0) pick = bl[i].el;
    if (!pick) return;
    pick.scrollIntoView({ block: 'center' });
    pick.classList.add('gs-flash');
    setTimeout(function () { pick.classList.remove('gs-flash'); }, 2600);
  }

  document.addEventListener('gmba:langchange', function () {
    /* site search button removed: Boba's ask box replaces it */
    if (!findTarget.done) { findTarget.done = true; setTimeout(findTarget, 60); }
  });
})();

/* GlobalMBA Explore — remember which islands (pages) a student has explored */
(function () {
  'use strict';
  var KEY = 'gmba-explore-v1';
  var PAGE_ISLAND = { 'before.html': 'before', 'arrival.html': 'arrival', 'daily-life.html': 'daily', 'map.html': 'campus', 'help.html': 'help' };

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  window.GMBA_EXPLORE = {
    KEY: KEY,
    load: load,
    save: save,
    mark: function (id, field) {
      var s = load();
      s.visited = s.visited || {};
      s.visited[id] = true;
      if (field) { s[field] = s[field] || {}; s[field][id] = true; }
      save(s);
      return s;
    },
    reset: function () { save({}); }
  };

  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var island = PAGE_ISLAND[file];
  if (island) window.GMBA_EXPLORE.mark(island);

  // a floating "back to the map" button on every content page
  if (file !== 'index.html' && file !== '') {
    document.addEventListener('DOMContentLoaded', function () {
      var a = document.createElement('a');
      a.className = 'xp-back';
      a.href = 'index.html' + (island ? '#island=' + island : '');
      a.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg><span></span>';
      document.body.appendChild(a);
      var set = function () { a.querySelector('span').textContent = (window.GMBA && window.GMBA.lang === 'zh') ? '回到探索地圖' : 'Back to the map'; };
      set();
      document.addEventListener('gmba:langchange', set);
    });
  }
})();

/* GlobalMBA Quest — embed mode: page.html?embed=<spec> shows only one part of the page,
   so a quest island card can show the guide's own content (same styles, highlights and scripts).
   spec: CSS selectors separated by "|"; "range:<sel>" = that heading plus everything after it up to the next heading of the same kind */
(function () {
  'use strict';
  var m = location.search.match(/[?&]embed=([^&]+)/);
  if (!m) return;
  var spec; try { spec = decodeURIComponent(m[1]); } catch (e) { return; }
  document.documentElement.classList.add('embed');
  var st = document.createElement('style');
  st.textContent = 'html.embed,html.embed body{background:transparent!important;margin:0;padding:0;overflow:hidden}' +
    'html.embed body>*:not(main){display:none!important}html.embed main{padding:0!important;margin:0!important}' +
    'html.embed .in{padding-left:2px!important;padding-right:2px!important;max-width:none!important}' +
    'html.embed section{padding-top:0!important;padding-bottom:0!important;margin:0!important}html.embed .q-gone{display:none!important}' +
    'html.embed .addr{display:block!important;margin:0!important}html.embed .addr h2>span[data-i18n=school]{display:none!important}html.embed .addr h2{margin:0 0 10px!important}html.embed .addr .ofh{display:block!important;margin:14px 0 0!important}html.embed .addr .ofh b{display:block;margin-bottom:4px}' +
    'html.embed .tgrid{display:block!important}html.embed .tcard{background:transparent!important;border:0!important;border-bottom:1px solid #e3ebf2!important;border-radius:0!important;box-shadow:none!important;transform:none!important;padding:14px 0!important;margin:0!important;pointer-events:none}html.embed .tcard:first-child{padding-top:4px!important}html.embed .tcard:last-child{border-bottom:0!important;padding-bottom:4px!important}html.embed .tcard::before,html.embed .tcard::after{display:none!important}html.embed .tcard .tpill,html.embed .tcard .tc-ic{background:var(--cl)!important}html.embed .tcard .tc-more{pointer-events:auto;cursor:pointer}' +
    'html.embed mark.q-hl{background:#ffd1e3!important;color:inherit!important;border-radius:3px;box-shadow:0 0 0 2px #ffd1e3}' +
    'html.embed .ch .must{margin-left:0!important}html.embed .ch + .ilead{margin-top:6px!important}html.embed .office.q-flat,html.embed .office{margin-top:36px!important}html.embed .q-flat{border:0!important;box-shadow:none!important;background:transparent!important;padding:0!important;border-radius:0!important;margin:0 0 10px!important}html.embed .q-flat::before,html.embed .q-flat::after{display:none!important}';
  document.head.appendChild(st);
  function targets() {
    var out = [];
    spec.split('|').forEach(function (s) {
      var range = s.indexOf('range:') === 0, sel = range ? s.slice(6) : s, el;
      try { el = document.querySelector(sel); } catch (e) { el = null; }
      if (!el) return;
      out.push(el);
      if (range) for (var n = el.nextElementSibling; n && !(n.tagName === el.tagName && n.className === el.className); n = n.nextElementSibling) out.push(n);
    });
    return out;
  }
  function apply() {
    var keep = targets(); if (!keep.length) return;
    keepEls = keep;
    // the quest card already shows this part's icon next to its title
    if (/[?&]noic=1/.test(location.search)) { var w0 = keep[0].querySelector('.ic, .mi, .tc-ic, .addr-ic, .of-ic'); if (w0) w0.classList.add('q-gone'); }
    // inside a quest card: no second frame around the text and no repeated title
    if (/[?&]noic=1/.test(location.search)) {
      keep.forEach(function (el) { if (!/^H[1-6]$/.test(el.tagName)) el.classList.add('q-flat'); });
      var t0 = keep[0];
      if (/^H[1-6]$/.test(t0.tagName)) t0.classList.add('q-gone');
      else { var h = t0.querySelector(':scope > .bc-head, :scope > .ch, :scope > .rg-t, .rc-title'); if (h) h.classList.add('q-gone'); }
    }
    var path = new Set();
    keep.forEach(function (el) { for (var p = el; p && p !== document.body; p = p.parentElement) path.add(p); });
    path.forEach(function (el) {
      var par = el.parentElement; if (!par || par === document.body) return;
      Array.prototype.forEach.call(par.children, function (c) { if (!path.has(c)) c.classList.add('q-gone'); });
    });
    var main = document.querySelector('main');
    if (main) Array.prototype.forEach.call(main.children, function (c) { if (!path.has(c)) c.classList.add('q-gone'); });
    send();
  }
  // pull the content up so the first visible line sits right at the top (no leftover page spacing)
  var keepEls = null;
  function trimTop() {
    var main = document.querySelector('main'); if (!main || !keepEls) return;
    main.style.marginTop = '0px';
    var top = Infinity;
    // measure real content only: text, pictures, icons, buttons and boxes with a visible background or border
    var rg = document.createRange();
    keepEls.forEach(function (el) {
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), t;
      while ((t = tw.nextNode())) {
        if (!t.nodeValue.trim() || !t.parentElement || t.parentElement.closest('.q-gone')) continue;
        rg.selectNodeContents(t); var rr = rg.getBoundingClientRect(); if (rr.height > 0) top = Math.min(top, rr.top + window.scrollY);
      }
      el.querySelectorAll('img, svg, iframe, button, a, li, [class]').forEach(function (n) {
        if (n.closest('.q-gone') || n.classList.contains('q-flat')) return;
        var cs = getComputedStyle(n), r = n.getBoundingClientRect();
        var boxy = /^(IMG|svg|IFRAME|BUTTON)$/.test(n.tagName) || cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(cs.borderTopWidth) > 0 || cs.backgroundImage !== 'none';
        if (boxy && r.height > 0 && r.width > 0) top = Math.min(top, r.top + window.scrollY);
      });
    });
    if (top !== Infinity) main.style.setProperty('margin-top', (-top + 4 + (keepEls.some(function (e) { return e.classList.contains('addr'); }) ? 10 : 0)) + 'px', 'important');
  }
  function send() { trimTop(); if (window.parent !== window) window.parent.postMessage({ gmbaEmbedH: Math.ceil(document.documentElement.scrollHeight) }, '*'); }
  // links inside the embedded part open in a new tab so the quest stays put
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a && a.getAttribute('href').charAt(0) !== '#') a.target = '_blank'; });
  // an in-page link (e.g. See route) asks the quest card to open and show that section
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || window.parent === window) return; var h = a.getAttribute('href'); if (h.length < 2) return; e.preventDefault(); window.parent.postMessage({ gmbaGoto: h }, '*'); });
  // highlight the words someone asked Boba about
  var markKey = '';
  function mark(terms) {
    var key = terms.join('|'); if (key === markKey) return; markKey = key;
    document.querySelectorAll('mark.q-hl').forEach(function (m) { m.replaceWith(document.createTextNode(m.textContent)); });
    document.body.normalize();
    var list = terms.filter(function (t) { return t && t.length > 1; }).map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    if (!list.length) return;
    var re = new RegExp('(' + list.join('|') + ')', 'gi'), main = document.querySelector('main') || document.body, nodes = [], first = null;
    var tw = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, null), t;
    while ((t = tw.nextNode())) { var p = t.parentElement; if (!p || p.closest('script,style,.q-gone') || !t.nodeValue.trim()) continue; re.lastIndex = 0; if (re.test(t.nodeValue)) nodes.push(t); }
    nodes.forEach(function (n) {
      var frag = document.createDocumentFragment();
      n.nodeValue.split(re).forEach(function (s, i) {
        if (!s) return;
        if (i % 2) { var m = document.createElement('mark'); m.className = 'q-hl'; m.textContent = s; frag.appendChild(m); if (!first) first = m; }
        else frag.appendChild(document.createTextNode(s));
      });
      n.replaceWith(frag);
    });
    if (first && first.offsetParent !== null && window.parent !== window) window.parent.postMessage({ gmbaMarkTop: first.getBoundingClientRect().top + window.scrollY }, '*');
  }
  window.addEventListener('message', function (e) { if (e.data && e.data.gmbaMark) mark(e.data.gmbaMark); });
  // building maps: let the quest show them large, over the islands
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-zoom]'); if (!b || window.parent === window) return;
    var im = b.querySelector('img'), cap = b.querySelector('.cap b');
    e.preventDefault(); e.stopImmediatePropagation();
    window.parent.postMessage({ gmbaZoom: { src: im ? (im.currentSrc || im.src) : '', alt: im ? im.alt : '', title: cap ? cap.textContent : '' } }, '*');
  }, true);
  document.addEventListener('DOMContentLoaded', function () {
    apply();
    if (window.ResizeObserver) new ResizeObserver(send).observe(document.body);
    window.addEventListener('load', function () { send(); setTimeout(send, 400); setTimeout(send, 1500); });
    document.addEventListener('gmba:langchange', function () { setTimeout(send, 50); });
  });
})();

/* GlobalMBA Quest — icons mode: page.html?icons=<spec>||<spec>... reports the icon at the top of each
   embedded part (its SVG and colours) so the quest card can show it next to the card title */
(function () {
  'use strict';
  var m = location.search.match(/[?&]icons=([^&]+)/);
  if (!m || window.parent === window) return;
  var ICSEL = '.ic, .mi, .tc-ic, .addr-ic, .of-ic';
  window.addEventListener('load', function () {
    var specs = decodeURIComponent(m[1]).split('||');
    var out = specs.map(function (s) {
      var sel = s.split('|')[0].replace(/^range:/, ''), el, w;
      try { el = document.querySelector(sel); } catch (e) { el = null; }
      w = el && el.querySelector(ICSEL);
      if (!w || !w.querySelector('svg')) return null;
      var cs = getComputedStyle(w);
      return { svg: w.querySelector('svg').outerHTML, bg: cs.backgroundColor, fg: cs.color };
    });
    window.parent.postMessage({ gmbaIcons: out }, '*');
  });
})();
