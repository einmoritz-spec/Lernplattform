/* braucht: feldlerche wiesenpieper */
/* Bergpieper. 16 bis 17 cm, Spannweite 25 cm. Prachtkleid: Kopf grau mit hellem Überaugenstreif, Brust zart rosa und fast ungestreift, dunkle Beine; Winterkleid in bergpieper_winter.js */
{ /* schlanker und aufrechter als der Wiesenpieper, Flügel kürzer als dort */
const m = 1.09, P = nach(ARTEN.wiesenpieper, m, {}), schmal = K => K.map((q, i) => i > 0 && i < 4 && q.length > 2 ? [q[0], q[1], q[2] * .91, ...q.slice(3)] : q);
art("bergpieper", gestellt(nach(ARTEN.wiesenpieper, m, { kette: schmal(P.kette), haltungen: { ...P.haltungen, flug: { ...P.haltungen.flug, kette: schmal(P.haltungen.flug.kette) } }, offen: { arm: P.offen.arm * .82, hand: P.offen.hand * .82, hs: P.offen.hs.map(v => v * .85) }, name: "Bergpieper", latein: "Anthus spinoletta", laenge: 16.5, bein: { farbe: "#45362f" }, schnabel: { farbe: () => "#2f2926" }, bilder: wippend(8, 18),
  farbe: zonen([
    [strich([[.72, .36], [.25, .42], [-.7, .34]], .065), "#c3bdb0", "#d2ccc0"],
    [p => p.s > .74 && p.ky < -.40 - .25 * p.r + .22 * p.kx, "#dcc9b8", "#e8d8c9"],
    [p => p.s > .78 && p.ky > -.8, "#77736f", "#87837e"],
    [p => p.v > .26, "#6d6152", "#7d7060", { muster: ["#483c31", 1, .18] }],
    [p => p.x > .2 && p.y > 4.1 + .9 * p.r, "#d9b49b", "#e6c5ae", { l: 1.4 }],
    [immer, "#ddd6ca", "#eae5da", p => p.z > 1.2 && p.w > .6 ? { muster: ["#7d6d5e", 1, .24], l: 1.4 } : { l: 1.4 }]], .56),
  schwinge: schwingen({ HS: saum("#4a4038", "#8c7f6e", .1), AS: saum("#4c4239", "#a29480", .14), TF: saum("#473d34", "#ab9c87", .18), ST: i => ({ c: i > 4 ? "#e4e1d9" : "#3d352e" }), GD: { c: t => t > .86 ? "#cbbfac" : "#4c4239" }, MD: { c: t => t > .8 ? "#cbbfac" : "#4c4239" }, x: ["#6d6152", "#7b6e5e", { saum: ["#958874", .1] }] }, { HS: "#918a80", x: "#c4bbae" }) }), 5));
}
