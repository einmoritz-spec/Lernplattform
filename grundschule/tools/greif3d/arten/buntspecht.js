/* Buntspecht. Gemeinsames Gerüst in _spechte.js, Vorbild für die übrigen schwarzweißen Spechte.
   Schwarzer Scheitel und Rücken, helle Wange, schwarzer Bartstreif vom Schnabel bis zum Nacken mit einem Ast zur Brustseite, großes weißes Schulterfeld,
   Bauch rahmfarben und scharf gegen den roten Steiß abgesetzt, Männchen mit rotem Nackenfleck, Junge mit rotem Scheitel in schwarzem Rahmen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), spechte = require("./_spechte.js");
module.exports = kleid => {
const jung = kleid === "jung", mann = !kleid;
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
return { name: "Buntspecht", laenge_cm: 23, spannweite_cm: 37, mcm: 0.6775,
  ...spechte({ ...farben, saat: 40, schulterfeld: { von: 1.4, bis: 12.6, mitte: [.40, .56], halb: .15 },
    ...(jung ? { iris: [58, 44, 38], horn: [112, 116, 122], spitz: [78, 82, 88], sperren: 1, lippe: [226, 206, 160], schnabelform: { lang: 5.9 } } : {}) }, kleid),
  glsl: spechte.muster(jung ? { schwarz: [.012, .010, .0095], glanz: [.022, .019, .018], hell: [.70, .67, .59], feld: [.70, .67, .60] } : {}) };
};
