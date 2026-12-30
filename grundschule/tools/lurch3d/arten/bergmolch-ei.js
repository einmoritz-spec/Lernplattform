/* Ei des Bergmolchs: das Weibchen legt es einzeln ab und faltet mit den Hinterbeinen ein Blatt darum (waldwissen.net) */
"use strict";
const { M, auf } = require("../teile.js"), gruen = [36, 66, 26], hell = [66, 96, 38], S = [[-1.2, -.3, 0, .20], [-1.0, 2.4, .1, .19], [-1.15, 5, 0, .17], [-.9, 7.6, .1, .15], [-1.1, 10.2, 0, .12], [-1.0, 12, 0, .08]];
const farbe = (u, r) => ({ c1: M(M(gruen, hell, .5 * u + .25 * Math.sin(u * 40) ** 8), [118, 148, 74], 1 - auf(.03, .10, Math.abs(r - .5))), alpha: .985, glanz: .6, licht: .6, korn: .2 });
const blatt = (y, w, l, hang) => { const c = Math.cos(w), s = Math.sin(w), L = [], Q = []; for (let i = 0; i <= 8; i++) { const t = i / 8, b = .78 * Math.sin(Math.PI * Math.min(1, .10 + t * .90)) ** .7, x = l * t, h = y + .5 * Math.sin(t * 2.2) - hang * t * t; L.push([-1.05 + x * c - b * s, h, x * s + b * c]); Q.push([-1.05 + x * c + b * s, h, x * s - b * c]); } return { basis: L, rand: Q, n: 60, m: 10, farbe }; };
/* Das gefaltete Blatt: läuft nach rechts, schlägt um und kommt unter dem Ei zurück */
const F = [[-1.0, 5.55, .22], [.2, 5.95, .75], [1.5, 6.10, 1.02], [2.7, 6.0, 1.05], [3.55, 5.55, 1.0], [3.75, 4.75, .95], [3.3, 4.02, .92], [2.3, 3.72, .82], [1.2, 3.85, .55], [.45, 4.1, .12]];
module.exports = { name: "Ei des Bergmolchs", zusatz: "Einzeln in ein Blatt gewickelt.", bauart: "still", wasser: true, laenge: 2.4, massstab: .2, netz: .075, bildweite: .52, wiegt: .025, feinei: 26, korn: 5,
  gelenke: { achse: [...Array.from({ length: 9 }, (_, i) => [-7 + i * .3, 4.8]), [-3, 4.8], [-1, 4.8], [1, 4.8], [2.2, 4.8], [5, 4.8]] }, teile: [{ k: "A", strang: S }], schief: 1,
  saeume: [{ basis: F.map(p => [p[0], p[1], p[2]]), rand: F.map(p => [p[0], p[1], -p[2]]), n: 110, m: 12, farbe }, ...[[1.6, .5, 4.2, .4], [2.6, 3.5, 4.0, .6], [5.4, 2.7, 4.4, .5], [7.9, -.5, 4.0, .2], [8.1, 2.5, 4.0, .3], [10.4, .7, 3.2, -.4], [10.5, 3.9, 3.2, -.4]].map(a => blatt(...a))],
  gallert: [{ m: [1.95, 4.86, 0], r: [.98, .74, .74], keim: [.42, .40, .40], farbe: [118, 92, 62], hell: [212, 200, 166] }], auge: { r: 0 }, farbe: () => ({ c1: gruen, korn: .3, glanz: .5 }) };
