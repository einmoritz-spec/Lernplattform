/* braucht: kiebitz */
/* Waldschnepfe. 35 cm, Spannweite 60 cm. Rundlich, kurzbeinig, sehr langer gerader Schnabel, große Augen weit hinten und hoch am Kopf, dunkle QUERbänder über den Hinterkopf
   (die Bekassine hat Längsstreifen), rostbraun-grau marmorierte Oberseite wie Falllaub, fein quer gebänderte Unterseite */
{
  const quer = p => p.s > .72 && p.ky > .28 && p.kz < .85 && (p.kx < .34 && p.kx > .06 || p.kx < -.14 && p.kx > -.42 || p.kx < -.62 && p.kx > -.88 || p.kx < -1.06 && p.kx > -1.3);
  const laub = (a, b, c) => [p => p.v > .28, a, b, p => p.r > .60 ? { c: M("#2c1d12", "#3a2718", p.w), saum: ["#8d6239", .1] } : p.r < .36 ? { c: M(c, "#b3a898", p.w), muster: ["#4d3b2b", 7, 4] } : { muster: ["#2e2015", 2, 2.6], saum: ["#9d7a50", .07] }];
  art("waldschnepfe", watvogel(1.04, { lang: 7.4, winkel: -24, kurz: true, hub: -2.6, dick: 1.55, schlank: 1.16, kopf: 1.1, schwanz: [6.6, 6.6, 6.4, 6.1, 5.6] }, { name: "Waldschnepfe", latein: "Scolopax rusticola", offen: { breite: 2, tiefe: 9.8, winkel: [8, 85, 1.05], knick: [.10, 10] }, laenge: 35, groesse: 54,
    schnabel: { farbe: t => M("#b08d7c", "#3b302c", weich(.6, .95, t)) }, bein: { farbe: "#a58f80", lauf: 2.0, dicke: .26 }, auge: { r: .21, ort: [.06, .40], farbe: "#160d08", pupille: .7 },
    zone: [
      [quer, "#24170f", "#33231a"],
      [p => p.s > .72 && p.ky > .28 && p.kx < .36, "#b99468", "#c6a377"],
      [strich([[1.08, -.12], [.70, .08], [.30, .30]], .10), "#352318", "#44301f"],
      [strich([[.72, -.50], [.20, -.36], [-.35, -.28], [-.85, -.12]], .10), "#3d2a1b", "#4e3723"],
      [p => p.s > .72 && p.kx > .3 && p.ky > .45, "#a79a86", "#b4a793", { muster: ["#64503c", 1, .18] }],
      [p => p.s > .73 && p.kx > -1.1, "#c3ab85", "#cfb993", p => p.w > .45 ? { muster: ["#6e5238", 1, .18] } : {}],
      [p => p.v > .28 && Math.abs(p.z - 2.3 - (p.x + 2) * .06) < .42 && p.x > -7 && p.x < 4.5, "#aaa69b", "#bbb6aa", p => p.w > .6 ? { muster: ["#5c5247", 2, 2] } : {}],
      laub("#6a4526", "#80542f", "#8f8577"),
      [p => p.x > 2.2 && p.y > 10.4, "#b99b72", "#c6a97f", { muster: ["#5f432b", 2, 3] }],
      [immer, "#cdb794", "#d8c4a2", { muster: ["#6a5037", 2, 3.2] }]],
    schwinge: [{ HS: { c: "#3f2e20", muster: ["#8d5c34", 2, 6] }, HD: { c: "#4a3524", muster: ["#8d5c34", 2, 3] }, AS: { c: "#4d3624", muster: ["#916239", 2, 5] }, SF: i => i % 6 < 2 ? { c: (t, q) => q > .25 ? "#b9b0a0" : "#2e1f14", muster: ["#1f150e", 2, 2] } : { c: i % 2 ? "#5b3b24" : "#3a2717", muster: ["#92673c", 2, 3], saum: ["#bb9262", .08] }, TF: { c: "#5d3d23", muster: ["#9b7248", 2, 5] }, ST: { c: t => t > .88 ? "#a9a49a" : "#2b2019", muster: null }, x: i => ({ c: i % 3 ? "#654630" : "#8d8172", muster: ["#35241a", 2, 2.5], saum: ["#c39a68", .09] }) },
      { HS: { c: "#76665a", muster: ["#c0a98a", 2, 6] }, AS: { c: "#76665a", muster: ["#c0a98a", 2, 5] }, x: { c: "#bfa98a", muster: ["#6e5540", 2, 3] } }] }));
}
