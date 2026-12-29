// Bildkonstruktion an der Sammellinse mit Parallelstrahl, Mittelpunktstrahl und Brennpunktstrahl
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { strahl } from './spiegel-reflexion.js';
const G = 3; // Höhe des Gegenstands in cm
export function bild(g, f) {
  if (g === f) return null;
  const b = 1 / (1 / f - 1 / g);
  return { b, B: (G * b) / g };
}
const art = (s) => {
  const r = bild(s.g, s.f);
  if (!r) return 'kein scharfes Bild';
  if (r.b < 0) return 'virtuell, aufrecht, vergrößert';
  return `reell, umgekehrt, ${s.g > 2 * s.f ? 'verkleinert' : s.g < 2 * s.f ? 'vergrößert' : 'gleich groß'}`;
};
const zahl = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
export default (el) => sim(el, {
  alt: 'Ein Gegenstand vor einer Sammellinse, die besonderen Strahlen und das entstehende Bild.', hoehe: (b) => Math.max(250, Math.min(370, b * 0.6)),
  regler: [{ id: 'g', name: 'Gegenstandsweite g', min: 3, max: 30, schritt: 1, wert: 15, einheit: 'cm' }, { id: 'f', name: 'Brennweite f', min: 5, max: 10, schritt: 1, wert: 6, einheit: 'cm' }],
  schalter: [{ id: 'bs', name: 'Brennpunktstrahl zeigen', wert: false }],
  ziehAchse: 'x', zieh: (s, x, y, a, c) => { if (a !== 'ab') { const { k, xl } = masse(c, s); s.g = Math.max(3, Math.min(30, Math.round((xl - x) / k))); } },
  anzeige: (s) => { const r = bild(s.g, s.f); return [['Gegenstandshöhe', `${G} cm`], ['Bildweite b', !r ? 'keine' : r.b < 0 ? `${zahl(-r.b)} cm (vor der Linse)` : `${zahl(r.b)} cm`], ['Bildhöhe', r ? `${zahl(Math.abs(r.B))} cm` : 'keine'], ['Das Bild ist', art(s)]]; },
  zeichne(c, s) {
    const { k, xl, ky, m } = masse(c, s), r = bild(s.g, s.f);
    const X = (x) => xl + x * k, Y = (y) => m - y * ky;
    const H = Math.min(m - 14, c.h - m - 14);
    c.linie(4, m, c.b - 4, m, c.F.linie, 1.5);
    c.ctx.globalAlpha = 0.75; c.ctx.beginPath(); c.ctx.ellipse(xl, m, 9, H, 0, 0, 7); c.ctx.fillStyle = c.F.wasser; c.ctx.fill(); c.ctx.globalAlpha = 1;
    c.linie(xl, m - H, xl, m + H, c.F.blau, 1); c.linie(xl, 0, xl, c.h, c.F.blau, 1, [3, 6]);
    const P = [-s.g, G];
    // Strahlen: Punkt auf der Linsenebene und Steigung dahinter
    const liste = [[G, -G / s.f, c.F.orange], [0, -G / s.g, c.F.violett]];
    if (s.bs && s.g !== s.f) liste.push([(-G * s.f) / (s.g - s.f), 0, c.F.tuerkis]);
    const rechts = (c.b - xl) / k;
    for (const [y0, st, farbe] of liste) {
      strahl(c, X(P[0]), Y(P[1]), X(0), Y(y0), farbe, 2);
      strahl(c, X(0), Y(y0), X(rechts), Y(y0 + st * rechts), farbe, 2);
      if (r && r.b < 0) c.linie(X(0), Y(y0), X(r.b), Y(y0 + st * r.b), farbe, 1.5, [5, 5]);
    }
    c.pfeil(X(-s.g), m, X(-s.g), Y(G), c.F.gruen, { dicke: 4 });
    c.text('G', X(-s.g) - 11, Y(G / 2), { fett: true, farbe: c.F.gruen, grund: true });
    if (r && X(r.b) > 6 && X(r.b) < c.b - 6 && Y(-r.B) > 2 && Y(-r.B) < c.h - 2) {
      c.ctx.globalAlpha = r.b < 0 ? 0.6 : 1; c.pfeil(X(r.b), m, X(r.b), Y(-r.B), c.F.rot, { dicke: 4 }); c.ctx.globalAlpha = 1;
      c.text('B', X(r.b) + 11, r.b < 0 ? Y(-r.B / 2) : m - 11, { fett: true, farbe: c.F.rot, grund: true });
    } else if (r) c.text('Bild außerhalb der Zeichnung', c.b - 6, c.h - 10, { aus: 'right', gr: 12, grund: true });
    // Beschriftung F und 2F dorthin, wo sie von Strahlen und Pfeilen am weitesten entfernt ist
    const wege = liste.flatMap(([y0, st]) => [[X(P[0]), Y(P[1]), X(0), Y(y0)], [X(0), Y(y0), X(rechts), Y(y0 + st * rechts)], ...(r && r.b < 0 ? [[X(0), Y(y0), X(r.b), Y(y0 + st * r.b)]] : [])]);
    wege.push([X(-s.g), m, X(-s.g), Y(G)]);
    if (r) wege.push([X(r.b), m, X(r.b), Y(-r.B)]);
    // auch die Buchstaben G und B und schon gesetzte Beschriftungen freihalten
    const sperre = (px, py, halb) => wege.push([px - halb, py, px + halb, py]);
    sperre(X(-s.g) - 11, Y(G / 2), 6);
    if (r) sperre(X(r.b) + 11, r.b < 0 ? Y(-r.B / 2) : m - 11, 6);
    sperre(48, 20, 48);
    const frei = (px, py, halb) => Math.min(...wege.map(([x1, y1, x2, y2]) => { let d = 1e9; for (let i = 0; i <= 200; i++) { const x = x1 + ((x2 - x1) * i) / 200, y = y1 + ((y2 - y1) * i) / 200; d = Math.min(d, Math.hypot(Math.max(0, Math.abs(x - px) - halb), Math.max(0, Math.abs(y - py) - 7))); } return d; }));
    for (const [x, n] of [[-2 * s.f, '2F'], [-s.f, 'F'], [s.f, 'F'], [2 * s.f, '2F']]) {
      if (X(x) < 8 || X(x) > c.b - 8) continue;
      const halb = n.length * 4, orte = [[0, 14], [0, -14], [-13, 14], [13, 14], [-13, -14], [13, -14], [0, 26], [0, -26], [-18, 26], [18, 26], [-18, -26], [18, -26], [0, 40]].map(([dx, dy]) => [X(x) + dx, m + dy]);
      const [tx, ty] = orte.find(([a, b]) => frei(a, b, halb) > 4) || orte.reduce((p, q) => (frei(q[0], q[1], halb) > frei(p[0], p[1], halb) ? q : p));
      c.kreis(X(x), m, 3.5, c.F.text); c.text(n, tx, ty, { gr: 12 }); sperre(tx, ty, halb);
    }
    [['Parallelstrahl', c.F.orange], ['Mittelpunktstrahl', c.F.violett], ...(liste.length > 2 ? [['Brennpunktstrahl', c.F.tuerkis]] : [])].forEach(([n, farbe], i) => c.text(n, 6, 12 + i * 16, { aus: 'left', gr: 12, farbe, grund: true }));
  },
});
// Maßstab: waagerecht in cm, senkrecht gestreckt
function masse(c) {
  const k = c.b / 66, m = c.h * 0.46;
  return { k, m, xl: 33 * k, ky: Math.min(k * 2.6, c.h / 24) };
}
