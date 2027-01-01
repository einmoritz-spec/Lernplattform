/* Wald der Startseite: eine Lichtung im Mischwald. Ferne Rücken, Waldrand mit einer Lücke, Lichtung, Baumgruppen, vorn der Hang mit Totholz und Farn.
   Lage aller Bäume und Dinge: SzGrund.wald (szene-grund.js), damit die Flächen beim Laden stimmen. Die Bäume sind vorgebacken (tools/baeume, bilder/wald), hier werden sie
   zu Ebenen zusammengesetzt. Licht, Dunst und Nacht rechnet land() in szene.js wie bei den anderen Landschaften.
   Tiere verschwinden hinter Ebenen mit fuss: st.schichten = [{ c, y, h, fuss }], fuss = Bodenhöhe der Baumgruppen */
window.SzWald = (() => {
"use strict";
/* Totholz groß, fürs Heranzoomen (tools/baeume/nah.js) */
const NAH = /*NAH*/{"stubben-sommer":[949,1018,1500],"liegend-sommer":[3494,1244,1200],"stubben-winter":[883,990,1500],"liegend-winter":[3494,1243,1200]}/**/;
const { rgb, mix, css, klemm, weich, wuerfel, leinwand, fbm, rausch } = Szene, { KLEID, HUEGEL, wald: ORT } = SzGrund;
const BLATT = /*BLATT*/{"fruehling":{"g":[2000,2444],"f":{"buche1":[2,2,584,1089,293.5,1057.6,40],"buche2":[345,1095,555,840,292.3,814.5,38],"eiche":[958,2,747,928,389.3,897,40],"birke":[904,1095,365,789,188.6,770.2,40],"fichte1":[590,2,364,1059,179.7,1021.2,40],"fichte2":[1273,1095,309,779,160.2,739.3,40],"fichte3":[1586,1095,211,355,103.1,305.5,56],"kiefer":[2,1095,339,892,196.3,870.8,38],"hasel":[2,1991,428,325,197.5,305.1,70],"busch":[434,1991,339,195,175.9,157.4,90],"farn":[2,2320,243,122,123.6,104.8,130],"farn2":[432,2320,177,78,99.6,65.4,130],"stubben":[1711,1991,229,131,114.3,116.8,170],"liegend":[1070,1991,637,134,323.5,119.5,110],"stein1":[777,1991,289,187,150.1,169.8,150],"stein2":[249,2320,179,115,83.5,100.6,150]},"s":"edc9a6"},"sommer":{"g":[2000,2473],"f":{"buche1":[2,2,587,1118,324,1087.2,40],"buche2":[345,1124,501,830,259.4,804.3,38],"eiche":[961,2,788,911,379,875.7,40],"birke":[850,1124,394,804,191.3,784.2,40],"fichte1":[593,2,364,1059,179.7,1021.2,40],"fichte2":[1248,1124,309,779,160.2,739.3,40],"fichte3":[1561,1124,211,355,103.1,305.5,56],"kiefer":[2,1124,339,892,196.3,870.8,38],"hasel":[2,2020,428,325,197.5,305.1,70],"busch":[434,2020,339,195,175.9,157.4,90],"farn":[2,2349,243,122,123.6,104.8,130],"farn2":[432,2349,177,78,99.6,65.4,130],"stubben":[1711,2020,229,131,114.3,116.8,170],"liegend":[1070,2020,637,134,323.5,119.5,110],"stein1":[777,2020,289,187,150.1,169.8,150],"stein2":[249,2349,179,115,83.5,100.6,150]},"s":"19d4cc"},"herbst":{"g":[2000,2473],"f":{"buche1":[2,2,587,1118,324,1087.2,40],"buche2":[345,1124,501,830,259.4,804.3,38],"eiche":[961,2,788,911,379,875.7,40],"birke":[850,1124,394,804,191.3,784.2,40],"fichte1":[593,2,364,1059,179.7,1021.2,40],"fichte2":[1248,1124,309,779,160.2,739.3,40],"fichte3":[1561,1124,211,355,103.1,305.5,56],"kiefer":[2,1124,339,892,196.3,870.8,38],"hasel":[2,2020,428,325,197.5,305.1,70],"busch":[434,2020,339,195,175.9,157.4,90],"farn":[2,2349,243,122,123.6,104.8,130],"farn2":[432,2349,177,78,99.6,65.4,130],"stubben":[1711,2020,229,131,114.3,116.8,170],"liegend":[1070,2020,637,134,323.5,119.5,110],"stein1":[777,2020,289,187,150.1,169.8,150],"stein2":[249,2349,179,115,83.5,100.6,150]},"s":"c0ae9f"},"winter":{"g":[2000,2077],"f":{"buche1":[368,2,592,1052,337.9,1021.4,40],"buche2":[2,1064,419,828,191.9,801.4,38],"eiche":[964,2,657,902,356.5,864.2,40],"birke":[738,1064,362,783,188.6,760.8,40],"fichte1":[2,2,362,1058,177.8,1022.2,40],"fichte2":[425,1064,309,786,148.2,738.9,40],"fichte3":[1104,1064,227,360,107.9,306.1,56],"kiefer":[1625,2,362,898,183,879.7,38],"hasel":[1335,1064,402,303,208.7,279.3,70],"busch":[288,1896,277,158,128.4,138.2,90],"stubben":[1210,1896,212,131,105.3,117,170],"liegend":[569,1896,637,134,323.5,119.8,110],"stein1":[2,1896,282,179,150.1,161.8,150],"stein2":[1426,1896,179,106,83.5,91.8,150]},"s":"dce1b8"}}/**/;

/* ---------- Bilder: nur die Jahreszeit von heute, am Handy halb so groß ---------- */
const geholt = new Map(); let blatt = null;
function bilder(st, dpr, dann) {
  const j = st.jahr, B = BLATT[j], klein = st.breit * dpr < 1300, n = j + (klein ? "-k" : ""), da = geholt.get(n); if (!B) return true; if (da) { blatt = da.img ? da : null; return da.fertig; }
  geholt.set(n, Object.assign(SzGrund.hole(`${BILDORT}bilder/wald/${n}.webp?${B.s}`, dann), { q: klein ? .5 : 1, f: B.f })); return false;
}
/* Baum mit Fuß bei x, y und h Bildpunkten Höhe. Fehlt das Bild, steht dort eine gezeichnete Fichte */
function baum(c, b, w) {
  const f = blatt?.f[b.id]; if (!blatt) { if (!b.ding || b.id === "fichte3") Szene.fichte(c, b.x, b.y, b.h, [70, 98, 76], w, false); return; } if (!f) return;
  const q = blatt.q, k = b.h / f[5]; c.save(); c.translate(b.x, b.y); c.scale(b.um ? -k : k, k); c.imageSmoothingQuality = "high"; c.drawImage(blatt.img, f[0] * q, f[1] * q, f[2] * q, f[3] * q, -f[4], -f[5], f[2], f[3]); c.restore();
}
const schatten = (c, x, y, a, b, k, f = "20,34,26") => { c.save(); c.translate(x, y); c.scale(1, b / a); const G = c.createRadialGradient(0, 0, 0, 0, 0, a); G.addColorStop(0, `rgba(${f},${k})`); G.addColorStop(.55, `rgba(${f},${k * .55})`); G.addColorStop(1, `rgba(${f},0)`); c.fillStyle = G; c.fillRect(-a, -a, a * 2, a * 2); c.restore(); };
/* Büschel Gras oder Laub am Fuß, damit nichts wie aufgesetzt wirkt */
function saum(c, x, y, b, S, K, w, n = 10) { const F = rgb(K.halm), B = rgb(K.boden); c.lineCap = "round"; for (let i = 0; i < n; i++) { const X = x + (w() - .5) * b, l = S * (2 + w() * 5), f = mix(mix(B, F, w()), w() > .5 ? [240, 236, 190] : [44, 62, 44], w() * .35); c.strokeStyle = css(f, .9); c.lineWidth = Math.max(.6, S * (.6 + w() * .6)); c.beginPath(); c.moveTo(X, y + S * 1.5); c.quadraticCurveTo(X, y - l * .5, X + (w() - .5) * l, y - l); c.stroke(); } }

/* ---------- Ebenen im Tageslicht, von hinten nach vorn ---------- */
const TIEFE = { fruehling: "#4d5f43", sommer: "#33473a", herbst: "#5b4833", winter: "#75869a" };
function* ebenen(st, neu, gebirge) {
  const { breit: B, hoch, wl, s: S, jahr, held } = st, K = KLEID[jahr], wi = jahr === "winter", W = st.lichtung, D = hoch - wl, L = [], bo = rgb(K.boden);
  { const hh = Math.ceil(170 * S), c = yield* gebirge(B, hh, x => HUEGEL[1](x, S, B), 1, wi ? .55 : 0, K.wald, S * .5); L.push({ c, h: hh, dunst: [.36, .82], tiefe: .25 }); }
  /* Rücken hinter der Lücke */
  { const hh = Math.ceil(110 * S), [c, x] = neu(hh), w = wuerfel(17); x.beginPath(); x.moveTo(0, hh); for (let i = 0; i <= B + 6; i += 6) x.lineTo(i, hh - ORT.ferne(i, S, B)); x.lineTo(B, hh); x.fillStyle = css(mix(rgb(K.nadel[0]), bo, wi ? .5 : .3)); x.fill(); x.translate(0, hh - wl); let n = 0; for (const b of W.fern) { baum(x, b, w); if (++n % 30 === 0) yield; } L.push({ c, h: hh, dunst: [.42, .60], tiefe: .4 }); }
  /* Waldrand. Zwischen den Stämmen wird es nach hinten dunkel */
  { const oben = Math.max(0, Math.floor(Math.min(...W.hinten.map(b => b.y - b.h * 1.06)))), un = Math.ceil(wl + D * .12), hh = un - oben, [c, x] = neu(hh), w = wuerfel(23), T = rgb(TIEFE[jahr]); x.translate(0, -oben);
    const dicht = k => { x.beginPath(); x.moveTo(-5, un); for (let i = -5; i <= B + 6; i += 5) x.lineTo(i, W.kante(i) - W.hoehe(i) * k * (.75 + .5 * rausch(i / S / 19, k * 9))); x.lineTo(B + 6, un); x.closePath(); };
    let n = 0; for (let r = 0; r < 4; r++) {
      if (r === 0 || r === 1) { dicht(r ? .30 : .5); const G = x.createLinearGradient(0, wl - 200 * S, 0, un); G.addColorStop(0, css(mix(T, rgb(K.wald), .35), wi ? .35 : .8)); G.addColorStop(1, css(T, wi ? .55 : .92)); x.fillStyle = G; x.fill(); }
      for (const b of W.hinten) if (b.r === r) { if (r > 1) schatten(x, b.x, b.y, b.h * .16 + 6 * S, 3 * S, .4); baum(x, b, w); if (++n % 6 === 0) yield; }
      if (r < 2) { x.globalCompositeOperation = "source-atop"; x.fillStyle = css(mix(T, rgb(K.wald), .3), wi ? .12 : r ? .16 : .30); x.fillRect(0, oben, B, hh); x.globalCompositeOperation = "source-over"; } yield;
    }
    /* unter den Bäumen Laubstreu und Bodenkraut */
    for (let i = 0; i < B / 3; i++) { const X = w() * B, Y = W.kante(X) + (w() - .3) * 5 * S; saum(x, X, Y, 6 * S, S * .55, K, w, 2); } L.push({ c, h: hh, y: oben, dunst: [.12, .16], tiefe: .7 }); }
  L.push(yield* boden(st, neu, K, wi)); yield;
  /* Baumgruppen links und rechts in zwei Reihen. Zwischen den Stämmen der Reihen liegt Schatten */
  for (const [G, fuss, d, tiefe] of [[W.mitte, W.fuss, [.07, .09], .85], [W.nah, W.fussNah, [.02, .03], .94]]) { const oben = Math.max(0, Math.floor(Math.min(...G.map(b => b.y - b.h * 1.06)))), un = Math.ceil(fuss + 14 * S), hh = un - oben, [c, x] = neu(hh), w = wuerfel(37); x.translate(0, -oben); for (const b of G) { const breit = b.ding ? b.h * .55 : b.h * .13 + 8 * S; schatten(x, b.x + breit * .25, b.y, breit * 1.3, Math.max(3 * S, breit * .16), wi ? .28 : .42, wi ? "70,92,128" : "20,34,26"); baum(x, b, w); saum(x, b.x, b.y, breit * (b.ding ? 1.2 : 1), S, K, w, wi ? 3 : 12); yield; } L.push({ c, h: hh, y: oben, dunst: d, tiefe, grund: true, fuss }); }
  L.push(uferband(st, neu, K, true)); yield; L.push(uferband(st, neu, K, false)); yield;
  /* vorn: Hang mit Gras, Laub, Stubben, Stamm und Farn */
  { const vh = Math.ceil(Math.max(D + 120 * S, window.SzHoehle ? hoch : 0)), [c, x] = neu(vh), w = wuerfel(91), o = hoch - vh; x.translate(0, -o); const u = st.boden; x.beginPath(); x.moveTo(-5, hoch); for (let i = -5; i <= B + 6; i += 5) x.lineTo(i, u(i)); x.lineTo(B + 5, hoch); x.closePath(); const G = x.createLinearGradient(0, hoch - D * .85, 0, hoch); G.addColorStop(0, css(mix(bo, wi ? [255, 255, 255] : [110, 122, 66], .16))); G.addColorStop(1, css(mix(bo, wi ? [196, 210, 228] : [38, 54, 42], wi ? .5 : .5))); x.fillStyle = G; x.fill();
    x.save(); x.clip(); streu(x, st, w, K, i => [w() * B, y => y, 0], B * 1.1, true); x.restore(); yield; const Y = (a, t) => u(a) + 3 * S + (hoch - u(a)) * t;
    x.lineCap = "round"; const halme = (n, von, bis) => { for (let i = 0; i < n; i++) { const a = w() * B, t = von + (bis - von) * w(), y = Y(a, t), l = S * (6 + w() * 13) * (.7 + t * .6), k = (w() - .45) * l * .8; if (fbm(a / S / 60, t * 3 + 2, 2) < .34 + w() * .2) continue; x.strokeStyle = css(mix(mix(bo, rgb(K.halm), w()), w() > .52 ? [246, 240, 200] : [36, 54, 40], w() * .42), .9); x.lineWidth = .7 + w() * .8; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + k * .2, y - l * .6, a + k, y - l); x.stroke(); } };
    halme(B * (wi ? .10 : .8), 0, .35); yield; const ding = (x, b, w) => { schatten(x, b.x + b.h * .2, b.y, b.h * (b.id === "liegend" ? 3.2 : .8), b.h * .16 + 3 * S, wi ? .3 : .45, wi ? "70,92,128" : "20,34,26"); baum(x, b, w); saum(x, b.x, b.y, b.h * (b.id === "liegend" ? 5.4 : 1.1), S, K, w, wi ? 4 : b.id === "liegend" ? 46 : 14); };
    /* Spechtbaum am Rand der Lichtung. Was näher steht, kommt danach und liegt davor */
    let ohne, fuss2; const P = window.SzHoehle && SzHoehle.lage(st), davor = b => P && b.y > P.y; for (const b of W.vorn) if (!davor(b)) ding(x, b, w); if (P) { const y = P.y; fuss2 = z => { saum(z, P.x, y + P.k * .05, P.k * 1.1, S * (held ? .8 : 1.15), K, wuerfel(93), wi ? 14 : 110); const w2 = wuerfel(95); for (const b of W.vorn) if (davor(b)) ding(z, b, w2); };
      { const X = Math.max(0, Math.floor(P.x - P.rahmen[0] * P.k)), b = B - X, q = c.width / B, k = document.createElement("canvas"); k.width = Math.ceil(b * q); k.height = c.height; const z = k.getContext("2d"); z.drawImage(c, -X * q, 0); z.setTransform(q, 0, 0, q, -X * q, -o * q); fuss2(z); ohne = { c: k, x: X, b }; }
      schatten(x, P.x + P.k * .25, y, P.k * 1.1, P.k * .12, wi ? .3 : .5, wi ? "70,92,128" : "20,34,26"); SzHoehle.male(x, st); fuss2(x); } yield; halme(B * (wi ? .10 : 1.1), .3, 1);
    L.push({ c, h: vh, dunst: [0, 0], tiefe: 1, vorn: true, ohne, fuss2 }); }
  return L;
}
/* Laub am Boden: ein Tupfer je Blatt */
const LAUB = { fruehling: ["#a98d63", "#8f7450", "#c0a679"], sommer: ["#a08a5c", "#86724c", "#b6a36f"], herbst: ["#dc8428", "#c4502a", "#ecb842", "#a8442a", "#dc9c34"], winter: ["#c5b49c", "#a8977f"] };
function streu(x, st, w, K, ort, n, vorn) {
  const { jahr, s: S, breit: B, hoch } = st, F = LAUB[jahr].map(rgb); n *= { fruehling: .5, sommer: .3, herbst: 2.6, winter: .03 }[jahr];
  for (let i = 0; i < n; i++) { const a = w() * B, rand = Math.abs(a / B - .5) * 2; if (w() > .25 + rand * .9) continue; const o = st.boden(a), t = w(), y = o + 4 * S + (hoch - o) * t, g = S * (1.3 + 1.5 * t) * (.7 + w() * .6); x.save(); x.translate(a, y); x.rotate(w() * 6); x.scale(1, .5 + w() * .3); x.fillStyle = css(mix(F[Math.floor(w() * F.length)], [60, 46, 30], w() * .4), .9); x.beginPath(); x.moveTo(-g, 0); x.quadraticCurveTo(0, -g, g, 0); x.quadraticCurveTo(0, g, -g, 0); x.fill(); x.restore(); }
}
/* Die Lichtung: Gras in der Mitte, zum Waldrand hin Laubstreu und Schatten, ein heller Fleck, wo die Sonne hinkommt */
function* boden(st, neu, K, wi) {
  const TE = st.teich, nass = (a, y, r = 0) => Math.abs(a - TE.x) < TE.rx * 1.3 && Math.abs(y - TE.y) < TE.ry * 1.6 && TE.tiefe(a, y) > -r;   // steht dort Wasser?
  const { breit: B, hoch, wl, s: S, jahr } = st, W = st.lichtung, D = hoch - wl, o = Math.floor(wl - 2), hh = hoch - o, [c, x] = neu(hh), w = wuerfel(133), bo = rgb(K.boden), fern = mix(bo, wi ? [214, 226, 240] : [200, 206, 146], .38), nah = mix(bo, wi ? [205, 218, 234] : rgb(K.halm), .3), N = 7; x.translate(0, -o);
  x.beginPath(); x.moveTo(-5, hoch); for (let i = -5; i <= B + 6; i += 5) x.lineTo(i, W.kante(i) - 1); x.lineTo(B + 6, hoch); x.closePath(); x.save(); x.clip(); x.fillStyle = css(fern); x.fillRect(0, o, B, hh);
  for (let i = 1; i < N; i++) { const t = i / (N - 1), y0 = wl + D * t ** 1.6 * .92, f = mix(mix(fern, nah, t), i % 2 ? [255, 246, 205] : [52, 76, 54], wi ? .03 : .07), a = S * (2.5 + 9 * t), G = x.createLinearGradient(0, y0 - a, 0, y0 + D * .3); G.addColorStop(0, css(mix(f, [255, 250, 215], .14))); G.addColorStop(1, css(f)); x.fillStyle = G; x.beginPath(); x.moveTo(-5, hoch); for (let u = -5; u <= B + 8; u += 8) x.lineTo(u, y0 - a * (fbm(u / S / (90 + 240 * t) + i * 5.3, i * 3.1, 3) * 2 - .9)); x.lineTo(B + 8, hoch); x.fill(); } yield;
  /* Flecken: höheres, helleres und saftigeres Gras wechseln sich ab, damit die Fläche nicht glatt wirkt */
  for (let i = 0; i < 150; i++) { const t = w() ** 1.2, X = w() * B, Y = wl + D * (.05 + .95 * t), a = S * (22 + 95 * t) * (.6 + w() * .8), f = w() < .45 ? [62, 92, 50] : w() < .6 ? [226, 222, 150] : rgb(K.halm); schatten(x, X, Y, a, a * (.09 + .10 * t), wi ? .05 : .24, f.map(Math.round).join()); } yield;
  /* Waldboden unter den Bäumen */
  const erde = wi ? [206, 218, 234] : jahr === "herbst" ? [158, 110, 58] : [122, 108, 68]; for (const [u, a, k] of [[-.03, .27, .75], [1.03, .27, .75], [.12, .14, .35], [.88, .14, .35]]) schatten(x, B * u, wl + D * .16, B * a, D * .46, k * (wi ? .5 : 1), erde.join()); for (let i = 0; i < B; i += 14 * S) schatten(x, i, W.kante(i), 26 * S, (4 + 5 * W.offen(i / B)) * S, wi ? .12 : .30, wi ? "90,112,148" : "28,42,30");
  yield; const n = Math.min(9000, B * 5) * (wi ? .10 : 1); x.lineCap = "round"; for (let i = 0; i < n; i++) { const t = i / n, a = w() * B, y = wl + 4 * S + D * t ** 1.5, l = S * (1.4 + 10 * t ** 1.3) * (.6 + w() * .8), rand = W.offen(a / B); if (y < W.kante(a) + 2 || fbm(a / S / 46, y / S / 9 + 4, 2) < .28 + w() * .25 + .2 * rand ** 2 * (1 - t)) continue; x.strokeStyle = css(mix(rgb(K.halm), w() > .52 ? [246, 240, 196] : [46, 72, 48], w() * .55), .32 + .4 * t); x.lineWidth = .5 + t * .8; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + l * .05, y - l * .6, a + (w() - .45) * l * .7, y - l); x.stroke(); if (i % 260 === 0) yield; }
  /* Hohe Grasinseln und Blüten: Hier mäht niemand. Die Halme stehen in Horsten, dazwischen bleibt es niedrig */
  if (!wi) for (let i = 0; i < B * .85; i++) { const t = w() ** .9, a = w() * B, y = wl + D * (.05 + .95 * t ** 1.2); if (y < W.kante(a) + 3 || nass(a, y, .12) || fbm(a / S / 95 + 2, y / S / 22 + 7, 3) < .47) continue; const l = S * (6 + 27 * t); for (let k = 0; k < 9; k++) { const u = (w() - .5) * l * 1.3, h = l * (.55 + w() * .7), b = (w() - .42) * h * .55; x.strokeStyle = css(mix(rgb(K.halm), w() > .45 ? [232, 220, 164] : [58, 84, 46], w() * .6), .75); x.lineWidth = .5 + t * .7; x.beginPath(); x.moveTo(a + u, y); x.quadraticCurveTo(a + u + b * .15, y - h * .6, a + u + b, y - h); x.stroke(); if (k % 3 === 0) { x.lineWidth *= 1.9; x.strokeStyle = css(mix([206, 186, 128], [150, 118, 92], w()), .7); x.beginPath(); x.moveTo(a + u + b * .8, y - h * .86); x.lineTo(a + u + b, y - h); x.stroke(); } } if (i % 30 === 0) yield; }
  { const BL = { fruehling: [[250, 248, 240], [246, 214, 74], [236, 206, 226]], sommer: [[250, 248, 240], [240, 200, 66], [150, 122, 200], [206, 110, 130]], herbst: [[240, 234, 214], [178, 150, 196]], winter: [] }[jahr]; if (BL.length) for (let i = 0; i < B * (jahr === "herbst" ? .16 : .75); i++) { const t = w(), a = w() * B, y = wl + D * (.05 + .95 * t ** 1.2), q = fbm(a / S / 60 + 11, y / S / 14 + 3, 2); if (y < W.kante(a) + 3 || q < .5 || nass(a, y, .12)) continue; const g = S * (.45 + 1.15 * t); x.fillStyle = css(BL[Math.floor(fbm(a / S / 130, y / S / 40, 2) * 97) % BL.length], .85); x.beginPath(); x.ellipse(a, y - S * (2 + 9 * t) * (.5 + w() * .5), g, g * .8, 0, 0, 7); x.fill(); } }
  yield;
  /* Grasbüschel */
  if (!wi) for (let i = 0; i < B * .16; i++) { const t = w(), a = w() * B, y = wl + D * (.06 + .94 * t ** 1.2); if (y < W.kante(a) + 3 || fbm(a / S / 70 + 5, y / S / 16, 2) < .46 || nass(a, y)) continue; saum(x, a, y, S * (3 + 9 * t), S * (.45 + 1.15 * t), K, w, 7); if (i % 40 === 0) yield; }
  mulde(x, st, bo, wi);
  yield;
  /* Laub, das hinausgeweht ist */
  const F = LAUB[jahr].map(rgb), m = B * { fruehling: .5, sommer: .25, herbst: 3.2, winter: .02 }[jahr]; for (let i = 0; i < m; i++) { const a = w() * B, t = w() ** 1.3, y = wl + 5 * S + D * t; if (w() > .12 + W.offen(a / B) ** 1.5) continue; const g = S * (.6 + 1.9 * t); x.fillStyle = css(mix(F[Math.floor(w() * F.length)], [70, 54, 34], w() * .35), .8); x.beginPath(); x.ellipse(a, y, g, g * .45, w() - .5, 0, 7); x.fill(); } yield;
  /* Schattenwurf der Gruppen (Sonne von links) und Sonnenfleck */
  if (!wi) { for (const [u, t, a, b, k] of [[.10, .30, .20, .10, .34], [.20, .42, .12, .06, .26], [.02, .52, .16, .10, .30], [.93, .34, .14, .09, .32], [1.0, .55, .12, .1, .28], [.30, .24, .07, .035, .16]]) schatten(x, B * u, wl + D * t, B * a, D * b, k, "24,44,32"); }
  x.globalCompositeOperation = "soft-light"; schatten(x, B * .50, wl + D * .34, B * .30, D * .36, wi ? .4 : .75, "255,244,190"); x.globalCompositeOperation = "source-over"; x.restore(); return { c, h: hh, y: o, dunst: [.16, 0], tiefe: .85, grund: true };
}

