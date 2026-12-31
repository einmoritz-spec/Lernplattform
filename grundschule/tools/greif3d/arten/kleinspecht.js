/* Kleinspecht. Gerüst in _spechte.js. Spatzengroß, runder Kopf, kurzer feiner Schnabel, Rücken leiterartig schwarzweiß gebändert, kein Weißfeld auf der Schulter,
   kein Rot am Steiß, Unterseite schmutzigweiß mit feinen Strichen. Männchen roter, Weibchen schmutzigweißer Scheitel, beide im schwarzen Rahmen. */
"use strict";
const { V } = require("../rechnen.js"), spechte = require("./_spechte.js");
/* kurzer, schlanker Rumpf */
const ACHSE = [[-10.0, 5.9, 1.4, 1.5, 2.1], [-7.2, 6.9, 2.5, 3.3, 3.3], [-4.2, 7.5, 3.6, 5.1, 4.8], [-.8, 8.2, 4.9, 6.2, 5.6], [2.8, 9.1, 5.8, 6.9, 6.1], [6.2, 10.3, 6.0, 7.2, 6.1], [9.4, 11.9, 5.6, 6.9, 5.6], [12.2, 13.6, 5.0, 5.6, 4.7]];
module.exports = kleid => {
const mann = !kleid, SCHEITEL = mann ? [[174, 30, 26], [204, 48, 38]] : [[206, 196, 176], [226, 218, 200]], BAUCH = [[196, 184, 164], [214, 204, 186]];
const farben = spechte.bunt({
  stirnab: 2.3, stirn: [[196, 178, 150], [214, 200, 176]], hell: [[220, 214, 200], [236, 231, 218]], kehle: [[204, 194, 176], [222, 214, 198]], bauch: BAUCH,
  rot: BAUCH, rotweich: .3, striche: .13, bart: .85, bartvorn: 2.7, scheitelrand: .8,
  scheitel: ({ x, y, z }) => y > 1.25 && x < 1.9 && x > -3.4 ? V.mi(SCHEITEL[0], SCHEITEL[1], z) : null
});
const steiss = farben.steiss; farben.steiss = Q => ({ ...steiss(Q), franse: .35, breit: .46, heb: .03, anliegend: 1 });
const art = spechte({ ...farben, saat: 42, achse: ACHSE, kopf: 1.1, kopfmitte: [17.9, 14.7], auge: .92, schwanz: 17.2,
    schnabelform: { lang: 3.7, hoch: 1.05, tief: .78, dick: .82 }, borsten: 1.2 }, kleid);
/* Unterschwanzdecken an die Haut gelegt, am Schwanzansatz kurze Bauchfedern */
const alt = art.GF.reihen; art.GF.reihen = (feld, normal) => alt(feld, normal).map(([p, a]) => { if (!a.f.anliegend) return [p, a]; for (let i = 0; i < 5; i++) p = V.p(p, normal(p), -feld(p) * .8); const m = normal(p), d = V.e(V.p(a.d, m, -V.k(a.d, m) - .05)); return [p, { ...a, d, n: V.e(V.p(m, d, -V.k(m, d))), L: a.L * .66 }]; });
const lang = art.GF.laenge; art.GF.laenge = (p, n, A) => lang(p, n, A) * (p[1] < 8 ? 1 - .55 * Math.min(1, Math.max(0, (-5 - p[0]) / 3)) : 1);
return { name: "Kleinspecht", laenge_cm: 15, spannweite_cm: 26, mcm: 1.0586, ...art,
  /* Leiter über alle Schulterfedern, breite weiße Bänder auf den Schwingen */
  glsl: spechte.muster({ feldab: 99, fleck: .42, reihen: 6, armreihen: 4.6, decken: 0, schwanzab: 3.5, ruecken: { farbe: [.72, .70, .64], bis: 4, leiter: true } }) };
};
