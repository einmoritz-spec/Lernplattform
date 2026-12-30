/* Plätze der Vögel und Säugetiere am Fluss der Startseite. Alles in Metern: u Bildanteil 0 links bis 1 rechts, Y Entfernung vom Auge, z Höhe über dem Wasser.
   Die Höhe des Bodens steht in fluss-orte.js (tools/fluss/orte.py), Steine und Zweige liest es aus der Tiefe des gerechneten Bilds (SzFluss.tiefe).
   SzFlussOrte.punkt(st, u, Y)     { x, y, m, Y, z } am Boden, m Bildpunkte je Meter. Liegt der Boden unter Wasser, ist nass die Höhe der Wasserlinie auf der Seite
   SzFlussOrte.wasser(st, u, Y)    dasselbe auf der Wasserfläche · ufer(st, Y) [links, rechts] Rand des Wassers als u · u(st, x) Bildanteil zu einer Stelle der Seite
   SzFlussOrte.sitze(st, art)      Sitzplätze [{ x, y, m, Y }]: stein, ansitz, weide, wurzel, steilwand
   SzFlussOrte.davor(c, st, Y, x0, y0, x1, y1)   legt Steine, Gras und Büsche, die näher als Y sind, über ein schon gemaltes Tier */
window.SzFlussOrte = (() => {
"use strict";
const { klemm } = Szene, misch = (a, b, t) => a + (b - a) * t;
function boden(st, u, Y) {
  const O = window.FlussOrte, G = O.grund[st.fluss.K.id], gy = O.gy; let j = 0; while (j < gy.length - 2 && gy[j + 1] < Y) j++; const v = klemm((Y - gy[j]) / (gy[j + 1] - gy[j]), 0, 1), q = klemm((u - O.u0) / O.du, 0, G[0].length - 1.001), i = Math.floor(q), f = q - i;
  return misch(misch(G[j][i], G[j][i + 1], f), misch(G[j + 1][i], G[j + 1][i + 1], f), v) / 100;
}
const punkt = (st, u, Y) => { const z = boden(st, u, Y), o = st.fluss.ort(u, Y, z), w = st.fluss.ort(u, Y, 0).y; return { ...o, Y, u, z, nass: z < 0 ? w : null }; };
const wasser = (st, u, Y) => ({ ...st.fluss.ort(u, Y, 0), Y, u, z: 0 });
const anteil = (st, x) => (x - st.fluss.x0) / (st.fluss.K.W * st.fluss.k);
function ufer(st, Y) { let a = .5, b = .5; while (a > -.04 && boden(st, a, Y) < -.02) a -= .005; while (b < 1.04 && boden(st, b, Y) < -.02) b += .005; return [a, b]; }

/* ---------- Sitzplätze ---------- */
let platz = { st: null, l: {} };
/* Oberkante von etwas, das zwischen den Entfernungen von und bis steht: von oben suchen, ab der Höhe z0 über dem Wasser */
function spitze(st, T, u, von, bis, z0) {
  const x = st.fluss.ort(u, von).x, y0 = Math.max(0, st.fluss.ort(u, von, z0).y), y1 = st.fluss.ort(u, von, -.02).y; if (x < 6 || x > st.breit - 6) return null;
  for (let y = y0; y < y1; y++) { const d = T(x, y); if (d >= von && d <= bis && T(x, y + 2) <= bis && T(x, y + 2) >= von) return { x, y: y + 2, m: st.fluss.K.f / d * st.fluss.k, Y: d, u }; } return null;
}
const SITZ = {
  stein: st => st.fluss.K.steine.slice(0, 10).concat([st.fluss.K.steine[14]]).filter(s => s[1] < 11).flatMap(([u, Y, g]) => [[u, Y - .8 * g, Y + .8 * g, g * 1.3]]),
  grund: st => { const [u, Y, g] = st.fluss.K.steine[10]; return [[u + .012, Y - .8 * g, Y + .8 * g, g * 1.3]]; },
  ansitz: () => [[.242, 3.6, 4.4, .9], [.222, 3.6, 4.4, .9], [.200, 3.6, 4.5, .9], [.178, 3.6, 4.6, .9]],
  weide: () => [.10, .16, .22, .27, .31, .70, .74, .78, .84, .90].map(u => [u, 4.5, 26, 6]),
  wurzel: () => [[.885, 3.15, 3.9, .32], [.862, 3.2, 3.9, .3]],
  steilwand: () => [[.84, 5, 9, .9], [.87, 5, 9, .9]],
};
function sitze(st, art) { if (platz.st !== st) platz = { st, l: {} }; const T = window.SzFluss?.tiefe(st); if (!T || !SITZ[art]) return []; return platz.l[art] ||= SITZ[art](st).map(p => spitze(st, T, ...p)).filter(Boolean); }

/* ---------- Was näher ist, liegt davor ---------- */
/* Kacheln aus dem fertigen Bild, durchsichtig, wo das Bild weiter weg ist als das Tier. Das Land steht still, deshalb reicht einmal rechnen */
const K = 64, RAND = 2; let kacheln = new Map(), bild = null;
function kachel(st, T, i, j, s) {
  const key = i + "," + j + "," + s; if (kacheln.has(key)) return kacheln.get(key); const F = st.fluss, Y = 1.05 ** s, n = K + 2 * RAND, D = new Uint8ClampedArray(n * n * 4), f = F.K.f * F.k, vor = Y > 6 ? Y * .75 : Y * .97 - .06 /* hinten deckt nur ab, was deutlich näher ist: Die Büsche dort sind in der Tiefe zu fein und machten Löcher */, nah = (x, y) => T(x, y) < vor; let da = false;
  /* Einzelne Punkte ferner Zweige zählen nicht, sonst bekommt das Tier dahinter ausgefranste Löcher */
  const dicht = (x, y) => nah(x - 2, y) + nah(x + 2, y) + nah(x, y - 2) + nah(x, y + 2) + nah(x - 2, y - 2) + nah(x + 2, y - 2) + nah(x - 2, y + 2) + nah(x + 2, y + 2) > 2;
  for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) { const x = i * K + a - RAND, y = j * K + b - RAND, d = T(x, y); if (d < vor && y < st.wl && F.K.auge - (y - F.horizont) * d / f > .004 && dicht(x, y)) { D[(b * n + a) * 4 + 3] = 255 * klemm((vor - d) / .06, 0, 1); da = true; } }
  let c = null; if (da) { const q = st.flussBild.width / st.breit, m = document.createElement("canvas"); m.width = m.height = n; m.getContext("2d").putImageData(new ImageData(D, n, n), 0, 0); c = document.createElement("canvas"); c.width = c.height = Math.round(K * q); const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(m, RAND, RAND, K, K, 0, 0, c.width, c.height); x.globalCompositeOperation = "source-in"; x.drawImage(st.flussBild, i * K * q, j * K * q, K * q, K * q, 0, 0, c.width, c.height); }
  if (kacheln.size > 160) kacheln.delete(kacheln.keys().next().value); kacheln.set(key, c); return c;
}
function davor(c, st, Y, x0, y0, x1, y1) {
  if (!st.flussBild) return; if (bild !== st.flussBild || kacheln.st !== st) { bild = st.flussBild; kacheln = new Map(); kacheln.st = st; } const T = window.SzFluss?.tiefe(st); if (!T) return; const s = Math.round(Math.log(Y) / Math.log(1.05));
  x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(st.breit, Math.ceil(x1)); y1 = Math.min(st.wl, Math.ceil(y1)); if (x1 <= x0 || y1 <= y0) return; c.save(); c.globalAlpha = 1; c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
  for (let j = Math.floor(y0 / K); j * K < y1; j++) for (let i = Math.floor(x0 / K); i * K < x1; i++) { const k = kachel(st, T, i, j, s); if (k) c.drawImage(k, i * K, j * K, K, K); } c.restore();
}
return { boden, punkt, wasser, ufer, u: anteil, sitze, davor };
})();
