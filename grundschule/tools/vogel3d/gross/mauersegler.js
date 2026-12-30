/* Sitzt nie. Die Werkstatt kennt keinen angelegten Flügel, ohne den baut gross.js gar keine Flügel: hier ein langer, schmaler.
   Offen: glatte Sichel. Viele schmale Handschwingen, deren Spitzen alle auf einer hohlen Hinterkante liegen; die Länge jeder Feder folgt daraus */
const ARM = 1.15, HAND = 3.1, TIEFE = 2.9, WINKEL = [31, 88, 1.35], N = 28, G = Math.PI / 180;
const hs = [...Array(N)].map((_, i) => {
  const f = i / (N - 1), y0 = ARM + HAND * (1 + (.04 - 1) * Math.pow(f, .8)), w = (WINKEL[0] + (WINKEL[1] - WINKEL[0]) * Math.pow(f, WINKEL[2])) * G;
  const Y = 16.2, X = 8.2, kante = y => TIEFE + (X - TIEFE) * Math.pow(Math.max(0, (y - ARM) / (Y - ARM)), 2.1);
  let l = 1; while (l < 14.4 && l * Math.sin(w) < kante(y0 + l * Math.cos(w))) l += .02;
  return l + 1.6 * Math.exp(-i * .45); /* die äußersten bilden die scharfe Spitze */
});
module.exports = (alt, kleid, X) => ({
  /* schlanke Zigarre: dünner als in der Werkstatt, Kopf ohne Absatz */
  kette: [[-5.4, 4.55, .4, 1.1], [-3.8, 4.65, .85, 1.12], [-1.6, 4.8, 1.28, 1.12], [.8, 4.98, 1.46, 1.1], [2.8, 5.15, 1.38, 1.08], [4.2, 5.28, 1.22, 1.06], [5, 5.34, 1.1, 1.06]],
  plus: [[5.6, 5.2, 0, .8, .55, .75, .6]],
  fluegel: { schulter: [2.6, 5.9], spitze: [-10.5, 4.9], hoehe: 2.1, bogen: .03, schulterfedern: 0, schirm: .5, ende: .12 },
  offen: { ...alt.offen, ort: [2.3, 5.2, 1.5], arm: ARM, hand: HAND, hs, tiefe: TIEFE, breite: .8, winkel: WINKEL, nAS: 12 },
  schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge.call(this, g, i, n, seite); return g === "HS" ? { c: X.M("#29231f", "#352e29", i / n), glanz: .3 } : g === "ST" ? { c: "#2f2925" } : { c: "#352e29" }; },
  bein: { ort: [-.4, 4.3, .5], lauf: .25, dicke: .08, zehe: .25, farbe: "#2a2522", fuss: [-.3, 3.6] },
  d3: { schlag: 8, gleiten: .55, wesen: { flugfaecher: .15, vform: .02, gewichte: { fliegen: 1, schauen: 0, schreiten: 0, picken: 0, lauern: 0, putzen: 0, schlafen: 0, schuetteln: 0, strecken: 0, rufen: 0 } } },
});
