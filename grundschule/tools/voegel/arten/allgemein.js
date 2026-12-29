/* Grundformen der Singvögel. Alle Längen in cm, m vergrößert die ganze Grundform; danach überschreibt jede Art, was bei ihr anders ist. */
const strecke = (v, m) => Array.isArray(v) ? v.map(q => strecke(q, m)) : typeof v === "number" ? v * m : v;
function vergroessert(a, m) {
  const teil = (o, namen) => { const r = { ...o }; for (const k of namen) if (r[k] !== undefined) r[k] = strecke(r[k], m); return r; }, form = o => ({ ...o, form: o.form.map(q => [q[0], ...q.slice(1).map(v => v * m)]), laenge: o.laenge * m });
  const kette = K => K.map(p => [p[0] * m, p[1] * m, ...(p[2] === undefined ? [] : [p[2] * m]), ...(p[3] === undefined ? [] : [p[3]])]), H = {};
  for (const [n, h] of Object.entries(a.haltungen)) H[n] = h.kette ? { ...h, kette: kette(h.kette) } : h;
  return { ...a, kette: kette(a.kette), plus: a.plus && a.plus.map(p => [...p.slice(0, 7).map(v => v * m), p[7]]), schnabel: form(a.schnabel), bein: teil(a.bein, ["ort", "lauf", "dicke", "zehe", "hose", "hoseFeder", "fuss"]),
    feder: teil(a.feder, ["kopf", "rumpf"]), fluegel: teil(a.fluegel, ["schulter", "spitze", "hoehe"]), offen: teil(a.offen, ["ort", "arm", "hand", "hs", "breite", "tiefe"]), schwanz: teil(a.schwanz, ["ort", "laengen", "breite", "weite"]), haltungen: H };
}
/* Überschreiben bis in die zweite Ebene */
function abart(a, b) { const r = { ...a }; for (const [k, v] of Object.entries(b)) r[k] = v && typeof v === "object" && !Array.isArray(v) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k]) ? { ...a[k], ...v } : v; return r; }

