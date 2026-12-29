// Wellenwanne: reine Rechnung (ohne DOM), auch in Node prüfbar.
// Gleichung  u_tt = ∇·(c²∇u) − Dämpfung, finite Differenzen, Leapfrog.
// Wände: Neumann (kein Fluss durch die Wand). Flaches Wasser: kleineres c.
export const DX = 0.1;              // cm je Zelle
export const C = 20;                // cm/s im tiefen Wasser
export const S = 0.5;               // Courant-Zahl c·dt/dx, stabil bis 1/√2
export const DT = (S * DX) / C;     // 2,5 ms
export const RAND = 32;             // Zellen Dämpfungsschicht außerhalb des sichtbaren Teils
export const RANDMAX = 0.006;       // Dämpfung je Schritt ganz außen (dazu ganz außen eine Einweg-Randbedingung)
export const TAU = 0.15;            // s, Mittelung für die Stärke

export const schwamm = (tiefe) => (tiefe <= 0 ? 0 : RANDMAX * Math.min(1, tiefe / RAND) ** 2);

export function feld(nx, ny) {
  const NX = nx + 2 * RAND, NY = ny + 2 * RAND, n = NX * NY;
  const sw = new Float32Array(n);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const t = Math.max(RAND - i, i - (RAND + nx - 1), RAND - j, j - (RAND + ny - 1));
    sw[j * NX + i] = schwamm(t);
  }
  return {
    nx, ny, NX, NY, u: new Float32Array(n), v: new Float32Array(n), e: new Float32Array(n), sw,
    wand: new Uint8Array(nx * ny), flach: new Uint8Array(nx * ny),
    wandG: new Uint8Array(n), c2: new Float32Array(n).fill(1),
  };
}

// Material vom sichtbaren Teil auf das ganze Gitter (Ränder setzen sich nach außen fort)
export function material(f, verh) {
  const { nx, ny, NX, NY } = f, k = verh * verh;
  for (let j = 0; j < NY; j++) {
    const y = Math.min(ny - 1, Math.max(0, j - RAND));
    for (let i = 0; i < NX; i++) {
      const x = Math.min(nx - 1, Math.max(0, i - RAND)), q = y * nx + x, p = j * NX + i;
      f.wandG[p] = f.wand[q]; f.c2[p] = f.flach[q] ? k : 1;
    }
  }
}

// Ein Zeitschritt. daempf: 1/s (Abklingrate der Amplitude)
export function schritt(f, daempf) {
  const { NX, NY, u, v, e, sw, wandG, c2 } = f, g0 = daempf * DT, s2 = S * S, al = DT / TAU, n = NX * NY;
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      const p = j * NX + i;
      if (wandG[p]) { v[p] = 0; e[p] = 0; continue; }
      const m = u[p], c = c2[p]; let lap = 0, q;
      if (i > 0 && !wandG[q = p - 1]) lap += (c + c2[q]) * (u[q] - m);
      if (i < NX - 1 && !wandG[q = p + 1]) lap += (c + c2[q]) * (u[q] - m);
      if (j > 0 && !wandG[q = p - NX]) lap += (c + c2[q]) * (u[q] - m);
      if (j < NY - 1 && !wandG[q = p + NX]) lap += (c + c2[q]) * (u[q] - m);
      const g = g0 + sw[p], neu = (2 * m - (1 - g) * v[p] + 0.5 * s2 * lap) / (1 + g);
      v[p] = neu;                       // v wird zum neuen u, danach Puffer tauschen
      e[p] += al * (neu * neu - e[p]);
    }
  }
  // Außenkante: Welle läuft nur noch hinaus (u_t = −c ∂u/∂n)
  const rand = (p, q) => { if (!wandG[p]) v[p] = u[p] - S * Math.sqrt(c2[p]) * (u[p] - u[q]); };
  for (let i = 0; i < NX; i++) { rand(i, i + NX); rand(n - 1 - i, n - 1 - i - NX); }
  for (let j = 1; j < NY - 1; j++) { rand(j * NX, j * NX + 1); rand(j * NX + NX - 1, j * NX + NX - 2); }
  f.u = v; f.v = u;
}

