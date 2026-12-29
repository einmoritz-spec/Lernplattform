// Radfahrt mit Ampel: Momentangeschwindigkeit und Durchschnittsgeschwindigkeit
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const AN = 4; // Sekunden zum Anfahren und zum Bremsen
// Fahrt: anfahren, fahren, bremsen, an der Ampel warten, anfahren, fahren. Zweimal 100 m.
function fahrt(s) {
  const v = s.v, rand = (v * AN) / 2, gleich = (100 - 2 * rand) / v, r = (100 - rand) / v;
  const teile = [[AN, 0, v], [gleich, v, v], [AN, v, 0], [s.p, 0, 0], [AN, 0, v], [r, v, v]];
  return { teile, ende: teile.reduce((a, x) => a + x[0], 0) };
}
function bei(s, t) {
  let weg = 0;
  for (const [d, a, b] of fahrt(s).teile) {
    if (t <= d) { const v = d ? a + ((b - a) * t) / d : a; return { weg: weg + ((a + v) / 2) * t, v }; }
    t -= d; weg += ((a + b) / 2) * d;
  }
  return { weg, v: s.v };
}
const komma = (n) => n.toFixed(1).replace('.', ',');
export default (el) => sim(el, {
  alt: 'Eine Radfahrt über 200 Meter mit Ampel in der Mitte. Ein Diagramm zeigt die Geschwindigkeit zu jedem Zeitpunkt und den Durchschnitt.', hoehe: () => 300, lauf: true, tempo: 3,
  regler: [{ id: 'v', name: 'Fahrtempo', min: 3, max: 8, schritt: 1, wert: 5, einheit: 'm/s' }, { id: 'p', name: 'Wartezeit an der Ampel', min: 0, max: 30, schritt: 5, wert: 15, einheit: 's' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { const e = fahrt(s).ende; if (s.t >= e) { s.t = e; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const q = bei(s, s.t); return [['Tacho jetzt', `${komma(q.v)} m/s`], ['Weg', `${de(q.weg, 0)} m`], ['Zeit', `${de(s.t, 0)} s`], ['Durchschnitt bisher', s.t > 0.2 ? `${komma(q.weg / s.t)} m/s` : 'noch keiner']]; },
  zeichne(c, s) {
    const q = bei(s, s.t), e = fahrt(s).ende, x0 = 20, L = c.b - 40, x = x0 + (q.weg / 200) * L;
    c.linie(x0, 46, x0 + L, 46, c.F.linie, 4);
    // rot vom Beginn des Bremsens bis zum Ende der Wartezeit
    const t0 = AN + fahrt(s).teile[1][0], rot = s.t >= t0 && s.t < t0 + AN + s.p;
    c.linie(x0 + L / 2, 46, x0 + L / 2, 24, c.F.text, 2); c.kreis(x0 + L / 2, 18, 7, rot ? c.F.rot : c.F.gruen);
    c.kreis(x, 46, 9, c.F.violett);
    c.text('Start', x0, 68, { aus: 'left', gr: 12 }); c.text('Ampel', x0 + L / 2, 68, { gr: 12 }); c.text('200 m', x0 + L, 68, { aus: 'right', gr: 12 });
    const n = 160, p = [], tm = Math.ceil(e / 10) * 10;
    for (let i = 0; i <= n; i++) { const t = (s.t * i) / n; p.push([t, bei(s, t).v]); }
    const d = c.diagramm({ x: 34, y: 110, b: c.b - 50, h: c.h - 146, xMax: tm, yMax: 9, xName: 'Zeit in s', yName: 'Geschwindigkeit in m/s', kurven: [{ p, farbe: c.F.blau }], punkte: s.t ? [{ x: s.t, y: q.v, farbe: c.F.blau }] : [] });
    if (s.fertig) { const m = 200 / e; c.linie(d.x(0), d.y(m), d.x(e), d.y(m), c.F.violett, 2, [6, 5]); c.text('Durchschnitt', d.x(tm), d.y(8.4), { aus: 'right', farbe: c.F.violett, grund: true, gr: 12 }); }
  },
});
