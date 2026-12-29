// Fadenpendel: Länge und Masse verändern, Zeit für 10 Schwingungen messen (Variablenkontrolle)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const AUS = (10 * Math.PI) / 180;
// Schwingungsdauer mit g = 9,81 m/s² bei 10° Auslenkung, L in cm
const dauer = (L) => 2 * Math.PI * Math.sqrt(L / 981) * (1 + (AUS * AUS) / 16);
export default (el) => sim(el, {
  alt: 'Ein Fadenpendel schwingt, daneben steht ein Messprotokoll.', hoehe: () => 330, lauf: true,
  werte: { protokoll: [] },
  regler: [{ id: 'l', name: 'Länge des Pendels', min: 20, max: 120, schritt: 10, wert: 40, einheit: 'cm' }, { id: 'm', name: 'Masse des Pendelkörpers', min: 50, max: 400, schritt: 50, wert: 100, einheit: 'g' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => {
    const zehn = 10 * dauer(s.l);
    if (s.t < zehn) return;
    s.t = zehn; s.fertig = true;
    s.protokoll = [...s.protokoll.filter((p) => p.l !== s.l || p.m !== s.m), { l: s.l, m: s.m, t: zehn }].slice(-6);
    return 'halt';
  },
  anzeige: (s) => [['Schwingungen', `${Math.min(10, Math.floor(s.t / dauer(s.l) + 1e-6))} von 10`], ['Stoppuhr', `${s.t.toFixed(1).replace('.', ',')} s`], ['Eine Schwingung', s.fertig ? `${(dauer(s.l)).toFixed(2).replace('.', ',')} s` : 'noch nicht fertig']],
  zeichne(c, s) {
    const teil = c.b * 0.48, x0 = teil / 2, y0 = 30, L = (s.l / 120) * 250, r = 8 * Math.cbrt(s.m / 50);
    const w = AUS * Math.cos((2 * Math.PI * s.t) / dauer(s.l));
    const x = x0 + Math.sin(w) * L, y = y0 + Math.cos(w) * L;
    c.kasten(x0 - 40, y0 - 9, 80, 9, c.F.metall, { r: 2 });
    c.linie(x0, y0, x0, y0 + L + 24, c.F.linie, 1.5, [4, 5]);
    c.linie(x0, y0, x, y, c.F.text, 1.5);
    c.kreis(x, y, r, c.F.violett);
    c.text(`${s.l} cm, ${s.m} g`, x0, c.h - 14, { fett: true });
    const px = teil + 2, pb = c.b - px - 8;
    c.kasten(px, 12, pb, c.h - 24, c.F.grund, { r: 12 });
    c.text('Messprotokoll', px + pb / 2, 32, { fett: true });
    const sp = [px + pb * 0.17, px + pb * 0.47, px + pb * 0.79];
    ['Länge', 'Masse', '10-mal'].forEach((n, i) => c.text(n, sp[i], 58, { gr: 12, farbe: c.F.grau }));
    c.linie(px + 8, 70, px + pb - 8, 70, c.F.linie, 1);
    if (!s.protokoll.length) c.text('Drücke Start', px + pb / 2, 92, { gr: 12, farbe: c.F.grau });
    s.protokoll.forEach((p, i) => { const yy = 90 + i * 34; c.text(`${p.l} cm`, sp[0], yy); c.text(`${p.m} g`, sp[1], yy); c.text(`${p.t.toFixed(1).replace('.', ',')} s`, sp[2], yy, { fett: true }); });
  },
});
