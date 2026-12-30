/* Bekassine: stochert im Schlamm wie eine Nähmaschine, sonst still. Helle Längsstreifen auf Kopf und Rücken, Flanken quer gebändert */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const dunkel = { muster: ["#1f150d", 4, .34], saum: ["#c79d5e", .10] }, M = X.M;
  return wat(alt, X, "bekassine", { art: "laeufer", breit: 1.06, schnabelDick: .19, schnabel: t => M("#a98a68", "#352b25", X.weich(.4, .9, t)), bein: "#8d8f6a", auge: "#1c110b", augeR: .20, pick: -62, schlag: 5,
    wesen: { schrittdauer: .26, picktempo: 3.2, gewichte: { picken: 5, schreiten: 2, lauern: 0, strecken: .3, schlafen: .8 } },
    zonen: ({ feld, strich }) => [
      [p => p.s > .74 && p.ky > .62 && p.kz < .20, "#d9bd84", "#e2c893"], [p => p.s > .74 && p.ky > .55 && p.kz < .75, "#3b2817", "#4b341f"],
      [strich([[622, 210], [600, 196], [575, 190], [552, 196]], 4.5), "#3b2817", "#4b341f"], [strich([[612, 226], [580, 216], [555, 218]], 3), "#5a4026", "#6b4e30"],
      [p => p.s > .74, "#d8b684", "#e3c595", p => p.w > .75 ? { muster: ["#6b4b2c", 1, .2] } : {}],
      [strich([[548, 262], [480, 268], [400, 282], [300, 312]], 5), "#e0bf80", "#ead09a"],
      [feld([[555, 200], [560, 262], [545, 300], [480, 330], [350, 350], [180, 372], [180, 300], [400, 250], [530, 230]]), "#4a311b", "#5f4226", dunkel],
      [p => p.s > .55 || p.X > 540 && p.Y < 372, "#bd915c", "#cba270", { muster: ["#4b321c", 1, .26] }],
      [p => p.Y < 385 || p.X < 330, "#ddcfb6", "#e8dcc6", { muster: ["#4d3823", 2, 1.5] }], [1, "#efece4", "#f6f3ec"]],
    schwingen: [{ HS: "#3b2e23", HD: "#3b2e23", AS: ["#4a3826", "#56412c", { saum: ["#cdb184", .08] }], ST: { c: t => t > .68 && t < .88 ? "#b8622e" : t >= .88 ? "#e6dcc6" : "#3a281a" },
      SF: i => i % 6 < 2 ? { c: "#3b2615", muster: ["#e6c582", 6, .38] } : { c: "#432c18", muster: ["#a8713a", 2, 2.4], saum: ["#e0bd7c", .11] }, TF: { c: "#4a311b", muster: ["#b58348", 2, 5], saum: ["#e0c28a", .08] },
      x: { c: "#5b4127", muster: ["#2a1b10", 1, .3], saum: ["#d9b884", .15] } }, { AS: "#a49a8d", ST: "#c9b79c", HS: "#a49a8d", x: { c: "#d3c9b8", muster: ["#7a6a58", 2, 3] } }] }); };