/* Kleine Singvögel: Maß Blaumeise. Kugeliger Rumpf, Kopf ohne Hals aufgesetzt, Lauf kurz, Schenkel im Bauchgefieder */
const KLEINVOGEL = {
  kette: [[-2.75, 2.25, .5, 1.05], [-1.75, 2.62, 1.12, 1.04], [-.55, 3.1, 1.74, 1.02], [.62, 3.78, 1.98, .98], [1.32, 4.72, 1.72, .96], [1.68, 5.62, 1.38, .97], [1.85, 6.1, 1.24, .97]],
  halsAb: 4, kopfAb: 5.2,
  plus: [[2.3, 5.85, .28, .72, .7, .6, .5]],
  schnabel: { ort: [.92, -.14], winkel: -8, laenge: .78, unter: .94, form: [[0, .22, -.2, .2, -.02], [.4, .17, -.14, .14, -.02], [.8, .07, -.07, .06, -.02], [1, -.01, -.03, .01, -.02]], farbe: t => M("#33373c", "#1f2226", t) },
  auge: { ort: [.46, .08], r: .135, farbe: "#1d130c", ring: "#14110f" },
  bein: { ort: [-.1, 2.35, .72], lauf: 1.5, dicke: .075, zehe: .8, farbe: "#4d5966", hose: .55, hoseFeder: .5, hoseFarbe: "#c9c28c", fuss: [.5, 0], neig: 28 },
  feder: { kopf: .23, rumpf: .36 },
  fluegel: { schulter: [1.72, 4.25], spitze: [-3.35, 2.3], hoehe: 2.2, bogen: .03, schulterfedern: .75, schirm: .72, ende: .2, flanke: .1 },
  offen: { ort: [1.2, 5.0, 1.35], arm: 2.6, hand: 1.7, hs: [2.4, 3.6, 4.1, 4.3, 4.3, 4.2, 4.0, 3.8, 3.7, 3.6], breite: .42, tiefe: 3.5, nAS: 9, winkel: [16, 86, .8] },
  schwanz: { ort: [-2.5, 2.35], n: 12, laengen: [4.5, 4.6, 4.6, 4.55, 4.45, 4.3], breite: .7, ruhe: 3, winkel: 20 },
  schlag: { amp: 55, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-2.9, 4.6, .5], [-1.9, 4.68, 1.05], [-.65, 4.8, 1.55], [.65, 5, 1.7], [1.75, 5.35, 1.5], [2.6, 5.68, 1.3], [3.05, 5.85]], beine: false, faecher: 20 } },
};
/* Körper um die Hüfte drehen (+ = aufrechter) und heben; Beine reichen dann weiter hinunter */
function gestellt(a, grad, dy = 0) {
  const [hx, hy] = a.bein.ort, c = Math.cos(grad * G), s = Math.sin(grad * G), d = ([x, y, ...r]) => [hx + (x - hx) * c - (y - hy) * s, hy + (x - hx) * s + (y - hy) * c + dy, ...r];
  return { ...a, kette: a.kette.map(d), plus: a.plus && a.plus.map(d), bein: { ...a.bein, ort: d(a.bein.ort) }, fluegel: { ...a.fluegel, schulter: d(a.fluegel.schulter), spitze: d(a.fluegel.spitze) }, schwanz: { ...a.schwanz, ort: d(a.schwanz.ort), winkel: a.schwanz.winkel + grad } };
}
/* Picken: der ganze Körper kippt über den Beinen nach vorn, der Schwanz geht hoch */
const gebeugt = (a, grad = 34, kopf = -30) => ({ kette: gestellt(a, -grad).kette.map(p => p.slice(0, 3)), kopf, schwanz: 4 });
/* fertige Art: Grundform + Eigenes, Picken ergänzt */
function singvogel(form, eigen) {
  const a = abart(form, eigen), f = a.haltungen.flug, steil = K => Math.atan2(K[1][1] - K[0][1], K[1][0] - K[0][0]) / G;
  return { ...a, haltungen: { picken: gebeugt(a), ...a.haltungen, flug: { ...f, schwanz: 1 - a.schwanz.winkel + steil(a.kette) - steil(f.kette) } } };   // Schwanz im Flug immer waagerecht
}
/* Bildausschnitt nach hinten rücken, damit lange Schwänze ganz ins Bild passen */
const nachHinten = d => l => l.map(q => ({ ...q, blick: { ...q.blick, mitte: [-d, 0] } }));
/* weiches, schmales Kleingefieder */
const flaum = (c, x) => ({ c, l: 1.35, b: .25, heb: .15, ...x });

