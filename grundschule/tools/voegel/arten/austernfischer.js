/* braucht: kiebitz */
/* Austernfischer. 43 cm, Spannweite 82 cm. Schwarz-weiß mit langem orangerotem Schnabel und roten Augen; „Halligstorch“, das ganze Jahr an der Küste */
{
  const b = { lang: 6.1, winkel: -8, hub: .8, kopf: 1, beinDick: .3, form: [[0, .62, -.56, .40, -.04], [.3, .50, -.46, .26, -.03], [.7, .42, -.40, .13, -.02], [.94, .32, -.32, .08, -.01], [1, .16, -.18, .05, -.01]] }, bau = { latein: "Haematopus ostralegus", laenge: 43, groesse: 68, schnabel: { farbe: t => ({ c: M("#d1492a", "#d98a45", weich(.6, 1, t)), glanz: .3 }) }, bein: { farbe: "#c67d78" }, auge: { farbe: "#a8231d", ring: "#d0502c", pupille: .42, r: .18 } };
  const S = [{ HS: { c: t => t > .35 && t < .62 ? "#dcdad4" : "#1d1c1d" }, HD: "#1d1c1d", AS: "#e6e4de", GD: "#e4e2dc", ST: { c: t => t > .62 ? "#1c1b1c" : "#e6e4de" }, x: ["#201f20", "#2b2a2b", { glanz: .4 }] }, { HS: { c: t => t > .75 ? "#3a393a" : "#dad8d3" }, x: "#e6e4df" }], Z = z => [...z, [p => p.x < -3.8 && p.v > 0, "#e4e2dd", "#edebe7"], [p => p.s > .55 || p.v > .22 || p.x > 5 && p.y > 12.4, "#1c1b1d", "#282729", { glanz: .4 }], [immer, "#e4e2dd", "#edebe7"]];
  art("austernfischer", watvogel(1.30, b, { name: "Austernfischer", ...bau, zone: Z([]), schwinge: S }));
  art("austernfischer-winter", watvogel(1.30, b, { name: "Austernfischer im Winter", ...bau, zone: Z([[strich([[.35, -.98], [-.3, -.86], [-.9, -.35]], .17), "#e2e0da", "#ebe9e4"]]), schwinge: S }));
}
