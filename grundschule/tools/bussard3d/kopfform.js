"use strict";
module.exports = ({ kugel, kegel, weich }) => {
/* Kopf: flacher runder Scheitel, Überaugenwulst, Wangen, nach vorn schmal in den Schnabel */
function kopf(p) { const q = [p[0], p[1], Math.abs(p[2])];
  let d = kugel(p, [6.5, 33.35, 0], [3.95, 3.15, 3.45], -.06); d = weich(d, kugel(p, [6.7, 31.9, 0], [3.3, 2.5, 3.5], -.1), 1.2); d = weich(d, kugel(p, [9.0, 33.0, 0], [2.35, 1.95, 1.75], -.22), 1.2);
  d = weich(d, kegel(p, [9.6, 32.75, 0], [11.1, 32.6, 0], 1.45, .92)[0], .8); d = weich(d, kegel(q, [9.4, 34.55, 1.45], [6.4, 34.95, 2.75], .34, .45)[0], .9);
  /* Mulde vor und um das Auge */ d = -weich(-d, kugel(q, [8.7, 33.35, 3.6], [1.9, .95, 1.35], 0), .9); return d; }
return kopf; };
