/* trippelt und stochert rasch. Große Decken angelegt in der Deckenfarbe statt als grauer Klotz */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'laeufer'), f = r.schwinge;
  r.schwinge = (g, i, n, seite) => seite !== "u" && (g === "GD" || g === "AS") ? f("MD", i % 9, 9, seite) : f(g, i, n, seite);
  return r; };
