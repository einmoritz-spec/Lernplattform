/* Steinwälzer: dreht mit dem Schnabel Steine und Tang um, kurzbeinig und stämmig. Schwarz-weißer Harlekinkopf, rostrot-schwarzer Rücken */
const wat = require("./_watvoegel");
module.exports = (alt, kleid, X) => { const winter = kleid === "winter", w = kleid === "w", sw = winter ? "#2e2824" : "#1c1a1a", sw2 = winter ? "#3d352f" : "#2a2726", ro = winter ? "#6a5848" : w ? "#9a5c36" : "#b5602c", ro2 = winter ? "#786553" : w ? "#a96a42" : "#c26d36", kopf = winter ? "#66564a" : w ? "#cbbfae" : "#efede8", kopf2 = winter ? "#76655a" : w ? "#d8cdbe" : "#f7f5f1", ws = "#f1efeb", ws2 = "#f8f6f3";
  return wat(alt, X, "steinwaelzer", { art: "steher", schnabel: () => "#242222", bein: winter ? "#d57a3a" : "#e2742c", auge: "#1c110b", augeR: .16, schnabelDick: .24, schnabelForm: [[0, 1, -.95, .8, -.1], [.4, .62, -.66, .5, -.04], [.8, .34, -.32, .28, .02], [1, .10, -.04, .08, .04]], schlag: 5, pick: -40,
    wesen: { schrittdauer: .2, picktempo: 2, gewichte: { picken: 5, schreiten: 3.5, lauern: 0 } },
    zonen: ({ feld, strich }) => [
      ...(winter ? [[p => p.s > .8 && p.kx > -.05 && p.ky > -1.2 && p.ky < -.62, "#d9d3c9", "#e2ddd4"], [p => p.s > .72, kopf, kopf2, { muster: ["#332a24", 1, .2] }]] : [
        [p => p.s > .74 && p.ky > .55 && p.kz < .8, kopf, kopf2, { muster: [sw, 1, .30] }], [strich([[706, 200], [690, 178], [668, 168], [655, 186], [660, 222], [650, 250]], 9), sw, sw2], [strich([[655, 222], [628, 226], [612, 214]], 7), sw, sw2],
        [feld([[566, 232], [575, 190], [600, 176], [625, 215], [640, 236], [610, 244], [598, 262], [578, 262]]), kopf, kopf2], [p => p.s > .74 && p.ky > -1.0, kopf, kopf2]]),
      [feld([[498, 290], [512, 238], [545, 215], [580, 235], [600, 262], [650, 235], [700, 240], [690, 320], [610, 400], [520, 380], [500, 330]]), sw, sw2],
      [feld([[570, 205], [560, 235], [505, 250], [500, 330], [400, 385], [200, 350], [0, 300], [0, 200], [300, 170]]), ro, ro2, p => p.r > .58 ? { c: sw } : {}], [1, ws, ws2]],
    schwingen: [{ HS: "#242120", HD: "#242120", AS: { c: t => t > .88 ? "#e6e4df" : "#3b3330" }, ST: { c: t => t > .55 && t < .92 ? "#262322" : "#e9e7e1" }, SF: i => i % 6 < 2 || i % 5 === 4 ? { c: sw, saum: [ro, .12] } : [ro, ro2, { muster: [sw, 1, .22] }], KD: [ro, ro2, { saum: [winter ? "#8b7a68" : "#d98d5a", .08] }],
      TF: { c: sw, saum: [winter ? "#8b7a68" : ro, .2] }, x: i => i % 3 === 1 ? { c: sw, saum: [ro, .2] } : [ro, ro2, { muster: [sw, 1, .26], saum: [winter ? "#8b7a68" : "#d08a58", .08] }] }, { AS: "#b9b5b0", ST: "#dcd9d3", HS: "#b9b5b0", x: "#ebe9e5" }] }); };
