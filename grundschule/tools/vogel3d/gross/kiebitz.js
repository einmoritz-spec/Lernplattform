/* Kiebitz: läuft ein Stück, steht, pickt. Schwarzes Brustschild bis an den Schnabel, weiße Wange, Bauch weiß, Steiß rostgelb */
const wat = require("./_watvoegel"), kraeftig = require("./_farben");
module.exports = (alt, kleid, X) => { const winter = kleid === "winter", r = wat(alt, X, "kiebitz", { art: "regenpfeifer", schwingen: [{ x: "#333" }],
  schnabel: () => "#1c1b1c", bein: "#8a4a42", auge: "#2a1810", schlag: 2.6, schirm: .8, ende: .3, schnabelDick: .19,
  zonen: ({ feld, strich }) => [
    [feld([[585, 246], [605, 225], [690, 225], [692, 262], [652, 256], [612, 260]]), "#15181b", "#23282b"],
    [strich([[668, 286], [640, 290], [608, 284]], 4.5), "#1b1d1f", "#2a2b2c"],
    ...(winter ? [[feld([[655, 256], [700, 268], [700, 296], [655, 292]]), "#4a3c30", "#5c4c3c"], [feld([[570, 255], [660, 250], [665, 300], [640, 322], [580, 312]]), "#d8bd92", "#e2cba4"], [feld([[640, 300], [700, 290], [680, 335], [630, 335]]), "#e9e6de", "#f0eee8"]] : [[feld([[656, 254], [700, 262], [700, 325], [644, 326], [652, 292]]), "#15181b", "#23282b"]]),
    [feld([[628, 328], [645, 316], [700, 320], [680, 420], [608, 446], [592, 390], [578, 350], [600, 336]]), "#15181b", "#22282c", { glanz: .5 }],
    [p => p.s > .62 && p.Y < 345 && p.X < 600, "#d3d0c6", "#bdb9ae"],
    [p => p.s > .64, "#ebe9e3", "#f3f1ec"],
    [feld([[600, 338], [575, 372], [540, 420], [420, 430], [330, 398], [150, 345], [150, 300], [420, 290], [590, 310]]), "#2f4230", "#3e4f3a", { glanz: .6 }],
    [p => p.X < 330, "#b06a3c", "#c07c4c"], [1, "#eceae5", "#f4f2ee"]] });
  const alt1 = alt.schwinge; r.schwinge = (g, i, n, s) => s === "u" ? alt1(g, i, n, s) : g === "KD" ? { c: X.M(i % 8 > 4 ? "#5a2f4e" : "#24454c", "#2b5346", (i * 7 % 5) / 6), glanz: .8 } : g === "MD" ? { c: X.M("#27503f", "#33573a", i % 3 / 3), glanz: .8, saum: [winter ? "#c9a96c" : "#47603f", .05] } : g === "SF" || g === "TF" ? { c: X.M("#3a5638", "#465f3c", i % 4 / 4), glanz: .7, saum: [winter ? "#c9a96c" : "#5e6d45", .06] } : g === "GD" ? { c: "#24453f", glanz: .7, saum: [winter ? "#c9a96c" : "#47603f", .05] } : alt1(g, i, n, s);
  const alt2 = r.schwinge; r.schwinge = (g, i, n, s) => g === "ST" ? { c: t => t > .95 ? "#b9ae9c" : t > .5 ? "#17191b" : "#eceae5" } : g === "HS" && s !== "u" ? { c: t => i < 3 && t > .92 ? "#8b8a86" : "#17191c", glanz: .4 } : alt2(g, i, n, s);
  /* Haube: schmale Federn vom Hinterkopf nach hinten, erst am Ende aufgebogen */
  r.zusatz = v => { const G = Math.PI / 180, { V, F } = X, KN = 60, k = v.kopf; [[winter ? 3.6 : 5.6, 172, 52, .10], [winter ? 3.1 : 4.9, 175, 46, -.10], [2.9, 177, 36, .2]].forEach(([l, w0, auf, z], i) => { let x = k.x - k.r * .72, y = k.y + k.r * (.58 - i * .08); const n = 16, P = []; for (let j = 0; j <= n; j++) { const a = (w0 - auf * Math.pow(j / n, 1.7)) * G; P.push([x, y, a]); x += Math.cos(a) * l / n; y += Math.sin(a) * l / n; }
    for (const s of [1, -1]) v.feder(l, .2, n, 2, (t, q) => { const [x, y, a] = P[Math.round(t * n)], b = .13 * (1 - .6 * t * t) * q; return { p: [x - Math.sin(a) * b, y + Math.cos(a) * b, z + s * .03 * (1 - q * q)], n: V.norm([0, .35, s]) }; }, F("#17191c"), { glanz: .4 }, KN - .001, 2); }); };
  return kraeftig(X, r, alt, { satt: 1.55, hell: 1.4, ohne: winter ? p => p.s > .6 : null }); };
