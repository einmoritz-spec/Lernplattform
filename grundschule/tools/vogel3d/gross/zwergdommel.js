/* Zwergdommel: Farben und Form stehen im Blatt der Werkstatt, hier nur das Verhalten. Sie lauert still, stößt zu und erstarrt bei Gefahr als Pfahl.
   Die Bewegung „pfahl“ kommt mit der Rohrdommel (PR 297), ohne sie wird das Gewicht übergangen. */
module.exports = () => ({ d3: { bau: "steher", schlag: 4.5, gleiten: .1, wesen: { hoch: 34, gewichte: { schauen: 2.6, pfahl: 3, lauern: 3.4, schreiten: 1.4, picken: .3, rufen: 0, putzen: .9, schuetteln: .5, strecken: .3, schlafen: .2 } } } });
