/* braucht: kiebitz */
/* Seeregenpfeifer. 16 cm, Spannweite 43 cm. Heller als seine Verwandten, Brustband vorn offen; Männchen mit rotbraunem Scheitel */
{
  const b = { lang: 2.9, kurz: true, dick: .85, kopf: 1.05 }, bau = { latein: "Anarhynchus alexandrinus", laenge: 16, groesse: 42, schnabel: { farbe: () => "#1d1c1c" }, bein: { farbe: "#3d3d40" } }, S = [{ HS: "#3f3934", HD: "#3f3934", AS: { c: t => t > .8 ? "#e6e4df" : "#6b6056" }, GD: { c: t => t > .78 ? "#e6e4df" : "#988775" }, ST: i => ({ c: i > 2 ? "#e3e1db" : "#5b5047" }), x: ["#988775", "#a69684", { saum: ["#bfb1a0", .08] }] }, { HS: "#b9b5af", x: "#e7e5e1" }];
  const zone = (sch, sch2, dunkel, d2) => [[p => p.s > .74 && p.ky > .16 && p.kx > .56, "#e6e4df", "#eeece8"], [p => p.s > .74 && p.ky > .36 && p.kx > .28, dunkel, d2], [strich([[1.0, .0], [.5, .02], [-.6, -.06]], .13), dunkel, d2], [strich([[.7, .30], [0, .30], [-.6, .22]], .10), "#e6e4df", "#eeece8"], [p => p.s > .74 && p.ky > .12, sch, sch2], [p => p.s > .50 && p.s <= .66 && p.y > 13.6 && p.z > 2.0, dunkel, d2], [p => p.s > .66, "#e6e4df", "#eeece8"], [p => p.v > .26, "#988775", "#a69684"], [immer, "#e6e4df", "#eeece8"]];
  art("seeregenpfeifer", watvogel(.53, b, { name: "Seeregenpfeifer", ...bau, zone: zone("#a26f47", "#b07e56", "#282422", "#35302d"), schwinge: S }));
  art("seeregenpfeifer-w", watvogel(.53, b, { name: "Seeregenpfeifer, Weibchen", ...bau, zone: zone("#988775", "#a69684", "#867564", "#927f6d"), schwinge: S }));
}
