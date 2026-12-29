/* braucht: rebhuhn */
/* Haselhuhn, Hahn. 36 cm, Spannweite 51 cm. Kleines Waldhuhn: Federschopf, schwarze Kehle mit weißem Rand, roter Überaugenring, weiße Linie vom Schnabel
   den Hals hinab, weiße Schulterstreifen, gefleckte Flanken mit Rostbraun, grauer Schwanz mit schwarzer Binde und heller Spitze */
{
  const kehle = [[.98, -.22], [.55, -.20], [.10, -.45], [-.15, -.95], [.10, -1.5], [.65, -1.2], [1.05, -.55]];
  art("haselhuhn", nach(ARTEN.rebhuhn, 1.14, {
    name: "Haselhuhn", latein: "Tetrastes bonasia", laenge: 36, groesse: 58,
    auge: { farbe: "#3d2414", ring: "#c8412c", pupille: .55, r: .16 },
    schnabel: { farbe: t => M("#3a3430", "#201c1b", t) },
    bein: { farbe: "#8a7d70", hoseFarbe: "#b9ab97" },
    farbe: zonen([
      [p => p.s > .76 && flaeche(kehle, p.kx, p.ky, .04) > .5, "#141213", "#221d1c"],
      [p => p.s > .70 && (linie(kehle.slice(0, 5), p.kx, p.ky, .17) > .5 || linie([[-.15, -.95], [-.55, -1.6], [-.8, -2.4]], p.kx, p.ky, .2) > .5), "#ece8de", "#f7f4ec"],
      [p => p.s > .80 && linie([[-.28, .20], [-.8, .0], [-1.15, -.3]], p.kx, p.ky, .09) > .5, "#e8e2d4", "#f1ecdf"],
      [p => p.s > .80 && p.kz > .25 && linie([[.66, .42], [.40, .50], [.16, .40]], p.kx, p.ky, .085) > .5, "#c8412c", "#d85a38", { l: .5 }],
      [p => p.s > .80 && p.ky > .25, "#4e382a", "#735640", { muster: ["#2c1f18", 2, 2] }],
      [p => p.s > .74, "#776b60", "#8d8073", { muster: ["#3c322c", 2, 2] }],
      [p => p.v > .34, "#77716b", "#8b847c", { muster: ["#3f3833", 2, 3] }],
      [p => p.x < -3 + 1.6 * p.r && p.v > -.35 + .3 * p.r, "#8d8983", "#9d9992", { muster: ["#76716b", 2, 2] }],
      [p => p.y > 9 && p.y < 13.5 && p.x < 5 && p.v > -.45 && p.w > .35, "#a45a2c", "#b96e3a", { saum: ["#efe8d8", .2] }],
      [p => p.y < 8.6 + 1.2 * p.r && p.x < 3, "#e9e4d8", "#f3efe4", { muster: ["#8a7562", 4, .2] }],
      [immer, "#e2dbcc", "#eee8da", p => ({ muster: [p.w > .5 ? "#2a2421" : "#5d4434", 4, .34], saum: ["#f2eee3", .08] })]], .58),
    schwinge: schwingen({
      HS: { c: "#6d5f52", muster: ["#b9a890", 2, 6] }, AS: { c: "#6d5f52", muster: ["#b9a890", 2, 5] }, HD: "#6b5a4a",
      TF: { c: "#7a6450", muster: ["#3c2e23", 2, 4], saum: ["#e6ddc9", .08] },
      SF: (i, n) => ({ c: M("#57402e", "#7b5a3d", i % 4 / 4), muster: ["#2b1f17", 2, 2], saum: ["#f0ead9", i % 6 < 2 ? .3 : .07] }),
      GD: { c: (t, q) => t > .8 ? "#efe9da" : "#7a5c42", muster: ["#3a2a1e", 2, 2] }, MD: { c: (t, q) => t > .76 ? "#e9e2d0" : "#80634a" },
      ST: (i) => i < 1 ? { c: "#8b857e", muster: ["#4c443d", 2, 7] } : { c: t => t > .90 ? "#d9d6cf" : t > .66 ? "#1b191a" : "#8f908f" },
      x: { c: "#7c6651", muster: ["#392b20", 2, 2.5], saum: ["#bda98c", .08] },
    }, { x: "#c9c0b0", ST: "#8a8783" }),
    schwanz: { ort: [-7.1, 8.6], n: 16, laengen: [10.4, 10.4, 10.3, 10.2, 10, 9.6, 9], breite: 1.9, winkel: 18, ruhe: 5 },
    zusatz(v, h) {
      const k = v.kopf, r = k.r, g = wuerfel(21);   // Schopf: ein paar aufgestellte Federn am Scheitel
      for (let j = 0; j < 70; j++) { const u = g(), z = (g() - .5) * r * .7, x = k.x + r * (.55 - u * .9), y = k.y + r * (.80 - .1 * u * u), L = r * (.45 + .45 * u), b = r * .28, d = V.norm([-.95, .62 - .2 * g(), z * .15 / r]); v.feder(L, b, 4, 2, (t, q) => ({ p: [x + d[0] * L * t, y + d[1] * L * t, z + d[2] * L * t + q * b * .5], n: V.norm([.1, .9, z >= 0 ? .5 : -.5]) }), M("#4a3425", "#80603f", g()), {}, KN - .001, 2); }
    },
    haltungen: { picken: { kette: [[-8.2, 11.4], [-5.9, 11.4], [-1.8, 10.9], [2.3, 10.3, 5.1], [5.7, 8.9, 3.5], [8.2, 6.8, 2.4], [9.6, 5, 1.8], [10.7, 3.6]], kopf: -70, schwanz: 4 } },
    bilder(l) { const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe; return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 1.9 }, { x: -2 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -.8 }, { x: 1.4, y: 1.6 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }]; },
  }));
}
