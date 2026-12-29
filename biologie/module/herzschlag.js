// Herz als Schema: Vorhöfe, Kammern, Klappen und Druck in der linken Kammer
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const druck = (q) => (q < 0.06 ? 8 + q / 0.06 * 72 : q < 0.34 ? 80 + 40 * Math.sin((q - 0.06) / 0.28 * Math.PI) : q < 0.42 ? 80 - (q - 0.34) / 0.08 * 74 : 6 + (q - 0.42) * 4);
export default (el) => sim(el, {
  alt: 'Schema des Herzens mit zwei Vorhöfen, zwei Kammern und Klappen', hoehe: 440, lauf: true,
  regler: [{ id: 'f', name: 'Puls', min: 50, max: 180, schritt: 10, wert: 70, einheit: 'je min' }], schalter: [{ id: 'langsam', name: 'Zeitlupe', wert: true }],
  start: (s) => { s.q = 0.5; s.n = 0; }, schritt(s, dt) { s.q += dt * s.f / 60 * (s.langsam ? 0.3 : 1); if (s.q >= 1) { s.q -= 1; s.n++; } },
  zeichne(c, s) {
    const F = c.F, q = s.q ?? 0.5, sys = q < 0.42, raus = q > 0.06 && q < 0.34, rein = q > 0.42, B = Math.min(c.b, 400), x0 = (c.b - B) / 2, e = sys ? Math.sin(Math.min(1, q / 0.34) * Math.PI) * 9 : 0, vb = B * 0.25, mx = c.b / 2;
    c.kasten(mx - vb - 18, 50, vb * 2 + 36, 222, F.rot + '33', { r: 46, rand: F.rot, dicke: 2 });
    [[-1, F.blau, 'rechte', 'aus dem Körper', 'zur Lunge'], [1, F.rot, 'linke', 'aus der Lunge', 'in den Körper']].forEach(([v, f, n, her, hin]) => {
      const x = v < 0 ? mx - vb - 8 : mx + 8, m = x + vb / 2, ky = 162 + e / 2; c.kasten(x, 66, vb, 72, f, { r: 18 }); c.kasten(x + e, ky, vb - 2 * e, 96 - e, f, { r: 22 }); c.kasten(m - 15, 130, 30, 40, f);
      if (rein) { c.linie(m - 15, 148, m - 10, 163, F.karte, 5); c.linie(m + 15, 148, m + 10, 163, F.karte, 5); c.pfeil(m, 134, m, 184, F.karte, { dicke: 4 }); } else { c.linie(m - 15, 150, m, 157, F.karte, 5); c.linie(m + 15, 150, m, 157, F.karte, 5); }
      c.text('Vorhof', m, 92, { farbe: F.karte, fett: true, gr: 14 }); c.text('Kammer', m, 214, { farbe: F.karte, fett: true, gr: 14 });
      const a = v < 0 ? x0 + 4 : x0 + B - 4, r = v < 0 ? mx - vb - 18 : mx + vb + 18; c.pfeil(a, 84, r + v * 2, 84, rein || !raus ? f : F.linie, { dicke: 5 }); c.pfeil(r + v * 2, 236, a, 236, raus ? f : F.linie, { dicke: 5 });
      const z = (t, y) => { const w = t.split(' '), k = w.pop(); c.text(w.join(' '), a, y, { aus: v < 0 ? 'left' : 'right', gr: 12 }); c.text(k, a, y + 15, { aus: v < 0 ? 'left' : 'right', gr: 12, fett: true }); }; z(her, 104); z(hin, 256); c.text(n + ' Hälfte', m, 34, { fett: true, farbe: f });
    });
    const p = Array.from({ length: 101 }, (_, i) => [i, druck(i / 100)]), d = { x: 40, y: 312, b: c.b - 54, h: c.h - 356 }; c.diagramm({ ...d, xMax: 100, yMax: 130, xName: 'ein Herzschlag in %', yName: 'Druck linke Kammer (mmHg)', kurven: [{ p, farbe: F.rot }], punkte: [{ x: q * 100, y: druck(q), farbe: F.violett }] });
  },
  anzeige: (s) => { const q = s.q ?? 0.5, v = Math.round(s.f <= 120 ? 70 + (s.f - 70) * 0.5 : 95); return [['Phase', q < 0.42 ? 'Systole' : 'Diastole'], ['Offen', q > 0.42 ? 'Segelklappen' : q > 0.06 && q < 0.34 ? 'Taschenklappen' : 'keine Klappe'], ['Pumpmenge', `rund ${de(+(s.f * v / 1000).toFixed(1))} l je min`]]; },
});
