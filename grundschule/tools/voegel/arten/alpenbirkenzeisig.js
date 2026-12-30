/* braucht: erlenzeisig */
/* Alpenbirkenzeisig. 12 cm, Spannweite 21 cm. Braun gestrichelt mit karminroter Stirn und schwarzem Kinn, Männchen mit rosa Brust; turnt in Lärchen- und Kiefernzweigen */
{
  const st = (c = "#3b2b20", b = .3) => ({ muster: [c, 1, b] });
  const N = (e, rosa) => abart(ARTEN.erlenzeisig, { latein: "Acanthis cabaret", laenge: 12, bein: { farbe: "#3b302c", hoseFarbe: "#cdbda6" }, schnabel: { laenge: .85, farbe: (t, h) => M("#d2ad52", "#4a4038", Math.max(h * .25, weich(.55, .95, t))) },
    farbe: zonen([[p => oval(.36, .62, .52, .36, p.kx, p.ky, .1) > .5 + .4 * (p.r - .5) + .15 * (p.w - .5), "#9c2029", "#b13038"], [p => oval(.86, -.52, .30, .28, p.kx, p.ky, .1) > .5 && Math.abs(p.kz) < .5 || p.kx > .62 && Math.abs(p.ky) < .13, "#26211f", "#332c29"], [p => rosa && p.x > .9 && p.y > 2.7 && p.y < 5.1 && p.v < .1, "#c06468", "#cf7a7a", p => p.w > .7 ? { c: "#d9a79c" } : {}], [p => p.kx > -1.4 && p.ky > -1.1, "#8a6c50", "#9a7c5e", st("#54402f", .2)], [p => p.v > .2, "#6f5238", "#80613f", st()], [p => p.z > .55 && p.x < 1.4 && p.y > 1.9 && p.w > .35, "#bb9d7c", "#c9ad8c", st("#4a3728", .34)], [immer, "#ded5c5", "#e8e0d2"]], .56),
    schwinge: schwingen({ HS: { c: "#352b25", saum: ["#94785a", .1] }, AS: { c: "#352b25", saum: ["#94785a", .14] }, TF: { c: "#35291f", saum: ["#b18f68", .22] }, HD: "#352b25", GD: { c: t => t > .76 ? "#d3b48c" : "#3a2d23" }, MD: { c: t => t > .7 ? "#c6a67e" : "#4a3828" }, ST: { c: "#352b25", saum: ["#94785a", .12] }, SF: ["#6f5238", "#80613f", { muster: ["#36281d", 1, .24] }], x: ["#6b5038", "#7a5d42"] }, { x: "#d8cbb6" }), ...e });
  art("alpenbirkenzeisig", N({ name: "Alpenbirkenzeisig" }, true)); art("alpenbirkenzeisig-w", N({ name: "Alpenbirkenzeisig, Weibchen" }, false));
}
