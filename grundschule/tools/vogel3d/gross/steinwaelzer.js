/* dreht Steine um; die einzeln schwarzen Deckfedern standen angelegt als Zackenflecken da */
module.exports = (alt, kleid) => { const r = require('./_watvoegel')(alt, 'laeufer'), f = r.schwinge, dunkel = kleid === "winter" ? "#4d423b" : "#4a342a";
  r.schwinge = (g, i, n, seite) => seite !== "u" && (g === "KD" || g === "MD" || g === "SF" || g === "TF") ? (g === "SF" && i % 3 === 0 || g === "MD" && i < 3 ? { c: dunkel } : f(g, g === "KD" ? 1 : 0, n, seite)) : f(g, i, n, seite);
  r.d3.wesen = { ...r.d3.wesen, schrittdauer: .2, picktempo: 1.8, gewichte: { picken: 5, schreiten: 3.5, lauern: 0 } }; return r; };
