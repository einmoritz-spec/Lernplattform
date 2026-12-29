/* heimlich und bedächtig. Angelegt marmoriert wie Falllaub statt breiter Querbalken, die als dunkle Zackenflecken standen */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'steher'), f = r.schwinge;
  r.schwinge = (g, i, n, seite) => seite !== "u" && !["HS", "HD", "ST"].includes(g) ? { c: "#765238", muster: ["#3f2a19", 1, .26], saum: ["#c3a070", .1] } : f(g, i, n, seite);
  r.d3.wesen = { ...r.d3.wesen, schrittdauer: .38, gewichte: { picken: 2, schreiten: 2, lauern: 0, schlafen: 2, rufen: .1 } }; return r; };
