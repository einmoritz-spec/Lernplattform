/* Waldwasserläufer: dunkler Rücken mit feinen hellen Tupfen, scharf gegen den weißen Bauch, weißer Augenring, dunkle Flügelunterseiten. Wippt beim Gehen */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const a = "#4e4337", b = "#5b4f41", tupf = { muster: ["#cbbfa8", 1, .07], saum: ["#6a5d4d", .06] };
  return wat(alt, X, "waldwasserlaeufer", { art: "laeufer", schnabel: t => X.M("#77745a", "#28231f", X.weich(.25, .65, t)), bein: "#77805f", auge: "#1c110b", augeR: .20, augenring: "#f3f1ea", lidring: ["#ebe7dd", .29], pupille: .55, schnabelDick: .19, beinDick: .045, schlag: 5,
    wesen: { schrittdauer: .2, gewichte: { wippen: 3.5, schreiten: 4, picken: 3.2, lauern: 0, schauen: 2 } },
    zonen: ({ feld, strich }) => [
      [strich([[892, 176], [868, 146]], 6), "#ddd7cb", "#e6e1d6"], [strich([[900, 195], [872, 180]], 7), "#3d342b", "#4a4035"], [p => p.s > .74 && p.ky > .05, a, b],
      [feld([[800, 218], [905, 205], [905, 245], [830, 262], [812, 246]]), "#d8d1c5", "#e4ded3", { muster: ["#7d7162", 1, .22] }], [p => p.s > .8, "#8d8171", "#a09483", { muster: ["#50453a", 1, .24] }],
      [feld([[830, 250], [850, 390], [830, 440], [740, 440], [745, 330], [770, 262]]), "#d9d2c6", "#e6e0d5", { muster: ["#5d5145", 1, .30] }],
      [feld([[760, 100], [700, 200], [640, 190], [400, 250], [240, 330], [215, 420], [60, 415], [60, 520], [420, 552], [600, 500], [715, 455], [752, 420], [770, 262], [800, 218]]), a, b, tupf],
      [1, "#f1efea", "#f9f8f5"]],
    schwingen: [{ HS: "#2e2822", HD: "#2e2822", AS: "#3b332b", ST: i => ({ c: "#f0eee8", muster: i < 4 ? ["#2e2822", 2, 4] : null }), TF: { c: a, muster: ["#cfc4ae", 2, 7], saum: ["#6a5d4d", .05] }, x: wat.bunt({ c: a, saum: ["#66594a", .07] }, { c: b, muster: ["#d2c7b1", 1, .09], saum: ["#6a5d4d", .07] }, { c: a, muster: ["#c4b89f", 1, .06] }) }, { HS: "#4d463f", AS: "#4d463f", ST: "#efede7", x: "#574f46" }] }); };
