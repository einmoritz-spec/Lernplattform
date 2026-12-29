/* Kegelrobbe. Bulle etwa 210 cm, langer kegelförmiger Kopf ohne Stirnabsatz. kegelrobbe = dunkler Bulle, kegelrobbe-w = hellere Kuh mit dunklen Flecken, kegelrobbe-jung = Jungtier im weißen Wollfell */
{
  const fell = (K) => (p) => {
    const { x, y, z, teil, u, v, kx, ky, w, r } = p, a = Math.atan2(y - 18 * K.s, z + .01) * 18 * K.s, n = rausch(x * .15 / K.s + 11, a * .15 / K.s + 3), m = rausch(x * .4 / K.s + 5, a * .4 / K.s + 8), wolle = K.wolle;
    if (wolle) { let c = M("#f3eee2", "#dfd6c4", r * .5 + w * .5); c = M(c, "#cfc3ac", weich(-.2, -.8, v) * .5); if (teil === "kopf" || teil === "kiefer") c = M(c, "#a89c8a", oval(2, -.1, .45, .5, kx, ky, .6) * .7); if ((teil === "vorn" || teil === "hinten") && u > .75) c = M(c, "#a99f90", .6); return { c, l: teil === "kopf" && kx > 1.3 ? .4 : teil === "rumpf" || teil === "hals" ? 1.5 : .8, b: .12, wirr: .9, heb: .22 }; }
    let c = M(K.oben, K.oben2, r); c = M(c, K.unten, weich(.2, -.55, v) * .8); c = M(c, K.fleck, weich(.56, .62, n * .6 + m * .4) * K.stark);
    if (teil === "kopf" || teil === "kiefer") { c = M(c, K.kopf, .55); c = M(c, K.unten, weich(-.25, -.75, ky) * .4); return { c, l: .5, b: .2, wirr: .2, glanz: .25 }; }
    if (teil === "vorn" || teil === "hinten") { c = M(c, "#3f3b37", weich(.25, .7, u) * .8); return { c, l: .5, b: .22, wirr: .15, glanz: .2 }; } return { c, l: .8, b: .18, wirr: .18, glanz: .3 };
  };
  const bau = (s, o) => { const k = (P) => P.map(p => [p[0] * s, p[1] * s, p[2] * s, ...(p[3] === undefined ? [] : [p[3]])]), b = (P) => P.map(p => [p[0] * s, p[1] * s, p[2] * s, p[3] * s, p[4] ?? 1]), g = (p) => [p[0] * s, p[1] * s];
    return { laenge: 150 * s, hoehe: 46 * s, weich: 7 * s, kopfWeich: 3 * s, kopfMass: 9.4 * s, dreh: false, wasserlinie: 0,
      gelenke: { becken: g([-44, 17]), lende: g([-18, 21]), brust: g([14, 21]), hals: [g([34, 21]), g([46, 22.6])], kopf: g([58, 26]), kiefer: g([62, 22]) },
      rumpf: k([[-64, 11, 8, 1.1], [-46, 15.6, 14.6, 1.12], [-22, 21, 20.6, 1.1], [4, 21.8, 21.4, 1.1], [26, 21, 19.4, 1.06], [40, 21, 16.4]]), hals: k([[32, 21, 18, 1.04], [46, 23, 14.4], [57, 25.6, 11]]),
      kopf: k(o.kurz ? [[57.5, 26.6, 10.6, 1.04], [64, 26.6, 9.8, 1.06], [70, 24, 7, 1.08], [74.5, 22.6, 5.4, 1.12]] : [[57.5, 27, 10.2, 1], [65, 27.6, 9, 1], [73, 26.2, 7.4, .98], [80.5, 24.2, 6, 1.05]]), kiefer: k(o.kurz ? [[61, 20.6, 5.8, 1.1], [68, 19.6, 4.2, 1.1], [73.5, 19.4, 3.1, 1.2]] : [[61, 21, 6, 1.05], [71, 19.8, 4.6, 1], [79.4, 19.8, 3.4, 1.1]]),
      vorn: { p: b([[27, 17, 13, 7, .7], [25, 11, 17, 4.6, .8], [22, 7, 19.4, 3.2, 1], [15, 4, 21, 2.5, 1.7], [5, 2.6, 22.5, 1.5, 2.4]]), grenze: 80 }, hinten: { p: b([[-58, 11, 3, 7, 1], [-65, 10.4, 4, 5, .9], [-72, 10, 4.6, 3.4, .7], [-80, 10, 5.2, 4.4, .38], [-91, 10.4, 6.4, 3, .24]]), grenze: 80 },
      schwanz: { p: k([[-62, 12, 4], [-68, 11.6, 2.8], [-73, 11, 1.4]]) }, haar: { laenge: 3.4 * s, dichte: o.wolle ? 1.6 : 1.8 },
      auge: { ort: g(o.kurz ? [67.4, 28] : [68.6, 29.6]), r: (o.kurz ? 2.7 : 1.6) * s, vor: o.kurz ? .1 : -.3, farbe: "#120c0a", ring: "#1a1310", pupille: .6, hoch: .95 }, nase: { ort: g(o.kurz ? [79.6, 24.6] : [86.3, 25.6]), r: [1.7 * s, 1.9 * s, 2.5 * s], winkel: -10, farbe: "#1f1b19", glanz: .9 },
      zusatz: (t) => { const gg = wuerfel(5), X = o.kurz ? 76.5 : 83; for (const q of [1, -1]) { for (let i = 0; i < 14; i++) { const x = (X - (i % 4) * 1.3) * s, y = (21 + Math.floor(i / 4) * 1.1) * s, l = (7 + gg() * 4) * s, z = 4.8 * s; t.rohr([[x, y, z, .09 * s], [x - l * .2, y - .8 * s, z + l * .55, .07 * s], [x - l * .65, y - 3.4 * s, z + l * .85, .03 * s]], [["kopf", 1]], () => o.wolle ? "#5a5046" : "#ece6da", 5, .2, q, 4); }
        const e = t.a.vorn.p[4]; for (let i = 0; i < 5; i++) t.rohr([[e[0] + (3 - i * .5) * s, e[1] + .3 * s, e[2] + (-3 + i * 1.5) * s, .55 * s], [e[0] - (1.4 + i * .3) * s, e[1], e[2] + (-3 + i * 1.7) * s, .4 * s], [e[0] - 3.2 * s, e[1] - .5 * s, e[2] + (-3 + i * 1.8) * s, .12 * s]], [["v" + (q > 0 ? "l" : "r") + "3", 1]], u => M("#5a5650", "#2b2826", weich(.3, .6, u)), 5, .4, q, 6); } },
      haltungen: { ruhe: {}, gucken: { gier: -60, hals: [6, 8] }, kopfhoch: { brust: 4, hals: [16, 18], kopf: -16 }, schlafen: { hals: [-8, -10], kopf: 6 }, schauen: { nick: 62, brust: 6, hals: [-10, -16], kopf: -40, gier: -35, vl: { frei: [40, 40, 40, 40] }, vr: { frei: [40, 40, 40, 40] }, hl: { frei: [62, 62, 62, 62] }, hr: { frei: [62, 62, 62, 62] } } },
      wege: { gucken: ["ruhe", 5], kopfhoch: ["ruhe", 4], schlafen: ["ruhe", 4] } }; };
  const BULLE = { s: 1.4, oben: "#57524c", oben2: "#3f3b37", unten: "#6d675e", fleck: "#a39a8b", stark: .55, kopf: "#4a453f" }, KUH = { s: 1.2, oben: "#8f8a80", oben2: "#757067", unten: "#d3cbbb", fleck: "#3f3b37", stark: .8, kopf: "#86817a" }, JUNG = { s: .62, wolle: true };
  tier("kegelrobbe", { ...bau(1.4, {}), name: "Kegelrobbe", latein: "Halichoerus grypus", farbe: fell(BULLE) });
  tier("kegelrobbe-w", { ...bau(1.2, {}), name: "Kegelrobbe", latein: "Halichoerus grypus", farbe: fell(KUH) });
  tier("kegelrobbe-jung", { ...bau(.62, { kurz: true, wolle: true }), name: "Junge Kegelrobbe", latein: "Halichoerus grypus", farbe: fell(JUNG) });
}
