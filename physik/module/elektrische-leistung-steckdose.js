// Mehrfachsteckdose: Geräte zuschalten, die Stromstärken addieren sich, Sicherung 16 A
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = [['wk', 'Wasserkocher', 2000, '--z-blau'], ['fo', 'Föhn', 1600, '--z-gruen'], ['to', 'Toaster', 900, '--z-violett'], ['mw', 'Mikrowelle', 1200, '--z-tuerkis']];
const an = (s) => G.filter(([id]) => s[id]);
const watt = (s) => an(s).reduce((a, g) => a + g[2], 0);
export default (el) => sim(el, {
  alt: 'Balken mit der gesamten Stromstärke in der Zuleitung einer Mehrfachsteckdose und der Grenze der Sicherung bei 16 Ampere.', hoehe: 230,
  schalter: G.map(([id, n, p], i) => ({ id, name: `${n}, ${p} W`, wert: i === 0 })),
  anzeige: (s) => [['Gesamtleistung', `${de(watt(s))} W`], ['Stromstärke in der Zuleitung', `${de(watt(s) / 230, 1)} A`], ['Sicherung (16 A)', watt(s) / 230 > 16 ? 'überlastet, schaltet ab' : 'hält']],
  zeichne(c, s) {
    const x0 = 16, b = c.b - 32, max = 28, X = (a) => x0 + (a / max) * b, y = 80, h = 56;
    const viel = watt(s) / 230 > 16;
    c.text(viel ? 'Zu viel Strom für die Leitung' : 'Strom in der gemeinsamen Zuleitung', c.b / 2, 22, { fett: true, farbe: viel ? c.F.rot : c.F.text });
    c.kasten(x0, y, b, h, c.F.grund, { r: 4, rand: c.F.linie, dicke: 1 });
    let a = 0;
    for (const [, name, p] of an(s)) {
      const i = p / 230, w = X(a + i) - X(a);
      c.kasten(X(a), y, w, h, c.F.orange, { rand: c.F.karte, dicke: 2 });
      const t = `${de(i, 1)} A`;
      if (w > 34) c.text(t, X(a) + w / 2, y + h / 2, { grund: true, gr: 12 });
      a += i;
    }
    c.linie(X(16), y - 20, X(16), y + h + 14, c.F.rot, 3, [6, 4]);
    c.text('Grenze 16 A', X(16), y - 30, { farbe: c.F.rot, fett: true });
    for (const v of [0, 8, 16, 24]) c.text(`${v} A`, X(v), y + h + 26, { gr: 11, farbe: c.F.grau, aus: v ? 'center' : 'left' });
    // Reihenfolge der Abschnitte
    const namen = an(s).map((g) => g[1]);
    c.text(namen.length ? 'Von links nach rechts:' : 'Kein Gerät eingeschaltet', c.b / 2, 188, { farbe: c.F.grau, gr: 12 });
    c.text(namen.join(', '), c.b / 2, 208, { gr: c.b < 360 && namen.length > 3 ? 11 : 13 });
  },
});
