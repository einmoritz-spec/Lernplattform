/* Wildkaninchen. Etwa 38 cm, kleiner und runder als der Feldhase, kürzere Ohren ohne schwarze Spitze, dunkles Auge, rostfarbener Nacken */
{
  const farbe = (p) => {
    const { teil, y, z, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5, mel = (s, h) => w > 1 - s ? "#382e23" : w < h ? "#cfc0a2" : null;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#8f7d62", "#786850", d);
      c = M(c, "#5f523f", weich(.35, 1, ky) * weich(1.9, .5, kx) * .45);
      c = M(c, "#d6c8ab", oval(.80, .24, .50, .44, kx, ky, .35) * (kz > .35 ? .65 : 0));   // schmaler heller Lidrand
      c = M(c, "#c6b697", oval(1.95, -.42, .5, .34, kx, ky, .7) * .6);
      const kinn = Math.max(weich(-.95, -1.4, ky + (kx - 1) * .06 + (r2 - .5) * .25), oval(2.45, -.95, .5, .34, kx, ky, .7) * .75);
      c = M(c, "#eae3d5", kinn);
      return { c, l: kx > 1.6 ? .5 : .8, wirr: .35, spitze: kinn < .4 ? mel(kx > 1.5 ? .08 : .2, .16) : null, anteil: .4 };
    }
    if (teil === "schwanz") return { c: M("#f0ebe0", "#4a4036", weich(.1, .6, v)), l: 1.4, heb: .35 };
    if (teil === "vorn" || teil === "hinten") {
      const oben = weich(3.2, 6.6, y + (r2 - .5) * 1.4); let c = M(M("#a08c6b", "#8b775a", d), M("#85745a", "#726249", d), oben);
      c = M(c, "#e2d9c8", weich(.1, -.6, v) * weich(5, 2.5, y) * .5);
      return { c, l: misch(.55, 1, oben), b: .2, wirr: .45, spitze: oben > .3 ? mel(.24 * oben, .2 * oben) : null, anteil: .42 };
    }
    let c = M("#74654f", "#968367", weich(.8, 0, v) + (d - .5) * .5); if (teil === "hals") c = M(c, "#a87544", weich(.1, .6, v) * .8); const b = weich(-.5, -.8, v + (r2 - .5) * .25); c = M(c, "#e4dccd", b); if (teil === "hals") c = M(c, "#ddd2bc", weich(12, 14.5, y) * weich(-.05, .7, p.n[0] * .5 - v * .85) * .7); return { c, spitze: b < .4 ? mel(.2, .2) : null, anteil: .42, wirr: .5 };
  };
  const FLUG1 = { nick: 8, y: 7, lende: -6, brust: -4, hals: [-8, -6], ohr: [10, 2], ohrR: [22, 5], vl: { frei: [24, 22, 14, 0] }, vr: { frei: [12, 8, 0, -12] }, hl: { frei: [-52, -18, -96, -128] }, hr: { frei: [-44, -12, -90, -122] } }, FLUG2 = { nick: -5, y: 7.3, lende: -4, brust: -4, hals: [0, -2], ohr: [16, 4], ohrR: [28, 7], vl: { frei: [50, 40, 26, 14] }, vr: { frei: [38, 28, 16, 4] }, hl: { frei: [-30, -10, -68, -100] }, hr: { frei: [-20, -4, -60, -92] } };
  const flug = (L, t) => { const b = n => L.find(q => q.id === "sprung" + n), b2 = b(2).haltung, b6 = b(6).haltung; b(2).haltung = mische(t, b2, FLUG1, .45); b(3).haltung = FLUG1; b(4).haltung = FLUG2; b(5).haltung = mische(t, FLUG2, b6, .55); return L; };
  tier("kaninchen", {
    name: "Wildkaninchen", latein: "Oryctolagus cuniculus", laenge: 38, hoehe: 19, weich: 2.1, kopfWeich: .95, kopfMass: 3.6,
    gelenke: { becken: [-9, 9], lende: [-4, 11], brust: [1.5, 11], hals: [[5.6, 12.4], [8, 14.4]], kopf: [11.2, 17], kiefer: [13.15, 15.05] },
    rumpf: [[-15, 8.6, 3.6, .95], [-10.5, 9.4, 7.2, .82], [-4.5, 10.6, 7.3, .8], [1.5, 10.8, 6.3, .78], [6, 11.8, 4.7, .82]], hals: [[4, 11.5, 5.1, .82], [7.5, 14, 4.2, .86], [9.4, 15.6, 3.8, .93], [10.58, 16.77, 3.43, 0.94]],
    kopf: [[10.73, 17.08, 3.59, 0.94], [13.07, 17.31, 3.67, 0.88], [15.33, 16.3, 3.12, 0.8], [16.97, 15.36, 2.54, 0.8], [18.14, 14.89, 1.95, 0.88]], kiefer: [[12.14, 14.58, 2.73, 0.88], [14.48, 13.72, 2.11, 0.84], [16.66, 13.02, 1.17, 0.87]],
    vorn: { p: [[4.8, 9.6, 2.2, 2.9, .65], [3, 6.4, 2.6, 1.5, .8], [5.4, 2.8, 2.4, .95], [6.6, 1.3, 2.4, .85], [7.6, .85, 2.4, .82, 1.15]], grenze: 75, pfote: { zehen: 4, lang: 2.5, breit: 2.1, hoch: 1.3, kralle: .35 } }, hinten: { p: [[-9, 8.8, 3.1, 5, .65], [-3.2, 6.2, 4.7, 2.7, .7], [-11.5, 3, 4, 1.5, .75], [-7, 1.4, 4, 1.1], [-2.4, .95, 4, .95, 1.2]], grenze: 75, pfote: { zehen: 4, lang: 3, breit: 2.4, hoch: 1.35, kralle: .4 } },
    schwanz: { p: [[-15.8, 10.2, 1.7], [-17.8, 10.6, 1.9], [-19.2, 9.4, 1]] }, plus: [["kopf", 13.07, 15.21, 2.4, 2.8, 2.5, 1.8, 1.3], ["kopf", 17.99, 14.04, .95, 1.75, 1.35, 1.25, .7], ["hl0", -8.4, 7.8, 3.6, 6, 5.5, 2.8, 2.6]],
    haar: { laenge: 1.6, dichte: 1.5, teile: { kopf: .55, kiefer: .55, vorn: .6, hinten: .8, hals: 1.05, schwanz: 1.5 } }, streu: .16,
    ohr: { ort: [10.89, 19.96, 1.6], laenge: 9.2, breite: 4.4, winkel: 16, aus: 14, dreh: 56, bauch: .72, rund: .62, tief: .6, haare: 620, haar: .9, farbe: (t, x, inn, w) => inn ? M(M("#c3a08a", "#a88674", w), "#ddd0b8", weich(.65, .95, x)) : M(M("#86745c", "#6b5b48", w), "#3f3429", weich(.88, 1, t) * .7) },
    auge: { ort: [14.01, 17.78], r: 1.08, farbe: "#4a2c18", ring: "#33241a", pupille: .84, hoch: .80, schraeg: 8, vor: .27 },
    maul: { p: [[19.47, 13.45, 0], [19.0, 13.33, 40], [18.53, 13.22, 90], [18.06, 13.02, 90], [17.6, 12.94, 90]], r: .055, farbe: "#4a3428" },
    nase: { ort: [19.98, 15.13], r: [.5, .56, .82], winkel: -18, farbe: "#8d6a5c", glanz: .2, keil: .7, lochz: .5, lochy: -.1 }, farbe,
    zusatz: (t) => {
      const S = [26.7, 26.1, 25.6, 25].map(y => { const w = t.aussen(17.44, (y - 29.5) * 0.78 + 17, 0); return [w[0], w[1], 0, .055]; }); t.rohr(S, [["kopf", 1]], () => F("#6d5040"), 5, .1, 1, 6);   // Hasenscharte
      for (const s of [1, -1]) for (let i = 0; i < 5; i++) { const x = 18.69 - i * .4, y = 14.27 - (i % 3) * .35; t.rohr([[x, y, 1.3, .03], [x - .9, y + (i - 2) * .4, 3.5, .022], [x - 2.6, y - 1.2 + (i - 2) * .8, 4.9, .005]], [["kopf", 1]], () => F(i % 2 ? "#ece4d2" : "#6b5844"), 5, .1, s, 4); }
    },
    haltungen: { ruhe: { ohr: [-3, 0], ohrR: [13, 3], vr: { x: -1 }, hr: { x: 1.4 } }, gucken: { gier: -62, hals: [6, 8], ohr: [-6, 6], ohrR: [4, 4], vr: { x: -1 }, hr: { x: 1.4 } }, maennchen: { y: 1, nick: 56, lende: 6, brust: 2, hals: [-20, -20], kopf: -24, ohr: [-8, 2], ohrR: [6, 5], vl: { frei: [40, 52, 20, -30] }, vr: { frei: [28, 42, 10, -40] }, hl: { x: .6 }, hr: { x: 2 } },
      fressen: { y: -.3, nick: -7, brust: -11, hals: [-34, -14], kopf: 38, ohr: [24, 8], ohrR: [38, 10], vl: { x: 1 }, hr: { x: 1.4 } }, ohren: { ohr: [44, 8], ohrR: [-6, 0], vr: { x: -1 }, hr: { x: 1.4 } } },
    wege: { gucken: ["ruhe", 5], maennchen: ["ruhe", 7], fressen: ["ruhe", 6], ohren: ["ruhe", 3] }, gang: { sprung: { schritt: 13, hub: 4, biegen: 11, wippe: 1.7, beuge: .7, basis: { y: 2.2, ohr: [6, 0], ohrR: [18, 3] } } }, bilder: flug,
  });
}
