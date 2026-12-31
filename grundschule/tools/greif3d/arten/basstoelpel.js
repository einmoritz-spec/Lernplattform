/* Basstölpel. -wasser ist derselbe Vogel schwimmend */
"use strict";
const ufer = require("./_ufer.js");
const WEISS = "#f1f1ee", SCHWARZ = "#191a1d", LINIE = [46, 52, 60], HORN = [192, 206, 214];
/* Gesicht glatt: schwarzer Zügel bis zum Schnabel und Strich am Mundwinkel, rund ums Auge blaugrau, sonst zartes Goldgelb */
const glatt = c => ({ c, typ: 0, randb: 0, mc: c });
const gesicht = (w, f) => { if (w.kopf > .3 && w.kz > .2) { const dx = w.kx - 1.04, dy = w.ky - .18, r = Math.hypot(dx, dy);
  if (dx > 0 && w.ky < .33 - .1 * dx && w.ky > .0 + .05 * dx || w.kx > .7 && w.kx < 1.5 && w.ky < -.02 && w.ky > -.14) return glatt([24, 27, 32]);
  if (r < .27) return glatt([66, 80, 94]); if (w.kx > .95 && w.ky < 0 && w.ky > -.55) return glatt([158, 172, 178]); }
  const c = f.c; return c[0] - c[2] > 30 ? { c: [c[0] * .96, c[1] * 1.03, c[2] + (c[0] - c[2]) * .1] } : {}; };
/* Schnabel: dunkle Schnabelspalte, Längsfurche an jeder Seite und eine feine Linie am Ansatz. hoch .5 ist die Schneide */
const schnabelfarbe = (t, h) => Math.abs(h - .5) < .04 || t < .055 || t < .86 && Math.abs(h - .645) < .025 ? LINIE : t > .9 ? [176, 188, 196] : HORN;
module.exports = kleid => ({ name: "Basstölpel", laenge_cm: 92, spannweite_cm: 175, ...ufer({ id: "basstoelpel", kleid, typ: "moewe", schwimmer: true, app: { bau: kleid === "wasser" ? "schwimmer" : "steher" }, gleiten: .6, vh: { schlag: 2.4, segeln: 1, pick: { g: .1, hoch: .8, winkel: -1.35 } }, schnabelfarbe, faecher: 22, iris: [178, 218, 232], pupille: .4,
  /* Schnabelansatz etwas tiefer in die Stirn, sonst klafft dort eine dunkle Kerbe; Schwanz spitz */
  alt: A => { A.schnabel.ort = [A.schnabel.ort[0] + .08, A.schnabel.ort[1]]; A.schnabel.laenge += .2; const F = A.schnabel.form; A.schnabel.form = F.map((z, i) => i < 2 ? [z[0], z[1] * (i ? 1 : 1.12), z[2], z[3], z[4]] : z); A.schwanz.laengen[0] = 21; A.plus[1][4] *= .88; A.plus[1][3] *= .95; A.plus[2][0] -= .7; A.plus[2][3] *= .72; },
  farbe: gesicht, armruhe: "#f1f1ee", oberschwanz: "#f1f1ee",
  /* Deckfedern reinweiß ohne graue Ränder, Handschwingen schwarz */
  feder: (g, i, n, seite) => g === "HS" ? { c: t => i > 2 && t < (i > 4 ? .6 : .3) ? WEISS : SCHWARZ } : /^(AS|TF|GD|MD|KD|SF)$/.test(g) ? { c: WEISS } : null }) });
