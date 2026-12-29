/* Schweinswal. Etwa 150 cm (Schutzstation Wattenmeer). Glatte Haut, Rücken dunkelgrau, Bauch hell, kleine dreieckige Finne */
{
  const farbe = (p) => { const { x, v, teil, r, r2 } = p, kante = weich(.02, -.62, v + (rausch(x * .11, 4) - .5) * .3 - .25 * weich(-2, -34, x)); let c = M("#434a52", "#3a4148", r); c = M(c, "#8d9398", weich(.45, -.1, v) * .45); c = M(c, "#dcdfdf", kante); if (teil !== "rumpf" && /vorn|hinten|schwanz/.test(teil)) c = M("#343a41", "#272c32", r); return { c, kahl: true, glanz: .9 }; };
  const finne = (t) => { const N = 14, o = u => ({ v: 4 - 23 * u ** 1.12, h: -14 - 6 * u ** 2.2 }); t.netz(12, N * 2, (u, w) => { const a = w * 2 * Math.PI, { v, h } = o(u), m = (v + h) / 2, b = (v - h) / 2, dick = 1.7 * (1 - u * .8), c = Math.cos(a), s = Math.sin(a); return { p: [m + b * c, 36.5 + u * 12.5 + .0 * c, s * dick * (.35 + .65 * (c > 0 ? 1 : (1 + c)))], n: [c * .25, .1, s], c: "#30363d", m: { glanz: .9 } }; }, [["lende", 1]], 5); };
  tier("schweinswal", {
    name: "Schweinswal", latein: "Phocoena phocoena", laenge: 150, hoehe: 40, weich: 6, kopfWeich: 5, kopfMass: 9,
    gelenke: { becken: [-40, 24], lende: [-6, 22], brust: [22, 22], hals: [[40, 22], [47, 22]], kopf: [53, 22], kiefer: [56, 19] },
    rumpf: [[-58, 25, 4.8, .8], [-40, 24, 10.4, .84], [-14, 21.8, 16.4, .92], [12, 21.4, 17.6, .95], [34, 21.6, 15.6, .97]], hals: [[32, 21.6, 16, .97], [42, 21.8, 14, .98], [52, 22, 11.6]], kopf: [[52, 22.4, 11.4], [59, 22.6, 9.2], [65, 21.6, 6.2], [68, 20.6, 4.2]], kiefer: [[56, 17.8, 6, 1], [62, 17, 4.4], [67, 17.6, 2.8]],
    vorn: { p: [[33, 14, 10, 4, .6], [29, 9, 14, 3.4, .5], [25, 6, 17, 2.8, .45], [20, 3.4, 19, 2, .5], [15, 1.4, 20, .9, .6]], grenze: 90, pfote: null }, hinten: { p: [[-52, 24.6, 1, 2.4], [-54, 24.6, 1, 2.2], [-56, 24.8, 1, 2], [-58, 25, 1, 1.8], [-60, 25, 1, 1.6]], grenze: 90, pfote: null },
    schwanz: { p: [[-58, 25, 4.4, .8], [-66, 25.4, 2.6, 1.6], [-73, 25.6, 1.3, 10], [-80, 25.6, .9, 19], [-84, 25.6, .4, 20]] }, haar: { laenge: 2 }, auge: { ort: [57.6, 20.8], r: .85, farbe: "#0d0b0b", ring: "#23272b", pupille: .7 }, farbe, zusatz: finne, dreh: false,
    haltungen: { ruhe: {}, atmen: { nick: 6, lende: -6, brust: -8, hals: [-3, -3], schwanz: [14, 10, 6, 0] }, abtauchen: { nick: -16, lende: -10, brust: -12, hals: [-6, -4], schwanz: [18, 14, 10, 0] } }, wege: { atmen: ["ruhe", 5], abtauchen: ["atmen", 6] }, wasserlinie: 30,
  });
}
