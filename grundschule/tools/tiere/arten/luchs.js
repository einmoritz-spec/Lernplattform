/* Eurasischer Luchs. Schulterhöhe etwa 60 cm, Hinterbeine länger, Pinselohren, Backenbart, Stummelschwanz mit schwarzer Spitze */
{
  const O = [35.4, 73.6, 4.5], OL = 7.6, OW = 10 * G, OA = 26 * G, OD = [-Math.sin(OW) * Math.cos(OA), Math.cos(OW) * Math.cos(OA), Math.sin(OA)];
  const fleck = (a, b, g, r) => { const zl = Math.round(b / g), q = Math.round((a + (zl % 2) * g / 2) / g); let m = 0; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const Z = zl + j, Q = q + i, fx = Q * g - (Z % 2) * g / 2 + (rausch(Q * 3.1, Z * 2.3) - .5) * g * .7, fy = Z * g + (rausch(Z * 2.7, Q * 3.7) - .5) * g * .7, R = r * (.55 + .8 * rausch(Q * 5.3 + 2, Z * 4.1)); m = Math.max(m, weich(R * 1.25, R * .75, Math.hypot((a - fx) * .8, b - fy))); } return m; };
  const farbe = (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#a98863", "#8f7050", d); c = M(c, "#ece4d5", weich(-.35, -.75, ky + (r2 - .5) * .2)); c = M(c, "#f1e9da", oval(1.55, .12, .5, .52, kx, ky, .35) * .9); c = M(c, "#efe8db", oval(1.9, -.55, .55, .35, kx, ky, .5) * .9);
      c = M(c, "#3a2c21", linie([[1.1, .1], [.5, -.1], [-.1, -.35]], kx, ky, .11) * .75 * (kz > .4 ? 1 : 0)); c = M(c, "#40301f", linie([[.9, .85], [.2, 1]], kx, ky, .1) * .5);
      return { c, l: kx < .5 && ky < -.1 ? 2.6 : kx > 1.5 ? .5 : .8, b: kx < .5 && ky < -.1 ? .08 : .16, wirr: .35 };
    }
    if (teil === "schwanz") return { c: M(M("#a5835d", "#8a6b4b", d), "#17120f", weich(.52, .62, u)), l: .9, b: .16 };
    const wi = Math.atan2(y - 50, z + .01) * 12;
    if (teil === "vorn" || teil === "hinten") { let c = M("#ab8a63", "#96764f", d); c = M(c, "#d9c9ad", weich(.45, .9, u) * .7); if (z < 5.4) c = M(c, "#eae1d0", .75); const f = fleck(x + z * .4, y, 5.6, 1.45) * (u < .9 ? 1 : .2); return { c: M(c, "#33271d", f * .85), l: u > .35 ? .55 : .95, b: u > .35 ? .24 : .16 }; }
    let c = M("#8f7050", "#b2916a", weich(.85, .1, v) + (d - .5) * .5); c = M(c, "#efe8db", weich(-.35, -.8, v + (r2 - .5) * .25)); if (teil === "hals") c = M(c, "#ece3d3", weich(.05, -.4, v) * .85);
    const f = fleck(x, v > .8 ? z * 1.2 + 80 : wi, 6, 1.25) * weich(-.75, -.4, v) * (teil === "hals" ? .5 : 1); return { c: M(c, "#4a3726", f * .62), l: teil === "hals" && v < 0 ? 1.4 : 1, b: .15, spitze: f < .3 && w > .82 ? "#d8c4a2" : null, wirr: .4 };
  };
  const zusatz = (t) => { const g = wuerfel(4);
    /* Backenbart: lange Haare hinter der Wange, außen hell, mit dunklem Streif */
    for (const s of [1, -1]) for (let i = 0; i < 900; i++) { const k = g(), o = [40.5 - k * 4 - g() * 5.5, 59.5 + k * 8.5 + (g() - .5) * 2, 0]; let z = 12; while (z > 0 && t.probe(o[0], o[1], z) > 0) z -= .15; const l = (2.6 + 4.4 * g()) * (1.2 - .6 * k), d = V.norm([-.55, -.95 + k * .35, .42 + (g() - .5) * .3]), qu = V.norm(V.cross(d, [0, .2, 1])), n = [-.2, .1, 1], c = F(k > .46 && k < .54 ? "#5a4532" : M(M("#e9dfce", "#c9b595", g()), M("#a98863", "#c0a27c", g()), weich(.35, .75, k))); t.feder(l, .34, 3, 2, (u, y) => { const p = V.add([o[0], o[1], z - .4], V.add(V.mul(d, l * u), V.mul(qu, y * .34 * (1 - .8 * u)))); return { p: [p[0], p[1] - l * .12 * u * u, p[2] * s], n: [n[0], n[1], s] }; }, c, { glanz: .1, saat: g() }, [["kopf", 1]], 1); }
    for (const s of [1, -1]) { const b = [["ohr" + (s > 0 ? "l" : "r"), 1]]; for (let i = 0; i < 90; i++) { const k = .97 - g() * .25, o = [0, 1, 2].map(n => O[n] + OD[n] * OL * k + (g() - .5) * .5), l = 4.6 * (.5 + .6 * g()), d = V.norm([OD[0] - .15 + (g() - .5) * .25, OD[1], OD[2] * .6 + (g() - .5) * .25]), qu = V.norm(V.cross(d, [0, 0, 1])); t.feder(l, .2, 3, 2, (u, y) => { const p = V.add(o, V.add(V.mul(d, l * u), V.mul(qu, y * .2 * (1 - u)))); return { p: [p[0], p[1], p[2] * s], n: [-.3, .2, s] }; }, F("#15100d"), { glanz: .1, saat: g() }, b, 1); }
    for (let i = 0; i < 12; i++) { const x = 47 - (i % 4) * .9, y = 65.6 - Math.floor(i / 4) * .7, l = 6 + g() * 3; t.rohr([[x, y, 3, .06], [x - l * .15, y - .3, 3 + l * .6, .045], [x - l * .5, y - 1.4 - g(), 3 + l, .01]], [["kopf", 1]], () => "#efe9dd", 5, .2, s, 4); } } };
  tier("luchs", {
    name: "Luchs", latein: "Lynx lynx", laenge: 95, hoehe: 62, weich: 4.6, kopfWeich: 2, kopfMass: 7,
    gelenke: { becken: [-27, 53], lende: [-10, 53], brust: [7, 51], hals: [[20, 53], [27, 60]], kopf: [33, 66.5], kiefer: [37, 64] },
    rumpf: [[-36, 54, 6, .9], [-28, 53.5, 11.6, .76], [-11, 51, 11.4, .76], [7, 49, 12.2, .72], [19, 49.5, 11.4, .7], [26, 52, 8, .74]],
    hals: [[18, 51, 11, .74], [26, 58.5, 8.8, .84], [31.5, 64.5, 7.6, .92], [35, 67.6, 7, .98]],
    kopf: [[34, 68, 7, 1.02], [39.5, 69, 7, 1.06], [44.6, 66.6, 4.6, 1.02], [47.6, 65, 3.3, 1.1]], kiefer: [[38, 63.6, 4.3, 1], [43.4, 62.2, 3, 1.05], [46.8, 62.2, 2.1, 1.15]],
    vorn: { p: [[19, 47, 5.2, 7, .65], [16, 32.5, 6, 4.2, .8], [18.5, 16, 5.8, 3.2], [19.5, 5.2, 5.8, 3], [23.8, 2.9, 5.8, 3.1, 1.2]] },
    hinten: { p: [[-28, 50, 5.4, 11, .62], [-17.5, 34.5, 7, 6.8, .68], [-37, 19.5, 6, 3.4, .8], [-33.5, 5.2, 6, 2.8], [-28.8, 2.9, 6, 3.1, 1.2]] },
    schwanz: { p: [[-36, 56, 3.6], [-42, 53, 3.4], [-47, 49, 3.3], [-51, 45, 1.8]] },
    plus: [["kopf", 45.8, 64.6, 1.6, 2.6, 2.1, 2.2, 1], ["hl0", -27, 42, 6.4, 7.6, 10, 4.8, 3.6], ["vl1", 16.6, 33, 5.8, 3, 6, 2.6, 2]],
    haar: { laenge: 3.2, dichte: 1.4, teile: { kopf: .62, kiefer: .6, vorn: .65, hinten: .75, hals: 1.1, schwanz: 1 } },
    ohr: { ort: O, laenge: OL, breite: 6.6, winkel: 10, aus: 26, dreh: 42, bauch: .66, rund: .95, tief: .5, haar: 1.3, farbe: (t, x, inn, w) => inn ? M("#e8dcc8", "#a78c6c", w * .5) : M(M("#3a2e25", "#241c17", w), "#cbbca2", oval(.45, 0, .22, .7, t, x, .4) * .8) },
    auge: { ort: [44.4, 70], r: 1.45, vor: -.3, farbe: "#c29a45", ring: "#17100c", pupille: .4, hoch: .82, schraeg: 14 }, nase: { ort: [50.4, 66.4], r: [1.1, 1, 1.6], winkel: -28, farbe: "#8d5a4c", glanz: .5 },
    farbe, zusatz,
    haltungen: { ruhe: { vr: { x: -5 }, hr: { x: 8 }, hl: { x: -2 } }, gucken: { gier: -62, hals: [2, 2] }, schleichen: { y: -11, nick: -2, brust: 3, hals: [-34, -12], kopf: 40, ohr: [6, 4], vl: { x: 8 }, vr: { x: -8 }, hl: { x: -5 }, hr: { x: 10 } },
      sitzen: { y: -31, nick: 52, lende: 2, brust: -4, hals: [-20, -18], kopf: -12, vl: { x: -16 }, vr: { x: -20 }, hl: { frei: [66, -30, 70, 27] }, hr: { frei: [62, -26, 70, 27] }, schwanz: [-50, -10, 0] },
      liegen: { y: -37, nick: 1, hals: [6, 4], kopf: -8, gier: -20, vl: { frei: [-26, 82, 68, 31] }, vr: { frei: [-32, 88, 68, 31] }, hl: { frei: [58, -34, 70, 27] }, hr: { frei: [52, -30, 70, 27] }, schwanz: [6, 6, 4] } },
    wege: { gucken: ["ruhe", 6], schleichen: ["ruhe", 7], sitzen: ["ruhe", 9], liegen: ["ruhe", 9] },
    gang: { schritt: { schritt: 40, hub: 7 }, galopp: { schritt: 80, hub: 18, biegen: 15 } },
  });
}
