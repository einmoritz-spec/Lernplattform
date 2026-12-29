// Räumliche und zeitliche Summation am Axonhügel
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const psp = (t) => t < 0 ? 0 : t < 1 ? t : Math.exp(-(t - 1) / 3.2);
export default (el) => sim(el, {
  alt: 'Nervenzelle mit erregenden und hemmenden Synapsen und Spannung am Axonhügel', hoehe: 390, lauf: true, tempo: 4,
  regler: [{ id: 'e', name: 'Erregende Synapsen', min: 0, max: 4, schritt: 1, wert: 2 }, { id: 'i', name: 'Hemmende Synapsen', min: 0, max: 3, schritt: 1, wert: 0 }, { id: 'f', name: 'Abstand der Signale', min: 2, max: 16, schritt: 1, wert: 12, einheit: 'ms' }],
  start: (s) => { s.sig = []; s.w = 1; s.p = [[0, -70]]; s.ap = -99; s.n = 0; s.u = -70; },
  schritt(s, dt) {
    s.w -= dt; if (s.w <= 0) { s.sig.push([s.t, s.e * 8 - s.i * 7]); s.w = s.f; } s.sig = s.sig.filter((x) => s.t - x[0] < 22);
    const a = s.t - s.ap; let u = -70 + s.sig.reduce((q, [t, h]) => q + h * psp(s.t - t), 0); if (u >= -50 && a > 4) { s.ap = s.t; s.n++; s.sig = []; u = -50; }
    if (s.t - s.ap < 2.4) { const q = s.t - s.ap; u = q < 0.5 ? -50 + 160 * q : q < 1.6 ? 30 - 95 * (q - 0.5) : -74; } s.u = Math.max(-90, u); s.p.push([s.t, s.u]); if (s.p.length > 3000) s.p.splice(0, 500);
  },
  zeichne(c, s) {
    const F = c.F, mx = c.b * 0.42, my = 84; c.linie(mx, my, c.b - 8, my, F.gelb, 13); c.kreis(mx, my, 44, F.gelb); c.kreis(mx, my, 15, F.violett);
    const jetzt = s.w != null && s.w > s.f - 1.6, syn = (k, n, an, f, w0, w1) => { for (let j = 0; j < n; j++) { const w = w0 + (w1 - w0) * (n > 1 ? j / (n - 1) : 0.5), x = mx + Math.cos(w) * 57, y = my + Math.sin(w) * 57, a = j < an; c.linie(x, y, mx + Math.cos(w) * 82, my + Math.sin(w) * 82, a ? f : F.linie, 5); c.kreis(x, y, a && jetzt ? 11 : 8.5, a ? f : F.linie); } };
    syn('e', 4, s.e, F.rot, Math.PI * 0.86, Math.PI * 1.62); syn('i', 3, s.i, F.blau, Math.PI * 0.3, Math.PI * 0.7);
    if (s.t - s.ap < 2.4) c.kreis(mx + 54 + (s.t - s.ap) / 2.4 * (c.b - mx - 70), my, 10, F.rot); c.text('Axonhügel', mx + 58, my - 20, { aus: 'left', gr: 13, fett: true });
    c.text('erregend', c.b - 10, 18, { aus: 'right', farbe: F.rot, fett: true, gr: 13 }); c.text('hemmend', c.b - 10, 150, { aus: 'right', farbe: F.blau, fett: true, gr: 13 });
    const y0 = 196, h = c.h - y0 - 44, x0 = 46, b = c.b - 62, von = Math.max(0, s.t - 45), Y = y0 + (40 + 50) / 130 * h; c.linie(x0, Y, x0 + b, Y, F.orange, 1.5, [5, 5]);
    c.diagramm({ x: x0, y: y0, b, h, xMin: von, xMax: von + 45, yMin: -90, yMax: 40, xName: 'Zeit in ms', yName: 'mV am Axonhügel', kurven: [{ p: s.p, farbe: F.violett }] }); c.text('Schwelle', x0 + b, Y - 9, { aus: 'right', farbe: F.orange, gr: 12.5, grund: true });
  },
  anzeige: (s) => { const d = s.e * 8 - s.i * 7; return [['Je Signal', `${d < 0 ? '−' : '+'}${Math.abs(d)} mV`], ['Aktionspotenziale', String(s.n || 0)]]; },
});
