/* Flussuferläufer: wippt beim Suchen fast ständig mit dem Hinterteil */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'laeufer', { hoch: .2 }); r.d3.wesen.wippen = 1; r.d3.wesen.gewichte = { schreiten: 4, picken: 3, lauern: 0, wippen: 3 }; return r; };
