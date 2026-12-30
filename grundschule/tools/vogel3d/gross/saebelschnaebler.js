/* Säbelschnäbler: watet hochbeinig und sichelt mit dem aufwärts gebogenen Schnabel durchs Wasser. Schwarze Kappe bis in den Nacken, schwarze Bänder auf dem Flügel */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const sw = "#1b1a1c", sw2 = "#282729", ws = "#f2f0ed", ws2 = "#f9f7f5";
  return wat(alt, X, "saebelschnaebler", { art: "steher", schnabel: () => "#19191a", bein: "#8ea5b5", auge: "#2a130d", augeR: .16, schnabelDick: .15, schnabelForm: [[0, 1, -.95, .8, -.05], [.35, .6, -.6, .55, -.03], [.75, .28, -.30, .30, 0], [1, .06, -.06, .08, 0]], beinDick: .036, zehe: .36, schlag: 3.8, nick: 52, kippen: .3, rumpf: 44, hals: 3.2, neig: 5,
    wesen: { schrittdauer: .34, beinzug: .1, gewichte: { seihen: 5, schreiten: 4, picken: 1, lauern: 0 } },
    zonen: () => [[p => p.s > .80 && p.ky > .12 - .12 * p.kx || p.s > .56 && p.s <= .97 && p.v > .30 && p.kx < -.1, sw, sw2], [1, ws, ws2]],
    schwingen: [{ HS: sw, HD: sw, SF: i => i % 6 > 3 ? sw : ws, GD: i => i === 3 || i === 4 ? sw : ws, MD: i => i > 1 && i < 5 ? sw : ws, KD: i => i % 8 > 0 && i % 8 < 4 ? sw : ws, ST: "#e9e7e4", x: ws }, { AS: "#eceae6", ST: "#dcd9d3", HS: { c: t => t > .5 ? "#2b2a2c" : "#eceae6" }, x: "#f0eeeb" }] }); };
