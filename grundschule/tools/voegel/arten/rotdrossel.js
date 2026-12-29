/* braucht: singdrossel */
/* Rotdrossel. 21 cm, Spannweite 34 cm. Wintergast aus dem Norden mit cremeweißem Überaugenstreif und rostroten Flanken */
art("rotdrossel", nach(ARTEN.singdrossel, .96, {
  name: "Rotdrossel", latein: "Turdus iliacus", laenge: 21, groesse: 54,
  farbe: zonen([[strich([[1.0, .22], [.4, .44], [-.4, .42], [-1.15, .10]], .115), "#d8cbae", "#e4d8be"], [strich([[.8, -.40], [.2, -.72], [-.3, -1.05]], .07), "#3b2e23", "#4b3c2f"], [strich([[.9, -.26], [.2, -.5], [-.7, -.62]], .08), "#d5c8ac", "#e0d5bc"], [p => p.kx > -1.15 && p.ky > -.62, "#55432f", "#654f3a"], [p => p.v > .18 + .1 * p.r, "#5d4a37", "#6d5844"], [p => p.x > -4 && p.x < 1.6 && p.z > 1.55 && p.y < 7.6 && p.y > 4.2, "#94452a", "#a55437", { l: 1.4, b: .26 }], [immer, "#dcd7cb", "#e7e3d8", { l: 1.35, b: .25 }]]),
  zusatz(v, h) { Vogel.tupfen(v, h, q => q.x < -3 || q.v > .22 || q.w > (q.x < .5 ? .35 : .9) ? null : { l: misch(.7, 1.0, q.w), b: misch(.17, .25, q.w), c: M("#33271d", "#4a3a2c", q.w), pfeil: .1 }); },
  schwinge: schwingen({ HS: saum("#4b3d30", "#85705a", .1), GD: saum("#594737", "#a38d70", .12), ST: "#574635", x: ["#5d4a37", "#6b5642"] }, { x: "#9c4c30" }),
}));