// Quellen auf das Feld addieren. q: [{ x1, y1, x2, y2 (Gitterzellen), r, a }]
export function einspeisen(f, q) {
  const { NX, NY, u, wandG } = f;
  for (const s of q) {
    const R = Math.ceil(s.r * 3), dx = s.x2 - s.x1, dy = s.y2 - s.y1, l2 = dx * dx + dy * dy;
    const i0 = Math.max(0, Math.floor(Math.min(s.x1, s.x2) - R)), i1 = Math.min(NX - 1, Math.ceil(Math.max(s.x1, s.x2) + R));
    const j0 = Math.max(0, Math.floor(Math.min(s.y1, s.y2) - R)), j1 = Math.min(NY - 1, Math.ceil(Math.max(s.y1, s.y2) + R));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const t = l2 ? Math.min(1, Math.max(0, ((i - s.x1) * dx + (j - s.y1) * dy) / l2)) : 0;
      const d2 = (i - s.x1 - t * dx) ** 2 + (j - s.y1 - t * dy) ** 2;
      if (d2 > R * R || wandG[j * NX + i]) continue;
      u[j * NX + i] += s.a * Math.exp(-d2 / (s.r * s.r));
    }
  }
}

// Tropfen: Auslenkung ohne Anfangsgeschwindigkeit
export function tropfen(f, x, y, a, r) {
  const R = Math.ceil(r * 3);
  for (let j = Math.max(0, Math.floor(y - R)); j <= Math.min(f.NY - 1, Math.ceil(y + R)); j++)
    for (let i = Math.max(0, Math.floor(x - R)); i <= Math.min(f.NX - 1, Math.ceil(x + R)); i++) {
      const p = j * f.NX + i; if (f.wandG[p]) continue;
      const h = a * Math.exp(-((i - x) ** 2 + (j - y) ** 2) / (r * r)); f.u[p] += h; f.v[p] += h;
    }
}

/* ---------- Quellen ---------- */
export const PULS = 1.1;            // s zwischen zwei Stößen
const glatt = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

// Wo ist die (vielleicht bewegte) Quelle zur Zeit t? Gibt cm und einen Faktor fürs Ein- und Ausblenden
export function ort(q, t) {
  if (q.zieht || (!q.v && !q.fahrt)) return { x: q.x, y: q.y, k: 1, s: 0 };
  // fahrende Quelle: Start (x, y), Strecke bahn; steht sie, bleibt sie bei s0
  const L = q.bahn || 10, s = q.v ? Math.max(0, q.v * C * (t - (q.t0 || 0))) % L : q.s0 || 0, w = ((q.richtung || 0) * Math.PI) / 180;
  return { x: q.x + s * Math.cos(w), y: q.y + s * Math.sin(w), k: q.v ? glatt(s / 1.2) * glatt((L - s) / 1.2) : 1, s };
}

// Beitrag einer Quelle im Schritt zur Zeit t, in Gitterzellen
export function beitrag(q, t) {
  const o = ort(q, t), lam = C / q.f, kdx = (2 * Math.PI * DX) / lam, ph = 2 * Math.PI * q.f * t + ((q.phase || 0) * Math.PI) / 180;
  // weich anlaufen: eine plötzlich startende Sinusquelle würde das Wasser dauerhaft anheben
  let h = Math.sin(ph) * o.k * glatt(((t - (q.ab || 0)) * q.f) / 4);
  if (q.takt) { const tau = (t % PULS) * q.f; h = tau < 2 ? Math.sin(2 * Math.PI * tau + ((q.phase || 0) * Math.PI) / 180) * Math.sin((Math.PI * tau) / 2) ** 2 * 1.6 : 0; }
  const z = (cm) => cm / DX + RAND - 0.5;
  if (q.art === 'gerade') {
    const r = 1.4, a = (2 * S * S * kdx * 0.5) / (r * Math.sqrt(Math.PI));
    return { x1: z(q.x), y1: z(q.y), x2: z(q.x2), y2: z(q.y2), r, a: a * h };
  }
  const r = 1.6, a = 1.3 / (Math.PI * r * r);
  return { x1: z(o.x), y1: z(o.y), x2: z(o.x), y2: z(o.y), r, a: a * h };
}

