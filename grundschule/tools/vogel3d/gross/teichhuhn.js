/* Teichhuhn: nickt und zuckt ständig mit dem Schwanz, taucht selten, keine Schwimmlappen */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.d3(alt, { wesen: { kopfruck: .26, gewichte: { tauchen: .2, gruendeln: 0, picken: 3, schwimmen: 5, schwanzwackeln: 3.5 } } }) });
