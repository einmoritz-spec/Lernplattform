/* braucht: turmfalke */
/* Baumfalke. 33 cm, Spannweite 78 cm. Schlank wie ein großer Mauersegler, dunkle Haube mit Bartstreif, rostrote Hosen; fängt Libellen über dem See */
art("baumfalke", nach(ARTEN.turmfalke, .97, {
  name: "Baumfalke", latein: "Falco subbuteo", laenge: 33, kreist: true, bein: { hoseFarbe: "#8c4227" },
  farbe: zonen([[feld([[1.6, 1.4], [1.6, -.1], [.92, -.16], [.72, -.5], [.60, -.95], [.34, -1.0], [.24, -.5], [.02, -.12], [-.5, -.06], [-.75, -.62], [-1.05, -.60], [-1.05, .02], [-2.6, -.2], [-2.6, 1.4]]), "#343639", "#404246"], [p => p.s > .74, "#ddd7cb", "#e8e3d8"], [p => p.v > (p.s > .6 ? 0 : .28), "#454a50", "#52575d", { saum: ["#666b70", .08] }], [p => p.s < .30, "#8c4227", "#9a4e30"], [immer, "#d9d1c0", "#e3dccd", { muster: ["#38332f", 1, .24] }]], .56),
  schwinge: schwingen({ HS: "#2a2b2e", HD: "#303236", AS: "#3f4348", ST: "#4d5359", x: ["#454a50", "#52575d", { saum: ["#666b70", .08] }] }, { HS: { c: "#b9aea0", muster: ["#6d655e", 2, 8] }, AS: { c: "#b9aea0", muster: ["#6d655e", 2, 5] }, ST: { c: "#bdb4a8", muster: ["#7d756d", 2, 8] }, x: { c: "#cfc4b2", muster: ["#574e47", 2, 2.6] } }),
  schwanz: { laengen: [14.2, 14.2, 14, 13.8, 13.4, 13] }, offen: { hs: [20.6, 21.2, 20.6, 19.4, 18, 16.6, 15.2, 14, 12.9, 12, 11.3, 10.7, 10.2, 9.8, 9.5, 9.3], tiefe: 9.2 }, gleiten: { arm: 5, hand: -5, pfeil: -4, pfeilHand: 22, biegung: .05 },
}));
