/* Küstentage der Startseite: Meer mit Brandung, Strand, Dünen, Buhne, Leuchtturm.
   Das Bild ist eine echte Perspektive: Kamera H Meter über dem Strand, Brennweite F, Horizont bei st.wl. Zwei Achsen am Boden: d = Abstand zur Wasserlinie
   (minus: im Meer, plus: Land), l = Weg am Strand entlang. ort(d, l) rechnet in Bildpunkte um, dieselbe Rechnung steckt im Shader (FS).
   Wasser und Strand zeichnet die Grafikkarte (WebGL 2) auf eine eigene Leinwand unter dem Land, ohne WebGL gibt es ein stilles Bild.
   Einhängen: szene.js ruft lage() (Orte), ebenen() (Dünen, einmal je Größe und Jahreszeit), nach dem Land fertig(), dann bild() je Bild. */
window.SzKueste = (() => {
"use strict";
const { rgb, mix, css, klemm, weich, wuerfel, leinwand, fbm, rausch } = Szene, TAU = Math.PI * 2;

/* ---------- Kalender und Gezeiten ---------- */
/* An zwei Tagen je Woche ist Küste, je Datum fest, nie neben einem anderen Küstentag, nie am Wiesentag */
function am(d) {
  const n = i => new Date(d.getFullYear(), d.getMonth(), d.getDate() + i), t = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) + 3, w = Math.floor(t / 7), tag = t % 7, z = Math.abs(Math.sin(w * 78.23 + 17.7) * 24634.6) % 1;
  const frei = [0, 1, 2, 3, 4, 5, 6].filter(i => !Szene.wieseAm(n(i - tag))), a = frei[Math.floor(z * 3) % frei.length], b = frei.filter(i => i - a > 1 && i - a < 6); return tag === a || tag === b[Math.floor(z * 97) % b.length];
}
/* Ebbe und Flut im echten Takt (Mond, 12 Stunden 25 Minuten): 1 = Hochwasser, -1 = Niedrigwasser. Uhrzeit frei gewählt, kein Gezeitenkalender */
const flut = d => Math.cos((d / 36e5 % 12.4206) / 12.4206 * TAU);

/* ---------- Perspektive ---------- */
let P = null;
/* Buchten der Wasserlinie, auch im Shader */
const bucht = l => 2.2 * Math.sin(l * .021 + 1.1) + .7 * Math.sin(l * .083 + 2.3);
/* ort: feste Punkte an Land, d ab der Hochwasserlinie. boden und linie: d ab der Wasserlinie von jetzt */
function ort(d, l, h = 0) { const q = (d - bucht(l)) * P.w + P.c0, z = (l * P.w - P.v * q) / (1 + P.v * P.v), X = P.v * z + q; return { x: P.xc + X / z * P.f, y: P.wl + (P.h - h) * P.f / z, m: P.f / z, z }; }
const boden = (x, y, c = P.c) => { const t = Math.max(.5, y - P.wl), z = P.h * P.f / t, X = P.h * (x - P.xc) / t, l = (z + P.v * X) / P.w; return { d: (X - P.v * z - c) / P.w + bucht(l), l, z }; };
/* Höhe der Linie d = konstant bei x */
function linie(x, d, c = P.c) { let a = P.wl + 1, b = P.wl + (P.hoch - P.wl) * 6; if (boden(x, a, c).d > d) return a; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; boden(x, m, c).d < d ? a = m : b = m; } return (a + b) / 2; }

/* ---------- Orte: wo Wasser, Strand und Dünen sind, wo man sitzen kann ---------- */
function lage(st) {
  const { handy, held, wl, s: S, breit: B, hoch } = st, D = hoch - wl, f = B * (held ? 1.35 : handy ? 1.3 : .86), h = 3.1, xc = B / 2, xf = B * (held ? .90 : .845), v = (xf - xc) / f, w = Math.sqrt(1 + v * v), tide = flut(+st.d), ebbe = (1 - tide) * (held ? 3 : 3.9);   // so viele Meter ist das Wasser gerade hinter der Hochwasserlinie
  /* unten soll die Wasserlinie bei u0 ankommen, mit der Flut weiter vorn */
  const tu = held ? D * .62 : D, u0 = held ? .10 : .13, c0 = h * (u0 * B - xc) / tu - v * h * f / tu;
  P = { B, hoch, D, S, wl, f, h, xc, xf, v, w, held, handy, c0: c0 + 1.8 * w, c: c0 + (1.8 - ebbe) * w, tide, ebbe };
  st.boden = x => { const u = x / B, li = weich(held ? .27 : .25, held ? -.10 : -.05, u), re = weich(held ? .58 : .60, 1.03, u), wv = S * 5 * (rausch(x / 74 / S, 6) - .5) * Math.max(li, re); return hoch + 12 * S - (held ? D * .62 : 0) * 0 - D * (held ? .66 : .47) * li ** .72 - D * (held ? .98 : .86) * re ** 1.25 + wv; };
  const strand = x => linie(x, 0);
  st.ufer = x => Math.min(strand(x), st.boden(x));
  /* Buhne: alte Pfahlreihe vom Strand ins Meer. Feste Lage, Fuß im Wasser oder Sand */
  const buhne = [], r = wuerfel(37), l0 = held ? 34 : 45; for (let i = 0; i < (handy ? 22 : 32); i++) { const p = ort(5.4 - i * 1.02 + (r() - .5) * .22, l0 + (r() - .5) * .35), hh = (.92 - i * .012 + r() * .26 - (r() < .18 ? .34 : 0)) * p.m, x = p.x, y = p.y; if (x < -20 || y > st.boden(x) - 2) continue; buhne.push({ art: "buhne", x, fuss: y, h: hh, y: y - hh, b: Math.max(1.8, .235 * p.m), neig: (r() - .5) * .07, m: p.m, nass: boden(x, y).d < .3 }); }
  /* Dünenzaun: Pfosten rechts auf der vorderen Düne */
  st.sitze = []; const q = wuerfel(29), n = handy ? 4 : 6; for (let i = 0; i < n; i++) { const x = B * (held ? .70 + .083 * i : .735 + .052 * i), hh = S * (held ? 25 : 40) * (.9 + q() * .2); st.sitze.push({ art: "pfosten", x, y: st.boden(x) - hh, h: hh, b: S * (held ? 2.5 : 3.6), neig: (q() - .5) * .16 }); }
  st.kueste = { flut: tide, strand, /* Hochwasserlinie: dazwischen liegt bei Ebbe das Watt */ hochwasser: x => linie(x, 0, P.c0), linie, buhne, ort, boden, /* Bildpunkte je Meter bei Höhe y */ meter: y => Math.max(0, y - wl) / h, mass: y => klemm(.16 + 1.02 * (y - wl) / D, .16, 1.1), turm: turmOrt() };
}
/* Oberkante der Dünenkette bei x, damit der Turm immer auf dem Boden steht */
function kamm(x) { let y = P.wl; for (let l = 1500; l > 16; l *= .985) for (const d of [38, 42, 46, 50, 54]) { const p = ort(d, l, hoeheB(d, l)), n = ort(d, l * .985, hoeheB(d, l * .985)); if (p.z > 4 && n.z > 4 && (p.x - x) * (n.x - x) <= 0) y = Math.min(y, p.y, n.y); } return y; }
const turmOrt = () => { const x = P.B * (P.held ? .945 : .93); return { x, y: kamm(x), h: (P.held ? 58 : 92) * P.S }; };
/* Querschnitt der Kette: Fuß bei 21 m, Kamm bei etwa 46 m */
const hoeheB = (d, l) => { const u = klemm((d - 21 - 3 * Math.sin(l / 17)) / 25); return duenenH(l) * (u * u * (3 - 2 * u)) * (.92 + .16 * fbm(l / 13, d / 9, 2)); };
/* Höhe des Dünenkamms in Metern */
const duenenH = l => 9.5 + 6 * fbm(l / 46 + 3.1, 2.2, 3) + 2.4 * Math.sin(l / 31);

