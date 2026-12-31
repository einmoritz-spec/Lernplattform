/* Knutt im Schlichtkleid: plump, kurzer Hals, grau mit feinen hellen Säumen, stochert im Trupp */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const m = kleid === "pracht", a = m ? "#3a2c23" : "#85837d", b = m ? "#4d3828" : "#94928b", ro = "#ad5a34", ro2 = "#bd6a40", rand = m ? { saum: ["#cdbfa8", .10] } : { muster: ["#5c5a56", 5, .72], saum: ["#d0cdc6", .10] }, ws = "#ebe9e4", ws2 = "#f4f2ee";
  return wat(alt, X, "knutt", { art: "laeufer", flanke: .02, fluegelbogen: .03, schnabel: () => "#232323", bein: "#74755c", auge: "#1c110b", augeR: .16, schnabelDick: .17, schlag: 5, wesen: { schrittdauer: .2 },
    zonen: ({ feld, strich }) => m ? [
      [strich([[655, 220], [625, 208], [575, 214]], 5), "#7a4a30", "#8a5638"], [p => p.s > .74 && p.ky > .42, "#8a6242", "#9c7350", { muster: ["#33251b", 1, .28] }], [p => p.s > .74, ro, ro2],
      [feld([[555, 170], [560, 240], [545, 300], [470, 370], [340, 392], [180, 396], [180, 330], [400, 190]]), a, b, p => p.w > .55 ? { c: "#a5572f", ...rand } : { ...rand }],
      [p => p.X < 330, "#e2d6c8", "#ece3d8", { muster: ["#8d6a50", 5, .6] }], [1, ro, ro2]] : [
      [strich([[660, 210], [625, 188], [570, 196]], 6), "#e3e0da", "#ebe9e4"], [strich([[655, 220], [625, 208], [575, 214]], 6), "#7f7c76", "#8d8a84"], [p => p.s > .74 && p.ky > .3, a, b, { muster: ["#575550", 1, .18] }],
      [p => p.s > .74, "#d3d0c9", "#dedbd5", { muster: ["#918e87", 1, .09], l: .7 }],
      [feld([[555, 170], [560, 240], [545, 300], [470, 370], [340, 392], [180, 396], [180, 330], [400, 190]]), a, b, rand],
      [p => p.Y < 335 && p.X > 500, "#d5d2cb", "#e0ddd7", { muster: ["#8a8780", 1, .12], l: .75 }], [p => p.Y < 400, ws, ws2, p => p.w > .35 ? { muster: ["#99968f", 5, .7] } : {}], [1, ws, ws2]],
    schwingen: [{ HS: "#38342f", HD: "#46423d", AS: { c: t => t > .92 ? "#e4e2dc" : "#7f7d77" }, ST: ["#8e8b84", "#9b9891"], ...(m ? { SF: wat.bunt({ c: "#2c2420", ...rand }, { c: "#a5572f", muster: ["#2c2420", 1, .3], ...rand }, { c: "#8d8983", muster: ["#2c2420", 3, .7] }), TF: { c: "#4a3a2e", saum: ["#b98a62", .10] } } : {}), x: wat.bunt({ c: "#8b8983", muster: ["#66645f", 1, .07], saum: ["#d0cdc6", .13] }, { c: "#918f88", saum: ["#d9d6cf", .13] }, ...(m ? [{ c: "#7d746b", saum: ["#cdbfa8", .12] }] : [])) }, { AS: "#a5a29c", ST: "#dcd9d3", HS: "#a5a29c", x: "#e2e0db" }] }); };
