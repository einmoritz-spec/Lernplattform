/* Lachmöwe im Prachtkleid, dazu „lachmoewe-winter“ ohne Kapuze. 37 cm, Spannweite 104 cm. Wasserlinie y = 10, stehend Füße bei y = 0 */
/* Flügelunterseite kühler: im warmen Licht von unten wird helles Weiß und Grau sonst beige. schwingeRoh: ohne das, für das 3D-Modell mit eigenem Licht */
Vogel.kuehl ??= (...ids) => { for (const id of ids) { const a = ARTEN[id], f = a.schwingeRoh = a.schwinge, k = c => typeof c === "function" ? (t, q) => k(c(t, q)) : F(c).map((x, i) => Math.min(1, x * [.95, .99, 1.06][i])); a.schwinge = function (...q) { const r = f.apply(this, q); return q[3] === "u" ? { ...r, c: k(r.c), ...(r.saum ? { saum: [k(r.saum[0]), r.saum[1]] } : {}) } : r; }; } };
/* Möwen: das Rohr der Vorderkante (n 4) ist von unten zu sehen und dort hell, sonst steht ein dunkler Balken im Flügel */
Vogel.moewenkante ??= (...ids) => { for (const id of ids) { const a = ARTEN[id], f = a.schwinge; a.schwinge = function (g, i, n, s) { return g === "KD" && n === 4 && s === "o" ? { c: "#dfe1e2" } : f.call(this, g, i, n, s); }; } };
/* Seeschwalben: Armflügel etwas tiefer, innere Handschwingen kürzer, sonst springt der Hinterrand am Handgelenk vor. m wie im Blatt der Art */
Vogel.seeschwinge ??= (id, m) => { const o = ARTEN[id].offen; o.tiefe = 10.2 * m; o.hs = [31, 30, 26.4, 22.4, 18.8, 15.6, 13.2, 11.6, 10.8, 10.4].map(v => v * m); };
art("lachmoewe", {
  name: "Lachmöwe", latein: "Chroicocephalus ridibundus", laenge: 38, groesse: 54, nah: 5.6, wasser: true, sitzt: true, linie: 10,
  kette: [[-11, 12.6, 1.2, 1.2], [-8, 12.2, 2.7, 1.15], [-3.5, 11.8, 4.1, 1.1], [1.5, 12, 4.8, 1.05], [6, 13.6, 4.2, 1.02], [8.2, 17, 3.0, 1], [8.8, 20, 2.45, .98], [10.2, 22, 2.55, .92]],
  halsAb: 4.3, kopfAb: 6.2,
  plus: [[11.6, 21.7, 0, 1.7, 1.7, 1.4, 1]],
  schnabel: { ort: [1.14, -.20], winkel: -10, laenge: 3.4, unter: .95, form: [[0, .5, -.42, .36, -.08], [.4, .38, -.34, .27, -.05], [.68, .34, -.34, .2, -.03], [.88, .16, -.22, .12, -.05], [1, -.1, -.16, .03, -.12]], farbe: (t) => ({ c: M("#7c2420", "#4f1a18", weich(.5, 1, t)), glanz: .3 }) },
  auge: { ort: [.52, .16], r: .13, farbe: "#22150f", ring: "#15100e" },
  bein: { ort: [-.2, 8.8, 1.8], lauf: 4.4, dicke: .3, zehe: 3.3, farbe: "#a03a2e", schwimm: true, fuss: [.8, 0], neig: 8 },
  feder: { kopf: .55, rumpf: 1.5 },
  kapuze(kx, ky, w) {
    if (linie([[.40, .37], [.60, .39]], kx, ky, .045) > .5 || linie([[.33, .02], [.44, -.07], [.62, -.08]], kx, ky, .045) > .5) return "#d9d5cd";
    if (kx + ky * .18 > -.62 + w * .12 && ky > -1.2 - kx * .15 + w * .07) return M("#3a2720", "#4b342a", w);
  },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.12) : c;
    if (s > .74) { const c = this.kapuze(kx, ky, w); if (c) return c === "#d9d5cd" ? { c, b: .5, l: .38, heb: .15 } : { c, b: .36, l: 1.1 }; }
    if (x < 3.5 && v > .5 && x > -7) return { c: M("#a7afb5", "#b0b8bd", w), b: .4, l: 1.1 };
    return { c: dicht(M("#ebeae6", "#e3e2de", w)), b: .36, l: 1.15, heb: x < -5 && v > -.2 ? 0 : .07 };
  },
  schwinge(g, i, n, seite) {
    const grau = { c: M("#a6aeb4", "#aeb6bb", i % 3 / 3), saum: ["#bfc5c9", .08] };
    if (g === "ST") return { c: "#eae9e5", saum: ["#d6d5d1", .07] };
    if (seite === "u") return g === "HS" ? { c: i < 3 ? (t) => t > .86 ? "#26272a" : "#dcdcd8" : (t) => t > .9 ? "#2b2c2f" : "#7d8287" } : g === "AS" ? { c: "#b9bdbf", saum: ["#a5a9ab", .06] } : { c: "#d5d7d7", saum: ["#c3c6c7", .08] };
    if (g === "HS" && n === 7) return { c: (t, q) => t > .56 ? (t > .965 && i > 0 ? "#dddcd8" : "#1c1d20") : "#c7cacb" };
    if (g === "HS") return i < 4 ? { c: (t, q) => t > .86 ? "#1f2023" : i === 0 && q < -.6 ? "#2b2c2f" : "#e6e5e1", saum: ["#c5c6c4", .05] } : { c: (t) => t > .88 && i < 8 ? "#232427" : M("#ccd0d2", "#aab2b8", (i - 4) / 4) };
    if (g === "HD") return i < 5 ? { c: "#e2e2de" } : grau;
    if (g === "TF") return { c: "#a4acb2", saum: ["#d9dad8", .10] };
    return grau;
  },
  fluegel: { schulter: [7, 14.6], spitze: [-20, 14.6], hoehe: 6.7, flanke: .1, bogen: .045, schulterfedern: 1, schirm: .70, ende: .16, dicke: .024 },
  offen: { ort: [4.6, 15, 2.8], arm: 14, hand: 7.4, hs: [28, 28, 26, 23.4, 20.6, 18, 15.8, 14.2, 13.2, 12.8], breite: 2.1, tiefe: 12.8, nAS: 16, winkel: [6, 86, 1.15] },
  schwanz: { ort: [-9.8, 12.6], n: 12, laengen: [9.6, 9.6, 9.6, 9.4, 9.2], breite: 2.3, dach: .4, ruhe: 6, winkel: 2 },
  gleiten: { arm: 14, hand: -16, pfeil: -8, pfeilHand: 20, biegung: .02 },
  schlag: { amp: 38, hub: 10, falte: 28 },
  haltungen: {
    ruhe: { beine: false },
    sitz: { kette: [[-10.6, 8.6], [-7.8, 9.2], [-3.5, 10.4], [1.2, 12.2], [5.4, 14.8], [7.5, 18.4], [8, 21.4], [9.5, 23.4]] },
    picken: { kette: [[-10.4, 12.8], [-7.6, 12.6], [-3.2, 12.2], [1.6, 12, 4.6], [6, 12.8, 4], [9.4, 11.6, 3], [12, 8.8, 2.5], [13.8, 6.8]], kopf: -56 },
    schlaf: { beine: false, kette: [[], [], [], [], [], [7.8, 16], [7.6, 17.4, 2.7], [8.6, 19]], gier: 166, nick: -22 },
    flug: { kette: [[-10.6, 14.4], [-7.6, 14.4, 2.3], [-3, 14.4, 3.5], [2, 14.6, 4], [6.4, 15.2, 3.5], [9.4, 16, 2.8], [11.8, 16.6, 2.4], [14.2, 17.2]], kopf: -14, beine: false, faecher: 26 },
  },
});
art("lachmoewe-winter", { ...ARTEN.lachmoewe, name: "Lachmöwe im Winter",
  kapuze(kx, ky, w) { if (oval(-.34, -.10, .19, .25, kx, ky, .2) > .5) return M("#3a3532", "#54504d", w); if (oval(.60, .34, .18, .16, kx, ky, .3) > .5) return M("#c4c1bc", "#aaa7a3", w); if (linie([[-.3, .1], [-.15, .8], [-.1, 1.1]], kx, ky, .16) > .5 && w > .35) return "#c3c2bf"; },
  schnabel: { ...ARTEN.lachmoewe.schnabel, farbe: (t) => ({ c: M("#b5402f", "#2a1a18", weich(.66, .84, t)), glanz: .3 }) },
  bein: { ...ARTEN.lachmoewe.bein, farbe: "#b04632" } });
Vogel.kuehl("lachmoewe", "lachmoewe-winter");
