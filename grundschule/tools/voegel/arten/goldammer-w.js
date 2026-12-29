/* braucht: goldammer */
/* Goldammer, Weibchen: weniger gelb, Kopf und Brust dunkel gestrichelt */
{
  const m = ARTEN.goldammer;
  art("goldammer-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[p => p.s > .78 && (linie([[.95, .24], [.2, .34], [-.6, .28]], p.kx, p.ky, .10) > .5 || p.ky < -.5 && p.kx > -.2), "#c0ab52", "#ccb863"], [p => p.s > .76 && p.ky > .36, "#7a6d3e", "#887a4a", { muster: ["#3d3222", 1, .26] }], [p => p.s > .76, "#8d7d4a", "#9c8c57", { muster: ["#4f4229", 1, .18] }], [p => p.v > .22 && p.x < -1.3, "#8a5234", "#9a6040", { saum: ["#a88460", .1] }], [p => p.v > .22, "#7b6142", "#8b704f", { muster: ["#2f2720", 1, .32], l: 1.3 }], [p => p.w > .42 && p.y < 5.4, "#bfae68", "#cbbb79", { muster: ["#5b4530", 1, .26], l: 1.4 }], [immer, "#c0b06a", "#ccbd7a"]], .58) });
}
