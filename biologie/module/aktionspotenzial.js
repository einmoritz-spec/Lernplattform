// Aktionspotenzial: unterschwellige und überschwellige Reize, Kanäle an der Membran
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const AP = [[0, -50], [0.35, 0], [0.6, 30], [0.8, 26], [1.4, -30], [1.9, -70], [2.3, -80], [3, -78], [4.2, -70]];
const ap = (t) => { for (let i = 1; i < AP.length; i++) if (t < AP[i][0]) { const [a, u] = AP[i - 1], [b, w] = AP[i], q = (t - a) / (b - a), k = q * q * (3 - 2 * q); return u + (w - u) * k; } return -70; };
const phase = (s) => s.a == null ? (s.u > -69 ? 'unterschwellig' : 'Ruhe') : s.a < 0.6 ? 'Depolarisation' : s.a < 1.9 ? 'Repolarisation' : 'Hyperpolarisation';
const reiz = (s) => { s.r = 0.6; };
export default (el) => sim(el, {
  alt: 'Spannung an der Membran und Zustand der Ionenkanäle', hoehe: 380, lauf: true, tempo: 1.6,
  regler: [{ id: 'st', name: 'Reizstärke', min: 5, max: 60, schritt: 5, wert: 30, einheit: 'mV' }],
  start: (s) => { s.u = -70; s.a = null; s.r = 0; s.p = [[0, -70]]; s.n = 0; s.pause = 0.5; s.io = Array.from({ length: 16 }, (_, i) => ({ x: Math.random(), y: Math.random(), na: i % 2 === 0 })); },
  schritt(s, dt) {
    s.pause -= dt; if (s.pause <= 0) { s.r = 0.5; s.pause = Math.max(4.6, 150 / s.st); }
    if (s.a != null) { s.a += dt; s.u = ap(s.a); if (s.a > 4.2) s.a = null; } else { s.u += ((s.r > 0 ? s.st * 2.2 : 0) - (s.u + 70) * 2.2) * dt; if (s.u > -70 + s.st) s.u = -70 + s.st; if (s.u >= -50) { s.a = 0; s.n++; } }
    s.r = Math.max(0, s.r - dt); s.p.push([s.t, s.u]); if (s.p.length > 3000) s.p.splice(0, 500);
  },
  zeichne(c, s) {
    const F = c.F, von = Math.max(0, s.t - 11), H = 210, x0 = 46, b = c.b - 62, h = H - 62, y = (u) => 30 + (40 - u) / 130 * h;
    c.linie(x0, y(-50), x0 + b, y(-50), F.orange, 1.5, [5, 5]);
    c.diagramm({ x: x0, y: 30, b, h, xMin: von, xMax: von + 11, yMin: -90, yMax: 40, xName: 'Zeit in ms', yName: 'mV', kurven: [{ p: s.p, farbe: F.blau }] });
    c.text('Schwelle', x0 + b, y(-50) - 9, { aus: 'right', farbe: F.orange, gr: 12.5, grund: true });
    const m = H + 92, na = s.a != null && s.a < 0.6, k = s.a != null && s.a >= 0.6 && s.a < 3; c.text('außen', 6, H + 30, { aus: 'left', farbe: F.grau, gr: 12.5 }); c.text('innen', 6, c.h - 10, { aus: 'left', farbe: F.grau, gr: 12.5 });
    c.kasten(0, m - 12, c.b, 24, F.gelb + '55'); c.linie(0, m - 12, c.b, m - 12, F.gelb, 2); c.linie(0, m + 12, c.b, m + 12, F.gelb, 2);
    for (const [q, name, auf, f, r] of [[0.4, 'Na⁺', na, F.rot, 1], [0.78, 'K⁺', k, F.violett, -1]]) {
      const X = c.b * q, w = auf ? 13 : 3; c.kasten(X - w - 14, m - 20, 14, 40, f, { r: 5 }); c.kasten(X + w, m - 20, 14, 40, f, { r: 5 });
      c.text(`${name}-Kanal ${auf ? 'offen' : 'zu'}`, X, m - 52, { fett: true, farbe: f, gr: 13 });
      if (auf) for (let i = 0; i < 4; i++) { const g = ((s.t * 1.3 + i / 4) % 1), Y = m + r * (-34 + 68 * g); c.kreis(X, Y, 5, f); }
    }
  },
  anzeige: (s) => [['Spannung', `${Math.round(s.u ?? -70)} mV`.replace('-', '−')], ['Phase', phase(s)], ['Ausgelöst', `${s.n || 0}-mal`]],
});
