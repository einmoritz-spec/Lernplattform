/* Fasan, Hahn mit weißem Halsring. 84 cm, davon 40 cm Schwanz, Spannweite 80 cm */
art("fasan", {
  name: "Fasan", latein: "Phasianus colchicus", laenge: 86, groesse: 84, nah: 6.4,
  kette: [[-12, 18.4, 1.9, 1.1], [-9, 18.8, 4.6, 1.1], [-3, 20, 7, 1.08], [4, 22.4, 7.6, 1.05], [9.6, 26.6, 6, 1.02], [12.4, 31.8, 3.9, .98], [13.2, 36.4, 2.9, .96], [15.2, 39.2, 2.8, .9]],
  halsAb: 4.4, kopfAb: 6.2,
  plus: [[16.8, 38.8, 0, 1.9, 1.8, 1.5, 1.2], [-1.6, 16.4, 2.8, 2.8, 2.8, 2.2, 2.2]],
  schnabel: { ort: [1.16, -.10], winkel: -20, laenge: 2.9, unter: .86, bogen: -.10, form: [[0, .7, -.55, .58, -.12], [.35, .6, -.5, .46, -.14], [.7, .36, -.42, .28, -.18], [.92, .04, -.32, .12, -.2], [1, -.16, -.26, .04, -.24]], farbe: (t) => M("#b9b193", "#cdc6ab", t) },
  auge: { ort: [.42, .20], r: .15, farbe: "#c98a2e", ring: "#5a1512", pupille: .32 },
  bein: { ort: [-1.6, 16, 3], lauf: 7.4, dicke: .55, zehe: 5, farbe: "#8a8174", fuss: [.6, 0], neig: 14 },
  feder: { kopf: .62, rumpf: 2 },
  farbe(p) {
    const { x, y, z, s, v, kx, ky, kz, w, r } = p;
    if (s > .80) {
      if (oval(.42, -.02, .76, .68, kx, ky, .1) > .5 && ky < .74 && kx < 1.25) return { c: M("#a3231d", "#8a1a18", w), l: .55, b: .5, glanz: .1 };
      if (ky > .62 && kx < -.35 && kx > -1.1 && kz > .25 && kz < .8 && w > .3) return { c: "#1d4a44", l: 3, b: .18, heb: .55, glanz: 1 };
      return { c: M(ky > .6 ? "#3d5a40" : "#123f3a", ky > .6 ? "#566a48" : "#1a3158", w * .6 + weich(0, -1.4, ky) * .4), glanz: 1.3, b: .4 };
    }
    if (s > .755) return { c: M("#12283f", "#1c3f4a", w), glanz: 1.3, b: .4 };
    if (s > .705) return { c: "#e9e6de", b: .45, l: .8 };
    if (x < -5.5 + w * 1.5 && v > -.1) return { c: M("#7d4a2c", "#8a6b45", w), saum: ["#5a6a52", .16], b: .42 };
    if (y < 16.2 + w && x < 6) return { c: M("#2c1c16", "#3f281d", w), b: .42 };
    if (v > .35 && x < 9) return { c: M("#7a3f20", "#93592c", w), muster: ["#e0c593", 5, .52], saum: ["#1f1512", .13], b: .5 };
    if (x < 3.4) return { c: M("#ad7430", "#96562a", w), muster: ["#1c1414", 3, .82], b: .48, glanz: .3 };
    return { c: M("#6b2b18", "#7e3a1e", w), saum: ["#1f1418", .15], b: .54, glanz: .8 };
  },
  schwinge(g, i, n, seite) {
    if (g === "ST") return seite === "u" ? { c: "#6f5a44", muster: ["#4a3a2e", 2, 12] } : { c: (t, q) => Math.abs(q) > .62 ? "#7f4a32" : "#a08358", muster: ["#2c201a", 2, i < 2 ? 17 : 12] };
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#a89c89", muster: ["#83776a", 2, 7] } : { c: "#c3b8a4" };
    switch (g) {
      case "HS": return { c: "#75685a", muster: ["#978872", 2, 7] };
      case "AS": return { c: "#7a6a57", muster: ["#968468", 2, 6] };
      case "HD": return { c: "#857866" };
      case "TF": return { c: "#6d5036", saum: ["#c1a273", .16], muster: ["#3d2c20", 1, .35] };
      case "SF": return { c: M("#6f3d22", "#875231", i % 4 / 4), muster: ["#d8bd8a", 5, .58], saum: ["#4a2718", .12] };
      case "GD": return { c: "#93857a", saum: ["#7d4426", .20] };
      default: return { c: M("#9f9688", "#b0a693", i % 3 / 3), saum: ["#80604a", .12] };
    }
  },
  fluegel: { schulter: [9.4, 26], spitze: [-12.4, 18], hoehe: 11, flanke: .06, bogen: .06, schulterfedern: 1.25, schirm: .86, ende: .34, dicke: .022 },
  offen: { ort: [6.5, 27.4, 4.6], arm: 14, hand: 7.4, hs: [12, 15, 16.4, 16.8, 16.6, 16, 15.2, 14.4, 14, 13.6], breite: 1.7, tiefe: 13.4, nAS: 13, winkel: [16, 84, .8] },
  schwanz: { ort: [-10.4, 18.8], n: 18, laengen: [40, 36, 30, 23, 17, 13, 10], breite: 3, weite: .8, dach: .5, ruhe: 5, winkel: -2, spitz: true, bogen: -.04 },
  gleiten: { arm: 12, hand: -14, pfeil: -4, pfeilHand: 10, biegung: .06 },
  schlag: { amp: 46, hub: 14, falte: 34 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-13, 24.4], [-10, 23.8], [-4, 22.6], [3.2, 21, 7.4], [9.6, 18, 5.8], [14.2, 13.6, 3.7], [17, 9.4, 2.85], [19.4, 7]], kopf: -76, schwanz: 6 },
    flug: { kette: [[-13, 26.4], [-9.8, 26.4, 4], [-3.6, 26, 6.2], [3.6, 26.4, 7], [10, 27.6, 5.6], [15, 29.2, 3.6], [18.6, 30.8, 2.8], [21.6, 32.4]], kopf: -12, beine: false, faecher: 12 },
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 3.4 }, { x: -3.6 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -1.4 }, { x: 2.4, y: 3 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }];
  },
});
/* Henne: sandbraun mit dunklen Pfeilflecken, kleiner Kopf ohne Rot und Ohrfedern, kürzerer Schwanz. 60 cm */
art("fasan-w", {
  ...ARTEN.fasan, name: "Fasan, Henne", laenge: 66, groesse: 72,
  plus: [[16.6, 38.8, 0, 1.9, 1.7, 1.45, 1.2], [-1.6, 16.4, 2.8, 2.8, 2.8, 2.2, 2.2]],
  schnabel: { ...ARTEN.fasan.schnabel, laenge: 2.6, farbe: (t, h, z, ob) => M("#8d8474", "#6f675b", ob ? .8 : .1) },
  auge: { ...ARTEN.fasan.auge, farbe: "#6b4424", ring: "#c4b293", pupille: .4 },
  feder: { kopf: .55, rumpf: 1.9 }, streu: .1,
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .80) { const k = weich(.45, .8, ky + kx * .1), hell = Math.max(oval(.4, -.02, .55, .42, kx, ky, .4) * .7, weich(-.5, -.95, ky) * weich(-.3, .4, kx)), ohr = oval(-.55, -.05, .3, .22, kx, ky, .5) * .32; return { c: M(M(M("#b09a78", "#9d8765", w), "#c9b799", hell), "#5b4733", Math.max(k * .75, ohr)), muster: ["#6a5540", 4, .15 * (1 - hell)], b: .42 }; }
    if (s > .64) return { c: M("#ac9472", "#97805f", w), muster: ["#6d5742", 5, .62], b: .5, l: .8, glanz: s > .7 ? .2 : 0 };
    if (y < 16.4 + w && x < 6) return { c: M("#b8a585", "#a99474", w), b: .42 };
    if (v > .35 && x < 9) return { c: M("#4b3829", "#5b4533", w), saum: ["#c1a884", .17], muster: ["#a5825a", 5, .5], b: .52 };
    if (x < -8) return { c: M("#94795a", "#a68b69", w), muster: ["#4a3727", 5, .5], b: .46 };
    return { c: M("#b7a283", "#a6916f", w), muster: ["#5a4533", 5, .60], b: .46, l: .95 };
  },
  schwinge(g, i, n, seite) {
    if (g === "ST") return seite === "u" ? { c: "#97836a", muster: ["#5c4a39", 2, 9] } : { c: (t, q) => Math.abs(q) > .6 ? "#9c7a57" : "#ab9270", muster: ["#443223", 2, i < 2 ? 11 : 9] };
    if (seite === "u") return ARTEN.fasan.schwinge(g, i, n, seite);
    switch (g) {
      case "HS": return { c: "#7b6c59", muster: ["#b09c7c", 2, 7] };
      case "AS": return { c: "#7a6954", muster: ["#ab9674", 2, 6] };
      case "HD": return { c: "#85745f", muster: ["#ab9674", 2, 4] };
      case "TF": return { c: "#5c4735", saum: ["#c9b18b", .16], muster: ["#97795a", 2, 6] };
      case "SF": return { c: M("#4d3a2b", "#5f4836", i % 4 / 4), saum: ["#c6ae89", .16], muster: ["#a07c54", 5, .5] };
      default: return { c: M("#6e5842", "#80684f", i % 3 / 3), saum: ["#c3ab87", .18], muster: ["#4a3828", 5, .55] };
    }
  },
  schwanz: { ...ARTEN.fasan.schwanz, laengen: [23, 21.5, 18.5, 15.5, 12.5, 10, 8.5], breite: 2.8 },
});
