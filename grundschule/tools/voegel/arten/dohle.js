/* braucht: rabenkraehe */
/* Dohle. 33 cm, Spannweite 68 cm. Kleiner Rabenvogel mit silbergrauem Nacken, kurzem Schnabel und hellem Auge; meist zu zweit */
art("dohle", nach(ARTEN.rabenkraehe, .70, {
  name: "Dohle", latein: "Coloeus monedula", laenge: 33, groesse: 62, auge: { farbe: "#d5dbdc", ring: "#1b1c20", pupille: .4, r: .17 }, schnabel: { laenge: 2.7 },
  farbe: zonen([[p => p.s > .60 && p.kx < -.28 && p.ky < .62 && p.v > -.45 && p.ky > -1.8, "#858b92", "#949a9f"], [p => p.s > .8 && p.ky > .2, "#15161a", "#1f2026", { glanz: .7 }], [p => p.v > .2, "#1b1d23", "#25272e", { glanz: .7 }], [immer, "#35383e", "#42454b"]]),
}));
