/* braucht: rabenkraehe */
/* Saatkrähe. 46 cm, Spannweite 90 cm. Violett glänzend, mit kahlem hellgrauem Schnabelgrund und lockeren „Hosen“; im Winter in großen Trupps auf dem Feld */
art("saatkraehe", nach(ARTEN.rabenkraehe, .97, {
  name: "Saatkrähe", latein: "Corvus frugilegus", laenge: 46, schnabel: { laenge: 5.5, form: [[0, 1.0, -.92, .82, -.12], [.3, .92, -.78, .62, -.14], [.6, .62, -.55, .40, -.14], [.85, .20, -.30, .20, -.14], [1, -.26, -.30, .03, -.28]], farbe: (t, h) => M(M("#a5a199", "#bab6ad", h), "#3a3b3f", weich(.35, .75, t)) }, bein: { hose: 2.9 },
  farbe: zonen([[p => p.kx > .60 && p.ky < .52 && p.ky > -1.0 || p.kx > .2 && p.ky < -.5 && p.ky > -1.2 && p.kz < .6, "#a39f97", "#b1ada5", { l: .6, glanz: 0 }], [immer, "#17171e", "#23212e", { glanz: .9, l: 1.35, b: .25 }]]),
}));
