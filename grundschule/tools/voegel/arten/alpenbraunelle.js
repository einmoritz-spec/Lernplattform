/* braucht: gartenrotschwanz heckenbraunelle */
/* Alpenbraunelle. 15 bis 17,5 cm, Spannweite 31 cm. Kopf und Brust grau, Kehle weiß mit feinen dunklen Punkten, Flanken breit rostrot gestrichelt,
   schwärzliches Flügelfeld zwischen zwei weißen Punktreihen, Schnabel am Grund gelb */
{
  const m = 1.17, H = nach(ARTEN.heckenbraunelle, m, {}), cm = v => v * m, punkt = (c, x) => (i) => ({ c: i % 2 ? c : t => t > .88 ? "#ecebe5" : c, ...x });
  art("alpenbraunelle", nach(ARTEN.heckenbraunelle, m, {
    name: "Alpenbraunelle", latein: "Prunella collaris", laenge: 17, groesse: 48, bein: { farbe: "#a8674e", hoseFarbe: "#a2917e" }, auge: { farbe: "#5e2a1a", pupille: .5 }, schwanz: { winkel: 18 },
    schnabel: { farbe: (t, h, z, ob) => t > .55 || ob && h > .75 ? "#3d3530" : "#d8b03a" },
    offen: { hs: H.offen.hs.map(v => v * 1.15), arm: H.offen.arm * 1.14, hand: H.offen.hand * 1.14 },
    farbe: zonen([
      [p => p.kx > -.25 && p.kx < 1.1 && p.ky < -.50 && p.ky > -1.45 && p.z < .8 * m, "#cfcdc7", "#e2e0da", p => p.w > .45 ? { muster: ["#2f2d2d", 4, .34], b: .3 } : {}],
      [p => oval(-.45, -.05, .55, .30, p.kx, p.ky, .5) > .55 + .4 * p.r, "#7f7a72", "#8c877f"],
      [p => p.kx > -1.3 && p.ky > -1.25, "#787877", "#8a8a88"],
      [p => p.v > .2 + .1 * p.r, "#80684f", "#927a60", { muster: ["#30251f", 1, .40] }],
      [p => p.z > cm(.85) && p.x < cm(1.9 + .3 * p.r) && p.y < cm(3.6 + .75 * p.z / m + .3 * p.r), "#b5a592", "#c8baa6", p => p.w > .35 ? { c: p.w > .7 ? "#9a5a3c" : "#84503a", l: 1.7, b: .22 } : { l: 1.3 }],
      [p => p.y > cm(3.5), "#82827f", "#949491"], [immer, "#a29d94", "#b3aea5"]], .5),
    schwinge: schwingen({ HS: saum("#3f342d", "#8a7159", .14), AS: saum("#3b302a", "#93704f", .18), TF: saum("#3a2f29", "#9a7a5a", .22), GD: punkt("#2c2522", { saum: ["#5a4335", .08] }), MD: punkt("#2a2422"), HD: punkt("#2a2422"), KD: ["#77706a", "#878079"], ST: { c: t => t > .93 ? "#d8cdb9" : "#43372f" }, x: { c: "#7f674f", muster: ["#30251f", 1, .36] } }, { x: "#a8998a" }), bilder: undefined,
  }));
}
