/* braucht: waldkauz */
/* Sumpfohreule. 38 cm, Spannweite 100 cm. Hell sandfarben, gelbe Augen in dunklen Ringen, kaum sichtbare Ohren; jagt am Tag niedrig über Dünen und Wiesen */
{
  const m = .95, W = skaliert(ARTEN.waldkauz, m);
  art("sumpfohreule", eule(m, { schleier: ["#c3ae8a", "#d4c3a3"], rand: "#a98f69", braue: "#e2dac8", augenring: "#2b1f17", augenweit: .37, saumhell: "#dccba8", ober: ["#8a6b49", "#a18058"], strich: "#3b2c1f", saum: "#cbb084", unter: ["#d9c7a4", "#e2d3b5"], brust: ["#4b3727", 1, .30], bauch: ["#5b4530", 1, .08], schwinge: "#c6a673", band: "#5e472f", unten: "#e6decd", tupfen: "#e0d0ae", ruecken: ["#3b2c1f", 1, .2] }, {
    name: "Sumpfohreule", latein: "Asio flammeus", laenge: 38, auge: { lid: { farbe: "#2b1f17", oben: .46, neig: .18 }, farbe: "#e0c234", ring: "#17110e", pupille: .36, r: .22 }, schnabel: { farbe: () => "#2c2b2b" }, bein: { hoseFarbe: "#dfcda9" },
    kette: W.kette.map((k, i) => [k[0], k[1], k[2] * [.9, .86, .84, .84, .86, .88, .92][i], k[3]]), offen: { hs: W.offen.hs.map((v, i) => v * (i < 5 ? 1.18 : .98)), tiefe: W.offen.tiefe * .84 }, gleiten: { arm: 14, hand: 6, pfeil: -4, pfeilHand: 8, biegung: .06 },
  }));
}
