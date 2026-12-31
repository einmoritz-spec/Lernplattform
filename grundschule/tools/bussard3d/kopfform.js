"use strict";
module.exports = ({ kugel, kegel, weich }) => {
/* Kopf: flacher runder Scheitel, Überaugenwulst, Wangen, nach vorn schmal in den Schnabel */
function kopf(p) { const q = [p[0], p[1], Math.abs(p[2])];
let d = kugel(p, [6.2, 33.4, 0], [3.8, 3.15, 3.4], -.06); d = weich(d, kugel(p, [6.0, 32.1, 0], [3.2, 2.6, 3.85], -.1), 1.2); d = weich(d, kugel(p, [8.6, 33.3, 0], [2.5, 2.15, 1.55], -.34), 1.2);
  d = weich(d, kegel(p, [9.2, 32.5, 0], [11.0, 32.45, 0], 1.4, .55)[0], .8); d = weich(d, kegel(q, [9.6, 34.35, 1.2], [6.9, 34.95, 2.55], .38, .38)[0], .7);
  /* Mulde vor und um das Auge */ d = -weich(-d, kugel(q, [8.9, 33.35, 3.5], [2.2, 1.05, 1.5], 0), .8); return d; }
return kopf; };
