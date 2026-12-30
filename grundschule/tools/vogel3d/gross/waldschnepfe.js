/* Waldschnepfe: heimlich und bedächtig, sitzt meist still im Laub. Große Augen hoch und weit hinten, dunkle Querbänder am Hinterkopf, Oberseite wie Falllaub, Unterseite fein quer gebändert */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const M = X.M, dk = "#22150c", dk2 = "#33200f";
  const laub = p => p.r > .62 ? { c: M(dk, dk2, p.w), saum: ["#c08a4e", .12] } : p.r < .34 ? { c: M("#b3a48c", "#c6b89f", p.w), muster: ["#4a3320", 2, 2.2] } : { muster: [dk2, 2, 2.6], saum: ["#cfa368", .09] };
  return wat(alt, X, "waldschnepfe", { art: "steher", breit: 1.1, schnabel: t => M("#c39a84", "#3b2e2a", X.weich(.55, .95, t)), bein: "#b09080", beinDick: .09, zehe: .85, auge: "#140b07", augenring: "#e4d8c2", augeR: .20, pupille: .72, schnabelDick: .20, schlag: 3.4, pick: -46, feder: .85,
    wesen: { schrittdauer: .42, picktempo: 1.6, gewichte: { picken: 2, schreiten: 1.6, lauern: 0, schlafen: 2, rufen: .1, wippen: 1.2 } },
    zonen: ({ feld, strich }) => [
      [p => p.s > .72 && p.ky > -.05 && p.kz < .9 && (p.kx < -.02 && p.kx > -.30 && p.ky > .55 || p.kx < -.46 && p.kx > -.78 || p.kx < -.94 && p.kx > -1.22), dk, dk2],
      [p => p.s > .72 && p.ky > .30 && p.kx < .02, "#c79a62", "#d3a871"], [strich([[700, 212], [668, 186], [650, 172]], 4.5), dk2, "#3d2715"], [strich([[680, 236], [648, 214], [612, 206]], 4), dk2, "#4a3019"],
      [p => p.s > .74 && p.ky > .35, "#ab9c84", "#bbac94", { muster: ["#5d4630", 1, .16] }], [p => p.s > .74, "#cfae7e", "#dbbd90", p => p.w > .55 ? { muster: ["#6e4c2c", 1, .18] } : {}],
      [feld([[585, 170], [560, 290], [520, 340], [420, 420], [250, 470], [40, 520], [40, 400], [300, 290], [540, 180]]), "#80502a", "#975f34", laub],
      [p => p.s > .52 && p.Y < 330, "#a9774a", "#ba8a5c", { muster: ["#3d2715", 2, 1.9] }], [1, "#d2b487", "#dfc49b", { muster: ["#6b4a2c", 2, 2.4] }]],
    schwingen: [{ HS: { c: "#3a2718", muster: ["#a4683a", 2, 7] }, HD: { c: "#40291a", muster: ["#a4683a", 2, 4] }, AS: { c: "#4a301c", muster: ["#a96f40", 2, 6] }, ST: { c: t => t > .88 ? "#c4beb0" : "#241710" },
      SF: i => i % 6 < 2 ? { c: "#c0b196", muster: ["#3b2414", 2, 2] } : i % 2 ? { c: "#2c1a0e", muster: ["#b0733a", 2, 2.6], saum: ["#d9ad70", .09] } : { c: "#8f5a30", muster: ["#2a190d", 2, 3], saum: ["#d9ad70", .08] },
      TF: { c: "#80502a", muster: ["#2c1a0e", 2, 6], saum: ["#cfa368", .07] }, x: i => i % 3 ? { c: "#8b5830", muster: ["#321f11", 7, 2.6], saum: ["#cfa56c", .10] } : { c: "#b59a74", muster: ["#4a301c", 2, 2.6], saum: ["#dcc194", .08] } },
      { HS: { c: "#76665a", muster: ["#c0a98a", 2, 6] }, AS: { c: "#76665a", muster: ["#c0a98a", 2, 5] }, x: { c: "#cbb08a", muster: ["#6e5540", 2, 3] } }] }); };
