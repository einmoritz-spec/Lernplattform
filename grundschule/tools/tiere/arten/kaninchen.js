/* Wildkaninchen. Etwa 38 cm, kleiner und runder als der Feldhase, kürzere Ohren ohne schwarze Spitze, dunkles Auge, rostfarbener Nacken */
{
  const farbe = (p) => {
    const { teil, z, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5, mel = (s, h) => w > 1 - s ? "#33291f" : w < h ? "#c4b394" : null;
    if (teil === "kopf" || teil === "kiefer") { let c = M("#8d7a60", "#74644f", d); c = M(c, "#cdbc9d", oval(1, .25, .6, .55, kx, ky, .35) * (kz > .4 ? .75 : 0)); const kinn = weich(-.6, -.92, ky + (r2 - .5) * .2); c = M(c, "#e0d8c8", Math.max(kinn, oval(2.4, -.85, .4, .3, kx, ky, .6) * .6)); return { c, l: kx > 1.5 ? .5 : .75, spitze: kinn < .4 ? mel(.18, .14) : null }; }
    if (teil === "schwanz") return { c: M("#f0ebe0", "#4a4036", weich(.1, .6, v)), l: 1.4, heb: .35 };
    if (teil === "vorn" || teil === "hinten") { let c = M("#937e61", "#7b6850", d); c = M(c, "#a8916f", weich(.4, .8, u) * .6); if (z < 2.2 && u < .55) c = M(c, "#ddd4c3", .6); return { c, l: u > .4 ? .55 : 1, b: .2, spitze: u < .3 ? mel(.22, .15) : null }; }
    let c = M("#74654f", "#968367", weich(.8, 0, v) + (d - .5) * .5); if (teil === "hals") c = M(c, "#a87544", weich(.1, .6, v) * .8); const b = weich(-.5, -.8, v + (r2 - .5) * .25); c = M(c, "#e4dccd", b); return { c, spitze: b < .4 ? mel(.2, .16) : null, wirr: .6 };
  };
  const FLUG1 = { nick: 8, y: 7, lende: -6, brust: -4, hals: [-8, -6], ohr: [10, 2], vl: { frei: [24, 22, 14, 0] }, vr: { frei: [12, 8, 0, -12] }, hl: { frei: [-52, -18, -96, -128] }, hr: { frei: [-44, -12, -90, -122] } }, FLUG2 = { nick: -5, y: 7.3, lende: -4, brust: -4, hals: [0, -2], ohr: [16, 4], vl: { frei: [50, 40, 26, 14] }, vr: { frei: [38, 28, 16, 4] }, hl: { frei: [-30, -10, -68, -100] }, hr: { frei: [-20, -4, -60, -92] } };
  const flug = (L, t) => { const b = n => L.find(q => q.id === "sprung" + n), b2 = b(2).haltung, b6 = b(6).haltung; b(2).haltung = mische(t, b2, FLUG1, .45); b(3).haltung = FLUG1; b(4).haltung = FLUG2; b(5).haltung = mische(t, FLUG2, b6, .55); return L; };
  tier("kaninchen", {
    name: "Wildkaninchen", latein: "Oryctolagus cuniculus", laenge: 38, hoehe: 19, weich: 2.1, kopfWeich: .95, kopfMass: 3.6,
    gelenke: { becken: [-9, 9], lende: [-4, 11], brust: [1.5, 11], hals: [[6, 12.5], [8.5, 15]], kopf: [11.5, 17.5], kiefer: [13.6, 16] },
    rumpf: [[-15, 8.6, 3.6, .95], [-10.5, 9.4, 7.2, .82], [-4.5, 10.6, 7.3, .8], [1.5, 10.8, 6.3, .78], [6, 11.8, 4.7, .82]], hals: [[4, 11.5, 5.1, .82], [7.5, 14, 4.2, .86], [10, 16.2, 3.7, .92], [11.5, 17.7, 3.4, .94]],
    kopf: [[11.4, 18, 3.6, .96], [14, 18.2, 3.75, .92], [16.8, 16.9, 2.9, .82], [18.9, 15.7, 2.1, .84], [20.1, 15, 1.4, .9]], kiefer: [[12.8, 15.7, 2.3, .9], [16.2, 14.7, 1.7, .86], [18.7, 14.2, .9, .9]],
    vorn: { p: [[4.8, 9.6, 2.2, 2.9, .65], [3, 6.4, 2.6, 1.5, .8], [5.4, 2.8, 2.4, .95], [6.6, 1.3, 2.4, .85], [8.5, .85, 2.4, .82, 1.15]], grenze: 75 }, hinten: { p: [[-9, 8.8, 3.1, 5, .65], [-3.2, 6.2, 4.7, 2.7, .7], [-11.5, 3, 4, 1.5, .75], [-7, 1.4, 4, 1.1], [-2.4, .95, 4, .92, 1.2]], grenze: 75 },
    schwanz: { p: [[-15.8, 10.2, 1.7], [-17.8, 10.6, 1.9], [-19.2, 9.4, 1]] }, plus: [["kopf", 14.2, 16, 2.1, 2.7, 2.2, 1.6, 1.2], ["hl0", -8.6, 7.8, 4, 5.6, 5.2, 2.5, 2]],
    haar: { laenge: 1.45, dichte: 1.25, teile: { kopf: .6, kiefer: .55, vorn: .6, hinten: .8, hals: 1.05, schwanz: 1.5 } }, streu: .2,
    ohr: { ort: [11.9, 20.8, 1.8], laenge: 8.4, breite: 4, winkel: 14, aus: 15, dreh: 60, bauch: .8, rund: .7, tief: .5, haare: 340, haar: .6, farbe: (t, x, inn, w) => inn ? M(M("#c3a08a", "#a88674", w), "#ddd0b8", weich(.65, .95, x)) : M(M("#86745c", "#6b5b48", w), "#3f3429", weich(.88, 1, t) * .7) },
    auge: { ort: [14.9, 18.9], r: 1, vor: -.2, farbe: "#3a2314", ring: "#1c130d", pupille: .55, hoch: .95 }, nase: { ort: [21, 15.1], r: [.5, .75, .8], winkel: -30, farbe: "#7a5a4a", glanz: .3 }, farbe,
    zusatz: (t) => { for (const s of [1, -1]) for (let i = 0; i < 5; i++) { const x = 19.6 - i * .3, y = 15.2 - (i % 3) * .35; t.rohr([[x, y, 1.3, .035], [x - .9, y + (i - 2) * .4, 3.4, .025], [x - 2.7, y - .8 + (i - 2) * .8, 4.8, .006]], [["kopf", 1]], () => i % 2 ? "#d8ccb4" : "#3b2c1e", 5, .1, s, 4); } },
    haltungen: { ruhe: { vr: { x: -1 }, hr: { x: 1.4 } }, gucken: { gier: -62, hals: [6, 8], vr: { x: -1 }, hr: { x: 1.4 } }, maennchen: { y: 1, nick: 56, lende: 6, brust: 2, hals: [-20, -20], kopf: -24, vl: { frei: [40, 52, 20, -30] }, vr: { frei: [28, 42, 10, -40] }, hl: { x: .6 }, hr: { x: 2 } },
      fressen: { y: -.3, nick: -7, brust: -11, hals: [-34, -14], kopf: 38, ohr: [24, 8], vl: { x: 1 }, hr: { x: 1.4 } }, ohren: { ohr: [44, 8], ohrR: [-6, 0], vr: { x: -1 }, hr: { x: 1.4 } } },
    wege: { gucken: ["ruhe", 5], maennchen: ["ruhe", 7], fressen: ["ruhe", 6], ohren: ["ruhe", 3] }, gang: { sprung: { schritt: 13, hub: 4, biegen: 11, wippe: 1.7, beuge: .7, basis: { y: 2.2, ohr: [6, 0] } } }, bilder: flug,
  });
}
