// Hebel zum Belegen: Gewichtsstücke (je 1 N) an die Haken hängen, Hebelgesetz prüfen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const START = { a: { '-3': 2 }, b: { '-4': 3 }, c: { '-5': 1, '-2': 2 } };
const setze = (s) => { s.h = { ...START[s.auf] }; };
const moment = (s, seite) => Object.entries(s.h || {}).filter(([p]) => p * seite > 0).reduce((n, [p, k]) => n + Math.abs(p) * 10 * k, 0);
const term = (s, seite) => Object.entries(s.h || {}).filter(([p, k]) => p * seite > 0 && k).sort((a, b) => Math.abs(a[0]) - Math.abs(b[0])).map(([p, k]) => `${k} N · ${Math.abs(p) * 10} cm`).join(' + ');
const lage = (c) => ({ mx: c.b / 2, y: 92, u: Math.min(62, (c.b - 10) / 13) });
export default (el) => sim(el, {
  alt: 'Ein Hebel mit Drehpunkt in der Mitte und Haken alle 10 Zentimeter, an denen Gewichtsstücke hängen.', hoehe: (b) => (b < 500 ? 280 : 330),
  wahl: [{ id: 'auf', name: 'Aufgabe (links)', werte: { a: '1', b: '2', c: '3' }, wert: 'a' }, { id: 'tun', name: 'Antippen', werte: { dazu: 'Dazuhängen', weg: 'Wegnehmen' }, wert: 'dazu' }],
  start: setze,
  geaendert: (s, id) => { if (id === 'auf') setze(s); },
  ziehAchse: 'x', zieh: (s, x, y, art, c) => {
    if (art !== 'an') return;
    const { mx, u } = lage(c), p = Math.round((x - mx) / u);
    if (!p || Math.abs(p) > 6) return;
    s.h[p] = Math.max(0, Math.min(5, (s.h[p] || 0) + (s.tun === 'dazu' ? 1 : -1)));
  },
  anzeige: (s) => { const l = moment(s, -1), r = moment(s, 1); return [['Links: Kraft · Arm', term(s, -1) ? `${term(s, -1)} = ${l} N·cm` : '0'], ['Rechts: Kraft · Arm', term(s, 1) ? `${term(s, 1)} = ${r} N·cm` : '0'], ['Der Hebel', l === r ? 'ist im Gleichgewicht' : l > r ? 'kippt nach links' : 'kippt nach rechts']]; },
  zeichne(c, s) {
    const { mx, y, u } = lage(c), hh = c.h > 300 ? 27 : 22, d = moment(s, 1) - moment(s, -1), w = Math.sign(d) * 0.085, P = (p) => [mx + p * u * Math.cos(w), y + p * u * Math.sin(w)];
    c.linie(mx, y + 30, mx, c.h - 34, c.F.metall, 10); c.linie(mx - 34, c.h - 32, mx + 34, c.h - 32, c.F.metall, 6);
    c.zug([[mx, y], [mx - 22, y + 40], [mx + 22, y + 40]], '', 0, { zu: true, fuell: c.F.metall });
    c.linie(...P(-6.4), ...P(6.4), c.F.braun, 7);
    c.kreis(mx, y, 5, c.F.text);
    for (let p = -6; p <= 6; p++) {
      if (!p) continue;
      const [x, yy] = P(p), k = s.h?.[p] || 0;
      c.text(String(Math.abs(p) * 10), x, yy - 19, { gr: 13, farbe: c.F.grau });
      c.kreis(x, yy, 4, c.F.text);
      if (k) c.linie(x, yy, x, yy + 16 + (k - 1) * (hh + 3), c.F.text, 1.5);
      for (let i = 0; i < k; i++) c.kasten(x - u * 0.42, yy + 14 + i * (hh + 3), u * 0.84, hh, c.F.violett, { r: 3 });
    }
    c.text('Abstand zum Drehpunkt in cm', mx, 22, { gr: 12, farbe: c.F.grau });
    c.text('Jedes Stück: 1 N', mx, c.h - 14, { gr: 12, farbe: c.F.grau });
  },
});
