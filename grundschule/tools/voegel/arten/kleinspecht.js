/* braucht: buntspecht */
/* Kleinspecht. 15 cm, Spannweite 26 cm. Spatzengroß, Rücken quer weiß gebändert, kein Rot am Bauch; nur das Männchen trägt eine rote Kappe */
{
  const kleid = (a, b) => zonen([[p => p.ky > .42 && p.kx > -.85 && p.kx < .55, a, b], [p => p.kx > .5 && p.ky > .1, "#cdbfa5", "#d8ccb4"], [strich([[.85, -.42], [.1, -.62], [-.7, -.72], [-1.2, -.4]], .11), "#1b1c20", "#28292d"], [p => p.kx < -.95 && p.ky > -.2 || p.ky > .42, "#1b1c20", "#28292d"], [p => p.kx > -1.5 && p.ky > -.8, "#ded8ca", "#e9e4d8"], [p => p.v > .22, "#1b1c20", "#222328", p => ({ muster: ["#e6e2d8", 2, 1.5] })], [immer, "#d6ccba", "#e1d8c8", p => p.z > .8 && p.w > .4 ? { muster: ["#5b524a", 1, .2] } : {}]], .55);
  art("kleinspecht", nach(ARTEN.buntspecht, .64, { name: "Kleinspecht", latein: "Dryobates minor", laenge: 15, groesse: 40, singt: true, schnabel: { laenge: 1.35 }, farbe: kleid("#a5302a", "#b43c34"),
    schwinge: schwingen({ HS: { c: "#1c1d21", muster: ["#e4e0d6", 2, 6] }, AS: { c: "#1c1d21", muster: ["#e4e0d6", 2, 5] }, TF: { c: "#1c1d21", muster: ["#e4e0d6", 2, 4] }, HD: "#1c1d21", ST: (i) => i > 2 ? { c: "#ded8ca", muster: ["#1c1d21", 2, 4] } : "#1c1d21", GD: { c: "#1c1d21", muster: ["#e4e0d6", 2, 2] }, SF: { c: "#1c1d21", muster: ["#e4e0d6", 2, 2] }, x: { c: "#1c1d21", muster: ["#e4e0d6", 3, .72] } }, { HS: { c: "#56565a", muster: ["#e0dcd2", 2, 6] }, AS: { c: "#56565a", muster: ["#e0dcd2", 2, 5] }, x: "#dcd6c9" }) }));
  art("kleinspecht-w", { ...ARTEN.kleinspecht, name: "Kleinspecht, Weibchen", farbe: kleid("#cfc3ab", "#dad0ba") });
}
