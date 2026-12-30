"use strict";
/* Alpensegler: Rumpf vom Mauersegler, im Maßstab der größeren Art. Sitzt nie. Schlägt langsam und gleitet weit.
   Flügel: am Arm deutlich breiter als beim Mauersegler, dann glatte Sichel. Alle Schwingenspitzen liegen auf einer hohlen Hinterkante, sie trifft die Vorderkante genau in der Spitze */
const segler = require("./mauersegler.js"), m = 1.32, G = Math.PI / 180;
const mal = v => Array.isArray(v) ? v.map(mal) : v * m, nur = (o, N) => ({ ...o, ...Object.fromEntries(N.map(k => [k, mal(o[k])])) });
const ARM = 2.2, HAND = 4.0, TIEFE = 5.2, WINKEL = [30, 88, 1.25], N = 28, Y = 25.4, X0 = (Y - ARM - HAND) * Math.tan(WINKEL[0] * G);
const hs = [...Array(N)].map((_, i) => {
  const f = i / (N - 1), y0 = ARM + HAND * (1 + (.04 - 1) * Math.pow(f, .8)), w = (WINKEL[0] + (WINKEL[1] - WINKEL[0]) * Math.pow(f, WINKEL[2])) * G;
  const kante = y => TIEFE + (X0 - TIEFE) * Math.pow(Math.max(0, (y - ARM) / (Y - ARM)), 1.75);
  let l = 1; while (l < 30 && l * Math.sin(w) < kante(y0 + l * Math.cos(w)) - 1e-6) l += .02; return l;
});
module.exports = (alt, kleid, X) => {
  const S = segler(X.ARTEN.mauersegler, "", X);
  return {
    kette: S.kette.map(([x, y, r, z], i) => [x * m, y * m, r * m * [1, 1.08, 1.12, 1.12, 1.08, 1.04, 1.04][i], z]), plus: S.plus.map(p => p.map(q => q * m)),
    fluegel: nur(S.fluegel, ["schulter", "spitze", "hoehe"]), bein: nur(S.bein, ["ort", "lauf", "dicke", "zehe", "fuss"]),
    offen: { ...alt.offen, ort: [2.9, 6.9, 1.9], arm: ARM, hand: HAND, hs, tiefe: TIEFE, breite: 1.1, winkel: WINKEL, nAS: 12 },
    d3: { ...S.d3, farbtreue: .8, schlag: 5.5, gleiten: .7, wesen: { ...S.d3.wesen, flugfaecher: .25 } },
  };
};
