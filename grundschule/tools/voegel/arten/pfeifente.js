/* Pfeifente, Männchen im Prachtkleid. 49 cm, Spannweite 80 cm */
{
  const R = [[-19.14, 7.13, 1.65, 1.2], [-14.79, 5.57, 3.65, 1.28], [-7.83, 3.74, 6, 1.3], [0, 3.13, 6.7, 1.26], [7.39, 3.65, 5.92, 1.16], [11.66, 6.96, 4, 1.02], [13.5, 10.55, 2.83, .95], [14.56, 13.21, 2.83, .9], [15.8, 14.62, 3.06, .84]], H = (...k) => [...R.slice(0, 9 - k.length).map(p => p.slice(0, 3)), ...k];
  /* Ort auf dem Flügel [längs, hoch] einer Schulterfeder, für durchgehende Streifen */
  const lage = (i, t, q) => { const r = i / 6 | 0, f = (i % 6 + r * .3) / 6, a = .04 + f * .36, h = 1.12 - .05 * r; return [a + (.17 + .11 * f) * 1.35 * t, h + ([1.02, .745, .47][r] - f * .1 - h) * t - q * .13]; };
  art("pfeifente", {
    name: "Pfeifente", latein: "Mareca penelope", laenge: 49, wasser: true, gruendelt: true, linie: 1.48, kette: R, halsAb: 4.6, kopfAb: 7,
    plus: [[17.96, 14.44, 0, 2.34, 2.25, 1.71, 1.44], [15.08, 13.27, .9, 2.7, 2.16, 1.71, 1.35], [14.63, 14.8, 0, 2.34, 2.25, 1.98, 1.26]],
    schnabel: { ort: [.72, -.24], winkel: -15, laenge: 5, flach: true, bogen: 0.03, form: [[0, 1.28, -1.04, .75, -.64], [.2, 1.16, -1, .72, -.66], [.36, .76, -.92, .71, -.62], [.54, .4, -.82, .78, -.56], [.74, .22, -.72, .87, -.48], [.88, .16, -.62, .84, -.4], [.96, .04, -.53, .63, -.36], [1, -.16, -.4, .31, -.32]], farbe: (t, h, z, ob) => t > .82 + .06 * Math.abs(z) ? "#1d1f22" : ob ? M("#8496a3", "#74858f", t) : "#5f6c75" },
    auge: { ort: [.26, .16], r: .16, farbe: "#33200f", ring: "#24130c" },
    bein: { ort: [-2.61, -.87, 3.04], lauf: 3.92, dicke: .39, zehe: 4.35, farbe: "#6f7274", schwimm: true, fuss: [-1.74, -5.22] },
    feder: { kopf: .41, rumpf: 1.52 }, streu: .08,
    farbe(p) {
      const { x, y, z, s, v, kx, ky, kz, w } = p;
      if (s > .70) { const b = weich(.45, .7, ky + kx * .55 - Math.max(0, -kx - .05) * 1.1) * weich(.62, .4, kz) * weich(-1.0, -.6, kx); return { c: M(M("#6e311e", "#5b2818", w), "#d3bb85", b), muster: b > .2 ? undefined : ["#3a1c14", 4, .1], b: .42 }; }
      if (x < -14.6 + (y - 4) * .1) return v > .75 ? { c: "#85837f", muster: ["#5f5d5b", 7, 8] } : { c: "#141518", l: .8 };
      if (x < -11 + (y - 3) * .2 && v < .45) return { c: "#d3d0c9", b: .62 };
      if (x > 5.4 + (y - 4) * .3 + w * .6) return { c: M(M("#a5806f", "#9d7868", w), "#8f6a5c", weich(6, 10, y)), b: .62, l: .7 };
      if (y < -.6) return { c: "#d8d4cb" };
      return { c: M("#93918f", "#85837f", w * .6 + weich(.3, .8, v) * .4), muster: ["#65635f", 7, 8] };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#a09b96", saum: ["#87827d", .1] } : g === "ST" ? { c: "#bab5ad" } : { c: "#b4b1ac" };
      switch (g) {
        case "HS": return { c: M("#4b423c", "#5f554d", i / n), saum: ["#7b7168", .1] };
        case "AS": return { c: (t) => t > .84 || t < .5 ? "#1a1c1f" : "#1e5c45", glanz: .9 };
        case "GD": return { c: (t) => t > .8 ? "#17191c" : "#dedbd4" };
        case "MD": case "KD": return { c: "#dedbd4" };
        /* Schirmfedern schwarz mit weißen Säumen */
        case "TF": return { c: "#1f1f21", saum: ["#d2cec6", .13] };
        case "SF": return i % 6 > 4 ? { c: "#5d5a58", saum: ["#c5c1b9", .12] } : { c: M("#918f8c", "#838079", i % 6 / 6), muster: ["#7a7773", 7, 11] };
        case "ST": return i < 2 ? { c: "#2b2b2d" } : { c: "#7a756e", saum: ["#b9b4ab", .12] };
        default: return { c: "#6b635b" };
      }
    },
    fluegel: { schulter: [7.48, 5.31], spitze: [-19.57, 10.44], hoehe: 5.39, flanke: 0.42, bogen: 0, schulterfedern: 1.3, schirm: 0.84, ende: .2 },
    offen: { ort: [6.09, 6.96, 4.52], arm: 13, hand: 7.6, hs: [14.48, 15, 14.83, 14.31, 13.62, 12.84, 12.07, 11.47, 11.03, 10.69], breite: 1.65, tiefe: 10.6, nAS: 12, winkel: [6, 84, .85] },
    schwanz: { ort: [-18.27, 7.31], n: 16, laengen: [8, 7, 6.4, 6, 5.4, 4.6], breite: 1.7, ruhe: 7, winkel: -9 },
    schlag: { amp: 38, hub: 5, falte: 34 },
    haltungen: {
      ruhe: { beine: false },
      flug: { kette: [[-19.14, 6.09, 1.65], [-14.79, 5.39, 3.48], [-7.83, 4.87, 5.39], [0, 5.05, 5.83], [7.39, 5.92, 4.79], [12.02, 7.31, 3.22], [15.79, 8.53, 2.34], [19.34, 9.57, 2.43], [21.96, 10.27, 3.06]], beine: false, faecher: 24, schwanz: 7, kopf: 4 },
      schlaf: { kette: H([10.79, 6.26, 4.52], [10.96, 9.22, 3.6], [9.4, 11.31, 3.06], [8.18, 12.65, 3.06]), gier: 166, nick: -15, beine: false },
      putzen: { kette: H([11.66, 6.96, 4], [13.05, 10.27, 2.97], [13.05, 12.06, 2.79], [13.57, 13.63, 3.06]), gier: -128, nick: -40, beine: false },
      gruendeln: { kette: H([12.7, 1.91, 3.74], [16.57, -.72, 2.52], [19.4, -3.03, 2.52], [20.82, -4.62, 3.06]), nick: 0, kopf: -42, beine: false },
    },
  });
}
/* Weibchen: rostbraun und wenig gemustert, runder graubrauner Kopf mit dunklem Augenfeld, kurzer blaugrauer Schnabel mit schwarzer Spitze, weißer Bauch */
art("pfeifente-w", {
  ...ARTEN.pfeifente, name: "Pfeifente, Weibchen", feder: { kopf: .38, rumpf: 1.55 }, streu: .1,
  farbe(p) {
    const { x, y, s, v, w } = p, kx = p.kx, ky = p.ky + (w * 7 % 1 - .5) * .13;
    if (s + (w - .5) * .04 > .69) { const a = oval(.12, .16, .5, .34, kx, ky, .6), k = weich(.35, .8, ky); return { c: M(M(M("#7f6350", "#6b5242", w), "#947560", weich(-.4, -1.3, ky) * .6), "#3f2c23", Math.min(1, a * .75 + k * .5)), muster: ["#3e2b21", 4, .13], b: .36 }; }
    if (x < -15.2 + (y - 4) * .1) return { c: v > .6 ? "#6a5a4c" : "#cfc6b6", muster: ["#4d3f33", 1, .4], l: .85 };
    if (v > .55) return { c: M("#423529", "#53433a", w), saum: ["#8f7660", .12] };
    if (y < .3 && x < 6) return { c: "#dcd7cc", b: .6 };
    const f = weich(4, 8, x);
    return { c: M(M("#7d5642", "#6a4737", w), M("#7d6150", "#6b5143", w), f), saum: [M("#9a7660", "#987a67", f), .12], b: .5, l: 1.2 - .4 * f };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return ARTEN.pfeifente.schwinge(g, i, n, seite);
    switch (g) {
      case "HS": case "HD": return ARTEN.pfeifente.schwinge(g, i, n, seite);
      case "AS": return { c: (t) => t > .9 ? "#d2ccc0" : t < .5 ? "#5a524b" : "#33403a" };
      case "GD": return { c: (t) => t > .86 ? "#e0dcd2" : "#726860" };
      case "TF": return { c: "#2b2521", saum: ["#d2c8b6", .13] };
      case "SF": return { c: M("#40332a", "#544338", i % 3 / 2), saum: ["#a98b70", .13] };
      case "ST": return { c: i < 2 ? "#4a4039" : "#6b5f54", saum: ["#b9ad9b", .13] };
      default: return { c: "#776a60", saum: ["#b8aa9a", .17] };
    }
  },
});
