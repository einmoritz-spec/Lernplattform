/* braucht: lachmoewe */
/* Zwergseeschwalbe. 23 cm, Spannweite 44 cm. Winzig, weiße Stirn auch im Sommer, gelber Schnabel mit schwarzer Spitze; rüttelt mit rasend schnellen Schlägen */
art("zwergseeschwalbe", seeschwalbe(0.56, { zone: [[p => p.s > .8 && p.ky > .24 && p.kx > .44, "#e6e5e1", "#eeede9"], ...kappe(.12)], gabel: [6.4, 6.8, 7.6, 9, 11, 13.4], kopf: 1.02 }, { name: "Zwergseeschwalbe", latein: "Sternula albifrons", laenge: 23, groesse: 46, schnabel: { laenge: 3.2, winkel: -8, form: [[0, .46, -.40, .30, -.05], [.4, .34, -.32, .22, -.04], [.75, .20, -.20, .13, -.03], [1, -.02, -.05, .03, -.03]], farbe: t => t > .80 ? "#1f1c1c" : "#d8ac3a" }, bein: { farbe: "#cf9a34" } }));
Vogel.kuehl("zwergseeschwalbe"); Vogel.seeschwinge("zwergseeschwalbe", 0.56);
