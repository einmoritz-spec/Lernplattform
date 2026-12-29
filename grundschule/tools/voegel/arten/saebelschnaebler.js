/* braucht: kiebitz */
/* Säbelschnäbler. 44 cm, Spannweite 78 cm. Dünner, nach oben gebogener Schnabel, mit dem er hin und her durchs Flachwasser sichelt; lange blaugraue Beine */
art("saebelschnaebler", watvogel(1.14, { lang: 7.2, bogen: .26, winkel: -10, dick: .85, hub: 5.4, schlank: .92, kopf: .92, beinDick: .24 }, { name: "Säbelschnäbler", latein: "Recurvirostra avosetta", laenge: 44, groesse: 76, schnabel: { farbe: () => "#1a1a1b" }, bein: { farbe: "#8296a3" },
  zone: [[p => p.s > .74 && p.ky > .14 - .1 * p.kx || p.s > .60 && p.s <= .82 && p.v > .25, "#1c1b1d", "#29282a"], [immer, "#e5e3df", "#eeece9"]],
  schwinge: [{ HS: "#1d1c1e", HD: "#1d1c1e", SF: i => i % 6 > 3 ? "#1f1e20" : "#e6e4e0", MD: (i, n) => n < 14 && i % 3 < 2 ? "#1f1e20" : "#e6e4e0", KD: (i, n) => n === 32 && i > 8 && i < 25 ? "#1f1e20" : "#e6e4e0", ST: "#dddbd7", x: "#e6e4e0" }, { HS: { c: t => t > .5 ? "#2b2a2c" : "#dddbd7" }, x: "#ebe9e6" }] }));
