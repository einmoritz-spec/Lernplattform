/* braucht: rabenkraehe */
/* Tannenhäher. 33 cm, Spannweite 53 cm. Schokoladenbraun mit weißen Tropfen; versteckt Zirbelnüsse im Bergwald und findet die meisten wieder */
art("tannenhaeher", nach(ARTEN.rabenkraehe, .70, {
  name: "Tannenhäher", latein: "Nucifraga caryocatactes", laenge: 33, groesse: 60, singt: false, schnabel: { laenge: 4.0, form: [[0, .72, -.62, .55, -.08], [.4, .52, -.44, .38, -.08], [.8, .22, -.20, .17, -.06], [1, 0, -.05, .03, -.03]] },
  farbe: zonen([[p => p.ky > .30 && p.kx > -1.5, "#2c2019", "#382921"], [p => p.kx > .74 && Math.abs(p.ky) < .2, "#c9c0b1", "#d8d0c2"], [p => p.x < -5.8, "#dcd9d1", "#e8e5de"], [immer, "#433226", "#523e2c", p => p.w < .62 ? { muster: ["#e4ddd0", 3, .72], l: 1.15, b: .36 } : {}]]),
  schwinge: schwingen({ HS: { c: "#1c1c20", glanz: .5 }, AS: { c: "#1c1c20", glanz: .5 }, TF: { c: "#1c1c20", glanz: .5 }, HD: "#1c1c20", GD: { c: "#221f20", muster: ["#d8d1c3", 3, .92] }, MD: { c: "#2b2523", muster: ["#d8d1c3", 3, .86] }, SF: { c: "#4a382a", muster: ["#dcd5c7", 3, .90] }, ST: (i) => ({ c: t => t > (i > 3 ? .72 : .92) ? "#e6e3db" : "#1a1a1e" }), x: { c: "#3a2e27", muster: ["#d8d1c3", 3, .85] } }, { HS: "#55524f", AS: "#55524f", ST: { c: t => t > .8 ? "#e6e3db" : "#2a292b" }, x: "#4a3b30" }),
  offen: { arm: 9.4, hand: 5.6, hs: [6, 8.6, 10, 10.8, 10.9, 10.4, 9.8, 9.3, 9, 8.8], tiefe: 9, finger: 0 }, schwanz: { laengen: [11.4, 11.5, 11.4, 11.2, 10.8, 10.2] },
}));
