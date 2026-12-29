// Kontinuierliche und saltatorische Leitung nebeneinander
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const N = 8; // Schnürringe
const vm = (s) => s.d * 6, vo = (s) => 1.1 * Math.sqrt(s.d); // m/s, Näherungen: markhaltig 6 je µm, marklos mit Wurzel
export default (el) => sim(el, {
  alt: 'Zwei Axone, mit und ohne Myelinscheide, mit laufender Erregung', hoehe: 250, lauf: true,
  regler: [{ id: 'd', name: 'Durchmesser', min: 2, max: 20, schritt: 1, wert: 10, einheit: 'µm' }],
  start: (s) => { s.a = 0; s.b = 0; },
  schritt(s, dt) { s.a = Math.min(1, s.a + dt * vm(s) / 90); s.b = Math.min(1, s.b + dt * vo(s) / 90 * 2.2); if (s.b >= 1) return 'halt'; },
  zeichne(c, s) {
    const F = c.F, x0 = 14, L = c.b - 28, X = (q) => x0 + q * L, dick = 8 + s.d * 0.9;
    c.text('mit Myelinscheide', x0, 18, { aus: 'left', fett: true }); c.kasten(x0, 66 - dick / 2, L, dick, F.gelb + '88', { r: 4 });
    for (let i = 0; i < N; i++) c.kasten(X(i / N) + 6, 66 - dick / 2 - 9, L / N - 12, dick + 18, F.himmel, { r: 12, rand: F.blau, dicke: 2 });
    const k = Math.min(N, Math.floor((s.a || 0) * N + 0.001)), q = (s.a || 0) * N - k; c.kreis(X(k / N), 66, 11 - 4 * q, F.rot); if (k < N && q > 0.15) { c.pfeil(X(k / N) + 12, 66 - dick / 2 - 18, X((k + 1) / N), 66 - dick / 2 - 18, F.rot, { dicke: 2 }); }
    c.text('ohne Myelinscheide', x0, 138, { aus: 'left', fett: true }); c.kasten(x0, 182 - dick / 2, L, dick, F.gelb + '88', { r: 4, rand: F.gelb });
    const m = X(s.b || 0); for (let i = 0; i < 9; i++) { const y = m - i * 5; if (y > x0) c.kreis(y, 182, 9 - i * 0.7, F.rot + (i ? '44' : 'ff')); }
    c.text('rot: Aktionspotenzial', x0, c.h - 14, { aus: 'left', gr: 12.5, farbe: F.rot }); c.text('unten Zeitraffer', c.b - 14, c.h - 14, { aus: 'right', gr: 12.5, farbe: F.grau });
  },
  anzeige: (s) => [['Mit Myelin', `rund ${Math.round(vm(s))} m/s`], ['Ohne Myelin', `rund ${de(Math.round(vo(s) * 10) / 10)} m/s`], ['Für 1 m', `${Math.round(1000 / vm(s))} ms und ${Math.round(1000 / vo(s))} ms`]],
});
