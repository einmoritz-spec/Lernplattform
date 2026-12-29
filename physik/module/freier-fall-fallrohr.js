// Fall ohne Luft und mit Luft (Luftwiderstand proportional v²), Erde und Mond
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// k = ½ · ρ_Luft · c_w · A in kg/m
const KOERPER = { stahl: { m: 0.263, k: 3.4e-4 }, ball: { m: 0.0027, k: 3.4e-4 }, form: { m: 0.0005, k: 1.87e-3 } };
const G = { erde: 9.81, mond: 1.62 };
const lauf = (s) => {
  const g = G[s.ort], { m, k } = KOERPER[s.was], vt = s.ort === 'mond' ? Infinity : Math.sqrt((m * g) / k);
  const t0 = Math.sqrt((2 * s.h) / g), t1 = vt === Infinity ? t0 : (vt / g) * Math.acosh(Math.exp((s.h * g) / (vt * vt)));
  return { g, vt, t0, t1, frei: (t) => [(g / 2) * t * t, g * t], luft: vt === Infinity ? (t) => [(g / 2) * t * t, g * t] : (t) => [((vt * vt) / g) * Math.log(Math.cosh((g * t) / vt)), vt * Math.tanh((g * t) / vt)] };
};
export default (el) => sim(el, {
  alt: 'Zwei gleiche Körper fallen nebeneinander, links ohne Luft, rechts mit Luft. Daneben das Geschwindigkeitsdiagramm.', hoehe: 300, lauf: true,
  wahl: [{ id: 'was', name: 'Körper', werte: { stahl: 'Stahlkugel', ball: 'Tischtennisball', form: 'Papierförmchen' }, wert: 'ball' }, { id: 'ort', name: 'Ort', werte: { erde: 'Erde', mond: 'Mond (keine Luft)' }, wert: 'erde' }],
  regler: [{ id: 'h', name: 'Fallhöhe', min: 1, max: 30, schritt: 1, wert: 10, einheit: 'm' }],
  geaendert: (s) => { s.t = 0; s.halt(); },
  schritt: (s) => { const e = lauf(s).t1; if (s.t >= e) { s.t = e; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const l = lauf(s), da = (T) => (s.t >= T - 1e-6 ? `${de(T, 2)} s` : '…'); return [['Zeit', `${de(s.t, 2)} s`], ['Fallzeit ohne Luft', da(l.t0)], [s.ort === 'erde' ? 'Fallzeit mit Luft' : 'Fallzeit rechts', da(l.t1)]]; },
  zeichne(c, s) {
    const l = lauf(s), oben = 34, unten = c.h - 20, k = (unten - oben) / s.h, r = 8;
    const fall = (x, f, T, name, farbe) => { const t = Math.min(s.t, T), y = oben + Math.min(s.h, f(t)[0]) * k; c.linie(x, oben, x, unten, c.F.fein, 1); c.kreis(x, y, r, farbe, c.F.text, 1.5); c.text(name, x, 12, { gr: 12, fett: true }); };
    fall(30, l.frei, l.t0, 'ohne', c.F.tuerkis); fall(86, l.luft, l.t1, s.ort === 'erde' ? 'mit Luft' : 'ohne', c.F.braun);
    c.linie(8, unten + r, 112, unten + r, c.F.grau, 2);
    const tm = l.t1 * 1.05, vm = l.g * l.t0 * 1.15;
    const kurve = (f, bis) => Array.from({ length: 61 }, (_, i) => [(bis * i) / 60, f((bis * i) / 60)[1]]);
    const t = Math.min(s.t, l.t1);
    c.diagramm({ x: 150, y: 36, b: c.b - 164, h: c.h - 36 - 40, xMax: tm, yMax: vm, yName: 'v in m/s', xName: 't in s', kurven: [{ p: kurve(l.frei, Math.min(t, l.t0)), farbe: c.F.tuerkis, dicke: 3 }, { p: kurve(l.luft, t), farbe: c.F.braun, dicke: 3, strich: [7, 4] }] });
  },
});
