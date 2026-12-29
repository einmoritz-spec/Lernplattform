// Ort, Geschwindigkeit und Beschleunigung über der Zeit, mit Anfangsbedingungen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const TE = 6;
export default (el) => sim(el, {
  alt: 'Ein Punkt bewegt sich auf einer Geraden, darunter die Diagramme für Ort, Geschwindigkeit und Beschleunigung.', hoehe: 380, lauf: true,
  regler: [{ id: 's0', name: 'Startort s₀', min: -20, max: 20, schritt: 5, wert: 0, einheit: 'm' }, { id: 'v0', name: 'Geschwindigkeit v₀', min: -10, max: 10, schritt: 1, wert: 8, einheit: 'm/s' }, { id: 'a', name: 'Beschleunigung a', min: -4, max: 4, schritt: 0.5, wert: -3, einheit: 'm/s²' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { if (s.t >= TE) { s.t = TE; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const t = s.t; return [['Zeit', `${de(t, 1)} s`], ['Ort', `${de(s.s0 + s.v0 * t + (s.a / 2) * t * t, 1)} m`], ['Geschwindigkeit', `${de(s.v0 + s.a * t, 1)} m/s`]]; },
  zeichne(c, s) {
    const F = c.F, ort = (t) => s.s0 + s.v0 * t + (s.a / 2) * t * t, v = (t) => s.v0 + s.a * t, t = s.t;
    const n = Array.from({ length: 61 }, (_, i) => (i / 60) * TE);
    const sM = Math.max(40, Math.ceil(Math.max(...n.map((q) => Math.abs(ort(q)))) / 20) * 20), vM = Math.max(10, Math.ceil(Math.max(Math.abs(v(0)), Math.abs(v(TE))) / 10) * 10);
    const x = 40, b = c.b - x - 12;
    // Bahn
    const X = (o) => x + b / 2 + (o / sM) * (b / 2), o = ort(t);
    c.linie(x, 24, x + b, 24, F.linie, 2);
    for (const q of [-sM, 0, sM]) { c.linie(X(q), 20, X(q), 28, F.grau, 1.5); c.text(`${de(q)} m`, X(q), 40, { gr: 11, farbe: F.grau, aus: q < 0 ? 'left' : q > 0 ? 'right' : 'center' }); }
    c.kreis(X(o), 24, 7, F.violett);
    const lv = (v(t) / vM) * 45; if (Math.abs(lv) > 4) c.pfeil(X(o), 10, X(o) + lv, 10, F.blau, { dicke: 3 });
    const teil = (y, h, max, name, f, farbe) => {
      const T = (q) => x + (q / TE) * b, Y = (w) => y + h / 2 - (w / max) * (h / 2);
      for (let q = 0; q <= TE; q++) c.linie(T(q), y, T(q), y + h, F.fein, 1);
      for (const w of [-max, 0, max]) { c.linie(x, Y(w), x + b, Y(w), w ? F.fein : F.grau, w ? 1 : 1.5); c.text(de(w), x - 5, Y(w), { gr: 11, farbe: F.grau, aus: 'right' }); }
      c.linie(x, y, x, y + h, F.grau, 1.5);
      c.zug(n.map((q) => [T(q), Y(f(q))]), farbe, 1.5, { strich: [4, 4] });
      c.zug(n.filter((q) => q < t).concat(t).map((q) => [T(q), Y(f(q))]), farbe, 3);
      c.kreis(T(t), Y(f(t)), 4.5, farbe);
      c.text(name, x + 6, y - 9, { gr: 12, fett: true, farbe, aus: 'left' });
    };
    teil(70, 110, sM, 's in m', ort, F.violett);
    teil(206, 76, vM, 'v in m/s', v, F.blau);
    teil(308, 52, 4, 'a in m/s²', () => s.a, F.gruen);
    for (let q = 0; q <= TE; q++) c.text(de(q), x + (q / TE) * b, 371, { gr: 11, farbe: F.grau });
    c.text('t in s', x + b, 294, { gr: 12, farbe: F.grau, aus: 'right', grund: true });
  },
});
