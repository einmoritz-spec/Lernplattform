/* braucht: buntspecht */
/* Mauerläufer. 16,5 cm, Spannweite 30 cm. Klettert an Felswänden, grau wie der Stein, bis die breiten karminroten Flügel aufblitzen. Prachtkleid mit schwarzer Kehle, sonst weißlich */
{
  const ROT = "#a81f35", ROT2 = "#bf2f45", S = "#232327";
  const N = (e, kehle, brust, kopf) => nach(ARTEN.buntspecht, .66, { latein: "Tichodroma muraria", laenge: 16.5, groesse: 44, auge: { farbe: "#1d130c", ring: "#77787c" },
    schnabel: { laenge: 2.9, bogen: -.24, winkel: -8, form: [[0, .19, -.18, .17, -.02], [.4, .13, -.12, .10, -.02], [.8, .06, -.06, .05, -.02], [1, -.01, -.02, .01, -.02]], farbe: () => "#1e1d20" }, bein: { farbe: "#232225", hoseFarbe: "#5e6066", dicke: .09 },
    farbe: zonen([[p => kehle && p.kx > -.55 && p.ky < -.18 && p.ky > -3.4 && p.v < .15, kehle, kehle === "#1e1e22" ? "#2a2a2f" : "#f2f0eb"], [p => p.kx > -1.2 && p.ky > .25, kopf, kopf], [p => p.v > .05, "#83878e", "#949aa1"], [p => p.x < .5, "#4d4f55", "#5b5d64"], [immer, brust, brust]], .55),
    schwinge: schwingen({ HS: i => ({ c: t => t > .955 ? "#c9c7c2" : i > 0 && i < 5 && (t > .50 && t < .60 || t > .74 && t < .82) ? "#efece6" : i > 1 && t < .42 ? ROT : S }), AS: { c: t => t < .38 ? ROT : t > .95 ? "#a5a4a2" : S }, TF: { c: "#2c2c31", saum: ["#77777a", .1] }, HD: { c: t => t > .85 ? S : ROT }, GD: { c: t => t > .86 ? "#3a2a30" : ROT2 }, MD: ROT2, KD: ["#ad2a3e", "#8e2436"], SF: ["#83878e", "#949aa1"], ST: i => ({ c: t => t > (i > 3 ? .70 : .88) ? (i > 3 ? "#f0eee9" : "#a6a6a6") : S }), x: ["#83878e", "#949aa1"] }, { HS: i => ({ c: t => i > 0 && i < 5 && (t > .5 && t < .60 || t > .74 && t < .82) ? "#e9e6e0" : t < .3 ? "#9c3b49" : "#3b3a3e" }), AS: { c: t => t < .3 ? "#9c3b49" : "#3b3a3e" }, ST: { c: t => t > .8 ? "#e6e4df" : "#2a2a2e" }, x: "#54343c" }),
    schwanz: { laengen: [5.2, 5.3, 5.3, 5.2, 5.0], breite: .95 }, offen: { hs: [3.8, 6.2, 7.6, 8.3, 8.6, 8.4, 8.0, 7.5, 7.1, 6.8], tiefe: 6.4, breite: 1.45, finger: 0 }, ...e });
  art("mauerlaeufer", N({ name: "Mauerläufer" }, "#1e1e22", "#55575d", "#74787f"));
  art("mauerlaeufer-w", N({ name: "Mauerläufer, Weibchen" }, "#d9d8d4", "#8c8f94", "#83878d"));
  art("mauerlaeufer-winter", N({ name: "Mauerläufer, Winterkleid" }, "#eceae5", "#a3a6aa", "#8a8a89"));
}
