/* Haubentaucher im Schlichtkleid (Oktober bis Januar): ohne Backenbart, Haube nur ein kurzer Ansatz, Gesicht und Vorderhals weiß, Schnabel rosa */
kleid("haubentaucher", "winter", "Schlichtkleid", a => ({
  plus: [a.plus[0], [9.0, 21.9, .4, 1.4, .7, .6, .8]], strich: undefined,
  schnabel: { ...a.schnabel, farbe: (t, h) => h > .78 && t < .75 ? "#6a5049" : M("#b98078", "#c9b3a8", weich(.4, 1, t)) },
  farbe: uebermalt(a, (p, r) => {
    const { s, kx, ky, w, x, y, v } = p, weiss = { c: deckend(M("#f1efea", "#e6e3dc", w)), l: .95, heb: .06 }, dunkel = { c: M("#2f2723", "#40352f", w), l: .9, b: .36 };
    if (s > .76) { if (ky > .46 + .10 * kx || kx < -.95 && ky > -1.6 || kx > .80 && Math.abs(ky - .16) < .09) return dunkel; return kx < -.55 && ky < .1 ? { ...weiss, c: deckend(M(M("#e6e0d6", "#d9d1c5", w), "#a08f80", weich(-.6, -1, kx) * .5)) } : weiss; }
    if (s < .54 && y > 1.2 && y < 3.6 && v < .5) return getoent(r, "#8d8078", .45); return r;
  }) }));
