/* Brandgans, Männchen im Prachtkleid. 62 cm, Spannweite 118 cm */
{
  const R = [[-23.32, 8.69, 2.01, 1.2], [-18.02, 6.78, 4.45, 1.28], [-9.54, 4.56, 7.31, 1.3], [0, 3.82, 8.16, 1.26], [9.01, 4.45, 7.21, 1.16], [14.2, 8.48, 4.88, 1.02], [15.99, 14.72, 3.28, .95], [17.03, 20, 3.28, .9], [18.29, 23.82, 3.47, .84]], H = (...k) => [...R.slice(0, 9 - k.length).map(p => p.slice(0, 3)), ...k];
  art("brandgans", {
    name: "Brandgans", latein: "Tadorna tadorna", laenge: 62, wasser: true, gruendelt: true, linie: 1.2, kette: R, halsAb: 4.6, kopfAb: 7,
    plus: [[20.74, 23.31, 0, 2.65, 2.45, 1.94, 1.63], [17.47, 22.29, 1.02, 3.06, 2.45, 1.94, 1.53], [16.45, 23.82, 0, 2.65, 2.55, 2.24, 1.43], [22.8, 24.4, 0, 1.15, 1.05, .85, .9]],
    schnabel: { ort: [.72, -.24], winkel: -15, laenge: 7.9, flach: true, bogen: 0.09, form: [[0, 1.97, -1.46, 1.05, -.9], [.2, 1.79, -1.4, 1.01, -.92], [.36, 1.17, -1.29, 1, -.87], [.54, .56, -1.14, 1.09, -.78], [.74, .31, -1.01, 1.22, -.67], [.88, .22, -.87, 1.18, -.56], [.96, .06, -.74, .88, -.5], [1, -.22, -.56, .43, -.45]], farbe: (t, h, z, ob) => t > .94 && Math.abs(z) < .5 ? "#6e2024" : ob ? oval(.42, .74, .03, .09, t, h) > .5 ? "#5e1719" : M("#a8232c", "#b8303a", t) : "#a0262e" },
    auge: { ort: [.24, .12], r: .14, farbe: "#33200f", ring: "#0d1512" },
    bein: { ort: [-3.18, -1.06, 3.71], lauf: 4.77, dicke: .48, zehe: 5.3, farbe: "#c08a86", schwimm: true, fuss: [-2.12, -6.36] },
    feder: { kopf: .56, rumpf: 1.85 }, streu: .08,
    farbe(p) {
      const { x, y, z, s, v, kx, ky, w } = p;
      if (Math.hypot((x - 23.3) / 1.55, (y - 24.4) / 1.3) < 1) return { c: "#b8303a", kahl: true, glanz: .5 };
      if (y > 13.2 + (x - 12) * .1) return { c: M(M("#0f1f1b", "#14302a", w), "#0c1114", weich(-.6, -1.6, ky)), glanz: 1, b: .4 };
      /* rostbrauner Gürtel um Brust und Vorderrücken */
      const vorn = 8.6 + (y - 4) * .16, hinten = 3.6 - (y - 4) * .12;
      if (s < .62 && x < vorn + w * .5 && x > hinten - w * .5) return { c: M("#8a4d27", "#76401f", w), saum: ["#9b5e35", .07], l: .85 };
      if (y < -1.6 && x < 10) return { c: "#26211f" };
      if (x < -15.2 && v < .15) return { c: M("#c39a68", "#b1875a", w), l: .85 };
      return { c: "#dbd8d1", b: .62 };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" ? { c: "#4b4644" } : g === "AS" ? { c: "#6d6865" } : g === "ST" ? { c: (t) => t > .84 ? "#191a1b" : "#dcd9d3" } : { c: "#e2dfda" };
      switch (g) {
        case "HS": return { c: "#17181a" };
        case "AS": return { c: (t) => t < .35 ? "#dad7d0" : i < n * .75 ? "#1f5a42" : "#7f4423", glanz: .9 };
        case "HD": return { c: (t) => t > .6 ? "#1a1b1d" : "#d9d6cf" };
        case "GD": case "MD": case "KD": return { c: "#dedbd5" };
        case "TF": return { c: (t, q) => q > .25 ? "#7a4022" : "#d9d6cf" };
        /* schwarzer Streif der Schulterfedern, darüber der weiße Rücken */
        case "SF": return i > 5 ? { c: "#17191a", glanz: .4 } : { c: "#dcd9d3" };
        default: return { c: (t) => t > .84 ? "#191a1b" : "#dedbd5" };
      }
    },
    fluegel: { schulter: [9.12, 6.47], spitze: [-23.85, 12.72], hoehe: 6.57, flanke: 0.36, bogen: 0, schulterfedern: 1.35, schirm: 0.84, ende: .2 },
    offen: { ort: [7.42, 8.48, 5.51], arm: 19.4, hand: 11.4, hs: [21.82, 22.6, 22.34, 21.56, 20.52, 19.35, 18.18, 17.27, 16.63, 16.11], breite: 2.49, tiefe: 15.4, nAS: 12, winkel: [6, 84, .85] },
    schwanz: { ort: [-22.26, 8.9], n: 16, laengen: [9, 9, 8.8, 8.4, 7.6, 6.6], breite: 2.6, ruhe: 9, winkel: -9 },
    schlag: { amp: 30, hub: 4, falte: 34 },
    haltungen: {
      ruhe: { beine: false },
      flug: { kette: [[-23.32, 7.42, 2.01], [-18.02, 6.57, 4.24], [-9.54, 5.94, 6.57], [0, 6.15, 7.1], [9.01, 7.21, 5.83], [17.46, 8.9, 3.92], [24.36, 10.39, 2.71], [30.84, 11.66, 2.81], [35.63, 12.51, 3.47]], beine: false, faecher: 24, schwanz: 7, kopf: 4 },
      schlaf: { kette: H([13.14, 7.63, 5.51], [13.36, 11.24, 4.08], [11.45, 13.78, 3.47], [9.96, 15.5, 3.47]), gier: 166, nick: -15, beine: false },
      putzen: { kette: H([14.2, 8.48, 4.88], [15.9, 12.51, 3.37], [15.9, 17.32, 3.23], [16.54, 19.22, 3.47]), gier: -128, nick: -40, beine: false },
      gruendeln: { kette: H([15.48, 2.33, 4.56], [22.16, -2.19, 2.91], [27.56, -6.96, 2.91], [30.6, -10.22, 3.47]), nick: 0, kopf: -42, beine: false },
    },
  });
}
