/* Wald der Startseite: eine Lichtung im Mischwald. Ferne Rücken, Waldrand mit einer Lücke, Lichtung, Baumgruppen, vorn der Hang mit Totholz und Farn.
   Lage aller Bäume und Dinge: SzGrund.wald (szene-grund.js), damit die Flächen beim Laden stimmen. Die Bäume sind vorgebacken (tools/baeume, bilder/wald), hier werden sie
   zu Ebenen zusammengesetzt. Licht, Dunst und Nacht rechnet land() in szene.js wie bei den anderen Landschaften.
   Tiere verschwinden hinter Ebenen mit fuss: st.schichten = [{ c, y, h, fuss }], fuss = Bodenhöhe der Baumgruppen */
window.SzWald = (() => {
"use strict";
/* Totholz groß, fürs Heranzoomen (tools/baeume/nah.js) */
const NAH = /*NAH*/{"stubben-sommer":[883,993,1500],"liegend-sommer":[3175,1255,1200],"stubben-winter":[883,908,1500],"liegend-winter":[3157,1250,1200]}/**/;
const { rgb, mix, css, klemm, weich, wuerfel, leinwand, fbm, rausch } = Szene, { KLEID, HUEGEL, wald: ORT } = SzGrund;
const BLATT = /*BLATT*/{"fruehling":{"g":[2000,2484],"f":{"buche1":[2,2,584,1089,293.5,1057.6,40],"buche2":[345,1095,555,840,292.3,814.5,38],"eiche":[958,2,747,928,389.3,897,40],"birke":[904,1095,365,789,188.6,770.2,40],"fichte1":[590,2,364,1059,179.7,1021.2,40],"fichte2":[1273,1095,309,779,160.2,739.3,40],"fichte3":[2,1991,211,355,103.1,305.5,56],"kiefer":[2,1095,339,892,196.3,870.8,38],"hasel":[217,1991,428,325,197.5,305.1,70],"busch":[649,1991,339,195,175.9,157.4,90],"farn":[218,2350,243,122,123.6,104.8,130],"farn2":[648,2350,177,78,99.6,65.4,130],"stubben":[2,2350,212,132,105.3,117.9,170],"liegend":[1285,1991,590,135,294.9,120.5,110],"stein1":[992,1991,289,187,150.1,169.8,150],"stein2":[465,2350,179,115,83.5,100.6,150],"hochsitz":[1586,1095,208,373,64.9,361.3,64]},"s":"a98444"},"sommer":{"g":[2000,2473],"f":{"buche1":[2,2,587,1118,324,1087.2,40],"buche2":[345,1124,501,830,259.4,804.3,38],"eiche":[961,2,788,911,379,875.7,40],"birke":[850,1124,394,804,191.3,784.2,40],"fichte1":[593,2,364,1059,179.7,1021.2,40],"fichte2":[1248,1124,309,779,160.2,739.3,40],"fichte3":[1773,1124,211,355,103.1,305.5,56],"kiefer":[2,1124,339,892,196.3,870.8,38],"hasel":[2,2020,428,325,197.5,305.1,70],"busch":[434,2020,339,195,175.9,157.4,90],"farn":[2,2349,243,122,123.6,104.8,130],"farn2":[432,2349,177,78,99.6,65.4,130],"stubben":[1664,2020,212,132,105.3,117.9,170],"liegend":[1070,2020,590,135,294.9,120.5,110],"stein1":[777,2020,289,187,150.1,169.8,150],"stein2":[249,2349,179,115,83.5,100.6,150],"hochsitz":[1561,1124,208,373,64.9,361.3,64]},"s":"c6895e"},"herbst":{"g":[2000,2473],"f":{"buche1":[2,2,587,1118,324,1087.2,40],"buche2":[345,1124,501,830,259.4,804.3,38],"eiche":[961,2,788,911,379,875.7,40],"birke":[850,1124,394,804,191.3,784.2,40],"fichte1":[593,2,364,1059,179.7,1021.2,40],"fichte2":[1248,1124,309,779,160.2,739.3,40],"fichte3":[1773,1124,211,355,103.1,305.5,56],"kiefer":[2,1124,339,892,196.3,870.8,38],"hasel":[2,2020,428,325,197.5,305.1,70],"busch":[434,2020,339,195,175.9,157.4,90],"farn":[2,2349,243,122,123.6,104.8,130],"farn2":[432,2349,177,78,99.6,65.4,130],"stubben":[1664,2020,212,132,105.3,117.9,170],"liegend":[1070,2020,590,135,294.9,120.5,110],"stein1":[777,2020,289,187,150.1,169.8,150],"stein2":[249,2349,179,115,83.5,100.6,150],"hochsitz":[1561,1124,208,373,64.9,361.3,64]},"s":"d07a66"},"winter":{"g":[2000,2077],"f":{"buche1":[368,2,592,1052,337.9,1021.4,40],"buche2":[2,1064,419,828,191.9,801.4,38],"eiche":[964,2,657,902,356.5,864.2,40],"birke":[738,1064,362,783,188.6,760.8,40],"fichte1":[2,2,362,1058,177.8,1022.2,40],"fichte2":[425,1064,309,786,148.2,738.9,40],"fichte3":[1316,1064,227,360,107.9,306.1,56],"kiefer":[1625,2,362,898,183,879.7,38],"hasel":[1547,1064,402,303,208.7,279.3,70],"busch":[288,1896,277,158,128.4,138.2,90],"stubben":[1162,1896,212,123,105.3,109,170],"liegend":[569,1896,589,135,294.9,120.8,110],"stein1":[2,1896,282,179,150.1,161.8,150],"stein2":[1378,1896,179,106,83.5,91.8,150],"hochsitz":[1104,1064,208,375,64.9,363.1,64]},"s":"868146"}}/**/;

/* ---------- Bilder: nur die Jahreszeit von heute, am Handy halb so groß ---------- */
const geholt = new Map(); let blatt = null;
function bilder(st, dpr, dann) {
  const j = st.jahr, B = BLATT[j], klein = st.breit * dpr < 1300, n = j + (klein ? "-k" : ""), da = geholt.get(n); if (!B) return true; if (da) { blatt = da.img ? da : null; return da.fertig; }
  const img = new Image(), e = { img: null, fertig: false, q: klein ? .5 : 1, f: B.f }; geholt.set(n, e); const zu = ok => { if (e.fertig) return; e.fertig = true; e.img = ok ? img : null; if (!ok) setTimeout(() => geholt.delete(n), 60000); dann(); }; img.src = `bilder/wald/${n}.webp?${B.s}`; img.decode().then(() => zu(true), () => zu(false)); setTimeout(() => zu(false), 15000); return false;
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
  /* vorn: Hang mit Gras, Laub, Stubben, Stamm und Farn */
  { const vh = Math.ceil(Math.max(D + 120 * S, window.SzHoehle ? hoch - (SzHoehle.lage(st).y - SzHoehle.lage(st).k * 4.95) : 0)), [c, x] = neu(vh), w = wuerfel(91), o = hoch - vh; x.translate(0, -o); const u = st.boden; x.beginPath(); x.moveTo(-5, hoch); for (let i = -5; i <= B + 6; i += 5) x.lineTo(i, u(i)); x.lineTo(B + 5, hoch); x.closePath(); const G = x.createLinearGradient(0, hoch - D * .85, 0, hoch); G.addColorStop(0, css(mix(bo, wi ? [255, 255, 255] : [110, 122, 66], .16))); G.addColorStop(1, css(mix(bo, wi ? [196, 210, 228] : [38, 54, 42], wi ? .5 : .5))); x.fillStyle = G; x.fill();
    x.save(); x.clip(); streu(x, st, w, K, i => [w() * B, y => y, 0], B * 1.1, true); x.restore(); yield; const Y = (a, t) => u(a) + 3 * S + (hoch - u(a)) * t;
    x.lineCap = "round"; const halme = (n, von, bis) => { for (let i = 0; i < n; i++) { const a = w() * B, t = von + (bis - von) * w(), y = Y(a, t), l = S * (6 + w() * 13) * (.7 + t * .6), k = (w() - .45) * l * .8; if (fbm(a / S / 60, t * 3 + 2, 2) < .34 + w() * .2) continue; x.strokeStyle = css(mix(mix(bo, rgb(K.halm), w()), w() > .52 ? [246, 240, 200] : [36, 54, 40], w() * .42), .9); x.lineWidth = .7 + w() * .8; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + k * .2, y - l * .6, a + k, y - l); x.stroke(); } };
    halme(B * (wi ? .10 : .8), 0, .35); yield; for (const b of W.vorn) { schatten(x, b.x + b.h * .2, b.y, b.h * (b.id === "liegend" ? 3.2 : .8), b.h * .16 + 3 * S, wi ? .3 : .45, wi ? "70,92,128" : "20,34,26"); baum(x, b, w); saum(x, b.x, b.y, b.h * (b.id === "liegend" ? 5.4 : 1.1), S, K, w, wi ? 4 : b.id === "liegend" ? 46 : 14); }
    /* Spechtbaum ganz vorn am Rand */
    let ohne, fuss2; if (window.SzHoehle) { const P = SzHoehle.lage(st), y = P.y - .10 * P.k; fuss2 = z => { if (!held) saum(z, P.x, y + P.k * .05, P.k * .75, S * 1.7, K, wuerfel(93), wi ? 8 : 60); };
      { const X = Math.max(0, Math.floor(P.x - 1.2 * P.k)), b = B - X, q = c.width / B, k = document.createElement("canvas"); k.width = Math.ceil(b * q); k.height = c.height; const z = k.getContext("2d"); z.drawImage(c, -X * q, 0); z.setTransform(q, 0, 0, q, -X * q, -o * q); fuss2(z); ohne = { c: k, x: X, b }; }
      if (!held) schatten(x, P.x + P.k * .3, y, P.k * .9, P.k * .10, wi ? .3 : .5, wi ? "70,92,128" : "20,34,26"); SzHoehle.male(x, st); fuss2(x); } yield; halme(B * (wi ? .10 : 1.1), .3, 1);
    L.push({ c, h: vh, dunst: [0, 0], tiefe: 1, vorn: true, ohne, fuss2 }); }
  return L;
}
/* Laub am Boden: ein Tupfer je Blatt */
const LAUB = { fruehling: ["#a98d63", "#8f7450", "#c0a679"], sommer: ["#a08a5c", "#86724c", "#b6a36f"], herbst: ["#c8762e", "#b4572d", "#dba548", "#93502c", "#c99440"], winter: ["#c5b49c", "#a8977f"] };
function streu(x, st, w, K, ort, n, vorn) {
  const { jahr, s: S, breit: B, hoch } = st, F = LAUB[jahr].map(rgb); n *= { fruehling: .5, sommer: .3, herbst: 1.5, winter: .03 }[jahr];
  for (let i = 0; i < n; i++) { const a = w() * B, rand = Math.abs(a / B - .5) * 2; if (w() > .25 + rand * .9) continue; const o = st.boden(a), t = w(), y = o + 4 * S + (hoch - o) * t, g = S * (1.3 + 1.5 * t) * (.7 + w() * .6); x.save(); x.translate(a, y); x.rotate(w() * 6); x.scale(1, .5 + w() * .3); x.fillStyle = css(mix(F[Math.floor(w() * F.length)], [60, 46, 30], w() * .4), .9); x.beginPath(); x.moveTo(-g, 0); x.quadraticCurveTo(0, -g, g, 0); x.quadraticCurveTo(0, g, -g, 0); x.fill(); x.restore(); }
}
/* Die Lichtung: Gras in der Mitte, zum Waldrand hin Laubstreu und Schatten, ein heller Fleck, wo die Sonne hinkommt */
function* boden(st, neu, K, wi) {
  const { breit: B, hoch, wl, s: S, jahr } = st, W = st.lichtung, D = hoch - wl, o = Math.floor(wl - 2), hh = hoch - o, [c, x] = neu(hh), w = wuerfel(133), bo = rgb(K.boden), fern = mix(bo, wi ? [214, 226, 240] : [200, 206, 146], .38), nah = mix(bo, wi ? [205, 218, 234] : rgb(K.halm), .3), N = 7; x.translate(0, -o);
  x.beginPath(); x.moveTo(-5, hoch); for (let i = -5; i <= B + 6; i += 5) x.lineTo(i, W.kante(i) - 1); x.lineTo(B + 6, hoch); x.closePath(); x.save(); x.clip(); x.fillStyle = css(fern); x.fillRect(0, o, B, hh);
  for (let i = 1; i < N; i++) { const t = i / (N - 1), y0 = wl + D * t ** 1.6 * .92, f = mix(mix(fern, nah, t), i % 2 ? [255, 246, 205] : [52, 76, 54], wi ? .03 : .07), a = S * (2.5 + 9 * t), G = x.createLinearGradient(0, y0 - a, 0, y0 + D * .3); G.addColorStop(0, css(mix(f, [255, 250, 215], .14))); G.addColorStop(1, css(f)); x.fillStyle = G; x.beginPath(); x.moveTo(-5, hoch); for (let u = -5; u <= B + 8; u += 8) x.lineTo(u, y0 - a * (fbm(u / S / (90 + 240 * t) + i * 5.3, i * 3.1, 3) * 2 - .9)); x.lineTo(B + 8, hoch); x.fill(); } yield;
  /* Flecken: höheres, helleres und saftigeres Gras wechseln sich ab, damit die Fläche nicht glatt wirkt */
  for (let i = 0; i < 150; i++) { const t = w() ** 1.2, X = w() * B, Y = wl + D * (.05 + .95 * t), a = S * (22 + 95 * t) * (.6 + w() * .8), f = w() < .45 ? [62, 92, 50] : w() < .6 ? [226, 222, 150] : rgb(K.halm); schatten(x, X, Y, a, a * (.09 + .10 * t), wi ? .05 : .17, f.map(Math.round).join()); } yield;
  /* Waldboden unter den Bäumen */
  const erde = wi ? [206, 218, 234] : jahr === "herbst" ? [158, 110, 58] : [122, 108, 68]; for (const [u, a, k] of [[-.03, .27, .75], [1.03, .27, .75], [.12, .14, .35], [.88, .14, .35]]) schatten(x, B * u, wl + D * .16, B * a, D * .46, k * (wi ? .5 : 1), erde.join()); for (let i = 0; i < B; i += 14 * S) schatten(x, i, W.kante(i), 26 * S, (4 + 5 * W.offen(i / B)) * S, wi ? .12 : .30, wi ? "90,112,148" : "28,42,30");
  yield; const n = Math.min(9000, B * 5) * (wi ? .10 : 1); x.lineCap = "round"; for (let i = 0; i < n; i++) { const t = i / n, a = w() * B, y = wl + 4 * S + D * t ** 1.5, l = S * (1.4 + 10 * t ** 1.3) * (.6 + w() * .8), rand = W.offen(a / B); if (y < W.kante(a) + 2 || fbm(a / S / 46, y / S / 9 + 4, 2) < .28 + w() * .25 + .2 * rand ** 2 * (1 - t)) continue; x.strokeStyle = css(mix(rgb(K.halm), w() > .52 ? [246, 240, 196] : [46, 72, 48], w() * .55), .32 + .4 * t); x.lineWidth = .5 + t * .8; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + l * .05, y - l * .6, a + (w() - .45) * l * .7, y - l); x.stroke(); if (i % 260 === 0) yield; }
  /* Grasbüschel */
  if (!wi) for (let i = 0; i < B * .16; i++) { const t = w(), a = w() * B, y = wl + D * (.06 + .94 * t ** 1.2); if (y < W.kante(a) + 3 || fbm(a / S / 70 + 5, y / S / 16, 2) < .46) continue; saum(x, a, y, S * (3 + 9 * t), S * (.45 + 1.15 * t), K, w, 7); if (i % 40 === 0) yield; }
  /* Bett des Bachs: feuchtes, ausgewaschenes Ufer. Wasser, Steine und Ufergras kommen in wasser() dazu */
  { const e = wi ? [186, 200, 222] : jahr === "herbst" ? [104, 84, 54] : [92, 90, 56]; for (const [q, z, a] of [[.34, 2, .10], [.20, 1.6, .16], [.09, 1.2, .34], [.035, 1, .6]]) { x.fillStyle = css(mix(e, bo, a > .3 ? .05 : .35), wi ? a * .7 : a); pfad(x, uferlinie(st, q * ORT.meter(st, wl + D * .5), z)); x.fill(); } }
  yield;
  /* Laub, das hinausgeweht ist */
  const F = LAUB[jahr].map(rgb), m = B * { fruehling: .5, sommer: .25, herbst: 1.7, winter: .02 }[jahr]; for (let i = 0; i < m; i++) { const a = w() * B, t = w() ** 1.3, y = wl + 5 * S + D * t; if (w() > .12 + W.offen(a / B) ** 1.5) continue; const g = S * (.6 + 1.9 * t); x.fillStyle = css(mix(F[Math.floor(w() * F.length)], [70, 54, 34], w() * .35), .8); x.beginPath(); x.ellipse(a, y, g, g * .45, w() - .5, 0, 7); x.fill(); } yield;
  /* Schattenwurf der Gruppen (Sonne von links) und Sonnenfleck */
  if (!wi) { for (const [u, t, a, b, k] of [[.10, .30, .20, .10, .34], [.20, .42, .12, .06, .26], [.02, .52, .16, .10, .30], [.93, .34, .14, .09, .32], [1.0, .55, .12, .1, .28], [.30, .24, .07, .035, .16]]) schatten(x, B * u, wl + D * t, B * a, D * b, k, "24,44,32"); }
  x.globalCompositeOperation = "soft-light"; schatten(x, B * .50, wl + D * .34, B * .30, D * .36, wi ? .4 : .75, "255,244,190"); x.globalCompositeOperation = "source-over"; x.restore(); return { c, h: hh, y: o, dunst: [.16, 0], tiefe: .85, grund: true };
}

