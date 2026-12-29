/* Wintergoldhähnchen. 9 cm, Spannweite 14,5 cm. Kleinster Vogel Europas: runde Kugel, großes dunkles Auge im hellen Feld, gelber Scheitel zwischen schwarzen Streifen. Weibchen ohne Orange im Scheitel */
{
  const kleid = (mitte, rand) => zonen([
    [p => p.ky > .62 && p.kx > -1.05 && p.kz < .30, mitte, rand],
    [p => p.ky > .50 && p.kx > -1.05 && p.kx < .8 && p.kz < .60, "#191a1a", "#28292a"],
    [strich([[.95, -.42], [.45, -.52], [.1, -.62]], .07), "#4a4b3f", "#57584a"],
    [fleck(.40, .10, .62, .48), "#a9ae97", "#b5b9a3", { l: .8 }],
    [p => p.kx > -1.3 && p.ky > -.45, "#8a9075", "#989e83"],
    [p => p.v > .18 + .15 * p.r, "#6c7845", "#7d8954"],
    [immer, "#c3c1a8", "#d1cfb8", { l: 1.5, b: .27 }],
  ]);
  art("wintergoldhaehnchen", singvogel(vergroessert(KLEINVOGEL, .77), {
    name: "Wintergoldhähnchen", latein: "Regulus regulus", laenge: 9, groesse: 34, nah: 4.6, singt: true,
    schnabel: { laenge: .72, form: [[0, .11, -.10, .11, -.02], [.4, .08, -.07, .07, -.02], [.8, .04, -.04, .03, -.02], [1, -.01, -.02, .01, -.02]], farbe: () => "#1d1c1a" }, auge: { r: .19, ort: [.44, .10] },
    farbe: kleid("#d9862a", "#e2a336"),
    schwinge: schwingen({ HS: saum("#383a30", "#8f9a58", .2), AS: { c: (t, q) => t < .34 ? "#2a2b25" : q > .35 ? "#a0a85e" : "#3d4033" }, TF: spitze("#3b3d33", "#dddbc6", .86), GD: spitze("#3f4236", "#e6e4d2", .74), MD: spitze("#5c6640", "#e2e0cd", .74), ST: saum("#43473a", "#87925a", .16), x: ["#6c7845", "#7d8954"] }, { x: "#d0cfbd" }),
    bein: { farbe: "#6b5442", hoseFarbe: "#c3c1a8" }, schwanz: { laengen: [3.1, 3.2, 3.3, 3.35, 3.35, 3.2] },
  }));
  art("wintergoldhaehnchen-w", { ...ARTEN.wintergoldhaehnchen, name: "Wintergoldhähnchen, Weibchen", farbe: kleid("#dcc53c", "#e6d458") });
}