/* ---------- Messen ---------- */
// Frequenz aus steigenden Nulldurchgängen der letzten Werte [[t, u], …]; null, wenn nicht regelmäßig
export function frequenz(werte, mindest = 0.03) {
  const z = []; let unten = false;
  for (let i = 1; i < werte.length; i++) {
    const [t0, a] = werte[i - 1], [t1, b] = werte[i];
    if (a < -mindest) unten = true;
    if (unten && a < 0 && b >= 0) { z.push(t0 + ((t1 - t0) * -a) / (b - a)); unten = false; }
  }
  if (z.length < 3) return null;
  const n = Math.min(6, z.length - 1), d = [];
  for (let i = z.length - n; i < z.length; i++) d.push(z[i] - z[i - 1]);
  const m = d.reduce((a, b) => a + b) / n;
  return d.some((x) => Math.abs(x - m) > 0.18 * m) ? null : 1 / m;
}

/* ---------- Theorie ---------- */
// Gangunterschied in Wellenlängen (mit Phasenunterschied der Quellen): ganzzahlig = Verstärkung
export function gang(p, a, b, lam) {
  return (Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(p.x - a.x, p.y - a.y)) / lam + ((a.phase || 0) - (b.phase || 0)) / 360;
}
// Knotenlinien zweier gleicher Quellen als Punktzüge (Hyperbeln, exakt)
export function knotenlinien(a, b, lam, weit = 60) {
  const d = Math.hypot(b.x - a.x, b.y - a.y); if (d < 1e-6) return [];
  const ex = (b.x - a.x) / d, ey = (b.y - a.y) / d, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, off = ((a.phase || 0) - (b.phase || 0)) / 360;
  const linien = [];
  for (let n = -40; n <= 40; n++) {
    const D = (n + 0.5 - off) * lam;          // r_b − r_a auf dieser Linie
    if (Math.abs(D) >= d - 1e-6) continue;
    const h = -D / 2, c = d / 2, br = Math.sqrt(c * c - h * h), p = [];
    for (let t = -5; t <= 5; t += 0.1) {
      const X = h * Math.cosh(t), Y = br * Math.sinh(t);
      if (Math.abs(Y) > weit) continue;
      p.push([mx + ex * X - ey * Y, my + ey * X + ex * Y]);
    }
    linien.push(p);
  }
  return linien;
}
// Winkel der Minima am Einzelspalt (weit weg): sin α = n·λ/b
export function spaltMinima(b, lam) { const w = []; for (let n = 1; (n * lam) / b < 1; n++) w.push(Math.asin((n * lam) / b)); return w; }
export const brechwinkel = (alpha, verh) => (Math.asin(Math.sin((alpha * Math.PI) / 180) * verh) * 180) / Math.PI;

/* ---------- Malen (Längen in cm, Maske = sichtbarer Teil) ---------- */
export function strich(m, nx, ny, x1, y1, x2, y2, r, wert = 1) {
  const a = x1 / DX - 0.5, b = y1 / DX - 0.5, c = x2 / DX - 0.5, d = y2 / DX - 0.5, R = Math.max(1.3, r / DX), dx = c - a, dy = d - b, l2 = dx * dx + dy * dy;
  for (let j = Math.max(0, Math.floor(Math.min(b, d) - R)); j <= Math.min(ny - 1, Math.ceil(Math.max(b, d) + R)); j++)
    for (let i = Math.max(0, Math.floor(Math.min(a, c) - R)); i <= Math.min(nx - 1, Math.ceil(Math.max(a, c) + R)); i++) {
      const t = l2 ? Math.min(1, Math.max(0, ((i - a) * dx + (j - b) * dy) / l2)) : 0;
      if ((i - a - t * dx) ** 2 + (j - b - t * dy) ** 2 <= R * R) m[j * nx + i] = wert;
    }
}
// alle Zellen, für die drin(x, y) (cm) gilt
export function flaeche(m, nx, ny, drin, wert = 1) {
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (drin((i + 0.5) * DX, (j + 0.5) * DX)) m[j * nx + i] = wert;
}
