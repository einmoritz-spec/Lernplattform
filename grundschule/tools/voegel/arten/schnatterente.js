/* Schnatterente, Männchen im Prachtkleid. 51 cm, Spannweite 88 cm */
{
  const R = [[-19.8, 7.38, 1.71, 1.2], [-15.3, 5.76, 3.78, 1.28], [-8.1, 3.87, 6.21, 1.3], [0, 3.24, 6.93, 1.26], [7.65, 3.78, 6.12, 1.16], [12.06, 7.2, 4.14, 1.02], [13.79, 11.12, 2.77, .95], [14.86, 14.19, 2.77, .9], [16.11, 16.02, 2.99, .84]], H = (...k) => [...R.slice(0, 9 - k.length).map(p => p.slice(0, 3)), ...k];
  art("schnatterente", {
    name: "Schnatterente", latein: "Mareca strepera", laenge: 51, wasser: true, gruendelt: true, linie: 1.53, kette: R, halsAb: 4.6, kopfAb: 7,
    plus: [[18.22, 15.67, 0, 2.29, 2.2, 1.67, 1.41], [15.4, 14.7, .88, 2.64, 2.11, 1.67, 1.32], [14.7, 16.11, 0, 2.29, 2.2, 1.94, 1.23]],
    schnabel: { ort: [.72, -.24], winkel: -17, laenge: 5.7, flach: true, bogen: 0.03, form: [[0, 1.34, -1.09, .76, -.67], [.2, 1.22, -1.05, .73, -.69], [.36, .8, -.97, .72, -.66], [.54, .42, -.86, .79, -.59], [.74, .24, -.76, .88, -.5], [.88, .17, -.66, .85, -.42], [.96, .04, -.55, .63, -.38], [1, -.17, -.42, .31, -.34]], farbe: (t, h, z, ob) => ob ? oval(.4, .74, .035, .1, t, h) > .5 ? "#15161a" : M("#3a3e44", "#25272b", t) : "#2a2b2f" },
    auge: { ort: [.24, .2], r: .155, farbe: "#33200f", ring: "#2a2119" },
    bein: { ort: [-2.7, -.9, 3.15], lauf: 4.05, dicke: .41, zehe: 4.5, farbe: "#b98a3c", schwimm: true, fuss: [-1.8, -5.4] },
    feder: { kopf: .37, rumpf: 1.22 }, streu: .08,
    farbe(p) {
      const { x, y, z, s, v, kx, ky, w } = p;
      if (s > .72) { const k = Math.max(weich(.3, .75, ky + kx * .1), weich(-.5, -1.05, kx) * .8, linie([[-1.2, -.05], [-.2, .18], [.7, .1]], kx, ky, .1) * .6); return { c: M(M("#a69581", "#93826f", w), "#5a4d3e", k), muster: ["#43392e", 4, .15 + .14 * k], b: .4 }; }
      if (x < -13.8 + (y - 4) * .15) return { c: "#141517", glanz: .3, l: .9 };
      if (x > 5 + (y - 4) * .25) return { c: M("#34302d", "#453f3a", w), saum: [y < 1 ? "#c9c3b8" : "#a39c91", .17], muster: ["#99928a", 5, .42], l: .95 };
      if (y < -.8) return { c: "#cfcac1" };
      if (v > .6) return { c: M("#6b6259", "#5a5149", w), muster: ["#3f3933", 7, 7], l: 1.2 };
      return { c: M("#83807b", "#75726d", w), muster: ["#4d4a47", 7, 7], l: 1.2 };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#a5a19c", saum: ["#8b8782", .1] } : g === "ST" ? { c: "#a9a39a" } : { c: "#dedbd5" };
      switch (g) {
        case "HS": return { c: M("#574d45", "#6a6057", i / n), saum: ["#85796e", .1] };
        /* weißer Spiegel innen, schwarz davor */
        case "AS": return { c: (t) => t < .35 ? "#5d564f" : i > n * .58 ? "#e4e1da" : i > n * .3 ? "#1a1a1c" : "#6e665e" };
        case "GD": return { c: (t) => i > n * .3 ? "#19191b" : t > .7 ? "#2a2624" : "#6b635b" };
        case "MD": return { c: i > n * .3 ? "#6b3526" : "#756b61" };
        case "TF": return { c: "#8b8178", muster: ["#675d53", 1, .22], saum: ["#a59b8f", .07] };
        case "SF": return i > 11 ? { c: M("#7c766e", "#716757", i % 6 / 5), muster: ["#5b544c", 1, .08], saum: ["#978066", .10] } : { c: M("#8a735a", "#75604a", i % 6 / 5), saum: ["#a68b6b", .13], muster: ["#5a4838", 1, .15] };
        case "ST": return { c: "#7b746b", saum: ["#b5aea2", .12] };
        case "HD": return { c: "#645a51" };
        default: return { c: "#776e65", saum: ["#8d8379", .12] };
      }
    },
    fluegel: { schulter: [7.74, 5.49], spitze: [-20.25, 10.8], hoehe: 5.58, flanke: 0.34, bogen: 0, schulterfedern: 1.5, schirm: 0.84, ende: .2 },
    offen: { ort: [6.3, 7.2, 4.68], arm: 14.2, hand: 8.4, hs: [16.12, 16.7, 16.51, 15.93, 15.16, 14.3, 13.44, 12.76, 12.29, 11.9], breite: 1.84, tiefe: 11.8, nAS: 12, winkel: [6, 84, .85] },
    schwanz: { ort: [-18.9, 7.56], n: 16, laengen: [7.6, 7.4, 7, 6.6, 5.8, 4.8], breite: 2, ruhe: 9, winkel: -9 },
    schlag: { amp: 33, hub: 3, falte: 34 },
    haltungen: {
      ruhe: { beine: false },
      flug: { kette: [[-19.8, 6.3, 1.71], [-15.3, 5.58, 3.6], [-8.1, 5.04, 5.58], [0, 5.22, 6.03], [7.65, 6.12, 4.95], [12.9, 7.56, 3.33], [17.18, 8.82, 2.29], [21.2, 9.9, 2.38], [24.17, 10.62, 2.99]], beine: false, faecher: 24, schwanz: 7, kopf: 4 },
      schlaf: { kette: H([11.16, 6.48, 4.68], [11.34, 9.54, 3.52], [9.72, 11.7, 2.99], [8.46, 13.1, 2.99]), gier: 166, nick: -15, beine: false },
      putzen: { kette: H([12.06, 7.2, 4.14], [13.5, 10.62, 2.9], [13.5, 12.98, 2.73], [14.04, 14.6, 2.99]), gier: -128, nick: -40, beine: false },
      gruendeln: { kette: H([13.14, 1.98, 3.87], [17.52, -1, 2.46], [20.82, -3.76, 2.46], [22.54, -5.66, 2.99]), nick: 0, kopf: -42, beine: false },
    },
  });
}
/* Weibchen: wie eine schlankere Stockente mit steiler Stirn, grauem Kopf, orangen Schnabelseiten und weißem Spiegel */
art("schnatterente-w", {
  ...ARTEN.schnatterente, name: "Schnatterente, Weibchen", feder: { kopf: .38, rumpf: 1.55 }, streu: .1,
  schnabel: { ...ARTEN.schnatterente.schnabel, farbe: (t, h, z, ob) => { const f = weich(.50, .62, h + .05 * Math.sin(t * 26)) * (ob ? 1 : 0); return t > .94 && Math.abs(z) < .5 ? "#3a2f22" : M(M("#c07a34", "#b56f30", t), "#36342f", Math.max(f, ob && Math.sin(t * 61) * Math.sin(h * 37) > .8 ? .6 : 0)); } },
  bein: { ...ARTEN.schnatterente.bein, farbe: "#c08a3a" },
  fluegel: { ...ARTEN.schnatterente.fluegel, flanke: .2 },
  farbe(p) {
    const { x, y, s, v, w } = p, kx = p.kx, ky = p.ky + (w * 7 % 1 - .5) * .13;
    if (s + (w - .5) * .03 > .72) {
      const kappe = weich(.38, .85, ky + kx * .12), strich = linie([[-1.2, -.1], [-.7, .1], [-.2, .2], [.3, .17], [.9, 0]], kx, ky, .09, .9) * .75, kehle = weich(-.5, -.9, ky) * weich(-.3, .4, kx);
      return { c: M(M(M("#a99c87", "#938571", w), "#c2b7a2", kehle), "#463b31", Math.max(kappe * .8, strich)), muster: ["#54473a", 1, .24 - .14 * kehle], b: .36 };
    }
    if (x < -15.5) return { c: "#c3b397", muster: ["#54432f", 1, .38] };
    if (y < .2 && x < 6) return { c: "#d5cebf", muster: ["#8e7c66", 4, .12] };
    if (v > .5) return { c: M("#3a2f27", "#493c31", w), saum: ["#a28b6c", .12] };
    const f = weich(4, 9, x);
    return { c: M("#584534", "#44362a", w), saum: [M("#b9a687", "#a08a6c", f), .17], muster: ["#ab9778", 5, .52], b: .5, l: 1.35 - .55 * f };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u" || g === "HS" || g === "HD") return ARTEN.schnatterente.schwinge(g, i, n, seite);
    switch (g) {
      case "AS": return n === 8 ? { c: "#eceae3", saum: ["#c9c2b4", .08] } : { c: (t) => t < .35 ? "#5d564f" : i > n * .52 ? "#e9e6df" : i > n * .35 ? "#2b2724" : "#6e665e" };
      case "GD": return n === 9 ? { c: (t) => t > .84 ? "#2b2622" : "#75695e", saum: ["#a08e76", .1] } : { c: (t) => i > n * .45 && t > .55 ? "#2b2622" : "#6b6058", saum: ["#9c8b74", .1] };
      case "ST": return { c: "#8b7a64", saum: ["#c9b999", .18] };
      case "TF": return { c: "#4d4035", saum: ["#b39c7a", .12] };
      case "SF": return { c: M("#3a2f27", "#4c3e32", i % 3 / 2), saum: ["#b99f79", .13] };
      default: return { c: "#6b5f54", saum: ["#a08d74", .14] };
    }
  },
});
