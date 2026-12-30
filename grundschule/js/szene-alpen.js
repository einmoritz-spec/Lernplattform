/* Berge der Startseite: eine Schulter an der Baumgrenze, dahinter die Felswände.
   Die Berge sind aus echten Höhendaten gerechnet (Wilder Kaiser von Süden, tools/alpen/LIES_MICH.md) und liegen als Farbe je Jahreszeit und als Sonnenlicht aus fünf Richtungen
   in bilder/alpen. Hier werden Farbe, Sonne und Himmelslicht für die Uhrzeit verrechnet, deshalb wandern die Schatten über den Tag und das Alpenglühen liegt auf den Gipfeln.
   Lage: SzGrund.alpen (szene-grund.js) */
window.SzAlpen = (() => {
"use strict";
const { rgb, mix, css, klemm, weich, wuerfel, leinwand, fbm, rausch } = Szene, { KLEID } = SzGrund;

/* ---------- Bilder: Farbe der Jahreszeit und nur die Lichtrichtungen, die gerade gebraucht werden ---------- */
const RICHTUNG = [0, .2, .5, .8, 1];                                     // Stand der Sonne von links (0) nach rechts (1)
const geholt = new Map();
function lage(st) {
  const { g, h } = st; let u; if (g.sonne || !st.zeit) u = st.zeit ? klemm((h.h - h.auf) / (h.unter - h.auf)) : .42; else u = klemm(g.x / st.breit);
  let i = 0; while (i < 3 && u > RICHTUNG[i + 1]) i++; return { u, a: i, b: i + 1, t: klemm((u - RICHTUNG[i]) / (RICHTUNG[i + 1] - RICHTUNG[i])) };
}
function hole(n, dann) {
  const da = geholt.get(n); if (da) return da; const img = new Image(), e = { img: null, fertig: false }; geholt.set(n, e);
  const zu = ok => { if (e.fertig) return; e.fertig = true; e.img = ok ? img : null; if (!ok) setTimeout(() => geholt.delete(n), 60000); dann(); }; img.src = `bilder/alpen/${n}.webp`; img.decode().then(() => zu(true), () => zu(false)); setTimeout(() => zu(false), 15000); return e;
}
const namen = st => { const k = st.held ? "-k" : "", { a, b } = lage(st); return [`berge-${st.jahr}${k}`, `ao${k}`, `dunst${k}`, `licht-${a}${k}`, `licht-${b}${k}`]; };
let bestellt = 0;
/* true, wenn alle Bilder da sind (oder nicht kommen) */
function bilder(st, dpr, dann) { const L = namen(st), nr = ++bestellt, e = L.map(n => hole(n, () => { if (nr === bestellt && L.every(n => geholt.get(n)?.fertig)) dann(); })); return e.every(x => x.fertig); }

/* ---------- Berge im Licht der Uhrzeit ---------- */
const LIN = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2.2), QUAD = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2), HIMMEL = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 1.35);
const KURVE = Uint8ClampedArray.from({ length: 4097 }, (_, i) => 255 * Math.min(1, 1.05 * (1 - Math.exp(-i / 4096 * 5)) ** (1 / 2.2)));   // Belichtung: x von 0 bis 4
let bild0 = null, schluessel = "";
function* berge(c, st, dpr) {
  const { berg: P, h, held, breit: B, wl, hoch } = st, k = held ? "-k" : "", D = hoch - wl, [f, ao, du, l0, l1] = namen(st).map(n => geholt.get(n)?.img), { a, b, t } = lage(st); if (!f || !ao || !l0 || !l1) return;
  /* Ausschnitt des Bergbilds, der im Fenster liegt */
  const F0 = held ? 560 : 0, F1 = held ? 2240 : P.MB, m0 = klemm(-P.x0 / P.k, F0, F1), m1 = klemm((B - P.x0) / P.k, F0, F1), q = f.naturalWidth / (F1 - F0), sx = (m0 - F0) * q, sb = (m1 - m0) * q, unten = klemm((wl + D * .1 - P.y0) / P.k / P.MH), sh = f.naturalHeight * unten;
  const W = Math.round(Math.min(sb, (m1 - m0) * P.k * dpr)), H = Math.round(W * sh / sb), key = [st.jahr, W, H, Math.round(sx), Math.round(h.H * 5), Math.round(t * 40), a, st.zeit, st.dunkel, st.g.sonne, Math.round(st.nacht * 20)].join();
  const hin = () => c.drawImage(bild0, P.x0 + m0 * P.k, P.y0, (m1 - m0) * P.k, P.MH * P.k * unten); if (key === schluessel) return hin();
  const lies = (img, grau) => { const z = leinwand(W, H), x = z.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; const r = img.naturalWidth / f.naturalWidth; x.drawImage(img, sx * r, 0, sb * r, img.naturalHeight * unten, 0, 0, W, H); return x.getImageData(0, 0, W, H); };
  const I = lies(f), Z = I.data; yield; const A = lies(ao).data; yield; const L0 = lies(l0).data; yield; const L1 = lies(l1).data; yield; const N = du ? lies(du).data : null; yield;
  /* Sonne: tief steht sie rot und trifft nur noch die Höhen (Alpenglühen), nachts scheint der Mond */
  const tags = st.g.sonne || !st.zeit, li = h.licht.map(v => v ** 1.9), hell = Math.max(...h.licht), mond = tags ? 0 : st.mondhell * h.nacht, lin = f => f.map(v => (v / 255) ** 2.2), HH = st.zeit ? h.H : 40;
  const tief = weich(16, 0, HH), sf = tags ? mix([1, .97, .90], [1.0, .50, .27], tief) : [.55, .70, 1], stark = tags ? 3.3 * weich(-3.2, 5, HH) * (1 - .25 * tief) * (st.dunkel ? .16 : 1) : .10 * mond, sonne = sf.map(v => v * stark);
  const him = lin(mix(h.farben[0], h.farben[1], .5)).map((v, i) => v / Math.max(...lin(mix(h.farben[0], h.farben[1], .5)))), amb = him.map((v, i) => (.46 * v + .04) * (.35 * li[i] + .65 * hell ** 1.9) * (st.dunkel ? .8 : 1) + (tags ? 0 : .012 * [.5, .7, 1.1][i]));
  /* Höhe, bis zu der die tiefe Sonne hinunterreicht: 0 unten .. 1 Gipfel */
  const grenze = tags ? (1.5 - HH) / 5.2 : -1, dunst = lin(mix(mix(h.farben[2], h.farben[1], .5), h.schein, .25 * tief)).map(v => v * .66), dk = (st.jahr === "herbst" ? 1.0 : .86) * (1 + .5 * weich(20, 2, HH));
  const SL = [0, 1, 2].map(i => sonne[i] * 1024), AL = [0, 1, 2].map(i => amb[i] * 1024), DU = dunst.map(v => v * 1024);
  for (let y = 0, p = 0; y < H; y++) {
    const hoehe = 1 - y / H, tor0 = klemm((hoehe - grenze) / .22);
    for (let x = 0; x < W; x++, p += 4) {
      if (!Z[p + 3]) continue; const s = (QUAD[L0[p]] * (1 - t) + QUAD[L1[p]] * t) * tor0, o = HIMMEL[A[p]], n = N ? N[p] / 255 / 2.5 * dk * 1.6 : 0, m = 1 - n;
      Z[p] = KURVE[Math.min(4096, (LIN[Z[p]] * (s * SL[0] + o * AL[0]) * m + DU[0] * n) | 0)]; Z[p + 1] = KURVE[Math.min(4096, (LIN[Z[p + 1]] * (s * SL[1] + o * AL[1]) * m + DU[1] * n) | 0)]; Z[p + 2] = KURVE[Math.min(4096, (LIN[Z[p + 2]] * (s * SL[2] + o * AL[2]) * m + DU[2] * n) | 0)];
    }
    if (y % 12 === 11) yield;
  }
  bild0 = leinwand(W, H); bild0.getContext("2d").putImageData(I, 0, 0); schluessel = key; hin();
}

