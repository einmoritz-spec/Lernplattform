"use strict";
const { greif } = require("./_greife-eulen.js");
/* Bartgeier: heller Kopf auf dickem Federhals, schwarze Maske und Bart, gelbes Auge im roten Ring, kein Überaugenwulst wie beim Adler. Segelt fast ohne Schlag mit flachen Flügeln.
   Die Fassung "flug" ist schon gestreckt gebaut: Aus der aufrechten Haltung gebogen, rissen die weiten Federhosen im Flug eine Kerbe in den Bauch */
module.exports = (alt, kleid, H) => {
  const luft = kleid.includes("flug"), B = [1.1, 1.08, 1.08, 1.06, 1.03, .98, .92];
  const g = greif(alt, H, { ton: .35, breit: 1.04, gross: 1, hals: 1, kehle: 0, schultern: 1.02, wulst: 0, vor: .12, iris: "#edd48c", ring: "#d8301a", pupille: .34, lid: .74, neig: -.10, lidfarbe: "#1a1a1d", spreite: { knick: [.05, 7] }, d3: { schlag: 2, gleiten: .85 }, wesen: { vform: .02, flugfaecher: .5, gewichte: { kopfwippen: 0, rufen: .3, schreiten: .5, picken: .4 } } });
  /* Der Kopf bleibt so, wie das Werkstattblatt ihn nach Fotos formt, auch die Farben kommen unverändert von dort */
  /* der angelegte Flügel liegt flach an: hoch und breit stand der ferne Flügel als Stufe über dem Rücken */
  const aus = { ...g, plus: alt.plus, farbe: alt.farbe, schwinge: alt.schwinge, fluegel: { ...g.fluegel, hoehe: 18, aussen: 2.5, bogen: .02, schulterfedern: .85 } };
  if (!luft) return aus;
  const F = alt.haltungen.flug, r = [3.2, ...F.kette.slice(1, 6).map(k => k[2]), alt.kette[6][2]], K = F.kette.map((k, i) => [k[0], k[1], r[i], B[i]]), k = K[6];
  return { ...aus, kette: K, plus: alt.plus.map(p => [p[0] - alt.kette[6][0] + k[0], p[1] - alt.kette[6][1] + k[1], ...p.slice(2)]),
    schwanz: { ...alt.schwanz, ort: [-29.6, 38.7], winkel: 1 }, fluegel: { ...g.fluegel, ...alt.fluegel, schulter: [11, 44], spitze: [-66, 37], hoehe: 20 },
    bein: { ...alt.bein, ort: [-13, 34.5, 3.4], fuss: [-17, 27], lauf: 2, hose: 4 },
    haltungen: { ruhe: {}, flug: { ...F, schwanz: 0 } } };
};
module.exports.fassungen = { flug: "" };
