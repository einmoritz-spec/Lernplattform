/* Flussregenpfeifer: kurzer Spurt, stehen, schauen. Gelber Augenring, weißer Strich über der schwarzen Stirn, schmales Brustband */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const br = "#947a5c", br2 = "#a48a6b", sw = "#221e1c", sw2 = "#302b28", ws = "#f0eeea", ws2 = "#f8f6f3";
  return wat(alt, X, "flussregenpfeifer", { art: "regenpfeifer", schnabel: (t, h, z, ob) => !ob && t < .25 ? "#b98a4a" : "#262220", bein: "#c0a184", augenring: "#ecc62f", lidring: ["#e9c02c", .32], augeR: .24, auge: "#20140d", pupille: .55, schnabelDick: .15, schlag: 5.5,
    zonen: ({ feld, strich }) => [
      [feld([[576, 262], [604, 268], [600, 292], [578, 284]]), ws, ws2], [feld([[560, 215], [600, 226], [604, 266], [566, 262]]), sw, sw2], [strich([[500, 252], [532, 242], [566, 246]], 8), ws, ws2],
      [feld([[606, 286], [600, 298], [560, 306], [520, 298], [488, 268], [510, 258], [560, 252], [580, 280]]), sw, sw2], [feld([[455, 250], [470, 205], [566, 205], [562, 244], [500, 250]]), br, br2],
      [feld([[440, 258], [474, 262], [507, 326], [540, 354], [590, 354], [590, 372], [540, 386], [505, 352], [465, 300]]), sw, sw2], [p => p.s > .66, ws, ws2],
      [feld([[470, 262], [500, 335], [470, 372], [390, 378], [250, 350], [0, 330], [0, 230], [250, 215], [440, 230]]), br, br2, { saum: ["#b39a7c", .06] }], [1, ws, ws2]],
    schwingen: [{ HS: "#3b322a", HD: "#4b4035", AS: { c: t => t > .93 ? "#e6e4df" : "#7d674f" }, ST: i => ({ c: t => i > 3 || t > .93 ? "#e9e7e1" : t > .6 ? "#3a332d" : br }), x: [br, br2, { saum: ["#bda688", .08] }] }, { AS: "#b3afa9", ST: "#dcd9d3", HS: "#b3afa9", x: "#e6e4e0" }] }); };
