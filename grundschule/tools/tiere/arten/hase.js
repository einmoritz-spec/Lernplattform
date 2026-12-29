/* Feldhase. Kopf-Rumpf etwa 60 cm, Ohr etwa 12 cm mit schwarzer Spitze. Sommer erdbraun, Winter graubraun (NABU Baden-Württemberg 2024) */
{
  const farbe = W => (p) => {
    const { x, y, teil, u, v, kx, ky, w, r, r2 } = p, d = r * .4 + w * .6, B = W ? ["#8f8270", "#5f554a"] : ["#a57f53", "#6b4e33"];
    let c = M(B[0], B[1], d * .9); if (w > .78) c = F("#2f2620");
    if (teil === "schwanz") return { c: v > .25 ? M("#2a2320", "#3a302a", w) : M("#f3efe7", "#ddd5c8", w), l: .9, heb: .3 };
    if (teil === "kopf" || teil === "kiefer") { c = M(B[0], B[1], d * .8); c = M(c, "#d9c3a0", oval(.95, .1, .75, .62, kx, ky, .5) * .75); c = M(c, "#e4d6bf", weich(-.55, -1, ky) * .85); c = M(c, "#8a6a48", weich(1.5, 2.2, kx) * weich(-.5, 0, ky) * .5); return { c, l: .5, b: .17, wirr: .35 }; }
    if (teil === "hals") return { c: M(c, W ? "#a08c72" : "#bd8f5c", weich(.5, -.4, v) * .75), l: .9, b: .15 };
    if (teil === "vorn" || teil === "hinten") { c = M(c, W ? "#a8906f" : "#c0935f", weich(.25, .6, u) * .85); if (p.z < 3) c = M(c, "#e6dccb", .5); return { c, l: u > .5 ? .45 : .9, b: .17 }; }
    c = M(c, W ? "#a39a8c" : "#b98c5a", weich(-.05, -.45, v) * .75); c = M(c, "#f0ebe0", weich(-.5, -.85, v) * (p.z < 5 ? 1 : .15)); return { c, b: .14, l: .85 + w * .35, wirr: .55 };
  };
  const bart = (t) => { const g = wuerfel(5); for (const s of [1, -1]) for (let i = 0; i < 9; i++) { const x = 34.6 - (i % 3) * .7, y = 29 + Math.floor(i / 3) * .6, l = 4 + g() * 3; t.rohr([[x, y, 1.9, .05], [x - l * .2, y - .1, 1.9 + l * .6, .04], [x - l * .6, y - .9, 1.9 + l * .9, .015]], [["kopf", 1]], () => "#eee6d8", 5, .2, s, 4); } };
  const HASE = {
    name: "Feldhase", latein: "Lepus europaeus", laenge: 60, hoehe: 30, weich: 3.6, kopfWeich: 1.6, kopfMass: 4.7,
    gelenke: { becken: [-19, 21], lende: [-7, 25], brust: [8, 22], hals: [[16, 22.5], [20.5, 27.5]], kopf: [24.5, 32], kiefer: [27, 30.6] },
    rumpf: [[-27, 19, 5.6, .9], [-20, 21.6, 9.2, .86], [-7, 23, 9.8, .84], [6, 21, 8.7, .8], [16, 21, 6.8, .8]], hals: [[13, 21.4, 7, .8], [19.6, 26, 5.4, .84], [24.4, 31.4, 4.6, .9]],
    kopf: [[24, 33.2, 4.7, .84], [28.4, 32.8, 4.3, .86], [32.6, 31.1, 3.2, .84], [35.4, 30.2, 2.5, .95]], kiefer: [[26.6, 30.2, 3.1, .85], [31, 28.9, 2.2, .85], [34.4, 28.6, 1.6, .95]],
    vorn: { p: [[13, 18.6, 3, 4.9, .65], [8.8, 13, 3.6, 2.8, .8], [12.4, 6.4, 3.6, 1.55], [12.6, 1.9, 3.6, 1.35], [15.4, 1.2, 3.6, 1.1, 1.1]] }, hinten: { p: [[-18.6, 19, 3.6, 8.6, .6], [-9, 13.4, 5.4, 5.4, .7], [-24.4, 8.2, 5, 2.1, .85], [-16.4, 1.7, 5.2, 1.5, 1.1], [-10.6, 1.2, 5.4, 1.15, 1.25]] },
    schwanz: { p: [[-28, 19.6, 1.9], [-31, 21.4, 2.3], [-33.6, 23, 1.7]] }, plus: [["kopf", 27.4, 31.2, 1.9, 2.8, 2.4, 1.9, 1.4]],
    haar: { laenge: 2.5, dichte: 1.8, teile: { kopf: .75, kiefer: .7 } }, farbe: farbe(false), zusatz: bart,
    ohr: { ort: [23.2, 36.6, 1.9], laenge: 12.6, breite: 4.6, winkel: 20, aus: 12, dreh: 52, bauch: .8, rund: .62, tief: .6, haar: 1.1, farbe: (t, x, inn, w) => t > .84 ? M("#1d1815", "#2f2723", w) : inn ? M(M("#c9a98a", "#b18a6c", w), "#efe4d2", weich(.7, .95, x)) : M(M("#a17b52", "#775839", w), "#e8dcc8", weich(.75, .95, x) * .6) },
    auge: { ort: [29.6, 33.8], r: 1.12, farbe: "#b57b2c", ring: "#231a13", pupille: .36, hoch: .92 }, nase: { ort: [37.4, 31], r: [.85, .8, 1], winkel: -25, farbe: "#6d4d42", glanz: .4 },
    haltungen: { ruhe: { vr: { x: -3 }, hr: { x: 5 } },
      sitzen: { nick: 25, y: -7.2, x: -3, lende: -5, brust: -8, hals: [20, 16], kopf: -40, vl: { x: -3 }, vr: { x: -5 }, hl: { x: 9, y: 1.1, mf: 34, hu: 4 }, hr: { x: 11, y: 1.1, mf: 34, hu: 4 }, ohr: [-6, 0] },
      lauschen: { nick: 25, y: -7.2, x: -3, lende: -5, brust: -8, hals: [20, 16], kopf: -40, gier: -50, vl: { x: -3 }, vr: { x: -5 }, hl: { x: 9, y: 1.1, mf: 34, hu: 4 }, hr: { x: 11, y: 1.1, mf: 34, hu: 4 }, ohr: [-4, 0], ohrR: [10, 14] },
      maennchen: { nick: 74, y: 3, x: -9, brust: -2, hals: [-4, -10], kopf: -62, vl: { frei: [-34, 6, -62, -84] }, vr: { frei: [-28, 14, -52, -74] }, hl: { x: 7, y: 1.1, mf: 34, hu: 4 }, hr: { x: 9, y: 1.1, mf: 34, hu: 4 }, ohr: [-8, 0] },
      ducken: { nick: 12, y: -8.5, x: -2, lende: -6, brust: -8, hals: [-26, -14], kopf: 24, vl: { x: 1, mf: -20 }, vr: { x: 0, mf: -20 }, hl: { x: 9, y: 1.1, mf: 34, hu: 4 }, hr: { x: 10, y: 1.1, mf: 34, hu: 4 }, ohr: [72, -6] },
      mummeln: { nick: 6, y: -4, lende: -6, brust: -14, hals: [-60, -20], kopf: 34, vl: { x: 4 }, vr: { x: 0 }, hl: { x: 7, y: .3, mf: 30, hu: 4 }, hr: { x: 10, y: .3, mf: 30, hu: 4 }, ohr: [18, 4] } },
    wege: { sitzen: ["ruhe", 6], lauschen: ["sitzen", 5], maennchen: ["sitzen", 6], ducken: ["ruhe", 5], mummeln: ["ruhe", 6] }, gang: { sprung: { schritt: 34, hub: 8, biegen: 10 }, galopp: { schritt: 62, hub: 13, biegen: 16 } }, portraet: { haltung: "sitzen" },
  };
  tier("hase", HASE); tier("hase-winter", { ...HASE, farbe: farbe(true), haar: { ...HASE.haar, laenge: 3 } });
}
