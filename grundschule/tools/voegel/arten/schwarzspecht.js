/* braucht: buntspecht */
/* Schwarzspecht. 46 cm, Spannweite 70 cm. Krähengroß und ganz schwarz, heller Meißelschnabel; Männchen mit roter Kappe bis zum Schnabel, Weibchen nur mit rotem Nackenfleck */
{
  const kleid = (vorn) => zonen([[p => p.ky > .40 && p.kx > -1.35 && p.kz < .9 && p.kx < vorn, "#a82c27", "#b73a32"], [immer, "#16171a", "#212226", { glanz: .5 }]], .55);
  art("schwarzspecht", nach(ARTEN.buntspecht, 1.98, { name: "Schwarzspecht", latein: "Dryocopus martius", laenge: 46, groesse: 68, singt: true, auge: { farbe: "#d9d6c3", ring: "#1a1a1c", pupille: .36, r: .17 }, bein: { hoseFarbe: "#1b1c1f", farbe: "#5b5d60" }, schnabel: { laenge: 6.6, farbe: t => M("#c4bfae", "#5f6468", weich(.3, 1, t)) }, farbe: kleid(9),
    schwinge: schwingen({ x: ["#17181b", "#222327", { glanz: .5 }], HS: "#1f1f22", ST: "#17181b" }, { HS: "#4a494b", AS: "#4a494b", ST: "#2b2b2e", x: "#222225" }), offen: { hs: [9.5, 14.5, 17.5, 18.8, 18.7, 17.9, 16.8, 15.6, 14.6, 13.8, 13.2, 12.8] },
    /* Klopfen im eigenen Maß, rufend senkrecht am Stamm */
    bilder(l) { const L = ARTEN.buntspecht.bilder.call(this, l), S = L.find(b => b.id === "s0"); return L.map(b => b.id === "x1" ? { ...b, haltung: { ...b.haltung, kette: b.haltung.kette.map(p => p && [p[0] * 1.98, p[1] * 1.98]) } } : b.id === "s5" ? { id: "s5", haltung: { ...S.haltung, nick: -58, schnabel: 22 }, blick: S.blick } : b); } }));
  art("schwarzspecht-w", { ...ARTEN.schwarzspecht, name: "Schwarzspecht, Weibchen", farbe: kleid(-.55) });
}
