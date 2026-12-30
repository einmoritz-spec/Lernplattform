/* braucht: lachmoewe */
/* Küstenseeschwalbe. 36 cm, Spannweite 72 cm. Schnabel ganz dunkelrot, sehr kurze Beine, lange Schwanzspieße; zieht jedes Jahr bis in die Antarktis */
art("kuestenseeschwalbe", seeschwalbe(0.84, { zone: kappe(), bauch: ["#c3c7c9", "#cfd3d4"], gabel: [7, 7.6, 9, 12, 17, 23.5] }, { name: "Küstenseeschwalbe", latein: "Sterna paradisaea", laenge: 37, groesse: 55, schnabel: { laenge: 3.4, winkel: -8, form: [[0, .46, -.40, .30, -.05], [.4, .34, -.32, .22, -.04], [.75, .20, -.20, .13, -.03], [1, -.02, -.05, .03, -.03]], farbe: t => "#a3261f" }, bein: { farbe: "#a8322a" } }));
Vogel.kuehl("kuestenseeschwalbe"); Vogel.seeschwinge("kuestenseeschwalbe", 0.84);
