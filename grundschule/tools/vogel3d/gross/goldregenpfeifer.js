/* Regenpfeifer: Spurt, stehen, schauen. Der angelegte Flügel fein gesprenkelt statt in dunklen Blöcken mit Zackenrand */
module.exports = alt => { const r = require('./_watvoegel')(alt, 'regenpfeifer'), f = r.schwinge, gold = { c: "#927d46", muster: ["#4a3e26", 1, .2], saum: ["#c4aa62", .1] };
  r.schwinge = (g, i, n, seite) => seite !== "u" && !["HS", "HD", "ST"].includes(g) ? gold : f(g, i, n, seite);
  return r; };
