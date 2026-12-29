/* Bachstelze im Schlichtkleid: Kehle weiß, vom schwarzen Latz bleibt nur ein Brustband, Scheitel grau statt schwarz */
kleid("bachstelze", "winter", "Schlichtkleid", a => ({ farbe: uebermalt(a, (p, r) => {
  const { kx, ky, w } = p; if (flaeche([[2.4, -1.75], [1.3, -1.72], [.55, -1.62], [-.05, -1.25], [-.55, -.85], [-.72, -1.15], [-.62, -1.9], [-.1, -2.5], [.7, -2.75], [2.4, -2.6]], kx, ky, .05) > .5) return { c: M("#1c1c1e", "#2c2c2f", w), b: .34 };
  if (flaeche([[2.4, -.4], [.4, -.6], [-.5, -1.2], [-.75, -2.4], [.1, -3.05], [1.6, -2.95], [2.6, -1.4]], kx, ky, .04) > .5) return { c: deckend(M("#dedcd8", "#ebe9e5", w)), b: .34 };
  if (flaeche([[.42, .60], [.0, .50], [-.5, .34], [-.82, -.1], [-1.05, -.9], [-1.6, -1.3], [-2.3, .2], [-.5, 1.8], [.40, 1.3]], kx, ky, .04) > .5) return { c: M(M("#606267", "#707277", w), "#2a2a2d", weich(-.35, .25, kx) * weich(.75, .5, ky) * .5), b: .34 }; return r;
}, .62) }));
