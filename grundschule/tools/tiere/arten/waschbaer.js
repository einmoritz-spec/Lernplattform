/* Waschbär. Kopf-Rumpf etwa 55 cm, buckliger Rücken, schwarze Maske, geringelter Schwanz (5 bis 7 Ringe) */
{
  const farbe = (p) => {
    const { teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#8b8378", "#6a635b", d); c = M(c, "#ebe6db", weich(-.35, -.65, ky) * weich(-.2, .3, kx)); const m = Math.max(oval(1.12, .06, .52, .36, kx, ky + (r2 - .5) * .15, .3), oval(.5, -.42, .62, .36, kx, ky + (kx - .5) * -.45 + (r2 - .5) * .2, .35)) * (kz > .22 ? 1 : 0);
      c = M(c, "#f1ede4", linie([[1.55, .62], [.9, .72], [.2, .55], [-.2, .1]], kx, ky, .24) * (kz > .2 ? .95 : 0)); c = M(c, "#efeae0", weich(1.55, 1.85, kx) * .95); c = M(c, "#17130f", m); if (kz < .25 && kx > .8) c = M(c, "#2e2722", weich(1.5, 1, Math.abs(kx - 1.8) + 1) * .8);
      return { c, l: kx > 1.4 ? .42 : kx < .3 && ky < .2 ? 1.35 : .75, b: .15, wirr: .3 };
    }
    if (teil === "schwanz") { const q = (u * 6.2 + (w - .5) * .12) % 1; const c = M(M("#b3a68f", "#94886f", d), "#1d1815", u > .9 ? 1 : weich(.5, .58, q) * weich(1, .94, q)); return { c, l: 1.05, b: .13, heb: .24, wirr: .35 }; }
    if (teil === "vorn" || teil === "hinten") { let c = M("#7d7468", "#5d554c", d); c = M(c, "#4b433c", weich(.35, .6, u) * .6); c = M(c, "#a79b89", weich(.72, .86, u) * .8); return { c, l: u > .5 ? .45 : .95, b: .15 }; }
    let c = M("#5c554d", "#8c8375", weich(.85, 0, v) + (d - .5) * .5); c = M(c, "#a0917c", weich(-.3, -.8, v) * .6); if (teil === "hals") c = M(c, "#93806a", .3); return { c, spitze: w > .62 ? "#d2c9b9" : w < .3 ? "#26211d" : null, l: 1, b: .095, heb: .18, wirr: .5 };
  };
  const zusatz = (t) => { const g = wuerfel(5); for (const s of [1, -1]) for (let i = 0; i < 9; i++) { const x = 33 - (i % 3) * .8, y = 21 - Math.floor(i / 3) * .4, l = 4 + g() * 2; t.rohr([[x, y, 1.5, .045], [x - l * .15, y - .2, 1.5 + l * .55, .035], [x - l * .55, y - 1.2, 1.5 + l * .9, .01]], [["kopf", 1]], () => "#f0ece2", 5, .2, s, 4); }
    for (const [b, P] of [["v", t.a.vorn.p], ["h", t.a.hinten.p]]) for (const s of [1, -1]) for (let i = 0; i < 5; i++) { const e = P[4], q = (i / 4 - .5) * 2, z = e[2] + q * 1.45; t.rohr([[e[0] - 1.8, .95, e[2] + q * .8, .5], [e[0] + .6 - q * q * .6, .75, z, .42], [e[0] + 2.4 - q * q, .28, z + q * .4, .12]], [[b + (s > 0 ? "l" : "r") + "3", 1]], u => M("#3b342e", "#171310", weich(.6, .8, u)), 5, .3, s, 6); } };
  tier("waschbaer", {
    name: "Waschbär", latein: "Procyon lotor", laenge: 56, hoehe: 32, weich: 3.4, kopfWeich: 1.4, kopfMass: 5.4,
    gelenke: { becken: [-18, 21.5], lende: [-8, 24.5], brust: [4, 22], hals: [[12, 21.4], [17, 22.8]], kopf: [22, 24.5], kiefer: [24.5, 22.5] },
    rumpf: [[-26, 19, 5, 1], [-19, 22, 9.4, .92], [-8, 24.4, 10.2, .9], [3, 22.4, 9.4, .88], [11, 21, 7.8, .86], [15.5, 21.6, 6.4, .88]], hals: [[11, 21, 7.2, .9], [16.5, 22.6, 6.3, .95], [21.5, 24.5, 5.7, 1.02]],
    kopf: [[21.5, 25, 5.6, 1.1], [26, 25, 5.2, 1.12], [30.2, 23, 3, .92], [33.8, 21.7, 1.9, .92]], kiefer: [[24.5, 21.6, 3.2, 1.05], [29, 20.4, 2, .9], [32.6, 20.2, 1.1, .9]],
    vorn: { p: [[10, 18, 3.8, 4.6, .7], [7.5, 12, 4.8, 2.8, .85], [10.2, 5.6, 4.6, 1.7], [11, 1.8, 4.6, 1.3], [14, 1, 4.6, .95, 1.5]], grenze: 80 }, hinten: { p: [[-18.5, 18.5, 4.2, 7.6, .68], [-12, 12, 5.8, 4.6, .75], [-21.5, 5.8, 5.4, 2.1], [-18.5, 1.8, 5.4, 1.5], [-13.5, 1, 5.4, 1, 1.5]], grenze: 80 },
    schwanz: { p: [[-26, 19.5, 2.8], [-32, 16.4, 3.4], [-39, 12.6, 3.6], [-46, 9.4, 3.3], [-52, 7.4, 1.4]] }, plus: [["kopf", 23.6, 22.6, 4, 3.4, 2.8, 2.6, 1.8]],
    haar: { laenge: 3, dichte: 1.6, teile: { kopf: .6, kiefer: .5, vorn: .55, hinten: .75, hals: 1, schwanz: 1 } }, strich: p => p.teil === "rumpf" ? [0, -.3, 0] : [0, 0, 0],
    ohr: { ort: [20.8, 28.8, 4], laenge: 5, breite: 4.8, winkel: 14, aus: 34, dreh: 45, bauch: .66, rund: .7, tief: .5, haar: .9, farbe: (t, x, inn, w) => (x > .78 || t > .84) ? M("#efe9dd", "#cfc6b5", w) : inn ? M("#6b5f53", "#8f8272", w) : M("#4a423b", "#302a25", w) },
    auge: { ort: [28.2, 25], r: .95, vorn: .5, farbe: "#120c09", ring: "#0c0908", pupille: .6, hoch: .86 }, nase: { ort: [35.4, 22], r: [1, 1, 1.15], winkel: -15, farbe: "#161210", glanz: .9 }, farbe, zusatz,
    haltungen: { ruhe: { vr: { x: -4 }, hr: { x: 5 }, hl: { x: -1 } }, gucken: { gier: -64, hals: [4, 4] }, tasten: { y: -2, nick: -9, brust: -8, hals: [-10, -4], kopf: 6, vl: { x: 4 }, vr: { x: 1 }, hr: { x: 3 }, hl: { x: -1 } },
      aufrecht: { y: 3, x: -6, nick: 58, lende: 4, brust: 2, hals: [-16, -16], kopf: -28, schwanz: [-46, -10, 2, 6], vl: { frei: [20, 60, 0, -30] }, vr: { frei: [12, 52, -8, -38] }, hl: { x: 2 }, hr: { x: 5 } } },
    wege: { gucken: ["ruhe", 6], tasten: ["ruhe", 6], aufrecht: ["ruhe", 8] }, gang: { schritt: { schritt: 21, hub: 4.5 }, galopp: { schritt: 34, hub: 7, biegen: 12 } }, portraet: { haltung: "gucken", gier: 20 },
  });
}
