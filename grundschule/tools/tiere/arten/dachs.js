/* Dachs. Kopf-Rumpf 75 cm, flach und breit, kurze Beine; weißer Kopf mit zwei schwarzen Streifen, Rücken grau, Kehle, Bauch und Beine schwarz */
{
  const farbe = (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = klemm(r * .6 + w * .4);
    const WEISS = M("#eeeae0", "#d9d3c6", d), SCHWARZ = M("#1b1817", "#2a2523", d);
    if (teil === "kopf" || teil === "kiefer" || (teil === "hals" && x > 21)) {
      const wi = Math.atan2(y - (22 - .3 * (x - 24)), z) / G + (r2 - .5) * 7;   // Winkel um die Kopfachse: 90 = Stirnmitte, 0 = Seite
      /* Streifen: beginnt schmal hinter der Nase, läuft durch das Auge und über das Ohr nach hinten */
      const lo = misch(-4, 30, weich(.9, 2.05, kx)), hi = misch(62, 50, weich(1.2, 2.1, kx));
      let s = weich(lo - 6, lo + 6, wi) * (1 - weich(hi - 5, hi + 5, wi)) * (1 - weich(1.85, 2.15, kx));
      let c = M(WEISS, SCHWARZ, s);
      c = M(c, SCHWARZ, (1 - weich(-48, -30, wi)) * (1 - weich(1.7, 2.2, kx)));   // Kinn und Kehle schwarz
      if (kx < -.2) c = M(c, M("#8d877e", "#56504a", w), weich(-.2, -.7, kx) * weich(30, 70, wi));
      return { c, l: kx > 1.4 ? .3 : kx > 0 ? .48 : .8, b: .17, wirr: .3 };
    }
    if (teil === "schwanz") return { c: M("#cfc7b6", "#8f877b", d), l: 1.5, b: .09, wirr: .5, spitze: w > .6 ? "#efeade" : null };
    const grau = M("#8c877f", "#6c6761", d);
    if (teil === "vorn" || teil === "hinten") { const q = 1 - weich(17, 11, y); return { c: M(SCHWARZ, grau, q * q * .8), l: y < 8 ? .4 : .8, b: .16 }; }
    const unten = weich(16.5, 11.5, y + (rausch(x * .25, z * .25) - .5) * 4 - (teil === "hals" ? 1.5 : 0) - weich(2, 14, x) * 2.5);
    let c = M(grau, "#a9a296", weich(.6, -.05, v) * .5); c = M(c, "#4f4a45", weich(.8, 1, v) * .45); c = M(c, SCHWARZ, unten);
    const sp = unten < .4 ? (w > .62 ? "#d9d5cb" : w > .32 ? "#35302d" : null) : null;
    return { c, l: unten > .6 ? .75 : 1.15, b: .085, wirr: .5, spitze: sp, heb: .16 };
  };
  const krallen = (t) => {
    for (const [bein, p, l] of [["vorn", "v", 1.9], ["hinten", "h", 1.1]]) for (const s of [1, -1]) {
      const e = t.a[bein].p[4], b = [[p + (s > 0 ? "l" : "r") + 3, 1]];
      for (let i = 0; i < 4; i++) { const dz = (i - 1.5) * .72, x = e[0] + .75 - Math.abs(i - 1.5) * .3; t.rohr([[x, .95, e[2] + dz, .3], [x + l * .65, .72, e[2] + dz * 1.12, .22], [x + l, .12, e[2] + dz * 1.18, .08]], b, (u) => M("#6d6256", "#b3a591", u), 5, .4, s, 5); }
    }
  };
  const DACHS = {
    name: "Dachs", latein: "Meles meles", laenge: 75, hoehe: 31, weich: 4, kopfWeich: 1.8, kopfMass: 6,
    gelenke: { becken: [-21, 19], lende: [-10, 20], brust: [2, 19], hals: [[11, 20], [18, 21]], kopf: [24, 22], kiefer: [26.5, 18] },
    rumpf: [[-30, 17.8, 5.5, 1], [-23, 20, 10.9, 1.04], [-11, 20.5, 12.1, 1.07], [2, 19.2, 10.6, 1.02], [11, 18.8, 8.8, .95]],
    hals: [[9, 19, 9.4, .9], [17, 21, 7.4, .9], [24, 22, 6.2, .94]],
    kopf: [[23.5, 22, 6.3, .98], [29, 21.2, 4.7, .86], [34, 19.4, 2.7, .84], [38.5, 18, 1.55, .95]],
    kiefer: [[26.5, 18.2, 3.4, .84], [32, 16.8, 2, .82], [36.6, 16.3, 1, .9]],
    vorn: { p: [[9, 16.5, 5.5, 5.8, .7], [6.8, 10.5, 7, 3.9, .8], [9.6, 5.4, 6.8, 2.7], [10.5, 2.3, 7, 2.2], [13.8, 1.5, 7, 1.6]], grenze: 34 },
    hinten: { p: [[-22, 17.5, 5, 8, .65], [-16, 11, 7.4, 4.6, .75], [-24, 6.4, 6.8, 2.8, .85], [-21.5, 2.3, 7, 2.2], [-17.8, 1.5, 7, 1.6]], grenze: 34 },
    schwanz: { p: [[-33, 20, 4], [-39, 17, 3.4], [-44, 13.6, 2.4], [-47, 11.5, 1]] },
    plus: [["brust", 0, 19, 17.5, .001, .001, .001, .001], ["kopf", 26, 19.8, 3.2, 4.4, 3.6, 3, 2.5], ["brust", 4, 22, 0, 10, 7, 9, 5]],
    haar: { laenge: 3.7, dichte: 1.15, teile: { kopf: .5, kiefer: .5, vorn: .6, hinten: .7, hals: .9 } },
    strich: p => p.teil === "rumpf" ? [-.3, -.35, 0] : [0, 0, 0],
    ohr: { ort: [23, 26.8, 4.6], laenge: 4.6, breite: 4.6, winkel: 22, aus: 38, dreh: 50, bauch: .65, rund: .65, haar: 1.1, haare: 300, tief: .45, farbe: (t, x, inn, w) => (t > .74 || x > .86) ? M("#e9e4d8", "#c9c2b4", w) : M("#161312", "#2b2523", w) },
    auge: { ort: [29.8, 23.4], r: .78, farbe: "#1d110b", ring: "#0d0b0a", pupille: .6, hoch: .85, schraeg: -12, vor: -.1 },
    nase: { ort: [39.7, 18.1], r: [1.3, 1.45, 1.7], winkel: -18, farbe: "#191514", glanz: .7 },
    farbe, zusatz: krallen,
    haltungen: {
      ruhe: { vr: { x: -2.6 }, hr: { x: 3.6 }, hl: { x: -1 } },
      gucken: { gier: -60, gierHals: .45, hals: [3, 3], ohr: [-4, 4] },
      sichern: { y: .8, nick: 3, hals: [20, 12], kopf: -2, ohr: [-8, -4] },
      schnueffeln: { y: -1.5, nick: -3, brust: -7, hals: [-13, -5], kopf: -2, vl: { x: 2.5 }, vr: { x: -3 }, hr: { x: 3.6 }, hl: { x: -1 } },
      schnueffeln2: { y: -1.5, nick: -3, brust: -7, hals: [-12, -7], kopf: 2, gier: -20, gierHals: .5, vl: { x: 2.5 }, vr: { x: -3 }, hr: { x: 3.6 }, hl: { x: -1 }, ohr: [10, 2] },
    },
    wege: { gucken: ["ruhe", 6], sichern: ["ruhe", 4], schnueffeln: ["ruhe", 7], schnueffeln2: ["schnueffeln", 3] },
    gang: { schritt: { schritt: 17, hub: 3.2, nicken: 1.5 }, trab: { schritt: 25, hub: 4.6, wippe: .7 } },
  };
  tier("dachs", DACHS);
}
