/* Bartmeise. 13,5 cm, Spannweite 17 cm. Zimtbraun mit langem Stufenschwanz; Männchen mit blaugrauem Kopf und schwarzem Bart, Weibchen ohne beides */
{
  const zimt = ["#a8703f", "#b98050"], schwinge = schwingen({ HS: saum("#4a3f36", "#d8cfbd", .2), AS: { c: (t, q) => q > .1 ? "#b87f4d" : "#3a2f28" }, TF: { c: (t, q) => q > .15 ? "#e0d3b8" : q > -.2 ? "#231d1a" : "#b87f4d" }, ST: (i) => i > 3 ? spitze("#a8764a", "#d9ccb5", .7) : ["#a86f40", "#b47c4c"], GD: { c: (t, q) => Math.abs(q) > .55 ? "#c08a58" : "#4a3627" }, x: ["#b07a4a", "#bd8856"] }, { x: "#ddd2c0" });
  art("bartmeise", singvogel(vergroessert(KLEINVOGEL, 1.02), {
    name: "Bartmeise", latein: "Panurus biarmicus", laenge: 14.5, groesse: 46, nah: 5, singt: true,
    schnabel: { farbe: (t, h) => M("#d08b2c", "#e0a646", h) }, auge: { farbe: "#d8a83a", ring: "#1a1614", pupille: .45, r: .15 },
    farbe: zonen([
      [feld([[.86, .20], [.34, -.02], [.18, -.55], [.14, -1.25], [.16, -2.05], [.42, -1.75], [.62, -1.0], [.95, -.3]]), "#141416", "#232325", { l: 1.4 }],
      [p => p.kx > -1.2 && p.ky > -.85 + Math.max(0, -p.kx) * .5, "#7f8d9c", "#8f9cab"],
      [p => p.v > .2 + .15 * p.r && p.x > -2.2, ...zimt],
      [p => p.x < -1.9 && p.v < .2, "#1b1a1b", "#29272a"],
      [p => p.kx > -.9 && p.ky > -2.4 && p.kz < .9, "#ddd8d0", "#e9e5de"],
      [p => p.z > .8, "#c7976b", "#d3a87e", { l: 1.4, b: .27 }], [immer, "#d8cabd", "#e3d8cc", { l: 1.4 }],
    ]), schwinge, bein: { farbe: "#1f1d1e", hoseFarbe: "#c7976b" },
    schwanz: { laengen: [8.6, 8.2, 7.2, 6.0, 4.8, 3.8], breite: .85, dach: .4 }, bilder: nachHinten(2),
  }));
  art("bartmeise-w", { ...ARTEN.bartmeise, name: "Bartmeise, Weibchen", farbe: zonen([
    [p => p.kx > -1.2 && p.ky > .30, "#a27d57", "#b08a63"], [p => p.kx > -1.2 && p.ky > -.8, "#b79a7a", "#c4a888"], [p => p.v > .2 + .15 * p.r && p.x > -2.4, "#a87a4d", "#b7895b"],
    [p => p.kx > -.9 && p.ky > -2.4 && p.kz < .9, "#d6cdbf", "#e2dacd"], [p => p.z > .8 || p.x < -1.9, "#c6a078", "#d1ae88", { l: 1.4, b: .27 }], [immer, "#d5c7b4", "#e0d4c3", { l: 1.4 }]]) });
}
