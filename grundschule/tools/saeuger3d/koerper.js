/* Grundkörper: aus wenigen Umrisszahlen Gelenke und Teile eines Säugetiers machen.
   bau({ ... }) gibt ein fertiges Datenblatt zurück. Maße in Einheiten, nicht in cm: Becken bei x = -14, Brust bei x = 4, wie beim Waschbären.
   So passen Fell, Netz und Bewegung für Maus und Hirsch gleich gut. massstab sagt, wie viele cm eine Einheit in echt ist.

   rumpf    [[x, oben, unten, halbe Breite], …]  Rückenlinie und Bauchlinie von hinten nach vorn (ohne Fell)
   hals     [[x, y, halbe Dicke, halbe Breite], …]  Mitte des Halses, beginnt im Rumpf, endet im Hinterkopf
   kopf     [[x, y, halbe Höhe, halbe Breite], …]  vom Hinterkopf bis kurz vor die Nase. gelenk: kopfgelenk [x, y]
   backen   [[x, y, z], [rx, ry, rz]]   nase [[x, y], [rx, ry, rz]]
   kopfachse  [x, y, 0]  Richtung, in der die Haut vom Hals auf den Kopf übergeht. Bei steilem Hals schräg nach vorn stellen, sonst hängt das Kinn halb am Hals
   maul     { x: Mundwinkel, y: Höhe der Mundspalte, kinn: x vorn, dick: halbe Dicke des Unterkiefers }
   vorn, hinten  { g: [Schulter, Ellbogen, Handgelenk, Ballen], r: [vier Radien], flach, fuss: "pfote" | "huf" | "hand" | "lauf" | "flosse", lang, breit }
   schwanz  { g: sechs Punkte, r: sechs Radien }
   greifschwanz  { r: sechs Radien, oben, unten, ansatz: Farben }  dünner Schwanz als glatter Schlauch, windet sich um den Halm (wesen.halm) */
