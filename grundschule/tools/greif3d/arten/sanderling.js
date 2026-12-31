/* Sanderling */
"use strict";
const ufer = require("./_ufer.js");
/* Winter: hellgrau mit dunklem Flügelbug; Pracht: rostbraun gedämpft, Flecken nicht hart */
module.exports = kleid => {
  const w = kleid === "winter", DECK = w ? "#b0b2b0" : "#73523c", SAUM = w ? "#cccdca" : "#ae9176";
  const m = { name: "Sanderling", laenge_cm: 20, spannweite_cm: 41, ...ufer({ id: "sanderling", kleid, typ: "wat", hinterzehe: 0, vh: { flink: 1.7, pick: { takt: .3, n: 6, tief: .5 }, gang: { schritt: 4.6, dauer: .10, max: 18, g: 7 } },
    tiefe: 1.2, armruhe: !w ? "#523c2e" : DECK, oberschwanz: !w ? "#523c2e" : undefined,
    farbe: (q, f) => { if (w) return {}; if (q.kopf < .3 && q.u > 1 && q.v > .4) return { c: [84, 62, 48], rand: [156, 108, 72], randb: .14, typ: 0 }; const d = ([r, g, b]) => r > 110 && g < r * .75 && b < g ? [r * .84, g * .92, b * 1.08] : [r, g, b], c = d(f.c); return f.mc ? { c, mc: d(f.mc).map((e, i) => e * .55 + c[i] * .45) } : { c }; },
    feder: (g, i, n, seite) => { if (seite === "o" && g === "AS") return { c: t => t < (.5) ? "#d4d1c9" : "#2d2a28" }; if (seite !== "o" || !/^(SF|KD|MD|GD|TF)$/.test(g)) return null; if (w && g === "KD" && i % 8 < 1) return { c: "#5a5b5f" }; if (!w) return { c: "#523c2e", muster: ["#2a1e17", 1, .2], saum: ["#9c6c48", .07] }; return { c: DECK, saum: [SAUM, .05] }; } }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
