/* Blässhuhn: Schwimmlappen, Kopfnicken beim Schwimmen, kurze Tauchgänge */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.d3(alt, { lappen: 1, wesen: { kopfruck: .2, gewichte: { tauchen: 2.5, gruendeln: .6, picken: 2.5, schwimmen: 5, schwanzwackeln: .4, rufen: 1 } } }) });
