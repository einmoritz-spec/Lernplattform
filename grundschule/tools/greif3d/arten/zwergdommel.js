/* Zwergdommel */
"use strict";
const ufer = require("./_ufer.js");
/* großes helles Flügelfeld gegen dunklen Rücken, Schwingen schwarz */
const feder = kleid => (g, i, n, seite) => {
  if (seite !== "o") return null; const w = kleid === "w";
  if (g === "HS" || g === "HD") return { c: i % 2 ? "#17181c" : "#1b1d22" };
  if (g === "AS") return { c: "#1a1c21" };
  if (g === "SF") return w ? { c: "#4a3526", saum: ["#96744f", .12] } : { c: i % 2 ? "#16191f" : "#1b1f26" };
  if (g === "TF") return { c: w ? "#bb9465" : "#e2d0aa" };
  if (g === "GD" || g === "MD" || g === "KD") return { c: w ? i % 2 ? "#c49d6c" : "#bc9363" : i % 2 ? "#e8d9b6" : "#e2d0aa" };
  return null;
};
/* Zügel nur zart gelb, hinten am Hals kein Schwarz (sonst im Flug ein Klumpen unter dem Kopf) */
const farbe = (w, f) => w.kopf < .3 && w.u > 3.8 && f.c[0] < 70 && f.c[2] < 70 ? { c: [196, 168, 138], rand: null, randb: 0, typ: 0 } : w.kopf > .4 && f.c[0] > 150 && f.c[1] > 110 && f.c[2] < f.c[0] * .62 ? { c: f.c.map((x, i) => (x + [206, 184, 150][i]) / 2), rand: null, randb: 0 } : {};
const bau = kleid => ({ name: "Zwergdommel", laenge_cm: 35, spannweite_cm: 55, ...ufer({ id: "zwergdommel", kleid, typ: "reiher", sk: { HALS_LANG: false }, feder: feder(kleid), farbe, armruhe: kleid === "w" ? "#bb9465" : "#e2d0aa", vh: { schlag: 4, lauern: { g: 3.4, nick: -.6, duck: 1.5, vor: 1.12, hoch: -.84, winkel: -.35 }, pfahl: { g: 3, nick: .75, vor: -.6, hoch: 1.36, winkel: 1.45 }, gang: { schritt: 7, dauer: .7 } } }) });
/* Handschwingen angelegt nur an der Spitze schwarz, damit das helle Feld geschlossen bleibt; im Flug bleiben sie ganz schwarz */
module.exports = kleid => { const m = bau(kleid), c = (kleid === "w" ? [187, 148, 101] : [226, 208, 170]).map(e => (e / 255).toFixed(4)); m.glsl = { ...m.glsl, muster: m.glsl.muster + `if(g<.5&&falt<.4&&!un)c=mix(lin(vec3(${c})),c,smoothstep(.66,.74,y));` }; return m; };
