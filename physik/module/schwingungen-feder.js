// Federschwinger senkrecht: Bewegung, y(t) und Energiebalken
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const TM = 3, om = (s) => Math.sqrt(s.D / s.m);
export default (el) => sim(el, {
  alt: 'Ein Körper schwingt an einer Feder, daneben y(t)-Diagramm und darunter Balken für die Energie.', hoehe: 310, lauf: true,
  regler: [{ id: 'm', name: 'Masse', min: 0.1, max: 1.6, schritt: 0.1, wert: 0.4, einheit: 'kg' }, { id: 'D', name: 'Federkonstante', min: 10, max: 60, schritt: 5, wert: 20, einheit: 'N/m' }, { id: 'A', name: 'Amplitude', min: 2, max: 10, schritt: 1, wert: 8, einheit: 'cm' }],
  geaendert: (s) => { s.t = 0; },
  anzeige: (s) => { const w = om(s), y = (s.A / 100) * Math.cos(w * s.t); return [['Periodendauer', `${de((2 * Math.PI) / w, 2)} s`], ['Elongation', `${de(y * 100, 1)} cm`], ['Gesamtenergie', `${de((s.D * (s.A / 100) ** 2) / 2 * 1000, 0)} mJ`]]; },
  zeichne(c, s) {
    const F = c.F, w = om(s), t = s.t, q = Math.cos(w * t), my = 130, k = 8, y = my - s.A * q * k;
    const fx = 40, oben = 12;
    c.linie(fx - 24, oben, fx + 24, oben, F.text, 4);
    const ende = y - 12 - 2 * s.m * 3;
    const p = [[fx, oben]]; for (let i = 1; i < 16; i++) p.push([fx + (i % 2 ? -10 : 10), oben + 6 + ((ende - oben - 12) * i) / 16]); p.push([fx, ende]);
    c.zug(p, F.text, 1.8);
    const h = 24 + s.m * 12, br = 26 + s.m * 10;
    c.kasten(fx - br / 2, ende, br, h, F.violett, { r: 4 });
    const x0 = 112, b = c.b - x0 - 8, X = (u) => x0 + (u / TM) * b, ym = ende + h / 2 - y; // Kurve auf Höhe der Körpermitte
    const Y = (cm) => my - cm * k;
    c.linie(fx - 30, my + ym, x0 + b, my + ym, F.grau, 1, [4, 4]);
    const ab = Math.max(0, t - TM); // das Fenster läuft mit, die Zeitmarken auch
    for (let u = Math.ceil(ab); u <= ab + TM; u++) { c.linie(X(u - ab), Y(10) + ym, X(u - ab), Y(-10) + ym, F.fein, 1); c.text(`${u}`, X(u - ab), Y(-10) + ym + 12, { gr: 11, farbe: F.grau }); }
    for (const v of [-10, 10]) c.text(de(v), x0 - 5, Y(v) + ym, { gr: 11, farbe: F.grau, aus: 'right' });
    c.linie(x0, Y(10) + ym, x0, Y(-10) + ym, F.grau, 1.5);
    c.zug(Array.from({ length: 181 }, (_, i) => (i / 180) * TM).map((u) => [X(u), Y(s.A * Math.cos(w * (u + ab))) + ym]), F.violett, 2);
    const u = Math.min(t, TM); c.linie(fx + br / 2, y + ym, X(u), y + ym, F.fein, 1); c.kreis(X(u), Y(s.A * q) + ym, 6, F.violett);
    c.text('y in cm', x0 + 4, 14, { gr: 12, farbe: F.grau, aus: 'left' });
    c.text('t in s', c.b - 8, Y(-10) + ym + 27, { gr: 12, farbe: F.grau, aus: 'right' });
    const L = c.b - 150;
    [['Feder + Höhe', q * q, F.tuerkis], ['Bewegung', 1 - q * q, F.blau]].forEach(([n, a, farbe], i) => {
      const yy = c.h - 40 + i * 24;
      c.text(n, 8, yy, { gr: 12, aus: 'left' });
      c.kasten(120, yy - 8, L, 16, F.grund); c.kasten(120, yy - 8, L * a, 16, farbe);
    });
  },
});
