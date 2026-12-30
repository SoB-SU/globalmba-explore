/* GlobalMBA Program — shared script: language switch (EN / 中文) */
(function () {
  'use strict';

  var LANG_KEY = 'scu-gmba-lang';

  // Text shared by every page (language switch + footer)
  var SHARED = {
    en: {
      langLabel: 'Language',
      disc: 'This website is for reference only. Please refer to the respective official websites for the latest information.',
      upd: 'Last updated:', lastUpd: 'December 15, 2026'
    },
    zh: {
      langLabel: '語言',
      disc: '本網站僅供參考，最新資訊請以各官方網站公告為準。',
      upd: '最後更新：', lastUpd: '2026/12/15'
    }
  };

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

/* GlobalMBA Program — a floating "back to the map" button on every content page */
(function () {
  'use strict';
  var PAGE_ISLAND = { 'before.html': 'before', 'arrival.html': 'arrival', 'daily-life.html': 'daily', 'map.html': 'campus', 'help.html': 'help' };
  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var island = PAGE_ISLAND[file];
  if (!island || /[?&](embed|icons)=/.test(location.search)) return;
  document.addEventListener('DOMContentLoaded', function () {
    var a = document.createElement('a');
    a.className = 'xp-back';
    a.href = 'index.html';
    a.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg><span></span>';
    document.body.appendChild(a);
    var set = function () { a.querySelector('span').textContent = (window.GMBA && window.GMBA.lang === 'zh') ? '回到探索地圖' : 'Back to the map'; };
    set();
    document.addEventListener('gmba:langchange', set);
  });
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
    'html.embed .ch .must{display:none!important}html.embed .dl .intro .box{padding-left:0!important;padding-right:0!important}html.embed .dl .intro .box .chk{margin-left:22px!important}html.embed .dl .intro .g2{row-gap:26px!important}html.embed .dl .intro .box{padding-bottom:0!important}html.embed .dl .intro .box + .box{padding-top:0!important}html.embed .sec-s + .card.med.q-flat{margin-top:28px!important}html.embed .n119 + .card.q-flat{margin-top:24px!important}html.embed .ch + .ilead{margin-top:6px!important}html.embed .office.q-flat,html.embed .office{margin-top:36px!important}html.embed .q-flat{border:0!important;box-shadow:none!important;background:transparent!important;padding:0!important;border-radius:0!important;margin:0 0 10px!important}html.embed .q-flat::before,html.embed .q-flat::after{display:none!important}';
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
  // report the height of the shown part itself (the page's scrollHeight never drops below the frame's own height)
  function contentH() {
    var h = 0;
    (keepEls || []).forEach(function (el) { if (!el.classList.contains('q-gone')) h = Math.max(h, el.getBoundingClientRect().bottom + window.scrollY); });
    return Math.ceil(h || document.documentElement.scrollHeight);
  }
  function send() { trimTop(); if (window.parent !== window) window.parent.postMessage({ gmbaEmbedH: contentH() }, '*'); }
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
  // report as soon as the HTML and CSS are ready: no need to wait for the page's pictures
  function report() {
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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', report); else report();
})();
