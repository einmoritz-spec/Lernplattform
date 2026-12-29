/* Sitzt nie. Die Werkstatt kennt keinen angelegten Flügel, ohne den baut gross.js gar keine Flügel: hier ein langer, schmaler.
   Offen: die Handschwingen weit nach hinten gezogen (Sichel). Stummelbeine verschwinden im Bauch. Nur fliegen */
module.exports = alt => ({
  fluegel: { schulter: [2.6, 5.9], spitze: [-10.5, 4.9], hoehe: 2.1, bogen: .03, schulterfedern: .7, schirm: .5, ende: .12 },
  offen: { ...alt.offen, winkel: [36, 88, 1.3] },
  bein: { ort: [-.4, 4.3, .5], lauf: .25, dicke: .08, zehe: .25, farbe: "#2a2522", fuss: [-.3, 3.6] },
  d3: { schlag: 8, gleiten: .55, wesen: { flugfaecher: .15, vform: .02, gewichte: { fliegen: 1, schauen: 0, schreiten: 0, picken: 0, lauern: 0, putzen: 0, schlafen: 0, schuetteln: 0, strecken: 0, rufen: 0 } } },
});
