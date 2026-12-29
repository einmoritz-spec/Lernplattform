/* braucht: waldkauz */
/* Steinkauz. 22 cm, Spannweite 56 cm. Winzig, flacher Kopf, strenge weiße Brauen, gelbe Augen; sitzt auch am Tag auf dem Weidezaun */
{
  const m = .56, W = skaliert(ARTEN.waldkauz, m);
  art("steinkauz", eule(m, { schleier: ["#a3927c", "#b7a792"], rand: "#6b543f", braue: "#e2ddd1", braueBreit: .12, augenring: "#4f3f31", kehle: "#e0dbce", ober: ["#6f553e", "#7f644b"], kopfmuster: ["#d6cbb6", 4, .13], ruecken: ["#d6ccb8", 4, .12], strich: "#6b4f38", saum: "#8f7356", unter: ["#ddd6c8", "#d2c8b6"], brust: ["#74583f", 1, .40], bauch: ["#80644a", 1, .30], schwinge: "#735a43", band: "#cbbda4", unten: "#d8cdb9" }, {
    name: "Steinkauz", latein: "Athene noctua", laenge: 22, groesse: 48, nah: 4.4, auge: { farbe: "#e2c23a", ring: "#201813", pupille: .44, r: .2 }, schnabel: { farbe: () => "#c9bd72" }, bein: { hose: 1.9, hoseFarbe: "#ddd5c6" },
    kette: W.kette.map((k, i) => i === 6 ? [k[0], k[1] - .5, k[2] * .96, 1.14] : k), schwanz: { laengen: [5.6, 5.6, 5.6, 5.5, 5.3, 5.1] },
  }));
}
