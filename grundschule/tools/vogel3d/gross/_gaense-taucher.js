/* Gemeinsames für Gänse, Schwäne, Taucher, Rallen, Kormoran und Tölpel in 3D.
   gans(alt, X, {...}): Körper, Flügel, Schwanz und Haltungen aus einer Vorlage in Graugans-Einheiten (cm der Graugans, Wasserlinie y = 17),
   m skaliert auf die Art, hals kürzt oder streckt den Hals. Die Flügel liegen lang und in Schuppenreihen auf dem Körper,
   die Handschwingen kreuzen über dem Schwanz. Dafür ist das Heck ein schmaler Keil: läge es breit, steckten die Schwingen darin. */
"use strict";
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), auf = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const KETTE = [[-27, 27.4, 1.5, 1.3], [-20.5, 25.4, 4.3, 1.3], [-10, 23.2, 8.4, 1.28], [1, 22.4, 10.2, 1.2], [10.4, 23.4, 9.3, 1.1], [16, 28.6, 6, 1.02], [17, 35.6, 4.1, 1], [16.2, 42.4, 3.2, 1], [16.8, 47.8, 3.15, .95], [19.4, 50.4, 3.35, .84]];
const POSEN = {
  schlaf: { beine: false, kette: [[], [], [], [], [], [15, 29], [16.2, 33.5, 5], [14.4, 36.6, 4.2], [11.4, 38, 3.8], [8.2, 37.4]], gier: 165, nick: -24 },
  putzen: { beine: false, kette: [[], [], [], [], [], [16.4, 29.4], [18.4, 35.6], [17.4, 41.4], [14.6, 44.6], [11.4, 44]], gier: -116, nick: -40 },
  picken: { kette: [[], [], [], [], [10.6, 22.2], [17.6, 20], [24.4, 21.2, 4.3], [30.2, 18, 3.4], [33.2, 13], [34.4, 9.2]], kopf: -84 },
  gruendeln: { beine: false, kette: [[], [], [], [], [11, 22.6], [18.6, 23.6], [25.6, 23.2, 4.2], [32.4, 22.4, 3.3], [38, 21.4], [41, 20.6]], kopf: -20 },
  flug: { kette: [[-26, 25.4], [-20, 25, 4.4], [-10, 24.6, 7.8], [1, 25, 9.2], [10.4, 26.2, 8], [18, 27.6, 5.4], [25.4, 28.8, 3.9], [32.6, 29.8, 3.3], [38.4, 30.6], [41.8, 31]], beine: false, faecher: 34 },
};
/* Mulde für den angelegten Flügel: ohne sie schaut das Körpergefieder fleckig zwischen den Schwingen durch */
const MULDE = [[-6, 26.6, 13.6, 17, 6.2, 3.9, 1.2, true], [-19, 28, 8.6, 9, 4.6, 3.2, 1.2, true]];
/* Hals strecken: alles ab dem sechsten Kettenpunkt um Höhe 28 */
const strecke = (K, h) => K.map((p, i) => p.length && i > 5 ? [p[0], 28 + (p[1] - 28) * h, ...p.slice(2)] : p);
const mal = (K, m) => K.map(p => p.length ? [p[0] * m, p[1] * m, ...(p.length > 2 ? [p[2] * m] : []), ...p.slice(3)] : p);
/* Oben am Halsansatz kurze, anliegende Federn: lange sträuben sich beim Picken zu einem Buckel, weil der Hals dort knickt */
const nackenglatt = (p, f) => { const a = auf(.28, .4, p.s) * auf(.72, .62, p.s) * auf(.1, .45, p.v); return a > 0 && !f.kahl ? { ...f, l: (f.l || 1) * (1 - .65 * a), heb: (f.heb ?? .1) * (1 - a), b: (f.b ?? .4) * (1 + .35 * a) } : f; };
function gans(alt, X, { m = 1, hals = 1, dick = 1, kopf = 1, auge = 1.3, mehr = [], farbe, schwinge, schwanz = {}, fluegel = {}, schnabel = 1, d3 = {} }) {
  const K0 = KETTE.map((p, i) => i > 5 ? [p[0], p[1], p[2] * dick * (i > 7 ? kopf : 1), p[3]] : p), K = strecke(K0, hals), o = K[9], posen = {}, dy = 17 * m - (alt.linie || 0), hoch = p => p && [p[0], p[1] + dy, ...p.slice(2)];
  for (const [n, h] of Object.entries(POSEN)) posen[n] = { ...h, kette: mal(n === "putzen" ? strecke(h.kette, .5 + hals * .5) : h.kette, m) };
  return {
    kette: mal(K, m), linie: 17 * m, halsAb: 5, kopfAb: 8.2,
    plus: [[o[0] + 2.7, o[1] - .8, 0, 2.6, 2.4, 1.9, 1.6], [o[0] - .3, o[1] - 1.7, 1.0, 2.0, 1.5, 1.3, 1.2], ...mehr.map(p => [o[0] + p[0], o[1] + p[1], ...p.slice(2)]), ...MULDE].map(p => p.map((x, i) => i < 7 ? x * m : x)),
    offen: { ort: hoch(alt.offen.ort) }, bein: { ort: hoch(alt.bein.ort), ...(alt.bein.fuss ? { fuss: hoch(alt.bein.fuss) } : {}) },
    auge: { r: alt.auge.r * auge },
    schnabel: { ort: [alt.schnabel.ort[0] - .14, alt.schnabel.ort[1]], form: alt.schnabel.form.map(([t, a, b, c, d]) => [t, a * schnabel, b * schnabel, c * schnabel, d * schnabel]) },
    fluegel: { schulter: [13 * m, 26.2 * m], spitze: [-35 * m, 30.2 * m], hoehe: 14.5 * m, bogen: .035, schulterfedern: 1.2, schirm: .80, ende: .13, flanke: .2, armEnde: .70, gd: .05, frei: 1, ...fluegel },
    schwanz: { ort: [-24.5 * m, 26.8 * m], winkel: -4, laengen: [13.5, 13.4, 13, 12.2, 11.2].map(x => x * m), breite: 3.9 * m, ruhe: 13, dach: .45, n: 16, ...schwanz },
    haltungen: { ruhe: { beine: false }, ...posen },
    farbe(p) { p = gerade(p, this.kette); return nackenglatt(p, farbe.call(this, { ...p, X: p.x / m, Y: p.y / m, Z: p.z / m })); },
    schwinge,
    d3: { ...d3, wesen: { ...d3.wesen, gewichte: { tauchen: 0, gruendeln: 2, picken: 1.6, schwimmen: 5, ...(d3.wesen || {}).gewichte } } },
  };
}
/* weißes Heck: Grenze läuft vom Bauch schräg nach hinten oben unter den Flügel */
const heck = (p, vor = -13) => p.s < .5 && p.X < vor - Math.max(0, p.Y - 18) * .75 + p.w * 1.2;
/* heller Rand rund um die Feder. Der Zeichner franst die Spitze der Decken aus, darum beginnt das Band schon davor */
const schuppe = (c, saum, breit = .22, ab = .80) => ({ c: t => t > ab ? saum : c, saum: [saum, breit] });
/* Schuppenflügel: dunkle Decken mit sauberem hellem Rand. c Grundfarbe, saum Rand, hand Schwingen, vorn Flügelbug und Handdecken (im Flug hell) */
const schuppen = (X, { c, c2 = c, saum, breit = .22, hand = "#2a2624", arm = hand, vorn, schwanz, unten = "#8e8983", schwinge = "#6b655f" }) => (g, i, n, seite) => {
  if (seite === "u") return g === "HS" || g === "AS" ? { c: schwinge } : g === "ST" ? schwanz : { c: unten };
  switch (g) {
    case "HS": return { c: hand, saum: [X.M(hand, saum, .35), .10] };
    case "AS": return { c: arm, saum: [X.M(arm, saum, .8), .16] };
    case "HD": return { c: X.M(vorn || c, c, .8) };
    case "ST": return schwanz;
    case "KD": return schuppe(i < 8 && vorn ? X.M(vorn, c, .5) : X.M(c, c2, i % 3 / 2), saum, breit);
    case "TF": return schuppe(X.M(c, c2, i % 3 / 2), saum, breit * .7, .92);
    default: return schuppe(X.M(c, c2, i % 3 / 2), saum, breit);
  }
};
/* Schwan in cm des Höckerschwans, Wasserlinie y = 0. hals: gerade (Singschwan) oder geschwungen */
const schwan = (alt, X, { gerade = 0, warm = "#e9e4d8", stolz = 1 } = {}) => {
  const { M } = X, K = [[-50, 18, 1.8, 1.4], [-41, 15, 6, 1.35], [-22, 11, 13.6, 1.25], [-3, 9.4, 16.4, 1.2], [13, 9.4, 15, 1.12], [24.5, 13, 10.4, 1.05], [30, 21, 6.6, 1], ...(gerade ? [[29.6, 31, 4.9, 1], [28.8, 42, 4.1, 1], [29.4, 52.5, 3.9, 1], [32.4, 60, 4.0, .95], [38, 62, 4.3, .84]] : [[30.8, 31, 4.9, 1], [28, 41.4, 4.2, 1], [27.6, 51.4, 3.9, 1], [32, 59.4, 4.0, .95], [38.6, 60.4, 4.4, .84]])];
  const A = alt.kette[11], d = [K[11][0] - A[0], K[11][1] - A[1]], weiss = c => ({ c, saum: ["#ddd8c8", .12] });
  return {
    kette: K, plus: [...alt.plus.map((p, i) => i ? [p[0] + d[0] - .8, p[1] + d[1] - .6, 0, 1.8, 1.8, 1.4, .6] : [p[0] + d[0], p[1] + d[1], ...p.slice(2)]), [-9, 16, 22, 28, 8.4, 5.2, 2, true], [-34, 20, 13.6, 15, 5.4, 4.8, 2, true]],
    fluegel: { schulter: [20, 16], spitze: [-57, 19.5], hoehe: 23, bogen: .065, schulterfedern: 1.25, schirm: .84, ende: .13, flanke: .12, armEnde: .72, gd: .05, frei: 1 },
    auge: { r: alt.auge.r * 1.75, vor: .35 },
    schwanz: { ort: [-46, 17.4], winkel: -10, laengen: [19, 18, 16, 13.4, 11], breite: 5.6, ruhe: 12, dach: .5 },
    haltungen: { /* Kopf liegt auf dem Rücken auf */ schlaf: { kette: [[], [], [], [], [], [], [29, 19], [31, 25, 5.4], [28.4, 29.2, 4.6], [24, 31.6, 4.5], [18.6, 32, 4.7], [13, 30.6]], gier: 166, nick: -22 },
      gruendeln: { beine: false, kette: [[], [], [], [], [14, 9], [26, 10.6], [36.6, 11.4], [47, 11.6, 5], [58, 11.4, 4.2], [68, 11.2, 4], [77, 11], [83, 11]], kopf: -14 },
      picken: { beine: false, kette: [[], [], [], [], [13.6, 8.8], [25.4, 10.2], [34.6, 14.6], [44.4, 15.8, 5], [52, 12, 4.3], [56.4, 3.6, 4], [58, -5], [58.8, -11]], kopf: -82 } },
    farbe(p) { const f = nackenglatt(p, alt.farbe.call(this, p)), h = f.c; if (f.kahl) return f;  /* Stirnfedern kurz, sonst stehen sie über Schnabel und Auge */ const st = p.s > .86 ? X.weich(.0, .5, p.kx) : 0; return p.s > .5 ? { ...f, l: (1.2 - st * .8) * (p.s < .72 && p.v > .1 ? .55 : 1), heb: 0, b: .34 + st * .1, c: M("#eceae4", warm, X.weich(.55, .95, p.s) * .8 + p.w * .1) } : nackenglatt(p, { c: M("#efeee9", "#e6e4dd", p.w), l: 1.1, b: .46, heb: .05 }); },
    schwinge(g, i, n, seite) { return seite === "u" ? { c: "#e4e2db" } : weiss(M("#f6f4e2", "#efeddb", i % 3 / 2)); },
    d3: { schlag: 2.2, farbtreue: .92, wesen: { tempo: 1, gewichte: { tauchen: 0, gruendeln: 2.4, picken: 1.6, schwimmen: 6, putzen: 2, fluegelschlagen: .6 } } },
  };
};
/* Mulde im Rumpf für den angelegten Flügel, r größter Halbmesser des Rumpfes, Mitte des Flügels bei x, y (alles cm der Art) */
const mulde = (r, x, y, tief = 1) => [[x, y, 1.36 * r, 1.65 * r, .60 * r, (.36 + .05 * tief) * r, .12 * r, true], [x - 1.25 * r, y + .12 * r, .90 * r, .9 * r, .45 * r, (.27 + .05 * tief) * r, .12 * r, true]];
/* Kettenpunkte ab n um Faktor dünner */
const duenn = (K, f, von = 5, bis = 8) => K.map((p, i) => i >= von && i < bis ? [p[0], p[1], p[2] * f, p[3]] : p);
/* Taucher: Flügel in Rückenfarbe, helle Armschwingen nur im Flug zu sehen (angelegt schaut nur die dunkle Spitze heraus) */
const rueckenfluegel = (alt, X, c, c2, saum) => (g, i, n, seite) => { const o = alt.schwinge(g, i, n, seite); if (seite === "u") return o; const f = X.M(c, c2, i % 3 / 2); return g === "HS" ? { c: X.M(c, "#1c1917", .35) } : g === "AS" ? { c: t => t > .42 ? f : "#efece5" } : g === "ST" ? o : { c: f, saum: [saum, .14] }; };
const TAUCHER = { gruendeln: 0, picken: 0, tauchen: 4.5, schwimmen: 5, putzen: 2, schwanzwackeln: 0, fluegelschlagen: .4, schuetteln: .5 };
/* Der Zeichner nimmt für p.v (Bauch −1, Rücken 1) die Richtung der Haut. In der Mulde stimmt die nicht, dort entstehen Flecken: v aus der Höhe rechnen */
const gerade = (p, K) => { if (p.s > .55) return p; let j = 0; while (j < K.length - 2 && K[j + 1][0] < p.x) j++; const a = K[j], b = K[j + 1], t = klemm((p.x - a[0]) / (b[0] - a[0] || 1)), y = a[1] + (b[1] - a[1]) * t, r = a[2] + (b[2] - a[2]) * t; return { ...p, v: klemm((p.y - y) / r, -1, 1) }; };
module.exports = { nackenglatt, gerade, gans, schwan, heck, schuppe, schuppen, klemm, auf, KETTE, mulde, duenn, rueckenfluegel, TAUCHER };
