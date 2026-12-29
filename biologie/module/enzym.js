// Enzymaktivität in Abhängigkeit von Substrat, Temperatur und pH-Wert, mit Hemmstoffen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const KM = 2, art = { ohne: [1, 1], komp: [1, 3], nicht: [0.5, 1] };
const v = (S, h) => art[h][0] * 100 * S / (KM * art[h][1] + S);
const temp = (t) => 100 * 2 ** ((t - 40) / 10) / (1 + Math.exp((t - 46) / 2.2)) * 1.06, ph = (p, o) => 100 * Math.exp(-(((p - o) / 1.5) ** 2));
const kurve = (f, a, b) => Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return [x, f(x)]; });
export default (el) => sim(el, {
  alt: 'Diagramm der Enzymaktivität', hoehe: 320,
  wahl: [{ id: 'g', name: 'Größe', werte: { S: 'Substrat', T: 'Temperatur', p: 'pH-Wert' }, wert: 'S' }, { id: 'h', name: 'Hemmstoff', werte: { ohne: 'ohne', komp: 'kompetitiv', nicht: 'nichtkompetitiv' }, wert: 'komp' }],
  regler: [{ id: 'S', name: 'Substrat', min: 0, max: 20, schritt: 1, wert: 4, einheit: 'mmol/l' }, { id: 'T', name: 'Temperatur', min: 0, max: 70, schritt: 5, wert: 25, einheit: '°C' }, { id: 'p', name: 'pH-Wert', min: 0, max: 12, schritt: 0.5, wert: 7 }],
  zeichne(c, s) {
    // nur die passenden Regler zeigen
    for (const i of ['S', 'T', 'p']) { const r = el.querySelector(`[data-r="${i}"]`)?.closest('label'); if (r) r.style.display = i === s.g ? '' : 'none'; }
    const F = c.F, d = { x: 42, y: 54, b: c.b - 58, h: c.h - 100, yMax: 110, yName: 'Aktivität in %' }, leg = (t, f, x) => c.text(t, x, 14, { farbe: f, fett: true, aus: 'left', gr: 13 });
    if (s.g === 'S') {
      const k = [{ p: kurve((x) => v(x, 'ohne'), 0, 20), farbe: F.blau }]; leg('ohne Hemmstoff', F.blau, 42);
      if (s.h !== 'ohne') { k.push({ p: kurve((x) => v(x, s.h), 0, 20), farbe: F.rot }); leg(s.h === 'komp' ? 'kompetitiv' : 'nichtkompetitiv', F.rot, 168); }
      const km = KM * art[s.h][1]; c.diagramm({ ...d, xMax: 20, xName: 'Substrat in mmol/l', kurven: k, punkte: [[s.S, v(s.S, s.h), s.h === 'ohne' ? F.blau : F.rot]] });
      const X = d.x + km / 20 * d.b, Y = d.y + d.h - v(km, s.h) / 110 * d.h; c.linie(X, d.y + d.h, X, Y, F.grau, 1.5, [4, 4]); c.text(`K_M = ${km}`.replace('_M', 'ₘ'), X + 5, d.y + d.h - 12, { aus: 'left', gr: 13, grund: true });
    } else if (s.g === 'T') { c.diagramm({ ...d, xMax: 70, xName: 'Temperatur in °C', kurven: [{ p: kurve(temp, 0, 70), farbe: F.blau }], punkte: [[s.T, temp(s.T), F.rot]] }); c.text('schneller durch Wärme', 42, 14, { aus: 'left', farbe: F.blau, gr: 13 }); c.text('denaturiert', c.b - 14, 14, { aus: 'right', farbe: F.rot, gr: 13 }); }
    else { c.diagramm({ ...d, xMax: 12, xName: 'pH-Wert', kurven: [{ p: kurve((x) => ph(x, 2), 0, 12), farbe: F.orange }, { p: kurve((x) => ph(x, 8), 0, 12), farbe: F.gruen }], punkte: [[s.p, ph(s.p, 2), F.orange], [s.p, ph(s.p, 8), F.gruen]] }); leg('Pepsin (Magen)', F.orange, 42); leg('Trypsin (Darm)', F.gruen, 168); }
  },
  anzeige: (s) => s.g === 'S' ? [['Aktivität', `${Math.round(v(s.S, s.h))} %`], ['v max', `${100 * art[s.h][0]} %`], ['Kₘ', `${KM * art[s.h][1]} mmol/l`]] : s.g === 'T' ? [['Aktivität', `${Math.round(temp(s.T))} %`], ['Zustand', s.T > 48 ? 'denaturiert' : s.T < 15 ? 'langsam' : 'aktiv']] : [['Pepsin', `${Math.round(ph(s.p, 2))} %`], ['Trypsin', `${Math.round(ph(s.p, 8))} %`]],
});
