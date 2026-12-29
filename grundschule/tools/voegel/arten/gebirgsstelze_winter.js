/* Gebirgsstelze im Schlichtkleid: Kehle weißlich, Brust blassbeige, kräftig gelb bleibt nur der Steiß */
kleid("gebirgsstelze", "winter", "Schlichtkleid", a => ({ farbe: uebermalt(a, (p, r) => {
  const { x, y, v, kx, ky, w } = p; if (flaeche([[2.4, -.42], [1.0, -.44], [.5, -.58], [0, -.75], [-.5, -1.0], [-.42, -1.5], [.05, -2.05], [.9, -2.25], [2.4, -1.7]], kx, ky, .04) > .5) return { c: deckend(M(M("#e2ddd0", "#ede9de", w), "#d9c69a", weich(-1.1, -2, ky) * .6)), b: .34 };
  return x > -2.7 + (y - 3.7) * .4 && v < .16 && ky < -.95 ? getoent(r, "#dccfae", weich(-2.8, .4, x) * .72) : r;
}, .62) }));
