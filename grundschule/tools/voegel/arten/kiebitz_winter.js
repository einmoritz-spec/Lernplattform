/* Kiebitz im Schlichtkleid: Kehle weiß statt schwarz, Gesicht sandfarben, Rückenfedern mit rahmfarbenen Säumen */
kleid("kiebitz", "winter", "Schlichtkleid", a => ({ farbe: uebermalt(a, (p, r) => {
  const { s, kx, ky, v, x, y, w } = p; if (s > .78) { if (ky > .50 + .06 * kx && kx > -1.35 || linie([[.95, -.02], [.40, -.12], [0, -.24], [-.50, -.40]], kx, ky, .12) > .5) return r; return { c: deckend(ky < -.35 && kx > -.5 ? M("#ece9e1", "#ded9ce", w) : M("#dccbab", "#cdb993", w)), b: .36 }; }
  if (s > .60 && v < .15 && y > 16.8) return { c: deckend(M("#ece9e1", "#ded9ce", w)), b: .36 }; return s < .6 && v > .02 && x > -6 ? { ...r, saum: ["#a8926a", .10] } : r;
}), schwinge(g, i, n, seite) { const r = a.schwinge(g, i, n, seite); return seite === "u" || !/^(TF|KD|MD|SF|GD)$/.test(g) ? r : { ...r, saum: ["#b59c70", g === "KD" ? .16 : .13], glanz: .4 }; } }));
