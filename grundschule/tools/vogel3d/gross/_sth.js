/* Spechte, Tauben, Hühner: gemeinsame Helfer. Die Werkstatt färbt jede Flügelfeder für sich, angelegt wurden daraus harte, zerhackte Flecken.
   `fluegel` färbt stattdessen nach dem Ort auf dem angelegten Flügel (u: 0 Bug .. 1 Spitze, v: 0 Unterrand .. 1 Rücken), so läuft ein Feld über alle Federn durch.
   Die Federlagen sind die aus gross.js, `zu(u0, v0, u1, v1, Breite)`. */
"use strict";
const mi = (a, b, t) => a + (b - a) * t;
function lage(A, g, i, n) {
  const W = A.fluegel, T = W.schirm ?? .74, ds = W.schulterfedern ?? 1, uAS = W.armEnde ?? .62, f = i / Math.max(1, n - 1), f8 = i / 8;
  switch (g) {
    case "HS": return [.42 - f * .04, .16 + f * .25, mi(1, uAS + .06, Math.pow(f, .85)), .42 + f * .14, .11];
    case "AS": return [.26 + f * .05, .08 + f * .52, mi(uAS - .06, uAS + .02, f), .1 + f * .55, .115];
    case "TF": return [.26 + i / 3 * .02, .62 + i / 3 * .16, mi(T, T - .17, i / 3), .52 + i / 3 * .34, .145];
    case "HD": return [.24 + f * .02, .10 + f * .16, .52 - f * .06, .16 + f * .22, .08];
    case "GD": return [.15 + f8 * .03, .06 + f8 * .66, mi(.40, .47, f8) + (W.gd ?? 0), .06 + f8 * .72, .10];
    case "MD": return [.08 + f8 * .02, .08 + f8 * .72, mi(.28, .335, f8), .08 + f8 * .76, .095];
    case "KD": { const r = Math.floor(i / 8), q = (i % 8 + .5) / 8, u = .06 + r * .05; return [u - .09, .08 + q * .78, u + .05, .08 + q * .82, .085]; }
    case "SF": { const r = Math.floor(i / 6), q = (i % 6 + r * .3) / 6, u = .04 + q * .30 * Math.min(1.2, ds); return [u, 1.12 - r * .05, u + (.17 + .11 * q) * (.6 + .5 * ds), mi(1.02, .98 - .34 * ds, r / 2) - q * .10, .10 + .02 * ds]; }
  }
  return null;
}
/* fn(u, v, g, i) -> Farbe (oder null = Farbe der Werkstatt); extra: Saum und Muster für alle Federn */
const fluegel = (alt, fn, extra = {}) => function (g, i, n, seite) {
  const o0 = alt.schwinge.call(this, g, i, n, seite), z = seite !== "u" && lage(this, g, i, n); if (!z) return o0; const o = o0?.c ? o0 : { c: o0 };
  return { glanz: o.glanz, ...extra, c: (t, q) => fn(mi(z[0], z[2], t), mi(z[1], z[3], t) - q * z[4] / 2, g, i) ?? (typeof o.c === "function" ? o.c(t, q) : o.c) };
};

/* Spechte: der Schwanz ist steif und stützt am Stamm. Flach gezeichnet war er von der Seite ein Strich, deshalb gewölbt, breiter, etwas kürzer
   und am Ansatz von Schwanzdecken umschlossen. */
function specht(alt, kurz = .9) {
  const s = alt.schwanz, k = alt.kette[0], r = alt.kette[1][2];
  return {
    auge: { ...alt.auge, r: alt.auge.r * 1.22 },
    schwanz: { ...s, laengen: s.laengen.map(l => l * kurz), breite: s.breite * 1.35, dach: .75, ruhe: 8 },
    plus: [...(alt.plus || []), [k[0] - r * .15, k[1] + r * .02, 0, r * 1.05, r * .42, r * .55, r * .7]],
  };
}
/* Grün- und Grauspecht: olivgrüner Flügel in einem Ton, nur die Handschwingen dunkel mit hellen Querflecken */
const gruenFluegel = (alt, X) => fluegel(alt, (u, v, g) => {
  const gruen = X.M("#616b2b", "#727b37", X.weich(.3, .9, v));
  if (g === "HS") return u > .52 && Math.sin(u * 46) > .45 ? "#b9b79c" : X.M(gruen, "#3a382c", X.weich(.45, .62, u));
  return X.M(gruen, "#4b4a2e", X.weich(.55, .72, u) * X.weich(.62, .4, v));
});
module.exports = { fluegel, specht, gruenFluegel };
