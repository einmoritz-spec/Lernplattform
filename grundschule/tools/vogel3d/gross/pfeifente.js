const E = require("./_enten-gaense.js");
module.exports = alt => ({ ...E.kopf(alt), fluegel: E.fluegel(alt), schwinge: E.ruecken(alt), schwanz: E.schwanz(alt), d3: { wesen: E.WESEN } });
