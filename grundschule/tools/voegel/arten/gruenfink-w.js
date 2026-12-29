/* braucht: gruenfink */
/* Grünfink, Weibchen: matter und bräunlicher, weniger Gelb im Flügel */
{
  const m = ARTEN.gruenfink;
  art("gruenfink-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[p => p.s > .8 && oval(.62, .10, .30, .20, p.kx, p.ky) > .5 && p.kx < .95, "#5b5542", "#676150"], [p => p.v > .22 && p.x < -1.9, "#838050", "#908d5c"], [p => p.v > .22 || p.s > .76 && p.ky > .2, "#6b6549", "#777155", { muster: ["#565139", 1, .12] }], [p => p.y < 2.8, "#b0a988", "#bcb596"], [immer, "#8a8461", "#97916e", { muster: ["#746e4f", 1, .1] }]], .58),
    schwinge(g, i, n, seite) { if (seite === "u") return m.schwinge(g, i, n, seite); return g === "HS" ? { c: (t, q) => q > .45 && t < .8 ? "#bfab42" : "#3f3a32" } : g === "ST" ? { c: (t, q) => i > 2 && t < .5 && q > 0 ? "#b8a648" : "#3d3931" } : g === "SF" || g === "KD" || g === "MD" ? { c: M("#6b6549", "#777155", i % 4 / 4) } : { c: "#5b5747", saum: ["#8f8a70", .24] }; } });
}
