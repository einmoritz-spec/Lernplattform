/* Austernfischer: schreitet und stochert, ruft viel. Schwarz-weiß, langer orangeroter Schnabel, rotes Auge, rosa Beine */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const winter = kleid === "winter", sw = "#19181a", sw2 = "#262527", ws = "#f1efeb", ws2 = "#f8f6f3";
  return wat(alt, X, "austernfischer", { art: "steher", schnabel: t => winter && t > .7 ? "#8d4a34" : X.M("#e8461c", "#f08434", t), bein: "#e08d88", auge: "#c21f16", augenring: "#f0461c", augeR: .17, pupille: .45, schnabelDick: .20, schnabelForm: [[0, 1, -.95, .7, -.08], [.4, .82, -.8, .5, -.04], [.85, .62, -.62, .26, 0], [1, .36, -.36, .14, 0]], beinDick: .075, schlag: 4, pick: -58, wesen: { gewichte: { schreiten: 4, picken: 3.4, lauern: 0, rufen: 1.4 } },
    zonen: ({ feld, strich }) => [
      ...(winter ? [[strich([[606, 192], [640, 216], [720, 216]], 8), ws, ws2]] : []),
      [p => p.s > .70, sw, sw2, { glanz: .5 }], [feld([[540, 130], [780, 130], [740, 250], [700, 285], [655, 284], [622, 240], [592, 214], [566, 220], [545, 250], [500, 300], [300, 330], [100, 360], [100, 220], [400, 150]]), sw, sw2, { glanz: .5 }], [1, ws, ws2]],
    schwingen: [{ HS: "#1b1a1b", HD: "#1b1a1b", AS: { c: t => t > .30 && t < .86 ? "#eceae5" : "#1f1e1f" }, GD: { c: t => t > .94 ? "#eceae5" : "#1f1e1f" }, ST: { c: t => t > .62 ? "#1c1b1c" : "#eceae5" }, x: ["#1d1c1d", "#2b2a2b", { glanz: .5, saum: ["#38363a", .05] }] }, { AS: { c: t => t > .86 ? "#3a393a" : "#e6e4df" }, ST: { c: t => t > .62 ? "#2a292a" : "#e6e4df" }, HS: { c: t => t > .75 ? "#3a393a" : "#dad8d3" }, x: "#eceae6" }] }); };
