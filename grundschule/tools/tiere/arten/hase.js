/* Feldhase. Länge etwa 60 cm, Ohren etwa 13 cm mit schwarzen Spitzen, lange Hinterläufe. Ruhe = hockend.
   Haltungen: gucken, maennchen (aufrecht auf den Hinterläufen), fressen (Nase im Gras), ohren. Gangarten sprung (Hoppeln) und galopp. */
{
  const farbeHase = (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    /* meliert: dunkle und helle Haarspitzen */
    const meliert = (s, h) => w > 1 - s ? "#2c2016" : w < h ? "#cbb084" : null;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#8d6c46", "#715335", d);
      c = M(c, "#4c3724", weich(.3, .9, ky) * weich(1.6, .6, kx) * .4 * r2);
      c = M(c, "#a9794a", oval(1.0, -.5, 1.2, .7, kx, ky, .6) * .5);
      c = M(c, "#d8c7a6", oval(1.0, .3, .62, .55, kx, ky, .3) * (kz > .4 ? .85 : 0));
      c = M(c, "#c3ab85", linie([[1.3, .15], [1.9, -.15], [2.6, -.5]], kx, ky, .25) * .45);
      const kinn = weich(-.62, -.95, ky + (kx - 1) * .12 + (r2 - .5) * .2);
      c = M(c, "#e2d9c8", Math.max(kinn, oval(2.55, -.95, .5, .35, kx, ky, .6) * .8));
      return { c, l: kx > 1.5 ? .5 : .75, spitze: kinn < .4 ? meliert(.16, .1) : null };
    }
    if (teil === "schwanz") { const oben = weich(-.25, .25, v + (y - 15) * .05); return { c: M("#ece6da", "#221a14", oben), l: 1.3, heb: .35 }; }
    if (teil === "vorn" || teil === "hinten") {
      let c = M("#a57646", "#8e6a44", d);
      c = M(c, "#b58a58", weich(.3, .7, u) * .6);
      if (teil === "hinten") c = M(c, "#80633f", weich(.3, 0, u) * r);
      if (z < 3.5 && u < .55) c = M(c, "#ded3bf", .65);
      if (u > .86) c = M(c, "#7a5f42", .5);
      return { c, l: u > .4 ? .55 : 1, b: .2, spitze: teil === "hinten" && u < .3 ? meliert(.25, .15) : null };
    }
    let c = M("#81603d", "#a57a4c", weich(.8, 0, v) + (d - .5) * .5);
    /* Rücken dunkel gesprenkelt, Brust und Flanken rostgelb */
    c = M(c, "#4b3826", weich(.35, .85, v) * weich(.55, .8, r2) * .7);
    if (teil === "hals" || u > .72) c = M(c, "#b07a45", weich(.5, -.1, v) * .65);
    c = M(c, "#8d8170", weich(-18, -23, x) * .45);
    const bauch = weich(-.5, -.78, v + (r2 - .5) * .25);
    c = M(c, "#e6ddcc", bauch);
    return { c, l: bauch > .5 ? 1.1 : 1, spitze: bauch < .4 ? meliert(weich(-.1, .6, v) * .26 + .06, .14) : null, wirr: .65 };
  };

  const ohr = { ort: [18.4, 34, 2.4], laenge: 16.5, breite: 6.4, winkel: 13, aus: 15, dreh: 62, bauch: .82, rund: .72, tief: .5, haare: 420, haar: .9,
    farbe: (t, x, inn, w) => {
      const spitze = weich(.76, .84, t + (w - .5) * .06);
      if (inn) return M(M(M("#b39079", "#98806a", w), "#e6dcc8", weich(.62, .92, x)), "#241a13", spitze * (1 - .35 * weich(.6, .2, x)));
      return M(M(M("#8a6b4a", "#6d533a", w), "#c5b494", weich(.3, -.0, t - x * .6) * .4), "#1e1610", spitze);
    } };

  /* Sprungbilder: Die Gangart allein zieht die langen Hinterläufe unter den Bauch, im Flug werden sie deshalb gestreckt gesetzt.
     Wirkt in bilderliste (App und „alle“), nicht in den Gangreihen der Hauptansicht von zeigen.js. */
  const FLUG1 = { nick: 8, y: 9, lende: -6, brust: -4, hals: [-8, -6], kopf: -2, ohr: [10, 2], vl: { frei: [24, 22, 14, 0] }, vr: { frei: [12, 8, 0, -12] }, hl: { frei: [-52, -18, -96, -128] }, hr: { frei: [-44, -12, -90, -122] }, schwanz: [-10, -6] };
  const FLUG2 = { nick: -5, y: 9.5, lende: -4, brust: -4, hals: [0, -2], ohr: [16, 4], vl: { frei: [50, 40, 26, 14] }, vr: { frei: [38, 28, 16, 4] }, hl: { frei: [-30, -10, -68, -100] }, hr: { frei: [-20, -4, -60, -92] }, schwanz: [-6, -4] };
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
    gelenke: { becken: [-14, 15], lende: [-6, 18], brust: [2, 18], hals: [[9, 21], [13.5, 25.5]], kopf: [18, 29.5], kiefer: [21, 27] },
    rumpf: [[-24, 14, 5, .9], [-17, 15.2, 10.8, .74], [-7.5, 17, 10.4, .7], [1.5, 17.4, 9.2, .68], [9, 19, 6.6, .74]],
    hals: [[5.5, 18.5, 7.6, .72], [11, 23, 5.8, .76], [15, 27, 4.8, .82], [17.5, 29.6, 4.3, .9]],
    kopf: [[17.6, 29.8, 4.7, .9], [21.2, 30.2, 4.8, .86], [25, 28.3, 3.5, .74], [27.8, 26.4, 2.45, .76], [29.3, 25.2, 1.6, .85]],
    kiefer: [[19.5, 26.6, 3, .85], [24, 25.2, 2.1, .8], [27.4, 24.4, 1.05, .9]],
    vorn: { p: [[7, 15.5, 3.2, 4.3, .6], [4.4, 10.6, 3.8, 2.1, .75], [8, 4.4, 3.6, 1.2], [9.8, 1.9, 3.6, 1.1], [12.4, 1.15, 3.6, 1.1, 1.1]], grenze: 75 },
    hinten: { p: [[-14, 14, 4.6, 7.4, .6], [-4.5, 10, 7, 3.8, .65], [-18.5, 4.6, 6, 2.1, .7], [-11, 2, 6, 1.5], [-4, 1.25, 6, 1.25, 1.15]], grenze: 75 },
    schwanz: { p: [[-25.5, 17, 2.4], [-28.6, 16.4, 2.6], [-30.8, 14, 1.3]] },
    plus: [["kopf", 21.5, 27.2, 2.9, 3.6, 3, 2.1, 1.6], ["hl0", -13.5, 12.5, 6, 8.5, 8, 3.6, 3], ["vl1", 6, 9.5, 3.6, 1.8, 3.2, 1.4, 1]],
    haar: { laenge: 1.9, dichte: 1.15, teile: { kopf: .6, kiefer: .55, vorn: .6, hinten: .8, hals: 1.05, schwanz: 1.6 } }, streu: .2,
    ohr,
    auge: { ort: [22.4, 30.9], r: 1.25, vor: -.2, farbe: "#bd7a2c", ring: "#22160d", pupille: .38, hoch: .95, schraeg: 6 },
    nase: { ort: [30.5, 25.2], r: [.65, 1, 1], winkel: -30, farbe: "#5a3d30", glanz: .3 },
    farbe: farbeHase,
    zusatz: (t) => {
      for (const s of [1, -1]) for (let i = 0; i < 5; i++) {
        const x0 = 28.6 - i * .45, y0 = 25.6 - (i % 3) * .45;
        t.rohr([[x0, y0, 1.6, .05], [x0 - 1.2, y0 - .2 + (i - 2) * .6, 4.6, .035], [x0 - 3.8, y0 - 1.2 + (i - 2) * 1.2, 6.6, .008]], [["kopf", 1]], () => F(i % 2 ? "#d8ccb4" : "#3b2c1e"), 5, .1, s, 4);
      }
    },
    haltungen: {
      ruhe: { vr: { x: -1.6 }, hr: { x: 2 }, hl: { x: -.5 } },
      gucken: { gier: -62, hals: [6, 8], ohr: [-6, 6], vr: { x: -1.6 }, hr: { x: 2 } },
      maennchen: { y: 1.5, nick: 56, lende: 6, brust: 2, hals: [-20, -20], kopf: -24, ohr: [-12, 2], vl: { frei: [40, 52, 20, -30] }, vr: { frei: [28, 42, 10, -40] }, hl: { x: 1 }, hr: { x: 3 } },
      fressen: { y: -.4, nick: -7, brust: -11, hals: [-39, -16], kopf: 42, ohr: [30, 10], vl: { x: 1.5 }, vr: { x: -.5 }, hr: { x: 2 } },
      ohren: { ohr: [46, 8], ohrR: [-6, 0], vr: { x: -1.6 }, hr: { x: 2 } },
    },
    wege: { gucken: ["ruhe", 5], maennchen: ["ruhe", 7], fressen: ["ruhe", 6], ohren: ["ruhe", 3] },
    gang: {
      sprung: { schritt: 20, hub: 6, biegen: 11, wippe: 2.6, beuge: .7, basis: { y: 3.5, ohr: [6, 0] } },
      galopp: { art: "galopp", schritt: 34, hub: 9, biegen: 12, wippe: 2.4, beuge: .7, basis: { y: 5.5, hals: [-10, -6], ohr: [24, 4], schwanz: [-6, -4] } },
    },
    bilder: flug,
  };
  tier("hase", HASE);
}
