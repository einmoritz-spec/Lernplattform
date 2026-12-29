// Optische Bank: Gegenstand, Sammellinse und verschiebbarer Schirm. Unschärfe aus dem Strahlenverlauf.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { strahl } from './spiegel-reflexion.js';
const G = 2, R = 3; // Höhe des Gegenstands und halbe Höhe der Linse in cm
export function rechne(s) {
  const b = s.g === s.f ? Infinity : (s.f * s.g) / (s.g - s.f);
  // Ein Strahl von der Gegenstandsspitze trifft die Linse bei y und knickt um y/f
  const auf = (y) => y + s.x * ((y - G) / s.g - y / s.f);
  return { b, auf, fleck: Math.abs(auf(R) - auf(-R)) };
}
export default (el) => sim(el, {
  alt: 'Optische Bank mit Gegenstand, Sammellinse und Schirm. Drei Strahlen von der Spitze des Gegenstands treffen den Schirm.', hoehe: (b) => Math.max(250, Math.min(340, b * 0.55)),
  regler: [{ id: 'f', name: 'Brennweite f', min: 5, max: 20, schritt: 1, wert: 10, einheit: 'cm' }, { id: 'g', name: 'Gegenstandsweite g', min: 6, max: 60, schritt: 1, wert: 30, einheit: 'cm' }, { id: 'x', name: 'Abstand Linse bis Schirm', min: 5, max: 60, schritt: 0.5, wert: 25, einheit: 'cm' }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art !== 'ab') { const k = (c.b - 24) / 122; s.x = Math.max(5, Math.min(60, Math.round(((x - 12) / k - 61) * 2) / 2)); } },
  anzeige: (s) => { const r = rechne(s), scharf = r.fleck < 0.25; return [['Bild auf dem Schirm', r.b < 0 || r.b === Infinity ? 'keins möglich' : scharf ? 'scharf' : 'unscharf'], ['Fleck je Punkt', `${de(r.fleck, 1)} cm`], ...(scharf && r.b > 0 ? [['Bildweite b', `${de(s.x, 1)} cm`], ['Bildhöhe B', `${de((G * s.x) / s.g, 1)} cm`]] : [])]; },
  zeichne(c, s) {
    const r = rechne(s), k = (c.b - 24) / 122, m = c.h * 0.44, ky = (c.h * 0.38) / 4.5;
    const X = (v) => 12 + (v + 61) * k, Y = (v) => m - v * ky;
    c.linie(4, m, c.b - 4, m, c.F.linie, 1.5);
    // Strahlen und Fleck enden über der Beschriftung
    c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(0, 0, c.b, c.h - 26); c.ctx.clip();
    c.ctx.beginPath(); c.ctx.ellipse(X(0), m, 7, (R + 0.4) * ky, 0, 0, 7); c.ctx.fillStyle = c.F.wasser; c.ctx.fill(); c.linie(X(0), Y(R), X(0), Y(-R), c.F.blau, 1.5);
    for (const [y, farbe] of [[R, c.F.orange], [0, c.F.violett], [-R, c.F.tuerkis]]) { strahl(c, X(-s.g), Y(G), X(0), Y(y), farbe, 2); strahl(c, X(0), Y(y), X(s.x), Y(r.auf(y)), farbe, 2); }
    for (const v of [-s.f, s.f]) { c.kreis(X(v), m, 3.5, c.F.text); c.text('F', X(v), m + 14, { gr: 12, grund: true }); }
    c.pfeil(X(-s.g), m, X(-s.g), Y(G), c.F.gruen, { dicke: 4 });
    c.linie(X(s.x), 10, X(s.x), c.h - 30, c.F.text, 4);
    const u = r.auf(R), v = r.auf(-R);
    c.linie(X(s.x), Y(Math.max(u, v)), X(s.x), Y(Math.min(u, v)) + 1, c.F.rot, 9);
    c.ctx.restore();
    c.text('Schirm', Math.min(c.b - 28, X(s.x)), c.h - 14, { grund: true });
    c.text('G', Math.max(10, X(-s.g)), Y(G) - 13, { farbe: c.F.gruen, fett: true, grund: true });
  },
});
