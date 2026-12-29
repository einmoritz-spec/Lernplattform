/* Alpenmurmeltier. Kopf-Rumpf etwa 50 cm, plump, graue Stirn, heller Schnauzenring, kurzer dunkler Schwanz. maennchen = Wachposten, pfeifen = Maul offen */
{
  const farbe = (p) => {
    const { teil, u, v, kx, ky, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") { let c = M("#6f665e", "#4d4641", d); c = M(c, "#8d8273", weich(.1, -.6, ky) * .6); c = M(c, "#b9a992", oval(1.95, -.3, .42, .55, kx, ky, .5) * .8); c = M(c, "#403935", weich(.5, 1, ky) * .5); return { c, spitze: w > .7 ? "#b3a899" : null, l: kx > 1.4 ? .5 : .8, b: .14, wirr: .35 }; }
    if (teil === "schwanz") return { c: M(M("#7b5f43", "#5b4532", d), "#231b16", weich(.45, .8, u)), l: 1.5, b: .1, heb: .28 };
    if (teil === "vorn" || teil === "hinten") { let c = M("#a08055", "#86683f", d); c = M(c, "#8a735a", weich(.6, .9, u) * .6); return { c, l: u > .5 ? .45 : .95, b: .15 }; }
    let c = M("#75604a", "#94774f", weich(.8, 0, v) + (d - .5) * .6); c = M(c, "#a9824f", weich(-.1, -.7, v) * .8); if (teil === "hals" || u > .8) c = M(c, "#7c7063", weich(0, .6, v) * .6); return { c, spitze: w > .62 ? "#c7b28d" : w < .2 ? "#3f332a" : null, l: 1, b: .1, heb: .17, wirr: .55 };
  };
  const zusatz = (t) => { const g = wuerfel(5); for (const s of [1, -1]) { for (let i = 0; i < 9; i++) { const x = 29.4 - (i % 3) * .7, y = 15 - Math.floor(i / 3) * .5, l = 3.4 + g() * 1.8; t.rohr([[x, y, 2.3, .045], [x - l * .2, y - .3, 2.3 + l * .55, .035], [x - l * .6, y - 1.1, 2.3 + l * .85, .01]], [["kopf", 1]], () => "#2a231e", 5, .1, s, 4); } t.rohr([[29.8, 14.2, .45, .45], [30.2, 13.2, .45, .42], [29.9, 12.4, .43, .3]], [["kopf", 1]], () => "#e3c98f", 5, .7, s, 5); }
    for (const [b, P] of [["v", t.a.vorn.p], ["h", t.a.hinten.p]]) for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const e = P[4], q = (i / 3 - .5) * 2, z = e[2] + q * 1.05; t.rohr([[e[0] - 1.2, .8, e[2] + q * .7, .5], [e[0] + .5, .7, z, .42], [e[0] + 1.9 - q * q * .4, .22, z + q * .2, .1]], [[b + (s > 0 ? "l" : "r") + "3", 1]], u => M("#6e5b48", "#1f1916", weich(.5, .7, u)), 5, .4, s, 6); } };
  tier("murmeltier", {
    name: "Murmeltier", latein: "Marmota marmota", laenge: 50, hoehe: 22, weich: 3, kopfWeich: 1.6, kopfMass: 5,
    gelenke: { becken: [-15, 11], lende: [-6, 13], brust: [4, 12.5], hals: [[11, 13.5], [15, 15]], kopf: [19, 17], kiefer: [21, 15] },
    rumpf: [[-23, 9.6, 4.8, 1], [-17, 11, 8.6, .98], [-8, 12.6, 9.8, .98], [2, 12.6, 9, .94], [9, 12.8, 7.4, .92], [13, 13.8, 6.2, .92]], hals: [[9.5, 13.2, 6.8, .92], [14, 15, 6, .94], [18.5, 16.8, 5.3, .97]],
    kopf: [[18.3, 17.5, 5.1, 1], [22.5, 17.6, 4.8, 1], [26.4, 16.4, 3.6, .95], [29.2, 15.6, 2.7, 1.02]], kiefer: [[20.5, 14.8, 3.2, .95], [24.4, 13.6, 2.3, .9], [27.4, 13.2, 1.5, .95]],
    vorn: { p: [[8, 10.5, 3.4, 4.4, .75], [5.5, 6.8, 4.6, 2.6, .9], [8.4, 3.4, 4.4, 1.6], [9.6, 1.25, 4.4, 1.15], [12, .85, 4.4, .82, 1.5]], grenze: 85 }, hinten: { p: [[-14.5, 9.5, 4, 6.4, .7], [-8.5, 6, 5.8, 3.8, .75], [-15.5, 3.2, 5.6, 2], [-12, 1.3, 5.8, 1.2, 1.2], [-7.5, .85, 6, .82, 1.7]], grenze: 85 },
    schwanz: { p: [[-23, 9, 2.4], [-28, 7, 2.2], [-33, 5.4, 2], [-37, 4.6, .8]] }, plus: [["kopf", 22, 15.4, 3, 3, 2.6, 2, 1.8]],
    haar: { laenge: 2.5, dichte: 1.7, teile: { kopf: .65, kiefer: .6, vorn: .6, hinten: .75, hals: .95 } }, strich: p => p.teil === "rumpf" ? [0, -.3, 0] : [0, 0, 0],
    ohr: { ort: [18.6, 20.6, 4.1], laenge: 2.8, breite: 3.1, winkel: 26, aus: 48, dreh: 62, bauch: .7, rund: .5, tief: .4, haar: .7, farbe: (t, x, inn, w) => inn ? M("#4a3c32", "#6b5848", w) : M("#7a6a5a", "#574a40", w) },
    auge: { ort: [24, 18.9], r: .82, farbe: "#150e0a", ring: "#1e1612", pupille: .6, hoch: .9 }, nase: { ort: [31.4, 16.4], r: [1, 1.1, 1.5], winkel: -15, farbe: "#1f1a18", glanz: .7 }, farbe, zusatz,
    haltungen: { ruhe: { vr: { x: -2.6 }, hr: { x: 3 } }, gucken: { gier: -60, hals: [5, 5] }, kopfhoch: { hals: [16, 12], kopf: -10, brust: 6 }, fressen: { y: -.4, nick: -5, brust: -8, hals: [-16, -10], kopf: 14 },
      maennchen: { y: 6, x: -6, nick: 66, lende: 6, brust: 4, hals: [-14, -20], kopf: -36, schwanz: [-62, -8, 0], vl: { frei: [6, 40, -26, -60] }, vr: { frei: [-2, 32, -32, -66] }, hl: { x: 2 }, hr: { x: 4 } },
      pfeifen: { y: 6, x: -6, nick: 66, lende: 6, brust: 4, hals: [-12, -18], kopf: -30, kiefer: -20, schwanz: [-62, -8, 0], vl: { frei: [6, 40, -26, -60] }, vr: { frei: [-2, 32, -32, -66] }, hl: { x: 2 }, hr: { x: 4 } } },
    wege: { gucken: ["ruhe", 5], kopfhoch: ["ruhe", 3], fressen: ["ruhe", 5], maennchen: ["ruhe", 8], pfeifen: ["maennchen", 2] }, gang: { schritt: { schritt: 13, hub: 3 }, galopp: { schritt: 22, hub: 4.5, biegen: 10 } },
  });
}
