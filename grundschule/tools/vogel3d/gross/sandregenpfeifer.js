/* Sandregenpfeifer: kurzer Spurt, stehen, schauen. Breites schwarzes Brustband, orange Schnabelwurzel und Beine */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const br = "#8a7158", br2 = "#998067", sw = "#1d1a19", sw2 = "#2b2725", ws = "#f0eeea", ws2 = "#f8f6f3";
  return wat(alt, X, "sandregenpfeifer", { art: "regenpfeifer", schnabel: t => t < .60 ? "#e8812c" : "#211e1c", bein: "#e07f38", auge: "#1c110b", augeR: .17, schnabelDick: .21, schlag: 5.2,
    zonen: ({ feld, strich }) => [
      [feld([[630, 172], [662, 172], [664, 202], [632, 196]]), ws, ws2], [feld([[612, 120], [660, 130], [664, 174], [622, 172]]), sw, sw2], [strich([[545, 188], [575, 174], [602, 170]], 8), ws, ws2],
      [feld([[664, 200], [660, 216], [600, 234], [560, 226], [528, 198], [560, 190], [625, 176]]), sw, sw2], [feld([[495, 196], [495, 110], [616, 110], [618, 172], [560, 192], [528, 200]]), br, br2],
      [feld([[480, 192], [505, 224], [552, 256], [660, 248], [660, 296], [595, 314], [540, 306], [500, 268]]), sw, sw2], [p => p.s > .62 && p.Y < 260, ws, ws2],
      [feld([[505, 215], [512, 290], [470, 345], [300, 402], [80, 440], [80, 330], [300, 190], [480, 170]]), br, br2, { saum: ["#a88f74", .06] }], [1, ws, ws2]],
    schwingen: [{ HS: "#362e27", HD: "#453b32", AS: { c: t => t > .9 ? "#e6e4df" : "#75604b" }, ST: i => ({ c: t => i > 3 || t > .93 ? "#e9e7e1" : t > .6 ? "#3a332d" : br }), x: [br, br2, { saum: ["#b09a80", .08] }] }, { AS: "#b3afa9", ST: "#dcd9d3", HS: "#b3afa9", x: "#e6e4e0" }] }); };
