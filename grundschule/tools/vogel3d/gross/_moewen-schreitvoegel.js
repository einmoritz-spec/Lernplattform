/* Gemeinsames für Möwen, Seeschwalben und Schreitvögel. Die Werkstattmaße sind je Art skaliert, darum alles relativ zum eigenen Blatt. */
"use strict";
const klemm = x => Math.max(0, Math.min(1, x)), mi = (a, b, t) => a + (b - a) * t, auf = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* Lage einer Stelle im angelegten Flügel: u 0 Bug bis 1 Spitze, v 0 Unterkante bis 1 Oberkante (wie in gross.js) */
function imFluegel(W, x, y) {
  const A = W.schulter, B = W.spitze, L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], o = a[0] > 0 ? 1 : -1, q = [-a[1] * o, a[0] * o];
  const u = ((x - A[0]) * a[0] + (y - A[1]) * a[1]) / L, H = W.hoehe * mi(mi(.55, 1, auf(-.02, .2, u)), W.ende ?? .16, auf(.3, 1, u));
  return [u, ((x - A[0]) * q[0] + (y - A[1]) * q[1] - (W.bogen ?? .06) * L * Math.sin(Math.PI * klemm(u))) / H + .5];
}
/* Körpergefieder unter dem Flügel in dessen Farbe: sonst blitzt der helle Rumpf durch die Lücken und zerhackt die Felder. Nur an den Seiten, der Rücken bleibt. */
const unterlegt = (alt, W, farbe, ab) => function (p) { const [u, v] = imFluegel(W, p.x, p.y); if (p.s < .6 && u > ab && u < 1.05 && v > -.02 && v < .92 && Math.abs(p.z) > W.hoehe * .1) return { c: farbe, b: .3, l: .8, heb: 0 }; return alt.farbe.call(this, p); };
/* Schlanke Schwingenspitze: außen am längsten, nach innen rasch kürzer, breiter überlappt */
const spitzig = (alt, f, breit) => ({ breite: alt.offen.breite * breit, hs: alt.offen.hs.map((v, i) => v * (f[i] ?? 1)) });
function moewe(alt) {
  const W = alt.fluegel, h = W.hoehe, S = alt.schwanz;
  return { auge: { r: alt.auge.r * (alt.kapuze && alt.auge.pupille === undefined ? 1.15 : 1.28) },
    /* Spitzen liegen flach knapp über dem Schwanz, der Schwanz rückt dafür hoch */
    fluegel: { spitze: [W.spitze[0] - h * .12, W.spitze[1] - h * .18], ende: .06, bogen: .03 },
    schwanz: { ort: [S.ort[0], S.ort[1] - h * .025], winkel: 1, breite: S.breite * 1.2 },
    offen: spitzig(alt, [1.13, 1.03, .99, .96, .95], 1.3),
    bein: { flug: [-1, .75] },
    d3: { gleiten: .35, wesen: { gewichte: { gruendeln: 0, tauchen: 0, schwimmen: 5, picken: 1.4, rufen: .9, schwanzwackeln: .4 }, ruf: 4, schnabelruf: .6, schlag: alt.laenge > 50 ? 2.6 : 3.2, vform: .12 } } };
}
function seeschwalbe(alt) {
  const m = alt.offen.arm / 13, d = 1.8 * m, W = alt.fluegel, h = W.hoehe, S = alt.schwanz, runter = p => p && p.length ? [p[0], p[1] - d, ...p.slice(2)] : p, H = {};
  for (const [n, x] of Object.entries(alt.haltungen)) H[n] = x.kette ? { ...x, kette: x.kette.map(runter) } : x;
  /* kurze Beine, schlanker Rumpf, flacher Kopf; Flügel lang über den Gabelschwanz hinaus */
  return { kette: alt.kette.map((p, i) => [p[0], p[1] - d, p[2] * (i > 0 && i < 6 ? .9 : i >= 6 ? .95 : 1), p[3]]), plus: alt.plus && alt.plus.map(runter), haltungen: H,
    farbe(p) { return alt.farbe.call(this, { ...p, y: p.y + d }); },
    fluegel: { schulter: [W.schulter[0], W.schulter[1] - d], spitze: [W.spitze[0] * 1.14, W.spitze[1] - d - h * .15], hoehe: h * .9, ende: .06, bogen: .025 },
    schwanz: { ort: [S.ort[0], S.ort[1] - d - h * .12], winkel: -2, breite: S.breite * 1.2 },
    offen: { ...spitzig(alt, [1.14, 1.02, 1, .96, .95], 1.3), ort: [alt.offen.ort[0], alt.offen.ort[1] - d, alt.offen.ort[2]] },
    bein: { ort: [alt.bein.ort[0], alt.bein.ort[1] - d, alt.bein.ort[2]], lauf: alt.bein.lauf * .8, flug: [-1, .8] }, auge: { r: alt.auge.r * 1.18 },
    d3: { gleiten: .15, wesen: { gewichte: { schreiten: .5, picken: .2, lauern: 0, putzen: 1.5, rufen: 1.2 }, ruf: 3, schnabelruf: .6, schlag: 3.2, schritt: .45, vform: .1 } } };
}
const reiher = () => ({ d3: { gleiten: .35, wesen: { gewichte: { lauern: 4.5, schreiten: 2.2, picken: .8, rufen: .2 }, schrittdauer: .55, schritt: .7, ruf: 1, schlag: 2 } } });
/* Störche klappern statt zu rufen, lauern nicht, sondern schreiten suchend */
const storch = () => ({ d3: { wesen: { gewichte: { schreiten: 4.5, picken: 3, lauern: 0, rufen: .6 }, schrittdauer: .45, ruf: 9, schnabelruf: .18, schlag: 2, vform: .05 } } });
module.exports = { imFluegel, unterlegt, spitzig, moewe, seeschwalbe, reiher, storch };
