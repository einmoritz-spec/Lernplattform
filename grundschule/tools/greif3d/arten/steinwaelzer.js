/* Steinwälzer */
"use strict";
const ufer = require("./_ufer.js");
/* Rost gedämpft, Flügel in großen ruhigen Feldern aus Rost und Schwarz */
module.exports = kleid => {
  const ROST = { winter: "#7d6955", w: "#8e5534" }[kleid] || "#a65528", DUNKEL = kleid === "winter" ? "#322b26" : "#1f1c1b";
  const m = { name: "Steinwälzer", laenge_cm: 23, spannweite_cm: 49, ...ufer({ id: "steinwaelzer", kleid, typ: "wat", vh: { pick: { takt: .4, n: 5, winkel: -.8 }, gang: { schritt: 4.5, dauer: .22 } },
    tiefe: 1.2, armruhe: DUNKEL,
    farbe: (q, f) => { const [r, g, b] = f.c; return r > 120 && g < r * .72 && b < g && q.bein < .5 ? { c: [r * .86, g * .86, b * .95], franse: .45 } : kleid === "winter" && r < 170 ? { c: [r * 1.18, g * 1.18, b * 1.18], franse: .45 } : { franse: .45 }; },
    feder: (g, i, n, seite) => { if (seite === "o" && g === "AS") return { c: t => t < (.5) ? "#d4d1c9" : "#2d2a28" }; if (seite !== "o" || !/^(SF|KD|MD|GD|TF)$/.test(g)) return null; const dunkel = g === "TF" || g === "SF" && i % 8 < 3 || (g === "MD" || g === "GD") && i < 4; return dunkel ? { c: DUNKEL, saum: [ROST, .05] } : { c: ROST }; } }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
