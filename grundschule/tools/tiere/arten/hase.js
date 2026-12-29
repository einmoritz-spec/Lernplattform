/* Feldhase. Länge etwa 60 cm, Ohren etwa 13 cm mit schwarzen Spitzen, lange Hinterläufe. Ruhe = hockend.
   Haltungen: gucken, maennchen (aufrecht auf den Hinterläufen), fressen (Nase im Gras), ohren. Gangarten sprung (Hoppeln) und galopp. */
{
  /* Der ganze Kopf sitzt etwas näher am Rumpf, der Hase hockt mit kurzem Hals */
  const KX = x => x - 1.6, KY = y => y - 1.6, ko = (x, y, ...r) => [KX(x), KY(y), ...r];
  const farbeHase = (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    /* meliert: feine dunkle und helle Haarspitzen */
    const meliert = (s, h) => w > 1 - s ? "#33271c" : w < h ? "#d2bd94" : null;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#94764f", "#7d6242", d);
      c = M(c, "#5d4932", weich(.35, 1, ky) * weich(1.9, .5, kx) * .55);                      // Stirn und Scheitel dunkler
      c = M(c, "#ab8556", oval(.55, -.55, .95, .6, kx, ky, .6) * .6);                          // warme Backe
      c = M(c, "#d9c7a4", oval(AX, AY + .02, .50, .43, kx, ky, .35) * (kz > .35 ? .62 : 0));   // schmaler heller Lidrand, weich auslaufend
      c = M(c, "#c9b48f", oval(1.95, -.42, .5, .34, kx, ky, .7) * .6);                         // helle Schnauzenseite
      const kinn = Math.max(weich(-.95, -1.4, ky + (kx - 1) * .06 + (r2 - .5) * .25), oval(2.45, -.95, .5, .34, kx, ky, .7) * .75);
      c = M(c, "#ebe3d3", kinn);
      return { c, l: kx > 1.6 ? .5 : .8, wirr: .35, spitze: kinn < .4 ? meliert(kx > 1.5 ? .08 : .2, .16) : null, anteil: .4 };
    }
    if (teil === "schwanz") { const oben = weich(-.25, .25, v + (y - 15) * .05); return { c: M("#f1ece2", "#2a211a", oben), l: 1.3, heb: .35 }; }
    const bauch = weich(-.5, -.78, v + (r2 - .5) * .25);
    if (teil === "vorn" || teil === "hinten") {
      const oben = weich(5.5, 11, y + (r2 - .5) * 2);
      let c = M(M("#a98458", "#977349", d), teil === "hinten" ? M("#8d734f", "#79613f", d) : M("#a07a4c", "#8c6a43", d), oben);
      c = M(c, "#e4d9c4", weich(.1, -.6, v) * weich(8, 4, y) * .5);
      if (y < 2.4) c = M(c, "#c0a47a", .45);
      return { c, l: misch(.55, 1, oben), b: .2, wirr: .45, spitze: oben > .3 ? meliert(.24 * oben, .2 * oben) : null, anteil: .42 };
    }
    let c = M("#8a6d49", "#a5845a", weich(.75, -.1, v) + (d - .5) * .4);
    c = M(c, "#5f4b34", weich(.35, .95, v) * (.45 + .3 * r2));                                 // Rücken dunkler
    if (teil === "hals" || u > .72) c = M(c, "#b08250", weich(.6, -.2, v) * .6);               // Brust und Hals rostgelb
    if (teil === "hals") c = M(c, "#e4d8c0", weich(19.5, 23.5, y) * weich(-.05, .7, p.n[0] * .5 - v * .85) * .75);   // helle Kehle läuft in den Hals aus
    c = M(c, "#8f836f", weich(-17, -23, x) * .5);
    c = M(c, "#ebe3d3", bauch);
    return { c, l: bauch > .5 ? 1.1 : 1, spitze: bauch < .4 ? meliert(weich(-.5, .6, v) * .24 + .1, .2) : null, anteil: .42, wirr: .5 };
  };
  const AX = .78, AY = .22;   // Lage des Auges in Kopfmaßen

  const ohr = { ort: [KX(17.4), KY(33.2), 2.0], laenge: 18.5, breite: 6.6, winkel: 17, aus: 13, dreh: 56, bauch: .80, rund: .66, tief: .62, haare: 900, haar: 1.5,
    farbe: (t, x, inn, w) => {
      const spitze = weich(.80, .88, t + (w - .5) * .08 + x * .03);
      if (inn) return M(M(M("#c3a088", "#ad8a74", w), "#e9dfca", Math.max(weich(.5, .9, x), weich(.35, .02, t) * .7)), "#2a1f17", spitze);
      return M(M(M("#927551", "#6f573b", w), "#cdbb98", weich(.35, 0, t) * .4), "#211812", spitze);
    } };

  /* Sprungbilder: Die Gangart allein zieht die langen Hinterläufe unter den Bauch, im Flug werden sie deshalb gestreckt gesetzt.
     Wirkt in bilderliste (App und „alle“), nicht in den Gangreihen der Hauptansicht von zeigen.js. */
  const FLUG1 = { nick: 8, y: 9, lende: -6, brust: -4, hals: [-8, -6], kopf: -2, ohr: [10, 2], ohrR: [22, 5], vl: { frei: [24, 22, 14, 0] }, vr: { frei: [12, 8, 0, -12] }, hl: { frei: [-52, -18, -96, -128] }, hr: { frei: [-44, -12, -90, -122] }, schwanz: [-10, -6] };
  const FLUG2 = { nick: -5, y: 9.5, lende: -4, brust: -4, hals: [0, -2], ohr: [16, 4], ohrR: [28, 7], vl: { frei: [50, 40, 26, 14] }, vr: { frei: [38, 28, 16, 4] }, hl: { frei: [-30, -10, -68, -100] }, hr: { frei: [-20, -4, -60, -92] }, schwanz: [-6, -4] };
  const flug = (L, tier) => {
    for (const g of ["sprung", "galopp"]) {
      const bild = n => L.find(q => q.id === g + n), alt = n => bild(n).haltung, setz = (n, h) => { bild(n).haltung = h; }, basis = HASE.gang[g].basis;
      const F1 = { ...FLUG1, y: FLUG1.y + (g === "galopp" ? 2 : 4) }, F2 = { ...FLUG2, y: FLUG2.y + (g === "galopp" ? 2 : 4) }, b2 = alt(2), b6 = alt(6);
      setz(2, mische(tier, b2, F1, .45)); setz(3, F1); setz(4, F2); setz(5, mische(tier, F2, b6, .55));
    }
    return L;
  };

  const HASE = {
    name: "Feldhase", latein: "Lepus europaeus", laenge: 60, hoehe: 32, weich: 3, kopfWeich: 1.2, kopfMass: 4.8,
    gelenke: { becken: [-14, 15], lende: [-6, 18], brust: [2, 18], hals: [[8, 20.5], [12, 24.5]], kopf: ko(18, 29.5), kiefer: ko(20.5, 27) },
    rumpf: [[-23.5, 13.4, 5.6, .92], [-16.5, 15.8, 11, .78], [-7.5, 17.8, 10.6, .74], [1.5, 17.6, 9.4, .72], [8.5, 18.4, 7, .78]],
    hals: [[5.5, 18.5, 7.8, .76], [10, 22, 6.2, .8], [13.6, 25.6, 5, .86], ko(17.2, 29.2, 4.3, .92)],
    kopf: [ko(17.4, 29.6, 4.5, .9), ko(20.6, 29.9, 4.7, .84), ko(23.8, 28.6, 4.0, .76), ko(26.2, 27.3, 3.2, .76), ko(27.7, 26.7, 2.45, .86)],
    kiefer: [ko(19.2, 26.4, 3.5, .84), ko(22.6, 25.2, 2.7, .8), ko(25.6, 24.2, 1.5, .85)],
    vorn: { p: [[7, 15.5, 3.2, 4.3, .6], [4.6, 10.2, 3.6, 2.2, .75], [7.4, 4.8, 3.3, 1.3], [8.6, 1.9, 3.3, 1.15], [10.4, 1.1, 3.3, 1.1, 1.15]], grenze: 75, pfote: { zehen: 4, lang: 3.6, breit: 3, hoch: 1.8, kralle: .5 } },
    hinten: { p: [[-14, 14, 4.6, 7.4, .6], [-4.5, 10, 7, 3.8, .65], [-18.5, 4.2, 6, 2.1, .75], [-11, 1.8, 6, 1.5], [-4, 1.25, 6, 1.35, 1.2]], grenze: 75, pfote: { zehen: 4, lang: 4.4, breit: 3.4, hoch: 1.9, kralle: .6 } },
    schwanz: { p: [[-25.5, 17, 2.4], [-28.6, 16.4, 2.6], [-30.8, 14, 1.3]] },
    plus: [["kopf", ...ko(20.6, 27.2), 3.0, 3.6, 3.2, 2.2, 1.6], ["kopf", ...ko(27.5, 25.5), 1.15, 2.3, 1.75, 1.6, .9], ["hl0", -13, 12.5, 5.4, 9.5, 8.6, 4.2, 4], ["vl1", 6, 9.5, 3.4, 1.8, 3.2, 1.4, 1]],
    haar: { laenge: 2.2, dichte: 1.5, teile: { kopf: .55, kiefer: .55, vorn: .6, hinten: .85, hals: 1.05, schwanz: 1.5 } }, streu: .16,
    ohr,
    auge: { ort: ko(21.7, 30.5), r: 1.22, farbe: "#7d4a1e", ring: "#3b2818", pupille: .76, hoch: .82, schraeg: 8, vor: .27 },
    maul: { p: [ko(29.4, 24.75, 0), ko(28.8, 24.6, 40), ko(28.2, 24.45, 90), ko(27.6, 24.2, 90), ko(27.0, 24.1, 90)], r: .07, farbe: "#4a3428" },
    nase: { ort: ko(30.12, 27.0), r: [.62, .72, 1.05], winkel: -18, farbe: "#85604f", glanz: .2, keil: .7, lochz: .5, lochy: -.1 },
    farbe: farbeHase,
    zusatz: (t) => {
      /* Hasenscharte: feine Rinne von der Nase zur Lippe */
      const S = [26.6, 26, 25.4, 24.8].map(y => { const w = t.aussen(KX(27), KY(y), 0); return [w[0] + .0, w[1], 0, .07]; }); t.rohr(S, [["kopf", 1]], () => F("#6d5040"), 5, .1, 1, 6);
      for (const s of [1, -1]) for (let i = 0; i < 5; i++) {
        const x0 = KX(28.4 - i * .5), y0 = KY(26 - (i % 3) * .45);
        t.rohr([[x0, y0, 1.7, .04], [x0 - 1.2, y0 - .2 + (i - 2) * .5, 4.6, .028], [x0 - 3.4, y0 - 1.6 + (i - 2) * 1, 6.4, .006]], [["kopf", 1]], () => F(i % 2 ? "#ece4d2" : "#6b5844"), 5, .1, s, 4);
      }
    },
    haltungen: {
      ruhe: { ohr: [-3, 0], ohrR: [13, 3], vr: { x: -1.6 }, hr: { x: 2 }, hl: { x: -.5 } },
      gucken: { gier: -62, hals: [6, 8], ohr: [-6, 6], ohrR: [4, 4], vr: { x: -1.6 }, hr: { x: 2 } },
      maennchen: { y: 1.5, nick: 56, lende: 6, brust: 2, hals: [-20, -20], kopf: -24, ohr: [-12, 2], ohrR: [2, 5], vl: { frei: [40, 52, 20, -30] }, vr: { frei: [28, 42, 10, -40] }, hl: { x: 1 }, hr: { x: 3 } },
      fressen: { y: -.4, nick: -7, brust: -11, hals: [-39, -16], kopf: 42, ohr: [30, 10], ohrR: [44, 12], vl: { x: 1.5 }, vr: { x: -.5 }, hr: { x: 2 } },
      ohren: { ohr: [46, 8], ohrR: [-6, 0], vr: { x: -1.6 }, hr: { x: 2 } },
    },
    wege: { gucken: ["ruhe", 5], maennchen: ["ruhe", 7], fressen: ["ruhe", 6], ohren: ["ruhe", 3] },
    gang: {
      sprung: { schritt: 20, hub: 6, biegen: 11, wippe: 2.6, beuge: .7, basis: { y: 3.5, ohr: [6, 0], ohrR: [18, 3] } },
      galopp: { art: "galopp", schritt: 34, hub: 9, biegen: 12, wippe: 2.4, beuge: .7, basis: { y: 5.5, hals: [-10, -6], ohr: [24, 4], ohrR: [36, 7], schwanz: [-6, -4] } },
    },
    bilder: flug,
  };
  tier("hase", HASE);
}
