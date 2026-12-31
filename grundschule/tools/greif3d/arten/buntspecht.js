/* Buntspecht. Gemeinsames Gerüst in _spechte.js, Vorbild für die übrigen schwarzweißen Spechte.
   Schwarzer Scheitel und Rücken, helle Wange, schwarzer Bartstreif vom Schnabel bis zum Nacken mit einem Ast zur Brustseite, großes weißes Schulterfeld,
   Bauch rahmfarben und scharf gegen den roten Steiß abgesetzt, Männchen mit rotem Nackenfleck, Junge mit rotem Scheitel in schwarzem Rahmen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), spechte = require("./_spechte.js");
module.exports = kleid => {
const jung = kleid === "jung", mann = !kleid;
/* Rumpf an der Brust schlanker als im Grundwert des Gerüsts, am Seitenfoto gemessen */
const ACHSE = [[-10.6, 5.9, 1.4, 1.5, 2.1], [-7.6, 6.9, 2.5, 3.3, 3.3], [-4.4, 7.5, 3.6, 5.2, 4.8], [-.8, 8.15, 4.8, 6.3, 5.6], [2.8, 9.05, 5.7, 7.0, 6.0], [6.2, 10.2, 5.9, 7.4, 5.9], [9.4, 11.85, 5.4, 7.0, 5.4], [12.2, 13.5, 4.6, 5.4, 4.4]];
/* rote Unterschwanzdecken: Federn an die Haut gelegt statt abstehend, breit und kaum gefranst */
const anliegend = art => { const alt = art.GF.reihen; art.GF.reihen = (feld, normal) => alt(feld, normal).map(([p, a]) => { if (!a.f.anliegend) return [p, a]; for (let i = 0; i < 5; i++) p = V.p(p, normal(p), -feld(p) * .8); const m = normal(p), d = V.e(V.p(a.d, m, -V.k(a.d, m) - .05)), n = V.e(V.p(m, d, -V.k(m, d))); return [p, { ...a, d, n, L: a.L * .66 }]; });
/* am Schwanzansatz kurze Bauchfedern, sonst stehen sie als Zacken ab */
const lang = art.GF.laenge; art.GF.laenge = (p, n, A) => lang(p, n, A) * (p[1] < 8 ? 1 - .55 * Math.min(1, Math.max(0, (-5 - p[0]) / 3)) : 1);
return art; };
const ROT = [[158, 14, 30], [192, 26, 42]], JROT = [[176, 34, 30], [204, 58, 44]];
const farben = spechte.bunt({
  nacken: mann ? ROT : null, stirnab: 2.7,
  /* Stirn rahmfarben, beim Männchen etwas rostbraun */ stirn: mann ? [[176, 122, 80], [206, 168, 124]] : [[196, 168, 130], [216, 196, 162]],
  ...(jung ? {
    schwarz: [[26, 23, 22], [42, 38, 35]], hell: [[206, 198, 182], [226, 219, 204]], bauch: [[196, 182, 156], [214, 202, 178]], kehle: [[204, 192, 168], [220, 208, 186]], stirn: [[190, 174, 146], [206, 192, 166]], stirnab: 2.0,
    rot: [[200, 116, 104], [214, 138, 122]], rotweich: .5, striche: .12, bart: .85,
    /* roter Scheitel, rundum ein schmaler schwarzer Rahmen */
    scheitel: ({ x, y, z }) => y > 1.25 && x < 1.9 && x > -3.7 ? V.mi(JROT[0], JROT[1], z) : null
  } : {})
});
const steiss = farben.steiss; farben.steiss = Q => ({ ...steiss(Q), franse: .25, breit: .5, heb: .02, anliegend: 1 });
return anliegend({ name: "Buntspecht", laenge_cm: 23, spannweite_cm: 37, mcm: 0.6775,
  ...spechte({ ...farben, saat: 40, achse: ACHSE, schulterfeld: { von: 1.4, bis: 12.6, mitte: [.40, .56], halb: .15 },
    ...(jung ? { iris: [58, 44, 38], horn: [112, 116, 122], spitz: [78, 82, 88], sperren: 1, lippe: [226, 206, 160], schnabelform: { lang: 5.9 } } : {}) }, kleid),
  glsl: spechte.muster(jung ? { schwarz: [.012, .010, .0095], glanz: [.022, .019, .018], hell: [.70, .67, .59], feld: [.70, .67, .60] } : {}) });
};
