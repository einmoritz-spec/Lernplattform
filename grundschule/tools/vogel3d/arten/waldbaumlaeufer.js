/* Waldbaumläufer: wie der Gartenbaumläufer, aber wärmer rostbraun, stärker gefleckt, leuchtend weißer Überaugenstreif bis zur Stirn,
   rein weiße Unterseite, rostiger Bürzel, kürzerer Schnabel */
const G = require("./gartenbaumlaeufer.js");
module.exports = {
  id: "waldbaumlaeufer", name: "Waldbaumläufer", laenge_cm: 12.5,
  ...G.bau({
    BR: [132, 90, 56], DU: [82, 57, 38], HE: [236, 228, 208], BI: [210, 176, 122], U: [242, 242, 238], FL: [228, 224, 214], buerzel: [172, 112, 62], steiss: [224, 212, 188], schwanz: [128, 90, 58], saum: [170, 126, 84], ohr: [104, 74, 50],
    weiss: [248, 247, 240], streif: [[.82, .20], [.20, .34], [-.55, .34], [-1.30, .12]], breit: .11, vorn: 1
  }),
  schnabel: { l: 1.60, h: .74, b: .72, bogen: .30, oben: [68, 52, 42], unten: [196, 170, 144], spitze: [74, 58, 46], spitzeab: .7 }
};
