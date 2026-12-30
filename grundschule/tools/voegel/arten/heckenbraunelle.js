/* braucht: gartenrotschwanz */
/* Heckenbraunelle. 14,5 cm, Spannweite 20 cm. Kopf und Brust bleigrau, Rücken braun gestreift wie beim Spatz, feiner Schnabel */
art("heckenbraunelle", nach(ARTEN.gartenrotschwanz, 1.04, {
  name: "Heckenbraunelle", latein: "Prunella modularis", laenge: 14.5, bein: { farbe: "#a8745a", hoseFarbe: "#a08d78" }, auge: { farbe: "#7a3d1e", pupille: .5 }, schwanz: { winkel: 22 },
  farbe: zonen([[p => p.ky > .42 + .2 * p.r && p.kx > -1 || oval(-.42, -.08, .62, .36, p.kx, p.ky + p.kx * .15, .9) > .25 + .6 * p.r, "#5a4a3d", "#69584a"], [p => p.kx > -1.35 && p.ky > -1.3, "#525962", "#626973"], [p => p.v > .2 + .1 * p.r, "#5f4a39", "#6f5846", { muster: ["#2b211b", 1, .34] }], [p => p.y > 4.3, "#5c636b", "#6b727a"], [p => p.z > .8, "#8f7559", "#a08669", { muster: ["#5a4432", 1, .24] }], [immer, "#a9a69f", "#b8b5ae"]]),
  schwinge: schwingen({ HS: saum("#41332a", "#7d6049", .14), AS: saum("#453529", "#83644b", .16), TF: saum("#3a2d25", "#85694f", .22), GD: { c: t => t > .9 ? "#c9b698" : "#5b4331" }, ST: saum("#4a3b30", "#6f5a48", .1), x: { c: "#655040", muster: ["#2b211b", 1, .32] } }, { x: "#9c948a" }), bilder: undefined,
}));
