const G = require("./_gaense-taucher.js");
/* gerader, aufrechter Hals, keilförmiger Kopf, flacherer Rücken; trompetet häufig */
module.exports = (alt, kleid, X) => { const S = G.schwan(alt, X, { gerade: 1, warm: "#ebe5d8" }); S.fluegel.bogen = .045; S.d3.schlag = 2.9; S.d3.wesen.gewichte = { ...S.d3.wesen.gewichte, rufen: 1.4 }; return S; };