/* ---------- Tümpel ---------- */
/* Eine Mulde mit stehendem Wasser (Form und Lage: SzGrund.wald, st.teich). Von hinten nach vorn: mulde() feuchter Boden und Moos, uferband(hinten) Grassaum mit Farn, Steinen und Seggen,
   wasser() Spiegelung und Grund, uferband(vorn) Seggen und Steine am vorderen Rand */
/* Rechnet ein Feld um den Tümpel Punkt für Punkt: f(x, y, Meter quer, Meter tief, Meter bis zum Ufer) → [r, g, b, Deckung] */
function feld(st, q, f) {
  const T = st.teich, x0 = Math.floor(T.x - T.rx * 1.45), y0 = Math.floor(T.y - T.ry * 1.9), w = Math.ceil(T.rx * 2.9 * q), h = Math.ceil(T.ry * 3.7 * q), c = leinwand(w, h), z = c.getContext("2d"), bild = z.createImageData(w, h), P = bild.data;
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) { const x = x0 + (i + .5) / q, y = y0 + (j + .5) / q, F = f(x, y, (x - T.x) / T.m, (y - T.y) / T.m / T.flach, T.tiefe(x, y)); if (!F) continue; P[k] = F[0]; P[k + 1] = F[1]; P[k + 2] = F[2]; P[k + 3] = 255 * F[3]; }
  z.putImageData(bild, 0, 0); return { c, x: x0, y: y0, b: w / q, h: h / q };
}
/* Feuchter Boden rings ums Wasser: erst Moos, dann dunkle Erde. Die Grenzen fransen aus */
function mulde(x, st, bo, wi) {
  const herbst = st.jahr === "herbst", moos = wi ? [206, 218, 232] : herbst ? [116, 112, 48] : [92, 122, 48], erde = wi ? [172, 180, 188] : herbst ? [104, 88, 52] : [98, 92, 58], F = feld(st, 1.5, (X, Y, u, v, d) => {
    if (d < -1.5 || d > .6) return null; const n = fbm(u * 2.3 + 7, v * 2.3 + 2, 3) - .5, k = fbm(u * 13, v * 13 + 5, 2) - .5, a = weich(-.95, -.18, d + n * .9 + k * .25), e = weich(-.30, .06, d + n * .55 + k * .25 + .06 * weich(1.2, 2.4, Math.abs(u))), h = 1 + k * .5;
    return [...mix(moos, erde, e).map(q => klemm(q * h, 0, 255)), Math.max(a * (wi ? .5 : .74), e * .96)]; });
  schatten(x, st.teich.x, st.teich.y, st.teich.rx * 1.35, st.teich.ry * 1.7, wi ? .12 : .30, wi ? "90,112,148" : "30,44,24"); x.drawImage(F.c, F.x, F.y, F.b, F.h);
}
/* Halm als schmales Blatt mit heller und dunkler Hälfte: Fuß x, y, Länge l, Neigung n, Überhang u */
function blattHalm(c, x, y, l, n, u, b, f) {
  const sx = x + n * l * .45, sy = y - l * (.80 - .10 * Math.abs(n)), ex = x + n * l * (.8 + .5 * u), ey = y - l * (1 - .55 * u * Math.abs(n) - .2 * Math.abs(n)), h = (d, k) => { c.fillStyle = css(k); c.beginPath(); c.moveTo(x - b * d, y); c.quadraticCurveTo(sx - b * d, sy, ex, ey); c.quadraticCurveTo(sx, sy + b * .4, x, y); c.fill(); };
  h(.5, mix(f, [246, 246, 190], .20)); h(-.5, mix(f, [22, 36, 24], .26));
}
/* Seggenhorst: außen überhängend und dunkel, innen aufrecht und hell, unten welke Blätter */
function horst(c, x, y, l, K, w, jahr) {
  const wi = jahr === "winter", G = rgb(K.halm), gruen = wi ? [176, 160, 120] : jahr === "herbst" ? [172, 146, 70] : jahr === "sommer" ? [84, 122, 50] : [104, 146, 60], N = wi ? 26 : 46; schatten(c, x, y, l * .62, l * .15, wi ? .22 : .42, wi ? "80,98,130" : "18,28,14");
  for (let i = 0; i < N; i++) { const t = i / N, n = (w() - .5) * 2 * (1.25 - .6 * t), f = mix(mix(gruen, G, w() * .5), w() < .5 ? [44, 70, 34] : [206, 208, 120], w() * .45), welk = i < N * .22 && !wi; blattHalm(c, x + (w() - .5) * l * .30, y + (w() - .5) * l * .07, l * (welk ? .5 : .62 + .45 * w()), n * (welk ? 1.3 : 1), .3 + w() * .9, Math.max(.7, l * .034), welk ? mix([164, 134, 82], f, w() * .4) : f); }
}
/* Uferpunkt bei Winkel a, um r Meter nach außen */
const amUfer = (st, a, r = 0) => { const T = st.teich, p = T.rand[Math.round((a + Math.PI) / 2 / Math.PI * 360)]; return [p.x + Math.cos(a) * r * T.m, p.y + Math.sin(a) * r * T.m * T.flach]; };
/* Was am Ufer steht: [Bild, Winkel, Meter nach außen, Höhe in Metern, gespiegelt]. Links und rechts bleibt es offen, dort trinken die Tiere */
const DINGE = { hinten: [["hasel", -2.02, .75, 1.25], ["farn", -2.42, .42, .72], ["farn2", -1.72, .30, .52], ["stein1", -1.16, .02, .40], ["stein2", -.90, -.02, .22, true], ["farn", -.86, .60, .62, true], ["stein2", -2.62, 0, .20]], vorn: [["stein2", 2.28, .02, .27], ["stein1", 2.02, .10, .15, true], ["stein2", .62, .04, .19, true]] };
const HORSTE = { hinten: [[-2.80, .12, .34], [-2.22, .06, .52], [-1.95, .03, .40], [-1.50, .05, .56], [-1.36, .10, .42], [-.66, .05, .50], [-.52, .10, .36]], vorn: [[2.62, .05, .34], [2.46, .02, .42], [1.80, .06, .26], [1.20, .05, .24], [.98, .03, .36], [.80, .05, .44]] };
function uferband(st, neu, K, hinten) {
  const { s: S, jahr } = st, T = st.teich, wi = jahr === "winter", M = T.m, w = wuerfel(hinten ? 211 : 223), Y = T.rand.map(p => p.y), von = Math.min(...Y), bis = Math.max(...Y), oben = Math.floor((hinten ? von - 1.5 * M : T.y - .7 * M)), un = Math.ceil(hinten ? T.y + .15 * M : bis + .25 * M), hh = un - oben, [c, x] = neu(hh), Z = []; x.translate(0, -oben);
  /* Grassaum: Die Halme wachsen bis ans Wasser und ein Stück hinein, mal dicht und hoch, mal licht. Keine harte Uferkante */
  for (const p of T.rand) { if (hinten ? p.a > .22 && p.a < 2.92 : p.a < .22 || p.a > 2.92) continue; const seicht = Math.abs(Math.cos(p.a)) ** 6, dicht = fbm(p.x / M * 1.5 + (hinten ? 2 : 6), p.y / M * 3 + 8, 2); for (let i = 0; i < (wi ? 1 : hinten ? 7 : 5); i++) { if (dicht < .30 + .32 * w() + .22 * seicht) continue; const r = -.10 + .34 * w() ** 1.3, X = p.x + Math.cos(p.a) * r * M + (w() - .5) * 5 * S, y = p.y + Math.sin(p.a) * r * M * T.flach, l = M * (.05 + (hinten ? .26 : .17) * w() ** 1.6 * (.4 + 1.1 * dicht)), f = wi ? mix([176, 160, 120], [228, 232, 238], w() * .6) : mix(mix(rgb(K.halm), [84, 116, 44], jahr === "herbst" ? .15 : .5), w() < .5 ? [44, 64, 30] : [214, 212, 140], w() * .5); Z.push([y, () => blattHalm(x, X, y, l, (w() - .5) * 1.3, .3 + .6 * w(), Math.max(.6, M * .012), f)]); } }
  const seite = hinten ? "hinten" : "vorn", lage = [];
  for (const [id, a, r, h, um] of DINGE[seite]) { if (st.held && id === "hasel") continue; const [X, y] = amUfer(st, a, r); Z.push([y, () => { const b = h * M * (/farn/.test(id) ? .9 : id === "hasel" ? .5 : 1.3); schatten(x, X, y, b, b * .16, wi ? .22 : .42, wi ? "80,98,130" : "18,28,14"); baum(x, { x: X, y: y + (/stein/.test(id) ? h * M * .10 : 0), h: h * M, id, um, ding: true }, w); saum(x, X, y, b * 1.3, S * .8, K, w, wi ? 2 : 9); }]); }
  for (const [a, r, l] of HORSTE[seite]) { const [X, y] = amUfer(st, a, r); Z.push([y, () => horst(x, X, y, l * M, K, w, jahr)]); }
  Z.sort((a, b) => a[0] - b[0]).forEach(z => z[1]());
  return { c, h: hh, y: oben, dunst: [.03, .02], tiefe: .92, grund: true, fuss: hinten ? von : bis, ufer: hinten };
}
/* Wasser: spiegelt, was dahinter schon gemalt ist (Waldrand, Himmel), und das hintere Ufer. Am Rand und vorn sieht man auf den Grund */
function* wasser(c, st) {
  const { h, jahr, s: S, breit: B, wl } = st, T = st.teich, wi = jahr === "winter", q = c.canvas.width / B, L = st.ton.L, li = f => f.map((v, i) => v * Math.min(1, L[i] * .95 + .02)), M = T.m, bis = st.tuempel.bis, lesen = (bild, x, y, b, hh, sx = x * q, sy = y * q) => { const k = leinwand(Math.ceil(b * q), Math.ceil(hh * q)), z = k.getContext("2d", { willReadFrequently: true }); z.drawImage(bild, -sx, -sy); return z.getImageData(0, 0, k.width, k.height); };
  /* so weit nach oben schauen, dass vorn der Himmel über den Wipfeln liegt */
  const hoch = Math.min(wl, st.lichtung.hoehe(T.x) * 1.35), k = Math.max(1, hoch / (bis - wl)), x0 = Math.floor(T.x - T.rx * 1.6), bb = Math.ceil(T.rx * 3.2), y0 = Math.floor(wl - (bis - wl) * k - 30 * S), wald = lesen(c.canvas, x0, y0, bb, wl + 6 * S - y0); yield;
  const e = st.schichten.at(-1), ufer = lesen(e.c, x0, 0, bb, e.h, x0 * q, 0), kante = new Float32Array(bb + 2).fill(T.y); for (const p of T.rand) if (p.a < 0) for (let d = -2; d < 3; d++) { const i = Math.round(p.x - x0) + d; if (i >= 0 && i < kante.length) kante[i] = Math.min(kante[i], p.y); }
  const punkt = (D, x, y) => { const i = klemm(Math.round((x - x0) * q), 0, D.width - 1), j = Math.round(y); return j < 0 || j >= D.height ? null : (j * D.width + i) * 4; }, oben = h.farben[0], mitte = h.farben[1], unten = h.farben[2];
  const tief = li(wi ? [40, 50, 54] : [34, 38, 24]), flach = li(wi ? [120, 118, 108] : [112, 92, 56]), eis = li([222, 232, 242]), linse = li(jahr === "herbst" ? [150, 146, 58] : [124, 156, 56]), viel = { fruehling: .5, sommer: 1, herbst: .45, winter: 0 }[jahr];
  const F = feld(st, q, (x, y, u, v, d0) => {
    const a = weich(-.02, .20, d0 + .05 * (fbm(u * 9, v * 9, 2) - .5)); if (a <= 0) return null; /* läuft flach aus */ const d = Math.max(0, d0), n = fbm(u * 1.5 + 2, v * 4.2, 2) - .5, f = fbm(u * 5 + 1, v * 17 + 3, 2) - .5, wind = weich(.42, .72, fbm(u * .55 + 3.3, v * 1.2 + 1.7, 2)), g = .35 + wind;
    const X = x + (n * 5 + f * 5) * S * g, H = (y - wl) * k + (n * 16 + f * 15) * S * g; let R = mix(unten, mix(mitte, oben, .45), klemm(H / hoch)), s = [0, 0, 0, 0];
    for (const t of [-2.5, 0, 2.5]) { const i = punkt(wald, X, (wl - H + t * S * (.5 + g) - y0) * q); if (i != null) { const A = wald.data[i + 3] / 255; s[0] += wald.data[i] * A; s[1] += wald.data[i + 1] * A; s[2] += wald.data[i + 2] * A; s[3] += A; } } R = R.map((v, i) => v * (1 - s[3] / 3) + s[i] / 3 * .86);
    const K = kante[klemm(Math.round(X - x0), 0, bb)], i = punkt(ufer, X, (K - (y - K) * 1.05 - f * 5 * S - e.y) * q); if (i != null && ufer.data[i + 3] > 8) { const A = ufer.data[i + 3] / 255 * .92; R = R.map((v, j) => v * (1 - A) + ufer.data[i + j] * .74 * A); }
    /* Grund mit versunkenem Laub, zum Rand hin heller */
    const lb = fbm(u * 11 + 4, v * 11 + 8, 2), G = mix(mix(flach, tief, weich(0, .62, d)), flach, lb > .60 ? .45 : 0), durch = weich(0, .5, d + n * .1), sicht = .30 + .56 * durch - .10 * weich(-.2, 1.2, v); let C = mix(G, R, sicht);
    C = mix(C, mix(R, [255, 255, 255], .35 * (1 - h.nacht)), .22 * wind * weich(.08, .3, f) * durch);
    /* Unter dem hinteren Gras liegt ein weicher Schatten */
    C = C.map(z => z * (1 - .26 * (1 - weich(.05, .42, d)) * weich(.35, -.35, v)));
    if (viel) { const m = weich(.50, .66, fbm(u * 1.15 + 8.4, v * 1.5 + 2.2, 2) + .16 * (1 - weich(.1, .6, d)) - .10) * viel, t = fbm(u * 34, v * 34, 1); if (t < m * .72) C = mix(C, linse.map(z => z * (.82 + .5 * t)), .9); }
    if (wi) { const m = 1 - weich(.34, .62, d + n * .7 + f * .12); C = mix(C, eis.map(z => z * (.90 + .16 * lb)), m * (.62 + .3 * (1 - weich(0, .3, d)))); C = mix(C, eis, .5 * weich(.05, 0, Math.abs(m - .5) - .1) * .6); }
    return [...C, a]; }); yield;
  c.drawImage(F.c, F.x, F.y, F.b, F.h);
  /* Laub auf dem Wasser */
  const w = wuerfel(77), LB = LAUB[jahr].map(rgb), n = { fruehling: 7, sommer: 5, herbst: 64, winter: 0 }[jahr]; for (let i = 0; i < n; i++) { const x = T.x + (w() - .5) * 2 * T.rx, y = T.y + (w() - .5) * 2 * T.ry, d = T.tiefe(x, y), g = M * (.022 + .02 * w()); if (d < .06 || w() < weich(.2, 1.1, d) * .7) continue; c.save(); c.translate(x, y); c.fillStyle = css(li([20, 24, 16]), .4); c.beginPath(); c.ellipse(g * .15, g * .35, g, g * .4, 0, 0, 7); c.fill(); c.scale(1, .42); c.rotate(w() * 6); c.fillStyle = css(li(mix(LB[Math.floor(w() * LB.length)], [250, 220, 150], w() * .25))); c.beginPath(); c.moveTo(-g, 0); c.quadraticCurveTo(0, -g * .95, g, 0); c.quadraticCurveTo(0, g * .95, -g, 0); c.fill(); c.restore(); }
}
/* Stehendes Wasser lebt nur leise: Lichtstreifen kommen und gehen, ab und zu läuft ein kleiner Ring auseinander */
let glanz = null;
function glitzern(c, t, st) {
  if (st.jahr === "winter") return; const T = st.teich; if (glanz?.T !== T) { const w = wuerfel(77), L = []; for (let i = 0; i < 400 && L.length < (st.handy ? 9 : 18); i++) { const x = T.x + (w() - .5) * 1.7 * T.rx, y = T.y + (w() - .35) * 1.2 * T.ry, l = T.m * (.05 + .11 * w()); if (Math.min(T.tiefe(x - l, y), T.tiefe(x + l, y)) > .16) L.push([x, y, l, w()]); } glanz = { T, L }; } if (!glanz.L.length) return;
  c.save(); c.lineCap = "round"; c.strokeStyle = css(mix(mix(st.h.farben[1], st.h.schein, .35), [255, 255, 255], .5 * (1 - st.h.nacht))); c.lineWidth = Math.max(.5, .7 * st.s);
  for (const [x, y, l, p] of glanz.L) { const a = Math.sin(t / (2600 + 1500 * p) + p * 40); if (a < .1) continue; const X = x + Math.sin(t / 7000 + p * 9) * l * .4; c.globalAlpha = a * .22; c.beginPath(); c.moveTo(X - l * a, y); c.quadraticCurveTo(X, y + .8 * st.s, X + l * a, y); c.stroke(); }
  { const D = 9000, n = Math.floor(t / D), u = t % D / 2600, [x, y] = glanz.L[n * 7 % glanz.L.length]; if (u < 1) for (const v of [0, .28]) { const r = (u - v) * T.m * .30; if (r <= 0) continue; c.globalAlpha = .34 * (1 - u); c.beginPath(); c.ellipse(x, y, r, r * T.flach * 1.2, 0, 0, 7); c.stroke(); } }
  c.restore();
}

