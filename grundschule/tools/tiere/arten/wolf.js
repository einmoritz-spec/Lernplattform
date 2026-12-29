/* Wolf. Schulterhöhe etwa 75 cm, hochbeinig, gerader Rücken, hängender Schwanz mit dunkler Spitze, helle Wangen */
{
  /* Gesicht: helle Lefzen und Wangen, heller Fleck über dem Auge, dunkler Strich vom Auge nach hinten, rostbrauner Nasenrücken, Stirn grau gestichelt. Rumpf ockergrau, schwarze Haarspitzen als Sattel, helle Läufe */
  const farbe = (p) => {
    const { teil, u, v, z, kx, ky, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#9b8d7c", "#82766a", d);
      c = M(c, "#55504b", weich(.38, .85, ky + (r2 - .5) * .2) * weich(2.05, 1.35, kx) * .82); c = M(c, "#5d564f", oval(.85, .28, .62, .30, kx, ky, .8) * .7);                                                        // Stirn und Scheitel grau
      c = M(c, "#94765a", weich(1.8, 2.4, kx) * weich(-.35, .05, ky) * .7);                                                      // Nasenrücken
      const grenze = kx > 2.6 ? -.32 : kx > 1.5 ? misch(-.10, -.32, (kx - 1.5) / 1.1) : misch(-.10, -.16, klemm(kx / 1.5));
      const weiss = weich(grenze + .16, grenze - .16, ky + (r2 - .5) * .22); c = M(c, "#f7f2e9", weiss * (kx < .35 ? weich(-.2, .35, kx) * .85 + .1 : .95));
      c = M(c, "#e6d9c3", oval(1.55, .60, .20, .12, kx, ky, .8) * .75);                                                           // heller Fleck über dem Auge
      c = M(c, "#4b4038", linie([[1.45, .30], [1.0, .16], [.35, -.05]], kx, ky, .13, .8) * .62); c = M(c, "#54432f", linie([[1.95, .20], [2.3, .02]], kx, ky, .10, .8) * .55);
      const st = weich(.3, .8, ky); return { c, l: kx > 1.9 ? .40 : kx < .9 && ky < .2 ? 1.55 : misch(.85, .6, weich(.8, 1.9, kx)), b: .15, wirr: .3, heb: kx < .8 ? .2 : .12, spitze: kx < 1.7 && weiss < .5 ? "#3b332d" : null, anteil: .16 + .34 * st };
    }
    if (teil === "schwanz") { let c = M("#998a78", "#80746a", d); c = M(c, "#c9bca8", weich(0, -.8, v) * .5); c = M(c, "#2f2824", weich(.80, .95, u + (w - .5) * .12)); return { c, spitze: "#2a2420", anteil: .25 + .35 * weich(.0, .7, v) + .4 * weich(.6, .9, u), l: 1, b: .14, heb: .2, wirr: .45 }; }
    if (teil === "vorn" || teil === "hinten") { const y = p.y; let c = M("#a3927a", "#908170", d); c = M(c, "#8b7e6d", weich(46, 62, y) * .6); c = M(c, "#c6b193", weich(46, 30, y)); c = M(c, "#dccfb8", weich(24, 8, y) * .8); c = M(c, "#e0d5bf", weich(5, 2.6, z) * weich(14, 24, y) * .8);
      if (teil === "vorn") c = M(c, "#6b5a47", weich(1, .2, Math.abs(p.x - 22.8 - (y - 20) * -.06) / 1.5) * weich(8, 14, y) * weich(40, 30, y) * weich(4.5, 6, z) * .4);
      return { c, l: misch(.42, 1, weich(26, 46, y)), b: .2, spitze: "#332c27", anteil: .3 * weich(40, 56, y), wirr: .3 }; }
    let c = M("#7d7265", "#a5967f", weich(.85, .05, v) + (d - .5) * .4); c = M(c, "#d8cbb4", weich(-.35, -.8, v + (r2 - .5) * .2));
    if (teil === "hals") { c = M(c, "#a07b55", weich(.4, .9, u) * weich(-.1, .5, v) * .55); c = M(c, "#ddd2bf", weich(-.05, -.5, v) * .8); }
    const sattel = weich(-.05, .65, v + (r - .5) * .35), schulter = teil === "rumpf" ? oval(12, 62, 4.5, 11, p.x + (p.y - 62) * .3, p.y, .6) : 0; c = M(c, "#c3b59c", schulter * .3);
    return { c, spitze: "#2d2723", anteil: klemm(.12 + sattel * .75 - schulter * .22), l: teil === "hals" ? 1.3 : 1 + sattel * .15, b: .14, wirr: .38, heb: .17 };
  };
  const bart = (t) => { for (const s of [1, -1]) for (let i = 0; i < 7; i++) { const x = 67.6 - i * 1.1, y = 68.6 - (i % 3) * .65; t.rohr([[x, y, 2.4, .03], [x - 1.6, y - .5, 5.4, .026], [x - 5.5, y - 2.6 + (i % 3), 8.4, .008]], [["kopf", 1]], () => "#2a221d", 5, .1, s, 4); } };
  tier("wolf", {
    name: "Wolf", latein: "Canis lupus", laenge: 120, hoehe: 75, weich: 5, kopfWeich: 2.6, kopfMass: 8,
    gelenke: { becken: [-23, 61], lende: [-7, 61], brust: [9, 60], hals: [[23, 61], [33, 66.5]], kopf: [45, 73], kiefer: [52, 69.5] },
    rumpf: [[-33.5, 61, 7, .85], [-24, 59.3, 12.9, .76], [-8, 57.2, 13.6, .76], [9, 56.2, 15.7, .72], [21, 56, 15.6, .68], [30, 58, 12, .70]],
    hals: [[21, 58, 15, .72], [30, 63.6, 13.2, .82], [38, 68.8, 11, .94], [45, 73, 8.4, 1.05]],
    kopf: [[46, 75, 7.4, 1.12], [51.5, 76, 7.3, 1.14], [57, 74.2, 5.9, 1], [61.6, 72.3, 4.6, .92], [67.2, 70.8, 3.9, .92], [70.9, 70.1, 3.05, 1]], kiefer: [[50.5, 70.2, 4.8, 1.1], [58.5, 67.4, 3.2, .98], [65, 66.3, 2.35, .98], [69, 66.4, 1.5, 1.1]],
    vorn: { p: [[23, 53, 5.6, 8.6, .62], [19, 37.5, 6.4, 4.2, .75], [22, 18.5, 6, 2.3, .95], [23.4, 6, 6, 1.9], [27, 2.7, 6, 2.5, 1.2]], pfote: { lang: 9.2, breit: 7.6, hoch: 3.9, kralle: 1.7 } },
    hinten: { p: [[-24, 55, 6, 11.6, .62], [-15, 39.5, 7.2, 7, .66], [-36, 22, 6.2, 2.4, .8], [-33.4, 6, 6, 1.8], [-29.5, 2.7, 6, 2.4, 1.2]], pfote: { lang: 8.8, breit: 7, hoch: 3.6, kralle: 1.5 } },
    schwanz: { p: [[-33, 61, 4.2], [-40.5, 53, 5.2], [-45, 42, 5.8], [-47, 31, 5], [-47.5, 21.5, 1.8]] },
    plus: [["kopf", 50, 71.2, 6, 6.6, 5.4, 4.6, 3.2], ["kopf", 55.8, 78.4, 3.3, 2.8, 1.5, 2, 1.6], ["kopf", 67.6, 68.9, 1.2, 3.4, 1.8, 1.7, 1.1], ["vl1", 19.8, 38, 6.4, 3.6, 7.2, 2.9, 2.2], ["hl0", -22, 46, 6.8, 9, 11.5, 5, 4], ["hl2", -37.8, 21.5, 6.2, 1.5, 2.6, 1.4, 1]],
    haar: { laenge: 5, dichte: 1.4, teile: { kopf: .6, kiefer: .5, vorn: .42, hinten: .55, hals: 1.6, schwanz: 1.6 } },
    ohr: { ort: [48.6, 80.6, 5], laenge: 11, breite: 9.4, winkel: 6, aus: 28, dreh: 48, bauch: .66, rund: .85, tief: .5, haar: 1.4, farbe: (t, x, inn, w) => inn ? M("#e0d4bf", "#a8967f", w * .5 + weich(.8, 1, x) * .3) : M(M("#8f6c4c", "#7c5e45", w), "#3f342c", weich(.7, 1, t) * .8 + weich(.85, 1, x) * .3) },
    auge: { ort: [58.4, 75.2], r: 1.45, vorn: .75, farbe: "#a9802f", ring: "#17100c", pupille: .62, hoch: .66, schraeg: 24 }, nase: { ort: [72.6, 71.2], r: [1.9, 1.8, 2.25], winkel: -12 },
    maul: { p: [[67.5, 67.75, 0], [67.5, 67.45, 40], [67, 67.3, 90], [62.5, 67.0, 90], [59, 67.6, 90]], r: .16, dick: u => 1 - .5 * u, farbe: "#1f1613" },
    farbe, zusatz: bart,
    haltungen: { ruhe: { vr: { x: -6 }, hr: { x: 10 }, hl: { x: -3 } }, gucken: { gier: -62, hals: [2, 2], ohr: [-4, 2] }, wittern: { hals: [-22, -12], kopf: 22, ohr: [6, 0], vr: { x: -6 }, hr: { x: 10 } },
      heulen: { hals: [16, 16], kopf: 26, kiefer: -16, ohr: [34, 6], vr: { x: -6 }, hr: { x: 10 } }, schnueffeln: { y: -3, nick: -6, brust: -8, hals: [-52, -20], kopf: 34, vl: { x: 9 }, vr: { x: -7 }, hr: { x: 9 } },
      liegen: { y: -40, nick: 1, hals: [4, 2], kopf: -4, gier: -16, vl: { frei: [-26, 82, 68, 31] }, vr: { frei: [-32, 88, 68, 31] }, hl: { frei: [58, -34, 70, 27] }, hr: { frei: [52, -30, 70, 27] }, schwanz: [-46, -14, -6, -4] } },
    wege: { gucken: ["ruhe", 6], wittern: ["ruhe", 5], heulen: ["ruhe", 8], schnueffeln: ["ruhe", 8], liegen: ["ruhe", 9] },
    gang: { schritt: { schritt: 46, hub: 9 }, trab: { schritt: 70, hub: 14, basis: { schwanz: [-10, -4, 0, 0] } }, galopp: { schritt: 104, hub: 24, biegen: 12, basis: { schwanz: [-30, -10, -4, 0], ohr: [14, 6] } } },
  });
}
