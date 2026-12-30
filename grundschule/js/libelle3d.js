/* Libellen in 3D, live gerechnet mit WebGL 2, ohne Fremdbibliothek und ohne Bilddateien.
     Libelle3D.ARTEN                    Datenblätter
     Libelle3D.neu(gl, id, {fein})      → { zeichne(H, K), punkte(H), weg(), dreiecke }
     Libelle3D.sitzt(id, {halm, dick})  Haltung am Halm, Libelle3D.fliegt(id) in der Luft: alle Gelenke als Zahlen
     Libelle3D.leben(id, saat, {tun})   → t => H, reine Funktion der Zeit: "ansitz" oder "patrouille"
   Maße in cm. Ursprung ist der Sitzpunkt am Halm, im Flug die Mitte der Brust. Blick nach +x, oben +y, rechte Seite +z.
   Umriss der Brust p: [x, oben, unten, halbe Breite]; Hinterleib ab: [Anteil der Länge, halbe Breite, halbe Höhe], glied: Enden der zehn Glieder.
   Flügel: vorn und hinten als Punkte [Anteil der Länge, Tiefe], adern: Längsadern als [Stelle, Anteil der Tiefe], dazwischen Zellen (Voronoi).
   Schnittstelle für den Einbau: tools/libelle3d/LIES_MICH.md. Fotos dienten nur zum Vergleich. */
