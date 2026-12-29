/* Hermelin. Kopf-Rumpf 19 bis 40 cm, Schwanz etwa halb so lang, Spitze ganzjährig schwarz, Winterfell weiß (natur-in-nrw.de) */
{
  const farbe = W => (p) => {
    const { teil, u, v, ky, w, r, z } = p, d = r * .45 + w * .55; if (teil === "schwanz" && u > .62) return { c: M("#1b1716", "#2d2725", w), l: 2, b: .12, heb: .22 };
    const hell = M("#fbf8f0", W ? "#e4e0d8" : "#eadfb9", d * .8); if (W) return { c: hell, l: teil === "schwanz" ? 1.2 : teil === "kopf" || teil === "kiefer" ? .5 : 1.1, b: .15 }; let c = M("#865a3b", "#65432c", d);
    if (teil === "kopf" || teil === "kiefer") return { c: M(c, hell, weich(-.18, -.32, ky)), l: .5, b: .16, wirr: .3 }; if (teil === "vorn") return { c: M(c, hell, z < 1.6 || u > .8 ? .8 : 0), l: .55, b: .16 }; if (teil === "hinten") return { c: M(c, hell, u > .85 ? .6 : 0), l: .55, b: .16 };
    return { c: teil === "schwanz" ? c : M(c, hell, weich(-.28, -.42, v)), b: .14, wirr: .35 };
  };
  const H = {
    name: "Hermelin", latein: "Mustela erminea", laenge: 28, hoehe: 10, weich: 1.4, kopfWeich: .6, kopfMass: 1.9, fein: 210,
    gelenke: { becken: [-10, 6.2], lende: [-3, 7.2], brust: [4.6, 6.4], hals: [[8.4, 6.7], [11.6, 8]], kopf: [14.2, 9.3], kiefer: [15.2, 8.7] },
    rumpf: [[-13, 5.3, 1.8], [-10, 6, 2.5, .95], [-3, 7.1, 2.7, .95], [4, 6.3, 2.5, .95], [7.8, 6.4, 2.3, .95]], hals: [[7, 6.3, 2.25, .95], [10.8, 7.4, 2.05], [14, 9.1, 1.9]], kopf: [[14, 9.4, 1.95, 1.05], [16, 9.4, 1.72, 1.08], [17.6, 8.9, 1.15, 1.1], [18.7, 8.7, .82, 1.1]], kiefer: [[15, 8.4, 1.15], [16.8, 8.1, .8], [18.1, 8.1, .55]],
    vorn: { p: [[6.6, 5.4, 1.2, 1.6, .7], [5.1, 3.7, 1.6, .95, .8], [6.5, 1.75, 1.6, .6], [6.6, .62, 1.6, .5, 1.1], [7.8, .42, 1.6, .38, 1.4]] }, hinten: { p: [[-9.6, 5.2, 1.2, 2.3, .7], [-6.8, 3.5, 1.8, 1.4, .8], [-10.6, 1.9, 1.7, .65], [-9.3, .62, 1.8, .52, 1.1], [-7.2, .42, 1.8, .38, 1.4]] },
    schwanz: { p: [[-13, 5.4, 1], [-16, 5.2, .7], [-19, 4.6, .6], [-22, 4.1, .55], [-25, 3.9, .3]] }, haar: { laenge: 1.15, dichte: 1.6, teile: { schwanz: 1.4 } }, ohr: { ort: [13.7, 10.8, 1.25], laenge: 1.6, breite: 1.9, winkel: 24, aus: 40, dreh: 45, bauch: .65, rund: .45, haar: .3, farbe: (t, x, inn, w) => inn ? M("#d9b9a0", "#b9927a", w) : M("#7d5030", "#efe6d2", weich(.8, 1, t)) },
    auge: { ort: [16.6, 10], r: .36, farbe: "#120c09", ring: "#1a1310", pupille: .6 }, nase: { ort: [19.4, 9.05], r: [.34, .32, .42], farbe: "#5a3a32", glanz: .8 }, farbe: farbe(false),
    haltungen: { ruhe: { vr: { x: -1.8 }, hr: { x: 2 } }, gucken: { gier: -62, hals: [6, 8] }, aufrecht: { nick: 68, y: 1.4, x: -3, brust: 6, hals: [0, -16], kopf: -54, schwanz: [-60, -14, 0, 6], vl: { frei: [-50, -30, -60, -70] }, vr: { frei: [-44, -24, -54, -64] }, hl: { x: 1.4 }, hr: { x: 2.4 } } }, wege: { gucken: ["ruhe", 5], aufrecht: ["ruhe", 7] }, gang: { sprung: { schritt: 17, hub: 4, biegen: 26 } },
  };
  tier("hermelin", H); tier("hermelin-winter", { ...H, farbe: farbe(true), ohr: { ...H.ohr, farbe: (t, x, inn, w) => inn ? M("#e3c4b2", "#c9a591", w) : M("#f6f2ea", "#dcd7cd", w) } });
}
