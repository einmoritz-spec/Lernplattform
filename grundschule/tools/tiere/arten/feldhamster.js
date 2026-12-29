/* Feldhamster. Etwa 25 cm, bunt: Rücken gelbbraun, Bauch schwarz, weiße Flecken an Wange, Schulter und Flanke, weiße Füße */
{
  const farbe = (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5, q = (r2 - .5) * .3;
    const weiss = M("#f0e7d8", "#dccfba", w), schwarz = M("#1d1714", "#2c231e", w);
    if (teil === "kopf" || teil === "kiefer") { let c = M("#b0713c", "#94592c", d); c = M(c, "#8a6847", weich(.4, 1, ky) * .6); c = M(c, weiss, oval(.5, -.62, .85, .5, kx, ky + q * .3, .3)); c = M(c, weiss, weich(1.75, 2.1, kx) * weich(-.2, -.5, ky)); return { c, l: kx > 1.4 ? .5 : .8, b: .17, wirr: .3 }; }
    if (teil === "schwanz") return { c: "#b98f78", l: .4 };
    if (teil === "vorn" || teil === "hinten") { let c = teil === "vorn" ? schwarz : M("#94703f", "#7e5c33", d); if (teil === "hinten") c = M(c, schwarz, weich(.35, .55, u) * .8); c = M(c, weiss, weich(.62, .74, u)); return { c, l: u > .5 ? .5 : .9, b: .18 }; }
    let c = M("#7d6040", "#a67b49", weich(.85, .1, v) + (d - .5) * .5); const grenze = weich(5.2, 4, y + q * 2.2 - (teil === "hals" ? 1.2 : 0)); c = M(c, schwarz, grenze);
    c = M(c, weiss, oval(5.8, 6.2, 1.3, 2.1, x + (y - 6) * .25 + q * 2.5, y + q * 4, .35)); c = M(c, weiss, oval(.3, 4.7, 1.7, 1.15, x + (y - 5) * .5 + q * 3, y + q * 3, .4)); if (teil === "rumpf") c = M(c, "#b27a40", oval(3, 7.2, 1.3, 1.8, x, y, .6) * .7);
    return { c, spitze: grenze < .3 && w > .8 && v > .1 ? "#2e241b" : null, l: 1, b: .13, wirr: .45 };
  };
  const zusatz = (t) => { const g = wuerfel(5); for (const s of [1, -1]) for (let i = 0; i < 9; i++) { const X = 14.9 - (i % 3) * .35, y = 7.1 - Math.floor(i / 3) * .25, l = 2.2 + g() * 1.2; t.rohr([[X, y, 1.1, .022], [X - l * .15, y + .1, 1.1 + l * .55, .018], [X - l * .55, y - .4, 1.1 + l * .9, .005]], [["kopf", 1]], () => i % 2 ? "#e8dfd0" : "#2a1f18", 5, .1, s, 4); }
    for (const [b, P] of [["v", t.a.vorn.p], ["h", t.a.hinten.p]]) for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const e = P[4], q = (i / 3 - .5) * 2, zz = e[2] + q * .55; t.rohr([[e[0] - .7, .42, e[2] + q * .35, .26], [e[0] + .4, .34, zz, .2], [e[0] + 1.05 - q * q * .2, .12, zz + q * .12, .05]], [[b + (s > 0 ? "l" : "r") + "3", 1]], u => M("#dba998", "#c9b8a6", weich(.7, .9, u)), 5, .3, s, 6); } };
  tier("feldhamster", {
    name: "Feldhamster", latein: "Cricetus cricetus", laenge: 25, hoehe: 11.5, weich: 1.5, kopfWeich: .8, kopfMass: 2.8,
    gelenke: { becken: [-6.5, 5.5], lende: [-2.5, 6.6], brust: [2, 6.3], hals: [[5, 6.7], [7, 7.4]], kopf: [9, 8.4], kiefer: [10.2, 7.4] },
    rumpf: [[-10.5, 4.9, 2.7, 1], [-7.5, 5.8, 4.6, .98], [-3, 6.7, 5.1, .97], [1.8, 6.5, 4.7, .95], [5, 6.7, 4, .94]], hals: [[4.3, 6.7, 3.9, .95], [6.7, 7.6, 3.4, .98], [8.8, 8.3, 3, 1.02]],
    kopf: [[8.8, 8.6, 2.9, 1.06], [11, 8.7, 2.75, 1.06], [13.2, 7.9, 1.95, 1], [14.8, 7.3, 1.35, 1.02]], kiefer: [[10, 7, 2.2, 1.15], [12, 6.3, 1.5, 1.05], [13.7, 6.1, .9, 1]],
    vorn: { p: [[4, 5.4, 1.9, 2.2, .75], [2.8, 3.4, 2.5, 1.3, .9], [4.4, 1.6, 2.4, .75], [5.1, .62, 2.4, .52], [6.4, .42, 2.4, .4, 1.5]], grenze: 90 }, hinten: { p: [[-6.2, 4.8, 2.2, 3.4, .72], [-3, 3, 3.2, 1.9, .8], [-6.8, 1.5, 3, .95], [-5, .64, 3, .6, 1.2], [-2.8, .42, 3.1, .4, 1.6]], grenze: 90 },
    schwanz: { p: [[-11.6, 4.8, .8], [-13.4, 4, .55], [-14.8, 3.4, .25]] }, plus: [["kopf", 10.6, 7, 2, 2, 1.6, 1.3, 1]],
    haar: { laenge: 1.15, dichte: 1.4, teile: { kopf: .7, kiefer: .6, vorn: .6, hinten: .75, schwanz: .4 } },
    ohr: { ort: [8.7, 10.9, 2], laenge: 2.5, breite: 2.5, winkel: 24, aus: 36, dreh: 55, bauch: .68, rund: .6, tief: .45, haar: .28, haare: 160, farbe: (t, x, inn, w) => inn ? M("#d9a28c", "#c08a76", w) : M("#a87a5e", "#7a5640", w) },
    auge: { ort: [12, 9.3], r: .56, farbe: "#0e0908", ring: "#1a110d", pupille: .7 }, nase: { ort: [15.9, 7.5], r: [.42, .45, .55], winkel: -20, farbe: "#d39a8b", glanz: .4 }, farbe, zusatz,
    haltungen: { ruhe: { vr: { x: -1.2 }, hr: { x: 1.4 } }, gucken: { gier: -60, hals: [5, 5] }, schnueffeln: { y: -.2, nick: -4, brust: -6, hals: [-10, -8], kopf: 6 },
      maennchen: { y: 2.8, x: -3, nick: 64, lende: 6, brust: 4, hals: [-14, -20], kopf: -34, schwanz: [-50, 0], vl: { frei: [0, 48, 8, -20] }, vr: { frei: [-8, 40, 0, -28] }, hl: { x: 1 }, hr: { x: 2 } } },
    wege: { gucken: ["ruhe", 5], schnueffeln: ["ruhe", 4], maennchen: ["ruhe", 7] }, gang: { schritt: { schritt: 6.5, hub: 1.5 } }, portraet: { haltung: "maennchen", gier: 0 },
  });
}
