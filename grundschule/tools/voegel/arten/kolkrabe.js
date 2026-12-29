/* braucht: rabenkraehe */
/* Kolkrabe. 62 cm, Spannweite 125 cm. Größter Singvogel der Welt: wuchtiger Schnabel, struppiger Kehlbart, keilförmiger Schwanz */
art("kolkrabe", nach(ARTEN.rabenkraehe, 1.31, {
  name: "Kolkrabe", latein: "Corvus corax", laenge: 62, groesse: 88,
  schnabel: { laenge: 7.8, form: [[0, 2.0, -1.75, 1.35, -.2], [.3, 2.05, -1.5, 1.1, -.24], [.6, 1.6, -1.15, .76, -.3], [.85, .62, -.80, .38, -.42], [1, -.85, -.92, .05, -.86]] },
  plus: [...skaliert(ARTEN.rabenkraehe, 1.31).plus, [11.0, 25.6, 0, 2.6, 3.6, 2.0, 2.2]],
  farbe: zonen([[p => p.kx > -.7 && p.ky < -.9 && p.ky > -3.1 && p.v < .1, "#15161a", "#23252c", { l: 2.6, b: .16, heb: .26, glanz: .8 }], [immer, "#15161b", "#20222b", { glanz: .8, l: 1.35, b: .25 }]]),
  schwanz: { laengen: [25.5, 25, 23.8, 22, 19.6, 17] },
}));
