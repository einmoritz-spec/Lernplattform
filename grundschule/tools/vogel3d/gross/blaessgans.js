const E = require("./_enten-gaense.js");
/* Bauchbinden schmaler und nur unten, sonst zwei schwarze Flecken an der Flanke */
module.exports = (alt, kleid, X) => ({ ...E.gans(alt), farbe(p) { const c = alt.farbe.call(this, p); if (!(p.s < .6 && p.v < .1 && p.x > -8 && p.x < 10 && p.y < 23)) return c;
  return p.y < 18.5 && Math.sin(p.x * 1.6 + Math.sin(p.y * .9) * 1.6 + p.w * 2) > .45 ? { c: "#2e2825", b: .5 } : { c: X.M("#9d9183", "#ab9f90", p.w), saum: ["#bbae9f", .08] }; } });