globalThis.Libelle3D = (() => {
"use strict";
const { sin, cos, PI, max, min, abs, sqrt, hypot, floor, round, atan2 } = Math, G = PI / 180;
const mi = (a, b, t) => a + (b - a) * t, klemm = (x, a, b) => min(b, max(a, x)), weich = (a, b, x) => { x = klemm((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const zufall = (s, k, j = 0) => { let h = Math.imul(s | 0, 374761393) ^ Math.imul(k + 1013 | 0, 668265263) ^ Math.imul(j + 71 | 0, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); h ^= h >>> 16; h = Math.imul(h, 2246822519); return ((h ^ h >>> 13) >>> 0) / 4294967296; };
const p3 = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], sk = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], e3 = a => { const l = hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/* ---------- Arten ---------- */
/* Längsadern einer Großlibelle: Subcosta bis zum Knoten, Radius bis zur Spitze, die übrigen laufen nacheinander in den Hinterrand */
const GROSS = kn => [[[0, .16], [.10, .15], [kn - .03, .125], [kn, 0], [1, 0]], [[0, .30], [.10, .26], [kn, .165], [.75, .105], [.9, .125], [.97, .32], [1, .5]], [[0, .34], [.12, .32], [.17, .33], [kn, .31], [.7, .30], [.88, .42], [.97, .75], [1, 1]], [[0, .36], [.12, .34], [.2, .38], [kn, .45], [.7, .50], [.84, .72], [.92, 1], [1, 1]], [[0, .38], [.12, .36], [.2, .43], [.4, .56], [.6, .68], [.76, 1], [1, 1]], [[0, .42], [.12, .42], [.2, .55], [.36, .72], [.5, .86], [.58, 1], [1, 1]], [[0, .48], [.09, .52], [.17, .70], [.27, .86], [.36, 1], [1, 1]]];
const ARTEN = {
  koenigslibelle: { name: "Große Königslibelle", lat: "Anax imperator", nr: 0, laenge: 7.8, spann: 10.8, wurf: .30, p: [[.70, .24, -.10, .14], [.64, .36, -.22, .25], [.54, .46, -.36, .33], [.36, .525, -.46, .385], [.10, .54, -.52, .415], [-.15, .52, -.53, .41], [-.38, .46, -.49, .38], [-.58, .37, -.38, .32], [-.72, .26, -.22, .23]],
    hals: [.68, .10], hb: [-.60, .07], abl: 5.32, glied: [.045, .125, .255, .39, .525, .655, .775, .865, .935, 1], ab: [[0, .25, .25], [.045, .30, .30], [.095, .315, .31], [.15, .27, .27], [.22, .215, .225], [.30, .205, .215], [.5, .215, .215], [.7, .235, .215], [.82, .245, .205], [.92, .215, .175], [1, .15, .125]],
    kugeln: [[2, .185, .080, .208, .295, .372, .272, .34], [3, .345, -.03, 0, .195, .270, .245, .1], [3, .425, .078, 0, .122, .135, .205, 0], [3, .335, -.195, 0, .180, .145, .232, .2], [8, .06, .0, 0, .15, .30, .34, .2], [8, .415, .215, 0, .05, .055, .07, 0]], fuehler: [.44, .21, .06, .30],
    fw: { l: 5.06, wurzel: [[.04, .44, .20], [-.36, .37, .19]], ns: .475, mal: [.79, .905], zelle: .0195, versatz: 1, dick: 1, vorn: [[[0, .012], [.12, .021], [.3, .034], [.455, .042], [.49, .036], [.7, .034], [.85, .016], [.94, -.022], [.985, -.066], [1, -.105]], [[0, .014], [.1, .024], [.25, .036], [.40, .040], [.44, .033], [.7, .032], [.85, .012], [.94, -.026], [.985, -.070], [1, -.108]]],
      hinten: [[[0, -.030], [.04, -.062], [.1, -.112], [.18, -.150], [.3, -.180], [.5, -.206], [.7, -.206], [.85, -.190], [.94, -.166], [.985, -.136], [1, -.105]], [[0, -.050], [.02, -.13], [.06, -.215], [.12, -.268], [.2, -.284], [.32, -.268], [.5, -.244], [.7, -.222], [.85, -.196], [.94, -.170], [.985, -.140], [1, -.108]]], adern: [GROSS(.475), GROSS(.43)], quer: [18, 15] },
    bein: { dick: 1, l: [[.72, .62, .42], [.88, .72, .46], [1.10, .92, .52]], huefte: [[.38, -.36, .15], [.22, -.44, .17], [.03, -.49, .17]] }, zange: [.50, .055, .10, .34], hz: 36, haare: 260,
    sitz: { nick: 47, ort: [-1.50, -.16], fuss: [[.78, 78], [.14, 84], [-.86, 76]], v: [3, 5, 0, -4], h: [-15, 1, 0, -4], hinter: -.05, krumm: .10 }, flug: { nick: 3, v: [4, 7, 34, -28], h: [-10, 4, 32, -26], amp: 42, versatz: 1.9, bel: 1, hinter: .05, krumm: .13 } },
  azurjungfer: { name: "Hufeisen-Azurjungfer", lat: "Coenagrion puella", nr: 1, laenge: 3.4, spann: 4.2, wurf: .52, p: [[.305, .030, -.025, .030], [.292, .054, -.040, .054], [.270, .056, -.055, .058], [.248, .042, -.072, .052], [.226, .080, -.102, .074], [.15, .122, -.130, .096], [.02, .140, -.146, .105], [-.10, .142, -.142, .103], [-.20, .118, -.116, .086], [-.28, .070, -.066, .056]],
    hals: [.29, .022], hb: [-.225, .012], abl: 2.66, glied: [.035, .115, .265, .425, .58, .725, .85, .912, .962, 1], ab: [[0, .056, .062], [.035, .056, .060], [.09, .054, .060], [.16, .043, .050], [.4, .043, .047], [.7, .045, .047], [.83, .050, .050], [.9, .060, .056], [.96, .060, .054], [1, .046, .043]],
    kugeln: [[2, .062, .004, .137, .072, .083, .067, 0], [3, .055, .012, 0, .073, .072, .132, 0], [3, .105, -.014, 0, .040, .052, .070, 0], [3, .098, -.056, 0, .034, .030, .062, 0], [8, .058, .070, 0, .020, .020, .035, 0]], fuehler: [.105, .055, .045, .17],
    fw: { l: 2.02, wurzel: [[-.02, .125, .036], [-.115, .110, .034]], ns: .36, mal: [.864, .889], zelle: .034, versatz: 0, dick: 1.4, vorn: [[[0, .014], [.12, .016], [.35, .026], [.38, .022], [.6, .032], [.8, .028], [.92, .004], [.98, -.040], [1, -.080]], [[0, .014], [.12, .016], [.34, .024], [.37, .020], [.6, .030], [.8, .026], [.92, .002], [.98, -.042], [1, -.080]]],
      hinten: [[[0, -.012], [.13, -.018], [.2, -.045], [.3, -.092], [.45, -.138], [.62, -.168], [.78, -.176], [.90, -.160], [.97, -.124], [1, -.080]], [[0, -.012], [.13, -.018], [.2, -.048], [.3, -.098], [.45, -.146], [.62, -.176], [.78, -.180], [.90, -.162], [.97, -.124], [1, -.080]]],
      adern: [0, 1].map(() => [[[0, .3], [.2, .16], [.28, .12], [.36, 0], [1, 0]], [[0, .6], [.2, .32], [.36, .19], [.7, .135], [.9, .20], [.97, .42], [1, .5]], [[0, .62], [.2, .36], [.36, .33], [.6, .29], [.8, .36], [.93, .62], [1, 1]], [[0, .64], [.2, .39], [.36, .43], [.6, .45], [.78, .58], [.9, .84], [.95, 1], [1, 1]], [[0, .66], [.2, .43], [.36, .54], [.6, .63], [.76, .84], [.84, 1], [1, 1]], [[0, .68], [.18, .55], [.3, .68], [.5, .80], [.64, 1], [1, 1]]]), quer: [2, 2] },
    bein: { dick: .30, l: [[.25, .23, .10], [.30, .27, .11], [.38, .34, .13]], huefte: [[.165, -.085, .045], [.095, -.115, .050], [.015, -.130, .052]] }, zange: [.055, .018, .020, .030], hz: 11, haare: 60,
    sitz: { nick: 24, ort: [-.66, .06], fuss: [[.15, 74], [-.04, 84], [-.34, 74]], v: [0, 86, 84, 0], h: [0, 85, 82, 0], hinter: -.03, krumm: .06 }, flug: { nick: 12, v: [6, 14, 26, -16], h: [-4, 10, 24, -16], amp: 52, versatz: PI, bel: .34, hinter: .02, krumm: .10 } },
  heidelibelle: { name: "Blutrote Heidelibelle", lat: "Sympetrum sanguineum", nr: 2, laenge: 3.5, spann: 5.8, wurf: .30, p: [[.335, .10, -.05, .07], [.31, .165, -.10, .125], [.24, .225, -.18, .175], [.11, .255, -.225, .205], [0, .255, -.25, .212], [-.11, .235, -.24, .20], [-.21, .19, -.20, .172], [-.29, .145, -.14, .135], [-.35, .11, -.08, .10]],
    hals: [.325, .045], hb: [-.29, .035], abl: 2.34, glied: [.045, .125, .245, .375, .505, .635, .76, .86, .935, 1], ab: [[0, .115, .115], [.05, .135, .135], [.12, .135, .135], [.22, .100, .108], [.34, .083, .092], [.5, .098, .096], [.66, .124, .106], [.78, .138, .108], [.88, .118, .096], [.96, .080, .070], [1, .055, .050]],
    kugeln: [[2, .112, .045, .124, .158, .194, .147, .30], [3, .200, -.025, 0, .096, .142, .142, .05], [3, .228, .036, 0, .068, .074, .116, 0], [3, .186, -.100, 0, .090, .082, .132, .2], [8, .035, 0, 0, .080, .165, .195, .2], [8, .215, .115, 0, .032, .036, .048, 0]], fuehler: [.250, .115, .035, .15],
    fw: { l: 2.74, wurzel: [[.03, .215, .10], [-.17, .185, .095]], ns: .49, mal: [.80, .885], zelle: .031, versatz: 1, dick: 1.3, vorn: [[[0, .012], [.12, .022], [.3, .034], [.47, .042], [.51, .035], [.7, .036], [.85, .018], [.94, -.022], [.985, -.068], [1, -.108]], [[0, .014], [.1, .024], [.25, .036], [.40, .040], [.44, .033], [.7, .032], [.85, .012], [.94, -.028], [.985, -.074], [1, -.112]]],
      hinten: [[[0, -.036], [.04, -.080], [.1, -.140], [.18, -.176], [.3, -.196], [.5, -.216], [.7, -.220], [.85, -.206], [.94, -.180], [.985, -.146], [1, -.108]], [[0, -.060], [.015, -.16], [.05, -.262], [.11, -.318], [.2, -.326], [.32, -.300], [.5, -.266], [.7, -.240], [.85, -.212], [.94, -.182], [.985, -.148], [1, -.112]]], adern: [GROSS(.49), GROSS(.42)], quer: [8, 6] },
    bein: { dick: .50, l: [[.40, .36, .20], [.48, .44, .22], [.60, .58, .25]], huefte: [[.185, -.185, .075], [.105, -.220, .085], [.01, -.235, .085]] }, zange: [.14, .024, .03, .085], hz: 34, haare: 220,
    sitz: { oben: 1, nick: 6, ort: [-.16, .56], fuss: [[-.05, 135], [-.14, 95], [-.42, 58]], v: [22, -13, 0, -22], h: [6, -15, 0, -18], hinter: .10, krumm: -.02 }, flug: { nick: 4, v: [4, 7, 34, -28], h: [-10, 4, 32, -26], amp: 43, versatz: 1.9, bel: 1, hinter: .10, krumm: .06 } }
};
/* Weiche Linie ohne Überschwingen (Fritsch und Carlson) */
function kurve(P, k = 1) {
  const n = P.length, d = [], m = [], s = P[n - 1][0] < P[0][0] ? -1 : 1; for (let i = 0; i < n - 1; i++) d.push((P[i + 1][k] - P[i][k]) / (P[i + 1][0] - P[i][0])); m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return t => { let i = 0; while (i < n - 2 && s * t > s * P[i + 1][0]) i++; const h = P[i + 1][0] - P[i][0], u = klemm((t - P[i][0]) / h, 0, 1), a = u * u, b = a * u; return P[i][k] * (2 * b - 3 * a + 1) + m[i] * h * (b - 2 * a + u) + P[i + 1][k] * (3 * a - 2 * b) + m[i + 1] * h * (b - a); };
}

/* ---------- Körper: Ort 3, Normale 3, Teil (0 Brust, 1 Kopf, 2 Hinterleib, 3 Bein), Stoff, u, v ---------- */
/* Stoffe: 0 Brust, 1 Hinterleib, 2 Auge, 3 Gesicht, 4 Bein, 5 Flügelgelenke, 6 Hinterleibsanhang, 7 Haar, 8 dunkler Hinterkopf und Punktaugen */
function koerper(A) {
  const V = [], K = [];
  const fl = (nu, nv, f, teil, stoff, uv = (u, v) => [u, v]) => { /* Fläche f(u, v) mit Normalen aus Nachbarpunkten, nach außen gerichtet */
    const i0 = V.length / 10, e = 1e-3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = i / nu, w = j / nv, p = f(u, w), a = p3(f(min(1, u + e), w), f(max(0, u - e), w), -1), b = p3(f(u, w + e), f(u, w - e), -1); let n = kr(a, b); if (hypot(...n) < 1e-9) { const q = f(u < .5 ? .02 : .98, w), r = f(u < .5 ? .02 : .98, w + .5), m = p3(q, r).map(x => x / 2); n = p3(p, m, -1); } else { const m = p3(f(u, w), f(u, w + .5)).map(x => x / 2); if (sk(n, p3(p, m, -1)) < 0) n = n.map(x => -x); } V.push(...p, ...e3(n), teil, stoff, ...uv(u, w)); }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i0 + i * (nv + 1) + j, b = a + nv + 1; K.push(a, b, a + 1, a + 1, b, b + 1); }
  };
  /* Brust: Ringe, nach oben zurückgeneigt, im Querschnitt leicht kantig */
  const o = kurve(A.p, 1), un = kurve(A.p, 2), br = kurve(A.p, 3), x0 = A.p[0][0], x1 = A.p.at(-1)[0], pot = (c, e) => Math.sign(c) * abs(c) ** e;
  fl(30, 26, (u, w) => { const zu = weich(0, .03, u) * weich(1, .97, u), x = mi(x0, x1, u), a = w * 2 * PI, h = (o(x) - un(x)) / 2, y = (o(x) + un(x)) / 2 + sin(a) * h * zu; return [x - A.wurf * y * weich(0, .25, u), y, pot(cos(a), .72) * br(x) * zu * (1 - .22 * max(0, sin(a)))]; }, 0, 0);
  /* Hinterleib: zehn Glieder, an den Nähten leicht eingeschnürt, Bauchseite flacher */
  const bx = kurve(A.ab, 1), hx = kurve(A.ab, 2), g = [0, ...A.glied];
  const glied = s => { let i = 0; while (i < 9 && s > g[i + 1]) i++; return i + klemm((s - g[i]) / (g[i + 1] - g[i]), 0, 1); };
  const stellen = [0, .004]; for (let i = 0; i < 10; i++) for (const q of [.06, .3, .55, .8, .94, .995]) stellen.push(mi(g[i], g[i + 1], q)); stellen.push(1, 1.004);
  const st = u => { const x = u * (stellen.length - 1), i = min(stellen.length - 2, floor(x)); return mi(stellen[i], stellen[i + 1], x - i); };
  fl(stellen.length - 1, 20, (u, w) => { const s = st(u), q = glied(s), f = q - floor(q), naht = 1 - .045 * (weich(.10, 0, f) + weich(.93, 1, f)), zu = u === 0 || u === 1 ? .001 : naht, a = w * 2 * PI, c = cos(a), y = sin(a); return [-s * A.abl, (y < 0 ? .86 * y : y) * hx(s) * zu, pot(c, .92) * bx(s) * zu]; }, 2, 1, (u, w) => [glied(st(u)), sin(w * 2 * PI)]);
  /* Kugeln: Augen (doppelt), Gesicht, Hinterkopf */
  const kugel = (teil, stoff, m, r, kipp, nu, nv) => { const c = cos(kipp), s = sin(kipp); fl(nu, nv, (u, w) => { const a = u * PI, b = w * 2 * PI, x = cos(a) * r[0], y = sin(a) * cos(b) * r[1], z = sin(a) * sin(b) * r[2]; return [m[0] + x * c - y * s, m[1] + x * s + y * c, m[2] + z]; }, teil, stoff, (u, w) => [u, w]); };
  for (const [stoff, x, y, z, a, b, c, k] of A.kugeln) for (const s of z ? [1, -1] : [0]) kugel(1, stoff, [x, y, z * s], [a, b, c], k, stoff === 2 ? 24 : 14, stoff === 2 ? 26 : 16);
  /* Gelenkhöcker zwischen den Flügeln */
  const wu = A.fw.wurzel, G0 = A.fw.wurzel[0][2] * .9; for (const [x, y, z] of wu) { for (const s of [1, -1]) kugel(0, 5, [x + G0 * .1, y - G0 * .06, z * .92 * s], [G0 * .72, G0 * .34, G0 * .36], .1, 8, 8); kugel(0, 5, [x + G0 * .25, y + G0 * .16, 0], [G0 * .62, G0 * .40, G0 * .62], .2, 8, 10); }
  /* Röhre von a nach b für Fühler und Anhang */
  const rohr = (teil, stoff, a, b, r0, r1, n = 6, flach = 1) => { const d = e3(p3(b, a, -1)), q = e3(kr(d, abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), y = kr(q, d); fl(6, n, (u, w) => { const r = mi(r0, r1, u) * sqrt(max(1e-6, min(1, u * 6))) * sqrt(max(1e-6, min(1, (1 - u) * 5))), c = cos(w * 2 * PI) * r, s = sin(w * 2 * PI) * r * flach; return p3(p3(p3(a, p3(b, a, -1), u), q, c), y, s); }, teil, stoff); };
  const [fx, fy, fz, ll] = A.fuehler, [zl, zr, zz, zi] = A.zange; for (const s of [1, -1]) { rohr(1, 8, [fx, fy, fz * s], [fx + ll * .75, fy + ll * .5, (fz + ll * .28) * s], ll * .035, ll * .012, 5); rohr(2, 6, [-A.abl + zl * .06, zr * .7, zz * .7 * s], [-A.abl - zl, zr * .9, zz * s * 1.25], zr * .7, zr * 1.05, 8, .42); } rohr(2, 6, [-A.abl + zl * .06, -zr * .5, 0], [-A.abl - zi, zr * .1, 0], zr * 1.1, zr * .7, 8, .5);
  /* Beine: jedes Stück liegt zwischen zwei Gelenken (uB), x Anteil der Länge, y nach innen, z quer. Dornen in zwei Reihen an Schenkel und Schiene */
  const D = A.bein.dick, R = [[.070, .056], [.046, .035], [.027, .021], [.016, .012]];
  for (let b = 0; b < 6; b++) for (let k = 0; k < 4; k++) {
    const ix = b * 5 + k, n = 7, [r0, r1] = R[k], ringe = k === 3 ? [-.02, 0, .3, .33, .62, .65, 1, 1.02] : [-.03, 0, .5, 1, 1.03], i0 = V.length / 10;
    for (const t of ringe) for (let j = 0; j <= n; j++) { const a = j / n * 2 * PI, r = (t < 0 || t > 1 ? .45 : 1) * mi(r0, r1, t) * D * (k === 1 ? 1 + .18 * sin(t * PI) : 1) * (k === 3 && (t === .3 || t === .62) ? 1.35 : 1); V.push(t, cos(a) * r, sin(a) * r, 0, cos(a), sin(a), 3, 4, ix, k); }
    for (let i = 0; i < ringe.length - 1; i++) for (let j = 0; j < n; j++) { const a = i0 + i * (n + 1) + j, c = a + n + 1; K.push(a, c, a + 1, a + 1, c, c + 1); }
    const dorn = (t, y, z, dt, dy, dz, w) => { const i = V.length / 10; for (const [q, s] of [[-w, 1], [w, 1]]) V.push(t + q, y * D, z * D, 0, .5 * s, z < 0 ? -.8 : .8, 3, 4, ix, k); V.push(t, y * D, z * D + w * .6, 0, .5, .8, 3, 4, ix, k, t + dt, (y + dy) * D, (z + dz) * D, 0, .7, z < 0 ? -.7 : .7, 3, 4, ix, k); K.push(i, i + 1, i + 3, i + 1, i + 2, i + 3, i + 2, i, i + 3); };
    if (k === 1 || k === 2) for (const s of [1, -1]) for (let i = 0; i < 9; i++) dorn((i + .8) / 9.6, r1 * .8, r1 * .5 * s, .055, k === 1 ? .035 : .085, .055 * s, .010);
    if (k === 3) for (const s of [1, -1]) dorn(.985, 0, .004 * s, .12, .06, .045 * s, .03);
  }
  /* Haare an Brust und Hals */
  for (let i = 0; i < A.haare; i++) { const u = .02 + .9 * zufall(5, i), x = mi(x0, x1, u), a = zufall(6, i) * 2 * PI, h = (o(x) - un(x)) / 2, y = (o(x) + un(x)) / 2 + sin(a) * h, z = pot(cos(a), .72) * br(x) * (1 - .22 * max(0, sin(a))), n = e3([.25, sin(a) / h, cos(a) / br(x)]), l = br(x) * (.20 + .28 * zufall(7, i)), q = [x - A.wurf * y * weich(0, .25, u), y, z], w = e3(kr(n, [.3, .2, .9])), s = p3(q, p3(n, [-.5 + zufall(8, i), -.3, 0], .5), l), j = V.length / 10; for (const [r, t] of [[p3(q, w, l * .035), 0], [p3(q, w, -l * .035), 0], [s, 1]]) V.push(...r, ...n, 0, 7, t, 0); K.push(j, j + 1, j + 2); }
  return { V: new Float32Array(V), I: new Uint16Array(K) };
}

/* ---------- Flügel: Adernetz als Zeichnung. Rot Adern, Grün Zufall je Zelle (voll: Flügelmal), Blau Haut ---------- */
const RAND = .03;
function fluegelbild(A, hinten, B) {
  const F = A.fw, vo = kurve(F.vorn[hinten]), hi = kurve(F.hinten[hinten]), y0 = max(...F.vorn[hinten].map(p => p[1])) + RAND, y1 = min(...F.hinten[hinten].map(p => p[1])) - RAND, S = B / (1 + 2 * RAND), H = 2 ** Math.ceil(Math.log2((y0 - y1) * S)), SY = H / (y0 - y1);
  const c = document.createElement("canvas"); c.width = B; c.height = H; const x = c.getContext("2d", { willReadFrequently: false }), X = s => (s + RAND) * S, Y = y => (y0 - y) * SY; x.fillStyle = "#000"; x.fillRect(0, 0, B, H); x.lineCap = x.lineJoin = "round";
  /* Die Tiefe schließt sich an der Spitze, dort laufen alle Adern zusammen */
  const adern = [() => 0, ...F.adern[hinten].map(P => kurve(P)), () => 1], tief = (s, k) => mi(vo(s), hi(s), k), N = 160, pfad = (f, a = 0, b = 1) => Array.from({ length: N + 1 }, (_, i) => { const s = mi(a, b, 1 - (1 - i / N) ** 1.6); return [s, tief(s, f(s))]; });
  const zug = (P, neu = 1) => { P.forEach(([s, y], i) => i || !neu ? x.lineTo(X(s), Y(y)) : x.moveTo(X(s), Y(y))); }, W = (w, farbe = "#f00") => { x.lineWidth = w * F.dick * S; x.strokeStyle = farbe; };
  const [m0, m1] = F.mal;
  for (let b = 0; b < adern.length - 1; b++) {
    const oben = adern[b], unten = adern[b + 1], Z = [], fein = F.zelle; x.save(); x.beginPath(); zug(pfad(oben)); zug(pfad(unten).reverse(), 0); x.closePath(); x.clip(); x.globalCompositeOperation = "source-over"; x.fillStyle = "rgb(0,90,255)"; x.fill();
    /* Zellkerne in Reihen: schmale Bänder werden Leitern, breite ein Netz aus Vier- bis Sechsecken */
    let s = .012, r = 0; while (s < 1) { const g = (oben(s) - unten(s)) * (hi(s) - vo(s)), gr = fein * (b < 2 ? s < F.ns ? F.ns / F.quer[hinten] / fein : 1.15 : mi(1.55, .92, weich(.05, .75, s)) * (b > 4 ? 1.05 : 1)), n = max(1, round(g / (gr * .86))); if (g > fein * .10) for (let i = 0; i < n; i++) { const v = (i + .5 + (n > 1 ? F.versatz * .26 * (zufall(b, r, i + 9) - .5) : 0)) / n, q = s + gr * ((n > 1 ? F.versatz * .5 * (i % 2) : 0) + .22 * (F.versatz * .8 + .2) * (zufall(b, r, i) - .5)); if (q < 1) Z.push([q, tief(q, mi(oben(q), unten(q), v)), gr]); } s += gr; r++; }
    x.globalCompositeOperation = "source-over"; Z.forEach((z, i) => { const [a, y, w] = z, w2 = w * 2.2; let P = [[a - w2, y - w2 * 1.6], [a + w2, y - w2 * 1.6], [a + w2, y + w2 * 1.6], [a - w2, y + w2 * 1.6]];
      for (const n of Z) { const dx = n[0] - a, dy = n[1] - y; if (n === z || abs(dx) > w * 4 || abs(dy) > w * 4) continue; const m = (dx * (n[0] + a) + dy * (n[1] + y)) / 2, Q = []; for (let k = 0; k < P.length; k++) { const p = P[k], q = P[(k + 1) % P.length], e = p[0] * dx + p[1] * dy - m, f = q[0] * dx + q[1] * dy - m; if (e <= 0) Q.push(p); if (e * f < 0) { const t = e / (e - f); Q.push([mi(p[0], q[0], t), mi(p[1], q[1], t)]); } } P = Q; if (P.length < 3) break; }
      if (P.length < 3) return; x.beginPath(); zug(P); x.closePath(); x.fillStyle = `rgb(0,${20 + 170 * zufall(b, i, 3) | 0},255)`; x.fill(); x.globalCompositeOperation = "lighter"; W(b < 2 ? .0019 : .0015, "#eb0000"); x.stroke(); x.globalCompositeOperation = "source-over"; });
    if (b === 1) { /* Flügelmal zwischen Vorderrand und Radius */ const u = adern[2], q = .012; x.beginPath(); x.moveTo(X(m0 + q), Y(tief(m0 + q, 0))); x.lineTo(X(m1 + q), Y(tief(m1 + q, 0))); x.lineTo(X(m1), Y(tief(m1, u(m1)))); x.lineTo(X(m0), Y(tief(m0, u(m0)))); x.closePath(); x.fillStyle = "#00ffff"; x.fill(); x.globalCompositeOperation = "lighter"; W(.003); x.stroke(); }
    x.restore();
  }
  adern.forEach((f, i) => { x.globalCompositeOperation = i ? "lighter" : "source-over"; const e = i === 1 ? F.ns : 1, P = pfad(f, 0, e); for (let k = 0; k < N; k++) { const a = P[k], b = P[k + 1]; if (i && i < adern.length - 1 && f(a[0]) > .995) break; W((i === 0 ? .0052 : i === adern.length - 1 ? .0017 : i < 3 ? .0036 : .0027) * (i ? mi(1.15, .62, a[0]) : mi(1.1, .7, a[0])), i ? "#f00" : "#f0f"); x.beginPath(); x.moveTo(X(a[0]), Y(a[1])); x.lineTo(X(b[0]), Y(b[1])); x.stroke(); } });
  /* Knoten: kräftige Querader mit Kerbe, Arculus und Dreieck nahe dem Ansatz */
  const quer = (s0, k0, s1, k1, w) => { W(w); x.beginPath(); x.moveTo(X(s0), Y(tief(s0, k0))); x.lineTo(X(s1), Y(tief(s1, k1))); x.stroke(); }, n = F.ns - (hinten ? .045 * F.versatz : 0); quer(n, 0, n + .008, adern[2](n), .0042); quer(n, 0, n + .010, 0, .0068); if (F.versatz) { quer(.125, .27, .13, .42, .0028); quer(.165, .44, .215, .46, .0024); quer(.165, .44, .19, .66, .0024); quer(.215, .46, .19, .66, .0024); }
  return { bild: c, y0, y1, vo, hi };
}

/* ---------- Schattierer ---------- */
const TON = `vec3 ton(vec3 c){c=max(vec3(0),c*uAlles);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.86);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.55);}`;
const VK = `#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aT;
uniform mat4 uM,uV;uniform mat3 uKo;uniform vec3 uHals,uHb,uHin;uniform vec3 uB[30],uBq[6];uniform vec2 uPx;out vec3 vP,vN,vO,vOn;flat out int vS;out vec2 vU;
void main(){vec3 p=aP,n=aN;int t=int(aT.x+.5);vS=int(aT.y+.5);vU=aT.zw;vO=aP;vOn=aN;
if(t==1){p=uHals+uKo*p;n=uKo*n;}
if(t==2){/* Hinterleib: am Ansatz gehoben, dann gleichmäßig gekrümmt, auch zur Seite */float s=-p.x,k=uHin.y,w=uHin.x+k*s,x=abs(k)>1e-3?(sin(w)-sin(uHin.x))/k:s*cos(uHin.x),y=abs(k)>1e-3?(cos(uHin.x)-cos(w))/k:s*sin(uHin.x);vec2 q=vec2(sin(w),cos(w));float z=p.z;p=vec3(-x+q.x*p.y,y+q.y*p.y,z+uHin.z*s*s);n=vec3(n.x*q.y+n.y*q.x,-n.x*q.x+n.y*q.y,n.z);p+=uHb;}
vec4 w=vec4(p,1.);if(t==3){int i=int(aT.z+.5);vec3 a=uB[i],b=uB[i+1],d=normalize(b-a),q=uBq[i/5],e=normalize(cross(q,d));/* Haarfein bleibt sichtbar: nie dünner als ein gutes halbes Bildpunkt */vec4 c=uV*vec4(a,1.);float r=length(aP.yz),m=max(1.,uPx.x*c.w/max(r,1e-4)*step(.5,length(aN))*step(aP.x,1.01));if(r<1e-4)m=1.;w.xyz=mix(a,b,aP.x)+(e*aP.y+q*aP.z)*m;n=e*aN.y+q*aN.z;vP=w.xyz;vN=normalize(n);gl_Position=uV*w;return;}
if(vS==7&&uPx.y<.5){gl_Position=vec4(2,2,2,1);return;}
w=uM*w;vP=w.xyz;vN=normalize(mat3(uM)*n);gl_Position=uV*w;}`;
const FK = `#version 300 es
precision highp float;precision highp int;in vec3 vP,vN,vO,vOn;flat in int vS;in vec2 vU;out vec4 o;uniform vec3 uSonne,uSF,uHimmel,uBoden,uAuge;uniform float uAlles,uGr;uniform int uArt;uniform vec4 uKern;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
vec3 L(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}${TON}
float li(float d,float w){float f=fwidth(d)+1e-5;return 1.-smoothstep(w-f*.6,w+f*.6,abs(d));}
void main(){vec3 V=normalize(uAuge-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 c=vec3(.5),q=vO/uGr;float gl=40.,sp=.30,hoe=0.,fre=1.,ao=1.;float z=abs(q.z);
if(vS==0){/* Brust. q: in halben Brusthöhen. x0 folgt den schrägen Seitenplatten */float x0=q.x+q.y*.42,seit=smoothstep(.25,.55,z);
 if(uArt==0){c=mix(L(100.,118.,46.),L(126.,138.,64.),n2(q.xy*5.));c=mix(c,L(146.,138.,62.),.35*smoothstep(-.2,-.9,q.y));float na=li(x0-.36-.10*sin(q.y*4.),.022)+li(x0+.36+.07*sin(q.y*5.),.022);na=min(1.,na)*seit;c=mix(c,L(58.,44.,20.),na*.85);hoe-=na*.5+seit*1.6*(smoothstep(.20,.0,abs(x0-.36-.10*sin(q.y*4.)))+smoothstep(.20,.0,abs(x0+.36+.07*sin(q.y*5.))));c=mix(c,L(176.,186.,92.),.45*seit*li(x0+.02-.12*q.y*q.y,.012));
  c=mix(c,L(60.,150.,178.),smoothstep(.55,.85,q.y)*smoothstep(.02,.25,q.x)*smoothstep(.62,.35,q.x)*smoothstep(.15,.3,z)*.8);c=mix(c,L(86.,66.,30.),.7*smoothstep(.03,.0,z)*step(.2,q.y));c=mix(c,L(44.,32.,18.),smoothstep(-.66,-.86,q.y)*.8);c=mix(c,L(40.,30.,18.),smoothstep(-.95,-1.2,q.x)*.6);/* Rückenplatten zwischen den Flügeln */float pl=smoothstep(.22,.10,q.x)*smoothstep(.60,.72,q.y)*smoothstep(.62,.5,z),pn=n2(vec2(q.x*7.,z*9.));c=mix(c,mix(L(66.,46.,24.),L(110.,150.,70.),smoothstep(.45,.6,pn)),pl*.9);hoe+=pl*pn*1.5;}
 else if(uArt==1){/* hellblau, oben schwarz mit zwei Schulterstreifen */c=mix(L(98.,186.,226.),L(168.,214.,226.),smoothstep(.1,-.8,q.y));float x1=q.x+.52*q.y,a=atan(z,q.y+.02)/3.1416,sch=smoothstep(.0,.03,.36-a),st=smoothstep(.02,.0,abs(a-.225-.02*q.x)-.040)*smoothstep(-1.15,-1.0,q.x);c=mix(c,L(12.,13.,16.),sch*(1.-st)*smoothstep(1.95,1.8,x1));c=mix(c,L(14.,16.,20.),li(x0+.42,.030)*step(.30,a)*step(a,.62)*.9);float vb=smoothstep(1.68,1.74,x1);c=mix(c,mix(L(12.,13.,16.),L(110.,190.,224.),smoothstep(.40,.46,a)+smoothstep(.10,.05,abs(q.x-1.98))*.8),vb);c=mix(c,L(70.,130.,164.),smoothstep(-1.30,-1.75,q.x)*.6);sp=.22;}
 else{c=mix(L(112.,44.,22.),L(138.,72.,32.),n2(q.xy*4.));c=mix(c,L(104.,28.,18.),smoothstep(.4,.9,q.y)*.7);float pl=smoothstep(.22,.10,q.x)*smoothstep(.60,.72,q.y),pn=n2(vec2(q.x*7.,z*9.));c=mix(c,L(48.,20.,12.),pl*smoothstep(.55,.4,pn)*.9);hoe+=pl*pn*1.5;float na=min(1.,li(x0-.44,.040)+li(x0+.34-.05*sin(q.y*6.),.045)+.8*li(x0-.02,.028)*step(q.y,.15));c=mix(c,L(20.,12.,10.),na*seit);hoe-=seit*1.2*(smoothstep(.2,.0,abs(x0-.44))+smoothstep(.2,.0,abs(x0+.34)));c=mix(c,L(190.,140.,60.),.35*seit*smoothstep(.10,.0,abs(x0+.18))*smoothstep(-.7,.2,q.y));c=mix(c,L(18.,12.,10.),smoothstep(-.62,-.85,q.y)*.9);}
 ao=mix(.62,1.,smoothstep(-1.1,-.2,q.y));sp*=.7;gl=22.;}
else if(vS==1){/* Hinterleib. g Glied, f Stelle darin, a Bogen von oben (0) nach unten (1) */float g=min(9.,floor(vU.x)),f=vU.x-g,a=acos(clamp(vU.y,-1.,1.))/3.1416,naht=max(smoothstep(.965,.995,f),smoothstep(.035,.0,f));vec3 sw=L(14.,15.,20.);g+=1.;
 float ro=n2(vec2(vU.x*9.,a*8.));
 if(uArt==0){c=mix(L(10.,118.,214.),L(38.,152.,226.),smoothstep(.5,.15,a));c=mix(c,L(56.,150.,196.),smoothstep(3.2,1.,vU.x)*.5);c=mix(c,L(104.,128.,56.),1.-smoothstep(.75,1.15,vU.x));
  float q1=smoothstep(.10,.0,abs(f-.40)),b=.060+.055*smoothstep(.45,1.,f)+.030*ro+.035*q1;if(g<2.5)b=g<1.5?.0:.075*smoothstep(.1,.5,f)*smoothstep(1.02,.9,f)+.10*smoothstep(.12,.05,abs(f-.55));if(g>7.5)b+=.045;if(g>9.5)b=.12*smoothstep(.75,.2,f)+.05;float w=fwidth(a)+.012,m=1.-smoothstep(b-w,b+w,a);
  float u=.50-.07*smoothstep(.6,1.,f)-.05*q1+.05*(ro-.5)+(g<2.5?.24:0.);m=max(m,smoothstep(u-w,u+w,a));m=max(m,.85*li(f-.40,.012)*step(2.5,g)*step(g,8.5));m=max(m,.9*smoothstep(.90,.985,f)*smoothstep(.0,.25,a+.2)*step(1.5,g));c=mix(c,sw,min(1.,m));sp=.42;}
 else if(uArt==1){c=mix(L(56.,156.,224.),L(138.,204.,230.),smoothstep(.45,.85,a));float w=fwidth(a)+.012,wf=fwidth(vU.x)+.012,m=0.;
  if(g<1.5)m=(1.-smoothstep(.22-w,.22+w,a))*smoothstep(.75,.6,f);
  else if(g<2.5){/* Hufeisen: zwei Schenkel nach vorn offen, hinten verbunden, dahinter ein schmaler Ring */float sch=smoothstep(w,.0,abs(a-.27)-.045)*step(.16,f)*step(f,.66),bo=smoothstep(wf*1.5,0.,abs(f-.60)-.07)*(1.-smoothstep(.31-w,.31+w,a));m=max(max(sch,bo),smoothstep(.90-wf,.90+wf,f)*(1.-smoothstep(.50,.56,a)));}
  else{float r=g<3.5?.80:g<4.5?.76:g<5.5?.71:g<6.5?.55:g<7.5?.09:g<8.5?2.:g<9.5?.62:-.1;r-=.10*smoothstep(.20,.0,a)*step(g,6.5);if(g>8.5&&g<9.5)r+=.24*smoothstep(.16,.10,abs(a-.20))-.10*smoothstep(.08,.0,a);m=smoothstep(r-wf,r+wf,f)*(1.-smoothstep(g>6.5&&g<7.5?.60:.66,.72,a+.0));if(g>7.5&&g<8.5)m=0.;}
  c=mix(c,sw,min(1.,m));sp=.35;}
 else{c=mix(L(172.,16.,10.),L(138.,10.,9.),ro*.7);c=mix(c,L(192.,34.,18.),.35*smoothstep(.12,.0,a));c=mix(c,L(150.,56.,26.),smoothstep(.62,.85,a)*.6);float w=fwidth(a)+.02,m=0.;if(g>7.5&&g<9.5)m=1.-smoothstep(.055-w,.055+w,a+.05*smoothstep(.5,.0,f)-.02);m=max(m,.85*smoothstep(w+.02,.0,abs(a-.60-.05*f)-.020)*smoothstep(.15,.4,f)*step(2.5,g));if(g<2.5)m=max(m,.8*smoothstep(.12,.0,abs(f-.1))*step(a,.5));c=mix(c,sw,min(1.,m));c=mix(c,L(120.,16.,10.),.55*li(a,.008));sp=.32;}
 c*=1.-.55*naht;hoe-=naht;hoe+=.12*ro;if(g>2.5)hoe-=.35*li(f-.40,.01)*float(uArt!=1);ao=mix(.55,1.,smoothstep(1.,.55,a));gl=34.;}
else if(vS==2){/* Facettenauge */vec3 n=normalize(vOn);float ob=n.y*.86-n.x*.36,r;gl=170.;sp=.95;
 if(uArt==0){c=mix(L(122.,134.,50.),L(78.,142.,124.),smoothstep(-.22,.18,ob));c=mix(c,L(34.,106.,172.),smoothstep(.06,.52,ob));c=mix(c,L(150.,160.,62.),smoothstep(-.1,-.7,ob));c=mix(c,L(16.,26.,40.),smoothstep(-.55,-.80,n.x)*.95);}
 else if(uArt==1){c=mix(L(120.,196.,222.),L(10.,10.,14.),smoothstep(-.22,.02,ob+.08*n.x));c=mix(c,L(40.,30.,26.),.4*smoothstep(-.2,.2,ob));}
 else{c=mix(L(120.,100.,44.),L(104.,20.,12.),smoothstep(-.42,.05,ob));c=mix(c,L(78.,10.,8.),smoothstep(.3,.8,ob));c=mix(c,L(30.,12.,8.),smoothstep(-.55,-.85,n.x)*.9);}
 /* Scheinpupille: der dunkle Fleck schaut immer zum Betrachter */float sch=dot(N,V);c*=1.-.62*smoothstep(.976,.994,sch)*(uArt==1?.0:1.);
 vec2 fz=vec2(vU.x*84.,vU.y*150.);fz.x+=.5*mod(floor(fz.y),2.);vec2 fr=fract(fz)-.5;float w=max(fwidth(fz.x),fwidth(fz.y));if(w<.6){float k=1.-smoothstep(.15,.6,w);hoe-=.05*k*smoothstep(.12,.55,dot(fr,fr)*2.);c*=1.-.24*k*smoothstep(.25,.55,dot(fr,fr)*2.);}}
else if(vS==3){/* Gesicht */if(uArt==0){c=mix(L(176.,166.,84.),L(140.,150.,64.),smoothstep(-.2,.2,q.y));c=mix(c,L(56.,140.,180.),smoothstep(.17,.25,q.y)*smoothstep(.62,.80,q.x)*.8);c=mix(c,L(16.,16.,18.),smoothstep(.29,.34,q.y)*step(q.x,.95));c=mix(c,L(110.,84.,30.),.7*max(li(q.y+.20,.012),li(q.y+.40,.012)));c=mix(c,L(40.,30.,18.),smoothstep(-.56,-.70,q.y));}
 else if(uArt==1){c=L(112.,192.,226.);float ob=smoothstep(.13,.20,q.y);c=mix(c,L(10.,11.,14.),ob);/* Fleck hinter jedem Auge */float fl=length(vec2((q.x-.20)*1.05,(z-.50)*.72));c=mix(c,L(120.,204.,236.),(1.-smoothstep(.17,.21,fl))*ob);c=mix(c,L(10.,11.,14.),li(q.y+.10,.045)*step(.62,q.x)*.9);c=mix(c,L(12.,12.,14.),smoothstep(.05,-.10,q.x));}
 else{c=mix(L(142.,26.,16.),L(150.,48.,26.),smoothstep(0.,-.5,q.y));c=mix(c,L(176.,112.,52.),.75*smoothstep(.22,.42,z)*smoothstep(.2,-.1,q.y));c=mix(c,L(40.,10.,8.),.35*max(li(q.y+.18,.02),li(q.y+.42,.02)));c=mix(c,L(16.,10.,8.),smoothstep(.27,.34,q.y)*step(q.x,.98));}gl=70.;sp=.4;}
else if(vS==4){float k=vU.y;c=L(17.,14.,14.);if(uArt==0)c=mix(c,L(78.,32.,20.),(k<1.5&&k>.5?.42:.08)*smoothstep(1.02,.6,fract(vO.x)));if(uArt==0&&k<.5)c=L(96.,82.,38.);if(uArt==1){float in_=smoothstep(-.55,-.85,vOn.y);c=mix(c,L(130.,190.,214.),k<.5?.55:k<2.5?in_*.85:0.);}gl=55.;sp=.5;}
else if(vS==5){float r=n2(vO.xz*26./uGr*.5);if(uArt==0)c=mix(mix(L(96.,150.,54.),L(74.,164.,176.),step(.06,z)*step(0.,q.x)),L(62.,42.,22.),smoothstep(.28,.5,z)*.75+.25*r);else if(uArt==1)c=mix(L(96.,176.,214.),L(20.,22.,26.),smoothstep(.45,.6,r));else c=mix(L(128.,54.,28.),L(50.,20.,12.),r*.8);ao=.85;}
else if(vS==6){c=uArt==0?L(24.,18.,16.):uArt==1?L(16.,16.,20.):L(140.,30.,16.);gl=60.;sp=.45;}
else if(vS==7){c=uArt==0?L(150.,146.,104.):uArt==1?L(150.,170.,176.):L(150.,112.,76.);sp=.05;}
else{c=uArt==2?L(38.,16.,12.):L(20.,18.,16.);if(uArt==1&&vU.y<2.)c=L(12.,13.,16.);gl=50.;}
/* Relief aus der Höhe hoe */if(vS<3){vec3 dx=dFdx(vP),dy=dFdy(vP);float hx=dFdx(hoe),hy=dFdy(hoe);vec3 r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);if(abs(d)>1e-12){vec3 g=(r1*hx+r2*hy)*sign(d)/max(abs(d),1e-9)*.014*uGr;float l=length(g);N=normalize(N-g*min(1.,.8/max(l,1e-4)));}}
vec3 H=normalize(uSonne+V),R=reflect(-V,N);float nl=dot(N,uSonne),nv=max(0.,dot(N,V));vec3 l=uSF*clamp((nl+.18)/1.18,0.,1.)+mix(uBoden,uHimmel,N.y*.5+.5)+vec3(.36,.34,.30)*(.25+.6*nv);vec3 a=c*l*ao;
float f=.03+.42*pow(1.-nv,5.);a+=uSF*pow(max(0.,dot(N,H)),gl)*sp*step(0.,nl)+mix(uBoden*.5,uHimmel*1.6,smoothstep(-.25,.55,R.y))*f*(.4+sp)*ao;o=vec4(ton(a),1.);}`;
/* Flügel. Instanzen: 1 bei ruhigem Flügel, sonst Lagen über die Belichtung verteilt. uSchl: Ausschlag, Phase, Belichtung (1 ganzer Schlag), Verwindung. uFlaech.x>0: überstrichene Fläche statt Flügel */
const VF = `#version 300 es
precision highp float;layout(location=0)in vec2 aS;uniform mat4 uM,uV;uniform vec4 uW,uSchl,uMass;uniform vec3 uWu;uniform float uSeite,uN;uniform vec2 uFl;uniform sampler2D uT;out vec2 vU;out vec3 vP,vN;out float vF;
void main(){float s=aS.x,ph=uSchl.y,k=aS.y;if(uFl.x>.5){ph+=(aS.y-.5)*6.2832*uSchl.z;k=uFl.y;}else if(uN>1.5)ph+=((float(gl_InstanceID)+.25)/uN-.5)*6.2832*uSchl.z;
float x=mix(-${RAND},1.+${RAND},s),y=mix(uMass.y,uMass.z,k);vU=vec2(s,k);
float c=cos(ph),q=sin(ph),he=uW.y+uSchl.x*c,dr=uW.w+uSchl.w*q*(.35+.65*x),pf=uW.x;/* Spitze hinkt nach, Fläche leicht gewölbt */float bi=-.10*uSchl.x*q*x*x-.012*x*x+.010*sin(k*3.1416);
vec3 p=vec3(y*cos(dr),y*sin(dr)+bi,x),n=vec3(-sin(dr),cos(dr),.0);
/* Pfeilung um die Hochachse, Heben um die Längsachse, Schlagebene um die Querachse */p=vec3(p.x*cos(pf)+p.z*sin(pf),p.y,-p.x*sin(pf)+p.z*cos(pf));n=vec3(n.x*cos(pf)+n.z*sin(pf),n.y,-n.x*sin(pf)+n.z*cos(pf));
p=vec3(p.x,p.y*cos(he)+p.z*sin(he),-p.y*sin(he)+p.z*cos(he));n=vec3(n.x,n.y*cos(he)+n.z*sin(he),-n.y*sin(he)+n.z*cos(he));float w=uW.z;p=vec3(p.x*cos(w)-p.y*sin(w),p.x*sin(w)+p.y*cos(w),p.z);n=vec3(n.x*cos(w)-n.y*sin(w),n.x*sin(w)+n.y*cos(w),n.z);
if(uFl.x>.5)n=vec3(-sin(w),cos(w)*0.,0.)+vec3(cos(w),sin(w),0.);
p=p*uMass.x+uWu;p.z*=uSeite;n.z*=uSeite;vF=x;vec4 z=uM*vec4(p,1.);vP=z.xyz;vN=mat3(uM)*n;gl_Position=uV*z;}`;
const FF = `#version 300 es
precision highp float;precision highp int;in vec2 vU;in vec3 vP,vN;in float vF;out vec4 o;uniform sampler2D uT;uniform vec3 uSonne,uSF,uHimmel,uBoden,uAuge;uniform float uAlles,uN,uHin,uAnteil;uniform vec2 uFl;uniform int uArt;
vec3 L(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}${TON}
void main(){vec3 V=normalize(uAuge-vP),N=normalize(vN);float vor=dot(N,V);if(vor<0.)N=-N;
bool la=uN>1.5||uFl.x>.5;vec4 t=la?textureLod(uT,vU,max(0.,log2(float(textureSize(uT,0).x)/40.))):texture(uT,vU);float haut=smoothstep(.3,.7,t.b),fw=fwidth(vU.x)*float(textureSize(uT,0).x),ad=t.r;if(fw<.7)ad=smoothstep(.30,.70,ad);if(la){haut=smoothstep(.12,1.,t.b);ad*=.8;}if(haut+ad<.02)discard;float mal=la?0.:smoothstep(.86,.95,t.g)*haut,z=t.g;
vec3 li=uSF*(.25+.75*abs(dot(N,uSonne)))+mix(uBoden,uHimmel,.6)+vec3(.2),av=uArt==0?mix(L(30.,24.,16.),L(176.,140.,44.),step(t.g,.05)*step(vU.y,.4)*smoothstep(.95,.7,vF)):uArt==1?L(16.,17.,20.):L(26.,16.,14.),mf=uArt==0?L(74.,46.,24.):uArt==1?L(26.,28.,34.):L(60.,24.,18.);
if(uFl.x>.5){/* überstrichene Fläche: nur ein Hauch, an den Umkehrpunkten dichter */float d=abs(vor)*.05*haut*smoothstep(-.02,.25,vF);vec3 c=mix(L(120.,122.,116.),vec3(.5),.3)*li*.8;o=vec4(ton(c)*d,d)*uAnteil;return;}
float nv=abs(vor),fr=.05+.6*pow(1.-nv,3.);/* Jede Zelle ist etwas anders geneigt: so blitzt nur ein Teil auf */vec3 T=normalize(cross(N,vec3(.31,.2,.93))),Nz=normalize(N+T*(z-.4)*.22+cross(N,T)*(fract(z*7.3)-.5)*.16),H=normalize(uSonne+V);float bl=pow(abs(dot(Nz,H)),70.),R=reflect(-V,Nz).y;
vec3 schil=.62+.38*cos(6.2832*(vec3(0.,.33,.67)+nv*1.6+z*.35+vF*1.3));vec3 sp=(mix(uBoden,uHimmel*1.5,smoothstep(-.4,.6,R))*fr*.55*mix(vec3(1.),schil,.55)+uSF*bl*.55*mix(vec3(1.),schil,.5))*haut*(1.-ad);
float am=haut*(uArt==2?.045+.40*uHin*smoothstep(.10,.0,vF):.04);vec3 hf=uArt==2?L(206.,140.,50.):L(150.,140.,110.);am=mix(am,.93,mal);hf=mix(hf,mf,mal);float aa=ad*.94,al=1.-(1.-aa)*(1.-am);vec3 c=(av*aa+hf*am*(1.-aa))*li/max(al,1e-3);
vec3 g=ton(c)*al,s=ton(sp);float sa=max(s.r,max(s.g,s.b))*.75;o=vec4(g+s*(1.-al),al+(1.-al)*sa*.8);
if(uN>1.5){float w=(uArt==1?2.1:2.7)/uN*(.75+.5*smoothstep(.1,.9,vF));float d=haut*(uArt==1?.40:.34);o=vec4(mix(vec3(dot(ton(L(158.,164.,150.)*li),vec3(.33)))*vec3(.98,1.02,.95)*d,vec3(dot(s,vec3(.17)))+ton(L(74.,78.,66.)*li)*d,.35),d)*w;}o.a=max(o.a,max(o.r,max(o.g,o.b)));o*=uAnteil;}`;
const PROGS = new WeakMap(), NETZE = {}, BILDER = {};
function vorab(gl) {
  let P = PROGS.get(gl); if (P) return P; P = [[VK, FK], [VF, FF]].map(([a, b]) => { const p = gl.createProgram(), E = { p, orte: {} }; E.s = [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]].map(([t, q]) => { const h = gl.createShader(t); gl.shaderSource(h, q); gl.compileShader(h); gl.attachShader(p, h); return h; }); gl.linkProgram(p); E.u = n => n in E.orte ? E.orte[n] : E.orte[n] = gl.getUniformLocation(p, n); return E; }); PROGS.set(gl, P); return P;
}

/* ---------- Haltung ---------- */
const JE = f => [0, 1, 2, 3, 4, 5].map(f);
/* gier, nick, roll Lage des Körpers · kd, kn, kr Kopf drehen, heben, neigen · hinter, krumm, seit Hinterleib · v, h Flügel vorn und hinten [Pfeilung, Heben, Schlagebene, Verwindung] · amp Schlag, phase, versatz hinten, bel Belichtung · griff 0 Beine angezogen bis 1 Füße an fuss (Punkte im Raum), achse Richtung des Halms */
function fliegt(id) { const F = ARTEN[id].flug, r = a => a.map(x => x * G); return { ort: [0, 0, 0], gier: 0, nick: F.nick * G, roll: 0, kd: 0, kn: 0, kr: 0, hinter: F.hinter, krumm: F.krumm, seit: 0, v: r(F.v), h: r(F.h), amp: F.amp * G, phase: 0, versatz: F.versatz, bel: F.bel, griff: 0, fuss: null, achse: [0, 1, 0] }; }
/* Der Halm geht durch den Ursprung in Richtung halm, dick ist sein Durchmesser. Heidelibelle: Der Ursprung ist die Spitze des Halms */
function sitzt(id, { halm = [0, 1, 0], dick = ARTEN[id].laenge * .045 } = {}) {
  const A = ARTEN[id], S = A.sitz, r = a => a.map(x => x * G), d = e3(halm), n = e3(p3([-1, 0, 0], d, d[0])), q = kr(d, n), neig = S.oben ? 0 : atan2(-d[0], d[1]), R = dick / 2, [ox, oy] = S.ort, w = A.laenge * .045 / 2;
  const ort = S.oben ? [ox, oy, 0] : p3(p3([0, 0, 0], n, -ox + R - w), d, oy); return { ...fliegt(id), ort, nick: S.nick * G + neig, hinter: S.hinter, krumm: S.krumm, v: r(S.v), h: r(S.h), amp: 0, bel: 0, griff: 1, achse: d, fuss: JE(i => { const [a, f] = S.fuss[i >> 1], s = i % 2 ? -1 : 1, W = f * G; return p3(p3(d.map(x => x * a), n, cos(W) * R), q, sin(W) * R * s); }) };
}
/* Zwei Haltungen mischen, w 0 bis 1 */
function misch(a, b, w) { const o = { ...a }; for (const k in a) { const x = a[k], y = b[k]; o[k] = typeof x === "number" && typeof y === "number" ? mi(x, y, w) : Array.isArray(x) && typeof x[0] === "number" ? x.map((p, i) => mi(p, y[i], w)) : x ?? y; } return o; }
const dreh = (gier, nick, roll) => { const c = cos(gier), s = sin(gier), a = cos(nick), b = sin(nick), d = cos(roll), e = sin(roll), X = [a * c, b, -a * s], Y0 = [-b * c, a, b * s], Z0 = [s, 0, c]; return [X, p3(Y0.map(x => x * d), Z0, e), p3(Z0.map(x => x * d), Y0, -e)]; };
const mat = (D, o) => new Float32Array([...D[0], 0, ...D[1], 0, ...D[2], 0, ...o, 1]), mp = (D, o, p) => [0, 1, 2].map(i => D[0][i] * p[0] + D[1][i] * p[1] + D[2][i] * p[2] + o[i]);
/* Beine: Hüfte, Schenkelring, Knie, Ferse, Krallen. Das Knie steht nach außen und oben */
function beine(A, H) {
  const D = dreh(H.gier, H.nick, H.roll), B = [], Q = [], k = A.bein.l[2][0], ach = H.achse || [0, 1, 0];
  for (let i = 0; i < 6; i++) { const s = i % 2 ? -1 : 1, j = i >> 1, [a, b, c] = A.bein.l[j], hu = A.bein.huefte[j], h0 = [hu[0], hu[1], hu[2] * s], h1 = [hu[0] + k * [.10, .05, -.03][j], hu[1] - k * .17, (hu[2] + k * .06) * s];
    /* angezogen: Schenkel eng am Körper (vorn hinter dem Kopf, hinten am Bauch entlang), Schiene zurückgeklappt */
    const P0 = mp(D, H.ort, h0), P1 = mp(D, H.ort, h1), w = H.fuss ? H.griff : 0, ri = [[.45, .50, .52], [-.86, .10, .32], [-.97, .20, .14]][j], rw = mp(D, [0, 0, 0], [ri[0], ri[1], ri[2] * s]), F0 = p3(p3(P1, rw, abs(a - b)), D[1], -.10 * b), f0 = p3(F0, rw, c * .8); let f = f0, fe = F0;
    if (w) { f = f0.map((x, n) => mi(x, H.fuss[i][n], w)); const hin = p3(P1, H.fuss[i], -1), an = sk(hin, ach), quer = e3(p3(hin, ach, -an)), ff = p3(H.fuss[i], e3(p3(quer, ach, (j < 1 ? -.35 : .75) + (an > 0 ? .25 : -.25))), c * .92); fe = F0.map((x, n) => mi(x, ff[n], w)); }
    const d = p3(fe, P1, -1), l = klemm(hypot(...d), abs(a - b) * 1.01 + .001, (a + b) * .998), e = e3(d), u = (a * a - b * b + l * l) / (2 * l), ho = sqrt(max(0, a * a - u * u)), pol0 = p3(p3(p3(rw.map(x => x * (1 - w)), D[1], .8 * w), D[2], s * w), D[0], w * [.9, .1, -.35][j]), pol = e3(p3(pol0, e, -sk(pol0, e))), kn = p3(p3(P1, e, u), pol, ho), fer = p3(P1, e, l);
    B.push(...P0, ...P1, ...kn, ...fer, ...f); Q.push(...e3(kr(e, pol))); }
  return { B: new Float32Array(B), Q: new Float32Array(Q), D };
}

/* ---------- Zeichnen ---------- */
const NS = 26, NK = 6, LAGEN = 36, GROB = 3;
function neu(gl, id, { fein = 2048 } = {}) {
  const A = ARTEN[id], [EK, EF] = vorab(gl); for (const E of [EK, EF]) if (!E.ok) { if (!gl.getProgramParameter(E.p, gl.LINK_STATUS)) throw Error("Libelle: " + gl.getProgramInfoLog(E.p) + E.s.map(h => gl.getShaderInfoLog(h))); E.ok = 1; }
  const { V, I } = NETZE[id] ||= koerper(A), puf = [], feld = (art, d) => { const b = gl.createBuffer(); puf.push(b); gl.bindBuffer(art, b); gl.bufferData(art, d, gl.STATIC_DRAW); }, va = gl.createVertexArray(), vb = gl.createVertexArray();
  gl.bindVertexArray(va); feld(gl.ARRAY_BUFFER, V); [[3, 0], [3, 12], [4, 24]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 40, o); }); feld(gl.ELEMENT_ARRAY_BUFFER, I);
  const g = [], gi = [], gg = []; for (let i = 0; i <= NS; i++) for (let j = 0; j <= NK; j++) g.push(i / NS, j / NK); for (let i = 0; i < NS; i++) for (let j = 0; j < NK; j++) { const a = i * (NK + 1) + j, b = a + NK + 1; gi.push(a, b, a + 1, a + 1, b, b + 1); }
  for (let i = 0; i < NS; i += 2) for (let j = 0; j < NK; j += GROB) { const a = i * (NK + 1) + j, b = a + 2 * (NK + 1), c = GROB; gg.push(a, b, a + c, a + c, b, b + c); }
  gl.bindVertexArray(vb); feld(gl.ARRAY_BUFFER, new Float32Array(g)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0); feld(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([...gi, ...gg])); gl.bindVertexArray(null);
  const BI = BILDER[id + fein] ||= [0, 1].map(h => fluegelbild(A, h, fein)), af = gl.getExtension("EXT_texture_filter_anisotropic"), T = BI.map(b => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); const alt = gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL), pm = gl.getParameter(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, b.bild); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, alt); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pm); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; });
  const gr = max(...A.p.map(p => p[1] - p[2])) / 2;
  return { id, art: A, dreiecke: { koerper: I.length / 3, fluegel: 4 * gi.length / 3 },
    /* K: { V Blick mal Linse, auge, hoehe Bildhöhe in Bildpunkten, linse: V[1][1] der Linse, licht: { sonne, sf, himmel, grund, hell } } */
    zeichne(H, K) {
      const { B, Q, D } = beine(A, H), M = mat(D, H.ort), li = K.licht, px = 1 / ((K.linse || 3) * (K.hoehe || 600)), a = dreh(H.kd, H.kn, H.kr), nah = A.laenge / 60;
      const setze = E => { gl.useProgram(E.p); gl.uniformMatrix4fv(E.u("uM"), false, M); gl.uniformMatrix4fv(E.u("uV"), false, K.V); for (const [n, w] of [["uSonne", li.sonne], ["uSF", li.sf], ["uHimmel", li.himmel], ["uBoden", li.grund], ["uAuge", K.auge]]) gl.uniform3fv(E.u(n), w); gl.uniform1f(E.u("uAlles"), li.hell); gl.uniform1i(E.u("uArt"), A.nr); };
      setze(EK); gl.uniformMatrix3fv(EK.u("uKo"), false, [...a[0], ...a[1], ...a[2]]); gl.uniform3f(EK.u("uHals"), ...A.hals, 0); gl.uniform3f(EK.u("uHb"), ...A.hb, 0); gl.uniform3f(EK.u("uHin"), H.hinter, H.krumm / A.abl * 2, H.seit / A.abl); gl.uniform3fv(EK.u("uB"), B); gl.uniform3fv(EK.u("uBq"), Q); gl.uniform1f(EK.u("uGr"), gr); const tiefe = hypot(...p3(K.auge, H.ort, -1)); gl.uniform2f(EK.u("uPx"), px * .55, 2 * px * tiefe < nah * .5 ? 1 : 0);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.bindVertexArray(va); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0);
      /* Flügel durchsichtig, hintere zuerst. Ausgabe mit eingerechneter Deckkraft */
      setze(EF); gl.uniform1i(EF.u("uT"), 0); gl.activeTexture(gl.TEXTURE0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.bindVertexArray(vb); /* Schleier und klarer Flügel gehen ineinander über */ const schl = H.bel > .01 ? weich(.02, .30, H.amp) : 0;
      [0, 1, 2, 3].map(i => { const h = i >> 1, s = i % 2 ? -1 : 1, W = h ? H.h : H.v, w = A.fw.wurzel[h], he = W[1], x = [sin(W[0]) * .5, sin(he) * .5, cos(he) * .5 * s], y = cos(W[2]), z = sin(W[2]), m = mp(D, H.ort, [w[0] + (x[0] * y - x[1] * z) * A.fw.l, w[1] + (x[0] * z + x[1] * y) * A.fw.l, w[2] * s + x[2] * A.fw.l]); return { h, s, W, w, t: hypot(...p3(m, K.auge, -1)) }; }).sort((a, b) => b.t - a.t).forEach(({ h, s, W, w }) => {
        gl.bindTexture(gl.TEXTURE_2D, T[h]); gl.uniform4fv(EF.u("uW"), W); gl.uniform4f(EF.u("uSchl"), H.amp, H.phase + (h ? H.versatz : 0), H.bel, -.55 * min(1, H.amp * 1.5)); gl.uniform4f(EF.u("uMass"), A.fw.l, BI[h].y0, BI[h].y1, 0); gl.uniform3fv(EF.u("uWu"), w); gl.uniform1f(EF.u("uSeite"), s); gl.uniform1f(EF.u("uHin"), h); gl.uniform2f(EF.u("uFl"), 0, 0);
        if (schl < 1) { gl.uniform1f(EF.u("uN"), 1); gl.uniform1f(EF.u("uAnteil"), 1 - schl); gl.drawElements(gl.TRIANGLES, gi.length, gl.UNSIGNED_SHORT, 0); }
        if (schl) { gl.uniform1f(EF.u("uN"), LAGEN); gl.uniform1f(EF.u("uAnteil"), schl); gl.drawElementsInstanced(gl.TRIANGLES, gg.length, gl.UNSIGNED_SHORT, gi.length * 2, LAGEN); for (const k of [.22, .45, .7]) { gl.uniform2f(EF.u("uFl"), 1, k); gl.drawElements(gl.TRIANGLES, gi.length, gl.UNSIGNED_SHORT, 0); } }
      });
      gl.depthMask(true); gl.disable(gl.BLEND); gl.bindVertexArray(null);
    },
    /* Punkte im Raum: Kopf, Brust, Hinterleibsende, Füße */
    punkte(H) { const { B, D } = beine(A, H), k = H.krumm / A.abl * 2, w = H.hinter + k * A.abl, x = abs(k) > 1e-3 ? (sin(w) - sin(H.hinter)) / k : A.abl * cos(H.hinter), y = abs(k) > 1e-3 ? (cos(H.hinter) - cos(w)) / k : A.abl * sin(H.hinter); return { kopf: mp(D, H.ort, [A.hals[0] + A.kugeln[0][1], A.hals[1], 0]), brust: [...H.ort], ende: mp(D, H.ort, [A.hb[0] - x, A.hb[1] + y, 0]), fuesse: JE(i => [...B.slice(i * 15 + 12, i * 15 + 15)]), beine: B }; },
    weg() { puf.forEach(b => gl.deleteBuffer(b)); T.forEach(t => gl.deleteTexture(t)); gl.deleteVertexArray(va); gl.deleteVertexArray(vb); }
  };
}

