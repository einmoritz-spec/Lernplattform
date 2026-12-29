/* Igel. Etwa 25 cm. Stacheln hell mit dunkler Binde, Gesicht und Bauch behaart */
{
  const stachel = p => (p.teil === "rumpf" || p.teil === "hals" || (p.u < .3 && /vorn|hinten/.test(p.teil))) && p.y > 5 + Math.max(0, p.x - 2) * .22 && p.x < 10.8;
  const farbe = (p) => {
    const { teil, u, kx, ky, w, r } = p, d = r * .4 + w * .6;
    if (stachel(p)) return w > .45 ? { c: M("#5a4736", "#2f251d", d), spitze: M("#efe3c9", "#cdb78f", w), l: 1 + w * .25, b: .1, heb: .42, wirr: .95, glanz: .35 } : { c: M("#d9c7a2", "#b89f76", w * 2), spitze: "#3b2e24", l: .95 + w * .4, b: .1, heb: .5, wirr: 1, glanz: .35 };
    if (teil === "kopf" || teil === "kiefer") { let c = M("#8d7355", "#6e573f", d); c = M(c, "#4a392c", oval(1.0, .1, .9, .42, kx, ky, .5) * .7); c = M(c, "#b89c78", weich(-.1, -.6, ky) * .6); c = M(c, "#3c2f27", weich(1.5, 2.1, kx) * .6); return { c, l: .42, b: .2, wirr: .4 }; }
    if (teil === "vorn" || teil === "hinten") return { c: M("#5c4a3b", "#43352a", d), l: .3, b: .2 }; return { c: M("#9c8365", "#7a6249", d), l: .8, b: .13, wirr: .7 };
  };
  tier("igel", {
    name: "Igel", latein: "Erinaceus europaeus", laenge: 25, hoehe: 14, weich: 2, kopfWeich: .8, kopfMass: 2.9, fein: 150,
    gelenke: { becken: [-7, 6.2], lende: [-2, 7], brust: [4, 6.6], hals: [[7, 6.2], [9, 5.8]], kopf: [10.6, 5.4], kiefer: [12, 4.4] },
    rumpf: [[-11, 5.8, 3.4, 1.05], [-7.4, 6.8, 5.5, 1.05], [-1, 7.6, 6.3, 1.04], [4.4, 6.9, 5.4, 1.04], [8, 6.2, 4.2, 1.02]], hals: [[6, 6.4, 4.5, 1.02], [9, 5.8, 3.6], [11, 5.4, 3]],
    kopf: [[10.6, 5.4, 2.9], [13, 4.9, 2.15], [15, 4.4, 1.2], [16.6, 4.3, .75]], kiefer: [[11.8, 3.9, 1.6], [13.8, 3.6, 1], [15.3, 3.6, .6]],
    vorn: { p: [[6, 5, 2, 2, .8], [5, 3.4, 2.8, 1.2], [6.4, 1.6, 2.8, .8], [6.6, .7, 2.8, .65], [8.2, .45, 2.8, .42, 1.5]] }, hinten: { p: [[-6, 5, 2.2, 2.6, .8], [-3.6, 3.4, 3, 1.6], [-6.8, 1.8, 3, .85], [-5.4, .7, 3, .65], [-3, .45, 3.1, .42, 1.5]] },
    schwanz: { p: [[-13, 4.4, .6], [-14, 4, .4], [-14.8, 3.8, .2]] }, haar: { laenge: 2.1, dichte: 2.6, teile: { schwanz: .3 } }, strich: p => stachel(p) ? [-.2, .1, 0] : [0, 0, 0],
    ohr: { ort: [10.4, 7.3, 2.1], laenge: 1.9, breite: 2, winkel: 18, aus: 48, dreh: 45, bauch: .7, rund: .5, haar: .35, farbe: (t, x, inn, w) => M("#6d5645", "#4d3c30", inn ? 1 : w) }, auge: { ort: [13.4, 5.7], r: .46, farbe: "#120c09", ring: "#1a1310", pupille: .6 }, nase: { ort: [17.3, 4.5], r: [.62, .55, .6], farbe: "#171213", glanz: 1 }, farbe,
    zusatz: t => { for (const [b, P] of [["v", t.a.vorn.p], ["h", t.a.hinten.p]]) for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const e = P[4], q = i / 1.5 - 1; t.rohr([[e[0] - 1, .5, e[2] + q * .4, .26], [e[0] + .3, .4, e[2] + q * .62, .22], [e[0] + 1.1, .12, e[2] + q * .7, .06]], [[b + (s > 0 ? "l" : "r") + "3", 1]], u => M("#574538", "#cbb894", weich(.55, .7, u)), 5, .3, s, 6); } },
    haltungen: { ruhe: { vr: { x: -1.6 }, hr: { x: 2 } }, gucken: { gier: -60, hals: [6, 6] }, schnueffeln: { brust: -4, hals: [-16, -10], kopf: 4 }, wittern: { hals: [14, 12], kopf: 8 } }, wege: { gucken: ["ruhe", 4], schnueffeln: ["ruhe", 4], wittern: ["ruhe", 3] }, gang: { schritt: { schritt: 7, hub: 1.6 } },
  });
}
