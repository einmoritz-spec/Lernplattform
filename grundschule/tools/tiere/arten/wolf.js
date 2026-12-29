/* Wolf. Schulterhöhe etwa 75 cm, hochbeinig, gerader Rücken, hängender Schwanz mit dunkler Spitze, helle Wangen */
{
  const farbe = (p) => {
    const { teil, u, v, z, kx, ky, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#857867", "#675d52", d); c = M(c, "#453d37", weich(.1, .8, ky) * weich(2.1, .4, kx) * .75 * (.5 + r2 * .6)); c = M(c, "#7f664b", weich(1.1, 2, kx) * weich(-.7, -.2, ky) * .7);
      const lippe = kx > 1.1 ? -.62 - (kx - 1.1) * .17 : -.3; c = M(c, "#ebe6dc", weich(lippe + .22, lippe - .16, ky + (r2 - .5) * .3) * (kx > -.2 ? 1 : .5)); c = M(c, "#d6cbb8", oval(1.45, .56, .26, .13, kx, ky, .7) * .55); c = M(c, "#e6dfd2", oval(.55, -.5, .75, .5, kx, ky + (r2 - .5) * .3, .6) * .75); c = M(c, "#3b3029", oval(1.6, .2, .35, .22, kx, ky, .5) * .6);
      return { c, l: kx > 1.5 ? .42 : kx < .5 && ky < 0 ? 1.3 : .75, b: .16, wirr: .35 };
    }
    if (teil === "schwanz") { let c = M("#8f7e68", "#6a5d50", d); c = M(c, "#cbbba0", weich(0, -.8, v) * .4); c = M(c, "#2c2622", weich(.72, .9, u + (w - .5) * .15)); return { c, spitze: w > .6 ? "#2c2723" : null, l: 1, b: .13, heb: .22, wirr: .5 }; }
    if (teil === "vorn" || teil === "hinten") { const u = klemm(1 - p.y / 58); let c = M("#8d7b63", "#6f6251", d); const oben = weich(.34, .1, u); c = M(c, "#c4ac88", weich(.26, .6, u)); c = M(c, "#d6c8ae", weich(.5, .9, u) * .7); c = M(c, "#d8ccb6", weich(4.5, 2, z) * weich(.8, .6, u) * .7); return { c, l: u > .35 ? .5 : .95, b: u > .35 ? .26 : .16, spitze: w < .3 * oben ? "#2f2a26" : null }; }
    let c = M("#6f6456", "#a18d71", weich(.85, .05, v) + (d - .5) * .5); c = M(c, "#d8cbb4", weich(-.4, -.85, v + (r2 - .5) * .25)); if (teil === "hals") c = M(c, "#d9cfbd", weich(-.05, -.5, v) * .75);
    const sattel = weich(.1, .7, v + (r - .5) * .4); return { c, spitze: w < .2 + sattel * .5 ? "#2f2a26" : w > .9 ? "#d8c9ae" : null, l: teil === "hals" ? 1.35 : 1 + sattel * .25, b: .12, wirr: .45, heb: .18 };
  };
  const bart = (t) => { for (const s of [1, -1]) for (let i = 0; i < 6; i++) { const x = 67 - i * 1.3, y = 73.6 - (i % 2) * .7; t.rohr([[x, y, 2.6, .05], [x - 1.2, y - .8, 5.2, .04], [x - 4, y - 2.6, 7, .01]], [["kopf", 1]], () => "#2a221d", 5, .1, s, 4); }
    for (const b of ["vorn", "hinten"]) for (const s of [1, -1]) { const e = t.a[b].p[4]; for (let i = 0; i < 4; i++) { const q = i - 1.5; t.rohr([[e[0] + 1.8 - Math.abs(q) * .5, 1.7, e[2] + q * 1.25, .5], [e[0] + 3.6 - Math.abs(q) * .5, .5, e[2] + q * 1.35, .16]], [[b[0] + (s > 0 ? "l" : "r") + "3", 1]], () => "#2a2420", 5, .4, s, 5); } } };
  tier("wolf", {
    name: "Wolf", latein: "Canis lupus", laenge: 120, hoehe: 75, weich: 5, kopfWeich: 2.3, kopfMass: 8,
    gelenke: { becken: [-23, 61], lende: [-7, 61], brust: [9, 60], hals: [[23, 62], [33, 70]], kopf: [43, 78], kiefer: [49, 75] },
    rumpf: [[-33, 62, 7, .85], [-24, 60.5, 13, .7], [-8, 58.5, 12.8, .7], [9, 56.5, 15.4, .64], [22, 56.5, 15.2, .6], [31, 58.5, 11, .64]],
    hals: [[21, 59, 14.4, .66], [32, 68.5, 11.6, .78], [39.5, 75, 9.4, .86], [45, 79.5, 7.9, .92]],
    kopf: [[45, 80.5, 7.9, .96], [51.5, 81, 7.8, .98], [58, 77.8, 6.1, .92], [65.5, 75, 4.7, .86], [72.6, 73.4, 3.3, .92]], kiefer: [[50, 74.6, 4.6, .9], [61, 71.6, 3.3, .86], [70.4, 70.4, 2, .9]],
    vorn: { p: [[23, 54, 5.6, 8, .6], [19.5, 37.5, 6.4, 4.3, .75], [22, 18.5, 5.8, 2.7, .95], [23.5, 5.6, 5.8, 2.2], [28, 2.5, 5.8, 2.5, 1.2]] },
    hinten: { p: [[-24, 56, 5.6, 11, .6], [-15.5, 39.5, 7, 6.4, .65], [-35.5, 21.5, 6, 3, .75], [-32.5, 5.6, 6, 2.2], [-28, 2.5, 6, 2.5, 1.2]] },
    schwanz: { p: [[-33, 61, 4], [-40, 53, 5.2], [-45.5, 42, 6], [-48.5, 31, 5.2], [-49.5, 22, 1.8]] },
    plus: [["kopf", 48.5, 76.5, 4.6, 6, 5, 3.6, 2.8], ["vl1", 20.4, 38, 6, 3.2, 7, 2.6, 2], ["hl0", -23, 47, 6.4, 8, 11, 5, 4]],
    haar: { laenge: 4.4, dichte: 1.4, teile: { kopf: .6, kiefer: .5, vorn: .5, hinten: .65, hals: 1.45, schwanz: 1.7 } },
    ohr: { ort: [46.5, 87, 4.8], laenge: 10.4, breite: 8.4, winkel: 8, aus: 24, dreh: 45, bauch: .64, rund: .95, tief: .5, haar: 1.7, farbe: (t, x, inn, w) => inn ? M("#d9cbb2", "#8a755c", w * .6 + weich(.8, 1, x) * .4) : M(M("#8a6f52", "#6a5542", w), "#3a3029", weich(.8, 1, t)) },
    auge: { ort: [57.2, 80.6], r: 1.35, vor: -.25, farbe: "#c99a35", ring: "#1c140f", pupille: .42, hoch: .72, schraeg: 18 }, nase: { ort: [74.6, 73.6], r: [1.9, 1.9, 2.1], winkel: -14 },
    farbe, zusatz: bart,
    haltungen: { ruhe: { vr: { x: -6 }, hr: { x: 10 }, hl: { x: -3 } }, gucken: { gier: -62, hals: [2, 2], ohr: [-4, 2] }, wittern: { hals: [-22, -12], kopf: 22, ohr: [6, 0], vr: { x: -6 }, hr: { x: 10 } },
      heulen: { hals: [16, 16], kopf: 26, kiefer: -16, ohr: [34, 6], vr: { x: -6 }, hr: { x: 10 } }, schnueffeln: { y: -3, nick: -6, brust: -8, hals: [-52, -20], kopf: 34, vl: { x: 9 }, vr: { x: -7 }, hr: { x: 9 } },
      liegen: { y: -40, nick: 1, hals: [4, 2], kopf: -4, gier: -16, vl: { frei: [-26, 82, 68, 31] }, vr: { frei: [-32, 88, 68, 31] }, hl: { frei: [58, -34, 70, 27] }, hr: { frei: [52, -30, 70, 27] }, schwanz: [-46, -14, -6, -4] } },
    wege: { gucken: ["ruhe", 6], wittern: ["ruhe", 5], heulen: ["ruhe", 8], schnueffeln: ["ruhe", 8], liegen: ["ruhe", 9] },
    gang: { schritt: { schritt: 46, hub: 9 }, trab: { schritt: 70, hub: 14, basis: { schwanz: [-10, -4, 0, 0] } }, galopp: { schritt: 104, hub: 24, biegen: 12, basis: { schwanz: [-30, -10, -4, 0], ohr: [14, 6] } } },
  });
}
