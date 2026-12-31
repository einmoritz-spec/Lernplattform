/* Bekassine */
"use strict";
const ufer = require("./_ufer.js");
/* Haltung und Kopf nach Fotos: Hals kurz und kräftig, schräg nach vorn, so geht er im Flug ohne Stufe in den Rücken über. Auge knapp vor der Kopfmitte, das Gesicht wird nach vorn schmal, deshalb sieht man von vorn beide Augen.
   Keine großen Schulterfedern, damit die vier hellen Längsstreifen des Rückens klar im Kleingefieder liegen */
const alt = A => {
  const K = [[-9.53, 6.75, .56], [-7.5, 7.0, 1.2], [-4.12, 7.1, 2.25], [-.2, 7.4, 3.0], [3.1, 8.0, 3.3], [5.35, 9.6, 2.6], [6.75, 11.25, 1.95], [7.75, 12.45, 1.5]]; A.kette = K.map((k, i) => [...k, A.kette[i][3]]);
  Object.assign(A.schnabel, { ort: [1.13, -.3], laenge: 7.0, winkel: -24 }); Object.assign(A.auge, { ort: [.14, .33], r: .235 }); A.fluegel.schulterfedern = 0;
};
/* Abstand zu einem Linienzug am Kopf */
const zug = (x, y, P) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], u = P[i][0] - a, v = P[i][1] - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
const glatt = c => ({ c, typ: 0, mc: null, rand: null, randb: 0 });
function farbe(w, f) {
  if (w.bein > .3) return {};
  const kopf = { typ: 0, mc: null, rand: null, randb: 0 };
  if (w.kopf > .5) {
    /* Zügel und Augenstreif, Wangenstreif, dunkler Scheitel mit hellem Mittelstreif */
    if (zug(w.kx, w.ky, [[1.2, -.2], [.14, .3], [-.5, .28], [-.95, .1]]) < (w.kx > .2 ? .13 : .10)) return { c: [58, 38, 24], ...kopf };
    if (zug(w.kx, w.ky, [[.55, -.5], [-.1, -.3], [-.6, -.2]]) < .09) return { c: [84, 56, 36], ...kopf };
    if (w.ky > .3 + .3 * w.kz + (w.kx > .3 ? -.55 * (w.kx - .3) : 0) && w.kz < .62) return { c: w.kz < .13 ? [200, 174, 132] : [50, 33, 21], ...kopf };
    return { c: w.kx < -.7 ? [168, 132, 90] : [200, 176, 138], ...kopf };
  }
  /* Hals und Brust beigebraun mit dunklen Stricheln, nach unten in die weiße Brust auslaufend */
  if (w.u > 4.1 && !(w.v > .45 && w.u < 5.9)) { const h = Math.max(0, Math.min(1, (-w.v - .3) * 1.2)); return { c: [190 + 18 * h, 160 + 28 * h, 122 + 40 * h], typ: 1, w: 5, mc: [92, 64, 42], rand: null, randb: 0 }; }
  const phi = Math.acos(Math.max(-1, Math.min(1, w.v)));
  /* Rücken: je Seite zwei helle Streifen, dazwischen schwarzbraun mit rostbraunen Flecken */
  if (w.u > .7 && phi < 1.15) return phi > .2 && phi < .42 || phi > .78 && phi < 1.02 ? glatt([196, 166, 112]) : { c: w.z > .72 ? [128, 84, 44] : [52, 34, 20], typ: 0, mc: null, rand: null, randb: 0 };
  /* Bauch weiß, Flanken kräftig quer gebändert */
  if (w.u > .8 && w.u < 4.6 && w.v < -.62) return glatt([230, 226, 216]);
  if (w.u > .8 && w.u < 4.3 && w.v < .3) return glatt([222, 212, 190]);
  return { c: [f.c[0] * .91, f.c[1] * .89, f.c[2] * .93] };
}
/* Schwanz: glatte orangerote Binde vor dem hellen Ende */
const schwanz = t => t > .9 ? "#d8cbb0" : t > .84 ? "#2e2015" : t > .6 ? "#a65a30" : "#3a281a";
/* Flügeldecken gedeckt braun mit dunkler Mitte */
const feder = (g, i, n, seite) => g === "ST" ? { c: schwanz } : seite === "o" && /^(GD|MD|KD)$/.test(g) ? { c: (t, x) => Math.abs(x) < .45 ? "#2a1c10" : Math.sin(t * 18) > .6 ? "#a68a5c" : "#66492a" } : null;
/* Flankenbinden: je Binde eine senkrechte Reihe kleiner Federn auf dem Grundton, so bleiben sie klar */
const binden = ({ feld, normal, am, s }) => { const Q = []; for (let u = 1.0; u <= 3.9; u += .36) for (let k = 0; k <= 13; k++) for (const q of [1, -1]) { const w = -.72 + k * (.2 + .72) / 13, [x, y] = am(u + .1 * w + .07 * (k % 4 < 2 ? 1 : -1)), d = [0, Math.sin(w), q * Math.cos(w)]; let h = 12, p; do { h -= .05; p = [x, y + d[1] * h, d[2] * h]; } while (h > 0 && feld(p) > 0); const n = normal(p); Q.push([[p[0] + n[0] * .2, p[1] + n[1] * .2, p[2] + n[2] * .2], { d: [-.4, -Math.cos(w), q * Math.sin(w)], n, L: .6 * s, fall: 0, f: { c: [84, 62, 42], typ: 0, randb: 0, franse: .7, breit: .24, heb: .03, kehle: 0 } }]); } return Q; };
module.exports = kleid => ({ name: "Bekassine", laenge_cm: 26, spannweite_cm: 46, ...ufer({ id: "bekassine", kleid, typ: "wat", alt, kopfform: { lang: 1.12, breit: .62, stirn: .72, kinn: .8, ab: -.05, winkel: -14 }, augvor: .27, augheb: -.06, kopfheben: .35, form: { schmal: [[.95, .90, .88], [.92, .86, .86], [.90, .82, .86], [.90, .80, .86], [.89, .81, .87], [.88, .82, .86], [.86, .82, .86], [.86, .83, .87], [.94, .92, .94]] },  schnabelfarbe: t => t < .45 ? [142 - 60 * t, 118 - 58 * t, 88 - 44 * t] : [115 - 130 * (t - .45), 92 - 104 * (t - .45), 68 - 72 * (t - .45)], oberschwanz: "#5a3c22", buerzelruhe: "#3a2817", farbe, feder, reihen: binden, gewichte: { picken: 5, schreiten: 2, strecken: .3, schlafen: .8 }, vh: { pick: { winkel: -1.0, takt: .7, n: 8, tief: .6, hoch: 1.0, stiche: 3, nick: .55, steil: .25 }, gang: { schritt: 4, dauer: .36, g: .8 } } }) });
