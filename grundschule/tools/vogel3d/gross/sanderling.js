/* rennt vor den Wellen her. Große Decken angelegt wie die übrigen, standen als grauer Klotz; im Sommer fein gestrichelt statt grob gefleckt */
module.exports = (alt, kleid) => { const r = require('./_watvoegel')(alt, 'laeufer'), f = r.schwinge, rost = { c: "#83593d", muster: ["#3f2c1e", 1, .22], saum: ["#c9b091", .1] };
  r.schwinge = (g, i, n, seite) => seite === "u" || ["HS", "HD", "ST"].includes(g) ? f(g, i, n, seite) : !kleid ? rost : g === "GD" || g === "AS" ? f("MD", i % 9, 9, seite) : f(g, i, n, seite);
  r.d3 = { wesen: { ...r.d3.wesen, schrittdauer: .09, schritt: .55, gewichte: { schreiten: 6, picken: 3, lauern: 0 } } }; return r; };
