// Teilchenmodell: Stoff wählen, Temperatur regeln. Fest, flüssig, gasförmig mit immer 48 Teilchen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const STOFFE = { wasser: { fest: 0, gas: 100 }, alkohol: { fest: -114, gas: 78 }, blei: { fest: 327, gas: 1749 } };
const T = [-200, -150, -114, -50, -20, 0, 20, 50, 78, 100, 150, 300, 327, 500, 1000, 1500, 1749, 2000];
const N = 48;
// Zustand jedes Teilchens: 0 fest, 1 flüssig, 2 gasförmig
function arten(s) {
  const t = T[s.i], p = STOFFE[s.stoff];
  return Array.from({ length: N }, (_, i) => (t < p.fest ? 0 : t === p.fest ? (i < 24 ? 0 : 1) : t < p.gas ? 1 : t === p.gas ? (i < 36 ? 1 : 2) : 2));
}
const name = (s) => { const t = T[s.i], p = STOFFE[s.stoff]; return t < p.fest ? 'fest' : t === p.fest ? 'fest und flüssig (schmilzt oder erstarrt)' : t < p.gas ? 'flüssig' : t === p.gas ? 'flüssig und gasförmig (siedet)' : 'gasförmig'; };
// Gitterplätze: Eis hat ein lockeres Sechseckgitter, die anderen Stoffe liegen dicht
function plaetze(stoff, b, h, r) {
  const aus = [], d = 2 * r + 1;
  const breit = stoff === 'wasser' ? 12 : 8;
  for (let j = 0; aus.length < N; j++) for (let i = 0; i < breit && aus.length < N; i++) {
    if (stoff === 'wasser' && (((i - Math.floor(j / 2) - j) % 3) + 3) % 3 === 0) continue;
    aus.push([(i + (j % 2) / 2) * d, -j * d * 0.87]);
  }
  const xs = aus.map((q) => q[0]), mitte = (Math.min(...xs) + Math.max(...xs)) / 2;
  return aus.map(([x, y]) => [b / 2 + x - mitte, h - r - 3 + y]);
}
function setze(s, b, h) {
  const r = radius(b), g = plaetze(s.stoff, b, h, r);
  s.mass = `${b}|${h}|${s.stoff}`;
  s.p = g.map(([x, y]) => { const w = Math.random() * 6.28; return { x, y, gx: x, gy: y, vx: Math.cos(w), vy: Math.sin(w) }; });
}
const radius = (b) => Math.max(8, Math.min(12, b / 36));
const maxB = (b) => Math.min(b - 24, 440);
export default (el) => sim(el, {
  alt: 'Ein Gefäß mit 48 Teilchen. Je nach Temperatur sitzen sie geordnet, rutschen aneinander vorbei oder fliegen frei.', hoehe: () => 300, lauf: 'gleich',
  wahl: [{ id: 'stoff', name: 'Stoff', werte: { wasser: 'Wasser', alkohol: 'Alkohol', blei: 'Blei' }, wert: 'wasser' }],
  regler: [{ id: 'i', name: 'Temperatur', min: 0, max: T.length - 1, schritt: 1, wert: 3, text: (i) => `${de(T[i])} °C` }],
  geaendert: (s, id) => { if (id === 'stoff') s.p = null; },
  schritt: (s, dt) => {
    if (!s.p) return;
    const [b, h] = s.mass.split('|').map(Number), r = radius(b), k = arten(s), tempo = Math.sqrt(T[s.i] + 273);
    const d = 2 * r;
    s.p.forEach((q, i) => {
      if (k[i] === 0) { // um den Gitterplatz zittern
        const a = Math.min(3.5, tempo * 0.12);
        q.x += (q.gx + (Math.random() - 0.5) * 2 * a - q.x) * 0.5; q.y += (q.gy + (Math.random() - 0.5) * 2 * a - q.y) * 0.5;
        return;
      }
      if (k[i] === 1) { // ungeordnet rutschen, unten bleiben
        q.vx = q.vx * 0.9 + (Math.random() - 0.5) * tempo * 2.2; q.vy = q.vy * 0.9 + (Math.random() - 0.5) * tempo * 2.2 + 420 * dt;
        q.x += (Math.random() - 0.5) * tempo * 0.22; q.y += (Math.random() - 0.5) * tempo * 0.1;
      } else { const v = Math.hypot(q.vx, q.vy) || 1, soll = tempo * 7; q.vx *= soll / v; q.vy *= soll / v; }
      q.x += q.vx * dt; q.y += q.vy * dt;
    });
    for (let n = 0; n < 3; n++) for (let i = 0; i < N; i++) {
      const a = s.p[i];
      for (let j = i + 1; j < N; j++) {
        const q = s.p[j], dx = q.x - a.x, dy = q.y - a.y, l = Math.hypot(dx, dy);
        if (l >= d || !l || (!k[i] && !k[j])) continue;
        const u = (d - l) / l, wa = k[i] ? (k[j] ? 0.5 : 1) : 0, wq = k[j] ? (k[i] ? 0.5 : 1) : 0;
        a.x -= dx * u * wa; a.y -= dy * u * wa; q.x += dx * u * wq; q.y += dy * u * wq;
        if (k[i] === 2 && k[j] === 1) a.vy = -Math.abs(a.vy); if (k[j] === 2 && k[i] === 1) q.vy = -Math.abs(q.vy);
        if (k[i] === 2 && k[j] === 2 && n === 0) { const vx = a.vx, vy = a.vy; a.vx = q.vx; a.vy = q.vy; q.vx = vx; q.vy = vy; }
      }
      if (a.x < r) { a.x = r; a.vx = Math.abs(a.vx); } if (a.x > b - r) { a.x = b - r; a.vx = -Math.abs(a.vx); }
      if (a.y < r) { a.y = r; a.vy = Math.abs(a.vy); } if (a.y > h - r) { a.y = h - r; a.vy = -Math.abs(a.vy); }
    }
  },
  anzeige: (s) => [['Zustand', name(s)], ['Teilchen im Gefäß', String(N)]],
  zeichne(c, s) {
    const b = maxB(c.b), h = c.h - 24, x0 = (c.b - b) / 2, y0 = 12, r = radius(b);
    if (!s.p || s.mass !== `${b}|${h}|${s.stoff}`) setze(s, b, h);
    c.kasten(x0 - 2, y0 - 2, b + 4, h + 4, c.F.grund, { r: 8, rand: c.F.text });
    const k = arten(s), farbe = { wasser: c.F.tuerkis, alkohol: c.F.violett, blei: c.F.metall }[s.stoff];
    s.p.forEach((q) => c.kreis(x0 + q.x, y0 + q.y, r - 0.5, farbe, c.F.text, 1));
    if (s.stoff === 'wasser' && k[0] === 0 && k[47] === 0) c.text('Eis: Teilchen mit Lücken', c.b / 2, y0 + 20, { grund: true });
  },
});
