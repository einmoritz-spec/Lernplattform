/* Zwergtaucher im Schlichtkleid: Kappe und Rücken braun, Wange, Hals und Flanken sandfarben, Kehle fast weiß, Schnabel hornfarben ohne gelben Fleck */
kleid("zwergtaucher", "winter", "Schlichtkleid", a => ({
  schnabel: { ...a.schnabel, farbe: (t, h) => h > .72 ? "#4d4038" : M("#b99f7c", "#9a8468", t) },
  farbe: uebermalt(a, (p, r) => {
    const { s, kx, ky, w, x, v } = p;
    if (s > .62) { if (ky > .20 + .12 * kx || kx < -.95 + .10 * ky) return { c: M("#4a3a2e", "#5b493a", w), l: .9 }; return { c: M(M("#b3966f", "#c2a680", w), M("#ded5c4", "#e9e2d4", w), weich(-.35, -1.0, ky) * weich(-.9, .1, kx)), l: 1 }; }
    if (x > 3.5 && v < .5) return { c: M("#a98d6b", "#b99e7c", w), l: 1.1, b: .36 };
    return getoent(r, v > .45 ? "#5c4b3d" : "#b59a78", v > .45 ? .35 : .55);
  }) }));
