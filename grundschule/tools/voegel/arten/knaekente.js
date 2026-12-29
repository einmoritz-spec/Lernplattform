/* Knäkente, Männchen im Prachtkleid. 39 cm, Spannweite 63 cm */
{
  const R = [[-14.96, 5.58, 1.29, 1.2], [-11.56, 4.35, 2.86, 1.28], [-6.12, 2.92, 4.69, 1.3], [0, 2.45, 5.24, 1.26], [5.78, 2.86, 4.62, 1.16], [9.11, 5.44, 3.13, 1.02], [10.64, 8.58, 2.3, .95], [11.49, 10.92, 2.3, .9], [12.48, 12.27, 2.48, .84]], H = (...k) => [...R.slice(0, 9 - k.length).map(p => p.slice(0, 3)), ...k];
  /* weißer Überaugenstreif bis in den Nacken */
  const BRAUE = [[.62, .34], [.3, .56], [-.2, .66], [-.7, .48], [-1.1, .05], [-1.45, -.65]];
  art("knaekente", {
    name: "Knäkente", latein: "Spatula querquedula", laenge: 39, wasser: true, gruendelt: true, linie: 1.16, kette: R, halsAb: 4.6, kopfAb: 7,
    plus: [[14.23, 11.61, 0, 1.9, 1.53, 1.39, 1.17], [11.89, 11.17, .73, 2.19, 1.75, 1.39, 1.09], [11.16, 12.12, 0, 1.9, 1.82, 1.61, 1.02]],
    schnabel: { ort: [.72, -.24], winkel: -17, laenge: 5.1, flach: true, bogen: 0.03, form: [[0, 1.12, -.91, .65, -.56], [.2, 1.01, -.88, .63, -.57], [.36, .66, -.8, .62, -.55], [.54, .35, -.71, .68, -.49], [.74, .2, -.63, .76, -.42], [.88, .14, -.55, .74, -.35], [.96, .03, -.46, .55, -.32], [1, -.14, -.35, .27, -.28]], farbe: (t, h, z, ob) => ob ? M("#3d4147", "#2a2c30", t) : "#2d2f32" },
    auge: { ort: [.26, .1], r: .165, farbe: "#33200f", ring: "#20140e" },
    bein: { ort: [-2.04, -.68, 2.38], lauf: 3.06, dicke: .31, zehe: 3.4, farbe: "#6e7070", schwimm: true, fuss: [-1.36, -4.08] },
    feder: { kopf: .31, rumpf: 1.19 }, streu: .08,
    farbe(p) {
      const { x, y, z, s, v, kx, ky, w } = p;
      if (s > .72) {
        if (linie(BRAUE, kx, ky, .15 - .05 * weich(-.6, -1.5, kx), .2) > .5) return { c: "#e2dfd8", b: .42 };
        const oben = ky > .52 || kx < -.6 && ky > .5 + 1.07 * (kx + .7); return oben ? { c: M("#2e221d", "#3d2d25", w), b: .42 } : { c: M("#5c3d30", "#4d3228", w), muster: ["#8a6b58", 1, .12], b: .42 };
      }
      if (x < -10.4 + (y - 3) * .1) return { c: "#a5977d", muster: ["#443830", 4, .28], l: .85 };
      if (y < -.6 && x < 5) return { c: "#d6d2c9" };
      if (x > 2.6 + Math.abs(y - 3) * .12) return { c: M("#4f3d2e", "#433327", w), saum: ["#8b7157", .15], muster: ["#7a624a", 5, .45], l: .7 };
      if (v > .55) return { c: M("#463a30", "#53463a", w), saum: ["#7d6b58", .12] };
      return { c: M("#acaeb0", "#9d9fa1", w), muster: ["#5f6163", 7, 6] };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#98938d", saum: ["#807b75", .1] } : g === "ST" ? { c: "#a89f92" } : g === "UK" ? { c: "#5e5a56" } : { c: "#d6d3cd" };
      switch (g) {
        case "HS": return { c: M("#554c44", "#6b625a", i / n), saum: ["#8f867c", .1] };
        /* grüner Spiegel zwischen zwei weißen Binden */
        case "AS": return { c: (t) => t > .86 ? "#e6e3dc" : t < .45 ? "#6a635c" : "#2b5f4a", glanz: .9 };
        case "GD": return { c: (t) => t > .72 ? "#e6e3dc" : "#8595a3" };
        case "MD": case "KD": return { c: M("#93a1ae", "#8493a1", i / n) };
        case "TF": return { c: "#3f362f", saum: ["#a89a88", .1] };
        /* lange hängende Schulterfedern: schwarz, blaugrau, weißer Schaftstreif */
        case "SF": return i > 5 ? { c: (t, q) => Math.abs(q) < .2 ? "#d5d3cd" : q > .2 ? "#232427" : "#6b757e" } : { c: "#463b32", saum: ["#8c7c69", .1] };
        case "ST": return { c: "#6b5f52", saum: ["#a89b89", .14] };
        case "HD": return { c: "#6f757a" };
        default: return { c: "#8492a0" };
      }
    },
    fluegel: { schulter: [5.85, 4.15], spitze: [-15.3, 8.16], hoehe: 4.22, flanke: 0.42, bogen: 0, schulterfedern: 1.5, schirm: 0.84, ende: .2 },
    offen: { ort: [4.76, 5.44, 3.54], arm: 10.2, hand: 6, hs: [11.39, 11.8, 11.66, 11.26, 10.71, 10.1, 9.49, 9.02, 8.68, 8.41], breite: 1.3, tiefe: 8.4, nAS: 12, winkel: [6, 84, .85] },
    schwanz: { ort: [-14.28, 5.71], n: 16, laengen: [6.6, 6.4, 6, 5.4, 4.8, 4], breite: 1.5, ruhe: 9, winkel: -9 },
    schlag: { amp: 38, hub: 5, falte: 34 },
    haltungen: {
      ruhe: { beine: false },
      flug: { kette: [[-14.96, 4.76, 1.29], [-11.56, 4.22, 2.72], [-6.12, 3.81, 4.22], [0, 3.94, 4.56], [5.78, 4.62, 3.74], [9.69, 5.71, 2.52], [12.87, 6.66, 1.9], [15.87, 7.48, 1.97], [18.08, 8.02, 2.48]], beine: false, faecher: 24, schwanz: 7, kopf: 4 },
      schlaf: { kette: H([8.43, 4.9, 3.54], [8.57, 7.21, 2.92], [7.34, 8.84, 2.48], [6.39, 9.8, 2.48]), gier: 166, nick: -15, beine: false },
      putzen: { kette: H([9.11, 5.44, 3.13], [10.2, 8.02, 2.41], [10.2, 9.69, 2.26], [10.61, 10.91, 2.48]), gier: -128, nick: -40, beine: false },
      gruendeln: { kette: H([9.93, 1.5, 2.92], [13.15, -.7, 2.04], [15.55, -2.69, 2.04], [16.79, -4.07, 2.48]), nick: 0, kopf: -42, beine: false },
    },
  });
}
/* Weibchen: Streifengesicht (dunkle Kappe, heller Überaugenstreif, Augenstrich, Wangenstrich), heller Fleck am Schnabelgrund, Kehle weiß */
art("knaekente-w", {
  ...ARTEN.knaekente, name: "Knäkente, Weibchen",
  schnabel: { ...ARTEN.knaekente.schnabel, farbe: (t, h, z, ob) => ob ? M("#565a5e", "#3c3f43", t) : "#4c4c4b" },
  auge: { ...ARTEN.knaekente.auge, ring: "#2a2018" }, feder: { kopf: .3, rumpf: 1.25 }, streu: .1,
  farbe(p) {
    const { x, y, s, v, w } = p, kx = p.kx, ky = p.ky + (w * 7 % 1 - .5) * .13;
    if (s + (w - .5) * .03 > .72) {
      const kappe = weich(.54, .74, ky + kx * kx * .22), auge = linie([[-1.3, -.3], [-.8, -.02], [-.3, .12], [.3, .1], [1.0, -.06]], kx, ky, .11, .8), wange = linie([[-1.0, -.72], [-.4, -.46], [.1, -.36], [.8, -.30]], kx, ky, .09, .9) * .75;
      const fleck = oval(.86, -.42, .24, .17, kx, ky, .35), kehle = weich(-.62, -.85, ky) * weich(-.5, .2, kx) * weich(-2, -1.4, ky), braue = linie([[-1.15, -.02], [-.75, .24], [-.2, .37], [.3, .35], [.85, .18]], kx, ky, .095, .9);
      const hell = Math.max(fleck, kehle, braue * .62), dunkel = Math.max(kappe * .92, auge, wange) * (1 - fleck);
      return { c: M(M(M("#a08c71", "#8c7860", w), "#ddd3bf", hell), "#382b21", dunkel), muster: hell > .4 || dunkel > .6 ? undefined : ["#5a4836", 1, .2], b: .38, l: .9 };
    }
    if (x < -11) return { c: "#c0b296", muster: ["#4d3e30", 1, .4], l: .85 };
    if (v > .5) return { c: M("#3f342a", "#4e4135", w), saum: ["#a8957a", .13], b: .5 };
    if (y < .2 && x < 5) return { c: "#d3ccbe", l: .9 };
    const brust = weich(3, 7, x);
    return { c: M("#5a4a3a", "#4a3c2f", w), saum: [M("#c4b498", "#a8916f", brust), .18], muster: ["#af9c80", 5, .52], l: 1.25 - .5 * brust };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return ARTEN.knaekente.schwinge(g, i, n, seite);
    switch (g) {
      case "HS": return ARTEN.knaekente.schwinge(g, i, n, seite);
      case "AS": return { c: (t) => t > .88 ? "#e2ddd2" : t < .45 ? "#6a635c" : "#4c5448" };
      case "GD": return { c: (t) => t > .84 ? "#d9d3c6" : "#77706a" };
      case "ST": return { c: "#776653", saum: ["#c4b498", .16] };
      case "TF": return { c: "#43372c", saum: ["#c2b190", .12] };
      case "SF": return { c: M("#3a2f26", "#4a3d31", i % 3 / 2), saum: ["#bda98a", .13] };
      case "HD": return { c: "#6c655e" };
      default: return { c: "#756d66", saum: ["#a49a8b", .14] };
    }
  },
});
