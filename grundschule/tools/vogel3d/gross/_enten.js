/* Schwimmenten, Tauchenten und Säger in 3D: Körper nach Fotos schwimmender Vögel neu geformt.
   Warum: die Maße der Werkstatt gelten für kleine Seitenbilder. In 3D war der Rumpf zu lang und flach, der Kopf zu klein, das Ergebnis sah
   aus wie eine Lockente aus Holz. Hier bekommt jede Art eine neue Körperlinie in cm, der Wasserspiegel ist y = 0. Farben, Muster, Schmuck
   und Haltungen der Werkstatt werden auf die neue Form umgerechnet, ihre Koordinaten bleiben also gültig. */
"use strict";
const mi = (a, b, t) => a + (b - a) * t;
/* Entenschnabel [Länge, oben, unten, halbe Breite, Spalt] in Kopfhalbmessern: hoher Ansatz, flache Mulde, vorn breit und stumpf gerundet */
const ENTE = [[0, .50, -.36, .42, -.17], [.12, .42, -.36, .40, -.175], [.28, .29, -.345, .38, -.17], [.45, .175, -.32, .385, -.16], [.62, .11, -.295, .42, -.15], [.76, .09, -.28, .45, -.14], [.87, .085, -.27, .45, -.135], [.94, .06, -.265, .39, -.13], [.98, .01, -.245, .27, -.125], [1, -.06, -.20, .12, -.12]];
/* Rumpf der Stockente [x, y, Halbmesser, Breite], Schwanzansatz bis Halsgrund */
const RUMPF = {
  schwimm: [[-20.5, 8.2, 1.7, 1.45], [-16, 6.5, 4.4, 1.36], [-8.5, 4.9, 7.5, 1.26], [0, 4.6, 8.9, 1.2], [7.5, 5.3, 8.2, 1.14], [13.2, 7.6, 6.0, 1.06]],
  tauch: [[-20.5, 3.6, 1.7, 1.5], [-16, 3.6, 4.4, 1.42], [-8.5, 3.6, 7.7, 1.32], [0, 3.8, 9.1, 1.26], [7.5, 4.6, 8.2, 1.18], [13.0, 7.0, 6.1, 1.08]],
  saeger: [[-23, 3.0, 1.7, 1.5], [-17.5, 3.2, 3.6, 1.42], [-9, 3.0, 6.3, 1.34], [1, 3.1, 7.5, 1.28], [9.5, 3.9, 6.6, 1.18], [14.6, 6.3, 4.8, 1.08]],
};
/* o: typ, m Maßstab zur Stockente, lang/hoch Streckung des Rumpfs, tief Verschiebung nach unten, kopf [x, y, Halbmesser, Breite],
   hals [Halbmesser unten, oben], schwung (Hals nach hinten gebogen, cm), schnabel (Länge gegenüber der Werkstatt), backe, fluegel, schwanz ... */
