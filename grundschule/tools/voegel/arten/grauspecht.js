/* braucht: buntspecht */
/* Grauspecht. 28 cm, Spannweite 39 cm. Kleiner als der Grünspecht: grauer Kopf mit schmalem schwarzem Zügel und Bartstreif, moosgrüner Rücken, gelbgrüner Bürzel, graue Unterseite ohne Zeichnung.
   Nur das Männchen hat eine rote Stirn */
{
  const m = 1.22, B = ARTEN.buntspecht;
  const kleid = rot => zonen([
    [p => rot && p.s > .72 && p.kx > .08 && p.kx < .92 && p.ky > .36 + Math.max(0, p.kx - .5) * .2 && p.kz < .7, "#b72f26", "#c73b2e", p => ({ heb: .14 })],
    [strich([[1.1, -.04], [.75, .05], [.50, .13]], .11), "#1d1d1f", "#2b2b2d"],
    [strich([[.90, -.38], [.35, -.52], [-.25, -.66], [-.60, -.62]], .10), "#1d1d1f", "#2b2b2d"],
    [p => p.s > .72 && p.ky > .55 && p.kx < .1 && p.kx > -1.0 && p.kz < .5, "#8b8f8c", "#969a97", p => p.w > .55 ? { muster: ["#35383a", 1, .14] } : {}],
    [p => p.s > .70 && p.kx > .2 && p.ky < -.62, "#c9cbc2", "#d2d3ca"],
    [p => p.s > .66 && p.kx > -1.7 && p.ky > -1.7, "#868e8b", "#939a96"],
    [p => p.x < -4.3 && p.v > .2, "#979738", "#a6a443"],
    [p => p.v > .50, "#62702c", "#717d36"],
    [p => p.v > .20, "#737a3c", "#838848"],
    [p => p.x > -1, "#959c90", "#a1a79b"],
    [immer, "#939880", "#9fa48b"]], .55);
  art("grauspecht", nach(B, m, { name: "Grauspecht", latein: "Picus canus", laenge: 28, groesse: 54,
    schnabel: { laenge: 3.0, farbe: (t, h) => h < .4 && t < .55 ? M("#9a9468", "#4a4c4a", t * 1.6) : M("#565b5e", "#2c2f31", t) }, auge: { farbe: "#8a3224", ring: "#1b1b1d", pupille: .44, r: .165 }, bein: { hoseFarbe: "#a6a993", farbe: "#6f756a" }, farbe: kleid(true),
    schwinge: schwingen({ HS: { c: "#37362b", muster: ["#c3c1a8", 2, 7] }, HD: "#454333", AS: { c: (t, q) => q > .1 ? "#66722f" : "#48472f" }, TF: ["#5f6b2b", "#6a7532"], GD: ["#5f6c2c", "#6c7735"], ST: (i) => i < 2 ? { c: "#4e5034", muster: ["#6e714a", 2, 6] } : { c: "#46442f" }, x: ["#5f6c2c", "#6c7735"] },
      { HS: { c: "#76746a", muster: ["#c6c5b2", 2, 7] }, AS: { c: "#76746a", muster: ["#c6c5b2", 2, 5] }, x: { c: "#bfc09f", muster: ["#8b8d66", 2, 2] } }),
    bilder(l) { return B.bilder.call(this, l).map(b => b.id === "x1" ? { ...b, haltung: { ...b.haltung, kette: b.haltung.kette.map(p => p && [p[0] * m, p[1] * m]) } } : b); },
  }));
  art("grauspecht-w", { ...ARTEN.grauspecht, name: "Grauspecht, Weibchen", farbe: kleid(false) });
}
