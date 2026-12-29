// Zwei Wassermengen tauschen durch eine Trennwand Wärme aus, nach außen perfekt gedämmt
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const CW = 4.19, DURCH = { metall: 0.12, kunststoff: 0.04 }; // Wärmestrom in kW je Kelvin Unterschied
const tm = (s) => (s.m1 * s.t1 + s.m2 * s.t2) / (s.m1 + s.m2);
const rate = (s) => (DURCH[s.wand] / CW) * (1 / s.m1 + 1 / s.m2);
const stand = (s, t) => { const rest = (s.t1 - s.t2) * Math.exp(-rate(s) * t), M = tm(s); return [M + (rest * s.m2) / (s.m1 + s.m2), M - (rest * s.m1) / (s.m1 + s.m2)]; };
export default (el) => sim(el, {
  alt: 'Zwei Wassermengen geben durch eine Trennwand Wärme ab und nehmen sie auf. Darunter der Temperaturverlauf.', hoehe: (b) => Math.min(370, Math.max(330, b * 0.55)), lauf: true, tempo: 20,
  wahl: [{ id: 'wand', name: 'Trennwand', werte: { metall: 'Metall', kunststoff: 'Kunststoff' }, wert: 'metall' }],
  regler: [{ id: 'm1', name: 'Masse warmes Wasser', min: 0.5, max: 3, schritt: 0.5, wert: 1, einheit: 'kg' }, { id: 't1', name: 'Temperatur warm', min: 40, max: 90, schritt: 5, wert: 80, einheit: '°C' },
    { id: 'm2', name: 'Masse kaltes Wasser', min: 0.5, max: 3, schritt: 0.5, wert: 2, einheit: 'kg' }, { id: 't2', name: 'Temperatur kalt', min: 5, max: 35, schritt: 5, wert: 20, einheit: '°C' }],
  geaendert: (s) => { s.t = 0; s.halt(); },
  schritt: (s) => { if (s.t >= 300) { s.t = 300; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const [a, b] = stand(s, s.t); return [['Wärmestrom', `${de(DURCH[s.wand] * (a - b), 1)} kW`], ['Warm hat abgegeben', `${de(CW * s.m1 * (s.t1 - a), 0)} kJ`], ['Kalt hat aufgenommen', `${de(CW * s.m2 * (b - s.t2), 0)} kJ`], ['Mischungstemperatur', `${de(tm(s), 1)} °C`]]; },
  zeichne(c, s) {
    const [a, b] = stand(s, s.t), mitte = c.b / 2, oben = 12, hoch = 100;
    const gefaess = (x0, br, m, T, farbe, name) => { const fh = 30 + (m / 3) * (hoch - 34); c.kasten(x0, oben + hoch - fh, br, fh, c.F.wasser); c.zug([[x0, oben], [x0, oben + hoch], [x0 + br, oben + hoch], [x0 + br, oben]], c.F.linie, 2); c.text(`${de(T, 0)} °C`, x0 + br / 2, oben + hoch - 15, { fett: true, gr: 15, farbe, grund: true }); c.text(name, x0 + br / 2, oben + 8, { gr: 12, farbe }); };
    const br = Math.min(150, mitte - 30);
    gefaess(mitte - br - 4, br, s.m1, a, c.F.rot, 'warm'); gefaess(mitte + 4, br, s.m2, b, c.F.blau, 'kalt');
    c.kasten(mitte - 4, oben, 8, hoch, s.wand === 'metall' ? c.F.metall : c.F.braun);
    const d = a - b; if (d > 0.5) { const l = 16 + (DURCH[s.wand] * d) * 6; c.pfeil(mitte - l / 2, oben + 48, mitte + l / 2, oben + 48, c.F.orange, { dicke: 5 }); }
    const x = 38, y = oben + hoch + 34, h = c.h - y - 36, w = c.b - x - 14, pkt = (i) => Array.from({ length: 61 }, (_, k) => [(s.t * k) / 60, stand(s, (s.t * k) / 60)[i]]);
    c.diagramm({ x, y, b: w, h, xMax: 300, yMax: 100, xName: 'Zeit in s', yName: 'Temperatur in °C', kurven: [{ p: [[0, tm(s)], [300, tm(s)]], farbe: c.F.grau, dicke: 1.5, strich: [5, 5] }, { p: pkt(0), farbe: c.F.rot }, { p: pkt(1), farbe: c.F.blau }], punkte: [{ x: s.t, y: a, farbe: c.F.rot }, { x: s.t, y: b, farbe: c.F.blau }] });
  },
});