/* ---------- Leben: H hängt nur von id, saat und t ab ---------- */
/* Bahn durch Punkte [Zeit, x, y, z], ruht an Stützstellen mit gleichem Nachbarn */
function bahn(P, t) { const n = P.length; let i = 0; while (i < n - 2 && t > P[i + 1][0]) i++; const a = P[i], b = P[i + 1], h = b[0] - a[0], u = klemm((t - a[0]) / h, 0, 1), v = (j, k) => { if (j < 1 || j > n - 2) return 0; const p = (P[j][k] - P[j - 1][k]) / (P[j][0] - P[j - 1][0]), q = (P[j + 1][k] - P[j][k]) / (P[j + 1][0] - P[j][0]); return p * q <= 0 ? 0 : 2 * p * q / (p + q); }; return [1, 2, 3].map(k => { const x = v(i, k) * h, y = v(i + 1, k) * h, u2 = u * u, u3 = u2 * u; return a[k] * (2 * u3 - 3 * u2 + 1) + x * (u3 - 2 * u2 + u) + b[k] * (3 * u2 - 2 * u3) + y * (u3 - u2); }); }
const winkel = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
/* Kleines Zucken: in jedem Fenster der Länge T ein neues Ziel, ruckartig angefahren */
const ruck = (s, k, t, T, d = .16) => { const i = floor(t / T), z = j => (zufall(s, j, k) * 2 - 1) * (zufall(s, j, k + 50) < .6 ? 1 : 0); return mi(z(i - 1), z(i), weich(0, d, t - i * T)); };
const zittern = (s, t, f) => sin(t * f * 1.7 + s) * .6 + sin(t * f * 2.9 + s * 2.1) * .4;
function leben(id, saat = 1, { tun = id === "koenigslibelle" ? "patrouille" : "ansitz", feld, halm, dick, takt } = {}) {
  const A = ARTEN[id], kl = A.nr === 1, z = (k, j) => zufall(saat, k, j), F = fliegt(id), l = A.laenge;
  const flug = (t, ort, gier, tempo, gas, wende) => ({ ...F, ort, gier, nick: F.nick + klemm(.10 * gas - .02 * tempo / l, -.35, .5), roll: klemm(-wende * .10, -.8, .8), hinter: F.hinter + (kl ? .10 : .03) * sin(t * 2.3 + saat), krumm: F.krumm + .04 * sin(t * 1.7), seit: klemm(wende * .035, -.25, .25), kd: klemm(wende * .05, -.35, .35), kn: -.05, amp: F.amp * (1 + .10 * sin(t * 5.1 + saat)), phase: t * A.hz * 2 * PI % (2 * PI) });
  if (tun === "patrouille") {
    /* Strecke für Strecke: in der Luft stehen, ruckartig drehen, weiter zum nächsten Punkt */
    const [b, h, tf] = feld || [l * 9, l * 2.2, l * 3], T = takt || 3.2, P = k => { const s = k % 2 ? 1 : -1; return [s * b / 2 * (.45 + .55 * z(k, 1)), (z(k, 2) - .5) * h, (z(k, 3) - .5) * tf]; }, ziel = k => { const a = P(k), c = P(k + 1); return atan2(-(c[2] - a[2]), c[0] - a[0]); }, los = k => .55 + 1.0 * z(k, 4);
    const lage = t => { const k = floor(t / T), u = t - k * T, a = P(k), c = P(k + 1), s = los(k), w = klemm((u - s) / (T - s - .12), 0, 1), e = w * w * w * (w * (w * 6 - 15) + 10), p = p3(a, p3(c, a, -1), e), st = 1 - weich(0, .25, w) * weich(1, .75, w); p[1] += h * .10 * sin(w * PI) + l * .045 * zittern(saat, t, 2.1); p[0] += l * .05 * st * zittern(saat + 3, t, 1.6); p[2] += l * .05 * zittern(saat + 5, t, 1.3); return p; };
    return t => { const k = floor(t / T), u = t - k * T, s = los(k), d = winkel(ziel(k - 1), ziel(k)), dr = weich(s - .24, s + .02, u), o = lage(t), dt = .03, o1 = lage(t + dt), o0 = lage(t - dt), g = ziel(k - 1) + d * dr, v1 = p3(o1, o0, -1).map(x => x / 2 / dt), ac = p3(p3(o1, o0), o, -2).map(x => x / dt / dt), vor = [cos(g), 0, -sin(g)], wende = d * (dr > 0 && dr < 1 ? 6 * dr * (1 - dr) : 0) * 2.2, H = flug(t, o, g, sk(v1, vor), 0, wende); H.nick += klemm(-sk(ac, vor) / (l * 55), -.22, .30); H.kd += .25 * weich(s - .5, s - .3, u) * weich(s, s - .24, u) * Math.sign(d); return H; };
  }
  /* Ansitz: sitzen, hin und wieder ein Rundflug, zurück auf denselben Halm */
  const S = sitzt(id, { halm, dick }), T = takt || (kl ? 11 : 13), [b, h, tf] = feld || (kl ? [l * 2.6, l * .9, l * 1.4] : [l * 7, l * 3, l * 4]), R = p3([0, 0, 0], S.ort), nb = kl ? .18 : .14;
  const plan = k => { const fl = z(k, 1) < .8, D = (kl ? 2.6 : 3.6) + 1.6 * z(k, 2), a = 2.2 + (T - D - 3.4) * z(k, 3), s = z(k, 4) < .5 ? 1 : -1, q = s * tf * (.35 + .4 * z(k, 5)), x = b * (.5 + .5 * z(k, 6)), y = h * (.35 + .65 * z(k, 7)), weg = R[0] < 0 && !A.sitz.oben ? -1 : z(k, 8) < .5 ? 1 : -1; return { fl, a, D, P: [[0, ...R], [D * .10, R[0] + (A.sitz.oben ? .1 : -.55) * l, R[1] + l * .35, R[2]], [D * .36, R[0] + weg * x * .7, R[1] + y, q], [D * .47, R[0] + weg * x, R[1] + y * .9, q * .5], [D * .58, R[0] + weg * x, R[1] + y * .92, q * .45], [D * .80, R[0] + weg * x * .35, R[1] + y * .55, -q * .3], [D * .92, R[0] - l * .16, R[1] + l * .16, 0], [D, ...R]] }; };
  return t => {
    const k = floor(t / T), u = t - k * T, p = plan(k), i = u - p.a, sg = saat % 7;
    /* im Sitzen: Kopf ruckt, Flügel sinken schrittweise, Hinterleib hebt sich, Körper wippt im Wind */
    const seitStart = k > 0 && !p.fl ? u + 9 : i < 0 ? u + 2 : i - p.D, vorn = weich(.6, 1.6, seitStart) * .5 + weich(2.4, 3., seitStart) * .5, H = { ...S }; H.kd = .62 * ruck(saat, 11, t, 1.9); H.kn = .16 * ruck(saat, 12, t, 2.7); H.kr = .38 * ruck(saat, 13, t, 2.3); H.hinter = S.hinter + (kl ? .10 : .16) * max(0, ruck(saat, 14, t, 3.1, .9)) + .012 * sin(t * 2.6 + sg); H.krumm = S.krumm + .02 * sin(t * 1.3 + sg);
    if (!kl) { const st = vorn * (A.nr === 2 ? 1 : .4), f = .05 * ruck(saat, 15, t, 2.2, .3); H.v = S.v.map((x, j) => x + [st * .10, -st * .16 + f, 0, 0][j]); H.h = S.h.map((x, j) => x + [st * .07, -st * .13 + f * .8, 0, 0][j]); } else { /* Kleinlibelle klappt die Flügel hin und wieder kurz auf */ const f = zufall(saat, floor(t / 2.7), 16) < .4 ? sin(PI * klemm((t / 2.7 % 1) * 6 - 1, 0, 1)) : 0; H.v = [0, S.v[1] - .42 * f, S.v[2], 0]; H.h = [0, S.h[1] - .36 * f, S.h[2], 0]; }
    if (!p.fl || i < -.35 || i > p.D + .3) return H;
    const lage = q => { const w = klemm(q, 0, p.D), o = bahn(p.P, w), m = weich(.15, .5, w) * weich(p.D - .1, p.D - .6, w); return p3(o, [0, l * (kl ? .07 : .03) * zittern(saat, t + q - i, kl ? 6 : 2.4), l * .03 * zittern(saat + 4, t + q - i, 2)], m); }, dt = .05, o = lage(i), v0 = p3(lage(i + dt), lage(i - dt), -1).map(x => x / 2 / dt), tempo = hypot(v0[0], v0[2]);
    /* Blick folgt der Bahn, in langsamen Stücken bleibt er stehen; geglättet über fünf Proben */
    const gi = q => { let x = 0, y = 0; for (let j = -3; j <= 3; j++) { const c = klemm(q + j * .07, .02, p.D - .02), a = bahn(p.P, max(0, c - .04)), e = bahn(p.P, min(p.D, c + .04)); x += e[0] - a[0]; y += e[2] - a[2]; } return atan2(-y, x); }, heim = weich(p.D * .84, p.D * .93, i) + weich(p.D * .16, p.D * .06, i), g0 = gi(i), g = g0 * (1 - klemm(heim, 0, 1)), g1 = gi(i + .05) * (1 - klemm(weich(p.D * .84, p.D * .93, i + .05) + weich(p.D * .16, p.D * .06, i + .05), 0, 1)), luft = weich(0, nb, i) * weich(p.D, p.D - nb, i), X = flug(t, o, g, tempo, 0, klemm(winkel(g, g1) / .05, -6, 6) * .6); X.nick += kl ? .1 : 0; X.achse = S.achse; X.fuss = S.fuss.map(f => p3(f, p3(o, R, -1), 1 - luft));
    /* vor dem Start spreizen und schwirren, nach der Landung ausklingen */
    const an = weich(-.32, -.02, i) * weich(p.D + .28, p.D + .05, i), E = misch(H, X, luft); for (const w of ["v", "h"]) E[w] = H[w].map((x, j) => mi(x, X[w][j], an)); E.ort = o; E.gier = g * luft; E.amp = X.amp * an * (i < 0 ? .5 : 1); E.phase = X.phase; E.versatz = X.versatz; E.bel = X.bel; E.griff = 1 - luft; E.fuss = luft < 1 ? S.fuss : X.fuss; return E;
  };
}
return { ARTEN, neu, sitzt, fliegt, misch, leben, vorab };
})();
