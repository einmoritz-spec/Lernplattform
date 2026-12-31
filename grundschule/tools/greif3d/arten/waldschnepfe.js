/* Waldschnepfe: rotbraun wie Falllaub mit grauen und schwarzen Zeichnungen */
"use strict";
const ufer = require("./_ufer.js");
/* Haltung und Kopf nach Fotos: gedrungen, Hals dick und schräg nach vorn. Auge groß, hoch oben und vor der Kopfmitte, das Gesicht wird nach vorn schmal, deshalb sieht man von vorn beide Augen */
const alt = A => {
  const K = [[-12.97, 5.9, .9], [-9.62, 6.9, 2.33], [-5.37, 8.0, 4.0], [-.67, 9.0, 5.32], [3.9, 10.2, 5.2], [7.3, 12.5, 4.2], [9.3, 14.8, 3.3], [10.6, 16.5, 2.75]]; A.kette = K.map((k, i) => [...k, A.kette[i][3]]);
  Object.assign(A.schnabel, { ort: [1.1, -.3], laenge: 7.6, winkel: -32 }); Object.assign(A.auge, { ort: [.26, .42], r: .25 });
};
const zug = (x, y, P) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], u = P[i][0] - a, v = P[i][1] - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
const rost = "#6c3c22", schwarz = "#1c110a", grau = "#8d8172";
const binde = (c, mu, zahl) => ({ c, muster: [mu, 2, zahl] });
function feder(g, i, n, seite) {
  if (seite !== "o") return null;
  if (g === "SF") return i % 6 < 2 ? binde(grau, "#33231a", 2) : i % 2 ? binde(schwarz, "#70401f", 2.6) : binde(rost, schwarz, 3);
  if (g === "TF") return binde(rost, schwarz, 6);
  if (/^(GD|MD|KD)$/.test(g)) return i % 4 === 1 ? binde("#7d705f", "#35261a", 2.6) : i % 4 === 3 ? binde(schwarz, "#7a4724", 2.4) : binde(rost, "#26170d", 2.6);
  return null;
}
/* Kleingefieder: Kopf und Unterseite graubraun statt gelb, Oberseite dunkles Rostbraun */
function farbe(w, f) {
  const o = { typ: 0, mc: null, rand: null, randb: 0 };
  if (w.kopf > .5) {
    if (zug(w.kx, w.ky, [[1.15, -.15], [.26, .4]]) < .10 || zug(w.kx, w.ky, [[.6, -.5], [-.1, -.25], [-.5, -.05]]) < .085) return { c: [44, 29, 19], ...o };
    /* breite schwarze Querbänder über Scheitel und Nacken, dazwischen schmale helle */
    const a = Math.atan2(w.ky, w.kx) * 180 / Math.PI, h = a < 0 ? a + 360 : a; if (h > 82 && h < 200 && w.kz < (w.kx < -.3 ? .85 : .66)) return { c: (h - 82) % 29 < 21 ? [34, 22, 14] : [184, 146, 98], ...o };
    if (w.ky > .4 && w.kz < .6) return { c: [140, 122, 98], typ: 1, w: 3, mc: [92, 76, 58], rand: null, randb: 0 };
    return { c: [186, 166, 136], ...o };
  }
  if (w.u > 4.6 && !(w.v > .3 && w.u < 6.1)) return { c: w.zz() < .25 ? [150, 124, 96] : [178, 158, 128], typ: 2, w: 2.4, mc: [112, 86, 62], rand: null, randb: 0 };
  const misch = c => c && (w.kopf > .5 || w.v < -.05 || w.u > 5 ? [c[0] * .78, c[1] * .76, c[2] * .83] : [c[0] * .76, c[1] * .66, c[2] * .70]);
  return { c: misch(f.c), mc: misch(f.mc), rand: misch(f.rand) };
}
module.exports = kleid => ({ name: "Waldschnepfe", laenge_cm: 35, spannweite_cm: 58, ...ufer({ id: "waldschnepfe", kleid, typ: "wat", alt, kopfform: { lang: 1.1, breit: .6, stirn: .74, kinn: .85, ab: -.05, winkel: -16 }, augvor: .27, augheb: -.06, kopfheben: .35, form: { schmal: [[.95, .90, .88], [.92, .86, .86], [.90, .82, .86], [.90, .80, .86], [.89, .81, .87], [.88, .82, .86], [.86, .82, .86], [.86, .83, .87], [.94, .92, .94]] },  schnabelfarbe: t => [168 - 104 * t, 134 - 84 * t, 114 - 70 * t], feder, farbe, gewichte: { picken: 2, schreiten: 1.6, schlafen: 2, rufen: .1, wippen: 1.2 }, ring: [172, 152, 122], vh: { schlag: 4, flink: 1, wippen: { takt: 1.1, weit: .05, g: 2 }, pick: { winkel: -1.1, takt: .8, n: 5, tief: 1.2, stiche: 2, nick: .6, steil: .25 }, gang: { schritt: 4, dauer: .5, g: 1.2 } } }) });
