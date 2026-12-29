// Puls auf einem Seil: Reflexion am festen oder losen Ende (Überlagerung mit dem Spiegelbild)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const L = 10, C = 2.5, B = 0.9;
const puls = (u) => (Math.abs(u) < B ? Math.cos((u / B) * (Math.PI / 2)) ** 2 : 0);
export default (el) => sim(el, {
  alt: 'Ein Puls läuft auf einem Seil nach rechts und wird am Ende zurückgeworfen.', hoehe: 230, lauf: true,
  wahl: [{ id: 'ende', name: 'Ende rechts', werte: { fest: 'Fest', lose: 'Lose' }, wert: 'fest' }],
  schalter: [{ id: 'teile', name: 'Hinlaufende und rücklaufende Welle zeigen', wert: false }],
  schritt: (s) => (s.t >= 5.6 ? ((s.fertig = true), 'halt') : undefined),
  geaendert: (s, id) => { if (id === 'ende') s.t = 0; },
  zeichne(c, s) {
    const x0 = 20, xe = c.b - 30, k = (xe - x0) / L, m = c.h / 2, a = c.h * 0.21, vz = s.ende === 'fest' ? -1 : 1;
    const hin = (x) => puls(x - (C * s.t + 1)), rueck = (x) => vz * puls(2 * L - x - (C * s.t + 1));
    const zug = (f, farbe, dicke, strich) => { const p = []; for (let i = 0; i <= 300; i++) { const x = (i / 300) * L; p.push([x0 + x * k, m - a * f(x)]); } c.zug(p, farbe, dicke, { strich }); return p; };
    c.linie(x0, m, xe, m, c.F.fein, 1);
    if (s.teile) { zug(hin, c.F.gruen, 2, [6, 4]); zug(rueck, c.F.orange, 2, [6, 4]); }
    const p = zug((x) => hin(x) + rueck(x), c.F.blau, 3.5);
    c.kreis(x0, m, 5, c.F.grau);
    if (s.ende === 'fest') c.kasten(xe, m - 40, 12, 80, c.F.metall, { rand: c.F.text });
    else { c.linie(xe + 6, m - a * 2.2, xe + 6, m + a * 2.2, c.F.metall, 3); c.kreis(xe + 6, p.at(-1)[1], 7, null, c.F.text, 2.5); }
    c.text(s.ende === 'fest' ? 'festes Ende' : 'loses Ende', xe + 14, c.h - 14, { aus: 'right' });
    if (s.teile) { c.text('hinlaufend', x0, c.h - 14, { farbe: c.F.gruen, aus: 'left' }); c.text('rücklaufend', x0 + 90, c.h - 14, { farbe: c.F.orange, aus: 'left' }); }
  },
});
