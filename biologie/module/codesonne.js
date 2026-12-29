// Codesonne: drei Basen von innen nach außen antippen, dazu ein mRNA-Übersetzer
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { aminosaeure, NAMEN } from '../erbgut.js';
const B = ['U', 'C', 'A', 'G'], R = [0.14, 0.36, 0.56, 0.72, 0.97];
export default (el) => sim(el, {
  alt: 'Codesonne mit den Codons der mRNA und ihren Aminosäuren', hoehe: (b) => Math.min(b, 460) + 6, werte: { c: 'AUG' }, regler: [],
  zieh(s, x, y, art, c) { if (art !== 'an') return; const r0 = Math.min(c.b, 460) / 2, dx = x - c.b / 2, dy = y - c.h / 2, r = Math.hypot(dx, dy) / r0, w = (Math.atan2(dy, dx) + Math.PI * 2.5) % (2 * Math.PI) / (2 * Math.PI) * 64; if (r > 1 || r < R[0]) return; const i = Math.floor(w); s.c = B[i >> 4] + (r > R[1] ? B[(i >> 2) & 3] : 'A') + (r > R[2] ? B[i & 3] : 'A'); if (r <= R[2]) { const p = r > R[1] ? 2 : 1; s.c = s.c.slice(0, p); } },
  zeichne(c, s) {
    const F = c.F, r0 = Math.min(c.b, 460) / 2 - 2, mx = c.b / 2, my = c.h / 2, x = c.ctx, fa = [F.blau, F.gruen, F.orange, F.violett], w = (i, n) => i / n * 2 * Math.PI - Math.PI / 2;
    const feld = (a, b, r1, r2, f, al) => { x.beginPath(); x.arc(mx, my, r2 * r0, a, b); x.arc(mx, my, r1 * r0, b, a, true); x.closePath(); x.globalAlpha = 1; x.fillStyle = F.karte; x.fill(); x.globalAlpha = al; x.fillStyle = f; x.fill(); x.globalAlpha = 1; x.strokeStyle = F.karte; x.lineWidth = 1.5; x.stroke(); };
    const pos = (i, n, r) => [mx + Math.cos(w(i + 0.5, n)) * r * r0, my + Math.sin(w(i + 0.5, n)) * r * r0], gr = Math.max(9.5, r0 / 17);
    for (let i = 0; i < 4; i++) { const an = s.c[0] === B[i]; feld(w(i, 4), w(i + 1, 4), R[0], R[1], fa[i], an ? 0.75 : 0.32); c.text(B[i], ...pos(i, 4, 0.255), { gr: gr * 1.7, fett: true }); }
    for (let i = 0; i < 16; i++) { const an = s.c.startsWith(B[i >> 2] + B[i & 3]) || (s.c.length === 1 && s.c === B[i >> 2]); feld(w(i, 16), w(i + 1, 16), R[1], R[2], fa[i >> 2], an ? 0.6 : 0.22); c.text(B[i & 3], ...pos(i, 16, 0.46), { gr: gr * 1.3, fett: true }); }
    for (let i = 0; i < 64; i++) { const k = B[i >> 4] + B[(i >> 2) & 3] + B[i & 3]; feld(w(i, 64), w(i + 1, 64), R[2], R[3], fa[i >> 4], k.startsWith(s.c) ? 0.7 : 0.14); c.text(B[i & 3], ...pos(i, 64, 0.64), { gr, fett: k === s.c }); }
    for (let i = 0; i < 64;) { const k = (j) => B[j >> 4] + B[(j >> 2) & 3] + B[j & 3], a = aminosaeure(k(i)); let j = i + 1; while (j < 64 && j >> 2 === i >> 2 && aminosaeure(k(j)) === a) j++; const an = s.c.length === 3 && aminosaeure(s.c) === a; feld(w(i, 64), w(j, 64), R[3], R[4], a === 'Stopp' ? F.rot : fa[i >> 4], an ? 0.75 : 0.2); const m = (w(i, 64) + w(j, 64)) / 2; x.save(); x.translate(mx + Math.cos(m) * r0 * 0.845, my + Math.sin(m) * r0 * 0.845); x.rotate(Math.cos(m) < -0.01 ? m + Math.PI : m); c.text(a, 0, 0, { gr: gr * 1.05, fett: true }); x.restore(); i = j; }
  },
  anzeige: (s) => [['Codon', s.c.padEnd(3, '·')], ['Aminosäure', s.c.length < 3 ? 'weiter außen tippen' : s.c === 'AUG' ? 'Methionin (Start)' : NAMEN[aminosaeure(s.c)]]],
});
