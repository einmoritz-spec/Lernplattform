/* Gämse. Schulterhöhe etwa 76 cm, gedrungen, hakenförmige Hörner (Krucken), helles Gesicht mit dunklem Streif. gaemse = Sommerfell mit Aalstrich, gaemse-winter = fast schwarz */
{
  const farbeG = (K) => (p) => {
    const { x, teil, u, v, z, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#e6dbc4", "#d3c4a6", d); const st = linie([[-.5, .5], [.7, .35], [1.6, -.3], [2.6, -.95], [3.1, -1.3]], kx, ky, .34); c = M(c, K.streif, st * (kz > .25 ? 1 : 0)); if (ky > .75 && kx < 1) c = M(c, K.streif, weich(.75, 1, ky) * .75);
      return { c, l: kx > 1.4 ? .42 : .6, b: .18, wirr: .3 };
    }
    if (teil === "schwanz") return { c: K.dunkel, l: 1 };
    let c = M(K.ruecken, K.seite, weich(.75, -.05, v) + (d - .5) * .5);
    if (teil === "hals") { c = M(c, K.dunkel, weich(-.5, -.85, v) * .5); c = M(c, "#ddd0b4", weich(.8, .97, u) * weich(.1, -.4, v) * .9); if (v > .75) c = M(c, K.dunkel, .7); return { c, l: 1.15, b: .15 }; }
    if (teil === "vorn" || teil === "hinten") { const u = klemm(1 - p.y / 60); c = M(c, K.dunkel, (teil === "hinten" ? weich(.2, .5, u + (r2 - .5) * .1) : weich(.2, .45, u + (r2 - .5) * .1)) * .92); c = M(c, K.bauch, weich(4, 2, z) * weich(.7, .5, u) * .5); return { c, l: u > .35 ? .5 : .95, b: u > .35 ? .26 : .18 }; }
    c = M(c, K.dunkel, weich(.93, .985, v) * .9); c = M(c, K.bauch, weich(-.45, -.85, v) * .8); c = M(c, "#e3d8c2", oval(-46.5, 62, 5, 8, x, p.y, .4) * (z < 7 ? 1 : 0)); return { c, l: v > .8 ? K.kamm : 1, b: .14, wirr: .4, spitze: w > .85 ? K.hell : null };
  };
  const SOMMER = { ruecken: "#8a6240", seite: "#a67a50", dunkel: "#33251c", streif: "#3a2a20", bauch: "#c4a882", hell: "#c49a6c", kamm: 1 }, WINTER = { ruecken: "#36291f", seite: "#4b392b", dunkel: "#1d1612", streif: "#231a15", bauch: "#7a6550", hell: "#6e5844", kamm: 1.9 };
  const horn = [{ p: [[39, 98, 1.9, 1.5], [39.8, 103.6, 2.2, 1.25], [40, 109.4, 2.6, 1.02], [38.6, 114, 3, .82], [35.8, 115.4, 3.3, .6], [33.6, 113.4, 3.5, .38], [33.2, 110.8, 3.6, .1]], farbe: (u, r) => M(M("#2b2522", "#443b35", r), "#1a1614", weich(.5, 1, u)), glanz: .4 }];
  const ohr = (f) => ({ ort: [36, 97.4, 3.6], laenge: 10.5, breite: 5, winkel: 34, aus: 34, dreh: 45, bauch: .72, rund: .9, haar: 1, farbe: (t, x, inn, w) => inn ? M("#e6dcc8", "#a18f78", w * .5) : M(f, "#2a201a", w * .5) });
  const A = {
    name: "Gämse", latein: "Rupicapra rupicapra", laenge: 118, hoehe: 76, weich: 5, kopfWeich: 2.2, kopfMass: 5.4,
    gelenke: { becken: [-32, 63], lende: [-14, 65], brust: [6, 65], hals: [[24, 68], [31, 80]], kopf: [37, 92.5], kiefer: [39.5, 91] },
    rumpf: [[-42, 63.5, 6, .9], [-35, 63.5, 11.6, .84], [-20, 62.5, 13.6, .82], [0, 61, 14.6, .8], [15, 61.5, 14.6, .74], [25, 64.5, 11.5, .72]],
    hals: [[21, 66, 12, .7], [28.5, 76.5, 9.2, .76], [34, 86, 7.2, .84], [37.5, 92, 5.9, .9]],
    kopf: [[37, 93.8, 5.5, .9], [42, 93.2, 5.2, .9], [48.5, 89.6, 3.7, .84], [54.4, 86.2, 2.7, .9]], kiefer: [[40, 89.6, 3.4, .84], [47.4, 86.6, 2.3, .82], [52.8, 84.7, 1.6, .9]],
    vorn: { p: [[20, 58, 5, 8, .62], [15.5, 44, 6, 4.8, .72], [18.5, 26, 5.6, 2.6], [18, 8.5, 5.6, 1.9], [21, 2.4, 5.6, 1.6]], huf: { lang: 6.4, breit: 2.5, hoch: 4.2, farbe: "#1f1a17" } },
    hinten: { p: [[-33, 60, 5, 11.4, .6], [-23.5, 45.5, 7, 7.4, .64], [-41, 29.5, 6, 2.9, .8], [-37, 8.5, 6, 1.95], [-34, 2.4, 6, 1.6]], huf: { lang: 6.4, breit: 2.5, hoch: 4.2, farbe: "#1f1a17" } },
    schwanz: { p: [[-45, 66, 2.4], [-48.5, 62, 2.2], [-50, 57.5, 1.2]] },
    plus: [["kopf", 40.5, 96.4, 1.4, 3.2, 2.2, 2.6, 1.6], ["vl1", 18, 38, 5.8, 2.8, 7, 2.5, 1.8], ["hl0", -36, 49, 6.4, 6.4, 10, 4.6, 4], ["hl1", -34, 37.5, 6.4, 2.9, 7, 2.2, 2]],
    haar: { laenge: 2.9, dichte: 1.2, teile: { kopf: .6, kiefer: .5, vorn: .7, hinten: .8, hals: 1.05 } }, ohr: ohr("#7a5c42"), geweih: horn,
    auge: { ort: [44.4, 94.3], r: 1.5, vorn: .2, farbe: "#2a190f", ring: "#15100d", pupille: .5, hoch: .82, schraeg: -10 }, nase: { ort: [56.2, 86.4], r: [1.1, 1.4, 1.75], winkel: -22, farbe: "#231c19", glanz: .6 }, farbe: farbeG(SOMMER),
    haltungen: { ruhe: { vr: { x: -5 }, hr: { x: 9 }, hl: { x: -3 } }, gucken: { gier: -62, hals: [2, 2] }, wachsam: { hals: [10, 6], kopf: -8, ohr: [-14, -4], vr: { x: -5 }, hr: { x: 9 } },
      aesen: { y: -2, nick: -5, brust: -9, hals: [-86, -20], kopf: 48, vl: { x: 12 }, vr: { x: -7 }, ohr: [16, 6] }, liegen: { y: -45, nick: 1, hals: [2, 2], vl: { frei: [12, 78, -96, -112] }, vr: { frei: [6, 84, -88, -104] }, hl: { frei: [46, -32, 74, 60] }, hr: { frei: [40, -28, 78, 60] } } },
    wege: { gucken: ["ruhe", 6], wachsam: ["ruhe", 3], aesen: ["ruhe", 9], liegen: ["ruhe", 9] }, gang: { schritt: { schritt: 40, hub: 9 }, trab: { schritt: 60, hub: 14 }, galopp: { schritt: 88, hub: 24, biegen: 7 } },
  };
  tier("gaemse", A);
  tier("gaemse-winter", { ...A, farbe: farbeG(WINTER), ohr: ohr("#4a382c"), haar: { ...A.haar, laenge: 4.2 } });
}
