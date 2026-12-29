// Eis von −20 °C bis Dampf von 120 °C bei gleichbleibender Heizleistung, Normaldruck, ohne Verluste
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Wärme je kg in kJ und Temperatur am Anfang und Ende des Abschnitts
const PHASEN = [
  { name: 'Eis wird wärmer', kurz: 'Eis', q: 2.09 * 20, a: -20, e: 0 },
  { name: 'Eis schmilzt', kurz: 'schmelzen', q: 334, a: 0, e: 0 },
  { name: 'Wasser wird wärmer', kurz: 'Wasser', q: 4.19 * 100, a: 0, e: 100 },
  { name: 'Wasser siedet', kurz: 'sieden', q: 2257, a: 100, e: 100 },
  { name: 'Dampf wird wärmer', kurz: 'Dampf', q: 2.0 * 20, a: 100, e: 120 },
];
const GANZ = PHASEN.reduce((n, p) => n + p.q, 0);
const lage = (q) => { let rest = q; for (let i = 0; i < PHASEN.length; i++) { const p = PHASEN[i]; if (rest <= p.q || i === PHASEN.length - 1) { const f = Math.min(1, rest / p.q); return { i, f, T: p.a + f * (p.e - p.a) }; } rest -= p.q; } };
const ende = (s) => (GANZ * s.m) / s.p; // s
const qJetzt = (s) => Math.min(GANZ, (s.p * s.t) / s.m); // je kg
export default (el) => sim(el, {
  alt: 'Temperatur-Zeit-Kurve beim Heizen von Eis bis Wasserdampf, daneben die Teilchen.', hoehe: (b) => (b < 500 ? 370 : 340), lauf: true, tempo: 90,
  regler: [{ id: 'm', name: 'Masse des Eises', min: 0.5, max: 1.5, schritt: 0.25, wert: 1, einheit: 'kg' }, { id: 'p', name: 'Heizleistung', min: 1.5, max: 3, schritt: 0.5, wert: 2, einheit: 'kW' }, { id: 'q', name: 'Vorspulen', min: 0, max: 100, schritt: 1, wert: 0, text: (v) => `${v} %` }],
  geaendert: (s, id) => { if (id === 'q') { s.halt(); s.t = (s.q / 100) * ende(s); } else s.t = (s.q / 100) * ende(s); s.fertig = s.t >= ende(s); },
  start: (s) => { s.q = 0; const r = el.querySelector('[data-r="q"]'); if (r) { r.value = 0; el.querySelector('[data-z="q"]').textContent = '0 %'; } },
  schritt: (s) => { const fertig = s.t >= ende(s); if (fertig) s.t = ende(s); s.q = Math.round((100 * s.t) / ende(s)); el.querySelector('[data-r="q"]').value = s.q; el.querySelector('[data-z="q"]').textContent = `${s.q} %`; if (fertig) { s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const l = lage(qJetzt(s)); return [['Vorgang', PHASEN[l.i].name], ['Temperatur', `${de(l.T, 0)} °C`], ['Zeit', `${de(s.t / 60, 1)} min`], ['Zugeführte Wärme', `${de(s.p * s.t, 0)} kJ`]]; },
  zeichne(c, s) {
    const l = lage(qJetzt(s)), schmal = c.b < 500;
    const bild = schmal ? { x: c.b / 2 - 75, y: 4, b: 150, h: 92 } : { x: c.b - 176, y: 30, b: 164, h: c.h - 76 };
    const x = 38, y = schmal ? bild.y + bild.h + 30 : 30, w = (schmal ? c.b - 14 : bild.x - 24) - x, h = c.h - y - 38;
    // Kurve
    let q = 0; const P = [[0, -20]]; for (const p of PHASEN) { q += p.q; P.push([(q * s.m) / s.p / 60, p.e]); }
    const jetzt = s.t / 60, gefahren = [...P.filter(([t]) => t < jetzt), [jetzt, l.T]];
    // eigene Achsen, damit die Zeitachse unten liegt und nicht durch die 0-°C-Linie läuft
    const d = { x: (t) => x + (t / 55) * w, y: (T) => y + h - ((T + 30) / 160) * h };
    for (let t = 0; t <= 50; t += 10) { c.linie(d.x(t), y, d.x(t), y + h, c.F.fein, 1); c.text(String(t), d.x(t), y + h + 12, { gr: 11, farbe: c.F.grau }); }
    for (const [T, n] of [[-20, '−20'], [0, '0'], [50, '50'], [100, '100']]) { c.linie(x, d.y(T), x + w, d.y(T), c.F.fein, 1); c.text(n, x - 6, d.y(T), { gr: 11, farbe: c.F.grau, aus: 'right' }); }
    c.linie(x, y + h, x + w, y + h, c.F.grau, 1.5); c.linie(x, y + h, x, y - 6, c.F.grau, 1.5);
    c.text('Zeit in min', x + w, y + h + 27, { gr: 12, farbe: c.F.grau, aus: 'right' }); c.text('Temperatur in °C', x - 4, y - 14, { gr: 12, farbe: c.F.grau, aus: 'left' });
    c.zug(P.map(([t, T]) => [d.x(t), d.y(T)]), c.F.grau, 1.5, { strich: [4, 4] });
    c.zug(gefahren.map(([t, T]) => [d.x(t), d.y(T)]), c.F.rot, 3.5);
    c.kreis(d.x(jetzt), d.y(l.T), 5, c.F.rot);
    if (P[2][0] - P[1][0] > 4) c.text('schmilzt', d.x((P[1][0] + P[2][0]) / 2), d.y(0) - 11, { gr: 11, grund: true });
    c.text('siedet', d.x((P[3][0] + P[4][0]) / 2), d.y(100) - 11, { gr: 11, grund: true });
    // Teilchen
    const { x: bx, y: by, b: bb, h: bh } = bild;
    c.kasten(bx, by, bb, bh, c.F.grund, { r: 10, rand: c.F.linie });
    const N = 30, fest = l.i === 0 ? 1 : l.i === 1 ? 1 - l.f : 0, gas = l.i === 4 ? 1 : l.i === 3 ? l.f : 0;
    const nF = Math.round(N * fest), nG = Math.round(N * gas), zz = s.t / 12, R = schmal ? 4.5 : 6, ab = R * 2.3;
    const liegt = Math.min(3, Math.ceil((N - nF - nG) / 10)); // Reihen der Flüssigkeit, das Eis liegt darauf
    const zit = 0.7 + (l.T + 20) / 60;
    const boden = by + bh - R - 4;
    for (let i = 0; i < N; i++) {
      let px, py;
      const sp = i % 10, rh = Math.floor(i / 10);
      if (i < nF) { px = bx + bb / 2 - 4.5 * ab + sp * ab + Math.sin(zz * 9 + i * 7) * zit; py = boden - (liegt + rh) * ab + Math.cos(zz * 11 + i * 3) * zit; }
      else if (i >= N - nG) { const tri = (v) => Math.abs(((v % 2) + 2) % 2 - 1); px = bx + R + 3 + tri(i * 0.37 + zz * (0.5 + (i % 7) * 0.09)) * (bb - 2 * R - 6); py = by + R + 3 + tri(i * 0.71 + zz * (0.4 + (i % 5) * 0.11)) * (bh - 2 * R - 6); }
      else { px = bx + R + 6 + ((i * 0.618) % 1) * (bb - 2 * R - 12) + Math.sin(zz * 4 + i * 5) * 5; py = boden - (i % Math.max(1, liegt)) * ab + Math.cos(zz * 5 + i * 2) * (nF ? 1 : 3); }
      c.kreis(px, py, R, i < nF ? c.F.tuerkis : i >= N - nG ? c.F.orange : c.F.blau);
    }
    if (!schmal) c.text('Teilchen', bx + bb / 2, by - 14, { gr: 12, farbe: c.F.grau }); 
    if (!schmal) c.text(PHASEN[l.i].name, bx + bb / 2, by + bh + 16, { gr: 12, fett: true });
  },
});
