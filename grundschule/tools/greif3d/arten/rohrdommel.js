/* Rohrdommel */
"use strict";
const ufer = require("./_ufer.js");
const misch = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), zufall = k => { const q = Math.sin(k * 12.9898) * 43758.5453; return q - Math.floor(q); };
const hex = c => "#" + c.map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
/* Decken goldbraun mit schwarzem Pfeil am Schaft und Querband, Schultern fast schwarz mit hellem Rand */
const feder = (g, i, n, seite) => {
  if (seite !== "o") return null;
  const a = zufall(i + g.charCodeAt(0) * 7), b = zufall(i * 3 + 1.7), grund = misch([206, 170, 112], [188, 148, 94], a), dunkel = [42, 31, 22];
  if (g === "SF") return { c: (t, x) => hex(Math.abs(x) < .5 || t > .45 && t < .62 ? dunkel : [208, 178, 122]) };
  if (/^(TF|GD|MD|KD)$/.test(g)) return { c: (t, x) => hex(t > .42 && t < .97 && Math.abs(x) < 1.7 * (.97 - t) + .12 || Math.abs(x) < .3 && t > .15 ? dunkel : misch(grund, [224, 196, 140], .4)) };
  return null;
};
/* Form nach dem gelobten alten Bild: großer Kopf mit langem flachem Scheitel, dicker Hals, kurzer Schnabel, kurze Beine, Flügel und Schwanz hinten kurz */
const alt = A => {
  const dick = { 5: 1.05, 6: 1.14, 7: 1.24, 8: 1.3, 9: 1.2 }; for (const i in dick) A.kette[i][2] *= dick[i];
  A.plus = [[12.3, 49.9, 0, 4.6, 1.55, 1.9, 1.6], [12.4, 47.4, 0, 3.6, 2.3, 2.2, 3]];
  A.schnabel.laenge = 7.6; A.auge.r *= .9;
  const tief = 1.6; for (const k of A.kette) k[1] -= tief; for (const q of A.plus) q[1] -= tief;
  A.fluegel.schulter[1] -= tief; A.fluegel.spitze = [-15.6, 13 - tief]; A.schwanz.ort[1] -= tief; A.schwanz.laengen = A.schwanz.laengen.map(x => x * .72); A.bein.ort[1] -= tief; A.bein.lauf = 8.4;
};
/* Kleingefieder warm goldbraun: Hinterhals fein getüpfelt, Rücken in schwarzen Längsreihen, Brust heller Grund, Federhosen hell */
const farbe = (w, f) => {
  if (w.bein > .3) return { c: [226, 205, 158], mc: [226, 205, 158], rand: null, randb: 0, typ: 0 };
  if (w.kopf > .5) return f.c[0] > 150 && f.c[2] < 130 ? { c: [184, 142, 90], rand: null, randb: 0 } : {};
  const z = w.zz();
  if (w.u > 4 && w.v > -.15) return { c: z > .7 ? [154, 114, 72] : [182, 142, 92], typ: 3, mc: [90, 64, 40], w: 1, rand: null, randb: 0 };
  if (w.u < 5 && w.v > .28) { const reihe = Math.sin(w.z * 2.1 + 1.57 + .35 * Math.sin(w.x * .5)) > -.05; return reihe ? { c: [40, 29, 19], rand: [196, 152, 94], randb: .14, typ: 0 } : { c: [206, 164, 102], typ: 1, mc: [62, 43, 26], w: 2.2, randb: 0 }; }
  return { c: w.v < -.2 ? [228, 201, 148] : [200, 164, 110], rand: null, randb: 0, ...(z > .8 ? { typ: 1, mc: [122, 82, 44], w: 2.5 } : { typ: 0 }) };
};
/* breite braune Längsstreifen von der Kehle bis zur Brust */
function reihen({ feld, am }) {
  const E = [];
  for (const [w, von, bis] of [[0, 3.4, 7.3], [.52, 2.6, 7.5], [-.52, 2.6, 7.5], [1.05, 2.4, 6.6], [-1.05, 2.4, 6.6], [1.55, 2.2, 5.2], [-1.55, 2.2, 5.2]]) for (let k = 0, u = von; u < bis; k++, u += .2) {
    const h = zufall(k * 7 + w * 31); if (h > .82) continue;
    const a = am(u - .15), b = am(u + .15), c = am(u), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], q = w + (h - .4) * .14, n = [t[1] * Math.cos(q), -t[0] * Math.cos(q), Math.sin(q)];
    let r = 0; while (r < 14 && feld([c[0] + n[0] * r, c[1] + n[1] * r, n[2] * r]) < 0) r += .05; r += .1;
    E.push([[c[0] + n[0] * r, c[1] + n[1] * r, n[2] * r], { d: [-t[0], -t[1], 0], n, L: 1.7 + h, f: { typ: 0, randb: 0, c: h < .4 ? [96, 62, 34] : [126, 84, 46], breit: .3, franse: .5, heb: .03 } }]);
  }
  return E;
}
module.exports = kleid => ({ name: "Rohrdommel", laenge_cm: 75, spannweite_cm: 130, ...ufer({ id: "rohrdommel", kleid, typ: "reiher", sk: { HALS_LANG: false }, alt, feder, farbe, reihen, hose: .65, schenkel: 2.3, vh: { schlag: 2.4, kopfweit: 19, lauern: { g: 2, nick: -.7, duck: 3, vor: 1.12, hoch: -.66, winkel: -.35 }, pfahl: { g: 3, nick: .8, vor: -.24, hoch: 1.08, winkel: 1.5 }, dommeln: { g: 1 }, gang: { schritt: 9, dauer: 1.2 } } }) });
