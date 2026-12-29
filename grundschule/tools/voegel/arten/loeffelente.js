/* Löffelente, Männchen im Prachtkleid. 50 cm, Spannweite 78 cm */
{
  const R = [[-18.92, 7.05, 1.63, 1.2], [-14.62, 5.5, 3.61, 1.28], [-7.74, 3.7, 5.93, 1.3], [0, 3.1, 6.62, 1.26], [7.31, 3.61, 5.85, 1.16], [11.52, 6.88, 3.96, 1.02], [13.41, 10.12, 2.77, .95], [14.56, 12.45, 2.77, .9], [15.88, 13.57, 2.99, .84]], H = (...k) => [...R.slice(0, 9 - k.length).map(p => p.slice(0, 3)), ...k];
  /* Ort auf dem Flügel [längs, hoch] einer Schulterfeder, für durchgehende Streifen */
  const lage = (i, t, q) => { const r = i / 6 | 0, f = (i % 6 + r * .3) / 6, a = .04 + f * .36, h = 1.12 - .05 * r; return [a + (.17 + .11 * f) * 1.35 * t, h + ([1.02, .745, .47][r] - f * .1 - h) * t - q * .13]; };
  art("loeffelente", {
    name: "Löffelente", latein: "Spatula clypeata", laenge: 50, wasser: true, gruendelt: true, linie: 1.7, kette: R, halsAb: 4.6, kopfAb: 7,
    plus: [[17.99, 12.51, 0, 2.29, 1.67, 1.67, 1.41], [15.17, 12.25, .88, 2.64, 2.11, 1.67, 1.32], [14.29, 13.57, 0, 2.29, 2.2, 1.94, 1.23]],
    schnabel: { ort: [.72, -.24], winkel: -21, laenge: 8.1, flach: true, bogen: 0.05, form: [[0, 1.4, -1.15, 1.05, -.7], [.16, 1.3, -1.12, 1, -.75], [.32, .85, -1.1, .98, -.78], [.5, .5, -1.15, 1.1, -.8], [.68, .36, -1.2, 1.4, -.78], [.82, .24, -1.12, 1.62, -.68], [.92, .06, -.9, 1.45, -.54], [.97, -.12, -.62, 1, -.4], [1, -.25, -.45, .5, -.34]], farbe: (t, h, z, ob) => ob ? M("#26282b", "#1b1c1f", t) : "#2d2c2b" },
    auge: { ort: [.3, .2], r: .17, farbe: "#d9a928", ring: "#12201a", pupille: .44 },
    bein: { ort: [-2.58, -.86, 3.01], lauf: 3.87, dicke: .39, zehe: 4.3, farbe: "#d9682a", schwimm: true, fuss: [-1.72, -5.16] },
    feder: { kopf: .48, rumpf: 1.5 }, streu: .08,
    farbe(p) {
      const { x, y, z, s, v, kx, ky, w } = p;
      if (s > .68) return { c: M(M("#0d3f31", "#222b4c", weich(-.2, 1, kx) * .75), "#15603f", .3 * w + weich(-.3, -1, kx) * .25), glanz: 1.2, b: .4 };
      if (x < -14.4 + (y - 4) * .12) return { c: "#131517", glanz: .4, l: .8 };
      if (x < -10.8 + (y - 4) * .22 && v < .5) return { c: "#d9d6ce", b: .62 };
      if (v > .62 && x < 9) return { c: M("#2a2521", "#37302a", w), saum: ["#4e453d", .1] };
      if (x > 5.2 - Math.abs(y - 3) * .1) return { c: "#d9d6cf", b: .62, l: .9 };
      return { c: M("#74381f", "#612d1a", w), saum: ["#87492b", .08] };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#9f9a95", saum: ["#87827c", .1] } : g === "ST" ? { c: "#cfcbc4" } : { c: "#dedbd6" };
      switch (g) {
        case "HS": return { c: M("#40372f", "#544a41", i / n), saum: ["#71675d", .1] };
        case "AS": return { c: (t) => t < .4 ? "#4c453f" : M("#176046", "#1f5a3a", i / n), glanz: 1.1 };
        case "GD": return { c: (t) => t > .66 ? "#e2dfd8" : "#5f6a75" };
        /* hellblauer Vorderflügel */
        case "MD": case "KD": return { c: M("#7f97ac", "#728a9f", i / n) };
        case "TF": return { c: (t, q) => Math.abs(q) < .16 ? "#ddd9d0" : "#171b1b", glanz: .5 };
        case "SF": return i > 11 ? { c: (t, q) => { const [a, h] = lage(i, t, q); return M("#ddd9d1", "#16181a", weich(.70, .78, h) + weich(.44, .36, h)); } } : { c: (t, q) => q > .35 ? "#cfcabf" : "#1d1b1a" };
        case "ST": return i < 2 ? { c: "#3a332d", saum: ["#cbc6bd", .2] } : { c: "#d8d4cb", muster: ["#8a8177", 1, .22] };
        case "HD": return { c: "#544b43" };
        default: return { c: "#5d6873" };
      }
    },
    fluegel: { schulter: [7.4, 5.25], spitze: [-19.35, 10.32], hoehe: 5.33, flanke: 0.52, bogen: 0, schulterfedern: 1.5, schirm: 0.84, ende: .2 },
    offen: { ort: [6.02, 6.88, 4.47], arm: 12.6, hand: 7.4, hs: [14.1, 14.6, 14.43, 13.93, 13.26, 12.5, 11.75, 11.16, 10.74, 10.4], breite: 1.61, tiefe: 10.3, nAS: 12, winkel: [6, 84, .85] },
    schwanz: { ort: [-18.06, 7.22], n: 16, laengen: [7.2, 7, 6.6, 6, 5.2, 4.4], breite: 1.8, ruhe: 10, winkel: -9 },
    schlag: { amp: 38, hub: 5, falte: 34 },
    haltungen: {
      ruhe: { beine: false },
      flug: { kette: [[-18.92, 6.02, 1.63], [-14.62, 5.33, 3.44], [-7.74, 4.82, 5.33], [0, 4.99, 5.76], [7.31, 5.85, 4.73], [11.59, 7.22, 3.18], [15.08, 8.43, 2.29], [18.35, 9.46, 2.38], [20.78, 10.15, 2.99]], beine: false, faecher: 24, schwanz: 7, kopf: 4 },
      schlaf: { kette: H([10.66, 6.19, 4.47], [10.84, 9.12, 3.52], [9.29, 11.18, 2.99], [8.08, 12.5, 2.99]), gier: 166, nick: -15, beine: false },
      putzen: { kette: H([11.52, 6.88, 3.96], [12.9, 10.15, 2.9], [12.9, 11.6, 2.73], [13.42, 13.14, 2.99]), gier: -128, nick: -40, beine: false },
      gruendeln: { kette: H([12.56, 1.89, 3.7], [16.14, -.55, 2.46], [18.68, -2.58, 2.46], [19.92, -4, 2.99]), nick: 0, kopf: -42, beine: false },
    },
  });
}
