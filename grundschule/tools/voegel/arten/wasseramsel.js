/* braucht: star */
/* Wasseramsel. 18 cm, Spannweite 28 cm. Rundlich wie ein großer Zaunkönig, schneeweiße Brust, kastanienbrauner Bauch; knickst und taucht im Bach */
art("wasseramsel", singvogel(gestellt(vergroessert(KLEINVOGEL, 1.52), -6, .1), {
  name: "Wasseramsel", latein: "Cinclus cinclus", laenge: 18, groesse: 52, nah: 5, singt: true,
  schnabel: { laenge: 1.7, form: [[0, .28, -.26, .26, -.02], [.4, .21, -.19, .18, -.02], [.8, .11, -.11, .09, -.02], [1, -.03, -.05, .02, -.03]], farbe: () => "#1f1c1b" }, auge: { farbe: "#6b4227", pupille: .5 }, bein: { farbe: "#5f5650", hoseFarbe: "#3a2a22", dicke: .16 },
  farbe: zonen([[p => p.kx > -1.35 && p.ky > -.38, "#4a372c", "#5b4538"], [p => p.x > .9 && p.v < .35 && p.y > 4.6, "#e2e0da", "#efede8", { l: 1.3, b: .3 }], [p => p.x > .3 && p.v < .2 && p.y > 3.8, "#633625", "#744331"], [p => p.v > .1, "#352d2a", "#443a35"], [immer, "#3d2b24", "#4c382f"]], .5),
  schwinge: schwingen({ x: ["#352c28", "#433934", { saum: ["#54473f", .08] }] }, { x: "#4b403a", HS: "#5d534d", AS: "#5d534d" }),
  schwanz: { laengen: [4.9, 5.0, 5.0, 4.9, 4.7, 4.4], breite: 1.05, winkel: -6 }, bilder: wippend(-6, 14),
}));
