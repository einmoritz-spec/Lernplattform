/* schreitet und stochert; stehend ist die weiße Flügelbinde nur ein schmaler Streif, im Flug bleibt sie */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'steher'), f = r.schwinge;
  r.schwinge = (g, i, n, seite) => seite !== "u" && (g === "AS" || g === "GD") ? { c: t => t > (g === "AS" ? .45 : .72) ? "#e6e4de" : "#201f20" } : f(g, i, n, seite);
  return r; };
