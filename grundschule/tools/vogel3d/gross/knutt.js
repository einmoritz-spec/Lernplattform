/* Knutt im Schlichtkleid: plump, kurzer Hals, grau mit feinen hellen Säumen, stochert im Trupp */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const a = "#85837d", b = "#94928b", rand = { muster: ["#5c5a56", 5, .72], saum: ["#d0cdc6", .10] }, ws = "#ebe9e4", ws2 = "#f4f2ee";
  return wat(alt, X, "knutt", { art: "laeufer", breit: 1.08, schnabel: () => "#232323", bein: "#74755c", auge: "#1c110b", augeR: .16, schnabelDick: .22, schlag: 5, wesen: { schrittdauer: .2 },
    zonen: ({ feld, strich }) => [
      [strich([[660, 210], [625, 188], [570, 196]], 6), "#e3e0da", "#ebe9e4"], [strich([[655, 220], [625, 208], [575, 214]], 6), "#7f7c76", "#8d8a84"], [p => p.s > .74 && p.ky > .3, a, b, { muster: ["#575550", 1, .18] }],
      [p => p.s > .74, "#d3d0c9", "#dedbd5", { muster: ["#918e87", 1, .14] }],
      [feld([[555, 170], [560, 240], [545, 300], [470, 370], [340, 392], [180, 396], [180, 330], [400, 190]]), a, b, rand],
      [p => p.Y < 335 && p.X > 500, "#d5d2cb", "#e0ddd7", { muster: ["#8a8780", 1, .2] }], [p => p.Y < 400, ws, ws2, p => p.w > .35 ? { muster: ["#99968f", 5, .7] } : {}], [1, ws, ws2]],
    schwingen: [{ HS: "#38342f", HD: "#46423d", AS: { c: t => t > .92 ? "#e4e2dc" : "#7f7d77" }, ST: ["#8e8b84", "#9b9891"], x: wat.bunt({ c: a, muster: ["#5c5a56", 1, .12], saum: ["#d0cdc6", .12] }, { c: b, saum: ["#d9d6cf", .12] }, { c: "#7c7a74", saum: ["#cbc8c1", .10] }) }, { HS: "#a5a29c", x: "#e2e0db" }] }); };
