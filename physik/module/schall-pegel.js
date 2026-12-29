// Pegel in Abhängigkeit von Abstand und Zahl der Quellen (Punktquellen, freies Feld)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const P = 0.01; // Schallleistung je Quelle in W
const pegel = (n, r) => 10 * Math.log10((n * P) / (4 * Math.PI * r * r) / 1e-12);
export default (el) => sim(el, {
  alt: 'Diagramm des Schallpegels über dem Abstand, dazu ein Punkt für den gewählten Abstand.', hoehe: 270,
  regler: [{ id: 'r', name: 'Abstand', min: 1, max: 32, schritt: 1, wert: 4, einheit: 'm' }, { id: 'n', name: 'Gleiche Quellen', min: 1, max: 16, schritt: 1, wert: 1 }],
  anzeige: (s) => { const L = pegel(s.n, s.r), I = (s.n * P) / (4 * Math.PI * s.r * s.r); return [['Intensität', `${de(I * 1000, I < 1e-4 ? 4 : 3)} mW/m²`], ['Pegel', `${de(L, 1)} dB`]]; },
  zeichne(c, s) {
    const p = [], q = []; for (let r = 1; r <= 32; r += 0.25) { p.push([r, pegel(s.n, r)]); q.push([r, pegel(1, r)]); }
    const D = c.diagramm({ x: 40, y: 30, b: c.b - 56, h: c.h - 76, xMin: 0, xMax: 32, yMin: 40, yMax: 110, xName: 'Abstand in m', yName: 'Pegel in dB', kurven: [{ p: q, farbe: c.F.grau, strich: [5, 5], dicke: 1.5 }, { p, farbe: c.F.blau }], punkte: [] });
    const x = D.x(s.r), y = D.y(pegel(s.n, s.r)); c.linie(x, y, x, D.y(40), c.F.blau, 1, [3, 4]); c.kreis(x, y, 7, c.F.rot);
    c.text(s.n === 1 ? 'eine Quelle' : `blau: ${s.n} Quellen, gestrichelt: eine`, c.b - 16, 40, { aus: 'right', gr: 12, grund: true });
  },
});