function form(alt, X, o) {
  const { rahmen, V } = X, KN = 60, m = o.m, T = RUMPF[o.typ || "schwimm"], lx = m * (o.lang ?? 1), hy = m * (o.hoch ?? 1), tief = o.tief ?? 0;
  const K = o.kopf, /* heck hebt das Hinterteil, brust wölbt sie vor, ruecken wölbt ihn auf, alles in cm der Stockente */ rumpf = T.map((p, i) => [(p[0] + (i === 5 ? (o.brust ?? 0) : 0)) * lx, (p[1] + (o.heck ?? 0) * [1, .62, .15, 0, 0, 0][i] + (o.ruecken ?? 0) * [0, .2, .5, .5, .2, 0][i]) * hy - tief, (p[2] + (o.ruecken ?? 0) * [0, .2, .5, .5, .2, 0][i]) * hy, p[3] * (o.breit ?? 1)]), B = rumpf[5], h = o.hals || [K[2] * .9, K[2] * .86], sg = o.schwung ?? .25 * m;
  const kette = [...rumpf, [mi(B[0], K[0], .42) - sg * .6, mi(B[1], K[1], .46), h[0], 1], [mi(B[0], K[0], .72) - sg, mi(B[1], K[1], .78), h[1], .97], [K[0], K[1], K[2], K[3] ?? .96]];
  /* alt → neu: am Kopf starr, am Rumpf entlang der Körperlinie */
  const A = alt.kette, kA = A.at(-1), f = K[2] / kA[2], Ro = rahmen(A.map(p => [p[0], p[1], p[2], p[3] ?? 1])), Rn = rahmen(kette);
  const amKopf = p => [K[0] + (p[0] - kA[0]) * f, K[1] + (p[1] - kA[1]) * f, ...p.slice(2)], zurueckKopf = (x, y) => [kA[0] + (x - K[0]) / f, kA[1] + (y - K[1]) / f];
  const zurueck = (x, y, S) => { const s = Math.min(KN - 1e-6, Math.max(0, S * KN)), i = s | 0, t = s - i, g = (R, k, j) => mi(R[i][k][j], R[i + 1][k][j], t), q = mi(Ro[i].r, Ro[i + 1].r, t) / mi(Rn[i].r, Rn[i + 1].r, t), dx = x - g(Rn, "c", 0), dy = y - g(Rn, "c", 1), a = (dx * g(Rn, "t", 0) + dy * g(Rn, "t", 1)) * q, b = (dx * g(Rn, "u", 0) + dy * g(Rn, "u", 1)) * q; return [g(Ro, "c", 0) + a * g(Ro, "t", 0) + b * g(Ro, "u", 0), g(Ro, "c", 1) + a * g(Ro, "t", 1) + b * g(Ro, "u", 1), q]; };
  const st = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  /* Oberkante der Flanke: vorn hoch, nach hinten abfallend, wie die langen Flankenfedern liegen */ const wolbe = o.farbe ? () => 0 : (x, s) => s > .62 ? 0 : (o.wolbe ?? 1) * (st(-14, 3, x / lx) * (1 - st(8, 13, x / lx)));
  const dreh0 = o.farbe || alt.farbe, dreh = { call: (a, p) => { const b = wolbe(p.X, p.s) * st(1.5 * hy, 5 * hy, p.Y); return dreh0.call(a, b ? { ...p, y: p.y - b * 1.5 / (p.q || 1), v: p.v - b * .13 } : p); } };
  const farbe = p => { const [x, y, q] = zurueck(p.x, p.y, p.s); let c = dreh.call(alt, { ...p, x, y, z: p.z * q, X: p.x, Y: p.y }); /* Lidhaut: gross.js fragt dafür genau eine Stelle ab. Bei glänzenden Köpfen heller, sie glänzt selbst nicht mit und stand als schwarzer Fleck ums Auge */
    if (Math.abs(p.x - lid[0]) < 1e-6 && Math.abs(p.y - lid[1]) < 1e-6 && c.glanz > .4) return { c: V.mul(wert(c), 2.1) };
    return unterm(putz(c && c.c ? { ...c } : { c }, p), p); };
  /* Unter dem angelegten Flügel kurzes, glattes Gefieder, sonst stechen die Körperfedern durch Spiegel und Schirmfedern */
  const unterm = (c, p) => { if (p.s > .66 || fluegel.flanke > .3) return c; const a = fluegel.schulter, b = fluegel.spitze, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ex = (b[0] - a[0]) / L, ey = (b[1] - a[1]) / L, u = ((p.x - a[0]) * ex + (p.y - a[1]) * ey) / L, w = Math.abs(-(p.x - a[0]) * ey + (p.y - a[1]) * ex) / fluegel.hoehe; return u > .2 && u < .95 && w < .55 ? { ...c, l: .45, b: .7, heb: 0 } : c; };
  /* Federn an Farbgrenzen kürzer, sonst franst jede Kante wie ein Sägeblatt aus. Glänzende Köpfe dichter, sonst blitzt dunkle Haut durch */
  const wert = c => { const q = c && c.c ? c.c : c; return X.F(typeof q === "function" ? q(.7, 0) : q); }, roh = p => { const [x, y, q] = zurueck(p.x, p.y, p.s); return wert(dreh.call(alt, { ...p, x, y, z: p.z * q, X: p.x, Y: p.y })); };
  const putz = (c, p) => { const amK = p.s > .72, e = amK ? K[2] * .12 : (o.weich ?? .95) * m; let d = 0; const c0 = wert(c), g0 = [...c0]; const D = .7 * e, L = amK ? [[e, 0], [-e, 0], [0, e], [0, -e]] : [[e, 0], [-e, 0], [0, e], [0, -e], [D, D], [-D, D], [D, -D], [-D, -D], [2 * e, 0], [-2 * e, 0]];
    for (const [a, b] of L) { const g = roh(amK ? { ...p, x: p.x + a, y: p.y + b, kx: p.kx + a / K[2], ky: p.ky + b / K[2] } : { ...p, x: p.x + a, y: p.y + b, v: p.v + b * .055 / m, s: Math.min(1, Math.max(0, p.s + a * dichteS)) }); for (let i = 0; i < 3; i++) g0[i] += g[i]; d = Math.max(d, Math.abs(g[0] - c0[0]) + Math.abs(g[1] - c0[1]) + Math.abs(g[2] - c0[2])); }
    /* Am Rumpf fließen Farbfelder über ein, zwei Federn ineinander, runde Federn statt Zacken */
    if (!amK && d > .12) { c.c = g0.map(x => x / (L.length + 1)); if (d > .4) { c.l = Math.min(c.l || 1, 1) * .7; c.b = Math.max(c.b || .4, .78); c.heb = .03; delete c.saum; } }
    if (!amK) { /* lange Flankenfedern schieben sich über den Flügelrand */ const u = p.x / lx, w = (p.y - (fluegel.schulter[1] - .42 * fluegel.hoehe)) / hy; if (!o.farbe && d < .4 && u > -13 && u < 9 && w > -5 && w < .5) { c.l = (c.l || 1) * 1.45; c.b = Math.max(c.b || .4, .5); } }
    else if (d > .45) { c.l = Math.min(c.l || 1, 1) * .55; c.b = Math.max(c.b || .4, .55); c.heb = .02; } else if (amK && (c.glanz || 0) > .4 && !(c.l > 1.3)) { c.l = (c.l || 1) * 1.2; c.b = Math.max(c.b || .4, .58); }
    /* rund ums Auge kurz, sonst ragen dunkle Zacken ins Auge */ if (amK) { const a = Math.hypot(p.x - K[0] - alt.auge.ort[0] * K[2], p.y - K[1] - alt.auge.ort[1] * K[2]) / er; if (a < 2.3) { c.l = Math.min(c.l || 1, 1) * .9; c.b = .95; c.heb = .01; } }
    if (o.weib && !amK && c.saum) { c.saum = [c.saum[0], c.saum[1] * .48]; c.b = Math.max(c.b || .4, .6); }
    if (o.zart && !amK && c.muster) c.muster = [X.F(c.muster[0]).map((x, i) => mi(x, wert(c)[i], o.zart)), ...c.muster.slice(1)];
    /* Weibchen: dunkle Federn mit hellem Saum wie Schuppen */ if (o.weib && !amK && c.muster && c.muster[1] === 4) { c.saum = [c.muster[0], o.saum ?? .09]; c.b = .62; delete c.muster; }
    /* Flanke: große, breite Federn mit wechselnder Helligkeit (dunkle Säume zerfallen hier in Punkte), die obersten am längsten, sie greifen über den Flügelrand */
    if (o.flanken && !o.weib && !amK && d < .3) { const u = p.x / lx, rand = fluegel.schulter[1] + (fluegel.spitze[1] - fluegel.schulter[1]) * (fluegel.schulter[0] - p.x) / (fluegel.schulter[0] - fluegel.spitze[0]) - .42 * fluegel.hoehe, w = (rand - p.y) / hy; if (u > -12 && u < 5.5 && w > -1.2 && w < 7) { const g = wert(c), z = Math.sin(p.x * 91.7 + p.y * 57.3) * 43758.5, h = z - Math.floor(z), oben = 1 - st(0, 5, w); c.c = V.mul(g, 1 + o.flanken * (h - .45)); c.l = 2.1 + .9 * oben; c.b = .52; c.heb = .1 + .12 * h * oben; if (c.muster && c.muster[1] > 5) c.muster = [c.muster[0], c.muster[1], c.muster[2] * 2.2]; } }
    /* am Schwanzansatz kurz, sonst steht eine einzelne Feder ab */ if (p.s < .05) { c.l = Math.min(c.l || 1, 1) * .55; c.heb = 0; }
    /* Nackenfalte: lange Federn, sie decken die Haut, wenn der Hals sich nach vorn streckt (Flug, Gründeln) */
    if (p.s > .52 && p.s < .80 && p.v > .4) { const a = st(.4, .75, p.v) * st(.52, .58, p.s) * (1 - st(.68, .74, p.s)); c.l = (c.l || 1) * (1 + 1.2 * a); c.b = Math.max(c.b || .4, .4 + .15 * a); c.heb = 0; }
    return o.feder ? o.feder(c, p, wert) || c : c; }, dichteS = .125 / (8.4 * lx);
  const er = alt.auge.r * (o.auge ?? 1.08) * K[2], lid = [K[0] + alt.auge.ort[0] * K[2] - er * 1.5, K[1] + alt.auge.ort[1] * K[2] + er * .6];
  const kopfTeil = p => p[0] > A[5][0] - 6 * (kA[2] / 3) && p[1] > A[4][1];
  const plus = [...(o.plus0 || alt.plus || []).map(p => kopfTeil(p) ? [...amKopf(p).slice(0, 2), ...p.slice(2, 7).map(x => x * f), ...p.slice(7)] : [kette[0][0] + (p[0] - A[0][0]) * m, kette[0][1] + (p[1] - A[0][1]) * m, ...p.slice(2)]),
    /* Backen: von vorn eine Birne */ ...(o.backe === 0 ? [] : [[K[0] + .10 * K[2], K[1] - .40 * K[2], .30 * K[2], .78 * K[2], .60 * K[2], .62 * K[2] * (o.backe ?? 1), .36 * K[2]]]),
    /* Rumpf läuft als flacher Keil in den Schwanz aus */ [kette[0][0] - .9 * m, kette[0][1] - .1 * m, 0, 3.4 * m, 1.25 * hy, 2.3 * m, 1.4 * m], ...(o.plus || []).map(p => p)];
  const S = alt.schnabel, sl = f * (o.schnabel ?? 1), sh = f * (o.schnabelhoch ?? 1.1), saeg = o.typ === "saeger", SF = saeg ? S.form : ENTE.map(([t, a, b, c, d]) => [t, a * kA[2], b * kA[2], c * kA[2] * mi(1, o.spatel ?? 1, st(.35, .75, t)), d * kA[2]]), sf = S.farbe, schnabel = { ...S, bogen: saeg ? S.bogen : .02, unter: saeg ? S.unter : .985, /* Nagel an der Spitze */ farbe: (t, h, z, ob) => { const c = sf(t, h, z, ob), w = X.F(c.c || c); return ob && !saeg && t > .92 && Math.abs(z) < .30 ? { ...(c.c ? c : {}), c: V.mul(w, w[0] + w[1] + w[2] > .7 ? .76 : 1.4) } : c; }, ...(o.schnabelort ? { ort: o.schnabelort } : {}), laenge: S.laenge * sl, form: SF.map(([t, a, b, c, d]) => [t, a * mi(sh, f, t * .7), b * mi(sh, f, t * .7), c * f * (o.schnabelbreit ?? 1), d * mi(sh, f, t * .7)]) };
  /* Haltungen: dieselbe Auslenkung gegenüber der Ruhe, Rumpf wie neu geformt */
  const haltungen = {}; for (const [n, H] of Object.entries(alt.haltungen)) { if (!H.kette) continue; haltungen[n] = { ...H, kette: H.kette.map((p, i) => { const g = i < 6 ? m : f * .5 + m * .5; return [kette[i][0] + (p[0] - A[i][0]) * g, kette[i][1] + (p[1] - A[i][1]) * g, kette[i][2] * (p[2] ?? A[i][2]) / A[i][2]]; }) };
    if (n === "flug") { const L = Math.hypot(K[0] - B[0], K[1] - B[1]) * 1.3, d = [Math.cos(.30), Math.sin(.30)]; haltungen[n].kopf = -2; haltungen[n].kette = kette.map((p, i) => i < 5 ? [p[0], p[1], p[2] * .92] : i === 5 ? [p[0] + .8 * m, p[1] - .6 * m, p[2] * .9] : [B[0] + .8 * m + d[0] * L * [.40, .74, 1][i - 6], B[1] - .6 * m + d[1] * L * [.40, .74, 1][i - 6], p[2]]); }
    /* Hals höchstens um die Hälfte dehnen, sonst reißt das Gefieder auf */ const Q = haltungen[n].kette, mx = n === "gruendeln" ? 1.2 : n === "flug" ? 1.35 : 1.25; for (let i = 6; i < 9; i++) { const l0 = Math.hypot(kette[i][0] - kette[i - 1][0], kette[i][1] - kette[i - 1][1]), dx = Q[i][0] - Q[i - 1][0], dy = Q[i][1] - Q[i - 1][1], l = Math.hypot(dx, dy), g = Math.min(1, l0 * mx / l); if (g < 1) for (let j = i; j < 9; j++) { Q[j][0] -= dx * (1 - g); Q[j][1] -= dy * (1 - g); } } }
  const sx = x => x * lx, unten = rumpf[3][1] - rumpf[3][2], W = o.fluegel || {}, F = alt.fluegel, off = alt.offen, bs = alt.bein, tauch = o.typ && o.typ !== "schwimm";
  const fluegel = { ...F, schulter: [sx(6.6), (tauch ? 9.0 : 9.9) * hy - tief], spitze: [sx(-24), (tauch ? 6.6 : 9.2) * hy - tief], hoehe: 6.7 * hy, flanke: .5, bogen: .03, schulterfedern: 1.6, schirm: .86, ende: .55, armEnde: .60, gd: -.05, hd: .004, ...W };
  const alt1 = o.schwinge || alt.schwinge, dunkler = c => V.mul(wert(c), .72), alt0 = (g, i, n, s) => { /* innerste Armschwingen sind Schirmfedern, sonst liegt im Flug farbiger Spiegel quer auf dem Rücken */ if (g === "AS" && i > n * .66) { g = "TF"; i = 0; n = 4; } const c = alt1(g, i, n, s); return s !== "u" && ["GD", "MD", "KD"].includes(g) && !(c && (c.saum || c.muster)) && !(typeof (c && c.c ? c.c : c) === "function") ? { ...(c && c.c ? c : { c }), saum: [dunkler(c), .05] } : c; }, OBEN = { UG: "GD", UM: "MD", UK: "KD" };
  /* Unterseite der Oberflügeldecken wie oben, sonst schimmern helle Streifen auf dem Rücken */
  const schwinge = (g, i, n, s) => s === "u" && OBEN[g] && [4, 9, 10, 18, 32].includes(n) ? alt0(n === 18 ? "SF" : n === 4 ? "TF" : n === 10 ? "HD" : OBEN[g], i, n, "o") : alt0(g, i, n, s);
  const Z = alt.schwanz, so = o.schwanz || {}, schwanz = { ...Z, ort: [kette[0][0] + .6 * m, kette[0][1] + .2 * m], laengen: Z.laengen.map(l => l * (so.lang ?? .92)), breite: Z.breite * (so.breit ?? 1.35), ruhe: Math.max(Z.ruhe ?? 4, so.ruhe ?? 12), bogen: so.bogen ?? Z.bogen, winkel: so.winkel ?? (tauch ? 2 : -7), dach: so.dach ?? .25 };
  const hellR = c => { const q = X.F(c || "#15130f"); return q[0] + q[1] + q[2] > 1.5; }, hex = c => "#" + c.map(x => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, "0")).join(""), augP = { x: lid[0], y: lid[1], z: K[2] * .8, n: [0, 0, 1], s: 1, v: .5, w: .5, r: .5, kopf: 1, kx: (lid[0] - K[0]) / K[2], ky: (lid[1] - K[1]) / K[2], kz: .8 };
  return { kette, /* Der Hals beugt sich schon ab der Brust, sonst hing im Flug ein spitzer Federzipfel unter der Brust */ halsAb: o.halsAb ?? 5.3, /* Wasserlinie: der Körper liegt satt im Wasser */ linie: o.linie ?? m * (o.typ === "saeger" ? .7 : tauch ? 1.4 : 1.1), plus, schnabel, farbe, schwinge, haltungen, fluegel, schwanz,
    auge: { r: alt.auge.r * (o.auge ?? 1.08), /* Lidring im Ton des Gefieders, dunkle Ringe standen als Zacken zwischen den Federn */ ...(hellR(alt.auge.ring) ? {} : { ring: hex(V.mul(wert(farbe(augP)), 1)) }) }, feder: { kopf: alt.feder.kopf * (o.kopffeder ?? 1), rumpf: alt.feder.rumpf * (o.rumpffeder ?? (o.weib ? 1.25 : .85)) },
    strich: alt.strich ? p => alt.strich([...zurueckKopf(p[0], p[1]), p[2] / f]) : undefined,
    bein: { ...bs, ort: [sx(-2.5), unten + 3 * m, 3.9 * m], fuss: [sx(-1.5), unten - 3.2 * m], lauf: 4.6 * m, flug: [-1, .12] },
    offen: { ...off, ort: [sx(7), 9 * hy - tief, 6.6 * m] },
    ...(o.zusatz ? { zusatz: o.zusatz } : alt.zusatz ? { zusatz(v, h) { /* Schmuckfedern am Kopf der Werkstatt mitnehmen */ const i0 = v.n; alt.zusatz.call(alt, v, h); for (const p of v.P.slice(i0)) p.p = [...amKopf(p.p).slice(0, 2), p.p[2] * f]; } } : {}),
    d3: { /* Enten schlagen schnell und ohne Gleitpausen: Stockente rund 8, kleine Arten 9 und mehr, Eiderente 7 je Sekunde */ schlag: o.schlag ?? 8, federn: 6400, huelle: .07, wesen: { gewichte: { tauchen: 0 } }, ...o.d3 } };
}
/* Verhalten: Tauchenten und Säger tauchen, statt zu gründeln, und picken nicht an Land */
const WESEN = require("./_tauchvoegel.js").WESEN;
/* Punkt auf der Haut in Höhe y, um d cm abgehoben */
const haut = (v, x, y, s, d = .1) => { let z = 14; while (z > 0 && v.probe(x, y, z) > 0) z -= .04; const n = v.normal(x, y, z); return { p: [x + n[0] * d, y + n[1] * d, s * (z + n[2] * d)], n: [n[0], n[1], s * n[2]] }; };
/* Schulterfedern i 12 bis 17 hängen am weitesten über den Flügel. streif: dunkle Fahne, heller Rand */
const schulter = (alt, X, oben, mitte, unten) => (g, i, n, s) => { if (g !== "SF" || s === "u") return alt.schwinge(g, i, n, s); const c = i < 6 ? oben : i < 12 ? mitte : unten; return typeof c === "function" ? { c } : typeof c === "string" ? { c, saum: [X.V.mul(X.F(c), .8), .06] } : c; };
const streif = (dunkel, hell, br = .55) => (t, q) => Math.abs(q) > br || t > .97 ? hell : dunkel;
module.exports = { form, RUMPF, WESEN, schulter, streif, haut };