/* ---------- Licht: Strahlen durch die Kronen und Morgennebel ---------- */
let strahl = null, nebel = null;
function merken(t, e) { const c = leinwand(t.width, t.height); c.getContext("2d").drawImage(t, 0, 0); return { c, y: e.y, h: e.h, fuss: e.fuss }; }
function fertig(st, la) {
  /* Mondlicht liegt auf der Lichtung und streift den Waldrand */
  { const m = st.h.nacht * st.mondhell * (st.zeit ? 1 : 0); if (m > .05 && !st.g.sonne) { const B = st.breit, D = st.hoch - st.wl; la.save(); la.beginPath(); la.moveTo(0, st.hoch); for (let i = 0; i <= B + 8; i += 8) la.lineTo(i, st.lichtung.kante(i)); la.lineTo(B, st.hoch); la.clip(); la.globalCompositeOperation = "screen"; schatten(la, B * .48, st.wl + D * .32, B * .42, D * .60, .26 * m, "104,140,170"); schatten(la, B * .46, st.wl + D * .26, B * .22, D * .30, .10 * m, "130,165,190"); la.restore(); } }
  strahl = nebel = null; const { h, g, breit: B, hoch, wl, s: S } = st; if (!st.zeit) return; const D = hoch - wl;
  const k = g.sonne ? weich(-1, 5, h.H) * (1 - weich(26, 48, h.H)) * (st.dunkel ? .25 : 1) * (st.jahr === "winter" ? .55 : 1) : 0;
  if (k > .04) { const q = .5, c = leinwand(B * q, hoch * q), x = c.getContext("2d"), w = wuerfel(tagNr(st.d) * 7 + 5), links = g.x < B * .5, F = mix(h.schein, [255, 246, 214], .5); x.scale(q, q); x.globalCompositeOperation = "lighter"; for (let i = 0; i < 9; i++) { const s = i / 8, X = links ? B * (-.04 + s * .40 + w() * .03) : B * (1.04 - s * .40 - w() * .03), Y = wl - S * (st.held ? 150 : 300) * (1 - s * .75), r = links ? 1 : -1, len = wl + D * (.25 + w() * .45), dx = r * (len - Y) * (.42 + s * .1), b = S * (10 + w() * 26), G = x.createLinearGradient(X, Y, X + dx, len), a = .15 * k * (.5 + w() * .6); G.addColorStop(0, css(F, 0)); G.addColorStop(.18, css(F, a)); G.addColorStop(.7, css(F, a * .55)); G.addColorStop(1, css(F, 0)); x.fillStyle = G; x.beginPath(); x.moveTo(X - b * .3, Y); x.lineTo(X + b * .3, Y); x.lineTo(X + dx + b * 1.5, len); x.lineTo(X + dx - b * 1.5, len); x.fill(); }
    strahl = weichzeichnen(c, 3); }
  /* Morgennebel: weiche Schwaden über dem Waldrand und der hinteren Lichtung. Die Maske läuft nach allen Seiten aus, unten legt er sich auf das Gras, nirgends entsteht eine Kante */
  const feucht = { fruehling: .55, sommer: .4, herbst: 1, winter: .5 }[st.jahr], m = st.feste.includes("halloween") ? 1 : feucht * (h.h < h.mittag ? 1 - weich(8, 26, h.H) : .45 * (1 - weich(-2, 6, h.H))) * (.55 + .45 * weich(-12, -2, h.H));
  if (m > .06) { const c = leinwand(512, 128), x = c.getContext("2d"), w = wuerfel(9), F = mix(mix(h.farben[2], h.farben[1], .4), [255, 255, 255], .12 * h.tag); for (let i = 0; i < 34; i++) { const X = w() * 512, a = 60 + w() * 90, Y = 64 + (w() - .5) * 50; for (const v of [-512, 0, 512]) schatten(x, X + v, Y, a, 16 + w() * 20, .17, F.map(Math.round).join()); }
    const maske = leinwand(512, 128), y = maske.getContext("2d"), bilddaten = y.createImageData(512, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 512; i++) { const u = i / 511, v = j / 127; bilddaten.data[(j * 512 + i) * 4 + 3] = 255 * (.12 + .88 * weich(.02, .30, u) * weich(.98, .70, u)) * weich(0, .46, v) * weich(1, .50, v); } y.putImageData(bilddaten, 0, 0); nebel = { c, maske, l: leinwand(512, 128), k: m }; }
}
const tagNr = d => Math.floor(d / 864e5) % 1000;
function weichzeichnen(c, n) { for (let i = 0; i < n; i++) { const k = leinwand(c.width / 2, c.height / 2), x = k.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, k.width, k.height); c = k; } return c; }
/* Je Bild: Strahlen atmen, Nebel zieht. Beides liegt hinter den Tieren vorn und bleibt am Handy in der Landschaft */
function bild(c, t, st, B) {
  const { breit: W, hoch, wl, s: S } = st, D = hoch - wl; if (!B) t = 4000; glitzern(c, t, st);
  if (nebel) { const x = nebel.l.getContext("2d"); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, 512, 128); for (const [v, k, r] of [[90000, .8, 1], [61000, .6, -1]]) { const u = (t / v % 1) * 512, X = r > 0 ? -u : u - 512; x.globalAlpha = k; x.drawImage(nebel.c, X, 0); x.drawImage(nebel.c, X + 512, 0); } x.globalAlpha = 1; x.globalCompositeOperation = "destination-in"; x.drawImage(nebel.maske, 0, 0); c.save(); c.globalAlpha = Math.min(1, nebel.k * .95); c.imageSmoothingQuality = "high"; c.drawImage(nebel.l, 0, wl - 78 * S, W, 78 * S + D * .36); c.restore(); }
  if (strahl) { c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = .78 + .22 * Math.sin(t / 5200); c.drawImage(strahl, 0, 0, W, hoch); c.restore(); }
}
const weg = () => { strahl = nebel = null; };
/* Höhe eines Dings in Metern über seinem Fuß, so wie es auf dem Blatt steht */
const anker = id => { const f = blatt?.f[id]; return f && f[5] / f[6]; };

