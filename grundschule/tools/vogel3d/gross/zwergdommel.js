/* Zwergdommel: Farben stehen im Blatt der Werkstatt, hier Haltung und Verhalten. Sitzend nach Fotos: schlanker Rumpf schräg aufgerichtet,
   sichtbarer Hals in flachem S, kleiner Kopf. Sie lauert still, stößt zu und erstarrt bei Gefahr als Pfahl.
   Die Bewegung „pfahl“ kommt mit der Rohrdommel (PR 297), ohne sie wird das Gewicht übergangen. */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => {
  /* Rumpf schlanker: Halbmesser, Flügel und Farbgrenzen rücken gemeinsam zur Mittellinie */
  const k = .80, M = 12, eng = y => M + (y - M) * k, W = alt.fluegel;
  const schlank = { ...alt, kette: alt.kette.map((p, i) => i >= 1 && i <= 4 ? [p[0], p[1], p[2] * k, p[3]] : p),
    fluegel: { ...W, schulter: [W.schulter[0], eng(W.schulter[1])], spitze: [W.spitze[0], eng(W.spitze[1])], hoehe: W.hoehe * k },
    farbe(p) { return alt.farbe.call(this, p.s < .55 ? { ...p, y: M + (p.y - M) / k } : p); } };
  const g = G.flacher(schlank, -30, { farbe: schlank.farbe, fluegel: {}, schwanz: {} });
  /* Hals und Kopf neu: gestreckter als zuvor, der Kopf sitzt deutlich über den Schultern */
  g.kette.splice(5, 3, [6.3, 17.7, 2.35, .84], [6.9, 20.0, 1.75, .84], [8.5, 21.6, 1.95, .84]);
  g.plus[0] = [9.7, 21.25, 0, 1.55, 1.05, .95, 1];
  return { ...g, offen: { ort: g.offen.ort }, d3: { bau: "steher", schlag: 4.5, gleiten: .1, wesen: { hoch: 34, gewichte: { schauen: 2.6, pfahl: 3, lauern: 3.4, schreiten: 1.4, picken: .3, rufen: 0, putzen: .9, schuetteln: .5, strecken: .3, schlafen: .2 } } } };
};
