/* braucht: gartenrotschwanz */
/* Gartenrotschwanz, Weibchen: warm beigebraun mit heller Kehle und rostrotem Schwanz */
{
  const m = ARTEN.gartenrotschwanz;
  art("gartenrotschwanz-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[p => (p.x + 1.55) * .75 + (p.y - 3.65) * .66 < 0, "#93482a", "#a45733"], [p => p.s > .8 && Math.abs(Math.hypot(p.kx - .44, p.ky - .1) - .26) < .07, "#cdbda8", "#d8cab7"], [p => p.s > .74 && p.ky < -.45, "#d3c5b1", "#ddd1bf"], [p => p.v > .2 || p.s > .74 && p.ky > -.1, "#85705c", "#927d68"], [p => p.y > 3.2, "#c09c78", "#cda987"], [immer, "#d6c9b7", "#e0d5c5"]], .58),
    schwinge(g, i, n, seite) { return seite === "u" || /HS|AS|ST/.test(g) ? m.schwinge(g, i, n, seite) : g === "TF" || g === "GD" || g === "HD" ? { c: "#54483e", saum: ["#a08a72", .18] } : { c: M("#7f6b57", "#8d7863", i % 4 / 4) }; } });
}
