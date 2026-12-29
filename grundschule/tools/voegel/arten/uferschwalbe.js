/* braucht: mehlschwalbe */
/* Uferschwalbe. 12 cm, Spannweite 27 cm. Kleinste Schwalbe, oben erdbraun, unten weiß mit braunem Brustband, Schwanz kaum gegabelt */
art("uferschwalbe", nach(ARTEN.mehlschwalbe, .92, {
  name: "Uferschwalbe", latein: "Riparia riparia", laenge: 12, groesse: 38, bein: { farbe: "#3b302a", hoseFarbe: "#d6d2ca" },
  farbe: zonen([[p => p.ky > -.30 - Math.max(0, -p.kx) * .3 && p.kx > -1.6 || p.v > .20, "#64503f", "#745f4d"], [p => p.x > .4 && p.y > 3.55 && p.y < 4.35, "#6b5745", "#7b6653"], [immer, "#d8d5ce", "#e5e2dc"]]),
  schwinge: schwingen({ HS: "#3a3029", AS: "#40352d", ST: "#443830", x: ["#5e4b3b", "#6d5947"] }, { HS: "#7b7068", AS: "#7b7068", ST: "#8a7f76", x: "#5f5147" }),
  schwanz: { laengen: [4.2, 4.25, 4.3, 4.4, 4.55, 4.7] },
}));
