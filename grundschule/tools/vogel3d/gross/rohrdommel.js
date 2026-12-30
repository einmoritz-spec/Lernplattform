/* Rohrdommel: Farben und Form stehen im Blatt der Werkstatt, hier nur der flachere Rumpf im Flug und das Verhalten.
   Sie steht lange still, schleicht geduckt, lauert und stößt zu, erstarrt als Pfahl. Rufen nur zur Balz, Februar bis Juni. */
module.exports = () => ({ d3: { bau: "steher", schlag: 2.7, gleiten: .1, wesen: { schlank: .22, schenkel: .95, ruf: 3, ruht: 1, hoch: 76, baumelt: 1, schritt: 1.25, schrittdauer: .6, monate: { dommeln: [2, 3, 4, 5, 6] },
  gewichte: { schauen: 2.4, pfahl: 3, lauern: 3.4, schleichen: 2.4, schreiten: .3, dommeln: 1.3, picken: 0, rufen: 0, putzen: .9, schuetteln: .5, strecken: .3, schlafen: .2 } } } });
