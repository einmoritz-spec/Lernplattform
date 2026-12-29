/* Fischotter. Gesamtlänge 100 bis 120 cm, davon mehr als ein Drittel Schwanz (HLNUG 2019) */
{
  const farbe = (p) => {
    const { teil, u, v, kx, ky, w, r } = p, d = r * .45 + w * .55; let c = M("#6a4f3a", "#4a3527", d);
    if (teil === "kopf" || teil === "kiefer") { c = M(c, "#b9a48c", weich(-.15, -.6, ky) * .8); c = M(c, "#5a4334", weich(1.6, 2.2, kx) * weich(-.3, .1, ky) * .5); return { c, l: .55 - .2 * weich(1.2, 2, kx), b: .16, wirr: .3 }; }
    if (teil === "hals") { c = M(c, "#c2ad95", weich(.15, -.45, v) * .85); return { c, l: .85, b: .14, wirr: .4 }; }
    if (teil === "vorn" || teil === "hinten") return u > .74 ? { c: M("#4a392e", "#352820", d), l: .3, b: .3 } : { c, l: .6, b: .15 };
    c = M(c, "#8a6b50", weich(.3, .95, v) * .25 * w); c = M(c, "#a08a73", weich(-.35, -.85, v) * .6); return { c, l: teil === "schwanz" ? .8 : 1, b: .13, wirr: .45, glanz: .22 };
  };
  const zusatz = (t) => { const g = wuerfel(5); for (const s of [1, -1]) for (let i = 0; i < 14; i++) { const x = 45.4 - (i % 4) * .8, y = 23.6 + Math.floor(i / 4) * .5, l = 5.5 + g() * 3.5; t.rohr([[x, y, 3.4, .06], [x - l * .15, y - .5 - g() * .6, 3.4 + l * .6, .05], [x - l * .55, y - 2 - g(), 3.4 + l, .02]], [["kopf", 1]], () => "#d8cbb8", 5, .2, s, 4); }
    for (const [b, P] of [["v", t.a.vorn.p], ["h", t.a.hinten.p]]) for (const s of [1, -1]) for (let i = 0; i < 5; i++) { const e = P[4], q = (i / 4 - .5) * 2, z = e[2] + q * 2; t.rohr([[e[0] - 2.4, 1.2, e[2] + q * 1.3, .62], [e[0] + .5 - q * q, .85, z, .58], [e[0] + 1.7 - q * q, .45, z + q * .2, .2]], [[b + (s > 0 ? "l" : "r") + "3", 1]], u => M("#43342a", "#1d1613", weich(.7, .9, u)), 5, .3, s, 6); } };
  tier("otter", {
    name: "Fischotter", latein: "Lutra lutra", laenge: 70, hoehe: 30, weich: 4.5, kopfWeich: 2, kopfMass: 5.6,
    gelenke: { becken: [-26, 20], lende: [-10, 22], brust: [9, 20], hals: [[20, 20.5], [28, 23]], kopf: [34.5, 25.6], kiefer: [37, 24] },
    rumpf: [[-35, 16.6, 5.4], [-27, 19.4, 8.6, .95], [-10, 21.4, 9.2, .95], [6, 19.8, 8.7, .95], [15, 19, 8.2, .92], [21, 19.8, 7.5, .92]], hals: [[17, 19.8, 7.6, .95], [26, 22.4, 6.8], [34, 25.4, 6]],
    kopf: [[33.6, 25.8, 5.7, 1.08], [38.5, 26, 5.2, 1.12], [43, 24.9, 3.9, 1.2], [45.6, 24.4, 3.1, 1.25]], kiefer: [[36, 23, 3.4, 1.1], [41, 22.3, 2.4, 1.1], [44.6, 22.2, 1.7, 1.2]],
    vorn: { p: [[16, 17, 4.2, 5.4, .75], [12, 11.5, 5.6, 3.4, .85], [15.6, 5, 5.6, 2.2], [16.2, 1.7, 5.6, 1.7, 1.2], [19.6, 1.2, 5.6, 1.15, 1.7]] }, hinten: { p: [[-26, 17, 4.2, 7.6, .72], [-18.5, 11.4, 6.2, 4.6, .8], [-29, 5.4, 6, 2.3], [-25.5, 1.8, 6.2, 1.7, 1.2], [-20, 1.2, 6.4, 1.15, 1.9]] },
    schwanz: { p: [[-34, 16.4, 4.9], [-43, 12.4, 3.8], [-52, 8, 2.8], [-61, 4.6, 1.9], [-70, 2.6, 1.2], [-78, 1.7, .5]] }, plus: [["kopf", 44.6, 23.8, 1.9, 2.2, 1.7, 2, 1.1]],
    haar: { laenge: 2.9, dichte: 1.7, teile: { kopf: .8, kiefer: .7 } }, ohr: { ort: [32.6, 28.8, 5], laenge: 2.7, breite: 3.2, winkel: 34, aus: 48, dreh: 60, bauch: .7, rund: .5, haar: .7, farbe: (t, x, inn, w) => M("#58402f", "#3b2a20", inn ? 1 : w) },
    auge: { ort: [41, 27.2], r: .85, vorn: .5, farbe: "#1a100b", ring: "#20150f", pupille: .5 }, nase: { ort: [48.2, 25.6], r: [1.3, 1.25, 1.8], winkel: -15, farbe: "#2a211e", glanz: .8 }, farbe, zusatz,
    haltungen: { ruhe: { vr: { x: -6 }, hr: { x: 7 } }, gucken: { gier: -65, hals: [6, 8] }, wachsam: { nick: 6, hals: [22, 14], kopf: -30, schwanz: [6, 0, -4, -4, 0] },
      aufrecht: { nick: 62, y: 2, x: -8, brust: 8, hals: [2, -14], kopf: -50, schwanz: [-60, -10, 6, 8, 4], vl: { frei: [-40, -20, -50, -60] }, vr: { frei: [-34, -14, -44, -54] }, hl: { x: 3 }, hr: { x: 6 } },
      schwimmen: { nick: -5, lende: 3, brust: 4, hals: [10, 6], kopf: -16, schwanz: [-14, -8, -2, 2, 2], vl: { frei: [-70, -80, -60, -60] }, vr: { frei: [-64, -74, -56, -56] }, hl: { frei: [-50, -70, -80, -70] }, hr: { frei: [-20, -40, -50, -40] } } },
    wege: { gucken: ["ruhe", 5], wachsam: ["ruhe", 4], aufrecht: ["ruhe", 8] }, gang: { schritt: { schritt: 24, hub: 5 }, galopp: { schritt: 40, hub: 9, biegen: 12 } }, wasserlinie: 21,
  });
}
