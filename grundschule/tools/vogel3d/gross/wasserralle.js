/* Wasserralle: geduckt, schmal, langer roter Schnabel, blaugraues Gesicht, Flanken schwarzweiß gebändert, Schwanz gestelzt und zuckend */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const a = "#80592f", b = "#95693a", streif = { muster: ["#1d150e", 3, .42] };
  return wat(alt, X, "wasserralle", { art: "steher", breit: .86, schnabel: t => X.M("#dc4a2c", "#7a3a30", X.weich(.55, 1, t)), bein: "#b07a66", auge: "#c23a20", augeR: .17, augenring: "#3a2a26", pupille: .45, schnabelDick: .25, beinDick: .085, zehe: .95, schlag: 7, flanke: .02, fussX: .2,
    wesen: { schrittdauer: .2, kopfruck: .14, gewichte: { schreiten: 5, picken: 3, lauern: 1.5, schwanzwackeln: 3, schauen: 2, strecken: .3 } },
    zonen: ({ feld, strich }) => [
      [strich([[950, 255], [925, 232]], 12), "#463a34", "#54463e"], [p => p.s > .74 && p.ky > .50 - p.kx * .1 && p.kz < .8, "#4d3923", "#5f4629", { muster: ["#1f1710", 1, .3] }],
      [feld([[100, 100], [100, 300], [150, 350], [185, 250]]), "#efece4", "#f7f5ef"],
      [feld([[150, 330], [235, 250], [400, 235], [385, 330], [310, 420], [400, 560], [250, 560], [160, 440]]), "#231f1c", "#2e2926", { muster: ["#ece8de", 2, 1.5] }],
      [feld([[180, 60], [780, 60], [760, 190], [740, 290], [560, 340], [380, 330], [230, 330], [140, 330], [120, 200]]), a, b, streif],
      [1, "#636d78", "#76808a"]],
    schwingen: [{ HS: "#3a2c1d", HD: { c: "#6d4c28" }, AS: { c: "#33261a", saum: ["#8a6034", .2] }, ST: { c: "#2a1f15", saum: ["#8a6034", .2] }, TF: { c: "#1f170f", saum: ["#a07040", .26] }, x: wat.bunt({ c: "#1f170f", saum: ["#96683a", .26] }, { c: "#8a6033" }, { c: "#241a11", saum: ["#a3733f", .3] }) }, { HS: "#55504a", ST: "#efece4", x: { c: "#3d3834", muster: ["#dcd8ce", 2, 3] } }] }); };
