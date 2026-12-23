/* GlobalMBA Explorer — map artwork (flat illustration style, matching the guide's illustrations) */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  function rng(seed) {
    var s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }
  function f(n) { return Math.round(n * 10) / 10; }

  // a smooth, organic closed shape around an ellipse
  function blob(rx, ry, seed, wob, n, ox, oy) {
    var r = rng(seed), pts = [], k;
    n = n || 14; ox = ox || 0; oy = oy || 0;
    for (k = 0; k < n; k++) {
      var a = k / n * Math.PI * 2, j = 1 + (r() * 2 - 1) * wob;
      pts.push([ox + Math.cos(a) * rx * j, oy + Math.sin(a) * ry * j]);
    }
    var d = 'M' + f((pts[0][0] + pts[n - 1][0]) / 2) + ' ' + f((pts[0][1] + pts[n - 1][1]) / 2);
    for (k = 0; k < n; k++) {
      var p = pts[k], q = pts[(k + 1) % n];
      d += 'Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + f((p[0] + q[0]) / 2) + ' ' + f((p[1] + q[1]) / 2);
    }
    return d + 'Z';
  }
  function path(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }

  function tree(x, y, s, r) {
    var v = r ? r() : 0.5, tall = v > 0.72;
    var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * 10) / 10 + ')">' +
      '<ellipse cx="0" cy="1" rx="11" ry="3.5" fill="#2d6b3a" opacity=".25"/>' +
      '<rect x="-2.2" y="-14" width="4.4" height="15" rx="1.5" fill="#8a5a3a"/>';
    if (tall) {
      g += '<path d="M0-52C10-40 15-26 13-16C9-10-9-10-13-16C-15-26-10-40 0-52Z" fill="#2f8a45"/>' +
        '<path d="M0-52C6-42 8-30 6-18C2-15-3-15-6-17C-8-30-5-42 0-52Z" fill="#46a356"/>';
    } else {
      g += '<circle cx="0" cy="-24" r="15" fill="#3a9549"/>' +
        '<circle cx="-7" cy="-20" r="9" fill="#3a9549"/><circle cx="8" cy="-19" r="9" fill="#33893f"/>' +
        '<circle cx="-4" cy="-29" r="9" fill="#54b054"/><circle cx="-7" cy="-31" r="3.6" fill="#7fca63"/>';
    }
    return g + '</g>';
  }
  function bush(x, y, s) {
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="12" ry="6" fill="#3f9447"/><ellipse cx="-4" cy="-3" rx="7" ry="5" fill="#58b052"/><circle cx="4" cy="-3" r="2" fill="#ffd166"/></g>';
  }
  function rock(x, y, s, flip) {
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (flip ? -s : s) + ' ' + s + ')"><path d="M-14 4C-15-4-8-12 0-12C8-12 15-6 15 4Z" fill="#8f9ca8"/><path d="M-14 4C-15-4-8-12 0-12C3-12 5-11 7-9C1-6-3 0-4 4Z" fill="#b5c0c9"/><path d="M-14 4H15" stroke="#fff" stroke-width="2" opacity=".6"/></g>';
  }

  /* ---------- the island base ---------- */
  function island(i) {
    var rx = i.rx, ry = i.ry, seed = i.x * 13 + i.y * 7, r = rng(seed + 3), s = '';
    s += path(blob(rx * 1.12, ry * 1.22, seed, 0.06, 16, 0, 10), '#bdeaf5', ' class="isl-shallow"');
    s += path(blob(rx * 1.08, ry * 1.12, seed + 1, 0.07, 16, 0, 10), '#ffffff', ' class="isl-foam" opacity=".8"');
    s += path(blob(rx, ry, seed + 2, 0.07, 16, 0, 12), '#d8b46f', ' class="isl-cliff"');
    s += path(blob(rx, ry, seed + 2, 0.07, 16, 0, 0), '#f3ddaa', ' class="isl-sand"');
    s += path(blob(rx * 0.86, ry * 0.76, seed + 4, 0.09, 14, 0, -2), '#5ea944', ' class="isl-grass-d"');
    s += path(blob(rx * 0.84, ry * 0.72, seed + 4, 0.09, 14, 0, -7), '#7cc35a', ' class="isl-grass"');
    s += path(blob(rx * 0.32, ry * 0.2, seed + 5, 0.2, 9, -rx * 0.34, -ry * 0.12), '#93d26c', ' class="isl-grass2"');
    s += path(blob(rx * 0.26, ry * 0.16, seed + 6, 0.2, 9, rx * 0.36, ry * 0.1), '#93d26c', ' class="isl-grass2"');
    // sandy path from the beach to the landmark
    s += '<path d="M0 ' + f(ry * 0.78) + 'C' + f(-rx * 0.14) + ' ' + f(ry * 0.4) + ' ' + f(rx * 0.12) + ' ' + f(ry * 0.2) + ' 0 ' + f(-ry * 0.08) + '" fill="none" stroke="#ecd49c" stroke-width="15" stroke-linecap="round" class="isl-path"/>';
    // rocks on the beach
    s += rock(-rx * 0.86, ry * 0.32, 0.9 + r() * 0.4) + rock(rx * 0.9, ry * 0.12, 0.8 + r() * 0.4, true) + rock(rx * 0.55, ry * 0.8, 0.6, false);
    // ring shown on hover / focus
    s += '<ellipse class="isl-ring" cx="0" cy="2" rx="' + f(rx + 14) + '" ry="' + f(ry + 14) + '" stroke="' + i.c + '"/>';
    return s;
  }

  // trees around the edge, keeping the middle free for the landmark and the cat
  function trees(i, back) {
    var rx = i.rx, ry = i.ry, r = rng(i.x * 3 + i.y * 11), out = [], k, tries = 0;
    var want = Math.round(rx / 15);
    while (out.length < want && tries++ < 400) {
      var a = r() * Math.PI * 2, d = 0.55 + r() * 0.3;
      var x = Math.cos(a) * rx * 0.84 * d, y = Math.sin(a) * ry * 0.72 * d - 6;
      if (Math.abs(x) < rx * 0.42 && y < ry * 0.25) continue; // landmark
      if (Math.abs(x) < rx * 0.22 && y > 0) continue; // path + cat
      if (back !== (y < 0)) continue;
      var ok = true;
      for (k = 0; k < out.length; k++) if (Math.hypot(out[k][0] - x, out[k][1] - y) < 28) ok = false;
      if (ok) out.push([x, y, 0.95 + r() * 0.4]);
    }
    out.sort(function (a, b) { return a[1] - b[1]; });
    var s = '';
    out.forEach(function (t) { s += tree(t[0], t[1], t[2], r); });
    if (!back) {
      s += bush(-rx * 0.5, ry * 0.5, 1) + bush(rx * 0.46, ry * 0.52, 0.9) + bush(-rx * 0.66, ry * 0.18, 0.8);
    }
    return s;
  }

  /* ---------- landmarks ---------- */
  var BRICK = '#c4553c', BRICK_D = '#9e3f2b', TRIM = '#f4ece0', GLASS = '#9fd0ee', GLASS_D = '#6fb3de';
  function win(x, y, w, h) { return '<rect class="win" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2"/>'; }
  function brickHall(w, h, opt) {
    opt = opt || {};
    var s = '<rect x="' + (-w / 2) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + BRICK + '"/>' +
      '<rect x="' + (-w / 2) + '" y="' + (-h) + '" width="' + w + '" height="5" fill="' + TRIM + '"/>' +
      '<rect x="' + (-w / 2) + '" y="-4" width="' + w + '" height="4" fill="' + BRICK_D + '"/>' +
      '<path d="M' + (-w / 2 - 4) + ' ' + (-h) + 'h' + (w + 8) + 'l-6-10h' + (-(w - 4)) + 'z" fill="#6b3a30"/>';
    var cols = Math.floor((w - 14) / 16);
    for (var c = 0; c < cols; c++) {
      var x = -w / 2 + 9 + c * ((w - 18) / cols) + 2;
      s += win(x, -h + 12, 9, 12);
      if (h > 44) s += win(x, -h + 32, 9, 12);
    }
    return s;
  }

  var LANDMARK = {
    home: function () {
      var s = '<ellipse cx="0" cy="2" rx="96" ry="14" fill="#2d6b3a" opacity=".18"/>';
      // red-brick hall with a gable, like the campus in the illustrations
      s += '<g transform="translate(-40 0)">' + brickHall(104, 52) +
        '<rect x="-18" y="-78" width="36" height="78" fill="' + BRICK + '"/><path d="M-24-78h48l-24-22z" fill="#6b3a30"/><path d="M-18-78h36" stroke="' + TRIM + '" stroke-width="4"/>' +
        '<circle cx="0" cy="-62" r="7" fill="' + TRIM + '"/><circle cx="0" cy="-62" r="4" class="win"/>' +
        '<path d="M-9 0v-22a9 9 0 0 1 18 0V0z" fill="#5a2a20"/><path d="M-9-22a9 9 0 0 1 18 0" fill="none" stroke="' + TRIM + '" stroke-width="2.4"/></g>';
      // Taipei 101
      s += '<g transform="translate(48 0)">' +
        '<rect x="-15" y="-26" width="30" height="26" fill="#2f7fb4"/>' +
        [0, 1, 2, 3, 4, 5].map(function (k) {
          var y = -26 - k * 19;
          return '<path d="M-14 ' + y + 'L-19 ' + (y - 19) + 'H19L14 ' + y + 'Z" fill="#4a9ad0"/><path d="M0 ' + y + 'V' + (y - 19) + 'H19L14 ' + y + 'Z" fill="#3b88c0"/><rect class="win" x="-12" y="' + (y - 10) + '" width="24" height="2.6"/>';
        }).join('') +
        '<rect x="-10" y="-158" width="20" height="14" fill="#3b88c0"/><rect x="-6" y="-170" width="12" height="12" fill="#4a9ad0"/><rect x="-1.6" y="-206" width="3.2" height="36" fill="#9cc8e6"/></g>';
      s += '<g transform="translate(92 -4)"><rect x="-1.4" y="-72" width="2.8" height="72" fill="#8a7b6c"/><path class="flag" d="M1.4-72h28l-5 8 5 8h-28z" fill="#c8102e"/></g>';
      return s;
    },
    before: function () {
      return '<ellipse cx="4" cy="2" rx="70" ry="12" fill="#2d6b3a" opacity=".18"/>' +
        '<g transform="translate(-16 0)">' +
        '<path d="M-14-86v-14a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v14" fill="none" stroke="#8a4a1c" stroke-width="6"/>' +
        '<rect x="-42" y="-88" width="84" height="84" rx="13" fill="#f0883a"/>' +
        '<rect x="10" y="-88" width="32" height="84" rx="13" fill="#dd7128"/>' +
        '<path d="M-42-62h84M-42-30h84" stroke="#c45f1c" stroke-width="3"/>' +
        '<rect x="-30" y="-80" width="22" height="14" rx="4" fill="#7fd3f0"/><circle cx="20" cy="-44" r="9" fill="#ffd166"/><rect x="-28" y="-22" width="30" height="11" rx="3" fill="#fff" opacity=".9"/>' +
        '<path d="M30-88q8 8 6 18" fill="none" stroke="#fff" stroke-width="2"/><rect x="30" y="-72" width="12" height="8" rx="2" fill="#fff"/>' +
        '<circle cx="-28" cy="0" r="5.5" fill="#3a3a3a"/><circle cx="28" cy="0" r="5.5" fill="#3a3a3a"/></g>' +
        '<g transform="translate(46 -2) rotate(10)"><rect x="-19" y="-54" width="38" height="54" rx="4" fill="#1f3b73"/><rect x="-19" y="-54" width="6" height="54" rx="2" fill="#18305f"/>' +
        '<circle cx="2" cy="-31" r="10" fill="none" stroke="#e6c15a" stroke-width="2.4"/><path d="M-8-31h20M2-41v20M-5-38q7 7 14 0M-5-24q7-7 14 0" fill="none" stroke="#e6c15a" stroke-width="1.5"/><rect x="-8" y="-12" width="20" height="3" fill="#e6c15a"/></g>';
    },
    arrival: function () {
      return '<ellipse cx="0" cy="2" rx="80" ry="12" fill="#2d6b3a" opacity=".18"/>' +
        // terminal with a curved glass roof
        '<g transform="translate(34 0)"><rect x="-46" y="-30" width="92" height="30" fill="#f2f6fa"/><path d="M-50-30Q0-58 50-30Z" fill="#3f8fd0"/><path d="M-50-30Q0-50 50-30" fill="none" stroke="#fff" stroke-width="2.4"/>' +
        '<rect class="win" x="-40" y="-24" width="80" height="13" rx="2"/><path d="M-20-24v13M0-24v13M20-24v13" stroke="#fff" stroke-width="2"/><rect x="-8" y="-10" width="16" height="10" fill="' + GLASS_D + '"/></g>' +
        // control tower
        '<g transform="translate(-40 0)"><path d="M-8 0l2-86h12l2 86z" fill="#f2f6fa"/><path d="M0 0l0-86h6l2 86z" fill="#dfe7ef"/>' +
        '<path d="M-22-86h44l-6-22h-32z" fill="#3f8fd0"/><rect class="win" x="-16" y="-104" width="32" height="12" rx="2"/><rect x="-24" y="-110" width="48" height="6" rx="3" fill="#2a6aa6"/>' +
        '<rect x="-1.5" y="-126" width="3" height="16" fill="#8090a0"/><circle cx="0" cy="-128" r="4" class="beacon" fill="#ff4d4d"/></g>' +
        // plane
        '<g class="plane"><g transform="translate(10 -158) rotate(-8)"><path d="M-40 0c0-6 5-9 12-9h50c9 0 16 4 16 9s-7 9-16 9h-50c-7 0-12-3-12-9z" fill="#fff"/>' +
        '<path d="M-6-6l-14-24h9l24 24zM-6 6l-14 24h9l24-24z" fill="#3f8fd0"/><path d="M-38-4l-9-16h7l11 16z" fill="#c8102e"/><path d="M30-4c4 0 7 2 8 4h-10z" fill="#6fb3de"/>' +
        '<g fill="#7fb7e6"><circle cx="-14" cy="-1" r="2"/><circle cx="-6" cy="-1" r="2"/><circle cx="2" cy="-1" r="2"/><circle cx="10" cy="-1" r="2"/></g></g></g>';
    },
    daily: function () {
      return '<ellipse cx="6" cy="2" rx="86" ry="12" fill="#2d6b3a" opacity=".18"/>' +
        '<g class="train" transform="translate(-14 0)"><path d="M-62-8v-44a12 12 0 0 1 12-12h88a16 16 0 0 1 16 16v40z" fill="#fbfdff"/>' +
        '<path d="M-62-28h116v8h-116z" fill="#18a36b"/><path d="M-62-20h116v6h-116z" fill="#9be2c2"/>' +
        win(-54, -56, 14, 16) + win(-34, -56, 14, 16) + win(-14, -56, 14, 16) + win(6, -56, 14, 16) + '<path class="win" d="M26-56h12a12 12 0 0 1 12 12v4h-24z"/>' +
        '<rect x="-62" y="-66" width="100" height="5" rx="2.5" fill="#e3e9ef"/>' +
        '<circle cx="-40" cy="-6" r="7" fill="#3a3a3a"/><circle cx="-40" cy="-6" r="3" fill="#bbb"/><circle cx="32" cy="-6" r="7" fill="#3a3a3a"/><circle cx="32" cy="-6" r="3" fill="#bbb"/></g>' +
        '<g transform="translate(66 -2)"><circle cx="-14" cy="-12" r="12" fill="none" stroke="#3a3a3a" stroke-width="3.4"/><circle cx="16" cy="-12" r="12" fill="none" stroke="#3a3a3a" stroke-width="3.4"/>' +
        '<path d="M-14-12l10-20h16l4 20M-4-32l-3-7M12-32l5-8M-10-39h8" fill="none" stroke="#f2b705" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-1" y="-30" width="10" height="7" rx="2" fill="#f2b705"/></g>';
    },
    campus: function () {
      return '<ellipse cx="0" cy="2" rx="92" ry="13" fill="#2d6b3a" opacity=".18"/>' +
        brickHall(168, 56) +
        '<g fill="' + TRIM + '"><rect x="-22" y="-50" width="7" height="50"/><rect x="-6" y="-50" width="7" height="50"/><rect x="10" y="-50" width="7" height="50"/></g>' +
        '<rect x="-26" y="-118" width="52" height="64" fill="' + BRICK + '"/><rect x="-26" y="-118" width="52" height="5" fill="' + TRIM + '"/>' +
        '<path d="M-32-118h64l-32-30z" fill="#4c5f78"/><circle cx="0" cy="-94" r="13" fill="#fff" stroke="#5a2a20" stroke-width="2.6"/><path d="M0-94v-8M0-94l6 3" stroke="#333" stroke-width="2" stroke-linecap="round"/>' +
        win(-15, -76, 9, 14) + win(6, -76, 9, 14) +
        '<path d="M-10 0v-18a10 10 0 0 1 20 0V0z" fill="#5a2a20"/>' +
        '<g transform="translate(0 -148)"><rect x="-1.3" y="-26" width="2.6" height="26" fill="#6b5a4a"/><path class="flag" d="M1.3-26h22l-4 7 4 7h-22z" fill="#7b4bb3"/></g>';
    },
    help: function () {
      return '<ellipse cx="6" cy="2" rx="80" ry="12" fill="#2d6b3a" opacity=".18"/>' +
        '<rect x="-56" y="-62" width="96" height="62" rx="4" fill="#fbfdff"/><rect x="10" y="-62" width="30" height="62" fill="#eef3f8"/><rect x="-60" y="-68" width="104" height="8" rx="3" fill="#3f8fd0"/>' +
        win(-46, -52, 14, 12) + win(-26, -52, 14, 12) + win(14, -52, 14, 12) + win(-46, -32, 14, 12) + win(14, -32, 14, 12) +
        '<rect x="-14" y="-26" width="24" height="26" rx="2" fill="' + GLASS_D + '"/><path d="M-2-26v26" stroke="#fff" stroke-width="2"/>' +
        '<g transform="translate(-8 -94)"><rect x="-18" y="-18" width="36" height="36" rx="8" fill="#fff" stroke="#d6336c" stroke-width="3"/><path d="M0-11v22M-11 0h22" stroke="#d6336c" stroke-width="8" stroke-linecap="round"/></g>' +
        '<g transform="translate(62 -22)"><circle r="20" fill="none" stroke="#ef5b4a" stroke-width="10"/><circle r="20" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="15.7 15.7"/><circle r="25" fill="none" stroke="#c8402f" stroke-width="1.4" opacity=".4"/></g>';
    },
    quiz: function () {
      return '<ellipse cx="10" cy="2" rx="60" ry="11" fill="#2d6b3a" opacity=".18"/>' +
        '<g class="beam"><path d="M0-138L260-180v84z" fill="url(#g-beam)"/></g>' +
        '<path d="M-26 0l9-118h34l9 118z" fill="#fbfdff"/><path d="M0 0v-118h17l9 118z" fill="#e6edf3"/>' +
        '<path d="M-23-36h46l-2-24h-42zM-19-84h38l-1.6-20h-34.8z" fill="#d93a3a"/>' +
        '<rect x="-24" y="-122" width="48" height="6" rx="3" fill="#3a4654"/><rect x="-16" y="-140" width="32" height="18" rx="3" class="lamp" fill="#fff6c8" stroke="#3a4654" stroke-width="2.4"/><path d="M-20-140h40l-20-18z" fill="#c8102e"/>' +
        '<rect x="-7" y="-18" width="14" height="18" rx="6" fill="#7a5a4a"/>' +
        '<g transform="translate(52 -30)"><circle r="21" fill="#ffd166"/><circle r="21" fill="none" stroke="#e0a400" stroke-width="3"/><text x="0" y="9" text-anchor="middle" font-size="27" font-weight="800" fill="#7a4d00" font-family="Poppins,Arial">?</text></g>';
    }
  };

  /* ---------- backdrop: sky, mountains and the Taipei skyline ---------- */
  function backdrop() {
    var s = '', r = rng(42), x;
    s += '<rect class="sky" x="-1600" y="-1800" width="4800" height="1840" fill="url(#g-sky)"/>';
    // far + near mountains
    s += '<path class="mt1" d="M-1600 40L-1600-40Q-1200-140-900-60Q-700-180-420-70Q-200-150 40-80Q240-200 470-90Q700-190 980-70Q1200-170 1420-80Q1650-160 1900-60Q2200-140 3200-40L3200 40Z"/>';
    s += '<path class="mt2" d="M-1600 40L-1600 0Q-1300-70-1000-20Q-760-90-520-10Q-300-80-60-20Q160-110 380-30Q560-80 760-10Q980-90 1240-20Q1460-100 1700-20Q2000-90 3200 0L3200 40Z"/>';
    // city
    var city = '';
    for (x = -260; x < 1900; x += 22 + r() * 18) {
      if (x > 1080 && x < 1210) continue;
      var h = 26 + r() * 70 * (x > 300 && x < 1500 ? 1 : 0.55), w = 18 + r() * 18;
      var shade = r() > 0.5 ? 'bd1' : 'bd2';
      city += '<rect class="' + shade + '" x="' + f(x) + '" y="' + f(40 - h) + '" width="' + f(w) + '" height="' + f(h) + '"/>';
      for (var yy = 40 - h + 6; yy < 32; yy += 9) city += '<rect class="win bdw" x="' + f(x + 4) + '" y="' + f(yy) + '" width="' + f(w - 8) + '" height="3"/>';
    }
    s += '<g class="city">' + city + '</g>';
    // Taipei 101 on the skyline
    var t = '<g class="t101" transform="translate(1150 40) scale(.72)"><rect x="-16" y="-34" width="32" height="34" fill="#3b82c4"/>';
    for (var k = 0; k < 8; k++) {
      var y = -34 - k * 26;
      t += '<path d="M-15 ' + y + 'L-21 ' + (y - 26) + 'H21L15 ' + y + 'Z" fill="#4f98d4"/><path d="M0 ' + y + 'V' + (y - 26) + 'H21L15 ' + y + 'Z" fill="#3f8bc9"/><rect class="win" x="-13" y="' + (y - 13) + '" width="26" height="3"/>';
    }
    t += '<rect x="-11" y="-262" width="22" height="18" fill="#3f8bc9"/><rect x="-6" y="-278" width="12" height="16" fill="#4f98d4"/><rect x="-1.8" y="-330" width="3.6" height="52" fill="#a8d2ef"/></g>';
    s += t;
    // shore line
    s += '<rect x="-1600" y="36" width="4800" height="8" fill="#e9f7fc"/>';
    // green hills on both sides of the bay
    s += '<path class="hill" d="M-1600 60Q-1300-20-900 30Q-700-30-420 50Q-300 70-1600 80Z"/>';
    s += '<path class="hill" d="M3200 60Q2900-10 2500 30Q2300-20 1980 50Q1880 72 3200 82Z"/>';
    return s;
  }

  /* ---------- sea decorations: islets, boats, foreground trees ---------- */
  function islet(x, y, s, seed) {
    var r = rng(seed), g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    g += path(blob(96, 34, seed, 0.1, 12, 0, 10), '#bdeaf5', ' class="isl-shallow"');
    g += path(blob(80, 30, seed + 1, 0.16, 12, 0, 4), '#8794a1', ' class="rk"');
    g += path(blob(76, 24, seed + 1, 0.16, 12, -4, -4), '#aab5bf', ' class="rk2"');
    g += path(blob(56, 16, seed + 2, 0.2, 10, -6, -14), '#5ea944', ' class="isl-grass-d"');
    for (var k = 0; k < 6; k++) g += tree(-46 + k * 17 + r() * 8, -14 - r() * 10, 0.8 + r() * 0.5, r);
    return g + '</g>';
  }
  function sail(x, y, s, c, k) {
    return '<g class="boat" style="animation-delay:-' + k * 3 + 's"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-34 12q34 8 68 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M-24 0h48l-9 11h-30z" fill="#9b5a35"/><path d="M0-2v-46l22 42z" fill="#fff"/><path d="M-2-2v-36l-18 34z" fill="' + c + '"/><rect x="-1" y="-50" width="2" height="48" fill="#6b4a33"/></g></g>';
  }
  function ferry(x, y, s) {
    return '<g class="boat" style="animation-delay:-5s"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-70 16q70 10 140 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>' +
      '<path d="M-64 0h128l-14 14h-100z" fill="#fff"/><path d="M-64 0h128v4h-128z" fill="#3f8fd0"/><rect x="-44" y="-16" width="80" height="16" rx="4" fill="#fff"/>' +
      '<g class="win">' + [0, 1, 2, 3, 4, 5].map(function (k) { return '<rect x="' + (-38 + k * 12) + '" y="-12" width="8" height="7" rx="2"/>'; }).join('') + '</g><rect x="-20" y="-28" width="34" height="12" rx="4" fill="#eef3f8"/></g></g>';
  }
  function deco() {
    var s = '';
    s += islet(-120, 330, 1.1, 11) + islet(1730, 420, 1, 23) + islet(-60, 1030, 1.4, 31) + islet(1660, 1010, 1.3, 47) + islet(1520, 120, 0.7, 53) + islet(70, 120, 0.75, 61);
    s += sail(150, 560, 1, '#f59aa6', 0) + sail(560, 470, 0.85, '#7fd3f0', 1) + sail(1040, 470, 0.85, '#ffd166', 2) + sail(1470, 640, 1, '#ffd166', 3) + sail(600, 990, 1, '#ffffff', 4);
    s += ferry(1520, 300, 0.9);
    [[640, 640], [980, 380], [250, 440], [1380, 560], [1180, 960]].forEach(function (p, k) {
      s += '<g class="fish" style="animation-delay:-' + k * 1.7 + 's"><g transform="translate(' + p[0] + ' ' + p[1] + ')"><path d="M-10 0q10-10 20 0q-10 10-20 0zM-10 0l-8-6v12z" fill="#ff9f5a"/></g></g>';
    });
    return s;
  }
  // big leafy trees in the front corners
  function foreground() {
    var r = rng(77), s = '';
    [[-160, 1150, 1], [140, 1190, 1], [1460, 1180, 1], [1760, 1140, 1]].forEach(function (c) {
      for (var k = 0; k < 9; k++) s += tree(c[0] + (r() - 0.5) * 260, c[1] + (r() - 0.5) * 60, 2 + r() * 1.2, r);
    });
    return s;
  }

  window.XP_ART = { island: island, trees: trees, landmark: function (id) { return LANDMARK[id](); }, backdrop: backdrop, deco: deco, foreground: foreground };
})();