/* Drosseln: Maß Amsel (25 cm). Gestreckter, Brust voll, Hals erkennbar, Läufe kräftig */
const DROSSEL = {
  kette: [[-5.8, 5.5, .8, 1.05], [-4.0, 6.0, 2.0, 1.05], [-1.4, 6.8, 3.05, 1.02], [1.2, 8.0, 3.3, .98], [2.9, 9.7, 2.75, .96], [4.0, 11.3, 2.05, .96], [4.5, 12.2, 1.78, .95]],
  halsAb: 3.8, kopfAb: 5.2,
  plus: [[5.4, 11.95, .3, 1.15, .95, .9, .8]],
  schnabel: { ort: [.98, -.12], winkel: -8, laenge: 2.0, unter: .95, bogen: -.03, form: [[0, .42, -.40, .36, -.05], [.35, .36, -.30, .27, -.05], [.75, .19, -.17, .13, -.05], [.94, .03, -.10, .05, -.05], [1, -.05, -.08, .01, -.06]], farbe: t => M("#d48a1e", "#d99a2c", t) },
  auge: { ort: [.44, .10], r: .165, farbe: "#24170e", ring: "#15110d" },
  bein: { ort: [-.2, 5.6, 1.35], lauf: 3.3, dicke: .15, zehe: 1.9, farbe: "#5b4a3c", hose: .85, hoseFeder: .9, hoseFarbe: "#333", fuss: [.9, 0], neig: 24 },
  feder: { kopf: .42, rumpf: .68 },
  fluegel: { schulter: [3.9, 9.4], spitze: [-7.4, 5.0], hoehe: 4.3, bogen: .035, schulterfedern: .8, schirm: .68, ende: .2, flanke: .08 },
  offen: { ort: [2.2, 10.2, 2.2], arm: 5.0, hand: 3.3, hs: [6.2, 7.9, 8.4, 8.5, 8.3, 7.9, 7.5, 7.1, 6.9, 6.8], breite: .8, tiefe: 6.6, nAS: 9, winkel: [14, 86, .8] },
  schwanz: { ort: [-5.3, 5.7], n: 12, laengen: [10, 10.1, 10.1, 10, 9.8, 9.4], breite: 1.55, ruhe: 3, winkel: 17 },
  schlag: { amp: 48, hub: 10, falte: 44 },
  haltungen: { ruhe: {}, flug: { kette: [[-6.2, 9.4, .8], [-4.3, 9.6, 1.9], [-1.5, 9.8, 2.75], [1.4, 10.2, 2.95], [3.8, 10.8, 2.45], [5.7, 11.4, 1.95], [6.8, 11.75]], beine: false, faecher: 20 } },
};
/* Rabenvögel: Maß Rabenkrähe (47 cm). Kräftiger Kopf und Schnabel, befiederte Schenkel sichtbar, schreitende Haltung */
const RABENVOGEL = {
  kette: [[-11.4, 10.6, 1.6, 1.05], [-8.0, 11.8, 4.0, 1.05], [-2.8, 13.8, 5.8, 1.02], [2.4, 16.6, 6.1, .98], [6.4, 20.2, 4.9, .95], [9.1, 23.4, 3.75, .93], [10.3, 25.2, 3.4, .92]],
  halsAb: 3.8, kopfAb: 5.2,
  plus: [[12.1, 24.9, .5, 2.5, 2.0, 1.7, 1.6]],
  schnabel: { ort: [1.02, -.14], winkel: -8, laenge: 5.0, unter: .93, form: [[0, 1.05, -.95, .85, -.12], [.3, 1.0, -.8, .68, -.14], [.6, .72, -.62, .46, -.18], [.85, .22, -.44, .24, -.24], [1, -.42, -.46, .04, -.42]], farbe: t => M("#23262b", "#15171a", t) },
  auge: { ort: [.50, .14], r: .145, farbe: "#22150d", ring: "#0f0f10" },
  bein: { ort: [-.6, 11.2, 2.6], lauf: 6.0, dicke: .38, zehe: 3.9, farbe: "#1f2124", hose: 2.3, hoseFeder: 1.7, hoseFarbe: "#1d1f24", fuss: [1.4, 0], neig: 18 },
  feder: { kopf: .85, rumpf: 1.4 },
  fluegel: { schulter: [8.2, 19.8], spitze: [-18, 8.0], hoehe: 8.6, bogen: .035, schulterfedern: .6, schirm: .66, ende: .2, flanke: .06 },
  offen: { ort: [4.2, 20.6, 4.2], arm: 15, hand: 9.5, hs: [13, 17.5, 20, 20.8, 20.4, 18.6, 16.4, 15.2, 14.6, 14.2], breite: 1.75, tiefe: 14.5, nAS: 11, winkel: [15, 85, .82], finger: 5 },
  schwanz: { ort: [-10.6, 11], n: 12, laengen: [17, 17.1, 17, 16.7, 16.2, 15.4], breite: 3.5, ruhe: 3.5, winkel: 24 },
  gleiten: { arm: 9, hand: -2, pfeil: 0, pfeilHand: 10, biegung: .08 }, schlag: { amp: 36, hub: 8, falte: 32 },
  haltungen: { ruhe: {}, flug: { kette: [[-12, 19.2, 1.6], [-8.4, 19.6, 3.8], [-2.6, 20, 5.1], [3, 20.6, 5.4], [7.8, 21.6, 4.5], [11.6, 22.6, 3.6], [13.8, 23.2]], beine: false, faecher: 24 } },
};
