/* Europäischer Biber. Kopf-Rumpf 80 bis 100 cm, Kelle 29 bis 34 cm lang (Artensteckbrief TLUBN 2025). biber-ast = trägt einen Weidenzweig im Maul */
{
  const farbe = (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .45 + w * .55;
    if (teil === "schwanz") { if (u < .2) return { c: M("#5b3d28", "#3f2b20", d), l: .8 }; const q = M(M("#4a443f", "#2f2b29", r * .6 + w * .4), "#6a625a", weich(.55, 1, w) * .35); return { c: q, l: .34, b: .95, heb: .06, wirr: .12, glanz: .3 }; }   // Schuppen
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#7a5439", "#5e402c", d); c = M(c, "#a37450", oval(1, -.55, .75, .5, kx, ky, .5) * .6); c = M(c, "#4a3225", weich(1.75, 2.3, kx) * .6); c = M(c, "#9b704f", weich(-.7, -1.2, ky) * .4);
      return { c, l: .5 - .22 * weich(1.2, 2.2, kx), b: .15, wirr: .35 };
    }
    if (teil === "vorn" || teil === "hinten") { let c = M("#5f4029", "#48301f", d); const ab = teil === "vorn" ? .62 : .66; if (u > ab) return { c: M("#3a302b", "#2a2421", d), l: .22, b: .4 }; return { c, l: u > .4 ? .5 : .95, wirr: .5 }; }
    let c = M("#64452f", "#453022", d); c = M(c, "#84624a", weich(.2, .9, v) * .30 * (w > .4 ? 1 : .3)); c = M(c, "#6d523c", weich(-.3, -.85, v) * .7);
    return { c, spitze: w > .6 ? M("#97704f", c, .45) : undefined, l: 1 + .5 * w, b: .105, heb: .16, wirr: .75 };
  };
  const barthaar = (t) => { const g = wuerfel(5); for (const s of [1, -1]) for (let i = 0; i < 9; i++) { const y = 17 + (i % 3) * 1.1, x = 45 - Math.floor(i / 3) * 1.3, l = 5 + g() * 3; t.rohr([[x, y, 3.2, .07], [x - l * .25, y - .4, 3.2 + l * .55, .05], [x - l * .7, y - 1.6, 3.2 + l * .85, .02]], [["kopf", 1]], () => "#d9cdbd", 5, .2, s, 4); } };
  const zaehne = (t) => { for (const s of [1, -1]) t.rohr([[45.6, 16.4, .75, .72], [46.2, 14.7, .75, .7], [45.7, 13.2, .72, .5]], [["kopf", 1]], (u, r) => M("#d9812c", "#b9651f", r), 5, .8, s, 6); };
  const krallen = (t) => { for (const [b, P] of [["v", t.a.vorn.p], ["h", t.a.hinten.p]]) for (const s of [1, -1]) { const e = P[4], n = b === "v" ? 4 : 5, br = b === "v" ? 1.1 : 2.5; for (let i = 0; i < n; i++) { const q = (i / (n - 1) - .5) * 2, x = e[0] + (b === "v" ? .6 : 1.2) - q * q * 1.2, z = e[2] + q * br; t.rohr([[x - 3, 1.3, e[2] + q * br * .6, b === "v" ? .55 : .75], [x, .95, z, b === "v" ? .5 : .65], [x + 1.5, .45, z + q * .3, .2]], [[b + (s > 0 ? "l" : "r") + "3", 1]], (u) => M("#38302b", "#171311", weich(.55, .8, u)), 5, .5, s, 6); } } };
  /* Weidenzweig: das dicke Ende im Maul, der Rest schleppt an der Flanke mit */
  const zweig = (t) => { const b = [["kopf", 1]], g = wuerfel(8), P = [[47, 15.6, 7, .95], [44.5, 15.6, 3.6, .9], [36, 16.6, 13, .75], [16, 18.6, 21, .55], [-8, 20, 25, .3], [-20, 20.5, 26, .12]]; t.rohr(P, b, (u, r) => M(M("#7f8050", "#5c5b38", r), "#dcc99b", weich(.05, .01, u)), 5, .15, 1, 8);
    for (let i = 0; i < 34; i++) { const q = .42 + g() * .57, o = spline(P, q), s = g() < .5 ? -1 : 1, d = V.norm([-.8, s * (.35 + g() * .5), .15 + g() * .4]), l = 4.5 + g() * 3, n = V.norm([.1, .5 * s, 1]), qu = V.cross(n, d), c = F(M("#7d9a4c", "#4f7235", g())); t.feder(l, l * .16, 4, 2, (u, x) => ({ p: V.add([o[0], o[1], o[2]], V.add(V.mul(d, l * u), V.mul(qu, x * l * .13 * Math.sin(Math.PI * Math.min(1, u * .9 + .1))))), n }), c, { saat: g() }, b, 5); } };
  const BIBER = {
    name: "Biber", latein: "Castor fiber", laenge: 90, hoehe: 36, weich: 5, kopfWeich: 3, kopfMass: 6.6,
    gelenke: { becken: [-28, 18], lende: [-12, 22], brust: [6, 20], hals: [[18, 20], [25, 21]], kopf: [30.5, 22], kiefer: [33, 19] },
    rumpf: [[-41, 13.5, 6.5, 1], [-33, 17, 12.4, .96], [-19, 20, 15.6, .95], [-3, 20, 14.6, .92], [11, 18.8, 11.8, .9], [20, 19, 9.6, .9]],
    hals: [[15, 19.4, 9.8, .92], [23, 20.4, 8.6, .94], [30, 21, 7.4, .98]],
    kopf: [[29.5, 22, 7.3, 1], [35.5, 21.6, 6.8, .98], [41, 19.8, 5, .92], [45.4, 19, 4.3, .98]], kiefer: [[32, 17.6, 4.4, .95], [37.5, 15.8, 3.3, .9], [42, 15.2, 2.2, .95]],
    vorn: { p: [[13, 15, 5, 6.2, .75], [9.5, 9.6, 7, 3.6, .9], [13, 4.8, 7, 2.1], [15, 1.7, 7, 1.5, 1.1], [18, 1.2, 7, 1.05, 1.5]] },
    hinten: { p: [[-26, 15, 6, 10, .7], [-15, 9.5, 9.4, 6, .75], [-28, 5, 9, 3, .9], [-20, 1.9, 9.4, 1.8, 1.5], [-12, 1.2, 9.8, 1.15, 2.2]] },
    schwanz: { p: [[-39, 12, 5.6, 1.1], [-46, 8, 2.9, 1.7], [-53, 4.4, 1.5, 4.2], [-61, 2.3, 1.35, 5.4], [-69, 1.6, 1.2, 5.4], [-74.5, 1.4, .9, 3.6]] },
    plus: [["kopf", 35, 17.4, 4.6, 4.6, 3.6, 2.8, 2.6], ["kopf", 45.4, 17.4, 2, 2.9, 2.3, 2.3, 1]],
    haar: { laenge: 4.4, dichte: 2, teile: { kopf: .8, kiefer: .8, hals: .8, vorn: .6, hinten: .75, schwanz: .7 } }, strich: p => p.teil === "rumpf" ? [0, -.35, 0] : [0, 0, 0],
    ohr: { ort: [30, 26.8, 5.9], laenge: 4.8, breite: 5, winkel: 24, aus: 46, dreh: 62, bauch: .7, rund: .5, tief: .4, haar: 1.1, farbe: (t, x, inn, w) => inn ? M("#3b2a21", "#54392a", w) : M("#59392a", "#3a271d", w) },
    auge: { ort: [37, 23.7], r: 1.0, farbe: "#1a100b", ring: "#22160f", pupille: .5, hoch: .9 }, nase: { ort: [48.8, 20.8], r: [1.7, 1.7, 2.3], winkel: -12, farbe: "#241c1a", glanz: .9 },
    farbe, zusatz: t => { zaehne(t); barthaar(t); krallen(t); },
    haltungen: {
      ruhe: { vr: { x: -5 }, hr: { x: 7 } },
      gucken: { gier: -55, hals: [5, 5] }, schnuppern: { hals: [10, 8], kopf: 8 },
      sitzen: { nick: 34, y: 3, x: -5, brust: 6, hals: [-10, -12], kopf: -14, schwanz: [-38, -8, 4, 4, 2], vl: { frei: [22, 78, 34, -12] }, vr: { frei: [16, 72, 28, -18] }, hl: { x: 4 }, hr: { x: 2 } },
      schwimmen: { nick: 5, lende: -2, brust: 0, hals: [12, 10], kopf: -24, schwanz: [-20, -10, 0, 2, 2], vl: { frei: [-55, -75, -40, -40] }, vr: { frei: [-50, -70, -40, -40] }, hl: { frei: [-40, -60, -70, -60] }, hr: { frei: [-10, -20, -20, -10] } },
    },
    wege: { gucken: ["ruhe", 5], schnuppern: ["ruhe", 3], sitzen: ["ruhe", 8] },
    gang: { schritt: { schritt: 22, hub: 5 } }, wasserlinie: 26,
  };
  tier("biber", BIBER);
  tier("biber-ast", { ...BIBER, zusatz: t => { BIBER.zusatz(t); zweig(t); } });
}
