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
/* Unterseite der Schwingen etwas dunkler: angelegt schaut hinten die Innenseite des fernen Flügels hervor und blitzte dort weiß auf */
const dunkler = c => { const h = parseInt(c.slice(1), 16); return "#" + [16, 8, 0].map(s => Math.round((h >> s & 255) * .78).toString(16).padStart(2, "0")).join(""); };
const unten = (alt, o) => { const f = c => typeof c === "string" ? dunkler(c) : typeof c === "function" ? (t, q) => f(c(t, q)) : Array.isArray(c) ? c.map(x => x * .78) : c; if (!o) return o; const x = typeof o === "string" ? { c: o } : { ...o }; x.c = f(x.c); if (x.muster) x.muster = [f(x.muster[0]), ...x.muster.slice(1)]; return x; };
/* fn(u, v, g, i) -> Farbe (oder null = Farbe der Werkstatt); extra: Saum und Muster für alle Federn */
const fluegel = (alt, fn, extra = {}) => function (g, i, n, seite) {
  const o0 = alt.schwinge.call(this, g, i, n, seite), z = seite !== "u" && lage(this, g, i, n); if (!z) return g === "HS" || g === "AS" ? unten(alt, o0) : o0; const o = o0?.c ? o0 : { c: o0 };
  return { glanz: o.glanz, ...extra, c: (t, q) => fn(mi(z[0], z[2], t), mi(z[1], z[3], t) - q * z[4] / 2, g, i, t, q) ?? (typeof o.c === "function" ? o.c(t, q) : o.c) };
};

/* Farbe je Stelle: fn(p) liefert eine Farbe oder nichts, dann gilt die Werkstatt */
const farbe = (alt, fn) => function (p) { const r = fn(p); return r ?? alt.farbe.call(this, p); };
const gross = (P, m) => P.map(p => [p[0] * m, p[1] * m, p[2] * m, p[3] ?? 1]);

/* flache Mulde im Rumpf unter dem angelegten Flügel. Der Flügel richtet sich nicht nach ihr, deshalb drückt dort kein Kleingefieder mehr durch */
function mulde(kette, F, tief = .22, bei = .52) {
  const x = F.schulter[0] + (F.spitze[0] - F.schulter[0]) * bei, y = F.schulter[1] + (F.spitze[1] - F.schulter[1]) * bei, L = Math.hypot(F.spitze[0] - F.schulter[0], F.spitze[1] - F.schulter[1]), i = Math.max(1, kette.findIndex(p => p[0] > x)), a = kette[i - 1], b = kette[i], t = (x - a[0]) / (b[0] - a[0]);
  const [, my, r, zs] = a.map((q, k) => mi(q, b[k], t)), z = zs * Math.sqrt(Math.max(.1 * r * r, r * r - (y - my) ** 2)), d = tief / 1.52 * Math.max(...kette.map(p => p[2])), rz = r * .5;
  return [x, y - F.hoehe * .06, z + rz - d, L * .22, Math.min(F.hoehe * .42, r * .72), rz, d * .8, 1];
}
/* hängt die Mulde an ein fertiges Blatt mit eigener `kette` und eigenem `fluegel` */
const mitMulde = (alt, o, tief, hinten) => ({ ...o, plus: [...(o.plus || alt.plus || []), mulde(o.kette, o.fluegel, tief), ...(hinten ? [mulde(o.kette, o.fluegel, hinten, .72)] : [])] });
/* Kurze Federn im Nacken: beim Picken biegt sich der Hals dort stark, lange Federn stehen dann wie Stacheln ab */
const nackenKurz = (alt, o) => { const f = o.farbe || alt.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .36 || p.s > .84) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .3 }; } }; };
/* Spechte, Gestalt in cm des Buntspechts, `alt` bringt die eigene Größe mit: schlanker Rumpf, der ohne Stufe in den Stützschwanz läuft, schmaler Hals,
   der Flügel deckt die ganze Seite. Der Schwanz ist gewölbt und berührt mit der Spitze gerade die Rinde (y = 0). */
function specht(alt, o = {}) {
  const s = alt.schwanz, m = alt.kette[0][0] / -5.4, kurz = o.kurz ?? .9;
  const kette = gross([[-8.6, .98, .32, 1.5], [-4.7, 1.95, 1.05, 1], [-1.8, 3.1, 1.9, 1], [1, 4.2, 2.2, 1.04], [3.4, 5.3, 2.0, 1], [5.1, 6.2, 1.74, .98], [6.4, 6.95, 1.5, .96]], m), fl = { ...alt.fluegel, schulter: [4 * m, 5.15 * m], spitze: [-8.3 * m, 1.35 * m], hoehe: 4 * m, ende: .2, armEnde: .68, schirm: .68, aussen: .7 * m, bogen: .012 };
  return {
    /* Spechte schlagen schnell: Kleinspecht rund 8, Buntspecht 7 bis 8, Schwarzspecht 4 bis 5 je Sekunde */
    d3: { ...alt.d3, schlag: +Math.min(8.5, 7.5 * Math.pow(23 / alt.laenge, .75)).toFixed(1) },
    kette, fluegel: fl,
    plus: [mulde(kette, fl, .34), gross([[7.2, 6.98, 0, 1]], m)[0].slice(0, 3).concat([1.0 * m, .92 * m, .85 * m, .7 * m]), [-6.4 * m, 1.35 * m, 0, 1.2 * m, .42 * m, .5 * m, .6 * m]],
    auge: { ...alt.auge, r: alt.auge.r * 1.22 },
    bein: { ...alt.bein, hose: alt.bein.hose * .82 },
    schwanz: { ...s, ort: [-5.9 * m, 1.45 * m], winkel: 9, laengen: s.laengen.map(l => l * kurz), breite: s.breite * 1.35, dach: 1.1, ruhe: 8 },
  };
}
/* Grün- und Grauspecht: olivgrüner Flügel in einem Ton, nur die Handschwingen dunkel mit hellen Querflecken */
const gruenFluegel = (alt, X) => fluegel(alt, (u, v, g) => {
  const gruen = X.M("#616b2b", "#727b37", X.weich(.3, .9, v));
  if (g === "HS") return u > .55 && v < .42 && Math.sin(u * 58) > .6 ? "#a3a287" : X.M(gruen, "#3a382c", X.weich(.45, .62, u));
  return X.M(gruen, "#4b4a2e", X.weich(.55, .72, u) * X.weich(.62, .4, v));
});
module.exports = { fluegel, farbe, mitMulde, gross, specht, gruenFluegel, nackenKurz };
