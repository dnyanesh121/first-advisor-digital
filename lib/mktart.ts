/* Generated from the original site's illustration helpers, converted to TS. */

/* ==========================================================================
   Marketing illustrations as code (brand primary / accent palette).
   FA.mktArt(kind, seed) → 400×225 SVG for cards and banners.
   FA.heroArt() → home hero dashboard composition.
   kinds: seo · social · ads · content · web · email · orm · brand · audit ·
          partner · team · growth
   ========================================================================== */

  var n = 0;
  function uid(p) { n += 1; return (p || "m") + n; }
  function rr(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* drawings are authored in a neutral palette; recolour() maps them onto this site's brand colours */
  var MAP = {
    "#EAF1FA": "#F7F7F7", "#D3E2F3": "#EDEDED", "#0247A5": "#E32131", "#002B66": "#A9101C", "#003986": "#2B2D33", "#1559C1": "#F45878",
    "#7FA6D6": "#FFB3C6", "#F05E3B": "#FF7FAA", "#D6350F": "#E32131", "#E34A25": "#F45878", "#E6EEF9": "#FDECEE", "#F1F5FC": "#F7F7F7",
    "#D5DDE8": "#E2E2E6", "#8A93A3": "#A3A5AD", "#5E6778": "#6B6D75", "#E2E8F0": "#E6E6EA", "#1B2333": "#1A1B1F", "#B92C0B": "#A9101C",
    "#FCE9E4": "#FDECEE", "#FEF4F1": "#FFF5F6", "#0B86C9": "#F45878", "#138A52": "#1E9E5A", "#E5F6EC": "#E4F6EC", "#25A35A": "#25B35E"
  };
  function recolour(svg) { return svg.replace(/#[0-9A-F]{6}/g, function (c) { return MAP[c] || c; }); }
  function sv(inner, vb?) { return recolour('<svg viewBox="' + (vb || "0 0 400 225") + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + "</svg>"); }
  function star(cx, cy, r, fill?) {
    var p = [], i, a, rad;
    for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; rad = i % 2 ? r * .45 : r; p.push((cx + rad * Math.cos(a)).toFixed(1) + "," + (cy + rad * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + p.join(" ") + '" fill="' + (fill || "#FFC800") + '"/>';
  }
  function heart(x, y, s, fill?) { return '<path transform="translate(' + x + " " + y + ") scale(" + s + ')" d="M0 6C-3-1-12 0-12 7c0 6 8 11 12 14 4-3 12-8 12-14 0-7-9-8-12-1z" fill="' + (fill || "#E34A25") + '"/>'; }
  function lines(x, y, w, k, gap, col?) { var o = "", i; for (i = 0; i < k; i++) o += '<rect x="' + x + '" y="' + (y + i * gap) + '" width="' + (i === k - 1 ? w * .6 : w) + '" height="6" rx="3" fill="' + (col || "#D5DDE8") + '"/>'; return o; }
  function cursor(x, y) { return '<path transform="translate(' + x + " " + y + ')" d="M0 0l26 12-11 3-4 11z" fill="#1B2333" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>'; }

  /* opts.bare → no background panel (for cut-out style placement on coloured bands) */
  export const mktArt = (kind: string, seed?: number, opts?: { bare?: boolean }): string => {
    var R = rr((seed || 1) * 97 + kind.length * 13), id = uid("k"), s = "";
    s += '<defs><linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF1FA"/><stop offset="1" stop-color="#D3E2F3"/></linearGradient>' +
      '<linearGradient id="' + id + 'n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0247A5"/><stop offset="1" stop-color="#002B66"/></linearGradient>' +
      '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F05E3B"/><stop offset="1" stop-color="#D6350F"/></linearGradient>' +
      '<linearGradient id="' + id + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E34A25" stop-opacity=".3"/><stop offset="1" stop-color="#E34A25" stop-opacity="0"/></linearGradient></defs>' +
      (opts && opts.bare ? "" : '<rect width="400" height="225" fill="url(#' + id + 'b)"/>');
    if (!(opts && opts.bare)) for (var g = 1; g < 5; g++) s += '<line x1="0" x2="400" y1="' + g * 45 + '" y2="' + g * 45 + '" stroke="#fff" stroke-width="1.2" opacity=".6"/>';
    var N = "url(#" + id + "n)", A = "url(#" + id + "a)", F = "url(#" + id + "f)";

    if (kind === "seo") {
      s += '<g transform="translate(46 28)"><rect width="250" height="170" rx="12" fill="#fff" stroke="#003986" stroke-width="3"/><rect width="250" height="26" rx="12" fill="#003986"/><rect y="14" width="250" height="12" fill="#003986"/>' +
        '<circle cx="14" cy="13" r="4" fill="#F05E3B"/><circle cx="27" cy="13" r="4" fill="#FFC800"/><circle cx="40" cy="13" r="4" fill="#7FA6D6"/>' +
        '<rect x="16" y="38" width="218" height="22" rx="11" fill="#F1F5FC" stroke="#D5DDE8"/><circle cx="31" cy="49" r="5" fill="none" stroke="#5E6778" stroke-width="2"/><rect x="44" y="46" width="90" height="6" rx="3" fill="#8A93A3"/>' +
        '<rect x="16" y="72" width="218" height="34" rx="6" fill="#FEF4F1" stroke="#F05E3B" stroke-width="1.5"/><rect x="26" y="80" width="18" height="18" rx="4" fill="' + A + '"/><text x="35" y="93" text-anchor="middle" font-family="Poppins,Arial" font-weight="700" font-size="11" fill="#fff">1</text><rect x="52" y="80" width="120" height="7" rx="3.5" fill="#003986"/><rect x="52" y="92" width="160" height="5" rx="2.5" fill="#8A93A3"/>';
      for (var r = 0; r < 3; r++) s += '<rect x="26" y="' + (116 + r * 17) + '" width="100" height="6" rx="3" fill="#7FA6D6"/><rect x="132" y="' + (116 + r * 17) + '" width="' + (60 + R() * 40 | 0) + '" height="6" rx="3" fill="#D5DDE8"/>';
      s += '</g><g transform="translate(300 96)"><circle r="44" fill="#fff" stroke="#003986" stroke-width="10"/><circle r="30" fill="#E6EEF9"/><path d="M-14 6 -2 -8 6 0 18 -14" fill="none" stroke="#D6350F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M31 31 58 58" stroke="#003986" stroke-width="14" stroke-linecap="round"/></g>';
    } else if (kind === "social") {
      s += '<g transform="translate(140 14)"><rect width="122" height="200" rx="18" fill="#1B2333"/><rect x="6" y="6" width="110" height="188" rx="14" fill="#fff"/>' +
        '<circle cx="22" cy="24" r="8" fill="' + A + '"/><rect x="36" y="20" width="44" height="6" rx="3" fill="#003986"/>' +
        '<rect x="12" y="40" width="98" height="98" rx="6" fill="' + N + '"/><circle cx="40" cy="70" r="12" fill="#FFC800"/><path d="M12 128 46 96l20 18 18-14 26 24v8H12z" fill="#7FA6D6"/>' +
        heart(26, 148, .7) + '<circle cx="50" cy="154" r="6" fill="none" stroke="#003986" stroke-width="2.5"/><path d="M64 150l12 4-12 4z" fill="none" stroke="#003986" stroke-width="2.5" stroke-linejoin="round"/>' + lines(14, 168, 90, 2, 11) + "</g>";
      s += '<g transform="translate(46 54)"><rect width="78" height="40" rx="20" fill="#fff" stroke="#E2E8F0"/>' + heart(24, 12, .8) + '<rect x="40" y="16" width="26" height="7" rx="3.5" fill="#003986"/></g>';
      s += '<g transform="translate(278 120)"><rect width="88" height="40" rx="20" fill="' + A + '"/><path d="M18 26c3-9 13-9 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="13" r="5" fill="#fff"/><rect x="42" y="16" width="32" height="7" rx="3.5" fill="#fff"/></g>';
      s += heart(318, 60, 1.1, "#F05E3B") + heart(72, 150, .8, "#7FA6D6") + heart(360, 190, .6);
    } else if (kind === "ads") {
      s += '<g transform="translate(40 30)"><rect width="190" height="160" rx="12" fill="#fff" stroke="#003986" stroke-width="3"/><rect x="12" y="12" width="166" height="80" rx="8" fill="' + N + '"/><path d="M12 92 60 52l30 24 26-18 62 34z" fill="#1559C1"/><circle cx="148" cy="38" r="14" fill="#FFC800"/>' +
        '<rect x="12" y="102" width="54" height="14" rx="4" fill="#E6EEF9"/><text x="39" y="112.5" text-anchor="middle" font-family="Poppins,Arial" font-size="8" font-weight="600" fill="#003986">Sponsored</text>' + lines(12, 124, 120, 2, 11, "#8A93A3") + '<rect x="118" y="132" width="60" height="18" rx="9" fill="' + A + '"/></g>' + cursor(196, 150);
      s += '<g transform="translate(262 40)"><rect width="110" height="150" rx="12" fill="#fff" stroke="#E2E8F0"/>';
      for (var b = 0; b < 4; b++) s += '<rect x="' + (14 + b * 23) + '" y="' + (120 - b * 22) + '" width="16" height="' + (b * 22 + 16) + '" rx="3" fill="' + (b === 3 ? "#E34A25" : "#7FA6D6") + '"/>';
      s += '<path d="M18 92 42 78 64 64 90 30" fill="none" stroke="#138A52" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 28 92 28 90 40" fill="none" stroke="#138A52" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="14" width="50" height="7" rx="3.5" fill="#003986"/></g>';
    } else if (kind === "content") {
      s += '<g transform="translate(60 22)"><rect width="150" height="184" rx="10" fill="#fff" stroke="#003986" stroke-width="3"/><rect x="16" y="18" width="100" height="10" rx="5" fill="#003986"/><rect x="16" y="38" width="118" height="54" rx="6" fill="#E6EEF9"/><path d="M16 92 54 60l24 20 18-12 38 24z" fill="#7FA6D6"/>' + lines(16, 104, 118, 5, 13) + "</g>";
      s += '<g transform="translate(230 50)"><rect width="128" height="80" rx="10" fill="' + N + '"/><circle cx="64" cy="40" r="20" fill="#fff" opacity=".95"/><path d="M58 30v20l16-10z" fill="#D6350F"/><rect x="12" y="66" width="104" height="4" rx="2" fill="#7FA6D6"/><rect x="12" y="66" width="44" height="4" rx="2" fill="#F05E3B"/></g>';
      s += '<g transform="translate(246 146) rotate(-35)"><rect width="110" height="18" rx="4" fill="' + A + '"/><path d="M110 0l22 9-22 9z" fill="#FCE9E4"/><path d="M124 6l8 3-8 3z" fill="#1B2333"/><rect width="18" height="18" rx="4" fill="#B92C0B"/></g>';
    } else if (kind === "web") {
      s += '<g transform="translate(36 24)"><rect width="260" height="172" rx="12" fill="#fff" stroke="#003986" stroke-width="3"/><rect width="260" height="24" rx="12" fill="#003986"/><rect y="12" width="260" height="12" fill="#003986"/><circle cx="14" cy="12" r="4" fill="#F05E3B"/><circle cx="27" cy="12" r="4" fill="#FFC800"/><circle cx="40" cy="12" r="4" fill="#7FA6D6"/>' +
        '<rect x="16" y="36" width="36" height="8" rx="4" fill="#003986"/><rect x="150" y="37" width="24" height="6" rx="3" fill="#8A93A3"/><rect x="180" y="37" width="24" height="6" rx="3" fill="#8A93A3"/><rect x="212" y="34" width="34" height="12" rx="6" fill="' + A + '"/>' +
        '<rect x="16" y="56" width="110" height="12" rx="6" fill="#003986"/><rect x="16" y="74" width="90" height="12" rx="6" fill="#D6350F"/>' + lines(16, 94, 100, 2, 10) + '<rect x="16" y="118" width="54" height="16" rx="8" fill="' + A + '"/>' +
        '<rect x="140" y="56" width="104" height="80" rx="8" fill="' + N + '"/><circle cx="168" cy="80" r="10" fill="#FFC800"/><path d="M140 136 178 102l22 18 16-10 28 26z" fill="#1559C1"/>';
      for (var c = 0; c < 3; c++) s += '<rect x="' + (16 + c * 78) + '" y="146" width="70" height="16" rx="5" fill="#F1F5FC" stroke="#E2E8F0"/>';
      s += '</g><g transform="translate(296 70)"><rect width="74" height="136" rx="12" fill="#1B2333"/><rect x="5" y="5" width="64" height="126" rx="9" fill="#fff"/><rect x="12" y="16" width="30" height="6" rx="3" fill="#003986"/><rect x="12" y="30" width="50" height="40" rx="5" fill="' + N + '"/>' + lines(12, 78, 50, 3, 10) + '<rect x="12" y="110" width="50" height="12" rx="6" fill="' + A + '"/></g>';
    } else if (kind === "email") {
      s += '<g transform="translate(56 50)"><rect x="0" y="40" width="190" height="120" rx="10" fill="' + N + '"/><path d="M0 50 95 120l95-70" fill="none" stroke="#1559C1" stroke-width="4"/>' +
        '<rect x="22" y="0" width="146" height="110" rx="8" fill="#fff" stroke="#E2E8F0"/><rect x="38" y="16" width="60" height="8" rx="4" fill="#D6350F"/>' + lines(38, 32, 114, 4, 12) + '<rect x="38" y="84" width="50" height="14" rx="7" fill="' + A + '"/>' +
        '<path d="M0 160 76 104h38l76 56z" fill="#003986"/></g>';
      s += '<g transform="translate(256 46)"><path d="M0 14a14 14 0 0 1 14-14h92a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14H24l-18 14 4-16A14 14 0 0 1 0 54z" fill="#25A35A"/>' + lines(14, 16, 84, 3, 13, "#E5F6EC") + '<path d="M84 58l5 5 9-10M92 58l5 5 9-10" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>';
      s += '<g transform="translate(272 140)"><rect width="104" height="52" rx="12" fill="#fff" stroke="#E2E8F0"/><circle cx="24" cy="26" r="12" fill="#FCE9E4"/><path d="M18 26l4 4 8-8" fill="none" stroke="#D6350F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="44" y="18" width="46" height="6" rx="3" fill="#003986"/><rect x="44" y="30" width="34" height="5" rx="2.5" fill="#8A93A3"/></g>';
    } else if (kind === "orm") {
      for (var k = 0; k < 3; k++) {
        var y = 26 + k * 62, x = 40 + (k === 1 ? 30 : 0);
        s += '<g transform="translate(' + x + " " + y + ')"><rect width="210" height="50" rx="10" fill="#fff" stroke="#E2E8F0"/><circle cx="25" cy="25" r="14" fill="' + (k === 1 ? A : N) + '"/>';
        for (var st = 0; st < 5; st++) s += star(56 + st * 15, 18, 6.5, st < (k === 2 ? 4 : 5) ? "#FFC800" : "#D5DDE8");
        s += '<rect x="49" y="31" width="' + (110 + R() * 40 | 0) + '" height="6" rx="3" fill="#D5DDE8"/></g>';
      }
      s += '<g transform="translate(316 112)"><circle r="56" fill="' + N + '"/><circle r="44" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>' + star(0, -6, 28) + '<rect x="-24" y="26" width="48" height="8" rx="4" fill="#fff" opacity=".85"/></g>';
    } else if (kind === "brand") {
      s += '<g transform="translate(40 30)"><rect width="170" height="164" rx="12" fill="#fff" stroke="#003986" stroke-width="3"/><circle cx="85" cy="62" r="34" fill="' + N + '"/><path d="M68 74 85 40l17 34z" fill="#F05E3B"/><circle cx="85" cy="62" r="34" fill="none" stroke="#fff" stroke-width="4"/>' +
        '<rect x="40" y="110" width="90" height="10" rx="5" fill="#003986"/><rect x="56" y="128" width="58" height="6" rx="3" fill="#8A93A3"/></g>';
      var sw = ["#003986", "#0247A5", "#D6350F", "#F05E3B", "#FFC800"];
      sw.forEach(function (col, i) { s += '<rect x="' + (232 + i * 28) + '" y="40" width="22" height="58" rx="6" fill="' + col + '"/>'; });
      s += '<g transform="translate(232 116)"><rect width="134" height="76" rx="10" fill="#fff" stroke="#E2E8F0"/><text x="14" y="44" font-family="Poppins,Arial" font-weight="700" font-size="30" fill="#003986">Aa</text><rect x="72" y="22" width="48" height="6" rx="3" fill="#003986"/><rect x="72" y="34" width="40" height="5" rx="2.5" fill="#8A93A3"/><rect x="72" y="45" width="44" height="5" rx="2.5" fill="#8A93A3"/><rect x="14" y="56" width="106" height="6" rx="3" fill="#FCE9E4"/></g>' +
        '<path d="M210 196c30-40 60-10 90-40" fill="none" stroke="#D6350F" stroke-width="3" stroke-dasharray="6 6"/><rect x="206" y="192" width="8" height="8" fill="#fff" stroke="#003986" stroke-width="2"/>';
    } else if (kind === "audit") {
      s += '<g transform="translate(60 18)"><rect width="150" height="190" rx="12" fill="#fff" stroke="#003986" stroke-width="3"/><rect x="45" y="-8" width="60" height="22" rx="8" fill="' + N + '"/>';
      for (var q = 0; q < 5; q++) s += '<rect x="18" y="' + (32 + q * 30) + '" width="18" height="18" rx="4" fill="' + (q < 3 ? "#E5F6EC" : "#F1F5FC") + '" stroke="' + (q < 3 ? "#138A52" : "#D5DDE8") + '" stroke-width="1.5"/>' + (q < 3 ? '<path d="M22 ' + (41 + q * 30) + 'l4 4 7-8" fill="none" stroke="#138A52" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' : "") + '<rect x="46" y="' + (38 + q * 30) + '" width="' + (70 + R() * 20 | 0) + '" height="6" rx="3" fill="#D5DDE8"/>';
      s += "</g>";
      var cols = ["#C62828", "#E8612C", "#F2C12E", "#2E9E5B"];
      for (var gi = 0; gi < 4; gi++) {
        var a0 = Math.PI * (1 - gi / 4), a1 = Math.PI * (1 - (gi + 1) / 4), P = function (a, rad) { return (300 + rad * Math.cos(a)).toFixed(1) + "," + (150 - rad * Math.sin(a)).toFixed(1); };
        s += '<path d="M' + P(a0, 72) + " A72 72 0 0 1 " + P(a1, 72) + '" fill="none" stroke="' + cols[gi] + '" stroke-width="18"/>';
      }
      s += '<path d="M300 150 344 104" stroke="#1B2333" stroke-width="7" stroke-linecap="round"/><circle cx="300" cy="150" r="11" fill="#1B2333"/><rect x="254" y="170" width="92" height="22" rx="11" fill="#fff" stroke="#E2E8F0"/><rect x="270" y="178" width="60" height="6" rx="3" fill="#003986"/>';
    } else if (kind === "partner") {
      s += '<circle cx="160" cy="112" r="70" fill="' + N + '" opacity=".95"/><circle cx="240" cy="112" r="70" fill="' + A + '" opacity=".9"/>' +
        '<path d="M150 120l20 18a8 8 0 0 0 12-10l-8-8M170 132l8 8a8 8 0 0 0 12-10l-18-18-16 4-14-10-20 18 12 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M216 102l-22-14-18 8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
      for (var cc = 0; cc < 3; cc++) s += '<ellipse cx="' + (330 + cc * 6) + '" cy="' + (196 - cc * 9) + '" rx="22" ry="7" fill="' + (cc % 2 ? "#F0B429" : "#FFC800") + '" stroke="#C98A00"/>';
      s += '<path d="M40 190 C80 170 100 180 130 150" fill="none" stroke="#003986" stroke-width="3" stroke-dasharray="6 7"/>';
    } else if (kind === "team") {
      s += '<ellipse cx="200" cy="170" rx="150" ry="34" fill="#fff" stroke="#D5DDE8" stroke-width="2"/>';
      [[90, 120, N], [150, 96, A], [250, 96, N], [310, 120, A], [200, 88, "#0B86C9"]].forEach(function (p: any[]) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="20" fill="' + p[2] + '"/><path d="M' + (p[0] - 30) + " " + (p[1] + 52) + "c4-18 16-28 30-28s26 10 30 28z" + '" fill="' + p[2] + '"/>'; });
      s += '<rect x="150" y="150" width="100" height="34" rx="6" fill="#fff" stroke="#003986" stroke-width="2"/><path d="M160 176 180 164 196 170 214 158 238 162" fill="none" stroke="#D6350F" stroke-width="3" stroke-linecap="round"/>';
    } else {
      var pts = [], yy = 180;
      for (var i = 0; i <= 16; i++) { yy -= 3 + R() * 10 - (R() < .25 ? 12 : 0); yy = Math.max(40, Math.min(190, yy)); pts.push([i * 25, yy]); }
      var d = pts.map(function (p, j) { return (j ? "L" : "M") + p[0] + "," + p[1].toFixed(1); }).join(" ");
      s += '<path d="' + d + ' L400,225 L0,225Z" fill="' + F + '"/><path d="' + d + '" fill="none" stroke="#D6350F" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
      var last = pts[pts.length - 1]; s += '<circle cx="' + (last[0] - 4) + '" cy="' + last[1] + '" r="8" fill="#fff" stroke="#D6350F" stroke-width="4"/>';
    }
    return sv(s);
  };

  /* ---------- dark hero decoration: grid lines + drifting colour orbs ---------- */
  export const decorHTML = (): string => {
    return '<div class="decor" aria-hidden="true"><div class="gridlines"></div><span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span></div>';
  };

  /* ---------- home hero: growth dashboard ---------- */
  export const heroArt = (): string => {
    var id = uid("h"), N = "url(#" + id + "n)", A = "url(#" + id + "a)", s = "";
    s += '<defs><linearGradient id="' + id + 'n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0247A5"/><stop offset="1" stop-color="#002B66"/></linearGradient>' +
      '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F05E3B"/><stop offset="1" stop-color="#D6350F"/></linearGradient>' +
      '<linearGradient id="' + id + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E34A25" stop-opacity=".28"/><stop offset="1" stop-color="#E34A25" stop-opacity="0"/></linearGradient>' +
      '<filter id="' + id + 's" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#002B66" flood-opacity=".18"/></filter></defs>';
    /* main dashboard */
    s += '<g filter="url(#' + id + 's)"><rect x="40" y="40" width="420" height="300" rx="18" fill="#fff"/></g>' +
      '<rect x="40" y="40" width="420" height="40" rx="18" fill="' + N + '"/><rect x="40" y="62" width="420" height="18" fill="#003986"/>' +
      '<circle cx="62" cy="60" r="5" fill="#F05E3B"/><circle cx="78" cy="60" r="5" fill="#FFC800"/><circle cx="94" cy="60" r="5" fill="#7FA6D6"/><rect x="330" y="54" width="110" height="12" rx="6" fill="#1559C1"/>';
    /* KPI tiles */
    [["Leads", "#138A52"], ["ROAS", "#D6350F"], ["Traffic", "#0247A5"]].forEach(function (k, i) {
      var x = 60 + i * 132;
      s += '<rect x="' + x + '" y="96" width="118" height="62" rx="10" fill="#F1F5FC"/><text x="' + (x + 12) + '" y="116" font-family="Poppins,Arial" font-size="11" fill="#5E6778">' + k[0] + "</text>" +
        '<rect x="' + (x + 12) + '" y="126" width="54" height="14" rx="4" fill="#003986"/><path d="M' + (x + 80) + " 142 l10 -10 8 6 10 -14" + '" fill="none" stroke="' + k[1] + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    /* chart */
    var pts = [[60, 300], [100, 282], [140, 290], [180, 260], [220, 268], [260, 236], [300, 242], [340, 208], [380, 214], [440, 180]];
    var d = pts.map(function (p, j) { return (j ? "L" : "M") + p.join(","); }).join(" ");
    for (var g = 0; g < 4; g++) s += '<line x1="60" x2="440" y1="' + (186 + g * 36) + '" y2="' + (186 + g * 36) + '" stroke="#E2E8F0"/>';
    s += '<path d="' + d + ' L440,318 L60,318Z" fill="url(#' + id + 'f)"/><path class="hero-line" d="' + d + '" fill="none" stroke="#D6350F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="440" cy="180" r="8" fill="#fff" stroke="#D6350F" stroke-width="4"/>';
    for (var b = 0; b < 9; b++) s += '<rect x="' + (72 + b * 42) + '" y="' + (318 - (14 + b * 5)) + '" width="14" height="' + (14 + b * 5) + '" rx="3" fill="#7FA6D6" opacity=".45"/>';
    /* phone with post */
    s += '<g transform="translate(430 150)" filter="url(#' + id + 's)"><rect width="128" height="236" rx="20" fill="#1B2333"/><rect x="6" y="6" width="116" height="224" rx="15" fill="#fff"/>' +
      '<circle cx="24" cy="26" r="8" fill="' + A + '"/><rect x="38" y="22" width="50" height="7" rx="3.5" fill="#003986"/>' +
      '<rect x="12" y="42" width="104" height="104" rx="8" fill="' + N + '"/><circle cx="44" cy="76" r="13" fill="#FFC800"/><path d="M12 136 50 100l22 20 18-14 26 22v12H12z" fill="#1559C1"/>' +
      '<path transform="translate(26 160) scale(.75)" d="M0 6C-3-1-12 0-12 7c0 6 8 11 12 14 4-3 12-8 12-14 0-7-9-8-12-1z" fill="#E34A25"/>' +
      '<rect x="44" y="160" width="40" height="7" rx="3.5" fill="#003986"/><rect x="14" y="180" width="98" height="6" rx="3" fill="#D5DDE8"/><rect x="14" y="192" width="70" height="6" rx="3" fill="#D5DDE8"/><rect x="14" y="206" width="56" height="14" rx="7" fill="' + A + '"/></g>';
    /* search card */
    s += '<g transform="translate(0 316)" filter="url(#' + id + 's)"><rect width="250" height="78" rx="14" fill="#fff"/><rect x="14" y="14" width="222" height="20" rx="10" fill="#F1F5FC" stroke="#D5DDE8"/><circle cx="28" cy="24" r="5" fill="none" stroke="#5E6778" stroke-width="2"/><rect x="40" y="21" width="96" height="6" rx="3" fill="#8A93A3"/>' +
      '<rect x="14" y="44" width="22" height="22" rx="6" fill="' + A + '"/><text x="25" y="59.5" text-anchor="middle" font-family="Poppins,Arial" font-weight="700" font-size="12" fill="#fff">1</text><rect x="44" y="46" width="120" height="7" rx="3.5" fill="#003986"/><rect x="44" y="58" width="170" height="5" rx="2.5" fill="#8A93A3"/></g>';
    return recolour('<svg viewBox="-10 20 590 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a marketing dashboard showing rising leads, a social post and a first-place search result">' + s + "</svg>");
  };
