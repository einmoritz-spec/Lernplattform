/* Pfuhlschnepfe: schreitet, stochert bis an den Kopf im Schlick. Langer, leicht aufwärts gebogener Schnabel mit rosa Grund, Männchen im Sommer ganz rostrot */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const m = !kleid, w = kleid === "w", a = m ? "#4d3826" : "#75634f", b = m ? "#5e4630" : "#857360", dk = m ? "#1f1610" : "#352a20", hell = m ? "#c98c58" : "#cbb798";
  const [k1, k2] = m ? ["#b0572a", "#bd6635"] : w ? ["#cda67c", "#d8b48c"] : ["#d6cab8", "#e0d6c6"], [u1, u2] = m ? ["#ab5328", "#b96233"] : ["#ebe5da", "#f4f0e8"];
  return wat(alt, X, "pfuhlschnepfe", { art: "steher", laenge: w ? 40 : 38, schnabelLang: w ? 1.12 : 1, schnabel: t => X.M(m ? "#9a6656" : "#d9948a", "#231d1c", X.weich(.3, .75, t)), bein: "#3f4144", auge: "#1c110b", augeR: .16, schnabelDick: .19, feder: .8, schlag: 3.6, pick: -62, wesen: { schrittdauer: .27, picktempo: 1.8 },
    zonen: ({ feld, strich }) => [
      [strich([[712, 226], [680, 210], [640, 212]], 4), m ? "#7d452a" : "#7a6650", m ? "#8b5031" : "#88745e"], [strich([[712, 212], [680, 194], [636, 198]], 5), m ? "#c67a48" : "#e4dbcb", m ? "#d08a5a" : "#ece4d7"], [p => p.s > .74 && p.ky > .45, m ? "#7a4527" : "#8d7a63", m ? "#8a5232" : "#9c8972", { muster: [dk, 1, .3] }],
      [feld([[622, 210], [618, 300], [590, 370], [480, 420], [330, 440], [140, 450], [140, 390], [400, 270], [600, 250]]), a, b, { muster: [dk, 9, 1.8], saum: [hell, .14] }],
      [p => p.s > .5 && p.Y < 400, k1, k2, m ? {} : { muster: ["#7d6a54", 1, .16] }], [p => p.X < 300, "#eae5da", "#f3efe7", { muster: ["#7a6753", 5, .6] }], [1, u1, u2]],
    schwingen: [{ HS: "#2c2520", HD: "#2c2520", AS: { c: "#6b5a48", muster: ["#b8a78f", 2, 6] }, ST: { c: "#e4ddcf", muster: ["#5c4d3e", 2, 8] }, SF: { c: a, muster: [dk, 9, 1.8], saum: [hell, .15] }, TF: { c: a, muster: [dk, 9, 3], saum: [hell, .12] }, x: { c: "#6d5a47", muster: [dk, 9, 1.8], saum: [m ? "#c9b08c" : "#d3c4aa", .16] } }, { HS: "#b4aea4", x: "#e7e3da" }] }); };
