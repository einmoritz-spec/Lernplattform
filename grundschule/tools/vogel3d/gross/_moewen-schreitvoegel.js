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
/* Weiß und Grau des Rumpfs kühler: im warmen Licht wirkt es sonst cremefarben und der Flügel daneben wie aufgeklebt. Nimmt auch Farbverläufe */
const zahl = c => typeof c === "string" ? [1, 3, 5].map(i => parseInt(c.length < 7 ? c[(i + 1) / 2].repeat(2) : c.slice(i, i + 2), 16) / 255) : c;
const kuehl = c => { if (typeof c === "function") return (t, q) => kuehl(c(t, q)); const f = zahl(c), w = auf(.72, .84, Math.min(...f)), g = Math.max(...f) - Math.min(...f) < .1 ? auf(.2, .4, Math.min(...f)) * (1 - w) : 0; return f.map((x, i) => Math.min(1, x * (1 + ([.985, 1.0, 1.045][i] - 1) * w + ([.982, .987, 1.034][i] - 1) * g))); };
/* glatt: kurze, anliegende Federn am Halsansatz, sonst stehen sie beim gesenkten Hals wie ein Kamm hoch. 2: Möwen und Seeschwalben, noch kürzer und weiter in Rücken und Hals */
const weiss = (f, glatt) => function (p) { let r = f.call(this, p); if (glatt && p.s > (glatt > 1 ? .30 : .40) && p.s < (glatt > 1 ? .82 : .68) && p.v > -.35) r = { ...(r.c ? r : { c: r }), l: Math.min(r.l ?? 1, glatt > 1 ? .32 : .6), b: Math.max(r.b ?? .36, glatt > 1 ? .42 : .4), heb: 0 };
  /* am Auge kurz und flach, damit Lidring und Iris sauber rund bleiben */ const E = this.auge; if (E && !E.vorn && p.s > .7 && Math.hypot(p.kx - E.ort[0], p.ky - E.ort[1]) < E.r * 2.3) r = { ...(r.c ? r : { c: r }), l: .32, b: .3, heb: 0 };
  return r.c ? { ...r, c: kuehl(r.c), ...(r.saum ? { saum: [kuehl(r.saum[0]), r.saum[1] * .6] } : {}) } : { c: kuehl(r) }; };
