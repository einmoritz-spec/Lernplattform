// Zwei Spulen ohne Kontakt: Strom in Spule 1 hoch- und herunterregeln, Spannung in Spule 2
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { plot } from './induktion-plot.js';
const M = 0.05; // Kopplung der beiden Spulen in Vs/A
const strom = (s, t) => { const d = s.d, I = s.I; return t < 1 ? 0 : t < 1 + d ? (I * (t - 1)) / d : t < 4 ? I : t < 4 + d ? I * (1 - (t - 4) / d) : 0; };
const volt = (s, t) => (-M * (strom(s, t + 1e-4) - strom(s, t - 1e-4))) / 2e-4;
export default (el) => sim(el, {
  alt: 'Zwei Diagramme: Stromstärke in Spule 1 und Spannung in Spule 2 im Verlauf der Zeit.', hoehe: 320,
  regler: [{ id: 'd', name: 'Dauer des Regelns', min: 0.2, max: 2, schritt: 0.2, wert: 1, einheit: 's' }, { id: 'I', name: 'Höchste Stromstärke in Spule 1', min: 0.5, max: 2, schritt: 0.5, wert: 1, einheit: 'A' }],
  anzeige: (s) => [['Spannung beim Hochregeln', `${de((-M * s.I * 1000) / s.d, 0)} mV`], ['bei gleichem Strom', '0 mV']],
  zeichne(c, s) {
    const x = 44, b = c.b - 58;
    const I = [], U = []; for (let i = 0; i <= 700; i++) { const t = i / 100; I.push([t, strom(s, t)]); U.push([t, volt(s, t) * 1000]); }
    c.diagramm({ x, y: 24, b, h: 90, xMax: 7, yMax: 2, yName: 'Strom in Spule 1 (A)', kurven: [{ p: I, farbe: c.F.orange }] });
    plot(c, { x, y: 164, b, h: 120, xMin: 0, xMax: 7, yMax: 500, yStep: 250, yName: 'Spannung in Spule 2 (mV)', xName: 't in s', kurven: [{ p: U, farbe: c.F.violett }] });
  },
});
