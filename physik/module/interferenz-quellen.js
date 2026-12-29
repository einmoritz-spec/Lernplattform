// Zwei Erreger im Gleichtakt: Wellenfeld, verschiebbarer Punkt P mit Gangunterschied und Schwingung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const BREIT = 30, FELD = (b) => Math.min(230, b * 0.62); // Feldbreite in cm
const orte = (s, c) => { const k = c.b / BREIT, h = FELD(c.b), m = h / 2; return { k, h, q: [m - (s.d / 2) * k, m + (s.d / 2) * k], P: [s.px * c.b, s.py * h] }; };
const wege = (s, c) => { const o = orte(s, c); return o.q.map((y) => Math.hypot(o.P[0] - 12, o.P[1] - y) / o.k); };
let letzte = null;
export default (el) => sim(el, {
  alt: 'Zwei Erreger senden Kreiswellen aus. Ein Punkt P lässt sich verschieben.', hoehe: (b) => FELD(b) + 110, lauf: 'gleich',
  werte: { px: 0.7, py: 0.3 },
  regler: [{ id: 'd', name: 'Abstand der Erreger', min: 2, max: 10, schritt: 1, wert: 5, einheit: 'cm' }, { id: 'l', name: 'Wellenlänge', min: 1.5, max: 4, schritt: 0.5, wert: 2.5, einheit: 'cm' }],
  zieh: (s, x, y, art, c) => { s.px = Math.max(0.12, Math.min(0.97, x / c.b)); s.py = Math.max(0.05, Math.min(0.95, y / FELD(c.b))); },
  anzeige: (s) => { if (!letzte) return []; const [a, b] = letzte, v = Math.abs(a - b) / s.l; return [['Weg 1', `${de(a, 1)} cm`], ['Weg 2', `${de(b, 1)} cm`], ['Δs : λ', de(v, 2)], ['in P', Math.abs(v - Math.round(v)) < 0.1 ? 'Verstärkung' : Math.abs(v - Math.floor(v) - 0.5) < 0.1 ? 'Auslöschung' : 'dazwischen']]; },
  zeichne(c, s) {
    const o = orte(s, c), g = 4, w = 4 * s.t, kz = (2 * Math.PI) / (s.l * o.k);
    letzte = wege(s, c);
    c.ctx.save();
    for (let x = 12; x < c.b; x += g) for (let y = 0; y < o.h - 1; y += g) {
      const v = (Math.cos(kz * Math.hypot(x - 10, y + 2 - o.q[0]) - w) + Math.cos(kz * Math.hypot(x - 10, y + 2 - o.q[1]) - w)) / 2;
      c.ctx.globalAlpha = Math.abs(v) * 0.7; c.ctx.fillStyle = v > 0 ? c.F.blau : c.F.metall; c.ctx.fillRect(x, y, g, g);
    }
    c.ctx.restore();
    o.q.forEach((y, i) => { c.linie(12, y, o.P[0], o.P[1], c.F.text, 1.5, i ? [6, 4] : null); c.kreis(12, y, 6, c.F.rot); });
    c.kreis(o.P[0], o.P[1], 9, c.F.gelb, c.F.text); c.text('P', o.P[0] + (s.px > 0.9 ? -18 : 18), o.P[1], { fett: true, grund: true });
    // Schwingung in P: beide Anteile und Summe
    const y0 = o.h + 70, a = 18;
    const kurve = (f, farbe, dicke) => { const p = []; for (let i = 0; i <= 160; i++) { const t = i / 160; p.push([12 + t * (c.b - 24), y0 - a * f(t * 4 * Math.PI)]); } c.zug(p, farbe, dicke); };
    const ph = letzte.map((r) => (2 * Math.PI * r) / s.l);
    c.linie(12, y0, c.b - 12, y0, c.F.fein, 1);
    kurve((t) => Math.cos(ph[0] - w - t), c.F.gruen, 1.5); kurve((t) => Math.cos(ph[1] - w - t), c.F.orange, 1.5); kurve((t) => Math.cos(ph[0] - w - t) + Math.cos(ph[1] - w - t), c.F.blau, 3);
    c.text('Schwingung in P über die Zeit', 12, o.h + 11, { aus: 'left', gr: 12, farbe: c.F.grau });
    c.text('Welle 1', 12, o.h + 28, { gr: 12, farbe: c.F.gruen, aus: 'left' }); c.text('Welle 2', 76, o.h + 28, { gr: 12, farbe: c.F.orange, aus: 'left' }); c.text('Summe', 140, o.h + 28, { gr: 12, farbe: c.F.blau, fett: true, aus: 'left' });
  },
});
