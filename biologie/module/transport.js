// Vier Wege durch die Biomembran
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const ART = { diff: ['O₂', 'rot'], kanal: ['K⁺', 'blau'], carrier: ['Glucose', 'gruen'], pumpe: ['Na⁺', 'violett'] };
const neu = (s) => { const n = s.n, a = s.art === 'pumpe' ? Math.round(n / 2) : n - Math.round(n * 0.1); s.T = Array.from({ length: n }, (_, i) => ({ o: i < a, x: Math.random(), y: Math.random(), w: Math.random() * 6.3, q: 0 })); s.t = 0; s.atp = 0; s.frei = 0; s.p = [[0, n - a]]; };
export default (el) => sim(el, {
  alt: 'Teilchen wandern durch eine Biomembran', hoehe: 400, lauf: true,
  wahl: [{ id: 'art', name: 'Weg', werte: { diff: 'Diffusion', kanal: 'Kanal', carrier: 'Carrier', pumpe: 'Pumpe' }, wert: 'diff' }], regler: [{ id: 'n', name: 'Teilchen', min: 20, max: 80, schritt: 10, wert: 40 }],
  start: neu, geaendert: neu,
  schritt(s, dt) {
    s.frei -= dt; const unterwegs = s.T.some((k) => k.q);
    for (const k of s.T) {
      if (k.q) { k.q += dt / (s.art === 'diff' ? 0.5 : s.art === 'kanal' ? 0.35 : 0.8); if (k.q >= 1) { k.q = 0; k.o = !k.o; k.y = k.o ? 0.92 : 0.06; k.w = k.o ? -1.57 : 1.57; } continue; }
      k.w += (Math.random() - 0.5) * 9 * dt; k.x += Math.cos(k.w) * dt * 0.22; k.y += Math.sin(k.w) * dt * 0.4; if (k.x < 0.02 || k.x > 0.98) { k.w = Math.PI - k.w; k.x = Math.min(0.98, Math.max(0.02, k.x)); } if (k.y < 0.04 || k.y > 0.96) { k.w = -k.w; k.y = Math.min(0.96, Math.max(0.04, k.y)); }
      if (s.art === 'diff' && Math.random() < dt * 0.09) k.q = 0.01; if (s.art === 'kanal' && Math.random() < dt * 0.16) { k.q = 0.01; k.x = 0.5; }
    }
    if ((s.art === 'carrier' || s.art === 'pumpe') && !unterwegs && s.frei <= 0) { const l = s.art === 'pumpe' ? s.T.filter((k) => !k.o) : s.T, n = s.art === 'pumpe' ? Math.min(3, l.length) : 1; for (let i = 0; i < n; i++) { const k = l.splice(Math.floor(Math.random() * l.length), 1)[0]; k.q = 0.01; k.x = 0.5 + (i - (n - 1) / 2) * 0.035; } if (s.art === 'pumpe' && n) s.atp++; s.frei = 0.12; }
    s.p.push([s.t, s.T.filter((k) => !k.o).length]); if (s.t >= 40) return 'halt';
  },
  zeichne(c, s) {
    const F = c.F, [n, f] = ART[s.art], h = 118, m = 34, mx = c.b / 2, y1 = h, y2 = h + m; c.kasten(0, 0, c.b, h, F.himmel, { r: 8 }); c.kasten(0, y2, c.b, h, F.grund, { r: 8 });
    for (let x = 7; x < c.b; x += 12) { if (s.art !== 'diff' && Math.abs(x - mx) < 26) continue; c.linie(x, y1 + 6, x, y1 + 15, F.gelb, 2); c.linie(x, y2 - 6, x, y2 - 15, F.gelb, 2); c.kreis(x, y1 + 4, 4.6, F.orange); c.kreis(x, y2 - 4, 4.6, F.orange); }
    const Q = F[f]; if (s.art === 'kanal') { c.kasten(mx - 22, y1 - 5, 13, m + 10, Q, { r: 6 }); c.kasten(mx + 9, y1 - 5, 13, m + 10, Q, { r: 6 }); } if (s.art === 'carrier') { const auf = (s.T || []).find((k) => k.q), oben = !auf || (auf.o ? auf.q < 0.5 : auf.q > 0.5), g = oben ? 8 : 1, v = oben ? 1 : 8; c.zug([[mx - 24, y1 - 5], [mx - g, y1 - 5], [mx - v, y2 + 5], [mx - 24, y2 + 5]], Q, 0, { zu: true, fuell: Q }); c.zug([[mx + 24, y1 - 5], [mx + g, y1 - 5], [mx + v, y2 + 5], [mx + 24, y2 + 5]], Q, 0, { zu: true, fuell: Q }); } if (s.art === 'pumpe') { c.kasten(mx - 25, y1 - 7, 50, m + 14, Q, { r: 14 }); c.text('ATP', mx + 34, y2 + 14, { fett: true, farbe: F.rot, aus: 'left', grund: true }); }
    for (const k of s.T || []) { const a = k.o ? 8 + k.y * (h - 20) : y2 + 12 + k.y * (h - 20), z = k.o ? y2 + 14 : y1 - 12, st = k.o ? y1 - 10 : y2 + 12, y = k.q ? (s.art === 'diff' ? a + (z - a) * k.q : st + (z - st) * k.q) : a; c.kreis(k.x * c.b, y, 5, Q, F.karte, 1.5); }
    c.text('außen', 8, 14, { aus: 'left', fett: true, grund: true }); c.text('innen', 8, y2 + h - 12, { aus: 'left', fett: true, grund: true }); c.text(n, c.b - 10, 14, { aus: 'right', fett: true, farbe: Q, grund: true });
    const y = y2 + h + 26; c.diagramm({ x: 38, y, b: c.b - 52, h: c.h - y - 34, xMax: 40, yMax: s.n, xName: 'Zeit', yName: 'Teilchen innen', kurven: [{ p: s.p || [[0, 0]], farbe: Q }] });
  },
  anzeige: (s) => { const i = (s.T || []).filter((k) => !k.o).length; return [['Außen', String((s.T || []).length - i)], ['Innen', String(i)], s.art === 'pumpe' ? ['Verbrauchte ATP', String(s.atp || 0)] : ['Energie', 'kein ATP nötig']]; },
});
