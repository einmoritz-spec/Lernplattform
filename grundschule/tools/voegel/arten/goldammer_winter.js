/* Goldammer, Männchen im Schlichtkleid: Gelb nur noch an Gesicht und Kehle, Scheitel und Wange grünbraun gestrichelt, Bauch blasser */
kleid("goldammer", "winter", "Männchen im Schlichtkleid", a => ({ farbe: uebermalt(a, (p, r) => {
  const { kx, ky, w, v } = p; if (kx > -1.18 - .22 * ky && ky > -1.05) { const braun = Math.max(weich(.46, .62, ky), oval(-.32, -.10, .62, .42, kx, ky, .4), weich(-.75, -1.05, kx)), strich = Math.sin(kx * 9 + ky * 4) > .35 ? .22 : 0; return getoent(r, M("#7d7040", "#6a5d38", w), Math.min(1, braun * .72 + strich * braun + .10)); }
  return v < .22 ? getoent(r, "#b3a274", .42) : r; }, .62) }));
