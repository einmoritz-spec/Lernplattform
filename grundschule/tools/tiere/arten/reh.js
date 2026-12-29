/* Reh. Schulterhöhe 70 cm, Länge 115 cm. Sommer rotbraun, Winter graubraun mit weißem Spiegel. reh = Bock mit Gehörn, reh-w = Ricke, reh-kitz mit Flecken */
{
  const farbeReh = (K) => (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M(K.kopf, K.kopf2, d); c = M(c, "#6b5a4c", weich(.2, .9, ky) * weich(-.3, .4, kx) * .35); c = M(c, "#4a3a30", weich(1.7, 2.6, kx) * weich(-1.75, -1.2, ky) * .45); c = M(c, K.hell, oval(1.35, -1.6, 1.7, .5, kx, ky, .6) * .8); c = M(c, "#2b211c", oval(2.95, -.95, .42, .75, kx, ky, .5) * .8); c = M(c, "#efe9e0", oval(3.35, -1.15, .22, .28, kx, ky, .6) * .9); c = M(c, "#efe9e0", weich(2.0, 2.7, kx) * weich(-1.62, -1.78, ky));
      c = M(c, K.hell, oval(.75, .1, .85, .8, kx, ky, .5) * (kz > .5 ? .35 : 0)); return { c, l: .55 };
    }
    let c = M(K.ruecken, K.seite, weich(.75, -.1, v) * .8 + (d - .5) * .5); c = M(c, K.bauch, weich(-.35, -.8, v) * (teil === "rumpf" ? .9 : .25));
    if (teil === "hals") { c = M(c, K.hals, weich(.2, -.7, v) * .6); if (K.winter && v < -.45 && u > .45) c = M(c, "#d8d2c8", .55); return { c, l: 1.1 }; }
    if (teil === "vorn" || teil === "hinten") { c = M(c, K.bein, weich(.2, .7, u) * .85); if (z < 5 && u < .75) c = M(c, K.bauch, .45); if (u > .93) c = M(c, "#4a3b31", .7); return { c, l: u > .35 ? .5 : .9, b: u > .35 ? .3 : .22 }; }
    const sp = oval(-45.5, 66, 6.5, 9, x, y, .35) * (z < 8.5 ? 1 : 0); if (teil === "schwanz" || sp > .5) return { c: M(K.spiegel, c, .1 * w), l: 1.1, heb: .3 };
    if (K.flecken && y > 58 && v > -.2) { const q = Math.round((x + 60) / 6.5), zeile = Math.round((y - 58) / 5), fx = q * 6.5 - 60 + (zeile % 2) * 3, fy = zeile * 5 + 58; if (Math.hypot(x - fx - (rausch(q, zeile) - .5) * 2, y - fy - (rausch(zeile, q) - .5) * 2) < 1.35) c = F("#f1e6d2"); }
    return { c };
  };
  const SOMMER = { kopf: "#9a6a45", kopf2: "#85593a", ruecken: "#88512f", seite: "#a7683f", bauch: "#cfa981", hals: "#b98558", bein: "#a8744a", hell: "#e2cdb2", spiegel: "#e8d3b4" };
  const WINTER = { kopf: "#7f7265", kopf2: "#6b6056", ruecken: "#6b6156", seite: "#8b7e6d", bauch: "#a89c8c", hals: "#8d8171", bein: "#8b7a66", hell: "#cfc6b8", spiegel: "#f6f3ec", winter: true };
  const stange = z => { const f = (u, r) => M(M("#4b3a2c", "#6d5742", r), "#d9cdb5", weich(.72, 1, u)); return [
    { p: [[43.6, 104, z, 1.5], [42.4, 109, z + 1, 1.15], [42.6, 115, z + 2, .85], [43.4, 121, z + 1.6, .62], [43, 126.5, z + .8, .2]], farbe: (u, r) => u < .12 ? M("#5d4a39", "#7d6850", r) : f(u, r) }, { p: [[42.8, 116, z + 1.9, .8], [45.4, 119.5, z + 2, .55], [47, 123.4, z + 2.2, .16]], farbe: f }, { p: [[43.2, 121, z + 1.5, .6], [41, 123, z + 1.4, .42], [39.2, 126, z + 1.4, .14]], farbe: f }]; };
  const ohr = K2 => ({ ort: [40.8, 103.4, 3.2], laenge: 13.2, breite: 7.4, winkel: 24, aus: 38, dreh: 40, bauch: .8, farbe: (t, x, inn, w) => inn ? M("#e6dccd", "#a08b78", x > .8 ? .8 : w * .5) : M(K2, "#3a2c23", weich(.72, 1, t) * .8 + weich(.8, 1, x) * .5) });
  const REH = {
    name: "Rehbock", latein: "Capreolus capreolus", laenge: 115, hoehe: 72, weich: 5, kopfWeich: 2.2, kopfMass: 5.2,
    gelenke: { becken: [-33, 64], lende: [-14, 66], brust: [6, 65], hals: [[25, 66], [34, 80]], kopf: [43, 99], kiefer: [45, 97] },
    rumpf: [[-43, 65, 5, .9], [-36, 65, 10.5, .82], [-20, 63.5, 12.4, .80], [0, 60.5, 13.6, .78], [15, 59.5, 13.8, .72], [26, 61, 10.5, .68]],
    hals: [[22, 64, 10.5, .66], [31, 75, 7.4, .72], [38.5, 88, 5.6, .8], [43, 97, 4.8, .85]],
    kopf: [[42.5, 100, 5.1, .82], [47.5, 99, 4.7, .82], [54, 95.4, 3.3, .8], [60.2, 92, 2.45, .86]], kiefer: [[45.5, 95.8, 3, .8], [53, 92.5, 2, .8], [58.6, 90.4, 1.4, .9]],
    vorn: { p: [[21, 59, 5, 7.6, .62], [16.5, 45, 6, 4.2, .72], [19.4, 26, 5.6, 1.95], [19, 8.5, 5.6, 1.35], [22, 2, 5.6, 1.2]], huf: { lang: 5.4, breit: 2, hoch: 3.4 } },
    hinten: { p: [[-34, 61, 5, 11, .6], [-24.5, 46.5, 7, 7, .62], [-42.5, 30.5, 6, 2.3, .8], [-38.5, 8.5, 6, 1.4], [-35.5, 2, 6, 1.2]], huf: { lang: 5.4, breit: 2, hoch: 3.4 } },
    schwanz: { p: [[-46, 67, 2.2], [-48, 64, 1.8], [-49, 62, 1]] },
    plus: [["kopf", 45.5, 102.2, 1.4, 3.2, 2.2, 2.6, 1.6], ["vl1", 18.8, 38, 5.8, 2.3, 7, 2.2, 1.6], ["hl0", -37, 50, 6.4, 6, 10, 4.4, 4], ["hl1", -35, 38.5, 6.4, 2.6, 7, 1.9, 2]],
    haar: { laenge: 2.7, teile: { kopf: .55, kiefer: .5, vorn: .75, hinten: .85, hals: 1 } },
    ohr: ohr("#85603f"),
    auge: { ort: [49, 100.1], r: 1.6, vorn: .2, farbe: "#1f130d", ring: "#1c1512", pupille: .5, hoch: .80, schraeg: -10 }, nase: { ort: [61.9, 92.4], r: [1.2, 1.45, 1.75], winkel: -20 },
    geweih: stange(2.6), farbe: farbeReh(SOMMER),
    haltungen: {
      ruhe: { vr: { x: -5 }, hr: { x: 9 }, hl: { x: -3 } },
      gucken: { gier: -62, hals: [4, 4], ohr: [0, 4] }, wachsam: { hals: [12, 8], kopf: -10, ohr: [-12, -6] },
      aesen: { y: -2, nick: -5, brust: -9, hals: [-88, -20], kopf: 48, vl: { x: 12 }, vr: { x: -7 }, ohr: [22, 8] }, aesen2: { y: -2, nick: -5, brust: -9, hals: [-82, -22], kopf: 52, gier: -16, vl: { x: 12 }, vr: { x: -7 }, ohr: [10, -4] },
      liegen: { y: -45, nick: 1, hals: [4, 4], vl: { frei: [12, 78, -96, -112] }, vr: { frei: [6, 84, -88, -104] }, hl: { frei: [46, -32, 74, 60] }, hr: { frei: [40, -28, 78, 60] } },
      ohren: { ohr: [26, 14], ohrR: [-10, 0] },
    },
    wege: { gucken: ["ruhe", 6], wachsam: ["ruhe", 3], aesen: ["ruhe", 9], aesen2: ["aesen", 3], liegen: ["ruhe", 9], ohren: ["ruhe", 2] },
    gang: { schritt: { schritt: 42, hub: 9 }, trab: { schritt: 62, hub: 14 }, galopp: { schritt: 92, hub: 24, biegen: 6 } },
  };
  tier("reh", REH);
  tier("reh-w", { ...REH, name: "Ricke", geweih: null });
  tier("reh-winter", { ...REH, geweih: null, ohr: ohr("#6f6457"), farbe: farbeReh(WINTER), haar: { ...REH.haar, laenge: 3.5 } });
  tier("reh-w-winter", { ...REH, name: "Ricke", geweih: null, ohr: ohr("#6f6457"), farbe: farbeReh(WINTER), haar: { ...REH.haar, laenge: 3.5 } });
}
