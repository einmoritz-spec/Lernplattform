// Auto in der Linkskurve: reicht die Haftreibung als Radialkraft?
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const MU = { trocken: 0.9, nass: 0.5, eis: 0.1 };
const M = 1200;
const wert = (s) => { const v = s.v / 3.6, F = (M * v * v) / s.r, max = MU[s.n] * M * 9.81; return { v, F, max, ok: F <= max, rb: (v * v) / (MU[s.n] * 9.81) }; };
export default (el) => sim(el, {
  alt: 'Von oben: Ein Auto fährt durch eine Kurve. Ist es zu schnell, verlässt es die Spur.', hoehe: (b) => Math.min(360, Math.max(300, b * 0.55)), lauf: true,
  wahl: [{ id: 'n', name: 'Straße', werte: { trocken: 'trocken', nass: 'nass', eis: 'Eis' }, wert: 'nass' }],
  regler: [{ id: 'v', name: 'Tempo', min: 10, max: 100, schritt: 5, wert: 40, einheit: 'km/h' }, { id: 'r', name: 'Kurvenradius', min: 30, max: 100, schritt: 10, wert: 50, einheit: 'm' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.d = 0; s.fertig = false; },
  start: (s) => { s.d = 0; },
  schritt: (s, dt) => { const w = wert(s), ende = s.r * (Math.PI / 2) * (w.ok ? 1 : 1.2); s.d += w.v * dt; if (s.d >= ende) { s.d = ende; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const w = wert(s); return [['nötige Radialkraft', `${de(w.F / 1000, 1)} kN`], ['höchste Haftreibung', `${de(w.max / 1000, 1)} kN`], ['höchstes Tempo', `${de(Math.sqrt(MU[s.n] * 9.81 * s.r) * 3.6, 0)} km/h`]]; },
  zeichne(c, s) {
    const w = wert(s), R = s.r, rand = Math.max(R, 60) + 8;
    const k = Math.min((c.b - 60) / rand, (c.h - 56) / rand);
    const mx = c.b / 2 - (R * k) / 2, my = c.h - 26; // Mittelpunkt links unten, Start rechts davon
    const bogen = (rad, mxx, a1) => Array.from({ length: 41 }, (_, i) => { const a = (i / 40) * a1; return [mxx + rad * k * Math.cos(a), my - rad * k * Math.sin(a)]; });
    c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(0, 0, c.b, c.h); c.ctx.clip();
    c.zug(bogen(R, mx, Math.PI / 2), c.F.linie, Math.max(20, 9 * k));
    c.zug(bogen(R, mx, Math.PI / 2), c.F.karte, 1.5, { strich: [8, 8] });
    // Bahn des Autos: in der Spur Radius r, sonst der größere Radius, den die Reibung schafft
    const rb = w.ok ? R : w.rb, mb = mx + (R - rb) * k, a = s.d / rb;
    if (!w.ok) c.zug(bogen(rb, mb, Math.PI / 2), c.F.blau, 2, { strich: [4, 5] });
    const x = mb + rb * k * Math.cos(a), y = my - rb * k * Math.sin(a), t = [-Math.sin(a), -Math.cos(a)], z = [-Math.cos(a), Math.sin(a)];
    c.ctx.save(); c.ctx.translate(x, y); c.ctx.rotate(-a); c.kasten(-8, -13, 16, 26, c.F.violett, { r: 4 }); c.ctx.restore();
    c.pfeil(x, y, x + t[0] * (14 + s.v * 0.5), y + t[1] * (14 + s.v * 0.5), c.F.blau, { dicke: 3 });
    const F = 14 + Math.min(w.F, w.max) / 200;
    c.pfeil(x, y, x + z[0] * F, y + z[1] * F, c.F.rot, { dicke: 3 });
    c.ctx.restore();
    c.kreis(mx, my, 4, c.F.text); c.text('Mitte', mx, my + 14, { gr: 12, farbe: c.F.grau });
    c.text('v: Tempo', c.b - 8, 14, { aus: 'right', gr: 12, farbe: c.F.blau, fett: true, grund: true });
    c.text('F: Reibung', c.b - 8, 32, { aus: 'right', gr: 12, farbe: c.F.rot, fett: true, grund: true });
    c.text(w.ok ? 'bleibt in der Spur' : 'zu schnell', 8, 14, { aus: 'left', fett: true, grund: true });
  },
});
