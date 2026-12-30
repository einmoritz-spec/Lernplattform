/* Gemeinsames der Rohrsänger und Schwirle: weicher Übergang von Kehle zu Brust, Bürzelseite über der Flügelspitze */
"use strict";
module.exports = {
  /* K Kehle, B Brust, W Wange: Kinn und Kehle hell, nach unten und zu den Seiten auslaufend, ohne Kante und ohne dunkles Band darunter */
  kehle(o, K, B, W) {
    const { dx, dy, y, auf } = o, z = Math.abs(o.z), vorn = auf(-.75, .0, dx) * auf(3.7, 4.0, y), r = (o.zufall - .5) * .14;
    o.misch(W, .85 * vorn * auf(-.18, -.42, dy + r) * auf(1.2, .9, dx));
    o.misch(B, vorn * auf(-.46, -.85, dy + r) * auf(-.55, .1, dx));
    o.misch(K, vorn * auf(-.26, -.50, dy + r - .10 * auf(.4, .9, dx)) * auf(-.35, .45, dx - .3 * (z - .6)) * auf(3.95, 4.6, y + r));
    if (y > 4.7) o.m = { ...o.m, staerke: 0 };
  },
  /* Seite über der Flügelspitze wie der Bürzel, sonst blitzt der helle Steiß durch */
  buerzel(o, F) { if (o.x < -.6) o.misch(F, o.auf(2.75, 3.05, o.y) * o.auf(-.6, -1.0, o.x)); }
};
