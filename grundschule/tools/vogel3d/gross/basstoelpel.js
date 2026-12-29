const G = require("./_gaense-taucher.js");
/* Basstölpel: lange Zigarre mit Spitzschwanz, schlanker Hals, flache Stirn, die gerade in den kräftigen Keilschnabel übergeht. Ocker am Kopf läuft weich in Weiß aus */
module.exports = (alt, kleid, X) => { const { M } = X, weiss = ["#f6f4e2", "#efeddb"]; return {
  kette: [[-26, 29, 2, 1.2], [-18, 28, 5.2, 1.15], [-8, 27, 8, 1.1], [3, 26.6, 9.2, 1.05], [12, 28.6, 7.8, 1.02], [17.5, 34.5, 5.2, 1], [18.8, 41.5, 3.9, 1], [19.2, 48, 3.6, 1], [21, 52.6, 3.8, .95], [24.4, 54.2, 4.1, .86]],
  halsAb: 4.6, kopfAb: 8.2,
  plus: [[28.4, 53.6, 0, 4.0, 2.8, 2.5, 2.2], [22.6, 50.8, 0, 3.2, 2.6, 2.4, 2], ...G.mulde(8.4, -6, 32)],
  schnabel: { ...alt.schnabel, ort: [1.72, -.14], winkel: -9, laenge: 11.5, form: [[0, 2.25, -2.0, 1.75, -.2], [.3, 1.75, -1.55, 1.2, -.15], [.65, 1.05, -1.0, .7, -.1], [.9, .45, -.5, .3, -.1], [1, -.1, -.25, .05, -.15]], farbe: (t, h) => t < .05 ? "#23272b" : "#b3bec6" },
  auge: { ...alt.auge, ort: [.80, .20], r: .165, vor: .3 },
  /* feine schwarze Haut: Strich vom Auge zum Schnabel und rund um die Schnabelwurzel, Rest kurz befiedert */
  farbe(p) { p = G.gerade(p, this.kette); const { s, kx, ky, w } = p;
    if (s > .84 && (kx > 1.50 && ky < .5 || kx > 1.0 && Math.abs(ky - .12) < .085)) return { c: "#23272b", kahl: true, glanz: .15 };
    if (s > .56) { const o = G.auf(.60, .84, s + (w - .5) * .06); return { c: M(M(...weiss, w), M("#dcbf85", "#e4cb98", w), o * .92), b: .4, l: kx > .5 && s > .84 ? .5 : 1, heb: 0 }; }
    return { c: M(...weiss, w), saum: ["#ddd8c8", .08], b: .5 }; },
  /* warmes Weiß wie am Körper, sonst wirkt der Flügel bläulich. Nur die Handschwingen sind schwarz */
  schwinge(g, i, n, seite) { if (g === "HS" && seite !== "u") return { c: "#1d1c1e", saum: ["#3a393b", .08] }; return seite === "u" || g === "HD" ? alt.schwinge(g, i, n, seite) : { c: M(...weiss, i % 3 / 2), saum: ["#ddd8c8", .12] }; },
  fluegel: { ...alt.fluegel, schulter: [13.5, 32.4], spitze: [-45, 31.2], hoehe: 13, schulterfedern: 1.2, schirm: .8, ende: .13, gd: .05 },
  /* lang, schmal und spitz: Handgelenk weit vorn, äußere Handschwingen liegen fast parallel und schließen die Spitze */
  offen: { ...alt.offen, ort: [9, 32.4, 6], arm: 45, hand: 23, hs: [52, 49.5, 45, 40, 34.5, 29.5, 25, 21, 18, 16], breite: 3.7, tiefe: 14.8, innen: 1.12, winkel: [5, 84, 1.75], knick: [.15, 20] },
  schwanz: { ...alt.schwanz, ort: [-23, 29], winkel: -1, breite: 3.4, dach: .5, ruhe: 5, laengen: [27, 23, 18.6, 15, 12, 10] },
  haltungen: { ruhe: { beine: false }, sitz: { kette: [[-25, 20], [-17.4, 21.4], [-8, 24], [2.4, 27.6], [10.6, 32.6], [15.4, 39.6], [16.4, 46.8], [16.6, 53.4], [18.4, 58], [21.8, 59.6]] },
    picken: { beine: false, kette: [[], [], [], [], [12, 28.6], [19, 32.6], [25.4, 33.6], [31, 30.6], [33.6, 26.4], [35, 23]], kopf: -52 },
    schlaf: { beine: false, kette: [[], [], [], [], [], [17, 34], [17, 39], [14, 42], [10, 42.6], [6.4, 41.6]], gier: 164, nick: -20 },
    flug: { beine: false, faecher: 8, kopf: -10, kette: [[-26, 32.4, 2], [-18, 32.2, 4.8], [-8, 32, 7.2], [3, 32.2, 8], [12, 33, 6.8], [19.6, 34, 4.9], [26.4, 35, 3.9], [32.6, 35.9, 3.6], [37.4, 36.6], [41, 36.8]] } },
  d3: { ...alt.d3, schlag: 2.4, gleiten: .6, wesen: { schlank: .06, flugfaecher: .05, gewichte: { gruendeln: 0, picken: 0, tauchen: 0, schwimmen: 4, fluegelschlagen: .8, schlafen: .6 } } },
}; };
