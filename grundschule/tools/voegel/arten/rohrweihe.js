/* braucht: maeusebussard */
/* Rohrweihe. 50 cm, Spannweite 122 cm. Gaukelt mit V-förmig gehaltenen Flügeln über dem Schilf; Männchen dreifarbig, Weibchen dunkelbraun mit hellem Kopf */
{
  const rohr = .95;
  art("rohrweihe", weihe(rohr, { name: "Rohrweihe", latein: "Circus aeruginosus", laenge: 50, auge: { farbe: "#d9b53a", pupille: .4 }, bein: { ...skaliert(ARTEN.maeusebussard, rohr).bein, hose: 3, dicke: .42, lauf: 4, hoseFarbe: "#8a5232" },
    farbe: zonen([[p => p.s > .74, "#b39c7c", "#c2ad8e", { muster: ["#6b5039", 1, .2] }], [p => p.v > .28, "#5d432f", "#6e523c", { saum: ["#8f7355", .1] }], [p => p.y > 24, "#b0987a", "#bfa98b", { muster: ["#6e4d34", 1, .26] }], [immer, "#8f5634", "#a06542", { muster: ["#5f3a26", 1, .12] }]], .58),
    schwinge: schwingen({ HS: (i) => i < 6 ? "#26231f" : "#9aa2a7", HD: "#8f989e", AS: ["#99a2a8", "#a5adb2"], TF: "#5d432f", GD: ["#9aa3a9", "#a6aeb3"], ST: ["#a4acb1", "#b0b7bb"], x: ["#5d432f", "#725640", { saum: ["#93785c", .1] }] }, { HS: (i) => i < 6 ? { c: t => t > .3 ? "#24211f" : "#d3d2cc" } : "#d3d3ce", AS: "#cfcfca", ST: "#d2d2cd", x: ["#c9a987", "#b98f69"] }) }));
  art("rohrweihe-w", { ...ARTEN.rohrweihe, name: "Rohrweihe, Weibchen", laenge: 53, bein: { ...ARTEN.rohrweihe.bein, hoseFarbe: "#4b3222" },
    farbe: zonen([[p => p.s > .74 && (p.ky > .22 || p.ky < -.42 && p.kx > -.5), "#d3be8d", "#dfcca0"], [p => p.y > 23.4 && p.x > 4 && p.v < .2 && p.s < .74 && p.w > .55, "#b99d6e", "#c7ad80"], [immer, "#4a3224", "#5b402f", { saum: ["#6f5240", .09] }]], .58),
    schwinge: schwingen({ HS: "#2f231b", AS: "#3d2b20", MD: (i, n) => n < 14 ? { c: "#cdb685" } : ["#4a3224", "#5b402f"], ST: ["#6b4a34", "#765540"], x: ["#4a3224", "#5b402f", { saum: ["#75573f", .1] }] }, { HS: "#6b5b4e", AS: "#55453a", ST: "#8d7560", x: "#4a3324" }) });
}
