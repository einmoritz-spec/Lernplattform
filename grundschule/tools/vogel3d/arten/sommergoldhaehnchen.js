/* Sommergoldhähnchen: wie das Wintergoldhähnchen gebaut, aber breiter weißer Überaugenstreif, schwarzer Augenstrich, schwarze Scheitelseiten (über der Stirn verbunden), oranger Scheitel, bronzegelber Halsfleck, moosgrün und unten weißlich */
const WG = require("./wintergoldhaehnchen.js");
const W = [242, 242, 236], S = [18, 19, 17], GELB = [248, 200, 20], ORANGE = [240, 104, 18], BRONZE = [208, 158, 16];
const kopf = mann => function (o) {
  const { dx, dy, z } = o, r = (o.zufall - .5) * .05, strich = (x0, x1) => o.auf(x0 - .14, x0 + .08, dx + r) * o.auf(x1 + .10, x1 - .10, dx);
  /* bronzegelber Fleck an der Halsseite, läuft in den Rücken aus */
  o.misch(BRONZE, .85 * o.auf(1.25, .45, Math.hypot((o.x - .35) / .80, (o.y - 4.45) / .48) + r * 3) * o.auf(.55, .8, o.z));
  if (o.Z.kopf > .15 || o.y > 4.3) {
    const s = o.auf(.25, .45, z);
    /* weißer Überaugenstreif, weißer Fleck unter dem Auge */
    o.misch(W, o.auf(.13, .08, Math.abs(dy - (.34 - .05 * Math.max(0, -dx - .5))) + r * .7) * strich(-1.0, .74) * s);
    o.misch(W, o.auf(1.15, .8, Math.hypot((dx + .02) / .44, (dy + .31) / .12) + r * 4) * s);
    /* schwarzer Augenstrich und Bartstreif */
    o.misch(S, o.auf(.15, .10, Math.abs(dy + .01 + .07 * Math.max(0, -dx - .3)) + r * .7) * strich(-.95, .86) * s);
    { const t = Math.max(0, Math.min(1, (.72 - dx) / .80)), b = dy - (-.20 - .38 * t); o.misch(S, .9 * o.auf(.075, .035, Math.abs(b) + r * .5) * strich(-.10, .74) * s); }
    /* Scheitel: Schwarz läuft über der Stirn zusammen, darin Orange */
    const h = dy - .05 * dx + r;
    o.misch(S, o.auf(.40, .46, h) * o.auf(-1.18, -.96, dx + r) * o.auf(1.0, .86, dx));
    const m = o.auf(.46, .38, z + r) * o.auf(.49, .54, h) * o.auf(-1.10, -.9, dx + r) * o.auf(.60, .48, dx);
    o.misch(GELB, m);
    o.misch(mann ? ORANGE : [242, 190, 6], m * (mann ? o.auf(.40, .28, z + r) : .7));
  }
};
module.exports = {
  ...WG, id: "sommergoldhaehnchen", name: "Sommergoldhähnchen",
  auge: { ...WG.auge, ring: [30, 26, 22] },
  farben: { ruecken: [96, 130, 30], schulter: [104, 134, 32], buerzel: [124, 150, 40], oberschwanz: [90, 112, 36], bauch: [222, 222, 212], brust: [208, 206, 192], flanke: [186, 186, 164], steiss: [226, 226, 214], hose: [168, 168, 140], halsseite: [128, 134, 70], kopf: [132, 134, 104], nacken: [112, 130, 52], kehle: [212, 208, 190], wange: [150, 150, 128], stirn: [156, 134, 90] },
  extra: kopf(true),
  kleider: { w: { extra: kopf(false) } }
};