/* ---------- Wege der Tiere ---------- */
/* Gerechnet wird in der Bodenebene: quer in Bildpunkten, in die Tiefe TIEF je Bildpunkt */
const TIEF = 4, BREIT = { farn: .75, farn2: .9, busch: .8, hasel: .5, fichte3: .3, stein1: .85, stein2: .9, stubben: .9, liegend: 2.6 };
let feldvon = null, zuletztWeg = {};
/* Alles, was auf der Lichtung im Weg steht: Farne, Büsche, Steine, Stämme, der Tümpel. b: halbe Breite am Boden, t: halbe Tiefe in Bildpunkten */
function hindernisse(st) {
  if (feldvon?.st === st.lichtung) return feldvon.H; const W = st.lichtung, T = st.teich, H = [{ x: T.x, y: T.y, b: T.rx * 1.03, t: T.ry * 1.05, teich: 1 }], dazu = (o, b, k = .28) => H.push({ x: o.x, y: o.y, b, t: Math.max(2 * st.s, b * k) });
  for (const b of [...W.mitte, ...W.nah]) dazu(b, b.h * (BREIT[b.id] || .035)); for (const s of ["hinten", "vorn"]) for (const [id, a, r, h] of DINGE[s]) { if (st.held && id === "hasel") continue; const [x, y] = amUfer(st, a, r); dazu({ x, y }, h * T.m * BREIT[id]); }
  for (const p of window.SzPflanzen?.hohe?.(st) || []) dazu(p, p.h * .32); feldvon = { st: W, H, K: new Map() }; return H;
}
/* Abstand zum Hindernis: unter 1 stünde ein Tier der Länge l darin */
const drin = (h, x, y, l) => { const a = (x - h.x) / (h.b + l * .30), b = (y - h.y) / (h.t + l * .045 + 1); return Math.sqrt(a * a + b * b); };
/* Der nächste freie Platz neben Farn, Stein und Wasser */
function frei(st, x, y, l) { for (let n = 0; n < 6; n++) { const h = hindernisse(st).find(h => drin(h, x, y, l) < 1); if (!h) break; const q = Math.max(.05, drin(h, x, y, l)), dx = (x - h.x) || 1, dy = y - h.y; /* lieber nach vorn oder zur Seite heraus als dahinter */ x = h.x + dx / q * 1.04; y = h.y + dy / q * 1.04; }
  const gut = (x, y) => y > st.lichtung.kante(x) + 2 && y < st.boden(x) - 5 * st.s && !hindernisse(st).some(h => drin(h, x, y, l) < 1); if (gut(x, y)) return [x, y];
  /* zwischen zwei Farnen eingeklemmt oder aus der Lichtung geschoben: in wachsenden Ringen suchen */
  for (let d = 8; d < st.breit * .5; d += 8) for (let i = 0; i < 16; i++) { const a = (i & 1 ? -1 : 1) * (i + 1 >> 1) * Math.PI / 8 + (x < st.breit / 2 ? 0 : Math.PI), u = klemm(x + Math.cos(a) * d, st.breit * .1, st.breit * .9), v = y + Math.sin(a) * d / TIEF; if (gut(u, v)) return [u, v]; } return [x, y]; }
