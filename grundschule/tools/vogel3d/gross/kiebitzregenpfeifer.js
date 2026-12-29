/* Regenpfeifer: Spurt, stehen, schauen. Armschwingen und große Decken gefleckt, standen als glatter grauer Klotz mit Zackenrand da */
module.exports = (alt, kleid) => { const r = require('./_watvoegel')(alt, 'regenpfeifer'), f = r.schwinge;
  const deck = kleid === "winter" ? { c: "#8f8982", muster: ["#655f59", 1, .16], saum: ["#c9c5bd", .1] } : { c: "#b9b9b6", muster: ["#4a4a4c", 1, .2], saum: ["#e6e5e1", .1] };
  r.schwinge = (g, i, n, seite) => seite !== "u" && !["HS", "HD", "ST", "AS"].includes(g) ? deck : f(g, i, n, seite);
  return r; };