/* Rücken, Schultern und alles unter dem angelegten Flügel in der Mantelfarbe, Rand aus kurzen Federn. ab, bis: Anfang vorn und Ende hinten in u */
const mantel = (alt, W, [m1, m2], ab = -.015, bis = .8) => function (p) {
  const [u, v] = imFluegel(W, p.x, p.y), rand = (p.w - .5) * .03;
  if (p.s < .66 && u > ab + rand + .10 * Math.max(0, v - .75) && u < bis && v > .02 + rand + .30 * auf(.12, -.06, u)) return { c: (t, q) => { const a = zahl(m1), b = zahl(m2); return a.map((x, i) => mi(x, b[i], p.w)); }, b: .34, l: .7, heb: .02 };
  const r = alt.farbe.call(this, p); return u > -.22 && u < 0 && p.s < .66 && v > -.2 ? { ...(r.c ? r : { c: r }), l: .7, b: .38 } : r;
};
/* Möwen. Maße der Kette in Einheiten der Lachmöwe, k: hals (Fülle), flach (niedriger Scheitel der Großmöwen), kopf (Größe) */
function moewe(alt, kleid, X, k = {}) {
  const m = alt.offen.arm / 14, W0 = alt.fluegel, h = W0.hoehe, S = alt.schwanz, hals = k.hals ?? 1, kopf = k.kopf ?? 1, flach = k.flach ?? 0, mal = K => K.map(p => [p[0] * m, p[1] * m, ...(p[2] === undefined ? [] : [p[2] * m]), ...(p[3] === undefined ? [] : [p[3]])]);
  /* Der Nacken läuft schräg und voll in den Rücken, die Brust ist rund */
  const W = { ...W0, schulter: [7.3 * m, 14.9 * m], spitze: [W0.spitze[0] - h * .12, W0.spitze[1] - h * .10], hoehe: h * 1.02, ende: .07, bogen: .035 };
  const land = [[-10.7, 10.1], [-7.8, 10.4], [-3.4, 11], [1.4, 12.1], [5.5, 14.1], [7.3, 16.9], [8.2, 19.2], [9.9, 21]];
  const M1 = k.mantel || ["#a6aeb4", "#afb7bc"];
  return { kette: mal([[-11, 12.9, 1.2, 1.2], [-8, 12.4, 2.7, 1.15], [-3.5, 11.9, 4.1, 1.1], [1.5, 12.1, 4.8, 1.05], [5.7, 13.8, 4.35, 1.0], [7.5, 16.5, 3.45 * hals, .98], [8.5, 18.8, 2.8 * hals, .97], [10.1, 20.6, 2.5 * kopf, .92]]),
    plus: mal([[11.6, 20.4 - flach * .2, 0, 1.9 + flach * .3, 1.65 - flach * .2, 1.4, 1]]).map(p => [p[0], p[1], 0, p[3] * 1, 1.65 * m, 1.4 * m, 1 * m]),
    farbe: weiss(mantel(alt, W, M1), 2),
    auge: { r: alt.auge.r * (alt.kapuze && alt.auge.pupille === undefined ? 1.05 : k.auge ?? 1.08) },
    fluegel: { schulter: W.schulter, spitze: W.spitze, hoehe: W.hoehe, ende: W.ende, bogen: W.bogen },
    schwanz: { ort: [S.ort[0], S.ort[1] + h * .09], winkel: 1, breite: S.breite * 1.2 },
    offen: spitzig(alt, [1.13, 1.03, .99, .96, .95], 1.3),
    /* Picken: nur der Schnabel taucht ein, nicht der Kopf */ haltungen: { land: { kette: mal(land) }, picken: { kette: mal([[-10.6, 13.1], [-7.8, 12.7], [-3.3, 12.2], [1.6, 12.6, 4.2], [6.2, 13.7, 3.8], [9.6, 14.6, 3.2], [12.2, 14.6, 2.6], [14, 13.7]]), kopf: -46 } },
    bein: { flug: [-1, .75] },
    d3: { gleiten: .35, wesen: { gewichte: { gruendeln: 0, tauchen: 0, schwimmen: 5, picken: 1.4, rufen: .9, schwanzwackeln: .4 }, ruf: 4, schnabelruf: .6, schlag: alt.laenge > 50 ? 2.6 : 3.2, vform: .12 } } };
}
/* Unterseite der Flügel heller und kühler, sie liegt im Schatten und wirkt sonst braun */
const unten = f => (g, i, n, seite) => { const r = f(g, i, n, seite); if (seite !== "u") return r; const hell = c => typeof c === "function" ? (t, q) => hell(c(t, q)) : (() => { const x = zahl(c); return Math.min(...x) < .4 ? x : kuehl(x.map(y => Math.min(1, y * 1.09))); })(); return r.c ? { ...r, c: hell(r.c) } : { c: hell(r) }; };
/* Schirmfedern mit breitem weißem Ende: der weiße Halbmond vor den schwarzen Spitzen */
const halbmond = (alt, c) => (g, i, n, seite) => { if (seite !== "u" && g === "TF") return { c: t => t > .80 ? "#e9e9e8" : c }; if (seite !== "u" && g === "AS") return { c: t => t > .93 ? "#e9e9e8" : c }; return alt.schwinge(g, i, n, seite); };
/* Winterkleid: feine graubraune Striche auf weißem Kopf, dichter um Auge und Nacken */
const gestrichelt = f => function (p) { const r = f.call(this, p); if (p.s < .60 || p.ky < -1.9) return r; const n = .60 + .16 * auf(.2, 1.1, p.kx) + .2 * auf(-.4, -1.6, p.ky); return p.w > n ? { c: "#a3988a", b: .15, l: 1, heb: .02 } : { c: kuehl("#e9e8e5"), b: .32, l: 1 }; };
const grossmoewe = (farben, k = {}) => (alt, kleid, X) => { alt = roh(alt); const g = moewe(alt, kleid, X, { mantel: farben, auge: 1.12, ...k }); return { ...g, ...(kleid ? { farbe: gestrichelt(g.farbe) } : {}), schwinge: unten(halbmond(alt, farben[0])) }; };
function seeschwalbe(alt, kleid, X, k = {}) {
  alt = roh(alt);
  const m = alt.offen.arm / 13, d = 1.8 * m, W0 = alt.fluegel, h = W0.hoehe, S = alt.schwanz, runter = p => p && p.length ? [p[0], p[1] - d, ...p.slice(2)] : p, H = {}, M1 = k.mantel || ["#a3abb1", "#aeb5ba"];
  for (const [n, x] of Object.entries(alt.haltungen)) H[n] = x.kette ? { ...x, kette: x.kette.map(runter) } : x;
  const W = { ...W0, schulter: [W0.schulter[0] + .3 * m, W0.schulter[1] - d + .2 * m], spitze: [W0.spitze[0] * 1.14, W0.spitze[1] - d - h * .22], hoehe: h * .98, ende: .13, bogen: .01 };
  const gefieder = { farbe(p) { return alt.farbe.call(this, { ...p, x: p.x + .3 * m * auf(.62, .9, p.s), y: p.y + d + 2.1 * m * auf(.6, .86, p.s) }); } };
  /* kurze Beine, schlanker Rumpf, flacher Kopf; Nacken läuft in den Rücken; Flügel lang über den Gabelschwanz hinaus */
  return { kette: alt.kette.map((p, i) => [p[0] - (i === 5 ? .5 * m : i === 6 ? .3 * m : 0), p[1] - d - (i >= 7 ? 2.1 : i === 6 ? 1.5 : i === 5 ? .7 : 0) * m, p[2] * (i > 0 && i < 5 ? .92 : i === 5 ? 1.02 : i === 6 ? .95 : .95), /* Hals schmaler als der Rumpf, sonst wirken sie von vorn wie Pinguine */ (p[3] ?? 1) * (i === 5 ? .9 : i === 6 ? .84 : i >= 7 ? .92 : 1)]), plus: alt.plus && alt.plus.map(p => { const q = runter(p); q[1] -= 2.1 * m; return q; }), haltungen: H,
    farbe: weiss(mantel(gefieder, W, M1, -.01, .75), 2),
    fluegel: { schulter: W.schulter, spitze: W.spitze, hoehe: W.hoehe, ende: W.ende, bogen: W.bogen },
    schwanz: { ort: [S.ort[0], S.ort[1] - d - h * .01], winkel: 0, breite: S.breite * 1.2 },
    offen: { ...spitzig(alt, [1.14, 1.02, 1, .96, .95], 1.3), ort: [alt.offen.ort[0], alt.offen.ort[1] - d, alt.offen.ort[2]] },
    bein: { ort: [alt.bein.ort[0], alt.bein.ort[1] - d, alt.bein.ort[2]], lauf: alt.bein.lauf * .8, dicke: alt.bein.dicke * .8, flug: [-1, .8] }, auge: { r: alt.auge.r * 1.18 }, schwinge: unten((...a) => alt.schwinge(...a)),
    d3: { gleiten: .15, wesen: { gewichte: { schreiten: .5, picken: .2, lauern: 0, putzen: 1.5, rufen: 1.2, strecken: 0 /* der lange Flügel reicht tiefer als die kurzen Beine und stäke im Boden */ }, ruf: 3, schnabelruf: .6, schlag: 3.2, schritt: .45, vform: .1 } } };
}
/* Im Flug liegt der Kopf fast auf den Schultern, der Hals hängt als Sack darunter */
const reiherflug = alt => ({ flug: { ...alt.haltungen.flug, kette: [...alt.haltungen.flug.kette.slice(0, 5), [27.6, 44, 4.9], [32.6, 42.4, 4.1], [34, 45.6, 3.4], [31, 48.2, 2.9], [33.6, 50, 2.4], [38, 50]] } });
const reiher = alt => ({ haltungen: reiherflug(alt), bein: { flug: [-1.4, .10] }, d3: { gleiten: .35, wesen: { flugschwanz: .2, gewichte: { lauern: 4.5, schreiten: 2.2, picken: .8, rufen: .2 }, schrittdauer: .55, schritt: .7, ruf: 1, schlag: 2 } } });
/* Kurzer Schwanz, der unter den Flügelspitzen verschwindet */
const kurzschwanz = (alt, f = .78) => ({ laengen: alt.schwanz.laengen.map(v => v * f), breite: alt.schwanz.breite * 1.1 });
/* Störche klappern statt zu rufen, lauern nicht, sondern schreiten suchend */
const storch = () => ({ bein: { flug: [-1.4, .32] }, d3: { bau: "steher", gleiten: .5, wesen: { beinzug: .35, flugschwanz: .32, gewichte: { schreiten: 4.5, picken: 3, lauern: 0, rufen: .6 }, schrittdauer: .45, ruf: 9, schnabelruf: .18, schlag: 2, vform: .05 } } });
/* Rumpf um die Hüfte flacher legen (grad), der Hals behält seine Richtung und wandert mit. Farben und Schmuck rechnen weiter in den alten Maßen. e: Änderungen der Art */
function flacher(alt, grad, e) {
  const w = -grad * Math.PI / 180, co = Math.cos(w), si = Math.sin(w), H = alt.bein.ort, K = alt.kette, n = K.length - 1, a = 4, dreh = (p, f = 1) => { const c = Math.cos(w * f), s = Math.sin(w * f), x = p[0] - H[0], y = p[1] - H[1]; return [H[0] + x * c - y * s, H[1] + x * s + y * c, ...p.slice(2)]; };
  const A = dreh(K[a]), q = [K[a + 1][0] - K[a][0], K[a + 1][1] - K[a][1]], ch = Math.cos(w * .4), sh = Math.sin(w * .4), B = [A[0] + q[0] * ch - q[1] * sh, A[1] + q[0] * sh + q[1] * ch], d = [B[0] - K[a + 1][0], B[1] - K[a + 1][1]], mit = p => [p[0] + d[0], p[1] + d[1], ...p.slice(2)];
  const kette = K.map((p, i) => i <= a ? dreh(p) : mit(p)), zur = (x, y) => { const X = x - H[0], Y = y - H[1]; return [H[0] + X * co + Y * si, H[1] - X * si + Y * co]; }, f = e.farbe || alt.farbe, W = { ...alt.fluegel, ...e.fluegel }, S = { ...alt.schwanz, ...e.schwanz };
  return { ...e, kette, plus: (alt.plus || []).map((p, i) => { if (!i) return mit(p); const q = dreh(p); /* Schenkelgefieder anliegend, sonst hängt es im Flug als Beutel */ q[1] += q[4] * .45; q[4] *= .72; return q; }), fluegel: { ...e.fluegel, schulter: dreh(W.schulter), spitze: dreh(W.spitze) }, offen: { ...e.offen, ort: dreh(alt.offen.ort) }, schwanz: { ...e.schwanz, ort: dreh(S.ort) },
    farbe(p) { const t = klemm(p.s * n - a), r = zur(p.x, p.y), alte = Object.create(this, { kette: { value: K } }); return f.call(alte, { ...p, x: mi(r[0], p.x - d[0], t), y: mi(r[1], p.y - d[1], t) }); },
    ...(alt.zusatz && alt.name.includes("Pracht") ? { zusatz(v, h) { const V = Object.create(v); V.seite = (x, y) => v.seite(...dreh([x, y])); V.nah = (x, y, z) => v.nah(...dreh([x, y, z])); V.feder = (l, b, i, j, g, ...r) => v.feder(l, b, i, j, (t, q) => { const o = g(t, q), N = o.n; return { ...o, p: dreh(o.p), n: [N[0] * co - N[1] * si, N[0] * si + N[1] * co, N[2]] }; }, ...r); alt.zusatz.call(this, V, h); } } : {}) };
}
/* Flügelfarben ohne die Kühlung der Fernbilder (Vogel.kuehl) */
const roh = alt => alt.schwingeRoh ? { ...alt, schwinge: alt.schwingeRoh } : alt;
/* Schnabel: Länge und Höhe gegenüber der Werkstatt */
const schnabel = (alt, l, h) => ({ laenge: alt.schnabel.laenge * l, form: alt.schnabel.form.map(p => [p[0], ...p.slice(1).map(x => x * h)]) });
module.exports = { roh, schnabel, flacher, imFluegel, unterlegt, spitzig, kuehl, weiss, mantel, grossmoewe, halbmond, unten, kurzschwanz, moewe, seeschwalbe, reiher, storch };
