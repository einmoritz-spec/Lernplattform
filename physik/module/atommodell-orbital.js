// Orbitale des Wasserstoffatoms als Nachweisorte: Schnitt durch den Kern
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Betragsquadrat der Wellenfunktion in der x-z-Ebene, Längen in Bohrradien, ohne Vorfaktor
const O = {
  '1s': { R: 5, f: (x, z, r) => Math.exp(-2 * r), t: 'n = 1, l = 0, m = 0' },
  '2s': { R: 13, f: (x, z, r) => (2 - r) ** 2 * Math.exp(-r), t: 'n = 2, l = 0, m = 0' },
  '2p': { R: 12, f: (x, z, r) => z * z * Math.exp(-r), t: 'n = 2, l = 1, m = 0' },
  '3d': { R: 22, f: (x, z, r) => (3 * z * z - r * r) ** 2 * Math.exp((-2 * r) / 3), t: 'n = 3, l = 2, m = 0' },
};
for (const o of Object.values(O)) { let max = 0; for (let x = 0; x <= o.R; x += o.R / 400) for (let z = 0; z <= o.R; z += o.R / 400) max = Math.max(max, o.f(x, z, Math.hypot(x, z))); o.max = max; }
export default (el) => sim(el, {
  alt: 'Punktwolke der Nachweisorte eines Elektrons um den Atomkern.', hoehe: (b) => Math.min(350, b), lauf: 'gleich',
  wahl: [{ id: 'o', name: 'Orbital', werte: { '1s': '1s', '2s': '2s', '2p': '2p', '3d': '3d' }, wert: '1s' }],
  start: (s) => { s.p = []; s.rest = 0; },
  geaendert: (s) => { if (s.p.length >= 5000) s.los(); s.p = []; },
  schritt(s, dt) {
    if (s.p.length >= 5000) return 'halt';
    const o = O[s.o]; s.rest += dt * (30 + s.p.length * 0.5);
    let versuche = 0;
    while (s.rest >= 1 && s.p.length < 5000 && versuche++ < 40000) { const x = (2 * Math.random() - 1) * o.R, z = (2 * Math.random() - 1) * o.R; if (Math.random() * o.max < o.f(x, z, Math.hypot(x, z))) { s.p.push([x / o.R, z / o.R]); s.rest -= 1; } }
  },
  anzeige: (s) => [['Nachweise', de(s.p?.length || 0)], ['Quantenzahlen', O[s.o].t], ['Bildbreite', `${de(2 * O[s.o].R * 0.0529, 1)} nm`]],
  zeichne(c, s) {
    const F = c.F, x = c.b / 2, y = c.h / 2, R = Math.min(x, y) - 6;
    c.kasten(x - R, y - R, 2 * R, 2 * R, F.grund, { r: 8 });
    for (const [a, b] of s.p || []) c.kreis(x + a * R, y - b * R, 1.3, F.blau);
    c.kreis(x, y, 4, F.rot);
    c.text('Kern', x + R - 8, y - R + 14, { aus: 'right', farbe: F.rot, fett: true, grund: true }); c.linie(x + 5, y - 5, x + R - 44, y - R + 22, F.rot, 1, [3, 4]);
  },
});
