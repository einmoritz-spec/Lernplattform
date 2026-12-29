// Münze in der Tasse: mit Wasser wird sie sichtbar, weil das Licht an der Oberfläche vom Lot weg gebrochen wird
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { strahl } from './spiegel-reflexion.js';
// Maße in cm: Tasse innen 10 breit, 6 hoch; x nach rechts, y nach oben. Münze am Boden, Auge rechts oben
const B = 10, HOCH = 6, MX = 3, AX = 18, AY = 11.2, N = 1.33;
// Stelle auf der Wasseroberfläche, an der das Licht der Münze austritt und genau ins Auge läuft (Brechungsgesetz, Halbierungsverfahren)
export function austritt(h) {
  if (h <= 0) return null;
  let a = MX, b = AX;
  for (let i = 0; i < 50; i++) {
    const x = (a + b) / 2, sinW = (x - MX) / Math.hypot(x - MX, h), sinL = (AX - x) / Math.hypot(AX - x, AY - h);
    if (N * sinW < sinL) a = x; else b = x;
  }
  return (a + b) / 2;
}
export function sichtbar(h) {
  // Höhe des Lichtwegs an der rechten Tassenwand
  if (h <= 0) return ((AY * (B - MX)) / (AX - MX)) > HOCH;
  const x = austritt(h);
  if (x > B) return false;
  return h + ((AY - h) * (B - x)) / (AX - x) > HOCH;
}
export default (el) => sim(el, {
  alt: 'Eine Münze liegt in einer Tasse. Das Auge schaut schräg über den Rand.', hoehe: (b) => Math.max(250, Math.min(360, b * 0.66)),
  regler: [{ id: 'h', name: 'Wasser in der Tasse', min: 0, max: 5.5, schritt: 0.1, wert: 0, einheit: 'cm' }],
  anzeige: (s) => [['Die Münze ist', sichtbar(s.h) ? 'zu sehen' : 'vom Rand verdeckt']],
  zeichne(c, s) {
    const k = Math.min((c.b - 24) / 20, (c.h - 24) / 13.5), x0 = (c.b - 20 * k) / 2 + 0.3 * k, y0 = c.h - 14;
    const X = (x) => x0 + x * k, Y = (y) => y0 - y * k;
    if (s.h > 0) c.kasten(X(0), Y(s.h), B * k, s.h * k, c.F.wasser);
    c.zug([[X(0), Y(HOCH)], [X(0), Y(0)], [X(B), Y(0)], [X(B), Y(HOCH)]], c.F.text, 4);
    const ja = sichtbar(s.h);
    const x = s.h > 0 ? austritt(s.h) : MX + ((AX - MX) * HOCH) / AY;
    if (s.h === 0) {
      // ohne Wasser: gerader Weg
      if (ja) strahl(c, X(MX), Y(0), X(AX), Y(AY), c.F.orange);
      else { const t = (B - MX) / (AX - MX); strahl(c, X(MX), Y(0), X(B), Y(AY * t), c.F.orange); c.linie(X(B), Y(AY * t), X(AX), Y(AY), c.F.grau, 1.5, [5, 5]); }
    } else if (ja) {
      strahl(c, X(MX), Y(0), X(x), Y(s.h), c.F.orange); strahl(c, X(x), Y(s.h), X(AX), Y(AY), c.F.orange);
      // scheinbarer Ort: Ein dicht benachbarter Strahl liefert den Schnittpunkt der Verlängerungen
      const m = (AY - s.h) / (AX - x), x2 = x + 0.01, sinW = (x2 - MX) / Math.hypot(x2 - MX, s.h), m2 = Math.sqrt(1 - (N * sinW) ** 2) / (N * sinW);
      const sx = (m2 * x2 - m * x) / (m2 - m), sy = s.h + m * (sx - x);
      c.linie(X(x), Y(s.h), X(sx), Y(sy), c.F.grau, 1.5, [5, 5]);
      c.kreis(X(sx), Y(sy), 6, null, c.F.orange, 2);
      c.text('scheinbar', X(sx) - 10, Y(sy) - 3, { aus: 'right', gr: 12, grund: true });
    } else if (x > B) {
      // Licht trifft schon im Wasser auf die Tassenwand
      strahl(c, X(MX), Y(0), X(B), Y((s.h * (B - MX)) / (x - MX)), c.F.orange);
    } else {
      // Licht läuft nach der Brechung bis zur Wand
      strahl(c, X(MX), Y(0), X(x), Y(s.h), c.F.orange);
      const t = (B - x) / (AX - x); c.linie(X(x), Y(s.h), X(B), Y(s.h + (AY - s.h) * t), c.F.orange, 2.5);
    }
    c.kasten(X(MX) - 0.8 * k, Y(0) - 7, 1.6 * k, 6, c.F.gelb, { rand: c.F.braun, r: 3, dicke: 1.5 });
    c.kreis(X(AX), Y(AY), 11, c.F.karte, c.F.text); c.kreis(X(AX) - 4, Y(AY) + 3, 5, c.F.blau);
    c.text('Auge', X(AX), Y(AY) + 25, { grund: true });
    c.text('Münze', X(MX), Y(0) - 20, { grund: true, gr: 12 });
    if (s.h > 1.2) c.text('Wasser', X(B) - 8, Y(0.8), { aus: 'right', gr: 12 });
  },
});