/* ---------- Matte und Hang davor ---------- */
function* ebenen(st, neu) {
  const { breit: B, hoch, wl, s: S, jahr } = st, K = { fruehling: ["#8a955e", "#9aa86c", "#66774a"], sommer: ["#84935a", "#98a866", "#5a6d45"], herbst: ["#a8935c", "#c0a566", "#776a44"], winter: ["#e6ebf2", "#f5f8fc", "#c9d4e2"] }[jahr].map(rgb), wi = jahr === "winter", D = hoch - wl, L = [];
  const flaeche = (oben, tief, seed) => { const o = Math.floor(Math.min(...Array.from({ length: 40 }, (_, i) => oben(i / 39 * B)))) - 30 * S, hh = hoch - o, [c, x] = neu(hh), w = wuerfel(seed); x.translate(0, -o); x.beginPath(); x.moveTo(-5, hoch); for (let i = -5; i <= B + 6; i += 4) x.lineTo(i, oben(i)); x.lineTo(B + 6, hoch); x.closePath(); const G = x.createLinearGradient(0, wl, 0, hoch); G.addColorStop(0, css(mix(K[0], K[1], .4))); G.addColorStop(1, css(mix(K[0], K[2], tief))); x.fillStyle = G; x.fill();
    x.lineCap = "round"; if (!wi) for (let i = 0, n = B * 5; i < n; i++) { const a = w() * B, u = w(), y = oben(a) + (hoch - oben(a)) * u ** 1.4 + 2, t = klemm((y - wl) / D), l = S * (2 + 12 * t) * (.5 + w() * .8); x.strokeStyle = css(mix(mix(K[0], K[1], w()), w() > .5 ? [240, 232, 186] : K[2], w() * .6), .5 + .4 * t); x.lineWidth = .5 + t; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a, y - l * .6, a + (w() - .45) * l * .7, y - l); x.stroke(); }
    return { c, h: hh, y: o }; };
  L.push({ ...flaeche(st.kante, .3, 5), dunst: [.08, 0], tiefe: .85, grund: true }); yield; L.push({ ...flaeche(st.boden, 1, 9), dunst: [0, 0], tiefe: 1, vorn: true }); return L;
}
const fertig = () => { }, bild = () => { }, weg = () => { };
return { bilder, berge, ebenen, fertig, bild, weg };
})();
