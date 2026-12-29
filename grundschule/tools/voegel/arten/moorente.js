/* braucht: reiherente tafelente */
/* Moorente. 40 cm, Spannweite 65 cm. Seltene Tauchente, dunkel kastanienbraun; Männchen mit weißem Auge, Weibchen matter mit braunem Auge */
{
  const Z = (a, b, r, r2) => zonen([[p => p.s > .70, a, b, { glanz: .3 }], [p => p.x < -11 && p.y < 5 && p.v < .5, "#e3e1dc", "#ebe9e5"], [p => p.x > 6, a, b], [p => p.v > .45, r, r2, { saum: ["#4f3a2e", .08] }], [p => p.y < -1.8, "#d8d4cc", "#e2dfd8"], [immer, a, b, { saum: ["#7a4c36", .1] }]], .6);
  const S = (r, r2) => schwingen({ HS: { c: t => t > .2 && t < .8 ? "#dcd9d2" : "#3a2c25" }, AS: { c: t => t > .8 ? "#231b17" : "#e8e6e1" }, x: [r, r2, { saum: ["#553d30", .08] }] }, { HS: "#dcd9d3", x: "#e6e4df" });
  art("moorente", nach(ARTEN.reiherente, .93, { name: "Moorente", latein: "Aythya nyroca", laenge: 40, strich: undefined, plus: skaliert(ARTEN.tafelente, .87).plus.map(p => [p[0] - .5, p[1] + .1, ...p.slice(2)]), auge: { farbe: "#e4e1d8", pupille: .32 }, schnabel: { farbe: (t, h, z, ob) => t > .92 && Math.abs(z) < .4 ? "#15171a" : M("#59656e", "#8394a0", t) }, farbe: Z("#5b2c1c", "#6a3725", "#2f211b", "#3b2b23"), schwinge: S("#33241d", "#402e26") }));
  art("moorente-w", { ...ARTEN.moorente, name: "Moorente, Weibchen", auge: { ...ARTEN.moorente.auge, farbe: "#5a3522" }, farbe: Z("#573627", "#664332", "#35281f", "#413228"), schwinge: S("#38291f", "#453428") });
}
