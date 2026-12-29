// Bragg-Reflexion: Glanzwinkel drehen, Gangunterschied und Intensität
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const D = { nacl: 282, lif: 201 }, LA = 71.1, LB = 63.2; // Molybdän Kα und Kβ in pm
const grad = Math.PI / 180;
// Vielstrahlinterferenz an 12 Netzebenen
const spitze = (th, d, l) => { const u = (2 * Math.PI * d * Math.sin(th * grad)) / l, n = 12, q = Math.sin(u); return Math.abs(q) < 1e-6 ? 1 : (Math.sin(n * u) / (n * q)) ** 2; };
const I = (th, d) => (th < 2 ? 0 : (100 * spitze(th, d, LA) + 30 * spitze(th, d, LB)) * Math.min(1, (6 / th) ** 0.9));
export default (el) => sim(el, {
  alt: 'Zwei Strahlen werden an benachbarten Netzebenen reflektiert. Darunter die Intensität über dem Glanzwinkel.', hoehe: 370,
  wahl: [{ id: 'k', name: 'Kristall', werte: { nacl: 'Kochsalz', lif: 'Lithiumfluorid' }, wert: 'nacl' }],
  regler: [{ id: 'th', name: 'Glanzwinkel ϑ', min: 3, max: 30, schritt: 0.1, wert: 5, einheit: '°' }],
  anzeige: (s) => [['Netzebenenabstand d', `${D[s.k]} pm`], ['Gangunterschied 2d·sin ϑ', `${de(2 * D[s.k] * Math.sin(s.th * grad), 1)} pm`], ['in Wellenlängen (Kα, 71,1 pm)', de((2 * D[s.k] * Math.sin(s.th * grad)) / LA, 2)]],
  zeichne(c, s) {
    const F = c.F, m = c.b / 2, y1 = 92, a = (D[s.k] / 282) * 56, y2 = y1 + a, t = s.th * grad, co = Math.cos(t), si = Math.sin(t), L = Math.min(150, m - 20);
    for (const y of [y1, y2]) { c.linie(14, y, c.b - 14, y, F.linie, 1.5); for (let x = m % 36; x < c.b - 8; x += 36) if (x > 12) c.kreis(x, y, 5, F.metall); }
    for (const y of [y1, y2]) { const l = Math.min(L, (y - 14) / si); c.pfeil(m - l * co, y - l * si, m - l * co * 0.45, y - l * si * 0.45, F.blau, { dicke: 2 }); c.linie(m - l * co, y - l * si, m, y, F.blau, 2); c.pfeil(m, y, m + l * co, y - l * si, F.blau, { dicke: 2 }); }
    // Umwege des unteren Strahls: je d·sin ϑ
    const w = a * si; c.linie(m, y2, m - w * co, y2 - w * si, F.rot, 5); c.linie(m, y2, m + w * co, y2 - w * si, F.rot, 5); c.linie(m, y1, m - w * co, y2 - w * si, F.grau, 1, [3, 3]); c.linie(m, y1, m + w * co, y2 - w * si, F.grau, 1, [3, 3]);
    c.linie(m, y1, m, y2, F.text, 1.5); c.text('d', m + 8, (y1 + y2) / 2 + 4, { fett: true, grund: true });
    c.text('rot: Umweg', c.b - 12, y2 + 20, { aus: 'right', farbe: F.rot, gr: 12 });
    const p = []; for (let th = 3; th <= 30; th += 0.08) p.push([th, I(th, D[s.k])]);
    c.diagramm({ x: 36, y: 200, b: c.b - 50, h: 130, xMax: 30, yMax: 100, yName: 'Intensität am Zählrohr', xName: 'ϑ in Grad', kurven: [{ p, farbe: F.orange }], punkte: [{ x: s.th, y: Math.min(100, I(s.th, D[s.k])), farbe: F.blau, r: 6 }] });
  },
});
