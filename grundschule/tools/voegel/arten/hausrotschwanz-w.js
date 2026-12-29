/* braucht: hausrotschwanz */
/* Hausrotschwanz, Weibchen: schlicht graubraun, nur der Schwanz leuchtet rostrot */
{
  const m = ARTEN.hausrotschwanz;
  art("hausrotschwanz-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[p => (p.x + 1.55) * .75 + (p.y - 3.65) * .66 < 0, "#93482a", "#a45733"], [p => p.s > .8 && oval(.44, .1, .30, .28, p.kx, p.ky, .1) > .5, "#8d837a", "#9a9087"], [p => p.v > .1 + .3 * p.r, "#6e6660", "#756d66"], [immer, "#7f766e", "#8d847b"]], .58),
    schwinge(g, i, n, seite) { if (seite === "u" || g === "ST" || g === "HS") return m.schwinge(g, i, n, seite); return g === "AS" || g === "TF" || g === "GD" || g === "HD" ? { c: "#463f3b", saum: ["#857b72", .15] } : { c: M("#665e58", "#726a63", i % 4 / 4) }; } });
}
