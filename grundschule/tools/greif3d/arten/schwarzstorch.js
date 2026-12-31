/* Schwarzstorch */
"use strict";
const ufer = require("./_ufer.js");
const gruen = [26, 60, 48], purpur = [54, 32, 62], misch = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), welle = (x, y) => .5 + .5 * Math.sin(x * .33 + 1.7 * Math.sin(y * .21));
const hex = c => "#" + c.map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
/* schwarzer Grund mit nur leichtem Schimmer (grün und purpurn), rote Haut nur eng ums Auge und am Zügel, Schenkel weiß */
const farbe = (w, f) => {
  const [r, g, b] = f.c, rot = r > 90 && r > g * 1.8;
  if (w.bein > .35) return { c: [226, 226, 220], mc: [226, 226, 220], rand: null, randb: 0, typ: 0 };
  if (rot) { if (((w.kx - .95) / .36) ** 2 + ((w.ky - .14) / .24) ** 2 < 1 || w.kx > 1.1 && Math.abs(w.ky) < .24) return {}; return { c: [24, 30, 30] }; }
  if (r + g + b > 210) return {};
  const t = welle(w.x + w.z * 2, w.y * 2.4), s = w.kopf > .5 || w.u > 3 ? .28 : .16, c = misch(f.c, misch(gruen, purpur, Math.max(0, Math.min(1, t * 1.6 - .3))), s * (.7 + .6 * w.zz()));
  return { c, rand: null, randb: 0 };
};
const feder = (g, i, n, seite) => seite !== "o" || g === "ST" ? null : { c: (t, x) => hex(misch([24, 26, 30], /^(SF|MD|KD)$/.test(g) ? i % 5 < 2 ? purpur : gruen : g === "GD" || g === "TF" ? purpur : gruen, (g === "HS" ? .08 : .26) * Math.max(0, 1 - Math.abs(x - .3) * .6) * Math.min(1, t * 1.6))) };
module.exports = kleid => ({ name: "Schwarzstorch", laenge_cm: 97, spannweite_cm: 190, ...ufer({ id: "schwarzstorch", kleid, typ: "storch", sk: { HALS_LANG: false }, farbe, feder, hose: .45, vh: { schlaf: { hh: -2.6 }, klappern: { g: .4 } } }) });
