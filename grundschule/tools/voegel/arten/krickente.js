/* Krickente, Männchen im Prachtkleid. 36 cm, Spannweite 60 cm */
{
  const R = [[-13.6, 5.5, 1.2, 1.2], [-10.4, 4.4, 2.7, 1.28], [-5.4, 3, 4.3, 1.3], [0, 2.6, 4.8, 1.26], [5.2, 3.1, 4.4, 1.16], [8.1, 5.3, 3.2, 1.04], [9.3, 7.8, 2.4, .97], [10, 9.6, 2.3, .92], [10.8, 10.9, 2.5, .86]], H = (...k) => [...R.slice(0, 9 - k.length).map(p => p.slice(0, 3)), ...k];
  /* grünes Kopfband vom Auge zum Nacken, cremefarben gesäumt */
  const BAND = [[.75, .12], [.5, .5], [0, .68], [-.6, .55], [-1.15, .05], [-1.55, -.8], [-1.5, -1.5], [-1.05, -1.3], [-.55, -.5], [.1, -.14]];
  /* Ort auf dem Flügel [längs, hoch] einer Schulterfeder, für den durchgehenden Streif */
  const lage = (i, t, q) => { const r = i / 6 | 0, f = (i % 6 + r * .3) / 6, a = .04 + f * .36, h = 1.12 - .05 * r; return [a + (.17 + .11 * f) * 1.35 * t, h + ([1.02, .745, .47][r] - f * .1 - h) * t - q * .13]; };
  art("krickente", {
    name: "Krickente", latein: "Anas crecca", laenge: 36, wasser: true, gruendelt: true, linie: 1.2, kette: R, halsAb: 4.6, kopfAb: 7,
    plus: [[12.5, 10.3, 0, 1.9, 1.5, 1.4, 1.2], [10.2, 9.8, .7, 2.2, 1.8, 1.4, 1.1], [9.6, 11, 0, 2, 1.9, 1.6, 1]],
    schnabel: { ort: [.72, -.22], winkel: -17, laenge: 4.7, flach: true, bogen: .03, form: [[0, 1, -.8, .72, -.5], [.2, .88, -.76, .66, -.5], [.36, .55, -.68, .62, -.46], [.54, .3, -.6, .64, -.42], [.74, .17, -.52, .7, -.36], [.88, .12, -.45, .68, -.3], [.96, .03, -.38, .5, -.27], [1, -.12, -.3, .25, -.24]], farbe: (t, h, z, ob) => ob ? M("#2f3237", "#212327", t) : "#26282b" },
    auge: { ort: [.24, .2], r: .17, farbe: "#33200f", ring: "#101a15" },
    bein: { ort: [-2, -.6, 2.2], lauf: 2.9, dicke: .3, zehe: 3.2, farbe: "#6d6f68", schwimm: true, fuss: [-1.4, -4] },
    feder: { kopf: .36, rumpf: 1.1 },
    farbe(p) {
      const { x, y, s, v, kx, ky, w } = p;
      if (s > .70) {
        const d = vieleck(BAND, kx, ky), z = Math.min(linie([[.75, .1], [1.05, -.05], [1.2, -.4]], kx, ky, .05) + (d > 0 ? 1 - weich(.05, .12, d) : 0), 1) * weich(-1.5, -1, ky);
        if (d < 0) return { c: M("#0c4a3b", "#17305a", weich(-.6, -1.5, ky) * .7 + .2 * w), glanz: 1.1, b: .42 };
        return { c: M(M(M("#6b3220", "#582818", w), "#2c1a16", weich(-.75, -1, ky) * weich(.6, 1, kx) * .5), "#cdb58a", z * .9), b: .42 };
      }
      if (x < -9.4 + (y - 4) * .1) return v < .5 && flaeche([[-10, 6.2], [-10.3, .5], [-14.4, 4.4], [-13.4, 6.1]], x, y, .25) > .5 ? { c: M("#c9b07a", "#bba067", w), l: .8 } : { c: "#141517", l: .8 };
      if (x > 5.6 + (y - 3) * .28 && y < 6.6) return { c: M("#bda88b", "#a8947a", w), muster: ["#3f342b", 4, .2], l: .7 };
      if (y < .2) return { c: "#cfcac0", b: .62 };
      if (v > .55) return { c: M("#7c7974", "#5f5850", w * .5 + weich(3, -8, x) * .5), muster: ["#4d4944", 7, 7] };
      return { c: M("#93918d", "#83817d", w), muster: ["#5f5d5a", 7, 7] };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#96918b", saum: ["#7f7a75", .1] } : g === "ST" ? { c: "#a59d92" } : g === "UM" ? { c: "#dcd9d3" } : { c: "#b9b5ae" };
      switch (g) {
        case "HS": return { c: M("#4d443d", "#5f564d", i / n), saum: ["#7b7167", .1] };
        case "AS": return { c: (t) => t > .93 ? "#ddd6c8" : t < .4 ? "#5a534c" : i < n * .45 ? "#15171b" : "#126444", glanz: 1 };
        case "GD": return { c: (t) => t > .74 ? M("#d8c39c", "#efe9db", i / n) : "#6b645c" };
        case "TF": return { c: "#69625a", muster: ["#2c2824", 1, .2], saum: ["#a29a8f", .08] };
        /* unterste Schulterfedern bilden den weißen Längsstreif mit schwarzem Rand */
        case "SF": return i > 11 ? { c: (t, q) => { const [a, h] = lage(i, t, q); return h < .50 ? "#17181a" : M("#e0dbce", "#8b8984", weich(.62, .68, h) + weich(.2, .12, a)); } } : i > 5 ? { c: "#8d8a85", muster: ["#6d6a66", 7, 9] } : { c: "#746d65", muster: ["#3b3631", 1, .18], saum: ["#938b81", .08] };
        case "ST": return { c: "#5d554d", saum: ["#a69c8e", .1] };
        case "HD": return { c: "#5b534b" };
        default: return { c: "#706962", saum: ["#847c74", .1] };
      }
    },
    fluegel: { schulter: [5.4, 4.1], spitze: [-15, 8], hoehe: 4.1, flanke: .42, bogen: 0, schulterfedern: 1.5, schirm: .84, ende: .2 },
    offen: { ort: [4.4, 5.2, 3.3], arm: 9.6, hand: 5.7, hs: [10.8, 11.3, 11.1, 10.6, 10, 9.4, 8.8, 8.4, 8.1, 7.9], breite: 1.25, tiefe: 8, nAS: 11, winkel: [6, 84, .85] },
    schwanz: { ort: [-13, 5.5], n: 16, laengen: [6, 5.8, 5.4, 5, 4.4, 3.8], breite: 1.4, ruhe: 9, winkel: -9 },
    schlag: { amp: 38, hub: 5, falte: 36 },
    haltungen: {
      ruhe: { beine: false },
      flug: { kette: [[-13.6, 4.7, 1.2], [-10.4, 4.2, 2.5], [-5.4, 3.8, 3.9], [0, 3.9, 4.2], [5, 4.6, 3.6], [8.8, 5.6, 2.6], [11.8, 6.5, 2], [14.4, 7.2, 2.1], [16.4, 7.8, 2.5]], beine: false, faecher: 24, schwanz: 7, kopf: 4 },
      schlaf: { kette: H([7.6, 4.8, 3.5], [7.6, 6.9, 2.8], [6.4, 8.3, 2.5], [5.5, 9.3, 2.5]), gier: 166, nick: -15, beine: false },
      putzen: { kette: H([8.1, 5.3, 3.2], [9, 7.3, 2.5], [9, 8.8, 2.3], [9.4, 9.9, 2.5]), gier: -128, nick: -40, beine: false },
      gruendeln: { kette: H([9.1, 1.4, 2.9], [12, -.8, 2], [14.2, -2.7, 2], [15.4, -4, 2.5]), nick: 0, kopf: -42, beine: false },
    },
  });
}
/* Weibchen: klein, graubraun geschuppt, Schnabel dunkel mit etwas Orange am Grund, heller Strich neben dem Schwanz, grüner Spiegel */
art("krickente-w", {
  ...ARTEN.krickente, name: "Krickente, Weibchen",
  schnabel: { ...ARTEN.krickente.schnabel, farbe: (t, h, z, ob) => M(ob ? M("#4a4a48", "#34363a", t) : "#5b5048", "#a07048", weich(.42, .22, h) * weich(.55, .1, t) * .75) },
  auge: { ...ARTEN.krickente.auge, ring: "#2a2018" }, feder: { kopf: .34, rumpf: 1.15 }, streu: .1,
  farbe(p) {
    const { x, y, s, v, w } = p, kx = p.kx, ky = p.ky + (w * 7 % 1 - .5) * .13;
    if (s + (w - .5) * .03 > .72) {
      const kappe = weich(.42, .85, ky + kx * .12), strich = linie([[-1.25, -.1], [-.7, .1], [-.2, .2], [.3, .17], [.95, -.04]], kx, ky, .10, .9), kehle = weich(-.55, -.95, ky) * weich(-.2, .5, kx);
      return { c: M(M(M("#9a866d", "#826e58", w), "#b9a88c", kehle), "#3c3027", Math.max(kappe * .85, strich * .85)), muster: ["#4a3a2d", 1, .24 - .16 * kehle], b: .36 };
    }
    /* heller Längsstrich an der Schwanzseite */
    if (linie([[-10.2, 5.1], [-13.6, 5.9]], x, y, .36) > .5 && v < .8) return { c: "#b9a985", l: .8 };
    if (x < -10.4) return { c: "#a5937a", muster: ["#463729", 1, .38], l: .8 };
    if (v > .5) return { c: M("#3a3028", "#4a3d32", w), saum: ["#94806a", .13], b: .5 };
    if (y < .4 && x < 5) return { c: "#c9bfae", muster: ["#7d6b57", 4, .16] };
    const brust = weich(3, 7, x);
    return { c: M("#54453a", "#42362c", w), saum: [M("#ac9a80", "#9a8367", brust), .16], muster: ["#a08b70", 5, .48], l: 1.2 - .45 * brust };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u" || g === "AS" || g === "HS" || g === "HD" || g === "GD") return ARTEN.krickente.schwinge(g, i, n, seite);
    if (g === "ST") return { c: "#6d5d4c", saum: ["#b8a78c", .14] };
    if (g === "TF") return { c: "#40352b", saum: ["#a69277", .11] };
    if (g === "SF") return { c: M("#362c24", "#463a2f", i % 3 / 2), saum: ["#a8947a", .12], muster: ["#7c6850", 5, .42] };
    return { c: "#5f5247", saum: ["#93826c", .14] };
  },
});