/* Weg von a nach b: sucht sich einen Bogen um alles herum und schlendert dabei, saat bestimmt, wo entlang. l(y): Länge des Tiers in Bildpunkten, blick: Richtung am Anfang (Bogenmaß, 0 rechts, π/2 zu uns).
   Liefert Punkte { x, y, phi } in gleichen Abständen der Bodenebene, eng: engster Bogen in Tierlängen */
function pfad(st, a, b, l, saat, blick) {
  const B = st.breit, D = st.hoch - st.wl, w = wuerfel(saat), lm = l((a[1] + b[1]) / 2), H = hindernisse(st).map(h => ({ ...h, k: Math.min(1, drin(h, ...a, l(a[1])) * .96, drin(h, ...b, l(b[1])) * .96) })), Z = H.filter(h => h.k > .05), innen = (x, y) => { const L = l(y); let d = 9; for (const h of Z) { if (Math.abs(x - h.x) > (h.b + L * .3) * 1.4 || Math.abs(y - h.y) > (h.t + L * .045 + 1) * 1.4) continue; const q = drin(h, x, y, L) / h.k; if (q < d) d = q; } return d; };
  const weit = Math.hypot(b[0] - a[0], (b[1] - a[1]) * TIEF), gerade = () => { const n = Math.ceil(weit / 10); for (let i = 1; i < n; i++) if (innen(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) < 1) return false; return true; }; let P = [a, b]; const kennung = [a, b, saat].join(), alt = zuletztWeg.k === kennung ? zuletztWeg.P : null;
  if (!alt && (weit > lm * 2.2 || !gerade())) {
    /* Raster über der Lichtung, billigster Weg. Hügel im Preis machen jeden Weg anders */
    const c = Math.max(11, B / 72), x0 = Math.min(-c, a[0], b[0]) - c, nx = Math.ceil((Math.max(B + c, a[0], b[0]) + c - x0) / c) + 1, y0 = st.wl, ny = Math.ceil(D * .92 * TIEF / c) + 1, X = i => x0 + i * c, Y = j => y0 + j * c / TIEF, zu = p => [klemm(Math.round((p[0] - x0) / c), 0, nx - 1), klemm(Math.round((p[1] - y0) * TIEF / c), 0, ny - 1)];
    const ph = Array.from({ length: 9 }, () => w() * 6.28), f = .7 + .5 * w(), preis = new Float32Array(nx * ny), berg = (x, z) => { x *= f / lm; z *= f / lm; return .5 + .5 * Math.sin(x * .9 + ph[0] + Math.sin(z * .5 + ph[1])) * Math.sin(z * .8 + ph[2] + Math.sin(x * .6 + ph[3])); };
    const kosten = k => { if (preis[k]) return preis[k]; const x = X(k % nx), y = Y(Math.floor(k / nx)), q = innen(x, y), ka = st.lichtung.kante(x) + D * .015, bo = st.boden(x) - 9 * st.s; return preis[k] = 1 + 2.6 * berg(x, y * TIEF) + (q < 1 ? 40 + 160 * (1 - q) : q < 1.35 ? 2.5 : 0) + (y < ka ? 14 : 0) + (y > bo ? 40 : 0); };
    const [ax, ay] = zu(a), [bx, by] = zu(b), S = ay * nx + ax, E = by * nx + bx, G = new Float32Array(nx * ny).fill(1e9), von = new Int32Array(nx * ny).fill(-1), Q = [[0, S]], rein = (p, k) => { let i = Q.length; Q.push(null); while (i) { const o = i - 1 >> 1; if (Q[o][0] <= p) break; Q[i] = Q[o]; i = o; } Q[i] = [p, k]; }, raus = () => { const t = Q[0], e = Q.pop(); if (Q.length) { let i = 0; for (;;) { let k = 2 * i + 1; if (k >= Q.length) break; if (k + 1 < Q.length && Q[k + 1][0] < Q[k][0]) k++; if (Q[k][0] >= e[0]) break; Q[i] = Q[k]; i = k; } Q[i] = e; } return t; };
    G[S] = 0; while (Q.length) { const [p, k] = raus(); if (k === E) break; const i = k % nx, j = (k - i) / nx, g = G[k]; if (p > g + Math.hypot(i - bx, j - by) * 1.001 + .01) continue; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const I = i + u, J = j + v; if (!u && !v || I < 0 || J < 0 || I >= nx || J >= ny) continue; const n = J * nx + I, s = g + (u && v ? 1.414 : 1) * (kosten(n) + kosten(k)) / 2; if (s < G[n]) { G[n] = s; von[n] = k; rein(s + Math.hypot(I - bx, J - by), n); } } }
    const L = []; for (let k = von[E]; k >= 0 && k !== S; k = von[k]) L.push([X(k % nx), Y(Math.floor(k / nx))]); P = [a, ...L.reverse(), b];
  }
  /* gleichmäßig teilen, weich ziehen, aus den Hindernissen schieben */
  const teile = (P, h) => { const O = [P[0]]; let rest = h; for (let i = 1; i < P.length; i++) { let [x, y] = P[i - 1]; const [u, v] = P[i]; let d = Math.hypot(u - x, (v - y) * TIEF); while (d >= rest) { const q = rest / d; x += (u - x) * q; y += (v - y) * q; O.push([x, y]); d -= rest; rest = h; } rest -= d; } const e = P.at(-1), z = O.at(-1); if (O.length > 1 && Math.hypot(e[0] - z[0], (e[1] - z[1]) * TIEF) < h * .5) O.pop(); O.push(e); return O; };
  const h0 = Math.max(3, lm * .07), h = Math.max(1.4, lm * .07); P = teile(P, h0); const zieh = n => { for (let k = 0; k < n; k++) { let v = P[0]; for (let i = 1; i < P.length - 1; i++) { const p = P[i], q = [(v[0] + 2 * p[0] + P[i + 1][0]) / 4, (v[1] + 2 * p[1] + P[i + 1][1]) / 4]; v = p; P[i] = q; } } }, schieb = (v = 1) => { for (let i = 1; i < P.length - 1; i++) { const [x, y] = P[i], L = l(y) * v; for (const o of Z) { if (Math.abs(x - o.x) > o.b + L * .3 || Math.abs(y - o.y) > o.t + L * .045 + 1) continue; const q = drin(o, x, y, L) / o.k; if (q < 1) P[i] = [o.x + (P[i][0] - o.x) / Math.max(q, .1), o.y + (P[i][1] - o.y) / Math.max(q, .1)]; } } };
  if (alt) P = alt; else { zieh(90); for (let i = 0; i < 4; i++) { schieb(); zieh(8); } P = teile(P, h); zuletztWeg = { k: kennung, P }; }
  /* Das Tier folgt dem Weg wie an einer kurzen Leine und dreht sich dabei nur so schnell, wie es ein Körper seiner Länge kann */
  const O = [], n = P.length, vor = Math.max(2, Math.round(lm * .55 / h)); let [x, y] = a, phi = blick ?? Math.atan2((P[Math.min(n - 1, vor)][1] - y) * TIEF, P[Math.min(n - 1, vor)][0] - x), i = 0, dr = 0; O.push({ x, y, phi });
  for (let k = 0; k < n * 2 + 60; k++) { while (i < n - 1 && Math.hypot(P[i][0] - x, (P[i][1] - y) * TIEF) < vor * h) i++; const [u, v] = P[i], d = Math.hypot(b[0] - x, (b[1] - y) * TIEF); if (i === n - 1 && d < h * 1.2) break; const rund = z => z - 6.28318 * Math.round(z / 6.28318), e = rund(Math.atan2((v - y) * TIEF, u - x) - phi), max = h / l(y) / .42; if (i === n - 1 && d < lm * .8 && Math.abs(e) > 1.3) break; dr += (klemm(e * .30, -max, max) - dr) * .35; phi += dr; x += Math.cos(phi) * h; y += Math.sin(phi) * h / TIEF; O.push({ x, y, phi }); }
  /* genau ankommen: Der kleine Rest verteilt sich über das letzte Stück */
  const z = O.at(-1), ex = b[0] - z.x, ey = b[1] - z.y, m = Math.min(O.length - 1, Math.ceil(lm * 2.5 / h)); for (let k = 0; k < m; k++) { const q = 1 - k / m, g = q * q * (3 - 2 * q), p = O[O.length - 1 - k]; p.x += ex * g; p.y += ey * g; }
  /* Hat es in der Kurve doch etwas gestreift, rückt der Weg dort noch einmal heraus. Danach stimmen die Richtungen neu */
  P = O.map(p => [p.x, p.y]); if (O.some(p => innen(p.x, p.y) < .97)) { for (let i = 0; i < 6; i++) { schieb(); zieh(3); } schieb(); for (let i = 0; i < 3; i++) { schieb(.1); zieh(1); } schieb(.1);
    /* Spitzkehren, die beim Schieben entstanden sind, fallen weg */
    for (let k = 0; k < 4; k++) P = P.filter((p, i) => !i || i === P.length - 1 || (p[0] - P[i - 1][0]) * (P[i + 1][0] - p[0]) + (p[1] - P[i - 1][1]) * (P[i + 1][1] - p[1]) * TIEF * TIEF > 0); P = teile(P, h); }
  { const N = P.length, p0 = O[0].phi; O.length = N; O[0] = { phi: p0 }; const W = P.map((p, i) => { const u = P[Math.max(0, i - 3)], v = P[Math.min(N - 1, i + 3)]; return Math.atan2((v[1] - u[1]) * TIEF, v[0] - u[0]); }); let ph = O[0].phi; for (let i = 0; i < N; i++) { const e = W[i] - ph, d = e - 6.28318 * Math.round(e / 6.28318); ph += i < 5 ? d * i / 5 : klemm(d, -.7, .7); O[i] = { x: P[i][0], y: P[i][1], phi: ph }; } }
  return { P: O, h };
}
/* So groß steht ein Ding auf dem Blatt: links, rechts, hoch als Vielfache seiner Höhe */
const umriss = b => { const f = blatt?.f[b.id]; if (!f) return [.5, .5, 1]; const l = f[4] / f[5], r = (f[2] - f[4]) / f[5]; return b.um ? [r, l, 1] : [l, r, 1]; };
/* Auf einer Ebene stehen Dinge in verschiedener Tiefe. Über das Tier (Kasten x, o, w breit bis u, Fuß y) legt sich nur, was näher ist: Hinter einem Farn läuft es vorbei, vor ihm auch.
   Liefert false für Ebenen ohne einzelne Dinge, dann liegt die ganze Ebene davor */
