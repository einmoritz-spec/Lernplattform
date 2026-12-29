/* Seehund, auf dem Bauch liegend. Etwa 150 cm. Runder Kopf, v-förmige Nasenlöcher, Flecken */
{
  const farbe = (p) => {
    const { x, y, z, teil, u, v, kx, ky, w, r } = p, a = Math.atan2(y - 18, z + .01) * 18, n0 = rausch(x * .26 + 40, a * .26 + 7), m0 = rausch(x * .6 + 3, a * .6 + 5), kf = /kopf|kiefer|hals/.test(teil) ? weich(46, 58, x) : 0, n = misch(n0, rausch(x * .3 + z * .2 + 9, y * .3 + z * .26), kf), m = misch(m0, rausch(x * .7 + z * .3, y * .7 - z * .4 + 5), kf);
    let c = M("#969086", "#7c776d", r); c = M(c, "#cfc7b6", weich(.15, -.6, v) * .85); const f = weich(.54, .60, n * .55 + m * .45); c = M(c, "#45433f", f * (.75 - .45 * weich(0, -.7, v))); c = M(c, "#b9b5aa", weich(.40, .33, n) * .4);
    if (teil === "kopf" || teil === "kiefer") { c = M(c, "#8a867d", .45); c = M(c, "#bdb6a8", weich(-.2, -.7, ky) * .6 + oval(1.45, -.25, .5, .4, kx, ky, .4) * .45); c = M(c, "#55514b", oval(.8, .35, .34, .3, kx, ky, .4) * .5); return { c, l: .5, b: .2, wirr: .2, glanz: .25 }; }
    if (teil === "vorn" || teil === "hinten") { c = M(c, "#504c45", weich(.25, .7, u) * .85); return { c, l: .5, b: .22, wirr: .15, glanz: .2 }; } return { c: M(c, "#5f5c56", w * .12), l: .8, b: .18, wirr: .18, glanz: .3 };
  };
  const zusatz = (t) => { const g = wuerfel(5); for (const s of [1, -1]) { for (let i = 0; i < 14; i++) { const x = 75 - (i % 4) * 1.3, y = 21.4 + Math.floor(i / 4) * 1.1, l = 7 + g() * 4; t.rohr([[x, y, 5, .09], [x - l * .2, y - .8, 5 + l * .55, .07], [x - l * .65, y - 3 - g(), 5 + l * .85, .03]], [["kopf", 1]], () => "#ece6da", 5, .2, s, 4); }
    /* Krallen der Vorderflosse */ const e = t.a.vorn.p[4]; for (let i = 0; i < 5; i++) t.rohr([[e[0] + 3 - i * .5, e[1] + .3, e[2] - 3 + i * 1.5, .55], [e[0] - 1.4 - i * .3, e[1], e[2] - 3 + i * 1.7, .4], [e[0] - 3.2, e[1] - .5, e[2] - 3 + i * 1.8, .12]], [["v" + (s > 0 ? "l" : "r") + "3", 1]], u => M("#5a5650", "#2b2826", weich(.3, .6, u)), 5, .4, s, 6); } };
  const TEIL = {
    name: "Seehund", latein: "Phoca vitulina", laenge: 150, hoehe: 44, weich: 7, kopfWeich: 3, kopfMass: 9.4,
    gelenke: { becken: [-44, 17], lende: [-18, 21], brust: [14, 21], hals: [[34, 21], [46, 22]], kopf: [58, 25], kiefer: [62, 21] },
    rumpf: [[-64, 11, 8, 1.1], [-46, 15.6, 14.6, 1.12], [-22, 21, 20.6, 1.1], [4, 21.5, 21, 1.1], [26, 20, 18, 1.06], [40, 20, 14.6]], hals: [[32, 20, 16.4, 1.04], [46, 22, 12.4], [57, 24.6, 10.2]],
    kopf: [[57.5, 26, 10, 1.02], [64, 26.6, 9.6, 1.06], [69.6, 24.4, 6.6, 1.0], [74, 23, 4.7, 1.2]], kiefer: [[61, 20.4, 5.8, 1.1], [68, 19.6, 4.2, 1.1], [72.6, 19.8, 3.1, 1.2]],
    vorn: { p: [[27, 17, 13, 7, .7], [25, 11, 17, 4.6, .8], [22, 7, 19.4, 3.2, 1], [15, 4, 21, 2.5, 1.7], [5, 2.6, 22.5, 1.5, 2.4]], grenze: 80, pfote: null }, hinten: { p: [[-58, 11, 3, 7, 1], [-65, 10.4, 4, 5, .9], [-72, 10, 4.6, 3.4, .7], [-80, 10, 5.2, 4.4, .38], [-91, 10.4, 6.4, 3, .24]], grenze: 80, pfote: null },
    schwanz: { p: [[-62, 12, 4], [-68, 11.6, 2.8], [-73, 11, 1.4]] }, plus: [["kopf", 74.6, 22, 3, 3.6, 3, 3, 1.4]],
    haar: { laenge: 3.4, dichte: 1.8 }, auge: { ort: [67, 28.4], r: 2.35, vorn: .55, farbe: "#140e0b", ring: "#1a1310", pupille: .6, hoch: .95 }, nase: { ort: [78.3, 25.2], r: [1.5, 1.9, 2.5], winkel: 14, lochz: .42, keil: .55, farbe: "#1f1b19", glanz: .9 }, farbe, zusatz, dreh: false,
    haltungen: { ruhe: {}, gucken: { gier: -60, hals: [6, 8] }, kopfhoch: { brust: 4, hals: [18, 20], kopf: -22 }, banane: { y: .5, nick: -13, lende: 8, brust: 11, hals: [12, 14], kopf: -14, gier: -30, hl: { frei: [-24, -24, -26, -28] }, hr: { frei: [-20, -20, -22, -24] } },
      schlafen: { hals: [-8, -10], kopf: 6 }, schauen: { nick: 62, brust: 6, hals: [-10, -16], kopf: -40, gier: -35, vl: { frei: [40, 40, 40, 40] }, vr: { frei: [40, 40, 40, 40] }, hl: { frei: [62, 62, 62, 62] }, hr: { frei: [62, 62, 62, 62] } } },
    wege: { gucken: ["ruhe", 5], kopfhoch: ["ruhe", 4], banane: ["ruhe", 5], schlafen: ["ruhe", 4] }, wasserlinie: 0,
  };
  tier("seehund", TEIL);
}