/* ---------- Kleid der Dünen ---------- */
const KLEID = {
  fruehling: { sand: "#ead9b8", schatten: "#b9a88c", halm: ["#8f9f5e", "#a7b173", "#7b9063", "#c9bd84"], fern: "#9ba873", gruen: "#8d9c62" },
  sommer: { sand: "#f0ddb6", schatten: "#bfa884", halm: ["#7f9a62", "#93a86c", "#6a8b62", "#c5b878"], fern: "#8fa06b", gruen: "#7f965e" },
  herbst: { sand: "#dfc9a8", schatten: "#a8957a", halm: ["#b5975a", "#c9ab70", "#988458", "#dac08c"], fern: "#ab9a62", gruen: "#9a8b58" },
  winter: { sand: "#d9d0bd", schatten: "#99958f", halm: ["#c0ab7d", "#d0be95", "#a99a75", "#e0d3b2"], fern: "#b5a888", gruen: "#a89c7e" },
};
/* Büschel Strandhafer: viele feine, überhängende Halme aus einem Fuß */
function bueschel(c, x, y, h, K, w, { n = 30, wind = .16, aehren = 0, schnee = false, zart = 1 } = {}) {
  const L = K.halm.map(rgb), H = []; for (let i = 0; i < n; i++) { const a = (w() - .5) * 2, k = Math.sign(a) * Math.abs(a) ** 1.25; H.push([k, .55 + .45 * w() - Math.abs(k) * .12, w(), w()]); }
  c.lineCap = "round"; H.sort((a, b) => b[1] - a[1]);
  H.forEach(([k, l, f, q], i) => {
    const x0 = x + k * h * .1, y0 = y + (q - .3) * h * .05, H1 = h * l, x1 = x0 + k * H1 * .30 + wind * H1 * .35, y1 = y0 - H1 * .72, x2 = x0 + k * H1 * (.62 + q * .22) + wind * H1, y2 = y0 - H1 * (.93 - Math.abs(k) * .34 - q * .10), vorn = i / n;
    const F = mix(L[Math.floor(f * L.length)], vorn < .45 ? [62, 74, 58] : [255, 246, 208], vorn < .45 ? .34 * (1 - vorn) : .10 + .22 * q), b = klemm(h * .022 * zart, .55, 2.1);
    /* spitz zulaufender Halm als Fläche */
    c.fillStyle = css(F); c.beginPath(); c.moveTo(x0 - b / 2, y0); c.quadraticCurveTo(x1 - b * .4, y1, x2, y2); c.quadraticCurveTo(x1 + b * .4, y1 + b * .3, x0 + b / 2, y0); c.fill();
  });
  for (let i = 0; i < aehren; i++) { const k = (w() - .5) * .5, H1 = h * (1.02 + w() * .22), x2 = x + k * H1 * .5 + wind * H1 * .45, y2 = y - H1, b = Math.max(.6, h * .014); c.strokeStyle = css(mix(L[3], [150, 130, 80], .25)); c.lineWidth = b; c.beginPath(); c.moveTo(x + k * h * .1, y); c.quadraticCurveTo(x + k * H1 * .22 + wind * H1 * .1, y - H1 * .6, x2, y2); c.stroke(); c.strokeStyle = css(mix(L[3], [255, 244, 210], .35)); c.lineWidth = b * 2.6; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 + (wind + k * .5) * h * .12 + .5, y2 - h * .17); c.stroke(); }
  if (schnee) { const G = c.createRadialGradient(0, 0, 0, 0, 0, h * .34); G.addColorStop(0, "rgba(246,249,253,.95)"); G.addColorStop(.5, "rgba(244,248,253,.75)"); G.addColorStop(1, "rgba(240,245,252,0)"); c.save(); c.translate(x, y + h * .01); c.scale(1, .22); c.fillStyle = G; c.fillRect(-h, -h, h * 2, h * 2); c.restore(); }
}
/* Sandfläche: Licht von links oben, feine Windrippen, weiche Mulden. top(x) = Oberkante in Leinwandhöhe */
function sandbild(b, h, q, top, K, S, schnee, saat) {
  const W = Math.round(b * q), H = Math.round(h * q), c = leinwand(W, H), x = c.getContext("2d"), I = x.createImageData(W, H), A = I.data, s = rgb(K.sand), d = rgb(K.schatten), oben = Array.from({ length: W + 3 }, (_, i) => top((i - 1) / q)); let p = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++, p += 4) {
    const t = j / q - oben[i + 1]; if (t < -.6) continue; const u = i / q / S, v = t / S, steil = (oben[i + 2] - oben[i]) * q / 2, g = fbm(u / 88 + saat, v / 30 + saat, 3), g2 = fbm((u + 3) / 88 + saat, (v - 1.2) / 30 + saat, 3);
    let l = .60 - steil * .42 + (g - g2) * 6.5 + .20 * Math.exp(-v / 5) - .10 * weich(6, 60, v); const ripp = Math.sin((v * 1.25 + u * .10 + 7 * fbm(u / 40, v / 18 + saat, 2)) * .62) * .022 * weich(4, 20, v); l = klemm(l + ripp + (rausch(i * .9, j * .9) - .5) * .05);
    const sn = schnee ? weich(.50, .60, fbm(u / 60 + 9, v / 16 + saat, 4) + .10 * Math.exp(-v / 9) - Math.max(0, steil) * .1) : 0; for (let k = 0; k < 3; k++) { const f = d[k] + (s[k] + 8 - d[k]) * l; A[p + k] = f + ([204, 216, 234][k] + ([252, 253, 255][k] - [204, 216, 234][k]) * l - f) * sn * .93; } A[p + 3] = 255 * klemm(t + .6);
  }
  x.putImageData(I, 0, 0); return c;
}
/* ---------- Land, einmal je Größe und Jahreszeit, im Tageslicht ---------- */
function* ebenen(st, neu) {
  const { jahr, s: S, breit: B, hoch, wl, held, handy } = st, K = KLEID[jahr], wi = jahr === "winter", aus = [], mo = st.d.getMonth() + 1;
  /* ferne Insel am Horizont */
  { const hh = 12 * S, [c, x] = neu(hh); for (const [a, b, h] of held ? [[.03, .3, 5]] : [[.045, .2, 5], [.17, .245, 2.6]]) { x.beginPath(); x.moveTo(B * a, hh); for (let i = 0; i <= 60; i++) { const u = i / 60; x.lineTo(B * (a + (b - a) * u), hh - S * h * Math.sin(Math.PI * u) ** .55 * (.45 + .75 * fbm(u * 7, h, 3))); } x.lineTo(B * b, hh); x.fillStyle = "#8a9892"; x.fill(); } aus.push({ c, h: hh, dunst: [.5, .62], tiefe: .1 }); yield; }
  /* Dünenkette am Strand entlang bis zum Fluchtpunkt, von hinten nach vorn gemalt */
  { const o = Math.ceil((held ? 90 : 170) * S), hh = Math.ceil(hoch - wl + o), [c, x] = neu(hh), y0 = o - wl, w = wuerfel(211), pt = (d, l, h) => { const p = ort(d, l, h); return [p.x, p.y + y0, p.m]; };
    const sand = rgb(K.sand), sch = rgb(K.schatten), gr = rgb(K.gruen), L = []; for (let l = 1500; l > 14; l *= .993) L.push(l);
    turm(x, { ...st.kueste.turm, y: st.kueste.turm.y + y0 });          // zuerst, die Düne deckt seinen Fuß
    for (let i = 1; i < L.length; i++) {
      const a = L[i - 1], b = L[i], m = (a + b) / 2; if (ort(21, b).x > B + 260 && ort(21, a).x > B + 60) break;
      for (let d = 58; d > 17; d -= 1.1) { const e = d + (d < 26 ? 1.1 : 1.2), Q = [pt(e, a, hoeheB(e, a)), pt(e, b, hoeheB(e, b)), pt(d, b, hoeheB(d, b)), pt(d, a, hoeheB(d, a))]; if (Q.some(p => p[2] <= 0 || p[2] > P.f / 4)) continue; const sl = (hoeheB(d + 1, m + 1.5) - hoeheB(d + 1, m - 1.5)) / 3, sd = hoeheB(d + 1.5, m) - hoeheB(d, m), lt = klemm(.74 - sl * .9 - sd * .16 + (fbm(m / 7, d / 4, 3) - .5) * .5), gruen = weich(.34, .66, fbm(m / 13 + 4, d / 7, 3) + (d - 40) / 60) * .62, f = mix(mix(sch, sand, lt), gr, gruen);
        if (wi) { const sn = weich(.38, .66, fbm(m / 12 + 8, d / 7, 4)); f.forEach((v, k) => f[k] = v + ([238, 243, 250][k] - v) * sn * .85); } const sicht = weich(16, 26, d); x.fillStyle = x.strokeStyle = css(f, sicht); x.lineWidth = .8; x.beginPath(); Q.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); if (sicht === 1) x.stroke(); }
      const M = ort(40, m).m, n = Math.round(klemm((a - b) * 5.5, 2, 40)); for (let k = 0; k < n; k++) { const l = b + (a - b) * w(), d = 23 + 34 * w() ** .7, hB = hoeheB(d, l), p = pt(d, l, hB); if (p[2] <= 0 || p[2] > P.f / 4 || fbm(l / 15 + 4, d / 8, 3) + (d - 34) / 70 < .30 || p[0] > B + 20) continue; const g = (.55 + w() * .55) * p[2]; if (g < 2.2) { x.fillStyle = css(mix(rgb(K.halm[w() * 4 | 0]), [60, 74, 56], .25), .8); x.fillRect(p[0], p[1] - g, Math.max(.8, g * .7), g * 1.1); } else bueschel(x, p[0], p[1], g, K, w, { n: Math.round(klemm(g * .9, 5, 16)), schnee: wi && w() < .4 }); }
      if (i % 3 === 0) yield;
    }
    aus.push({ c, h: hh, dunst: [.30, .0], tiefe: .55, grund: true }); yield; }
  /* Buhne: je Wasserstand neu gemalt (buhneMalen) */
  { const o = Math.ceil(30 * S), hh = hoch - wl + o, [c, x] = neu(hh); aus.push({ c, x, h: hh, o: o - wl, buhne: true, dunst: [.12, 0], tiefe: .7, grund: true }); yield; }
  { const o = Math.ceil(30 * S), hh = hoch - wl + o, [c, x] = neu(hh), y0 = o - wl; for (const p of st.kueste.buhne) pfahl(x, p, y0, wi); aus.push({ c, h: hh, dunst: [.12, 0], tiefe: .7, grund: true }); yield; }
  /* vorn: links Salzwiese, rechts Düne */
  { const vh = Math.ceil(hoch - wl + 120 * S), [c, x] = neu(vh), dy = vh - hoch, top = u => st.boden(u) + dy, w = wuerfel(97), bild = sandbild(B, vh, handy ? 1.25 : 1, top, K, S, wi, 3.3); yield;
    x.drawImage(bild, 0, 0, B, vh); yield; yield* salzwiese(x, st, dy, wi); zaun(x, st, dy, wi); yield;
    /* Büschel: hinten klein, vorn groß. Die vordersten bewegen sich und liegen auf eigener Leinwand (halme) */
    halme = []; const T = []; for (const [a, b, n] of held ? [[.64, 1.03, 34]] : [[.64, 1.02, 125]]) for (let i = 0; i < n; i++) { const u = a < .3 ? a + (b - a) * w() ** 1.5 : b - (b - a) * w() ** 1.5, X = u * B, t = w() ** 1.5, o = st.boden(X), y = o + 2 * S + (Math.min(hoch + 4 * S, held ? wl + 92 : 1e9) - o) * t; if (y > hoch + 6 * S || o > hoch - 4 * S) continue; const dicht = fbm(X / 70 / S + 2, y / 34 / S, 3); if (dicht < .40 + .10 * w()) continue; T.push([X, y, (held ? 19 : 33) * S * (.62 + .62 * t + w() * .5) * (.7 + dicht * .6), t]); }
    T.sort((a, b) => a[1] - b[1]); let k = 0; for (const [X, y, h, t] of T) { const op = { n: Math.round(klemm(h * 1.35, 18, 62)), aehren: mo > 5 && mo < 10 && w() < .5 ? 1 + (w() * 4 | 0) : 0, schnee: wi && w() < .55, wind: .10 + w() * .12 };
      x.fillStyle = `rgba(74,66,54,${wi ? .10 : .15})`; x.beginPath(); x.ellipse(X + h * .22, y + dy + h * .03, h * .52, h * .085, 0, 0, TAU); x.fill();
      if (++k % (handy ? 2 : 4) === 0) { const b = Math.ceil(h * 2.6), H = Math.ceil(h * 1.5), q = Math.min(2, devicePixelRatio || 1), s = leinwand(b * q, H * q), z = s.getContext("2d"); z.setTransform(q, 0, 0, q, 0, 0); bueschel(z, b / 2, H - h * .1, h, K, w, op); halme.push({ x: X, y, b, h: H, fu: h * .1, roh: s, ph: w() * 6 }); } else bueschel(x, X, y + dy, h, K, w, op); if (k % 6 === 0) yield; }
    aus.push({ c, h: vh, dunst: [0, 0], tiefe: 1, vorn: true, halme }); }
  return aus;
}
let halme = [];
function buhneMalen(e, st) { e.x.clearRect(0, 0, st.breit, e.h); for (const p of st.kueste.buhne) pfahl(e.x, p, e.o, st.jahr === "winter"); }
function pfahl(x, p, dy, wi) {
  const b = p.b, h = p.h, y = p.fuss + dy; x.save(); x.translate(p.x, y); if (p.nass) { const G = x.createLinearGradient(0, 0, 0, h * .8); G.addColorStop(0, "rgba(40,44,48,.42)"); G.addColorStop(1, "rgba(40,44,48,0)"); x.fillStyle = G; x.fillRect(-b * .5, 0, b, h * .8); } else { x.fillStyle = "rgba(60,50,40,.26)"; x.beginPath(); x.ellipse(b * .7, 0, b * 1.3, b * .24, 0, 0, TAU); x.fill(); }
  x.rotate(p.neig); const G = x.createLinearGradient(-b / 2, 0, b / 2, 0); G.addColorStop(0, "#948a7e"); G.addColorStop(.4, "#75695e"); G.addColorStop(1, "#473f39"); x.fillStyle = G; x.beginPath(); x.moveTo(-b * .5, 1); x.lineTo(-b * .46, -h + b * .16); x.quadraticCurveTo(0, -h - b * .18, b * .46, -h + b * .16); x.lineTo(b * .5, 1); x.fill();
  const A = x.createLinearGradient(0, -h * .5, 0, 0); A.addColorStop(0, "rgba(44,58,42,0)"); A.addColorStop(1, "rgba(38,50,38,.85)"); x.fillStyle = A; x.fillRect(-b * .5, -h * .5, b, h * .5 + 1); x.fillStyle = wi ? "#f3f7fc" : "rgba(226,218,202,.55)"; x.beginPath(); x.ellipse(0, -h + b * .08, b * .44, b * (wi ? .3 : .15), 0, 0, TAU); x.fill(); x.restore();
}
/* Salzwiese vorn links: dichte, niedrige Grasnarbe, im Herbst rötlich */
const NARBE = { fruehling: ["#83945f", "#98a56c", "#6d8057", "#b8b482"], sommer: ["#7c8f5e", "#93a06c", "#667f56", "#b3af7c"], herbst: ["#9c8d5e", "#aa8f64", "#87794f", "#9d6e55"], winter: ["#a39a7c", "#b6ab8a", "#8d866b", "#c8bd9d"] };
function* salzwiese(x, st, dy, wi) {
  const B = st.breit, S = st.s, w = wuerfel(311), F = NARBE[st.jahr].map(rgb), re = B * (st.held ? .27 : .25), unten = st.hoch, top = u => st.boden(u) + dy, ende = u => top(u) > unten + dy;
  const G = x.createLinearGradient(0, top(0), 0, unten + dy); G.addColorStop(0, css(mix(F[1], [255, 250, 220], .12))); G.addColorStop(1, css(mix(F[0], [52, 62, 46], .35))); x.fillStyle = G; x.beginPath(); x.moveTo(-5, unten + dy + 9); for (let u = -5; u < re && !ende(u); u += 3) x.lineTo(u, top(u) - S * (1.2 * rausch(u / 5, 3) + 3.5 * rausch(u / 38 / S, 9))); x.lineTo(re, unten + dy + 9); x.closePath(); x.fill();
  x.lineCap = "round"; const n = Math.round((st.held ? 900 : 2600) * Math.min(1.6, B / 1440 + .2)); const L = Array.from({ length: n }, () => { const u = w() ** 1.1 * re, o = st.boden(u); return [u, o + (unten + 5 - o) * w() ** 1.25, w(), w(), w()]; }).filter(p => p[1] < unten + 6).sort((a, b) => a[1] - b[1]);
  let i = 0; for (const [u, y, a, b, c] of L) { const t = (y - st.boden(u)) / Math.max(20, unten - st.boden(u)), h = S * (4.5 + 8 * t + 5 * a) * (.7 + .7 * fbm(u / 40 / S, y / 14 / S, 2)), k = (b - .42) * h * .9; const fl = fbm(u / 34 / S + 7, y / 11 / S, 3), sn = wi ? weich(.50, .60, fbm(u / 52 / S, y / 15 / S + 3, 3)) : 0; x.strokeStyle = css(mix(mix(F[Math.floor(klemm(fl * 1.9 - .5 + (c - .5) * .5, 0, .99) * 4)], b > .5 ? [250, 244, 205] : [44, 54, 44], .06 + .30 * a), [244, 248, 253], sn * .92), .92); x.lineWidth = Math.max(.6, S * (.7 + .55 * t)); x.beginPath(); x.moveTo(u, y + dy + 1); x.quadraticCurveTo(u + k * .2, y + dy - h * .6, u + k, y + dy - h); x.stroke(); if (++i % 260 === 0) yield; }
}
/* Dünenzaun: schiefe Pfosten, zwei Drähte, dünne Latten */
function zaun(x, st, dy, wi) {
  const Q = st.sitze, S = st.s, w = wuerfel(71); if (!Q.length) return; const E = { ...Q.at(-1), x: Q.at(-1).x + (Q[1].x - Q[0].x) }; E.y = st.boden(E.x) - E.h; const A = [...Q, E];
  const auf = (p, t) => [p.x + p.neig * p.h * (1 - t), p.y + dy + p.h * t]; x.lineCap = "round";
  for (let i = 1; i < A.length; i++) for (let k = 1, n = st.held ? 7 : 11; k < n; k++) { const u = k / n; if (w() < .1) continue; const X = A[i - 1].x + (A[i].x - A[i - 1].x) * u, y = st.boden(X) + dy, h = A[i].h * (.62 + w() * .2), n0 = (w() - .5) * .16; x.strokeStyle = css(mix([142, 126, 106], [84, 72, 62], w() * .8)); x.lineWidth = Math.max(.7, 1.3 * S); x.beginPath(); x.moveTo(X, y + 3 * S); x.lineTo(X + n0 * h, y - h); x.stroke(); }
  x.strokeStyle = "rgba(78,74,70,.8)"; x.lineWidth = Math.max(.5, .8 * S); for (const t of [.42, .72]) { x.beginPath(); A.forEach((p, i) => { const [X, Y] = auf(p, t); if (!i) return x.moveTo(X, Y); const [a, b] = auf(A[i - 1], t); x.quadraticCurveTo((a + X) / 2, (b + Y) / 2 + 2.4 * S, X, Y); }); x.stroke(); }
  for (const p of Q) { x.save(); x.translate(p.x, p.y + dy + p.h + 4 * S); x.rotate(p.neig); const h = p.h + 4 * S, b = p.b, G = x.createLinearGradient(-b, 0, b, 0); G.addColorStop(0, "#b1a593"); G.addColorStop(.45, "#8d8070"); G.addColorStop(1, "#5a5047"); x.fillStyle = G; x.beginPath(); x.moveTo(-b, 0); x.lineTo(-b * .9, -h + b * .3); x.quadraticCurveTo(0, -h - b * .25, b * .9, -h + b * .2); x.lineTo(b, 0); x.fill(); x.fillStyle = wi ? "#f6f9fd" : "rgba(232,222,204,.5)"; x.beginPath(); x.ellipse(0, -h + b * .14, b * .85, b * (wi ? .5 : .22), 0, 0, TAU); x.fill(); x.restore(); }
}
const SOCKEL = .085;                                                              // so tief steckt der Fuß hinter dem Dünenkamm
/* Leuchtturm: rot-weiß, steht auf dem Dünenkamm */
function turm(x, t) {
  const h = t.h, b = h * .105, y = t.y + h * SOCKEL; x.save(); x.translate(t.x, y); const br = u => b * (1 - .38 * u), licht = x.createLinearGradient(-b, 0, b, 0); licht.addColorStop(0, "rgba(255,255,255,.20)"); licht.addColorStop(.35, "rgba(255,255,255,.05)"); licht.addColorStop(1, "rgba(20,24,44,.40)");
  const B = ["#b5463c", "#f2ede4", "#b5463c", "#f2ede4", "#b5463c"], H = h * .80; B.forEach((f, i) => { const a = i / 5, e = (i + 1) / 5; x.fillStyle = f; x.beginPath(); x.moveTo(-br(a), -H * a); x.lineTo(-br(e), -H * e - .3); x.lineTo(br(e), -H * e - .3); x.lineTo(br(a), -H * a); x.fill(); }); x.fillStyle = licht; x.beginPath(); x.moveTo(-br(0), 0); x.lineTo(-br(1), -H); x.lineTo(br(1), -H); x.lineTo(br(0), 0); x.fill();
  x.fillStyle = "#3b3f49"; x.fillRect(-br(1) * 1.55, -H - h * .012, br(1) * 3.1, h * .02); x.strokeStyle = "#3b3f49"; x.lineWidth = Math.max(.4, h * .006); x.strokeRect(-br(1) * 1.5, -H - h * .045, br(1) * 3, h * .035); x.fillStyle = "#dfe6ea"; x.fillRect(-br(1) * .72, -H - h * .105, br(1) * 1.44, h * .095); x.strokeRect(-br(1) * .72, -H - h * .105, br(1) * 1.44, h * .095); x.fillStyle = "#a63f37"; x.beginPath(); x.moveTo(-br(1) * .95, -H - h * .1); x.quadraticCurveTo(-br(1) * .5, -H - h * .17, 0, -H - h * .19); x.quadraticCurveTo(br(1) * .5, -H - h * .17, br(1) * .95, -H - h * .1); x.fill();
  x.fillStyle = "#4b4a50"; for (const u of [.3, .62]) x.fillRect(-b * .09, -H * u, b * .18, h * .026); x.restore();
}
const lampe = t => ({ x: t.x, y: t.y + t.h * (SOCKEL - .853) });

