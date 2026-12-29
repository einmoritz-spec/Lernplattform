/* Zwergtaucher im Prachtkleid. 26 cm, Spannweite 42 cm. Kleiner runder Federball mit hellem flauschigem Heck, kastanienbrauner Wange und gelbem Schnabelwinkel */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("zwergtaucher", {
  name: "Zwergtaucher", latein: "Tachybaptus ruficollis", laenge: 25, groesse: 44, wasser: true, taucht: true, linie: .1,
  kette: [[-7.6, 2.6, 2.0, 1.25], [-5.8, 2.2, 3.1, 1.3], [-2.2, 1.7, 4.1, 1.3], [1.8, 1.6, 4.1, 1.26], [4.9, 2.3, 3.3, 1.15], [6.2, 4.8, 2.2, 1.02], [6.4, 6.8, 1.65, 1], [6.8, 8.3, 1.65, .95], [7.4, 9.0, 1.8, .92]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[8.4, 9.1, 0, 1.3, 1.1, .95, 1], [7.0, 8.0, .4, 1.5, 1.2, 1.1, 1], [-8.3, 3.0, 0, 1.2, 1.4, 1.8, 1.4]],
  schnabel: { ort: [1.10, -.16], winkel: -8, laenge: 2.0, unter: .97, form: [[0, .52, -.46, .42, -.06], [.35, .38, -.36, .30, -.06], [.7, .22, -.2, .18, -.04], [.92, .08, -.08, .07, -.02], [1, .01, -.03, .02, -.01]], farbe: (t, h) => t > .86 ? "#cfc9b4" : t < .2 && h < .62 ? "#d8d294" : "#1c1a1a" },
  auge: { ort: [.55, .18], r: .165, farbe: "#6b2d18", pupille: .30 },
  bein: { ort: [-7, 2.0, 1.3], lauf: 2.4, dicke: .26, zehe: 2.8, farbe: "#4e564a", schwimm: true, fuss: [-6, -4], flug: [-1, -.10] },
  feder: { kopf: .36, rumpf: .85 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .62) {
      if (oval(1.02, -.36, .26, .21, kx, ky, .15) > .5) return { c: glatt(M("#cfc890", "#ddd7a4", w)), l: .5 };
      if (ky > -.02 + .10 * kx || kx > .85 && ky > -.5 || kx < -.75 - ky * .15) return { c: M("#1d1614", "#2b211c", w), glanz: .3, l: .9 };
      if (ky > -2.6) return { c: M(M("#571f12", "#6b2a18", w), "#3a1e15", weich(-1.6, -2.8, ky)), glanz: .25 };
    }
    const heck = weich(-5.4, -9.4, x + (w - .5) * 2.6 + Math.max(0, y - 2.8) * .9);
    if (v > .45 && heck < .3) return { c: M("#2b211b", "#3a2e26", w), saum: ["#4c3d32", .10], l: 1.1, b: .38 };
    if (x > 3.5) return { c: M("#3a261d", "#4c3327", w), l: 1.1, b: .36 };
    return { c: M(M(M("#45342a", "#5e4839", w), "#836950", weich(1, -5, x) * .7 * w), M("#ab9274", "#cdb99c", w), heck * .9), l: 1.4, b: .28, heb: .16 + heck * .24 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" ? { c: "#8d847c", saum: ["#746b63", .12] } : { c: "#dedad3" };
    switch (g) {
      case "HS": return { c: "#43372f" };
      case "AS": return n === 8 ? { c: "#372c25" } : { c: (t) => t > .72 ? "#d9d3ca" : "#5a4b41" };
      default: return { c: M("#2d231d", "#3d3028", i % 5 / 5), saum: ["#4f4035", .10] };
    }
  },
  fluegel: { schulter: [3.8, 2.7], spitze: [-7.2, 3.4], hoehe: 4.2, flanke: .34, dicke: .014, bogen: .02, schulterfedern: 1.2, schirm: .80 },
  offen: { ort: [3.4, 3.4, 2.6], arm: 6.9, hand: 4.4, hs: [6.7, 7.1, 7.1, 6.8, 6.4, 5.9, 5.5, 5.2, 5, 4.8], breite: .62, tiefe: 4.9, nAS: 12, winkel: [10, 84, .8] },
  schlag: { amp: 50, hub: 8, falte: 28 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 156, nick: -10, kette: [[-8.0, 3.0], [-6.0, 2.3], [-2.2, 1.6], [1.8, 1.5], [4.4, 2.3], [5.0, 4.2], [4.2, 5.6], [3.6, 6.4], [4.0, 7.0]] },
    tauchen: { beine: false, nick: -46, kette: [[-8.0, 1.6], [-6.0, 1.8], [-2.2, 1.9], [1.8, 2.0], [5.2, 2.3], [7.8, 3.0], [9.4, 2.9], [10.8, 1.9], [11.4, 1.3]] },
    flug: { beine: "flug", kette: [[-8.0, 3.0, 1.9], [-6.0, 2.8, 2.9], [-2.2, 2.6, 3.6], [1.8, 2.7, 3.5], [4.9, 3.1, 2.6], [7.4, 3.6, 1.8], [9.6, 4.2, 1.45], [11.6, 4.7, 1.5], [12.4, 5.0]] },
  },
});
}