function vorTier(c, st, e, x, o, w, u, y) {
  const W = st.lichtung, L = e.fuss === W.fuss ? W.mitte : e.fuss === W.fussNah ? W.nah : null; if (!L) return false; let n = 0; c.save(); c.beginPath();
  for (const b of L) { if (b.y <= y) continue; const [l, r] = umriss(b), h = b.h, a = b.x - l * h, z = b.x + r * h, f = b.y + 8 * st.s; if (z < x || a > x + w || b.y - h > u || f < o) continue; n++;
    if (b.ding && b.id !== "fichte3") c.rect(a, b.y - h * 1.02, z - a, f - b.y + h * 1.02); else if (/^fichte/.test(b.id)) { c.moveTo(b.x, b.y - h * 1.05); c.lineTo(z + 3, b.y - h * .06); c.lineTo(b.x + h * .08, f); c.lineTo(b.x - h * .08, f); c.lineTo(a - 3, b.y - h * .06); c.closePath(); } else { c.rect(a, b.y - h * 1.02, z - a, h * .80); c.rect(b.x - h * .055, b.y - h * .3, h * .11, f - b.y + h * .3); } }
  if (n) { c.clip(); const q = e.c.width / st.breit, a = Math.max(o, e.y), b = Math.min(u, e.y + e.h); if (b > a) c.drawImage(e.c, x * q, (a - e.y) * q, w * q, (b - a) * q, x, a, w, b - a); } c.restore(); return true;
}
/* Ein Tier hinter dem, was näher ist: Es kommt erst allein auf eine eigene Fläche, dort wird weggenommen, was davor steht, dann liegt es auf der Landschaft.
   Die Landschaft selbst wird nie ein zweites Mal gemalt, denn über ihr liegen schon Nebel und Strahlen: Ein neuer Ausschnitt stünde als dunkler Kasten darin.
   tier(x) malt und liefert den Kasten { x0, y0, x1, y1 } (ohne: alles), davor(x, Kasten) malt, was näher ist */
