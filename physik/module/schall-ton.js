// Ton und Klang: Druckverlauf am Mikrofon und Spektrum
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { plot } from './induktion-plot.js';
const STAERKE = { ton: [1], klang: [1, 0.5, 0.25], viel: [1, 0, 0.33, 0, 0.2] };
export default (el) => sim(el, {
  alt: 'Oben der zeitliche Verlauf des Schalldrucks, unten die Stärke der enthaltenen Frequenzen.', hoehe: 330,
  wahl: [{ id: 'art', name: 'Obertöne', werte: { ton: 'Keine', klang: 'Zwei', viel: 'Ungerade' }, wert: 'ton' }],
  regler: [{ id: 'f', name: 'Grundfrequenz', min: 100, max: 800, schritt: 50, wert: 250, einheit: 'Hz' }, { id: 'a', name: 'Amplitude', min: 0.2, max: 1, schritt: 0.1, wert: 0.6, text: (v) => de(v) }],
  anzeige: (s) => [['Periodendauer', `${de(1000 / s.f, 2)} ms`], ['Wellenlänge in Luft', `${de(343 / s.f, 2)} m`]],
  zeichne(c, s) {
    const st = STAERKE[s.art], p = [];
    for (let i = 0; i <= 600; i++) { const t = (i / 600) * 10; p.push([t, (s.a * st.reduce((v, h, n) => v + h * Math.sin((2 * Math.PI * (n + 1) * s.f * t) / 1000), 0)) / 1.3]); }
    plot(c, { x: 44, y: 24, b: c.b - 58, h: 150, xMin: 0, xMax: 10, yMax: 1.2, yStep: 1, yName: 'Schalldruck (relativ)', xName: 't in ms', kurven: [{ p, farbe: c.F.blau }] });
    const x0 = 44, b = c.b - 58, yu = c.h - 34, h = 70, X = (f) => x0 + (f / 4000) * b;
    c.linie(x0, yu, x0 + b, yu, c.F.grau, 1.5); c.text('Spektrum: enthaltene Frequenzen', x0 - 32, yu - h - 12, { aus: 'left', gr: 12, farbe: c.F.grau });
    for (let f = 0; f <= 4000; f += 1000) c.text(de(f / 1000), X(f), yu + 12, { gr: 11, farbe: c.F.grau });
    c.text('f in kHz', x0 + b, yu + 26, { gr: 12, farbe: c.F.grau, aus: 'right' });
    st.forEach((v, n) => { if (v) c.kasten(X((n + 1) * s.f) - 3, yu - v * s.a * h, 6, v * s.a * h, n ? c.F.tuerkis : c.F.blau); });
  },
});
