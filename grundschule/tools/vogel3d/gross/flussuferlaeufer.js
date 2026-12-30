/* Flussuferläufer: trippelt am Ufer, das Hinterteil wippt fast ständig. Weißer Keil zwischen Brust und Flügel, langer Schwanz */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const br = "#7d6a4e", br2 = "#8d795b", ws = "#f1efea", ws2 = "#f8f6f3", st = { muster: ["#4b3e2b", 1, .13], saum: ["#9a8768", .06] };
  return wat(alt, X, "flussuferlaeufer", { art: "laeufer", schnabel: t => X.M("#7b6a56", "#3b332b", t), bein: "#a5a07c", auge: "#1c110b", augeR: .17, augenring: "#e9e5da", schnabelDick: .19, schlag: 6, flanke: .05,
    wesen: { gewichte: { wippen: 6, schreiten: 4, picken: 2.5, lauern: 0, schauen: 2 } },
    zonen: ({ feld, strich }) => [
      [strich([[690, 232], [655, 203], [618, 212]], 6), "#ddd6c6", "#e8e2d4"], [strich([[690, 240], [655, 222], [620, 224]], 5), "#5f4f39", "#6c5b43"], [p => p.s > .74 && p.ky > -.12, br, br2, st],
      [feld([[660, 262], [700, 248], [660, 290], [625, 310], [612, 296]]), ws, ws2], [feld([[595, 200], [660, 255], [640, 300], [625, 350], [588, 385], [570, 345], [555, 300], [560, 250]]), "#a3927a", "#b4a48d", { muster: ["#6f5d45", 1, .16] }],
      [feld([[60, 366], [60, 300], [300, 240], [570, 220], [568, 292], [530, 300], [500, 335], [400, 362]]), br, br2, st], [1, ws, ws2]],
    schwingen: [{ HS: "#4a3e2f", HD: "#4a3e2f", AS: { c: t => t > .94 ? "#e6e3da" : "#6d5b43" }, ST: i => ({ c: t => i > 3 || t > .94 ? "#eae7df" : "#7d6a4e", muster: i > 3 ? ["#6d5b43", 2, 5] : null }), TF: { c: br, muster: ["#4d3f2c", 2, 6], saum: ["#b09c7b", .05] }, x: wat.bunt([br, br2, { saum: ["#ab9777", .08] }], { c: br, muster: ["#4d3f2c", 1, .12], saum: ["#ab9777", .08] }, { c: br2, muster: ["#5d4d37", 2, 3.3] }) }, { AS: "#a39d94", ST: "#dcd9d3", HS: "#a39d94", x: "#e6e4df" }] }); };
