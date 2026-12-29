/* braucht: maeusebussard */
/* Kornweihe. 47 cm, Spannweite 108 cm. Männchen möwengrau mit schwarzen Flügelspitzen, Weibchen braun gestrichelt mit weißem Bürzel */
{
  const korn = .87;
  art("kornweihe", weihe(korn, { name: "Kornweihe", latein: "Circus cyaneus", laenge: 46, auge: { farbe: "#dcb93c", pupille: .4 }, bein: { ...skaliert(ARTEN.maeusebussard, korn).bein, hose: 2.7, dicke: .38, lauf: 3.8, hoseFarbe: "#e6e5e1" },
    farbe: zonen([[p => p.s > .60 || p.y > 20.5, "#99a1a8", "#a5adb3"], [p => p.x < -6.6 && p.v > 0, "#ebeae6", "#f1f0ec"], [p => p.v > .28, "#8f979f", "#9ca4ab"], [immer, "#e4e3df", "#ecebe7"]], .56),
    schwinge: schwingen({ HS: (i) => i < 6 ? "#1f2023" : "#a2aab0", HD: "#a0a8ae", AS: { c: t => t > .84 ? "#565c62" : "#a2aab0" }, ST: ["#abb2b7", "#b8bec2"], x: ["#97a0a7", "#a4acb2"] }, { HS: (i) => i < 6 ? { c: t => t > .25 ? "#1d1e20" : "#dfdeda" } : { c: t => t > .84 ? "#5b5f63" : "#dfdeda" }, AS: { c: t => t > .84 ? "#5b5f63" : "#e2e1dd" }, ST: "#dddcd8", x: "#e8e7e3" }) }));
  art("kornweihe-w", { ...ARTEN.kornweihe, name: "Kornweihe, Weibchen", laenge: 51, bein: { ...ARTEN.kornweihe.bein, hoseFarbe: "#c9b491" },
    farbe: zonen([[p => p.x < -6.6 && p.v > 0, "#e6e2d8", "#eeeae1"], [p => p.s > .74 && oval(-.1, -.2, .7, .5, p.kx, p.ky, .1) > .5, "#75583f", "#846648"], [p => p.s > .74, "#8f7355", "#a08464", { muster: ["#4d3829", 1, .24] }], [p => p.v > .28, "#5e4735", "#6f5642", { saum: ["#a68a69", .12] }], [immer, "#c3ac88", "#d1bc9a", { muster: ["#6a4d37", 1, .24] }]], .56),
    schwinge: schwingen({ HS: { c: "#5f4c3b", muster: ["#3d2f25", 2, 6] }, AS: { c: "#5f4c3b", muster: ["#3d2f25", 2, 5] }, ST: { c: "#8f7860", muster: ["#4a382b", 2, 4.4] }, x: ["#5e4735", "#715844", { saum: ["#a98d6c", .13] }] }, { HS: { c: "#d3c7b2", muster: ["#5e4c3e", 2, 6] }, AS: { c: "#c3b59f", muster: ["#53423a", 2, 4] }, ST: { c: "#cbbda6", muster: ["#5e4c3e", 2, 4.4] }, x: { c: "#c9b593", muster: ["#735740", 1, .2] } }) });
}
