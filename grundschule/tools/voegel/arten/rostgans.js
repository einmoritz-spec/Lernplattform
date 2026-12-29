/* braucht: brandgans */
/* Rostgans. 64 cm, Spannweite 135 cm. Rostorange mit hellem Kopf; das Männchen trägt zur Brutzeit einen schmalen schwarzen Halsring */
{
  const R = ring => zonen([[p => ring && p.s > .70 && p.s < .735, "#1c1b1c", "#272526"], [p => p.s > .74, "#cda479", "#dab88f", p => p.kx > .2 && p.ky > -.6 ? { c: "#ddc6a6" } : {}], [p => p.s > .66, "#b87f4a", "#c48d58"], [p => p.x < -17.5 || p.v > .5 && p.x < -14, "#1b1b1c", "#262626"], [immer, "#a7622f", "#b4703c", { saum: ["#c0824f", .09] }]], .62);
  const S = schwingen({ HS: "#19191b", AS: { c: t => t < .3 ? "#dcd9d2" : "#1f5a44", glanz: .9 }, HD: "#e2e0da", GD: "#e2e0da", MD: "#e2e0da", KD: (i, n) => n === 32 ? ["#a7622f", "#b4703c"] : "#e2e0da", ST: "#1a1a1b", x: ["#a7622f", "#b4703c", { saum: ["#c58a58", .08] }] }, { HS: "#2a292b", AS: "#3b3a3b", ST: "#1a1a1b", x: "#e2e0da" });
  art("rostgans", nach(ARTEN.brandgans, 1.03, { name: "Rostgans", latein: "Tadorna ferruginea", laenge: 64, plus: skaliert(ARTEN.brandgans, 1.03).plus.slice(0, 3), schnabel: { laenge: 6.8, farbe: () => "#1f1d1e" }, bein: { farbe: "#2a292a" }, farbe: R(true), schwinge: S }));
  art("rostgans-w", { ...ARTEN.rostgans, name: "Rostgans, Weibchen", laenge: 61, farbe: R(false) });
}
