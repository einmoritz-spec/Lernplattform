/* Wasserralle: geduckt, schmal, langer roter Schnabel, blaugraues Gesicht, Flanken schwarzweiß gebändert, Schwanz gestelzt und zuckend */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const a = "#8f6536", b = "#a37543", streif = { muster: ["#1d150e", 3, .30] };
  const R = wat(alt, X, "wasserralle", { art: "steher", breit: .86, schnabel: t => X.M("#dc4a2c", "#7a3a30", X.weich(.55, 1, t)), bein: "#b07a66", auge: "#c23a20", augeR: .17, augenring: "#3a2a26", pupille: .45, schnabelDick: .25, beinDick: .085, zehe: .95, schlag: 7, flanke: .02, schwanzLang: 1.5, fussX: .2,
    wesen: { baumelt: 1, schlank: .5, schrittdauer: .2, kopfruck: .14, gewichte: { schreiten: 5, picken: 3, lauern: 1.5, schwanzwackeln: 3, schauen: 2, strecken: .3 } },
    zonen: ({ feld, strich }) => [
      [strich([[950, 255], [925, 232]], 12), "#463a34", "#54463e"], [p => p.s > .74 && p.ky > .50 - p.kx * .1 && p.kz < .8, "#4d3923", "#5f4629", { muster: ["#1f1710", 1, .3] }],
      [feld([[90, 215], [100, 300], [140, 330], [165, 250]]), "#efece4", "#f7f5ef"],
      [feld([[150, 330], [235, 250], [400, 235], [385, 330], [310, 420], [400, 560], [250, 560], [160, 440]]), "#24211f", "#2c2927", { muster: ["#e6e3da", 2, 3.6] }],
      [feld([[150, -120], [780, -120], [760, 190], [740, 290], [560, 340], [380, 330], [230, 330], [140, 330], [120, 200]]), a, b, p => p.w > .5 ? { c: "#2b1f14", saum: ["#a5753f", .42] } : { muster: ["#2b1f14", 1, .16] }],
      [1, "#636d78", "#76808a"]],
    schwingen: [{ HS: "#3a2c1d", HD: { c: "#6d4c28" }, AS: { c: "#33261a", saum: ["#8a6034", .2] }, ST: { c: "#2a1f15", saum: ["#8a6034", .2] }, TF: { c: "#241a10", saum: ["#a97a45", .36] }, x: wat.bunt({ c: "#241a10", saum: ["#a3743f", .38] }, { c: "#976a38" }, { c: "#a07040" }, { c: "#281d12", saum: ["#ac7c46", .4] }) }, { HS: "#55504a", ST: "#efece4", x: { c: "#3d3834", muster: ["#dcd8ce", 2, 3] } }] });
  /* im Flug Hals etwas vorgestreckt, sonst wirkt sie wie ein Ei */ const F = R.haltungen.flug; F.kette = F.kette.map((q, i) => i > 4 ? [q[0] + [.9, 1.9, 2.7][i - 5], q[1] + [.1, .3, .5][i - 5]] : q);
  return R; };