/* ---------- Bach ---------- */
/* Umriss, rand Bildpunkte breiter als das Wasser, z wie unruhig: grobe Buchten, darauf feine Zacken der Grasnarbe. seite -1 oder 1 liefert nur dieses Ufer */
const bucht = (st, y, v) => { const m = ORT.meter(st, y), q = y / m; return m * (.20 * (rausch(q * 2.1 * 1.7 + 9, 61 + v * 6) - .5) + .11 * (rausch(q * 9, 67 + v * 6) - .5) + .05 * (rausch(q * 26, 73 + v * 6) - .5)); };
const uferlinie = (st, rand, z = 1, seite) => { const P = [], R = [], { von, bis } = st.bach, v0 = von - rand * .3, sch = Math.max(.6, st.s * .8); for (let y = v0; y <= bis + 3; y += sch) { const b = st.bach(Math.max(y, von)), e = klemm((y - v0) / (6 * st.s)) ** .5, w = b.b / 2 + rand; P.push([b.x - (w + z * bucht(st, y, -1)) * e, y]); R.push([b.x + (w + z * bucht(st, y, 1)) * e, y]); } return seite ? seite < 0 ? P : R : [...P, ...R.reverse()]; };
const pfad = (c, P, offen) => { c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (!offen) c.closePath(); };
/* Wasser: hinten flach gesehen, dort spiegelt es den Waldrand und den Himmel. Vorn schaut man hinein: Kiesgrund, darüber ein Schimmer Himmel. Dazu Kiesbänke in den Innenbögen, Steine und Seggen */
function wasser(c, st) {
  const { h, jahr, s: S } = st, K = KLEID[jahr], wi = jahr === "winter", li = st.ton.L, w = wuerfel(211), L = f => f.map((v, i) => v * Math.min(1, li[i] * .95 + .02)), himmel = mix(h.farben[0], h.farben[1], .45), baum = L(mix(rgb(TIEFE[jahr]), rgb(K.nadel[0]), .4)), { von, bis } = st.bach, H = bis - von, grund = L(wi ? [104, 110, 116] : [128, 116, 84]), m = y => ORT.meter(st, y);
  const kiesel = (x, y, g, a = 1) => { const k = 104 + w() * 78, F = L([k, k * (.94 + w() * .05), k * (.80 + w() * .12)]); c.globalAlpha = a; c.fillStyle = css(mix(F, [18, 22, 20], .55)); c.beginPath(); c.ellipse(x + g * .12, y + g * .16, g, g * .5, 0, 0, 7); c.fill(); c.fillStyle = css(F); c.beginPath(); c.ellipse(x, y, g, g * .52, (w() - .5) * .3, 0, 7); c.fill(); c.globalAlpha = 1; };
  /* Kiesbänke: innen im Bogen fällt das Ufer flach ab */
  const bank = []; for (let y = von + H * .12; y < bis; y += Math.max(.5, m(y) * .008)) { const e = m(y) * .4, b = st.bach(y), k = (st.bach(Math.max(von, y - e)).x + st.bach(Math.min(bis, y + e)).x) / 2 - b.x, v = Math.sign(k), q = klemm(Math.abs(k) / (m(y) * .10)); if (q > .25 && w() < q) bank.push([y, b.x + v * (b.b * .5 + bucht(st, y, v) + (w() ** 1.5 * .30 - .10) * m(y) * q), m(y) * (.012 + .03 * w() ** 2)]); }
  if (!wi) for (const [y, x, g] of bank) kiesel(x, y, g, .9);
  c.save(); pfad(c, uferlinie(st, 0)); c.clip();
  { const G = c.createLinearGradient(0, von, 0, bis); G.addColorStop(0, css(mix(baum, himmel, .62))); G.addColorStop(.35, css(mix(mix(baum, himmel, .70), grund, .16))); G.addColorStop(1, css(mix(mix(baum, himmel, .62), grund, .42))); c.fillStyle = G; c.fillRect(0, von - 6, st.breit, H + 14); }
  /* Grund: Kiesel, nach hinten verschwinden sie unter der Spiegelung */
  for (let i = 0; i < 420; i++) { const q = .22 + .78 * w(), y = von + H * q, b = st.bach(y); kiesel(b.x + (w() - .5) * b.b * 1.1, y, m(y) * (.012 + .034 * w() ** 2), .34 * weich(.2, .7, q)); }
  /* Spiegelung: Himmel in der Mitte, dunkler Wald zum Rand, beides in liegenden Flecken */
  for (let i = 0; i < 150; i++) { const q = w(), y = von + H * q, b = st.bach(y), d = w() < .34, l = b.b * (.08 + .26 * w()), o = d ? (w() < .5 ? -1 : 1) * (.25 + .3 * w()) : (w() - .5) * .62, g = Math.max(.5, m(y) * (.010 + .022 * w())), G = c.createRadialGradient(0, 0, 0, 0, 0, l); c.save(); c.translate(b.x + o * b.b, y); c.scale(1, g / l); const f = d ? baum : mix(himmel, [255, 255, 255], .38 * (1 - h.nacht)), a = d ? .26 : .60 - .16 * q; G.addColorStop(0, css(f, a)); G.addColorStop(.6, css(f, a * .7)); G.addColorStop(1, css(f, 0)); c.fillStyle = G; c.fillRect(-l, -l, l * 2, l * 2); c.restore(); }
  /* Schatten der Böschung: links (zur Sonne hin) breit, rechts schmal */
  c.lineJoin = "round"; for (const [v, liste] of [[-1, [[.30, .12], [.17, .16], [.06, .34]]], [1, [[.12, .10], [.04, .26]]]]) { const U = uferlinie(st, 0, 1, v); for (const [b, a] of liste) { c.strokeStyle = css(L(wi ? [84, 104, 136] : [30, 34, 20]), a); c.lineCap = "butt"; for (let i = 0; i < U.length - 4; i += 4) { c.lineWidth = b * m(U[i][1]) * 1.3; c.beginPath(); c.moveTo(...U[i]); for (let k = 1; k < 5 && U[i + k]; k++) c.lineTo(...U[i + k]); c.stroke(); } } }
  c.restore();
  if (wi) { c.save(); c.strokeStyle = css(L([240, 246, 253]), .95); c.lineJoin = "round"; for (const v of [-1, 1]) { const U = uferlinie(st, .4 * S, 1, v); for (let i = 0; i < U.length - 4; i += 3) { c.lineWidth = m(U[i][1]) * .055; c.beginPath(); c.moveTo(...U[i]); for (let k = 1; k < 5 && U[i + k]; k++) c.lineTo(...U[i + k]); c.stroke(); } } c.restore(); }
  /* Steine, im Wasser mit heller Bugwelle */
  const stein = (x, y, g, nass) => { const k = 96 + w() * 62, F = L([k, k * .98, k * .92]); c.fillStyle = css(L([24, 30, 24]), .35); c.beginPath(); c.ellipse(x + g * .15, y + g * .18, g * 1.15, g * .45, 0, 0, 7); c.fill(); const V = c.createLinearGradient(x - g * .5, y - g * .7, x + g * .5, y + g * .3); V.addColorStop(0, css(mix(F, [255, 252, 240], .28 * (1 - h.nacht)))); V.addColorStop(1, css(mix(F, [20, 26, 24], .5))); c.fillStyle = V; c.beginPath(); c.moveTo(x - g, y + g * .12); c.bezierCurveTo(x - g * .95, y - g * .5, x - g * .3, y - g * .72, x + g * .15, y - g * .62); c.bezierCurveTo(x + g * .8, y - g * .5, x + g, y - g * .1, x + g * .95, y + g * .14); c.quadraticCurveTo(x, y + g * .42, x - g, y + g * .12); c.fill();
    if (wi || w() < .6) { c.fillStyle = css(L(wi ? [246, 250, 255] : [98, 122, 66]), wi ? .95 : .6); c.beginPath(); c.ellipse(x - g * .05, y - g * .5, g * .6, g * .17, -.05, 0, 7); c.fill(); }
    if (nass) { c.strokeStyle = css(L([232, 240, 242]), .55); c.lineWidth = Math.max(.5, g * .08); c.beginPath(); c.moveTo(x - g * 1.3, y + g * .42); c.quadraticCurveTo(x - g * 1.1, y + g * .1, x - g * .95, y + g * .12); c.quadraticCurveTo(x, y + g * .48, x + g, y + g * .14); c.quadraticCurveTo(x + g * 1.2, y + g * .16, x + g * 1.45, y + g * .5); c.stroke(); } };
  const halm = (x, y, l, neig = (w() - .5) * .9, breit = .07) => { const f = L(mix(mix(rgb(K.boden), rgb(K.halm), w()), w() > .55 ? [226, 232, 170] : [38, 64, 40], .12 + w() * .42)); c.strokeStyle = css(f, .95); c.lineWidth = Math.max(.55, l * breit); c.beginPath(); c.moveTo(x, y + 1); c.quadraticCurveTo(x + neig * l * .15, y - l * .75, x + neig * l, y - l * (1 - Math.abs(neig) * .45)); c.stroke(); };
  /* Segge: Horst aus langen, überhängenden Halmen */
  const segge = (x, y, l) => { schatten(c, x, y, l * .6, l * .16, .3, "16,26,16"); for (let i = 0; i < 26; i++) halm(x + (w() - .5) * l * .34, y + (w() - .5) * l * .08, l * (.55 + w() * .5), (w() - .5) * 1.7, .035); };
  c.save(); c.lineCap = "round"; const Z = [];
  for (let y = von + 1; y < bis; y += Math.max(.35, m(y) * .009)) for (const v of [-1, 1]) { const b = st.bach(y), M = m(y), n = rausch(y / M * 2.3 + v * 7, 71), x = b.x + v * (b.b * .5 + bucht(st, y, v)); if (w() < (wi ? .06 : .9) * weich(.22, .6, n)) Z.push([y, () => halm(x + v * (w() * 1.7 - .3) * M * .07, y + 1, M * (.07 + w() * .17) * (.5 + n * .8))]); if (n > .66 && w() < .016 && !wi) Z.push([y, () => segge(x + v * M * .06, y, M * (.34 + .2 * w()))]); if (w() < .018 && n < .5) Z.push([y, () => stein(x + v * M * .02, y, M * (.05 + .09 * w() ** 2))]); }
  for (const [q, u, g] of [[.34, .12, .08], [.52, -.2, .10], [.55, .06, .06], [.70, .22, .13], [.735, .06, .07], [.88, -.26, .11]]) { const y = von + H * q, b = st.bach(y); Z.push([y, () => stein(b.x + u * b.b, y, m(y) * g, true)]); }
  Z.sort((a, b) => a[0] - b[0]).forEach(z => z[1]()); c.restore();
}
/* Strömung: feine helle Streifen ziehen mit */
let zug = null;
function stroemen(c, t, st) {
  const { von, bis } = st.bach, H = bis - von, n = st.handy ? 16 : 34, F = mix(mix(st.h.farben[1], st.h.schein, .35), [255, 255, 255], .5 * (1 - st.h.nacht)); if (!zug) { const w = wuerfel(77); zug = Array.from({ length: 34 }, (_, i) => [i / 34, w(), w(), w()]); } c.save(); c.lineCap = "round"; c.strokeStyle = css(F);
  for (const [p, a, b, d] of zug.slice(0, n)) { const q = (p + t / (26000 + 12000 * a)) % 1, y = von + H * (.03 + .93 * q), l = H * (.012 + .022 * d), o = (b - .5) * .72; c.globalAlpha = Math.sin(q * Math.PI) ** .5 * (.10 + .26 * a) * (.55 + .45 * Math.sin(t / 520 + p * 40)); c.lineWidth = Math.max(.5, (.5 + .9 * q) * st.s); c.beginPath(); for (let i = 0; i <= 5; i++) { const Y = y + l * i / 5, B = st.bach(Y), X = B.x + o * B.b; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }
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
  const { breit: W, hoch, wl, s: S } = st, D = hoch - wl; if (!B) t = 4000; stroemen(c, t, st);
  if (nebel) { const x = nebel.l.getContext("2d"); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, 512, 128); for (const [v, k, r] of [[90000, .8, 1], [61000, .6, -1]]) { const u = (t / v % 1) * 512, X = r > 0 ? -u : u - 512; x.globalAlpha = k; x.drawImage(nebel.c, X, 0); x.drawImage(nebel.c, X + 512, 0); } x.globalAlpha = 1; x.globalCompositeOperation = "destination-in"; x.drawImage(nebel.maske, 0, 0); c.save(); c.globalAlpha = Math.min(1, nebel.k * .95); c.imageSmoothingQuality = "high"; c.drawImage(nebel.l, 0, wl - 78 * S, W, 78 * S + D * .36); c.restore(); }
  if (strahl) { c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = .78 + .22 * Math.sin(t / 5200); c.drawImage(strahl, 0, 0, W, hoch); c.restore(); }
}
const weg = () => { strahl = nebel = null; };
/* Höhe eines Dings in Metern über seinem Fuß, so wie es auf dem Blatt steht */
const anker = id => { const f = blatt?.f[id]; return f && f[5] / f[6]; };
return { NAH, anker, bilder, ebenen, wasser, merken, fertig, bild, weg };
})();
