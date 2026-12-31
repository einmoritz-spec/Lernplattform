/* Lachmöwe */
"use strict";
const ufer = require("./_ufer.js");
/* Prachtkleid: die Schokoladenhaube endet schräg am Hinterkopf, dahinter alles weiß; hinterm Auge zwei weiße Halbmonde */
const BRAUN = [66, 42, 32], BRAUN_R = [62, 34, 28], rand = [[-1.2, .9], [-.95, .3], [-.7, -.12], [0, -.42], [.55, -.5], [1.2, -.3]];
const bei = (T, y) => { let i = 1; while (i < T.length - 1 && y > T[i][0]) i++; const a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0]))); };
const haube = w => { if (Math.hypot(w.kx, w.ky) > 1.6 || w.u < 5) return {}; const dx = w.kx - .52, dy = w.ky - .16, r = Math.hypot(dx, dy); if (dx < .08 && Math.abs(dy) > .07 && r > .17 && r < .36 && w.kz > .3) return { c: [232, 232, 228], typ: 0, randb: 0 }; return w.kx > bei(rand, w.ky) ? { c: BRAUN, typ: 0, randb: 0 } : { c: [232, 233, 232], typ: 0, randb: 0 }; };
/* Weißer Keil am Vorderflügel mit schwarzen Spitzen, unten dahinter dunkelgrau */
const W = "#eeeeeb", S = "#202227";
const hand = (i, t, x, u) => { if (i < 4) { if (t > .74 + .025 * i || i === 0 && x > .72 && t > .3) return S; return W; } if (i < 7) return t > .84 + .02 * (i - 4) ? S : u ? "#6d7278" : "#a6aeb4"; return u ? "#8d9298" : "#aab3b9"; };
/* Mantelgrau auch zwischen den Flügeln, sonst stehen dort helle Bürzelfedern wie ein Kamm heraus */
const MANTEL = [171, 179, 185];
const ruecken = w => w.v > .4 && w.kopf < .1 && w.u < 4.1 && w.x > -13.6 * 38/58 && w.x < 8.5 * 38/58;
module.exports = kleid => ({ name: "Lachmöwe", laenge_cm: 38, spannweite_cm: 100, ...ufer({ id: "lachmoewe", kleid, typ: "moewe", vh: { schlag: 3.3 }, ringbreit: .5, ring: BRAUN_R, iris: [34, 22, 18], pupille: .7,
  alt: A => {  },
  farbe: w => ruecken(w) ? { c: MANTEL, typ: 0, randb: 0 } : kleid === "" ? haube(w) : {},
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : null }) });
