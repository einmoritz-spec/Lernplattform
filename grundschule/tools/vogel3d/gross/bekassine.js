/* stochert im Schlamm wie eine Nähmaschine, sonst still */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'laeufer'); r.d3.wesen = { ...r.d3.wesen, schrittdauer: .26, picktempo: 3.2, gewichte: { picken: 5, schreiten: 2, lauern: 0, strecken: .3 } }; return r; };
