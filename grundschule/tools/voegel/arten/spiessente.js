/* Spießente, Männchen im Prachtkleid. 66 cm mit 12 cm langem Schwanzspieß, Spannweite 88 cm */
{
  const R = [[-20.9, 7.79, 1.66, 1.2], [-16.15, 6.08, 3.67, 1.28], [-8.55, 4.08, 6.03, 1.3], [0, 3.42, 6.73, 1.26], [8.07, 3.99, 5.94, 1.16], [12.73, 7.6, 4.02, 1.02], [14.43, 12.84, 2.43, .95], [15.45, 17.21, 2.43, .9], [16.66, 20.27, 3.13, .84]], H = (...k) => [...R.slice(0, 9 - k.length).map(p => p.slice(0, 3)), ...k];
  /* Ort auf dem Flügel [längs, hoch] einer Schulterfeder, für durchgehende Streifen */
  const lage = (i, t, q) => { const r = i / 6 | 0, f = (i % 6 + r * .3) / 6, a = .04 + f * .36, h = 1.12 - .05 * r; return [a + (.17 + .11 * f) * 1.35 * t, h + ([1.02, .745, .47][r] - f * .1 - h) * t - q * .13]; };
  art("spiessente", {
    name: "Spießente", latein: "Anas acuta", laenge: 66, wasser: true, gruendelt: true, linie: 1.61, kette: R, halsAb: 4.6, kopfAb: 7,
    plus: [[18.87, 19.62, 0, 2.39, 2.12, 1.75, 1.47], [15.92, 18.89, .92, 2.76, 2.21, 1.75, 1.38], [15, 20.27, 0, 2.39, 2.3, 2.02, 1.29]],
    schnabel: { ort: [.72, -.24], winkel: -14, laenge: 6.9, flach: true, bogen: 0.03, form: [[0, 1.38, -1.12, .8, -.69], [.2, 1.25, -1.07, .77, -.71], [.36, .82, -.99, .77, -.67], [.54, .43, -.88, .83, -.6], [.74, .24, -.77, .94, -.52], [.88, .17, -.67, .91, -.43], [.96, .04, -.57, .67, -.39], [1, -.17, -.43, .33, -.34]], farbe: (t, h, z, ob) => t > .93 || h > .62 + .3 * t * (1 - t) - Math.max(0, .25 - t) ? "#1b1d21" : ob ? "#71828f" : "#33373c" },
    auge: { ort: [.26, .14], r: .155, farbe: "#33200f", ring: "#20140e" },
    bein: { ort: [-2.85, -.95, 3.32], lauf: 4.27, dicke: .43, zehe: 4.75, farbe: "#5b5d5e", schwimm: true, fuss: [-1.9, -5.7] },
    feder: { kopf: .41, rumpf: 1.66 }, streu: .08,
    farbe(p) {
      const { x, y, z, s, v, kx, ky, w } = p;
      /* weißer Streif läuft vom Hals spitz am Hinterkopf hinauf */
      const hell = flaeche([[14.3, 22], [14.7, 20.2], [15.6, 18], [18.2, 17.1], [30, 16.4], [30, -.4], [5.7, -.4], [5.8, 1], [6.5, 4], [8, 6.3], [10.2, 8.6], [11.9, 11], [13.2, 14.5], [13.5, 17.5], [13.9, 20.5]], x, y, .15);
      if (s > .74 && hell < .5) return kx < -.78 + (ky < -1.3 ? .12 : 0) && ky < .45 ? { c: M("#2a2522", "#6f6c69", weich(-1.6, -4.4, ky)), b: .42 } : { c: M("#4c3225", "#3d281e", w), glanz: weich(-.1, -.7, kx) * .3, b: .42 };
      if (hell > .5) return { c: "#d9d6ce", b: .62, l: .9 };
      if (x < -14.8 + (y - 4) * .12) return { c: "#141517", l: .8 };
      if (x < -11.6 + (y - 4) * .15 && v < .45) return { c: M("#d3c5a8", "#c9b897", w), l: .8 };
      if (y < -.4) return { c: "#d9d6ce", b: .62 };
      return { c: M("#928f8c", "#83807d", w), muster: ["#5e5c59", 7, 8] };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#9d9892", saum: ["#857f79", .1] } : g === "ST" ? { c: i < 1 ? "#191a1c" : "#bdb8b0" } : g === "UM" ? { c: "#a9a49d", muster: ["#85807a", 3, .7] } : { c: "#928d87" };
      switch (g) {
        case "HS": return { c: M("#4c433c", "#61574e", i / n), saum: ["#7f756b", .1] };
        case "AS": return { c: (t) => t > .9 ? "#e8e5de" : t > .8 ? "#16181a" : t < .42 ? "#5f5851" : M("#26594a", "#5a5033", i / n), glanz: .9 };
        case "GD": return { c: (t) => t > .84 ? "#a3683f" : "#77716a" };
        case "TF": return { c: "#17181a", saum: ["#c9bda6", .22] };
        /* lange, spitze Schulterfedern: schwarz mit cremeweißem Saum */
        case "SF": return i === 15 ? { c: "#141517" } : i % 6 < (i > 11 ? 5 : 2) ? { c: "#8b8884", muster: ["#7a7673", 7, 11] } : { c: (t, q) => Math.abs(q) < .8 ? "#17181a" : "#8f8a80", saum: [i > 5 ? "#cfc6b2" : "#a29c91", .13] };
        case "ST": return i < 1 ? { c: "#121315" } : { c: "#77716a", saum: ["#cfc9be", .16] };
        case "HD": return { c: "#5e554d" };
        default: return { c: "#76706a", saum: ["#89837c", .1] };
      }
    },
    fluegel: { schulter: [8.17, 5.79], spitze: [-21.38, 11.4], hoehe: 5.42, flanke: 0.5, bogen: 0, schulterfedern: 1.5, schirm: 0.84, ende: .2 },
    offen: { ort: [6.65, 7.6, 4.54], arm: 13.9, hand: 8.5, hs: [16.41, 17, 16.8, 16.22, 15.44, 14.56, 13.68, 12.99, 12.51, 12.11], breite: 1.87, tiefe: 11.4, nAS: 12, winkel: [6, 84, .85] },
    schwanz: { ort: [-19.95, 7.98], n: 16, laengen: [20, 9.4, 8.2, 7.6, 6.8, 5.6], breite: 1.5, ruhe: 6, winkel: -20, spitz: true },
    schlag: { amp: 38, hub: 5, falte: 34 },
    haltungen: {
      ruhe: { beine: false },
      flug: { kette: [[-20.9, 6.65, 1.66], [-16.15, 5.89, 3.5], [-8.55, 5.32, 5.42], [0, 5.51, 5.86], [8.07, 6.46, 4.81], [15, 7.98, 3.23], [20.65, 9.31, 2.01], [25.96, 10.45, 2.09], [29.88, 11.21, 3.13]], beine: false, faecher: 14, schwanz: 18, kopf: 4 },
      schlaf: { kette: H([11.78, 6.84, 4.54], [11.97, 10.07, 3.68], [10.26, 12.35, 3.13], [8.93, 13.85, 3.13]), gier: 166, nick: -15, beine: false },
      putzen: { kette: H([12.73, 7.6, 4.02], [14.25, 11.21, 3.04], [14.25, 15.07, 2.4], [14.82, 16.78, 3.13]), gier: -128, nick: -40, beine: false },
      gruendeln: { kette: H([13.87, 2.09, 3.76], [19.52, -1.74, 2.16], [24.03, -5.68, 2.16], [26.53, -8.37, 3.13]), nick: 0, kopf: -42, beine: false },
    },
  });
}
/* Weibchen: schlank und langhalsig, einfarbig zimtbrauner Kopf, grauer Schnabel, spitzer Schwanz ohne Spieß */
art("spiessente-w", {
  ...ARTEN.spiessente, name: "Spießente, Weibchen", laenge: 56, feder: { kopf: .37, rumpf: 1.55 }, streu: .1,
  schnabel: { ...ARTEN.spiessente.schnabel, farbe: (t, h, z, ob) => t > .94 ? "#2a2c2f" : ob ? M("#4d5358", "#5f686f", weich(.9, .4, h)) : "#4a4d50" },
  schwanz: { ...ARTEN.spiessente.schwanz, laengen: [10.6, 9.8, 8.6, 7.8, 6.8, 5.6], winkel: -13 },
  farbe(p) {
    const { x, y, s, v, w } = p, kx = p.kx, ky = p.ky + (w * 7 % 1 - .5) * .13;
    if (s + (w - .5) * .05 > .76) { const k = weich(.3, .8, ky), h = weich(-.3, -1.6, ky); return { c: M(M(M("#8b6b50", "#785b45", w), "#604733", k * .75), "#b89b7a", h * .8), muster: ["#5a402d", 1, .16], b: .38 }; }
    if (s > .64) return { c: M("#b5a083", "#a08a6e", w), muster: ["#5a4837", 1, .3], b: .42, l: .9 };
    if (x < -16.2) return { c: "#cfc4ae", muster: ["#54463a", 1, .36] };
    if (y < 0 && x < 6) return { c: "#d6cfc0", b: .6 };
    if (v > .5) return { c: M("#40352c", "#4f4237", w), saum: ["#a8957c", .13] };
    const f = weich(4, 9, x);
    return { c: M("#6b5a49", "#57483a", w), saum: [M("#cabda3", "#b7a486", f), .20], muster: ["#c0b092", 5, .5], b: .5, l: 1.35 - .6 * f };
  },
  schwinge(g, i, n, seite) {
    if (g === "ST") return seite === "u" ? { c: "#b5aca0" } : { c: "#6d5d4d", saum: ["#c9bda4", .15], muster: ["#a8987f", 5, .6] };
    if (seite === "u" || g === "HS" || g === "HD") return ARTEN.spiessente.schwinge(g, i, n, seite);
    switch (g) {
      case "AS": return { c: (t) => t > .88 ? "#e2ddd0" : t < .42 ? "#5f5851" : "#5b4d3b" };
      case "GD": return { c: (t) => t > .86 ? "#c6b89e" : "#756b61" };
      case "TF": return { c: "#463a30", saum: ["#c6b89c", .13] };
      case "SF": return { c: M("#3e332a", "#4f4236", i % 3 / 2), saum: ["#c2b192", .13], muster: ["#a08a6c", 5, .45] };
      default: return { c: "#74695e", saum: ["#aea08b", .14] };
    }
  },
});
