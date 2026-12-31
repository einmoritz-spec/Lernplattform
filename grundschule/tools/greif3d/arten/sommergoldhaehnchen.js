/* Sommergoldhähnchen. Gebaut wie das Wintergoldhähnchen (bau dort), aber breiter weißer Überaugenstreif, schwarzer Augenstrich, weißer Halbmond unter dem Auge, schwarzer Bartstreif,
   schwarze Scheitelseiten, die über der Stirn zusammenlaufen, oranger (Weibchen gelber) Scheitel, bronzegelber Fleck an der Halsseite, leuchtend moosgrüner Rücken, weißliche Unterseite */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), WG = require("./wintergoldhaehnchen.js");
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: 1, breit: .22, heb: .12, ...extra });
const SCHW = [24, 24, 20], WEISS = [242, 242, 236], BRONZE = [206, 152, 32];
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q, w, F }) {
  const n = (r - .5) * .24, h = y - .06 * x + n * .5, schwarz = () => feder(V.mi(SCHW, [40, 40, 34], z * z));
  /* Scheitel: Orange zwischen Schwarz, das über der Stirn zusammenläuft */
  if (h > 1.7 && x > -3.6 + n && x < 2.6) {
    if (q < 1.3 + n * .6 && x < 1.5 + n) return feder(!w && q < 1.0 + n * .4 ? V.mi([242, 100, 16], [250, 128, 20], z) : V.mi([250, 194, 16], [252, 214, 40], z), { heb: .3 });
    return schwarz();
  }
  /* weißer Überaugenstreif */
  if (h > .72 && x > -2.9 + n && x < 2.35 + n) return feder(V.mi(WEISS, [226, 228, 224], z));
  /* Augenstrich */
  if (Math.abs(y + .04 * Math.max(0, -x)) < .56 + n - .1 * Math.max(0, x - 1.5) && x > -2.2 + n && x < 3.2) return schwarz();
  /* weißer Halbmond unter dem Auge */
  if (Math.hypot(x / 1.9, (y + 1.02) / .42) < 1 + n) return feder(WEISS);
  { const t = Math.max(0, Math.min(1, (2.2 - x) / 2.6)), b = y - (-.75 - 1.25 * t); if (x > -.4 && x < 2.5 && Math.abs(b) + n * .4 < .26) return feder([52, 50, 40]); }
  const hals = auf(-1.3, -3.0, x + n * 3) * auf(-3.8, -2.2, y + n * 3) * auf(-5.0, -3.2, x);
  let c = V.mi(F.kopf, F.gesicht, auf(-.3, -1.8, y + n));
  c = V.mi(c, F.brust, auf(-2.0, -3.3, y + n));
  c = V.mi(c, F.ruecken2, auf(-3.2, -4.6, x + n) * auf(-2.6, -1.4, y));
  c = V.mi(c, BRONZE, hals * (.55 + .5 * z));
  return feder(c, { kehle: auf(-2.2, -3, y) });
}
module.exports = kleid => WG.bau(kleid, { name: "Sommergoldhähnchen", saat: 10, ring: [34, 30, 24], kopffarbe,
  F: { gesicht: [204, 198, 174], kopf: [158, 156, 122], ruecken: [122, 136, 34], ruecken2: [140, 152, 42], brust: [216, 212, 196], bauch: [230, 230, 220], flanke: [186, 184, 156], steiss: [228, 228, 216], buerzel: [146, 160, 44], saum: [178, 186, 56], schulterfleck: [172, 158, 36] } });
