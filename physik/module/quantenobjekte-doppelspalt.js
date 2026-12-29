// Doppelspalt mit einzelnen Objekten: Kugeln, Elektronen ohne und mit Weginformation
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const L = 0.35, XM = 3; // Abstand zum Schirm in m, halbe Schirmbreite in µm
const lambda = (U) => { const h = 6.62607e-34, m = 9.10938e-31, e = 1.60218e-19, c = 2.99792e8; return h / Math.sqrt(2 * m * e * U * (1 + (e * U) / (2 * m * c * c))); }; // relativistisch, U in V
const streifen = (s) => ((lambda(s.U * 1000) * L) / (s.g * 1e-6)) * 1e6; // Streifenabstand in µm
function dichte(s, x) {
  if (s.o === 'kugel') return (Math.exp(-(((x - 1) / 0.35) ** 2)) + Math.exp(-(((x + 1) / 0.35) ** 2))) / 1.0;
  const a = streifen(s), u = (Math.PI * x) / (4 * a), huelle = u ? (Math.sin(u) / u) ** 2 : 1; // Spaltbreite = g/4
  return s.w && s.o === 'e' ? huelle / 2 : huelle * Math.cos((Math.PI * x) / a) ** 2;
}
function wurf(s) { for (let i = 0; i < 1000; i++) { const x = (2 * Math.random() - 1) * XM; if (Math.random() < dichte(s, x)) return x; } return 0; }
export default (el) => sim(el, {
  alt: 'Treffer einzelner Objekte hinter einem Doppelspalt auf einem Schirm und ihre Häufigkeit.', hoehe: 330, lauf: 'gleich',
  wahl: [{ id: 'o', name: 'Geschossen werden', werte: { kugel: 'Kügelchen', e: 'Elektronen' }, wert: 'e' }],
  regler: [{ id: 'U', name: 'Beschleunigungsspannung', min: 20, max: 80, schritt: 5, wert: 50, einheit: 'kV' }, { id: 'g', name: 'Spaltabstand', min: 1.5, max: 4, schritt: 0.5, wert: 2, einheit: 'µm' }],
  schalter: [{ id: 'w', name: 'Weginformation: feststellen, durch welchen Spalt', wert: false }],
  start: (s) => { s.p = []; s.hist = new Array(60).fill(0); s.rest = 0; },
  geaendert(s) { if (s.p.length >= 4000) s.los(); s.p = []; s.hist.fill(0); s.rest = 0; s.regler('U', { aus: s.o === 'kugel' }); s.regler('g', { aus: s.o === 'kugel' }); },
  schritt(s, dt) {
    if (s.p.length >= 4000) return 'halt';
    s.rest += dt * (8 + s.p.length * 0.45);
    while (s.rest >= 1 && s.p.length < 4000) { s.rest -= 1; const x = wurf(s); s.p.push([x, Math.random()]); s.hist[Math.min(59, Math.floor(((x + XM) / (2 * XM)) * 60))]++; }
  },
  anzeige: (s) => (s.o === 'kugel' ? [['Treffer', de(s.p?.length || 0)]] : [['Treffer', de(s.p?.length || 0)], ['de-Broglie-Wellenlänge', `${de(lambda(s.U * 1000) * 1e12, 2)} pm`], ['Streifenabstand', s.w ? 'keine Streifen' : `${de(streifen(s), 2)} µm`]]),
  zeichne(c, s) {
    const F = c.F, x0 = 12, b = c.b - 24, X = (x) => x0 + ((x + XM) / (2 * XM)) * b;
    c.text('Schirm: jeder Punkt ist ein Treffer', x0, 12, { aus: 'left', gr: 12, farbe: F.grau });
    c.kasten(x0, 24, b, 130, F.grund, { rand: F.linie, dicke: 1 });
    for (const [x, y] of s.p || []) c.kreis(X(x), 27 + y * 124, 1.6, F.blau);
    c.text('Häufigkeit der Treffer', x0, 172, { aus: 'left', gr: 12, farbe: F.grau });
    const h = s.hist || [], max = Math.max(8, ...h);
    h.forEach((n, i) => c.kasten(x0 + (i * b) / 60 + 0.5, 290 - (n / max) * 100, b / 60 - 1, (n / max) * 100, F.blau));
    c.linie(x0, 290, x0 + b, 290, F.grau, 1.5);
    for (let v = -3; v <= 3; v++) { c.linie(X(v), 290, X(v), 295, F.grau, 1); c.text(de(v), Math.min(c.b - 10, Math.max(10, X(v))), 306, { gr: 11, farbe: F.grau }); }
    c.text('Ort auf dem Schirm in µm', c.b / 2, 321, { gr: 12, farbe: F.grau });
  },
});
