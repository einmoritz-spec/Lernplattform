// Kleine Koordinatensysteme (−4 … 4) und Funktionsfamilien für „Graph und Ableitungsgraph“
import { wahl, zufall } from '../gemeinsam.js';

export function graph(f, name, farbe = '#2563eb', W = 180) {
  const U = (W - 8) / 8, px = (x) => W / 2 + x * U, py = (y) => W / 2 - y * U;
  let s = `<rect x="1" y="1" width="${W - 2}" height="${W - 2}" rx="8" fill="#fff" stroke="#cbd5e1"/>`;
  for (let i = -3; i <= 3; i++) s += `<line x1="${px(i)}" y1="4" x2="${px(i)}" y2="${W - 4}" stroke="#e2e8f0"/><line x1="4" y1="${py(i)}" x2="${W - 4}" y2="${py(i)}" stroke="#e2e8f0"/>`;
  s += `<line x1="4" y1="${py(0)}" x2="${W - 4}" y2="${py(0)}" stroke="#475569" stroke-width="1.5"/><line x1="${px(0)}" y1="${W - 4}" x2="${px(0)}" y2="4" stroke="#475569" stroke-width="1.5"/>`;
  s += `<path d="M${W - 4} ${py(0)}l-7 -3.5v7z M${px(0)} 4l-3.5 7h7z" fill="#475569"/>`;
  const zahl = (t, x, y, anker = 'middle') => `<text x="${x}" y="${y}" font-size="10" fill="#64748b" text-anchor="${anker}">${t}</text>`;
  for (const i of [-3, -2, -1, 1, 2, 3]) s += zahl(String(i).replace('-', '−'), px(i), py(0) + 11) + zahl(String(i).replace('-', '−'), px(0) - 3, py(i) + 3.5, 'end');
  s += zahl('x', W - 8, py(0) - 6) + zahl('y', px(0) + 9, 12);
  let d = '', offen = false;
  for (let i = 0; i <= 320; i++) {
    const x = -4 + i / 40, y = f(x);
    if (Number.isFinite(y) && Math.abs(y) <= 4) { d += `${offen ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`; offen = true; } else offen = false;
  }
  s += `<path d="${d}" fill="none" stroke="${farbe}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg class="zs-bild" viewBox="0 0 ${W} ${W}" width="${W}" role="img" aria-label="${name}" style="display:block;margin:4px auto;max-width:100%;height:auto;font-family:Inter,sans-serif">${s}</svg>`;
}

// Jede Familie: f, Ableitung df, zweite Ableitung ddf, Stellen mit f' = 0 (nst), Wendestellen (ws)
export const FAMILIEN = {
  gerade: () => {
    const m = wahl([-2, -1, -0.5, 0.5, 1, 2]), n = wahl([-2, -1, 0, 1, 2].filter((v) => v !== m));
    return { f: (x) => m * x + n, df: () => m, ddf: () => 0, nst: [], ws: [], art: 'gerade' };
  },
  parabel: () => {
    const a = wahl([-0.5, -0.25, 0.25, 0.5]), d = wahl([-2, -1, 1, 2]), e = wahl([-2, -1, 1, 2]);
    return { f: (x) => a * (x - d) ** 2 + e, df: (x) => 2 * a * (x - d), ddf: () => 2 * a, nst: [d], ws: [], art: 'parabel' };
  },
  kubisch: () => {
    let p, q;
    do { p = zufall(-2, 1); q = zufall(-1, 2); } while (q - p < 2);
    const c = wahl([-1, 1]) * (q - p === 2 ? wahl([1, 1.5]) : q - p === 3 ? 0.75 : 0.4);
    const F = (x) => c * (x ** 3 / 3 - ((p + q) * x * x) / 2 + p * q * x);
    const e = -(F(p) + F(q)) / 2;
    return { f: (x) => F(x) + e, df: (x) => c * (x - p) * (x - q), ddf: (x) => c * (2 * x - p - q), nst: [p, q], ws: [(p + q) / 2], art: 'kubisch' };
  },
  sattel: () => {
    const p = wahl([-1, 0, 1]), c = wahl([-1, -0.5, 0.5, 1]), e = wahl([-1, 0, 1]);
    return { f: (x) => (c * (x - p) ** 3) / 3 + e, df: (x) => c * (x - p) ** 2, ddf: (x) => 2 * c * (x - p), nst: [p], ws: [p], art: 'sattel' };
  },
  vierten: () => {
    const r = 2, c = wahl([-0.5, 0.5]), F = (x) => c * (x ** 4 / 4 - (r * r * x * x) / 2);
    const e = -F(r) / 2, w = r / Math.sqrt(3);
    return { f: (x) => F(x) + e, df: (x) => c * x * (x * x - r * r), ddf: (x) => c * (3 * x * x - r * r), nst: [-r, 0, r], ws: [-w, w], art: 'vierten' };
  },
  sinus: () => {
    const a = wahl([-3, -2, 2, 3]), cos = wahl([true, false]);
    const P = Math.PI;
    return cos
      ? { f: (x) => a * Math.cos(x), df: (x) => -a * Math.sin(x), ddf: (x) => -a * Math.cos(x), nst: [-P, 0, P], ws: [-P / 2, P / 2], art: 'sinus' }
      : { f: (x) => a * Math.sin(x), df: (x) => a * Math.cos(x), ddf: (x) => -a * Math.sin(x), nst: [-P / 2, P / 2], ws: [-P, 0, P], art: 'sinus' };
  },
};

const PROBE = Array.from({ length: 29 }, (_, i) => -3.5 + i / 4);
const kappe = (y) => Math.max(-4.5, Math.min(4.5, y));
// Sehen die beiden Bilder deutlich verschieden aus?
export const verschieden = (f, g) => Math.max(...PROBE.map((x) => Math.abs(kappe(f(x)) - kappe(g(x))))) > 0.9;
// Unterscheiden sich die Funktionen um mehr als eine Konstante?
export function andereSteigung(f, g) {
  const d = PROBE.map((x) => f(x) - g(x));
  return Math.max(...d) - Math.min(...d) > 0.9;
}
