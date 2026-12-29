// Brechungsgesetz am Kreis: die waagerechten Abstände zum Lot sind proportional zu sin α und sin β
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { strahl } from './spiegel-reflexion.js';
const N = { wasser: 1.33, glas: 1.5, diamant: 2.42 }, NAME = { wasser: 'Wasser', glas: 'Glas', diamant: 'Diamant' };
const rad = Math.PI / 180;
export function rechne(s) {
  const n1 = s.r === 'rein' ? 1 : N[s.m], n2 = s.r === 'rein' ? N[s.m] : 1;
  const q = (n1 * Math.sin(s.a * rad)) / n2;
  return { n1, n2, q, t: q > 1 ? null : Math.asin(q) };
}
export default (el) => sim(el, {
  alt: 'Ein Lichtstrahl an einer Grenzfläche, um den Auftreffpunkt ein Kreis mit den Abständen zum Lot.', hoehe: (b) => Math.max(290, Math.min(370, b * 0.6)),
  wahl: [{ id: 'm', name: 'Stoff unter der Luft', werte: { wasser: 'Wasser', glas: 'Glas', diamant: 'Diamant' }, wert: 'glas' }, { id: 'r', name: 'Licht kommt aus', werte: { rein: 'der Luft', raus: 'dem Stoff' }, wert: 'rein' }],
  regler: [{ id: 'a', name: 'Einfallswinkel α', min: 0, max: 85, schritt: 1, wert: 50, einheit: '°' }],
  anzeige: (s) => { const r = rechne(s); return [['sin α', de(Math.sin(s.a * rad), 3)], ['sin β', r.t === null ? 'keiner' : de(r.q, 3)], ['β', r.t === null ? 'Totalreflexion' : `${de(r.t / rad, 1)}°`], ['sin α : sin β', r.t === null ? 'entfällt' : de(r.n2 / r.n1, 3)]]; },
  zeichne(c, s) {
    const r = rechne(s), x = c.b / 2, y = c.h / 2, R = Math.min(c.b / 2 - 30, c.h / 2 - 26), w = s.a * rad;
    const oben = s.r === 'rein';
    // Stoff liegt immer unten, bei umgekehrtem Weg läuft das Licht von unten nach oben
    c.kasten(0, y, c.b, c.h - y, s.m === 'wasser' ? c.F.wasser : c.F.himmel);
    c.linie(0, y, c.b, y, c.F.text, 2); c.linie(x, 6, x, c.h - 6, c.F.grau, 1.5, [6, 5]);
    c.kreis(x, y, R, null, c.F.linie, 1.5);
    const v = oben ? -1 : 1;
    const ein = [x - R * Math.sin(w), y + v * R * Math.cos(w)];
    strahl(c, ein[0], ein[1], x, y, c.F.orange, 3.5);
    c.linie(x, ein[1], ein[0], ein[1], c.F.blau, 3);
    if (r.t === null) strahl(c, x, y, x + R * Math.sin(w), y + v * R * Math.cos(w), c.F.orange, 3.5);
    else {
      const aus = [x + R * Math.sin(r.t), y - v * R * Math.cos(r.t)];
      strahl(c, x, y, aus[0], aus[1], c.F.orange, 3); c.linie(x, aus[1], aus[0], aus[1], c.F.gruen, 3);
      if (s.a > 9) c.text('sin β', x + (R * Math.sin(r.t)) / 2, aus[1] - v * 13, { farbe: c.F.gruen, fett: true, grund: true });
    }
    if (s.a > 9) c.text('sin α', x - (R * Math.sin(w)) / 2, ein[1] + v * 13, { farbe: c.F.blau, fett: true, grund: true });
    c.text('Luft, n = 1', 8, y - 14, { aus: 'left', grund: true });
    c.text(`${NAME[s.m]}, n = ${de(N[s.m], 2)}`, 8, y + 15, { aus: 'left', grund: true });
  },
});
