/* Blässhuhn. 38 cm, Spannweite 75 cm. Schiefergrau, Kopf schwarz, weißer Schnabel mit Stirnschild, runder hoher Rücken, winziger Schwanz */
art("blaesshuhn", {
  name: "Blässhuhn", latein: "Fulica atra", laenge: 38, wasser: true, taucht: true, linie: .2,
  kette: [[-13.0, 4.2, 1.8, 1.2], [-9.6, 3.8, 3.8, 1.26], [-3.6, 2.9, 5.5, 1.26], [2.4, 2.6, 5.6, 1.22], [7.6, 3.4, 4.5, 1.1], [10.0, 6.6, 3.0, 1], [10.6, 9.8, 2.15, 1], [11.0, 12.2, 2.2, .95], [11.9, 13.1, 2.3, .88]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[13.2, 13.0, 0, 1.6, 1.6, 1.3, 1.2], [13.9, 14.0, 0, .75, 1.35, .52, .6], [11.4, 11.8, .5, 1.9, 1.6, 1.3, 1.2]],
  schnabel: { ort: [1.02, -.06], winkel: -22, laenge: 3.1, unter: .92, form: [[0, 1.10, -.80, .62, -.22], [.2, .92, -.76, .56, -.24], [.5, .66, -.62, .44, -.22], [.8, .30, -.42, .28, -.18], [.94, .02, -.28, .14, -.16], [1, -.14, -.20, .04, -.18]], farbe: (t, h, z, ob) => M("#cfc7b8", "#dcd7cc", h) },
  auge: { ort: [.36, .16], r: .175, farbe: "#a3221a", pupille: .24 },
  bein: { ort: [-9, 1.6, 1.8], lauf: 5.4, dicke: .42, zehe: 7, farbe: "#7f8a78", schwimm: true, fuss: [-7, -7], flug: [-1, -.10] },
  feder: { kopf: .5, rumpf: 1.6 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .74) { if (flaeche([[2, -.5], [1.02, -.42], [.86, .20], [.66, .86], [.70, 1.30], [2, 1.5]], kx, ky, .04) > .5 && p.kz < .30) return { c: [1.0, .98, .93], kahl: true, glanz: .3 }; return { c: M("#131417", "#1c1e21", w), glanz: .35 }; }
    if (s > .60) return { c: M("#17181b", "#212327", w), glanz: .25 };
    if (v > .45) return { c: M("#26272a", "#313336", w), saum: ["#3f4246", .10], b: .42 };
    return { c: M("#282a2d", "#35373b", w), saum: ["#3f4246", .08], b: .42, heb: .06 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#77797c", saum: ["#606265", .12], } : { c: "#4d5054" };
    switch (g) {
      case "HS": return { c: "#2b2c2f" };
      case "AS": return n === 8 ? { c: "#303236" } : { c: "#33353a", muster: ["#eceae4", 3, .93] };
      case "ST": return { c: "#1c1d1f" };
      default: return { c: M("#2b2d31", "#373a3e", i % 5 / 5), saum: ["#43464b", .08] };
    }
  },
  fluegel: { schulter: [6.6, 3.9], spitze: [-13.8, 4.5], hoehe: 5.8, flanke: .28, dicke: .014, bogen: .03, schulterfedern: 1.2, schirm: .80 },
  offen: { ort: [5.6, 5, 3.6], arm: 12.6, hand: 7.8, hs: [12.2, 13.2, 13.6, 13.4, 12.8, 12, 11.2, 10.5, 10, 9.7], breite: 1.2, tiefe: 10.2, nAS: 12, winkel: [12, 84, .8] },
  schwanz: { ort: [-12.8, 4.4], n: 14, laengen: [4.4, 4.3, 4.0, 3.4, 2.8], breite: 1.5, ruhe: 14, winkel: 4, dach: .5 },
  schlag: { amp: 44, hub: 8, falte: 30 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 160, nick: -12, kette: [[-13.0, 4.2], [-9.6, 3.8], [-3.6, 2.9], [2.4, 2.6], [7.2, 3.4], [8.4, 5.8], [6.8, 7.8], [5.8, 8.8], [6.5, 9.6]] },
    tauchen: { beine: false, nick: -46, kette: [[-13.0, 2.6], [-9.6, 2.8], [-3.6, 3.0], [2.4, 3.1], [8.0, 3.4], [12.0, 4.4], [14.6, 4.2], [16.8, 2.6], [17.6, 1.7]] },
    flug: { beine: "flug", faecher: 24, kette: [[-13.0, 4.2, 1.5], [-9.6, 4.0, 3.1], [-3.6, 3.7, 4.5], [2.4, 3.8, 4.6], [7.6, 4.3, 3.6], [11.6, 5.0, 2.5], [15.4, 5.8, 1.9], [18.6, 6.5, 2.0], [19.8, 6.9]] },
  },
});
