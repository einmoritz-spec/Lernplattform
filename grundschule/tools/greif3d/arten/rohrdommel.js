/* Rohrdommel */
"use strict";
const ufer = require("./_ufer.js");
const misch = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), zufall = k => { const q = Math.sin(k * 12.9898) * 43758.5453; return q - Math.floor(q); };
const hex = c => "#" + c.map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
/* Decken goldbraun mit schwarzem Pfeil am Schaft und Querband, Schultern fast schwarz mit hellem Rand */
const feder = (g, i, n, seite) => {
  if (seite !== "o") return null;
  const a = zufall(i + g.charCodeAt(0) * 7), b = zufall(i * 3 + 1.7), grund = misch([196, 162, 104], [170, 132, 80], a), dunkel = [42, 31, 22];
  if (g === "SF") return { c: (t, x) => hex(Math.abs(x) < .5 || t > .45 && t < .62 ? dunkel : [208, 178, 122]) };
  if (/^(MD|KD)$/.test(g) && a > .62) return { c: hex(misch(grund, [214, 182, 122], .35)) };
  if (/^(TF|GD|MD|KD)$/.test(g)) return { c: (t, x) => hex(Math.abs(x) < .5 && t > .62 - .14 * b && t < .9 || (g === "TF" || g === "GD") && (t > .3 && t < .42 || Math.abs(x) < .5 && t > .42) ? dunkel : misch(grund, [214, 182, 122], .35)) };
  return null;
};
/* Kleingefieder weniger orange, am Rücken schwarze Tropfen */
const farbe = (w, f) => {
  const ent = c => { const y = .3 * c[0] + .59 * c[1] + .11 * c[2]; return misch(c, [y * 1.04, y, y * .86], .34); }, r = { c: ent(f.c), rand: f.rand && ent(f.rand), mc: f.mc && ent(f.mc) };
  if (w.kopf < .2 && w.bein < .3 && w.v > .25 && w.u < 5.5 && w.zz() < .55) return { ...r, typ: 1, mc: [44, 32, 22], w: 1.6, randb: 0 };
  return r;
};
module.exports = kleid => ({ name: "Rohrdommel", laenge_cm: 75, spannweite_cm: 130, ...ufer({ id: "rohrdommel", kleid, typ: "reiher", sk: { HALS_LANG: false }, feder, farbe, vh: { schlag: 2.4, kopfweit: 19, lauern: { g: 2, vor: .55, hoch: .18 }, pfahl: { g: 3 }, dommeln: { g: 1 }, gang: { schritt: 9, dauer: 1.2 } } }) });
