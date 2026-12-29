/* Teichhuhn. 33 cm, Spannweite 53 cm. Hoch auf dem Wasser, Schwanz gestelzt mit weißen Seiten, weißer Flankenstrich, roter Schild und gelbe Schnabelspitze */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("teichhuhn", {
  name: "Teichhuhn", latein: "Gallinula chloropus", laenge: 33, groesse: 52, wasser: true, linie: .7,
  kette: [[-10.4, 5.4, 1.7, 1.15], [-7.6, 4.4, 3.1, 1.2], [-2.6, 3.0, 4.4, 1.2], [2.2, 2.6, 4.4, 1.16], [6.0, 3.4, 3.5, 1.08], [8.0, 6.2, 2.4, 1], [8.7, 8.8, 1.75, 1], [9.1, 10.8, 1.75, .95], [9.8, 11.6, 1.85, .88]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[10.8, 11.5, 0, 1.3, 1.25, 1.0, 1], [11.35, 12.3, 0, .6, .95, .42, .5]],
  schnabel: { ort: [1.00, -.06], winkel: -18, laenge: 2.8, unter: .93, form: [[0, .88, -.60, .50, -.16], [.2, .74, -.58, .44, -.17], [.5, .52, -.48, .34, -.15], [.8, .22, -.32, .21, -.12], [.94, .0, -.2, .1, -.11], [1, -.10, -.15, .03, -.13]], farbe: (t) => t > .62 ? "#d8c22e" : "#b3201c" },
  auge: { ort: [.36, .14], r: .175, farbe: "#6a2216", pupille: .26 },
  bein: { ort: [-6.4, 2.2, 1.4], lauf: 4.6, dicke: .34, zehe: 6, farbe: "#8e9640", fuss: [-5, -6], flug: [-1, -.10] },
  feder: { kopf: .42, rumpf: 1.3 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .74) { if (flaeche([[2, -.5], [1.02, -.42], [.86, .20], [.66, .86], [.70, 1.32], [2, 1.5]], kx, ky, .04) > .5 && p.kz < .32) return { c: [.80, .13, .11], kahl: true, glanz: .4 }; return { c: M("#1a1c21", "#24272d", w), glanz: .3 }; }
    if (x < -8.0 - (5 - y) * .35 + w * .5 && y < 6.6 - (x + 10) * .4 && y > 2.6) return p.z > .8 ? { c: glatt("#f1f0ec"), l: 1.3 } : { c: "#17181a" };
    if (v > .42) return { c: M("#352b22", "#43372b", w), saum: ["#4e4132", .08], b: .42 };
    if (linie([[3.6, 3.5], [1, 2.9], [-3.6, 2.5]], x, y, (.10 + .42 * w * (.6 + .4 * Math.sin(x * 2.1)))) > .5) return { c: glatt("#f0efea"), l: 1.3, b: .36, heb: .22 };
    return { c: M("#2d3137", "#3a3f46", w), saum: ["#434950", .08], b: .42, heb: .06 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#6f7072", saum: ["#5a5b5d", .12] } : g === "ST" ? { c: i > 3 ? "#efeeea" : "#202123" } : { c: "#62666b", saum: ["#a8aaac", .10] };
    switch (g) {
      case "HS": return { c: "#322c26" };
      case "AS": return { c: "#3c342b" };
      case "HD": return { c: "#38312a" };
      case "ST": return { c: "#1f1c19" };
      default: return { c: M("#362c22", "#45392c", i % 5 / 5), saum: ["#514434", .08] };
    }
  },
  fluegel: { schulter: [5.2, 4.1], spitze: [-11.2, 5.8], hoehe: 4.6, flanke: .32, dicke: .014, bogen: .02, schulterfedern: 1.2, schirm: .78 },
  offen: { ort: [4.6, 4.8, 2.9], arm: 8.8, hand: 5.4, hs: [8.6, 9.3, 9.6, 9.4, 9, 8.5, 8, 7.6, 7.3, 7.1], breite: .86, tiefe: 7.6, nAS: 11, winkel: [14, 84, .8] },
  schwanz: { ort: [-10.2, 5.7], n: 12, laengen: [6.4, 6.3, 5.9, 5.2, 4.4], breite: 1.5, ruhe: 14, winkel: -30, dach: .9 },
  schlag: { amp: 48, hub: 8, falte: 34 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 160, nick: -12, kette: [[-10.4, 5.4], [-7.6, 4.4], [-2.6, 3.0], [2.2, 2.6], [5.6, 3.4], [6.6, 5.6], [5.4, 7.2], [4.6, 8.0], [5.2, 8.7]] },
    flug: { beine: "flug", faecher: 24, schwanz: 26, kette: [[-10.4, 4.8, 1.4], [-7.6, 4.3, 2.6], [-2.6, 3.8, 3.6], [2.2, 3.8, 3.6], [6.0, 4.2, 2.9], [9.2, 4.9, 2.0], [12.2, 5.6, 1.6], [14.8, 6.2, 1.65], [15.8, 6.6]] },
  },
});
}
