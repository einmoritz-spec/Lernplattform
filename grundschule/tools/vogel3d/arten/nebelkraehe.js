/* Nebelkrähe: Gestalt der Rabenkrähe, rosagrauer Körper, schwarz sind Kopf, unten ausgefranster Latz, Flügel und Schwanz */
const R = require("./rabenkraehe.js"), GR = [144, 132, 132], RU = [132, 121, 123], S = [30, 31, 38];
module.exports = {
  ...R, id: "nebelkraehe", name: "Nebelkrähe", laenge_cm: 47, muster: {}, schiller: { ueberall: 0, a: [56, 70, 128], b: [76, 66, 130] },
  farben: { ruecken: RU, schulter: [128, 118, 120], buerzel: RU, oberschwanz: [108, 100, 102], bauch: [158, 147, 145], brust: GR, flanke: [146, 134, 134], steiss: [142, 132, 132], hose: [122, 112, 112], halsseite: GR, nacken: GR, kopf: GR },
  extra(o) { /* scharfe Kante am Hals, der Latz franst unten in Federspitzen aus */
    const kopf = Math.hypot((o.x - 1.95) / 1.25, (o.y - 5.45) / 1.02) - 1, latz = Math.hypot((o.x - 2.5) / 1.1, (o.y - 3.95) / 1.45, o.z / 1.0) - 1 + (o.rauschen(5) - .5) * 1.3 * o.auf(4.2, 3.4, o.y);
    const w = o.auf(.04, -.04, Math.min(kopf, latz));
    if (w > 0) { o.misch([36 + 8 * (o.zufall - .5), 37 + 8 * (o.zufall - .5), 45], w); o.schiller = .08 * w; } }
};