let allein = null;
function hinter(c, tier, davor) {
  const x = allein ||= leinwand(1, 1).getContext("2d"), l = x.canvas, { width: b, height: h } = c.canvas; if (l.width !== b || l.height !== h) { l.width = b; l.height = h; }
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, b, h); const t = c.getTransform(); x.setTransform(t); const k = tier(x); if (davor) { x.globalAlpha = 1; x.globalCompositeOperation = "destination-out"; davor(x, k); }
  let x0 = 0, y0 = 0, x1 = b, y1 = h; if (k) { const r = 40 + (k.x1 - k.x0) + (k.y1 - k.y0); x0 = Math.max(0, Math.floor((k.x0 - r) * t.a + t.e)); y0 = Math.max(0, Math.floor((k.y0 - r) * t.d + t.f)); x1 = Math.min(b, Math.ceil((k.x1 + r) * t.a + t.e)); y1 = Math.min(h, Math.ceil((k.y1 + r) * t.d + t.f)); }
  if (x1 <= x0 || y1 <= y0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.drawImage(l, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0); c.restore();
}
/* Für Vögel zu Fuß: die Ecken eines Wegs außen herum, null heißt, geradeaus ist frei. Kleine Vögel dürfen unter die Wedel, nur nicht mitten hindurch */
function ecken(st, a, b, l) {
  const H = hindernisse(st), klar = (p, q) => { const n = Math.ceil(Math.hypot(q[0] - p[0], (q[1] - p[1]) * TIEF) / 9), k = H.map(h => Math.min(.97, drin(h, ...a, l) * .96, drin(h, ...b, l) * .96)); for (let i = 1; i < n; i++) for (let j = 0; j < H.length; j++) if (drin(H[j], p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, l) < k[j]) return false; return true; }; if (klar(a, b)) return null;
  const P = pfad(st, a, b, () => l, 1 + Math.abs(Math.round(a[0] * 31 + b[0] * 17 + b[1]))).P.map(p => [p.x, p.y]), L = []; let i = 0; while (i < P.length - 1) { let k = Math.min(P.length - 1, i + 1); for (let j = P.length - 1; j > i + 1; j -= Math.max(1, Math.floor(P.length / 40))) if (klar(P[i], P[j])) { k = j; break; } L.push(P[k]); i = k; } return L.filter((p, i) => i === L.length - 1 || Math.abs(p[0] - (L[i - 1] || a)[0]) > 5);
}
return { NAH, TIEF, pfad, ecken, vorTier, hinter, drin, frei, hindernisse, umriss, anker, baum, da: () => !!blatt, bilder, ebenen, wasser, merken, fertig, bild, weg };
})();
