/* Kormoran im Schlichtkleid: ohne weiße Schmuckfedern an Kopf und Hals, ohne weißen Schenkelfleck, etwas matter */
kleid("kormoran", "schlicht", "Schlichtkleid", a => ({ farbe: uebermalt(a, (p, r) => {
  const { s, w, x, y } = p; if (s > .82) return r.muster ? { c: M("#171c1f", "#23292b", w), glanz: .5, b: .3, l: 1.25 } : r.kahl ? r : getoent(r, typeof r.c === "string" || r.glanz ? "#25211d" : "#b8b0a2", .14);
  if (y > 12 && y < 24 && p.z > 2.5 && s < .6 && !r.glanz) return { c: M("#171c1f", "#22282a", w), glanz: .5, b: .42 }; return { ...getoent(r, "#2c2823", .2), glanz: (r.glanz || 0) * .6 };
}, .8) }));
