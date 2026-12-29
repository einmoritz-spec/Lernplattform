/* Wippen mit dem Hinterteil fehlt noch im gemeinsamen Verhalten; wesen.wippen ist schon gesetzt */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'laeufer', { hoch: .2 }); r.d3.wesen.wippen = 1; r.d3.wesen.gewichte = { schreiten: 4, picken: 3, lauern: 0, wippen: 4 }; return r; };