"use strict";
const mi = (a, b, t) => a + (b - a) * t;
const FUSS = {
  /* vier Zehen mit Ballen: Hund, Katze, Marder */
  pfote: (B, k, F) => [-1, -.36, .36, 1].map((z, i) => { const m = Math.abs(z) < .5, l = (F.lang || 1.9) * (m ? 1.12 : .86), b = F.breit || 1.15; return { k, z: [[B[0] - .1, B[1] - .1, B[2] + z * b * .55], [B[0] + l, .62, B[2] + z * b * .95], .74, .62], w: .35, s: 1, zehe: 1 }; }),
  /* fünf lange Finger: Waschbär, Nager */
  hand: (B, k, F) => [-1.55, -.85, 0, .85, 1.5].map((z, i) => { const L = (F.lang || 3.6) * [.80, .97, 1.05, .98, .78][i], b = (F.breit || 1.6) / 1.6; return { k, z: [[B[0] - Math.abs(z) * .28, B[1] - .35, B[2] + z * .74 * b], [B[0] + L * (1 - Math.abs(z) * .06), .50, B[2] + z * 1.62 * b], .54 * (F.dick || 1), .37 * (F.dick || 1)], w: .22, s: 1, zehe: 1 }; }),
  /* zwei Klauen, dahinter zwei Afterklauen */
  huf: (B, k, F) => { const l = F.lang || 1.5, b = F.breit || .55, h = F.hufhoch || .95; return [-1, 1].flatMap(z => [{ k, z: [[B[0] + l * .12, h, B[2] + z * b * .60], [B[0] + l * .62, .36, B[2] + z * b * .70], b * .80, b * .62], w: .1, s: 1, huf: 1 }, { k, e: [[B[0] + l * .28, .36, B[2] + z * b * .68], [l * .52, .42, b * .72], 0], w: .16, s: 1, huf: 1 }, ...(F.afterklauen === false ? [] : [{ k: k.slice(0, -1) + "2", e: [[B[0] - (F.afterweit || .85), B[1] + (F.afterhoch || 1.0), B[2] + z * b * .75], [.26, .40, .24], 20], w: .12, s: 1, huf: 1 }])]); },
  /* langer, dicht behaarter Lauf: Hase, Kaninchen */
  lauf: (B, k, F) => [-.55, .55].map(z => ({ k, z: [[B[0] - .2, B[1] - .1, B[2] + z * .8], [B[0] + (F.lang || 2.4), .66, B[2] + z * .9], .82, .62], w: .6, s: 1, zehe: 1 })),
  /* Flosse: fünf Strahlen in einer flachen Haut */
  flosse: (B, k, F) => [-1, -.5, 0, .5, 1].map((z, i) => ({ k, z: [[B[0], B[1], B[2] + z * .7], [B[0] + (F.lang || 4) * (F.richt ?? 1) * (1 - .12 * Math.abs(z)), F.hoch ?? .5, B[2] + z * (F.breit || 2)], .8, .42], w: 1.1, s: 1, zehe: F.krallen === false ? 0 : 1 })),
  /* Flosse mit freier Richtung: dahin = Achse der Zehen, quer = Fächerrichtung, strahlen = Länge je Zehe, dick = [Ansatz, Spitze]. Dazwischen Schwimmhaut */
  fluke: (B, k, F) => { const S = F.strahlen || [1, .9, .82, .9, 1], n = S.length, d = F.dick || [.55, .34], an = i => B.map((x, m) => x + F.quer[m] * (i / (n - 1) * 2 - 1) * (F.ansatz || .8)), zu = (i, l) => { const u = i / (n - 1) * 2 - 1; return B.map((x, m) => x + F.dahin[m] * F.lang * l + F.quer[m] * u * (F.breit || 2)); }; return [...S.map((l, i) => ({ k, z: [an(i), zu(i, l), d[0], d[1]], w: .5, s: 1, kralle: F.kralle, zehe: F.krallen === false ? 0 : 1 })), ...S.slice(1).map((l, i) => { const a = an(i), b = an(i + 1), c = zu(i, S[i] * .95), e = zu(i + 1, l * .95); return { k, z: [a.map((x, m) => (x + b[m]) / 2), c.map((x, m) => (x + e[m]) / 2), d[0] * .8, d[1] * (F.haut || .62)], w: .5, s: 1 }; })]; },
};
function bau(P) {
  if (P.ohr.keins) P.ohr = { ort: [P.kopfgelenk[0] + 1, P.kopfgelenk[1] + 1, 1.5], hoch: 1, breit: 1, dick: .3, neig: 0, aus: 0, dreh: 0, ...P.ohr };
  const teile = [], rumpf = P.rumpf.map(([x, o, u, b]) => [x, (o + u) / 2, (o - u) / 2, b]);
  const an = x => { const L = P.rumpf; let i = 0; while (i < L.length - 2 && x > L[i + 1][0]) i++; const t = Math.min(1, Math.max(0, (x - L[i][0]) / (L[i + 1][0] - L[i][0]))); return mi(L[i][1], L[i + 1][1], t) * .62 + mi(L[i][2], L[i + 1][2], t) * .38; };
  teile.push({ k: "lende", r: rumpf, w: 3 }, { k: "hals", r: P.hals, w: P.halsweich || 3 }, { k: "kopf", r: P.kopf, w: 1.4 });
  if (P.backen) teile.push({ k: "kopf", e: [P.backen[0], P.backen[1], P.backen[2] || 0], w: 1.4, s: 1 });
  const M = P.maul, my = typeof M.y === "function" ? M.y : () => M.y; teile.push({ k: "kiefer", z: [[M.x - 2.4, my(M.x) - (M.dick || .9) * 1.05, 0], [M.kinn, my(M.kinn) - (M.dick || .9) * .62, 0], (M.dick || .9) * 1.35, (M.dick || .9) * .62, 1, M.breit], w: 1 });
  teile.push({ k: "kopf", e: [[P.nase[0][0], P.nase[0][1], 0], P.nase[1], P.nase[2] || -10], w: .28, nase: 1 });
  for (const n of ["vorn", "hinten"]) { const F = P[n], [A, B, C, D] = F.g, [a, b, c, d] = F.r; teile.push({ k: n + "0", z: [A, B, a, b, F.flach || .72], w: 2.4, s: 1 }, { k: n + "1", z: [B, C, b * .97, c], w: F.weich || 1.3, s: 1 }, { k: n + "2", z: [C, D, c * .97, d], w: .8, s: 1 }, ...FUSS[F.fuss || "pfote"](D, n + "3", F)); if (F.fuss !== "huf" && F.fuss !== "flosse" && F.fuss !== "fluke") teile.push({ k: n + "2", e: [D, [d * 1.35, d * .85, d * 1.3], 0], w: .6, s: 1 }); }
  /* greifschwanz: der Schwanz wird beim Zeichnen als eigener Schlauch gelegt, nicht ins Netz verschmolzen */
  if (!P.greifschwanz) P.schwanz.r.slice(0, 5).forEach((r, i) => teile.push({ k: "schwanz" + i, z: [P.schwanz.g[i], P.schwanz.g[i + 1], r, P.schwanz.r[i + 1]], w: 1.4 }));
  const K = P.kopfgelenk, gelenke = { becken: [-14, an(-14), 0], lende: [-6, an(-6), 0], brust: [4, an(4), 0], hals: P.halsgelenk ? [...P.halsgelenk, 0] : [P.hals[0][0] + 1.5, P.hals[0][1] + .8, 0], kopf: [K[0], K[1], 0], kiefer: [M.x - 1.8, my(M.x) + .5, 0], ohr: P.ohr.gelenk || [P.ohr.ort[0] + .3, P.ohr.ort[1] - P.ohr.hoch * .75, P.ohr.ort[2] * .88], schwanz: P.schwanz.g, vorn: P.vorn.g, hinten: P.hinten.g, mittelfuss: P.mittelfuss || [0, 0] };
  const Y = P.nase[0][1]; return { ...P, gelenke, teile: [...teile, ...(P.teile || [])], nase: { ort: [P.nase[0][0], Y, 0], r: P.nase[1], farbe: P.nasenfarbe }, maul: { ...M, y: my }, loecher: P.loecher || [[[P.nase[0][0] + P.nase[1][0] * .8, Y + .08, P.nase[1][2] * .5], [P.nase[1][0] * .6, P.nase[1][1] * .26, P.nase[1][2] * .24]]] };
}
/* Hilfen fürs Fell: mischen, weiche Grenze, Farbe von hell nach dunkel */
const auf = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, M = (a, b, t) => { t = Math.min(1, Math.max(0, t)); return a.map((x, i) => x + (b[i] - x) * t); };
/* Schnurrhaare: an(x, y, z) Ansatz des vordersten, zahl, lang */
const schnurr = (x, y, z, zahl = 20, lang = 5) => Array.from({ length: zahl }, (_, i) => { const s = i % 2 ? -1 : 1, k = i >> 1, r = k % 4, c = k >> 2; return [[x - c * .5, y - r * .24, (z + c * .1) * s], [-.25 - c * .15 + (r - 1.5) * .06, .16 - r * .17 + (k % 3) * .04, s], lang * (1 + c * .15 - r * .06)]; });
module.exports = { bau, FUSS, auf, M, schnurr };