/* ---------- Meer und Strand (Grafikkarte) ---------- */
const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;
const FS = `#version 300 es
precision highp float; precision highp int; out vec4 o;
uniform vec2 R; uniform float q,T,S,F,H,XC,V,C,W,wind,glanz,schein,nacht,schnee,leucht,dunst,spuel,ebbe; uniform vec2 G; uniform vec3 oben,mitte,hor,sch,li,tief,flach,sand,nass;
float hs(vec2 p){ uvec2 u=uvec2(ivec2(p)+ivec2(32768)); u=u*uvec2(1597334673u,3812015801u); uint n=(u.x^u.y)*1597334673u; return float(n>>8)*(1./16777216.); }
float n2(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return .5*n2(p)+.28*n2(p*2.07+7.3)+.15*n2(p*4.1+3.1)+.07*n2(p*8.3+1.7); }
vec3 himmel(float e){ return e<.35 ? mix(hor,mitte,smoothstep(0.,.35,e)) : mix(mitte,oben,smoothstep(.35,1.,e)); }
/* Schaum: feines Netz aus Bläschen */
float netz(vec2 p){ float a=abs(n2(p)-.5),b=abs(n2(p*2.1+9.)-.5); return clamp(1.-min(a,b*1.25)*7.,0.,1.); }
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/q; float t=max(p.y,.35), z=H*F/t, X=H*(p.x-XC)/t, l=(z+V*X)/W, d=(X-V*z-C)/W+2.2*sin(l*.021+1.1)+.7*sin(l*.083+2.3);
  float fw=(abs(-X/t+V*z/t)+H/t)/W/q, px=H/t/q, pz=z/t/q;                         // Größe eines Bildpunkts quer zum Ufer, in x, in der Tiefe
  float s=max(0.,-d), w0=.72, ph=s*.42+3.6*log(1.+s*.16)+T*w0+1.3*n2(vec2(l*.035,T*.03))*smoothstep(0.,6.,s), nr=floor(ph/6.28318+.5), fr=ph/6.28318+.5-nr; // fr .5 = Kamm, danach nach draußen
  float am=.35+.65*n2(vec2(l*.045+nr*5.7,nr*1.7)), pw=T*w0, an=floor(pw/6.28318+.5), a0=.35+.65*n2(vec2(l*.045+an*5.7,an*1.7));
  /* Auflaufen am Strand */
  float zipfel=.5*sin(l*.9+an*2.1+n2(vec2(l*.4,an))*4.)+.9*(n2(vec2(l*.32,an*3.))-.5), lauf=(2.5+1.4*wind)*a0*pow(.5+.5*cos(pw-1.15),1.15)+zipfel*pow(.5+.5*cos(pw-1.15),2.), dw=d-lauf, land=smoothstep(-fw,fw,dw);
  vec3 c; float e0=clamp(t/F,0.,1.);
  /* Strand */
  float fein=smoothstep(.5,.06,px), k1=fb(vec2(X,z*.8)*.33), rand=3.1+1.5*wind+1.1*(n2(vec2(l*.16,4.))-.5);
  vec3 tr=sand*(.95+.08*fb(vec2(X,z*1.4)*.55))*(1.+(n2(vec2(X,z)*9.)-.5)*.10*fein); tr*=1.+.05*sin((d*2.6+3.*n2(vec2(X,z)*.6))*2.)*smoothstep(.35,.05,fw)*smoothstep(5.,9.,d);
  float tang=smoothstep(.60,.74,fb(vec2(l*1.2,d*2.6)+3.))*exp(-pow((d-ebbe-rand-1.6-.8*sin(l*.23))/.55,2.)); tr=mix(tr,vec3(.29,.25,.19),tang*.62*spuel);
  if(schnee>0.){ float sn=smoothstep(.50,.60,fb(vec2(l*.11,d*.20)+2.)+.012*(d-13.))*smoothstep(5.,9.,d-ebbe)*schnee; tr=mix(tr,vec3(.93,.955,.99),sn*.95); }
  float feucht=1.-smoothstep(rand-.4,rand+1.3,d-ebbe+.5*(k1-.5)), spie=feucht*(1.-smoothstep(lauf*.2,rand+.3,d));
  /* Watt: bei Ebbe geriffelter Schlick mit stehenden Pfützen, in denen sich der Himmel spiegelt */
  float watt=smoothstep(.6,3.,ebbe)*smoothstep(rand*.6,rand+.8,d)*smoothstep(ebbe+1.6,ebbe-1.2,d), rf=sin((d*3.1+2.4*n2(vec2(l*.5,d*.9))+.3*n2(vec2(l*2.,d)))*2.6)*smoothstep(.36,.06,fw); float pf=smoothstep(.45,.56,fb(vec2(l*.085,d*.36)+5.)+rf*.035)*watt; spie=max(spie*(1.-.25*watt),pf*1.15);
  vec3 na=nass*(.95+.1*k1)*(1.+.09*rf*watt), hi=himmel(clamp(e0*2.6,0.,1.)); vec3 ls=li*(1.-.13*schein); vec3 st=mix(tr*ls,na*ls,feucht); st=mix(st,mix(hi,sch,schein*.35*exp(-pow((p.x-G.x)/(60.*S+t*.9),2.))),spie*(.42+.25*smoothstep(.3,0.,e0)));
  /* Meer */
  float kamm=.5-.5*cos(fr*6.28318), nah=smoothstep(60.,8.,s), profil=pow(kamm,mix(1.6,5.,nah))*am, vis=smoothstep(.9,.25,fw*.42*(1.+3.6*.16/(1.+s*.16)));
  float hang=(fr-.5)*-2.*profil*mix(.35,1.1,nah)*vis*(.55+.6*wind);
  vec2 g1=vec2(X*.8+T*.35,z*.34-T*.22), g2=vec2(X*2.3-T*.5,z*.95+T*.45), g3=vec2(X*.17+T*.05,z*.055+T*.04);
  float r1=(n2(g1)-.5)*smoothstep(.9,.2,pz*.34), r2=(n2(g2)-.5)*smoothstep(.9,.2,pz*.95), r3=(fb(g3)-.45)*smoothstep(1.4,.3,pz*.055), str=(fb(vec2(p.x/(130.*S)+T*.012,log(t+1.)*3.4-T*.02))-.45);
  float neig=hang+(r1*.55+r2*.35)*(.5+.7*wind)+r3*.35+str*.45, el=clamp(e0*1.4+.10+neig*.55,0.,1.);
  float fre=mix(.86,.34,smoothstep(0.,.17,e0)); fre=clamp(fre-neig*.42,.08,.95);
  vec3 kb=mix(flach,tief,smoothstep(.5,34.,s)); kb*=(1.+.9*max(0.,-hang)*nah)*li; vec3 me=mix(kb,himmel(el),fre*.82); me*=1.-.13*wind*(1.-nacht);
  /* Schein und Glitzern unter Sonne oder Mond */
  float br=26.*S+t*(.30+.35*wind), gx=(p.x-G.x)/br, saeule=exp(-gx*gx), gw=exp(-gx*gx*.12);
  float gz=n2(vec2(p.x/(3.+min(t,90.)*.10)+T*.6,log(t+2.)*46.-T*1.1)), gz2=n2(vec2(p.x/(6.+min(t,90.)*.16)-T*.5,log(t+2.)*30.+T*.8)); float fu=smoothstep(.60,.93,gz*.62+gz2*.5+neig*.35);
  me=mix(me,sch,clamp(saeule*(.34+.25*neig)*schein+gw*.13*schein,0.,.8)); me+=sch*fu*(saeule*1.15+gw*.10)*glanz*(1.-.92*smoothstep(12.,85.,t/S));
  /* Brandung: Schaum auf dem Kamm, dahinter ein Teppich */
  float bz=smoothstep(26.+18.*wind,5.,s)*smoothstep(.26,.56,am+.26*wind), hinter=fr-.5; vec2 sp=vec2(l*.8,(s+T*.55)*1.15); float tx=mix(.55,netz(sp*1.15)*.75+.25*n2(sp*3.),smoothstep(.55,.12,fw));
  float kr=smoothstep(-.10,-.015,hinter)*smoothstep(.09+.10*wind+.06*n2(vec2(l*.7,nr)),.0,hinter)*bz, te=smoothstep(0.,.05,hinter)*smoothstep(.46,.04,hinter)*bz*smoothstep(.34-.12*wind,.75,tx)*(.5+.4*wind);
  float weissk=smoothstep(.84-.10*wind,.95-.10*wind,n2(vec2(X*.22+T*.12,z*.10-T*.15))*.72+.36*n2(vec2(X*1.1,z*.5+T*.3)))*wind*smoothstep(14.,40.,s)*smoothstep(.8,.2,pz*.10);
  float duenn=smoothstep(3.6,0.,s+dw*-.0)*smoothstep(-3.4,0.,dw), saum=smoothstep(-.42-fw*1.4,-.05,dw)*(1.-land), sf=clamp(kr*(.62+.38*tx)+te+weissk*.8,0.,1.);
  /* dünner Wasserfilm über dem Sand */
  float film=smoothstep(-2.6,-.05,dw); me=mix(me,mix(na*li*1.03,hi,.40),film*.72); float spitze=smoothstep(-2.7,-.3,dw)*smoothstep(.52,.86,tx)*.55*(1.-land);
  sf=clamp(max(sf,max(saum*(.70+.3*tx),spitze)),0.,1.); vec3 sw=mix(vec3(.985,.99,.985)*min(vec3(1.),li*1.03+.015),sch,.22*schein); me=mix(me,sw,sf*.93); me+=vec3(.05,.42,.62)*leucht*sf*(.35+.65*tx);
  c=mix(me,st,land); /* nasse Kante, wo die letzte Welle stand */
  float du=exp(-t/(5.*S))*dunst; c=mix(c,hor,du); c=mix(c,sch,schein*.10*exp(-pow((p.x-G.x)/(R.x/q*.30),2.))*exp(-t/(70.*S)));
  c+=(hs(gl_FragCoord.xy)-.5)*.010; o=vec4(c,1.);
}`;
let el = null, gl = null, pr = null, U = null, kaputt = false, werte = null, letzt = 0, fein = 1, last = [], ruhig = false, st0 = null;
function grafik() {
  if (gl || kaputt) return !!gl; el = document.createElement("canvas"); el.className = "sz-me"; gl = el.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power", preserveDrawingBuffer: true }); if (!gl) { kaputt = true; el = document.createElement("canvas"); el.className = "sz-me"; return false; }
  const teil = (a, t) => { const s = gl.createShader(a); gl.shaderSource(s, t); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error("Küste:", gl.getShaderInfoLog(s)); return s; };
  pr = gl.createProgram(); gl.attachShader(pr, teil(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, teil(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; kaputt = true; el = document.createElement("canvas"); el.className = "sz-me"; return false; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); U = new Map();
  el.addEventListener("webglcontextlost", e => { e.preventDefault(); el.remove(); el = gl = pr = null; if (st0?.kueste) setTimeout(() => st0?.kueste && Szene.zeichne(), 400); }, { once: true }); return true;
}
const setze = (n, v) => { if (!U.has(n)) U.set(n, gl.getUniformLocation(pr, n)); const o = U.get(n); if (o === null) return; Array.isArray(v) ? v.length === 2 ? gl.uniform2f(o, ...v) : gl.uniform3f(o, ...v.map(x => klemm(x))) : gl.uniform1f(o, v); };
/* Wasserfarbe (Tiefe, flach) und Wind je Jahreszeit */
const MEER = { fruehling: ["#3f7389", "#86b5ae", .34], sommer: ["#2f7896", "#8cc6bb", .22], herbst: ["#456672", "#93a596", .80], winter: ["#4a6577", "#93a7a9", .55] };
function meer(st) {
  st0 = st; const h = st.h, g = st.g, [tf, fl, wi0] = MEER[st.jahr], tag = Math.floor(+st.d / 864e5), wind = klemm(wi0 + (rausch(tag * 7.7, 3) - .5) * .4), f01 = c => c.map(v => v / 255), K = KLEID[st.jahr], hell = st.mondhell ?? 0, ok = grafik(), D = st.hoch - st.wl;
  if (!el.isConnected) { const hi = document.getElementById("szHimmel"); hi?.insertBefore(el, hi.querySelector(".sz-la")); } el.style.cssText = `top:${st.wl}px;height:${D}px`; const L = st.h.licht;
  if (!ok) return still(st, D, [tf, fl], K);
  const mo = st.d.getMonth() + 1; werte = { S: st.s, F: P.f, H: P.h, XC: P.xc, V: P.v, C: P.c, W: P.w, wind, G: [g.x, 0], oben: f01(h.farben[0]), mitte: f01(h.farben[1]), hor: f01(mix(h.farben[2], h.farben[1], .12)), sch: f01(g.sonne ? h.schein : [206, 218, 246]), li: L.map(v => v * (st.dunkel ? .9 : 1)),
    tief: f01(rgb(tf)), flach: f01(rgb(fl)), sand: f01(rgb(K.sand)), nass: f01(mix(rgb(K.sand), [96, 84, 70], .50)), schnee: st.jahr === "winter" ? 1 : 0, nacht: st.nacht, spuel: 1, ebbe: P.ebbe, dunst: st.jahr === "herbst" ? .75 : .5,
    glanz: !st.zeit ? .1 : g.sonne ? (st.dunkel ? .25 : 1) * (.30 * h.tag + .85 * h.tief) * weich(-1.2, 1.5, h.H) : .55 * hell * h.nacht, schein: !st.zeit ? 0 : g.sonne ? klemm(h.tief * 1.05) * (st.dunkel ? .4 : 1) : .35 * hell * h.nacht,
    /* Meeresleuchten: in warmen Nächten glimmt die Brandung */
    leucht: (mo === 7 || mo === 8) && st.zeit ? .55 * weich(.55, 1, st.nacht) * (1 - .6 * hell) : 0 };
  groesse(); male(performance.now(), true);
}
function groesse() { const q = Math.min(1.5, devicePixelRatio || 1) * fein, b = Math.round(P.B * q), h = Math.round((P.hoch - P.wl) * q); if (el.width !== b || el.height !== h) { el.width = b; el.height = h; } werte.q = b / P.B; werte.R = [b, h]; gl.viewport(0, 0, b, h); for (const n in werte) setze(n, werte[n]); }
/* Ohne Bewegung steht die Uhr des Wassers auf einem schönen Augenblick */
function male(t) { if (!gl || !werte) return; setze("T", Szene.bewegt() ? (t / 1000) % 5400 + 40 : 47.5); gl.drawArrays(gl.TRIANGLES, 0, 3); }
/* Ohne WebGL: ruhiges Bild aus Verläufen, dieselbe Wasserlinie */
function still(st, D, [tf, fl], K) {
  const q = 1, B = st.breit; el.width = B * q; el.height = D * q; const c = el.getContext("2d"), L = st.h.licht, l = f => css(f.map((v, i) => v * L[i])), F = st.h.farben; c.fillStyle = l(rgb(K.sand)); c.fillRect(0, 0, B, D); const zug = (d, f) => { c.beginPath(); c.moveTo(0, 0); for (let x = 0; x <= B; x += 8) c.lineTo(x, linie(x, d) - st.wl); c.lineTo(B, 0); c.fillStyle = f; c.fill(); };
  zug(3.4, l(mix(rgb(K.sand), [96, 84, 70], .42))); zug(.25, css(mix([250, 252, 250], F[2], .2).map((v, i) => v * Math.min(1, L[i] * 1.05)))); const G = c.createLinearGradient(0, 0, 0, D); G.addColorStop(0, css(F[2])); G.addColorStop(.12, css(mix(rgb(tf).map((v, i) => v * L[i]), F[1], .55))); G.addColorStop(1, css(mix(rgb(fl).map((v, i) => v * L[i]), F[1], .35))); zug(-.3, G); for (const d of [-6, -13]) { zug(d + .3, css([245, 249, 248].map((v, i) => v * L[i]), .8)); zug(d - .5, G); }
}

/* ---------- Im Licht des Augenblicks ---------- */
let gr = null, gx = null;
function fertig(st, ton) {
  /* bewegte Büschel einfärben wie das Land */
  const hi = document.getElementById("szHimmel"); if (!gr) { gr = document.createElement("canvas"); gr.className = "sz-gr"; gx = gr.getContext("2d"); } if (!gr.isConnected) hi?.insertBefore(gr, hi.querySelector(".sz-pf") || hi.querySelector(".sz-aus"));
  const q = Math.min(2, devicePixelRatio || 1), oben = Math.floor(st.wl - 110 * st.s), h = st.hoch - oben; if (gr.width !== Math.round(st.breit * q) || gr.height !== Math.round(h * q)) { gr.width = Math.round(st.breit * q); gr.height = Math.round(h * q); } gr.style.cssText = `top:${oben}px;height:${h}px`; gr.oben = oben;
  for (const b of halme) { const c = b.bild ||= leinwand(b.roh.width, b.roh.height), x = c.getContext("2d"); x.globalCompositeOperation = "copy"; x.drawImage(b.roh, 0, 0); x.globalCompositeOperation = "source-atop"; x.globalCompositeOperation = "multiply"; x.fillStyle = css(ton.L.map(v => 255 * v * ton.k)); x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = "destination-in"; x.drawImage(b.roh, 0, 0); x.globalCompositeOperation = "source-over"; }
  gras(0);
}
function gras(t) {
  if (!gr?.isConnected) return; const q = Math.min(2, devicePixelRatio || 1); gx.setTransform(1, 0, 0, 1, 0, 0); gx.clearRect(0, 0, gr.width, gr.height);
  for (const b of halme) { if (!b.bild) continue; const k = t ? -(Math.sin(t / 1900 + b.x / 210) * .045 + Math.sin(t / 760 + b.ph) * .018 + .03) * (.6 + (werte?.wind ?? .4)) : 0; gx.setTransform(q, 0, k * q, q, b.x * q, (b.y - gr.oben) * q); gx.drawImage(b.bild, -b.b / 2, -b.h + b.fu, b.b, b.h); }
}
/* Schiffe weit draußen, Zelte von Strandkörben gibt es nicht: nur Segel und Kutter, die langsam ziehen */
function schiffe(c, st, B) {
  if (st.nacht > .75 && st.jahr !== "sommer") return; const T = +st.d / 1000 + (B ? performance.now() / 1000 % 60 : 0), L = st.h.licht, S = st.s, hor = mix(st.h.farben[2], st.h.farben[1], .35), f = (h, a = .42) => css(mix(rgb(h).map((v, i) => v * L[i]), hor, a));
  for (const [i, dauer, jahr] of [[0, 2700, /sommer|fruehling/], [1, 4100, /./], [2, 3300, /sommer/]]) { if (!jahr.test(st.jahr)) continue; const n = Math.floor(T / dauer + i * .37), u = T / dauer + i * .37 - n, r = wuerfel(n * 31 + i * 7 + 5); r(); if (r() < .3) continue; const re = r() < .5, x = st.breit * (re ? -.05 + .84 * u : .79 - .84 * u), y = st.wl + 1.2 * S + r() * 2 * S, g = S * (st.held ? .62 : .95) * (.8 + r() * .5); c.save(); c.translate(x, y); c.scale(re ? g : -g, g); c.rotate(B ? Math.sin(performance.now() / 1700 + i) * .012 : 0);
    if (i === 1) { c.fillStyle = f("#3d4c5c"); c.beginPath(); c.moveTo(-15, -5); c.lineTo(15, -6.500); c.quadraticCurveTo(14, -1, 11, 0); c.lineTo(-13, 0); c.fill(); c.fillStyle = f("#f1eee6"); c.fillRect(-10, -11, 7, 6); c.fillStyle = f("#4d5a66"); c.fillRect(-9, -9.800, 5, 1.800); c.strokeStyle = f("#4b5058"); c.lineWidth = .8; c.beginPath(); c.moveTo(1, -5); c.lineTo(1, -18); c.moveTo(1, -16); c.lineTo(11, -7.500); c.moveTo(1, -16); c.lineTo(-6, -11); c.stroke(); if (st.nacht > .3) { c.fillStyle = "#ffe3ae"; c.beginPath(); c.arc(1, -18, 1.1, 0, 7); c.fill(); } }
    else { c.fillStyle = f("#fcfaf4", .3); c.beginPath(); c.moveTo(.5, -23); c.quadraticCurveTo(-7.500, -10, -8.500, -3.500); c.lineTo(.5, -3.500); c.fill(); c.fillStyle = f("#dfe3e6", .3); c.beginPath(); c.moveTo(1.600, -20); c.quadraticCurveTo(6.500, -9, 8.500, -3.500); c.lineTo(1.600, -3.500); c.fill(); c.fillStyle = f("#44586b"); c.beginPath(); c.moveTo(-9, -2.500); c.lineTo(10.500, -2.500); c.quadraticCurveTo(8, 0, 6, 0); c.lineTo(-7, 0); c.fill(); }
    c.restore(); }
}
/* Leuchtfeuer: Lampe an, zwei weiche Strahlen wandern im Kreis */
function feuer(c, t, st, B) {
  const an = !st.zeit ? 0 : klemm((2.5 - st.h.H) / 5) * (st.dunkel ? 1 : 1); if (an < .03) return; const p = lampe(st.kueste.turm), S = st.s, w = B ? t / 7500 * Math.PI : 2.6; c.save(); c.globalCompositeOperation = "lighter";
  for (const k of [0, 1]) { const a = w + k * Math.PI, qx = Math.cos(a), qz = Math.sin(a), kraft = an * (.16 + .30 * weich(.2, 1, st.nacht)) * (.35 + .65 * Math.max(0, qz * .5 + .5)), L = st.breit * (st.held ? .8 : .62) * qx, nah = weich(.72, 1, qz); if (nah > 0) { const R = 60 * S * nah, G = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); G.addColorStop(0, `rgba(255,240,205,${.7 * nah * an})`); G.addColorStop(.2, `rgba(255,226,170,${.22 * nah * an})`); G.addColorStop(1, "rgba(255,220,160,0)"); c.fillStyle = G; c.fillRect(p.x - R, p.y - R, R * 2, R * 2); }
    if (Math.abs(L) < 12) continue; const G = c.createLinearGradient(p.x, 0, p.x + L, 0), br = Math.abs(L) * .045 + 3 * S * Math.max(0, qz), dy = -S * 5 * qz; for (const [o, m] of [[0, 1], [.25, .52], [.6, .18], [1, 0]]) G.addColorStop(o, `rgba(255,238,200,${(kraft * m).toFixed(3)})`); c.fillStyle = G; for (const m of [1, .55]) { c.beginPath(); c.moveTo(p.x, p.y - .8 * S); c.lineTo(p.x + L, p.y + dy - br * m); c.lineTo(p.x + L, p.y + dy + br * m); c.lineTo(p.x, p.y + .8 * S); c.fill(); } }
  const R = 11 * S, G = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); G.addColorStop(0, `rgba(255,232,180,${.95 * an})`); G.addColorStop(.25, `rgba(255,214,140,${.4 * an})`); G.addColorStop(1, "rgba(255,200,120,0)"); c.fillStyle = G; c.fillRect(p.x - R, p.y - R, R * 2, R * 2); c.restore();
}
/* Je Bild: Wasser etwa 30-mal je Sekunde, Gras jedes zweite Mal. Wird es zäh, rechnet das Meer gröber, hilft auch das nicht, steht es still */
let nr = 0;
function bild(c, t, st, B) {
  schiffe(c, st, B); feuer(c, t, st, B); if (!B) return; if (letzt && t - letzt < 30) return; const dt = t - letzt; letzt = t; if (!ruhig) male(t); if (nr++ % 2 === 0) gras(t);
  if (dt < 400) { last.push(dt); if (last.length > 60) { last.sort((a, b) => a - b); if (last[30] > 52) { if (fein > .5) { fein *= .78; groesse(); } else ruhig = true; } last = []; } }
}
function weg() { el?.remove(); gr?.remove(); werte = null; st0 = null; halme = []; letzt = 0; }
return { am, flut, buhneMalen, lage, ebenen, meer, fertig, bild, weg, KLEID, bueschel, halme: h => { halme = h; } };
})();
