const G = require("./_gaense-taucher.js");
/* Basstölpel nach Fotos: runder, hoher Kopf auf dickem Hals, langer Dolchschnabel aus schwarzer Gesichtshaut, helles Auge dicht am Schnabel.
   Steht aufrecht wie am Brutfelsen, die Fassung "wasser" schwimmt, "flug" ist schon gestreckt gebaut, damit Hals und Nacken in der Luft glatt sind. Kopf, Farben und Flug sind in beiden gleich */
const FLUG = [[-26, 32.4, 2], [-18, 32.2, 4.8], [-8, 32, 7.2], [2, 32.2, 8.3], [9.4, 32.7, 8], [16, 33.6, 6.8], [22, 34.7, 5.5], [27, 35.5, 4.9], [31, 35.8, 4.9], [34.6, 35.4, 5.2]];
module.exports = (alt, kleid, X) => { const { M } = X, weiss = ["#f6f4e2", "#efeddb"], nass = kleid.includes("wasser"), luft = kleid.includes("flug"), klar = "#1f2226";
  const kopf = [5.2, .97], K = luft ? FLUG.map((p, i) => [...p, [1.2, 1.15, 1.1, 1.06, 1.03, 1, 1, 1, .98, .97][i]]) : nass
    ? [[-26, 29, 2, 1.2], [-18, 28, 5.2, 1.15], [-8, 27.2, 8, 1.1], [2, 27, 9.4, 1.06], [9.4, 28.8, 9, 1.03], [14, 33.6, 7.2, 1], [15.4, 39.4, 5.6, 1], [15, 44.4, 4.9, 1], [15.4, 48.4, 4.9, .98], [17.4, 51.2, ...kopf]]
    : [[-24.5, 9.4, 2.2, 1.2], [-17, 11.8, 5, 1.15], [-8.6, 15, 7.8, 1.1], [-.6, 18.8, 9.5, 1.06], [4.6, 23.2, 9.3, 1.04], [8.2, 29, 7.2, 1], [8.4, 34, 5.6, 1], [7.2, 38, 4.9, 1], [7.0, 41, 4.9, .98], [8.6, 43.6, ...kopf]];
  const H = K[9], um = (dx, dy, ...r) => [H[0] + dx, H[1] + dy, 0, ...r];
  const kipp = 27 * Math.PI / 180, dreh = (x, y) => luft ? [x, y + 5] : nass ? [x, y] : [K[3][0] + (x - 2) * Math.cos(kipp) - (y - 27) * Math.sin(kipp), K[3][1] + (x - 2) * Math.sin(kipp) + (y - 27) * Math.cos(kipp)];
  const mulde = G.mulde(8.6, -7, 31.6).map(p => [...dreh(p[0], p[1]), ...p.slice(2)]);
  return {
  kette: K, halsAb: 5.2, kopfAb: 8.2, wasser: nass, linie: nass ? 21.5 : undefined,
  /* Wangen laufen schmal zum Schnabel zu, von vorn sitzen die Augen dadurch neben der Schnabelwurzel */
  plus: [um(3.4, -.5, 3.4, 3.2, 3.0, 2.4), um(1.9, 1.5, 3.0, 3.0, 2.8, 2), /* Mulde unter der Braue */ [H[0] + 4.9, H[1] + .6, 4.7, 2.6, 1.5, 1.9, 1, true], ...mulde],
  /* Die Wurzel steckt tief im Kopf und schaut als schwarzer Keil um Auge und Mundwinkel heraus, so bleibt ihr Rand glatt */
  schnabel: { ...alt.schnabel, ort: [.30, -.02], winkel: -6, laenge: 15.6, nase: false,
    form: [[0, -.2, -1.5, 4.75, -.95], [.16, 1.35, -1.15, 3.8, -.5], [.24, 2.05, -1.75, 3.2, -.38], [.29, 2.2, -2.0, 2.6, -.3], [.35, 2.15, -2.0, 1.65, -.25], [.5, 1.75, -1.65, 1.2, -.2], [.75, 1.05, -1.05, .72, -.2], [.92, .4, -.75, .33, -.25], [1, -.45, -.7, .05, -.55]],
    farbe: (t, h, z, ob) => t < .29 ? klar : ob && t < .72 && Math.abs(h - .72) < .03 ? "#3a4148" : { c: M("#94a5b3", "#bcc8cf", t), glanz: .4 } },
  auge: { ...alt.auge, ort: [.86, .22], r: .135, vor: .35, farbe: "#d3e4e6", ring: "#2f93b0", pupille: .40, lid: { oben: .52, neig: .30, farbe: "#23272b" } },
  farbe(p) { p = G.gerade(p, this.kette); const { s, kx, ky, w } = p;
    if (s > .5) { const o = G.auf(.50, .80, s + (w - .5) * .05) * (1 - .45 * G.auf(.2, 1.1, kx) - .5 * G.auf(-.1, -1.2, ky) * G.auf(-.9, .3, kx)); return { c: M(M(...weiss, w), M("#dfae62", "#e6bd7c", w), o), b: .4, l: kx > .3 && s > .84 ? .5 : 1, heb: 0 }; }
    return { c: M(...weiss, w), saum: ["#ddd8c8", .08], b: .5 }; },
  /* schwarz sind Handschwingen und Handdecken, alles andere warmes Weiß wie am Körper */
  schwinge(g, i, n, seite) { return g === "HS" ? { c: seite === "u" ? "#3a3836" : "#1d1c1e", saum: ["#3a393b", .08] } : g === "HD" ? { c: "#201f21", saum: ["#3a393b", .1] } : seite === "u" ? { c: "#ffffff" } : { c: M(...weiss, i % 3 / 2), saum: ["#ddd8c8", .12] }; },
  fluegel: { ...alt.fluegel, schulter: dreh(12.5, 32), spitze: luft ? [-44, 35] : nass ? [-43, 31] : [-37, 5.2], hoehe: 13.5, schulterfedern: 1.2, schirm: .8, ende: .13, gd: .05, hd: .004 },
  offen: { ...alt.offen, ort: [7, 33, 6], arm: 45, hand: 23, hs: [52, 49.5, 45, 40, 34.5, 30.5, 27, 24, 21.5, 19.5], breite: 3.7, tiefe: 14.8, innen: 1.12, winkel: [5, 84, 1.75], knick: [.15, 20] },
  schwanz: { ...alt.schwanz, ort: luft ? [-23.4, 32.6] : nass ? [-23, 29] : [-22, 10.4], winkel: luft ? 2 : nass ? -1 : 20, breite: 3.2, dach: .5, ruhe: 5, laengen: [24, 20.5, 17, 14, 11.5, 9.5] },
  bein: { ...alt.bein, linie: "#a9c94a", ...(luft ? { ort: [-7, 25.6, 4], fuss: [-6, 15], lauf: 5.4 } : nass ? {} : { ort: [-1.5, 10, 4.2], fuss: [0, 0], lauf: 5.4 }), farbe: "#33383a" },
  haltungen: { ruhe: nass ? { beine: false } : {},
    /* Hals gereckt */ sitz: { kette: K.map((p, i) => i > 5 ? [p[0] - .3 * (i - 5), p[1] + 1.1 * (i - 5)] : []) },
    /* nach unten schauen, der Schnabel reicht bis kurz vor die Füße */ picken: { beine: !nass, kette: K.map((p, i) => i > 4 ? [p[0] + [.8, 3, 5.6, 7.4, 9.4][i - 5], p[1] - [1, 2.6, 4.6, 6.6, 9.4][i - 5]] : []), kopf: -48 },
    /* Schnabel im Rückengefieder */ schlaf: { beine: !nass, kette: K.map((p, i) => i > 5 ? [p[0] - [.2, 1.2, 3, 5.4][i - 6], p[1] - [.6, 1.6, 2.6, 4.4][i - 6]] : []), gier: 160, nick: -16 },
    flug: { beine: false, faecher: 8, kopf: luft ? -9 : -14, kette: FLUG.map((p, i) => luft ? p.slice(0, 3) : [p[0] - [0, .2, .8, 2, 3.4][Math.max(0, i - 5)], p[1] + [0, .8, 2.2, 3.8, 5][Math.max(0, i - 5)], p[2]]) } },
  d3: { ...alt.d3, bau: nass ? "schwimmer" : "steher", schlag: 2.4, gleiten: .6, wesen: { schlank: .06, flugfaecher: .05, gewichte: nass ? { gruendeln: 0, picken: 0, tauchen: 0, schwimmen: 4, fluegelschlagen: .8, schlafen: .6 } : { picken: 0, lauern: 0, schreiten: 1, schauen: 4, putzen: 1.6, strecken: .5, schlafen: .4 } } },
}; };
module.exports.fassungen = { wasser: "", flug: "" };
