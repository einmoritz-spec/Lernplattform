/* braucht: neuntoeter */
/* Neuntöter, Weibchen: braun ohne schwarze Maske, Brust fein gewellt */
{
  const m = ARTEN.neuntoeter;
  art("neuntoeter-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[p => flaeche([[.3, .18], [-.1, .24], [-.75, .10], [-.92, -.18], [-.55, -.34], [.2, -.2]], p.kx, p.ky, .05) > .5, "#74482f", "#82553a"], [strich([[.95, .28], [.3, .40], [-.4, .34]], .08), "#d6c8b3", "#e0d4c2"], [p => p.s > .76 && p.ky > .1, "#8a7461", "#97816d"], [p => p.s > .76 && p.ky < -.5, "#dcd4c6", "#e6dfd3"], [p => p.v > .2, "#7b5236", "#8a6043", { muster: ["#573826", 2, 2] }], [immer, "#dbd2c3", "#e5ddd0", p => p.y > 3 ? { muster: ["#94806a", 5, .5] } : {}]], .58),
    schwinge(g, i, n, seite) { if (g === "ST") return { c: i > 4 ? "#d6cbbb" : "#6b4731", saum: ["#a0785a", .08] }; return seite === "u" || /HS|AS|TF|GD|HD/.test(g) ? m.schwinge(g, i, n, seite) : { c: M("#7b5236", "#8a6043", i % 4 / 4), muster: ["#573826", 2, 2] }; } });
}
