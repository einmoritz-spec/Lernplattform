/* Steinwälzer */
"use strict";
const ufer = require("./_ufer.js");
/* Rost gedämpft, Flügel in großen ruhigen Feldern aus Rost und Schwarz */
module.exports = kleid => {
  const ROST = { winter: "#7d6955", w: "#8c583a" }[kleid] || "#9c5430", DUNKEL = kleid === "winter" ? "#322b26" : "#1f1c1b";
  return { name: "Steinwälzer", laenge_cm: 23, spannweite_cm: 49, ...ufer({ id: "steinwaelzer", kleid, typ: "wat", vh: { pick: { takt: .4, n: 5, winkel: -.8 }, gang: { schritt: 4.5, dauer: .22 } },
    tiefe: 1.2,
    farbe: (q, f) => { const [r, g, b] = f.c; return r > 120 && g < r * .72 && b < g && q.bein < .5 ? { c: [r * .83, g * .9, b * 1.05], franse: .45 } : kleid === "winter" && r < 170 ? { c: [r * 1.18, g * 1.18, b * 1.18], franse: .45 } : { franse: .45 }; },
    feder: (g, i, n, seite) => { if (seite === "o" && (g === "AS" || g === "HS" && i > 5)) return { c: t => t < (g === "AS" ? .5 : .3) ? "#d4d1c9" : "#2d2a28" }; if (seite !== "o" || !/^(SF|KD|MD|GD|TF)$/.test(g)) return null; const dunkel = g === "TF" || g === "SF" && i % 8 < 3 || (g === "MD" || g === "GD") && i < 4; return dunkel ? { c: DUNKEL, saum: [ROST, .05] } : { c: ROST }; } }) };
};
