/* Brandgans außerhalb der Brutzeit: kein Schnabelhöcker, Schnabel dunkler, Kopf und Gürtel stumpfer */
kleid("brandgans", "schlicht", "im Ruhekleid", a => ({ plus: a.plus.slice(0, 3), schnabel: { ...a.schnabel, farbe: (...k) => M(a.schnabel.farbe(...k), "#8a3a34", .55) },
  farbe(p) { const { x, y, w } = p; if (Math.hypot((x - 23.3) / 1.55, (y - 24.4) / 1.3) < 1) return { c: M("#151c1a", "#232b28", w), b: .4 }; const r = a.farbe.call(this, p); return y > 13.2 + (x - 12) * .1 ? { ...getoent(r, "#2d2d2a", .45), glanz: .3 } : p.s < .62 && x < 10 && x > 2 ? getoent(r, "#a88a6e", .3) : r; } }));
