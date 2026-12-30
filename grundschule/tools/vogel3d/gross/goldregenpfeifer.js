/* Goldregenpfeifer: Spurt, stehen, schauen. Oberseite dunkel mit goldenen Tupfen, im Sommer Gesicht bis Bauch schwarz mit weißem Rand */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const winter = kleid === "winter", gold = { muster: [winter ? "#c0a052" : "#d6b24e", 4, .24], saum: ["#8f7737", .05] }, sw = "#1d1b1a", sw2 = "#292624", tupf = { muster: ["#cba749", 8, .16], saum: ["#a88b42", .08] };
  return wat(alt, X, "goldregenpfeifer", { art: "regenpfeifer", schnabel: () => "#232122", bein: "#4c4d50", auge: "#1c110b", augeR: .17, schnabelDick: .19, feder: .72, schlag: 3.8,
    zonen: ({ feld, strich }) => [
      ...(winter ? [[feld([[600, 118], [548, 116], [548, 150], [600, 150]]), "#b39a62", "#c2aa74"], [p => p.s > .74 && p.ky > .35, "#54462a", "#65552f", gold], [p => p.s > .8 && p.kx > -.05 && p.ky > -1.2 && p.ky < -.45, "#d9ceb2", "#e2d9c1"], [p => p.s > .74, "#bda675", "#cab586", { muster: ["#7d6a3f", 1, .16] }],
        [feld([[540, 190], [640, 180], [640, 400], [560, 400], [520, 345], [530, 250]]), "#bfa774", "#cdb788", { muster: ["#75633c", 1, .2] }]] : [
        [strich([[640, 118], [600, 100], [556, 116], [540, 160], [548, 235], [540, 325], [488, 402], [380, 436], [250, 446]], 11), "#eeebe2", "#f7f5ee"],
        [feld([[552, 120], [600, 108], [660, 130], [640, 190], [660, 330], [580, 430], [440, 490], [300, 490], [280, 448], [390, 440], [500, 410], [552, 330], [560, 240], [550, 170]]), sw, sw2]]),
      [p => p.Y > 415 - (p.X - 250) * (winter ? .12 : 0) && p.v < .1, "#ebe8df", "#f3f1ea"], [1, "#3b3120", "#4a3e27", gold]],
    schwingen: [{ HS: "#352d23", HD: "#352d23", AS: { c: "#4a3e2a", muster: ["#b3974a", 2, 6] }, ST: { c: "#5d4e30", muster: ["#c0a24f", 2, 6] }, TF: { c: "#3a301e", muster: ["#cba749", 2, 6], saum: ["#b3974a", .05] }, x: wat.bunt({ c: "#3b3120", ...tupf }, { c: "#352b1c", muster: ["#c9a84c", 4, .15], saum: ["#a88b42", .06] }, { c: "#3f3422", muster: ["#c9a84c", 2, 3.4] }, { c: "#33291a", muster: ["#b3974a", 2, 2.3], saum: ["#c9a84c", .07] }) }, { AS: "#b4b0a8", ST: "#a79f8c", HS: "#b4b0a8", x: "#e5e3de" }] }); };
