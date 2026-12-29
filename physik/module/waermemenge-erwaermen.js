// Gleiche Heizleistung, verschiedene Stoffe: Q = P · t = c · m · ΔT
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const C = { wasser: 4.19, oel: 2.0, alu: 0.9, eisen: 0.45 }; // kJ/(kg·K)
const T0 = 20, TMAX = 100;
const ende = (s) => (C[s.stoff] * s.m * (TMAX - T0)) / s.p; // Sekunden bis 100 °C (p in kW)
const temp = (s, t) => T0 + (s.p * t) / (C[s.stoff] * s.m);
export default (el) => sim(el, {
  alt: 'Diagramm: Temperatur über der Zeit beim Heizen mit gleicher Leistung.', hoehe: (b) => Math.min(330, Math.max(270, b * 0.55)), lauf: true, tempo: 30,
  wahl: [{ id: 'stoff', name: 'Stoff', werte: { wasser: 'Wasser', oel: 'Speiseöl', alu: 'Aluminium', eisen: 'Eisen' }, wert: 'wasser' }],
  regler: [{ id: 'm', name: 'Masse', min: 0.5, max: 1.5, schritt: 0.5, wert: 1, einheit: 'kg' }, { id: 'p', name: 'Heizleistung', min: 1, max: 2, schritt: 0.5, wert: 1, einheit: 'kW' }],
  geaendert: (s) => { s.t = Math.min(s.t, ende(s)); s.fertig = s.t >= ende(s); },
  schritt: (s) => { if (s.t >= ende(s)) { s.t = ende(s); s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Zeit', `${de(s.t, 0)} s`], ['Temperatur', `${de(temp(s, s.t), 0)} °C`], ['Zugeführte Wärme', `${de(s.p * s.t, 0)} kJ`], ['c', `${de(C[s.stoff], 2)} kJ/(kg·K)`]],
  zeichne(c, s) {
    const x = 40, y = 30, b = c.b - x - 16, h = c.h - y - 38, xMax = 520, t = Math.min(s.t, ende(s));
    const gerade = (stoff) => { const e = ende({ ...s, stoff }); return [[0, T0], [e, TMAX]]; };
    const kurven = [{ p: [[0, T0], [t, temp(s, t)]], farbe: c.F.rot, dicke: 3.5 }, { p: gerade(s.stoff), farbe: c.F.rot, dicke: 1.5, strich: [5, 5] }];
    if (s.stoff !== 'wasser') kurven.push({ p: gerade('wasser'), farbe: c.F.blau, dicke: 2, strich: [2, 5] });
    c.diagramm({ x, y, b, h, xMax, yMax: 110, xName: 'Zeit in s', yName: 'Temperatur in °C', kurven, punkte: [{ x: t, y: temp(s, t), farbe: c.F.rot }] });
    if (s.stoff !== 'wasser') { c.linie(c.b - 150, y - 14, c.b - 126, y - 14, c.F.blau, 2, [2, 5]); c.text('zum Vergleich: Wasser', c.b - 6, y - 14, { gr: 11, aus: 'right', farbe: c.F.grau }); }
  },
});
