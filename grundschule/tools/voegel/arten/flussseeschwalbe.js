/* braucht: lachmoewe */
/* Flussseeschwalbe. 36 cm, Spannweite 77 cm. Schwarze Kappe, orangeroter Schnabel mit schwarzer Spitze, Gabelschwanz; rüttelt über dem Wasser und stürzt sich kopfüber hinein */
art("flussseeschwalbe", seeschwalbe(0.86, { zone: kappe() }, { name: "Flussseeschwalbe", latein: "Sterna hirundo", laenge: 36, groesse: 56, schnabel: { laenge: 4.0, winkel: -8, form: [[0, .46, -.40, .30, -.05], [.4, .34, -.32, .22, -.04], [.75, .20, -.20, .13, -.03], [1, -.02, -.05, .03, -.03]], farbe: t => t > .72 ? "#1f1c1c" : "#cc4d28" }, bein: { farbe: "#c4472c" } }));
Vogel.kuehl("flussseeschwalbe"); Vogel.seeschwinge("flussseeschwalbe", 0.86);
