/* Form, Farben und Haltungen stehen vollständig in tools/voegel/arten/kranich.js. Hier das Verhalten (er schreitet, frisst, ruft, fliegt gestreckt mit ruhigen, tiefen Schlägen)
   und die Fassung für die Luft: Sie ist gleich gestreckt gebaut, statt den stehenden Vogel zu verbiegen. Hals schlank, Rumpf wie eine Spindel, keine Schleppe, die Schenkel im Bauchgefieder. */
module.exports = (alt, kleid, H) => {
  const d3 = { bau: "steher", flugschmuck: true, wesen: { schenkel: 1 /* befiederte Schenkel verschwinden im Flug im Bauch */, beinzug: .15, flugschwanz: .12, gewichte: { schreiten: 4.5, picken: 3, lauern: 0, rufen: 1.2 }, schrittdauer: .45, ruf: 4, schnabelruf: .5, gleiten: .3, schlag: 2.2, vform: .08 } };
  if (!/flug$/.test(kleid)) return { d3 };
  const kette = [[-27, 64.2, 2.6, 1.15], [-20, 64.0, 5.4, 1.05], [-10, 63.6, 8.4, .98], [1, 63.6, 9.6, .95], [12, 64.4, 8.6, .95], [21, 65.2, 6.0, .95], [29.5, 65.4, 3.9, .95], [38.5, 65.0, 2.75, .95], [47.5, 64.6, 2.4, .95], [54.6, 64.7, 2.5, .92], [59.6, 65.6, 3.05, .8]], ruhe = {};
  return { kette, plus: [[62.6, 65.0, 0, 3.3, 2.15, 1.95, 1.5]], bein: { ort: [-13, 61, 3], fuss: [-13, 14], hose: 0, flug: [-1.4, -.05] }, schwanz: { ort: [-25, 63.8], winkel: 2, laengen: [15, 15, 14.6, 14, 13] },
    fluegel: { schulter: [15, 67], spitze: [-27, 62], hoehe: 14 }, offen: { ort: [15.5, 67.5, 6] }, zusatz: null,
    haltungen: { ruhe, flug: { kette, kopf: 0, beine: "flug", faecher: 26 } }, schwinge(g, i, n, seite) { return g === "TF" ? { c: t => H.M("#8a8e94", "#4a4c51", H.weich(.6, 1, t)), saum: ["#a3a6aa", .06] } : alt.schwinge(g, i, n, seite); }, d3: { ...d3, wesen: { ...d3.wesen, streck: .995 }, flugschmuck: false, mass: 1.3 /* gleiches Maß wie der stehende Vogel */ } };
};
module.exports.fassungen = { flug: "", "pracht-flug": "pracht" };
