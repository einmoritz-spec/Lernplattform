/* Mäusebussard. 54 cm, Spannweite 122 cm */
art("maeusebussard", {
  name: "Mäusebussard", latein: "Buteo buteo", laenge: 54, groesse: 70, kreist: true,
  kette: [[-11, 13, 2.2, 1], [-7.5, 15.5, 4.6, 1], [-2.5, 20, 6.6, 1], [2.2, 26, 7.2, 1], [5, 32.5, 6.0, 1], [6.4, 38, 4.4, .98], [7.4, 41.6, 3.9, .92]],
  halsAb: 4.2, kopfAb: 5.3,
  plus: [[9.4, 41.6, 0, 3.0, 2.7, 2.4, 1.5]],
  schnabel: { ort: [1.10, .02], winkel: -6, laenge: 3.0, bogen: -.05, form: [[0, 1.25, -.75, .95, -.35], [.3, 1.2, -.75, .85, -.4], [.55, .95, -.7, .6, -.4], [.8, .35, -.62, .35, -.45], [.94, -.55, -1.15, .16, -.62], [1, -1.35, -1.5, .06, -1.4]], farbe: (t, h, z, ob) => t < .34 ? "#e8c32e" : M("#69727a", "#1c1e21", weich(.4, .8, t)) },
  auge: { ort: [.62, .26], r: .19, farbe: "#6b4620", pupille: .45 },
  bein: { ort: [-.5, 13, 2.6], lauf: 7, dicke: .55, zehe: 3.6, farbe: "#e6bd35", hose: 2.3, hoseFarbe: "#8a6748", fuss: [2.2, 0], neig: 12 },
  feder: { kopf: 1.1, rumpf: 3.0 },
  farbe(p) {
    const { x, y, v, kx, ky, kopf, w, s } = p;
    if (s > .72) return { c: M("#6a4b33", "#87664a", w), muster: ["#3f2b1d", 1, .22] };
    if (v > .3) return { c: M("#5b3f2b", "#6d4e37", w), saum: ["#8b6a4e", .12] };
    if (y > 27) return { c: M("#6d4e37", "#7d5c42", w), muster: ["#4c3424", 1, .3] };
    if (y > 22.5) return { c: M("#d9c7a8", "#b8997a", w), muster: ["#7d5a3e", 4, .3] };
    return { c: M("#c9b394", "#ab8c6c", w), muster: ["#6d4c34", 2, 2.2] };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return { c: (t) => t > (i < 5 ? .55 : .86) ? "#2f2824" : "#ece4d6", muster: ["#8d7a68", 2, 6] };
      case "AS": return { c: (t) => t > .86 ? "#3d332c" : "#d9cdbb", muster: ["#8d7a68", 2, 6] };
      case "ST": return { c: (t) => t > .9 ? "#5b4a3c" : "#d6c6ae", muster: ["#94806a", 2, 9] };
      case "UG": return { c: "#b9a084", muster: ["#7b5d44", 3, .6] };
      default: return { c: M("#7a5a40", "#5f4330", i % 3 / 3), saum: ["#a98a6a", .14] };
    }
    switch (g) {
      case "HS": return { c: (t) => t > .5 ? "#2b211b" : "#4b392c", muster: ["#33271f", 2, 6] };
      case "AS": return { c: "#574232", muster: ["#3a2b20", 2, 6] };
      case "ST": return { c: "#7d624b", muster: ["#4b382a", 2, 10], saum: ["#a88d72", .05] };
      default: return { c: M("#5b412e", "#6b4e39", i % 4 / 4), saum: ["#94765a", .10] };
    }
  },
  fluegel: { schulter: [7.2, 31], spitze: [-17.5, 5.5], hoehe: 11.5, bogen: .06, schulterfedern: 1, schirm: .66, ende: .2 },
  offen: { ort: [3.5, 30, 4.5], arm: 25, hand: 12, hs: [21, 27, 30.5, 32, 31, 27.5, 24, 22, 21, 20.5], breite: 2.3, tiefe: 21, nAS: 13, winkel: [16, 84, .85], finger: 5 },
  schwanz: { ort: [-10.5, 13.5], n: 12, laengen: [22, 22.4, 22.4, 22, 21.4, 20.5], breite: 5, ruhe: 5, winkel: 42 },
  gleiten: { arm: 10, hand: 4, pfeil: -4, pfeilHand: 6, biegung: .10 },
  schlag: { amp: 30, hub: 8, falte: 26 },
  haltungen: { ruhe: {}, flug: { kette: [[-13, 26], [-9, 26.4], [-3, 27], [3.6, 27.6], [9.5, 28.6], [14, 29.6], [17.4, 30.2]], schwanz: -40, beine: false, faecher: 58 } },
});
