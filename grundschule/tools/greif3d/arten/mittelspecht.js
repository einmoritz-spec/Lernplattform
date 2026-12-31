/* Mittelspecht. Gerüst in _spechte.js. Ganz roter Scheitel ohne schwarzen Rahmen, helles Gesicht, der schwarze Bartstreif erreicht den Schnabel nicht,
   weißes Schulterfeld, Brust weißlich, Bauch gelblich mit dunklen Strichen, rosa Steiß, kleiner schwacher Schnabel. Junge matter. */
"use strict";
const { V } = require("../rechnen.js"), spechte = require("./_spechte.js");
/* Rumpf schlank, am Seitenfoto gemessen */
const ACHSE = [[-10.6, 5.9, 1.4, 1.5, 2.1], [-7.6, 6.9, 2.5, 3.3, 3.3], [-4.4, 7.5, 3.6, 5.1, 4.8], [-.8, 8.15, 4.8, 6.2, 5.6], [2.8, 9.05, 5.7, 6.9, 6.0], [6.2, 10.2, 5.9, 7.2, 5.9], [9.4, 11.85, 5.4, 6.8, 5.4], [12.2, 13.5, 4.6, 5.4, 4.4]];
module.exports = kleid => {
const jung = kleid === "jung";
const ROT = jung ? [[170, 66, 50], [192, 90, 68]] : [[178, 30, 30], [208, 48, 40]];
const farben = spechte.bunt({
  stirnab: 2.6, stirn: [[214, 200, 176], [232, 222, 202]], hell: [[224, 218, 204], [240, 236, 224]], kehle: [[220, 212, 194], [236, 230, 214]], bauch: [[212, 186, 124], [230, 206, 146]],
  rot: jung ? [[196, 132, 112], [212, 152, 128]] : [[206, 122, 118], [222, 146, 138]], rotweich: .7, rotab: 2.2, striche: jung ? .12 : .2,
  bart: .9, bartvorn: -.9, bartnacken: 0, scheitelrand: .78,
  /* Kappe vom Schnabel bis in den Nacken */
  scheitel: ({ x, y, z }) => x > -5.7 && (x > -4.6 || y > -.4) ? V.mi(ROT[0], ROT[1], z) : null,
  ...(jung ? { schwarz: [[30, 27, 26], [46, 42, 38]] } : {})
});
const steiss = farben.steiss; farben.steiss = Q => ({ ...steiss(Q), franse: .35, breit: .46, heb: .03, anliegend: 1 });
const art = spechte({ ...farben, saat: 41, achse: ACHSE, schulterfeld: { von: 1.6, bis: 12.0, mitte: [.42, .56], halb: .13 }, auge: .9,
  schnabelform: { lang: jung ? 3.9 : 4.3, hoch: 1.0, tief: .74, dick: .74 }, ...(jung ? { iris: [58, 42, 36], lippe: [220, 200, 160], sperren: 1 } : {}) }, kleid);
/* Unterschwanzdecken an die Haut gelegt */
const alt = art.GF.reihen; art.GF.reihen = (feld, normal) => alt(feld, normal).map(([p, a]) => { if (!a.f.anliegend) return [p, a]; for (let i = 0; i < 5; i++) p = V.p(p, normal(p), -feld(p) * .8); const m = normal(p), d = V.e(V.p(a.d, m, -V.k(a.d, m) - .05)); return [p, { ...a, d, n: V.e(V.p(m, d, -V.k(m, d))), L: a.L * .66 }]; });
/* am Schwanzansatz kurze Bauchfedern, sonst stehen sie als Zacken ab */
const lang = art.GF.laenge; art.GF.laenge = (p, n, A) => lang(p, n, A) * (p[1] < 8 ? 1 - .55 * Math.min(1, Math.max(0, (-5 - p[0]) / 3)) : 1);
return { name: "Mittelspecht", laenge_cm: 21, spannweite_cm: 34, mcm: 0.7364, ...art,
  glsl: spechte.muster(jung ? { schwarz: [.012, .010, .0095], glanz: [.022, .019, .018] } : {}) };
};
