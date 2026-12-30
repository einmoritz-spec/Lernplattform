/* Seeregenpfeifer: rennt viel. Brustband offen, nur ein schwarzer Fleck an der Schulter, dunkle Beine, Männchen mit rostrotem Scheitel */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const w = kleid === "w", br = "#9a8268", br2 = "#a99278", sw = w ? "#8a725a" : "#221d1b", sw2 = w ? "#987f66" : "#302a27", ws = "#f1efeb", ws2 = "#f8f6f3";
  return wat(alt, X, "seeregenpfeifer", { art: "regenpfeifer", rumpf: 34, schnabel: () => "#1e1b1a", bein: "#38342f", auge: "#1c110b", augeR: .18, schnabelDick: .17, schlag: 5.4, wesen: { schrittdauer: .095 },
    zonen: ({ feld, strich }) => [
      ...(w ? [] : [[feld([[648, 192], [682, 200], [690, 226], [655, 222]]), sw, sw2]]), [strich([[692, 262], [665, 250], [640, 247], [610, 254]], 8), sw, sw2],
      [feld([[535, 246], [535, 185], [w ? 672 : 652, 185], [w ? 676 : 655, 220], [630, 226], [570, 240]]), w ? br : "#b9713c", w ? br2 : "#c67f49"],
      [strich([[596, 280], [636, 290], [668, 316]], 9), sw, sw2], [p => p.s > .66, ws, ws2],
      [feld([[588, 250], [612, 305], [588, 370], [450, 412], [180, 430], [180, 370], [400, 250], [545, 225]]), br, br2, { saum: ["#b8a289", .06] }], [1, ws, ws2]],
    schwingen: [{ HS: "#3a322a", HD: "#4a4036", AS: { c: t => t > .9 ? "#e6e4df" : "#83705a" }, ST: i => ({ c: t => i > 3 || t > .93 ? "#e9e7e1" : t > .6 ? "#3a332d" : br }), x: [br, br2, { saum: ["#c0ab91", .09] }] }, { AS: "#b3afa9", ST: "#dcd9d3", HS: "#b3afa9", x: "#e6e4e0" }] }); };
