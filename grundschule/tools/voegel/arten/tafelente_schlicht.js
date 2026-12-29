/* Tafelerpel im Schlichtkleid: Kopf matter rotbraun, Brust und Steiß graubraun statt schwarz, Rücken bräunlich überhaucht */
kleid("tafelente", "schlicht", "Männchen im Schlichtkleid", m => ({ farbe(p) { const { x, y, s, w } = p, r = m.farbe.call(this, p); if (s > .725) return { ...getoent(r, "#7a4a35", .45), glanz: .15 };
  if (x > 6.2 + (y - 2) * .16 + w * .8 || x < -11.4 + (y - 2) * .12 + w * .9) return { c: M("#544a43", "#675b52", w), saum: ["#85786c", .13], b: .44, heb: .05 }; return getoent(r, "#8d8177", .42); },
  schwinge(g, i, n, seite) { const r = m.schwinge(g, i, n, seite); return seite === "u" || g === "HS" || g === "AS" ? r : getoent(r, "#857a70", .32); } }));
