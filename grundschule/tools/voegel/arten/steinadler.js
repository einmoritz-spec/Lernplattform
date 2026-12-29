/* braucht: seeadler */
/* Steinadler. 85 cm, Spannweite 210 cm. Dunkelbraun mit goldenem Nacken, befiederte Läufe; bei uns nur in den Alpen */
art("steinadler", nach(ARTEN.seeadler, .97, {
  name: "Steinadler", latein: "Aquila chrysaetos", laenge: 84, schnabel: { laenge: 4.3, form: [[0, 1.65, -1.15, 1.25, -.5], [.3, 1.65, -1.15, 1.1, -.58], [.58, 1.2, -1.1, .8, -.72], [.8, .3, -1.05, .5, -1.05], [.93, -.8, -1.8, .25, -1.8], [1, -1.9, -2.2, .08, -2.2]], farbe: t => t < .34 ? "#d9b43c" : M("#76808a", "#222529", weich(.34, .7, t)) }, auge: { farbe: "#a8702c", pupille: .4 }, bein: { hoseFarbe: "#5b4330", dicke: 1.5, lauf: 3.4 },
  farbe: zonen([[p => p.s > .64 + .05 * p.w && p.v > -.25 && p.kx < .15 && p.ky > -2.4, "#80613a", "#9a784a", { l: 1.3, b: .28 }], [p => p.s > .7, "#4f3a2a", "#5e4734"], [p => p.v > .3, "#4a3526", "#5b4433", { saum: ["#80654a", .12] }], [immer, "#452f22", "#553d2d", { saum: ["#6d5340", .1] }]], .56),
  schwinge: schwingen({ HS: "#231d1a", HD: "#30261f", AS: "#3b2d24", ST: { c: t => t > .72 ? "#2b211b" : "#7a6b5d", muster: ["#54463a", 2, 6] }, GD: ["#6b5038", "#7d6148", { saum: ["#a38765", .12] }], x: ["#4a3526", "#5f4836", { saum: ["#86694d", .13] }] }, { HS: { c: t => t > .55 ? "#26201d" : "#8d8074" }, AS: { c: t => t > .8 ? "#2f2621" : "#6d5f53", muster: ["#453930", 2, 4] }, ST: { c: t => t > .72 ? "#2e2520" : "#8f8172" }, x: ["#4a3526", "#5a4231"] }),
  schwanz: { laengen: [31, 31, 30.8, 30, 28.6, 27], winkel: 54 }, gleiten: { arm: 13, hand: 7, pfeil: -4, pfeilHand: 5, biegung: .10 },
}));
