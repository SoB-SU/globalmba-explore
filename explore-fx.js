/* GlobalMBA Explorer — game effects layered over the map picture:
   moving water, clouds, boats, plane, gulls, quest markers, tap ripples, footstep dust */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var api, back, mid, front, movers = [];

  function el(tag, attrs, parent, html) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (html) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // places that are open sea (not islands, islets or the trees at the bottom corners)
  var BLOCK = [[0, 260, 200, 410], [0, 505, 160, 595], [1380, 280, 1608, 385], [1410, 1085, 1608, 1210],
    [1180, 1210, 1440, 1350], [0, 1130, 240, 1330], [0, 1300, 490, 1488], [1240, 1340, 1608, 1488], [1440, 440, 1580, 500]];
  function isSea(x, y) {
    if (y < 390 || y > 1470 || x < 10 || x > 1598) return false;
    for (var k = 0; k < BLOCK.length; k++) { var b = BLOCK[k]; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) return false; }
    return !api.islands.some(function (i) {
      var dx = (x - i.x) / (i.rx * 1.18), dy = (y - i.y - 10) / (i.ry * 1.7);
      return dx * dx + dy * dy < 1;
    });
  }
  function seaPoint() { for (var t = 0; t < 200; t++) { var x = rnd(20, 1590), y = rnd(400, 1460); if (isSea(x, y)) return [x, y]; } return [800, 1400]; }

  /* ---------- islands that lift when you point at them ---------- */
  function liftIslands() {
    var defs = document.querySelector('#xp-svg defs');
    // draw the lower islands first, so a lifted island never covers the name tag of the one above it
    var box = document.getElementById('xp-islands');
    api.islands.slice().sort(function (a, b) { return b.y - a.y; }).forEach(function (i) { box.appendChild(i.g); });
    api.islands.forEach(function (i) {
      var id = 'lift-' + i.id;
      el('clipPath', { id: id }, defs,
        '<ellipse cx="0" cy="8" rx="' + (i.rx * 1.06) + '" ry="' + (i.ry * 1.3) + '"/>' +
        '<rect x="' + (-i.rx * 0.6) + '" y="' + (-i.ry - 190) + '" width="' + (i.rx * 1.2) + '" height="' + (i.ry + 190) + '" rx="40"/>');
      var bob = i.g.querySelector('.isl-bob');
      var g = el('g', { class: 'isl-lift' });
      bob.insertBefore(g, bob.firstChild);
      bob.insertBefore(el('ellipse', { class: 'isl-shadow', cx: 0, cy: i.ry * 0.35, rx: i.rx * 1.02, ry: i.ry * 1.05 }), g);
      el('image', { class: 'map-img', href: 'assets/explore-map.jpg', x: -i.x, y: -i.y, width: 1608, height: 1488, preserveAspectRatio: 'none', 'clip-path': 'url(#' + id + ')' }, g);
      // quest marker: shows until the island has been explored
      el('g', { class: 'quest', transform: 'translate(' + (i.rx * 0.62) + ' ' + (-i.ry - 70) + ')' }, i.g,
        '<g class="quest-b"><path d="M0 26l-9-12h18z" fill="#e0a400"/><circle r="19" fill="#ffd166" stroke="#e0a400" stroke-width="3"/>' +
        '<text y="8" text-anchor="middle" font-size="24" font-weight="800" fill="#7a4d00" font-family="Poppins,Arial">!</text></g>');
    });
  }

  /* ---------- water: sun sheen + little waves ---------- */
  function water() {
    var defs = document.querySelector('#xp-svg defs');
    el('linearGradient', { id: 'fx-sheen', x1: '0', y1: '0', x2: '1', y2: '0' }, defs,
      '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>');
    el('clipPath', { id: 'fx-seaclip' }, defs, '<rect x="0" y="372" width="1608" height="1116"/>');
    var sh = el('g', { 'clip-path': 'url(#fx-seaclip)', class: 'fx-sheen-wrap' }, front);
    el('rect', { class: 'fx-sheen', x: -500, y: 372, width: 420, height: 1116, fill: 'url(#fx-sheen)', transform: 'skewX(-20)' }, sh);
    for (var k = 0; k < 46; k++) {
      var p = seaPoint(), s = rnd(0.8, 1.5);
      el('g', { transform: 'translate(' + p[0].toFixed(0) + ' ' + p[1].toFixed(0) + ') scale(' + s.toFixed(2) + ')' }, back,
        '<path class="fx-wave" style="animation-delay:-' + rnd(0, 6).toFixed(1) + 's;animation-duration:' + rnd(4, 7).toFixed(1) + 's" d="M-14 0q7-6 14 0t14 0"/>');
    }
  }

  /* ---------- sky: clouds, stars (night), plane, gulls ---------- */
  function cloudPath(s) {
    return '<g transform="scale(' + s + ')"><path d="M-80 24a30 30 0 0 1 22-38a42 42 0 0 1 78-8a34 34 0 0 1 54 26a24 24 0 0 1-6 20z" fill="#fff"/>' +
      '<path d="M-80 24h148a24 24 0 0 0 6-12q-70 10-150 4z" fill="#dff1fb"/></g>';
  }
  function sky() {
    for (var k = 0; k < 26; k++) {
      el('circle', { class: 'fx-star', cx: rnd(10, 1600).toFixed(0), cy: rnd(10, 300).toFixed(0), r: rnd(1.2, 2.8).toFixed(1), style: 'animation-delay:-' + rnd(0, 3).toFixed(1) + 's' }, back);
    }
    [[0.9, 90, 0], [0.6, 40, 0.45], [1.1, 230, 0.75], [0.5, 150, 0.2]].forEach(function (c) {
      var g = el('g', { class: 'fx-cloud' }, front, cloudPath(c[0]));
      movers.push({ g: g, x: c[2] * 1800 - 150, y: c[1], v: rnd(0.008, 0.016), kind: 'cloud' });
    });
    if (reduce) return;
    // plane
    var pl = el('g', { class: 'fx-plane' }, front,
      '<path class="fx-trail" d="M-260 4h220" />' +
      '<g transform="rotate(-6)"><path d="M-40 0c0-6 5-9 12-9h50c9 0 16 4 16 9s-7 9-16 9h-50c-7 0-12-3-12-9z" fill="#fff"/>' +
      '<path d="M-6-6l-14-24h9l24 24zM-6 6l-14 24h9l24-24z" fill="#3f8fd0"/><path d="M-38-4l-9-16h7l11 16z" fill="#c8102e"/><path d="M30-4c4 0 7 2 8 4h-10z" fill="#6fb3de"/>' +
      '<g fill="#7fb7e6"><circle cx="-14" cy="-1" r="2"/><circle cx="-6" cy="-1" r="2"/><circle cx="2" cy="-1" r="2"/><circle cx="10" cy="-1" r="2"/></g></g>');
    movers.push({ g: pl, x: -400, y: 200, v: 0.32, kind: 'plane', wait: 3000 });
    // gulls
    for (var n = 0; n < 4; n++) {
      var gl = el('g', { class: 'fx-gull' }, front, '<path style="animation-delay:-' + rnd(0, 1).toFixed(2) + 's" d="M-12 0q6-8 12 0q6-8 12 0"/>');
      movers.push({ g: gl, x: rnd(0, 1600), y: rnd(330, 900), v: rnd(0.04, 0.07) * (n % 2 ? -1 : 1), kind: 'gull', ph: rnd(0, 6) });
    }
  }

  /* ---------- boats sailing back and forth ---------- */
  function sailboat(c) {
    return '<g class="fx-hull"><path class="fx-wake" d="M-60 14q20-4 34 0M-70 22q26-5 44 0"/>' +
      '<path d="M-24 0h48l-9 11h-30z" fill="#9b5a35"/><path d="M0-2v-46l22 42z" fill="#fff"/><path d="M-2-2v-36l-18 34z" fill="' + c + '"/><rect x="-1" y="-50" width="2" height="48" fill="#6b4a33"/></g>';
  }
  function boats() {
    [[520, 1180, 1368, '#f59aa6', 0.03], [40, 300, 770, '#7fd3f0', 0.022], [1290, 1580, 840, '#ffd166', 0.025], [700, 1000, 1318, '#9be29b', 0.02]].forEach(function (b) {
      var g = el('g', { class: 'fx-boat' }, back, sailboat(b[3]));
      movers.push({ g: g, x: rnd(b[0], b[1]), y: b[2], x0: b[0], x1: b[1], v: b[4] * (Math.random() < 0.5 ? -1 : 1), kind: 'boat', ph: rnd(0, 6) });
    });
  }

  /* ---------- one animation loop for everything that moves ---------- */
  var last = 0;
  function loop(now) {
    var dt = Math.min(50, now - (last || now)); last = now;
    movers.forEach(function (m) {
      if (m.kind === 'cloud') {
        m.x += m.v * dt; if (m.x > 1800) m.x = -260;
        m.g.setAttribute('transform', 'translate(' + m.x.toFixed(1) + ' ' + m.y + ')');
      } else if (m.kind === 'plane') {
        if (m.wait > 0) { m.wait -= dt; m.g.style.opacity = 0; return; }
        m.x += m.v * dt; m.g.style.opacity = 1;
        var y = m.y - (m.x / 1608) * 90;
        m.g.setAttribute('transform', 'translate(' + m.x.toFixed(1) + ' ' + y.toFixed(1) + ')');
        if (m.x > 1900) { m.x = -400; m.y = rnd(140, 260); m.wait = rnd(9000, 16000); }
      } else if (m.kind === 'gull') {
        m.x += m.v * dt; m.ph += dt * 0.0015;
        if (m.x > 1700) m.x = -100; if (m.x < -100) m.x = 1700;
        m.g.setAttribute('transform', 'translate(' + m.x.toFixed(1) + ' ' + (m.y + Math.sin(m.ph) * 26).toFixed(1) + ')');
      } else if (m.kind === 'boat') {
        if (m.spin > 0) m.spin -= dt;
        m.x += m.v * dt * (m.spin > 0 ? 4 : 1); m.ph += dt * 0.002;
        if (m.x > m.x1) { m.x = m.x1; m.v = -Math.abs(m.v); }
        if (m.x < m.x0) { m.x = m.x0; m.v = Math.abs(m.v); }
        var hop = m.spin > 0 ? -Math.abs(Math.sin(m.spin / 90)) * 14 : 0;
        m.g.setAttribute('transform', 'translate(' + m.x.toFixed(1) + ' ' + (m.y + Math.sin(m.ph) * 3 + hop).toFixed(1) + ') rotate(' + (Math.sin(m.ph * 1.3) * 3).toFixed(1) + ')');
        m.g.firstChild.setAttribute('transform', 'scale(' + (m.v > 0 ? 1 : -1) + ' 1)');
      }
    });
    requestAnimationFrame(loop);
  }

  /* ---------- reactions ---------- */
  function tap(x, y) {
    var g = el('g', { class: 'fx-tap', transform: 'translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')' }, back,
      '<ellipse class="fx-rip" rx="30" ry="12"/><ellipse class="fx-rip fx-rip2" rx="30" ry="12"/>');
    setTimeout(function () { g.remove(); }, 1300);
    if (isSea(x, y) && Math.random() < 0.6) {
      var f = el('g', { class: 'fx-jump', transform: 'translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')' }, back,
        '<g class="fx-fish"><path d="M-12 0q12-12 24 0q-12 12-24 0zM-12 0l-9-7v14z" fill="#ff9f5a"/><circle cx="6" cy="-2" r="1.6" fill="#333"/></g>');
      setTimeout(function () { f.remove(); }, 1300);
    }
  }
  function poke(g) {
    movers.forEach(function (m) { if (m.g === g) m.spin = 900; });
  }
  var lastDust = 0;
  function dust(x, y) {
    var now = performance.now();
    if (now - lastDust < 140) return; lastDust = now;
    var d = el('circle', { class: 'fx-dust', cx: (x + rnd(-6, 6)).toFixed(0), cy: (y + 2).toFixed(0), r: 5 }, mid);
    setTimeout(function () { d.remove(); }, 700);
  }

  function init(a) {
    api = a;
    var cam = document.getElementById('xp-cam'), isl = document.getElementById('xp-islands');
    back = el('g', { id: 'fx-back' }); cam.insertBefore(back, isl);
    mid = el('g', { id: 'fx-mid' }); cam.insertBefore(mid, document.getElementById('xp-boba'));
    front = el('g', { id: 'fx-front' }); cam.appendChild(front);
    water(); boats(); sky(); liftIslands();
    front.insertBefore(front.querySelector('.fx-sheen-wrap'), front.firstChild);
    requestAnimationFrame(loop);
  }

  window.XP_FX = { init: init, tap: tap, poke: poke, dust: dust };
})();
