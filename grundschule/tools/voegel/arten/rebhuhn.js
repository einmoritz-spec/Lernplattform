/* braucht: fasan */
/* Rebhuhn. 30 cm, Spannweite 46 cm. Rundes Feldhuhn mit orangebraunem Gesicht, grauer fein gewellter Brust und braunem Hufeisen auf dem Bauch; als Familie (Kette) unterwegs */
{
  const f = skaliert(ARTEN.fasan, .5);
  art("rebhuhn", abart(f, {
    name: "Rebhuhn", latein: "Perdix perdix", laenge: 30, groesse: 56,
    kette: [[-7.2, 7.4, 1.2, 1.1], [-5.2, 8.0, 3.2, 1.1], [-1.6, 8.8, 4.6, 1.08], [2.0, 9.8, 4.7, 1.05], [4.6, 12.2, 3.3, 1.02], [5.8, 14.4, 2.2, .98], [6.2, 16.0, 1.65, .96], [7.0, 17.1, 1.6, .92]], plus: [[7.9, 16.9, 0, 1.0, .95, .85, .7]],
    schnabel: { laenge: 1.35 }, auge: { farbe: "#5b3a22", ring: "#a5402f", pupille: .5, r: .15 }, bein: { ort: [-.4, 6.4, 1.5], lauf: 3.4, dicke: .26, zehe: 2.4, farbe: "#8d867c" }, feder: { kopf: .34, rumpf: 1.05 },
    farbe: zonen([[p => p.s > .80 && p.kx > -.35 && p.ky < .42 && !(p.kx < .1 && p.ky < -1.4), "#a5653a", "#b27548"], [p => p.s > .80 && p.ky > .2, "#6f5a46", "#7f6a55", { muster: ["#c2ac8b", 1, .2] }], [p => p.v > .34, "#7b6852", "#8b7760", { muster: ["#4b382a", 2, 3] }], [p => p.x > -1.6 && p.x < 3.2 && p.y < 7.4 && p.y > 4.8 && p.z < 3.4, "#5d2f1f", "#6d3b29"], [p => p.x < -1.2 && p.v > -.5, "#a2937e", "#afa08b", { muster: ["#8a4a2c", 2, 1.2] }], [p => p.x > -2, "#8b8f90", "#999d9d", { muster: ["#6d7173", 7, 8] }], [immer, "#cbc2b1", "#d6cebe"]]),
    schwinge: schwingen({ HS: { c: "#6b5c4c", muster: ["#c4b294", 2, 6] }, AS: { c: "#6b5c4c", muster: ["#c4b294", 2, 5] }, HD: "#6b5c4c", TF: { c: "#7d6750", muster: ["#d3c09c", 1, .1], saum: ["#5a4636", .1] }, ST: ["#93502f", "#a35d3a"], SF: { c: "#7a664f", muster: ["#d8c6a3", 1, .1], saum: ["#54402f", .12] }, x: { c: "#7d6b55", muster: ["#d3c09c", 1, .1], saum: ["#8d4f31", .14] } }, { x: "#cfc6b6", ST: "#9d5a38" }),
    fluegel: { schulter: [4.6, 11.4], spitze: [-6.6, 7.6], hoehe: 5.6 }, offen: { ort: [3.2, 12.6, 2.6], arm: 8, hand: 4.2, hs: [6.6, 8.2, 8.8, 8.9, 8.7, 8.3, 7.9, 7.6, 7.4, 7.2], tiefe: 7.2, breite: 1.0 },
    schwanz: { ort: [-6.4, 7.6], n: 16, laengen: [6.6, 6.6, 6.5, 6.3, 6.0, 5.6, 5.2], breite: 1.5, spitz: false, bogen: 0, winkel: 26, ruhe: 5 },
    haltungen: { picken: { kette: [[-7.2, 10], [-5.2, 10], [-1.6, 9.6], [2, 9, 4.5], [5, 7.8, 3.1], [7.2, 6, 2.1], [8.4, 4.4, 1.6], [9.4, 3.2]], kopf: -70, schwanz: 4 }, flug: { kette: [[-7.4, 12.2], [-5.4, 12.2, 2.5], [-1.8, 12.4, 3.6], [2, 12.7, 3.7], [5.2, 13.1, 2.9], [7.6, 13.8, 2.1], [9, 14.4, 1.65], [10.4, 15]], kopf: -8, beine: false, faecher: 26, schwanz: -20 } },
    bilder(l) { const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe; return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 1.7 }, { x: -1.8 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -.7 }, { x: 1.2, y: 1.4 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }]; },
  }));
}
