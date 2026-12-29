// Ablesefehler: Die Marke (Faden) liegt nicht direkt auf der Skala, das Auge schaut schräg
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const KANTE = 6, AUGE = 30; // wahre Lage der Kante und Höhe des Auges über der Skala in cm
const wert = (s) => KANTE + ((KANTE - s.x) * s.h) / (AUGE - s.h);
const komma = (n) => n.toFixed(1).replace('.', ',');
export default (el) => sim(el, {
  alt: 'Ein Auge schaut auf einen Faden, der über einem Lineal gespannt ist. Die Blicklinie trifft dahinter die Skala.', hoehe: (b) => Math.max(250, Math.min(320, b * 0.6)),
  regler: [{ id: 'x', name: 'Auge nach links oder rechts', min: 0, max: 12, schritt: 0.5, wert: 2, text: (v) => (v === KANTE ? 'senkrecht darüber' : v < KANTE ? 'links vom Faden' : 'rechts vom Faden') }, { id: 'h', name: 'Höhe des Fadens über der Skala', min: 0, max: 6, schritt: 0.5, wert: 4, einheit: 'cm' }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { s.x = Math.max(0, Math.min(12, Math.round(((x - 20) / (c.b - 40)) * 24) / 2)); },
  anzeige: (s) => [['Abgelesen', `${komma(wert(s))} cm`], ['Richtig wäre', '6,0 cm'], ['Abweichung', `${komma(Math.abs(wert(s) - KANTE))} cm`]],
  zeichne(c, s) {
    const X = (v) => 20 + (v / 12) * (c.b - 40), yS = c.h - 66, yA = 30, yF = yS - (s.h / AUGE) * (yS - yA), xA = X(s.x), xT = X(wert(s)), rechts = xA > c.b - 80;
    c.linie(X(KANTE), yF, X(KANTE), yS, c.F.grau, 1.5, [4, 4]);
    c.linie(xA, yA, xT, yS, c.F.orange, 2.5);
    c.kreis(X(KANTE), yF, 6, c.F.violett, c.F.text, 1.5);
    c.text('Faden', X(KANTE) + (s.x > KANTE ? -12 : 12), yF - 4, { aus: s.x > KANTE ? 'right' : 'left', grund: true });
    c.kreis(xA, yA, 13, c.F.karte, c.F.text); c.kreis(xA, yA, 5, c.F.text);
    c.text('Auge', xA + (rechts ? -19 : 19), yA, { aus: rechts ? 'right' : 'left' });
    c.kasten(X(0) - 12, yS, X(12) - X(0) + 24, 36, c.F.grund, { rand: c.F.linie });
    for (let i = 0; i <= 24; i++) { c.linie(X(i / 2), yS, X(i / 2), yS + (i % 2 ? 6 : 11), c.F.text, 1); if (i % 2 === 0) c.text(String(i / 2), X(i / 2), yS + 24, { gr: 12 }); }
    c.kreis(xT, yS, 5, c.F.orange);
    c.text(`abgelesen: ${komma(wert(s))} cm`, c.b / 2, c.h - 12, { fett: true });
  },
});
