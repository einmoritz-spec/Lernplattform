const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  /* lange schwarz-weiß gestreifte Schulterfedern, Schnabelseiten hell blaugrau */
  const schwinge = E.schulter(alt, X, "#8c8c8c", E.streif("#1c1c1e", "#d8d8d4", .5), E.streif("#141416", "#efede6", .45));
  const f = E.form(alt, X, { weib: !!kleid, m: .95, hoch: .9, lang: 1.08, heck: 1.5, zart: .35, kopf: [17.2, 21.4, 3.5], hals: [2.9, 2.5], schnabel: .92, schwanz: { winkel: -14 }, ...(erpel ? { schwinge } : {}), fluegel: { flanke: .5, schulterfedern: 1.25 } });
  if (erpel) { const alt0 = f.schnabel.farbe; f.schnabel.farbe = (t, h, z, ob) => ob && Math.abs(z) > .42 && t < .9 ? { c: "#93a9b8", glanz: .4 } : alt0(t, h, z, ob); }
  return f;
};
