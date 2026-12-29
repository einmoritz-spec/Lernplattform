// Teilchenmodell: Stoff wählen, Temperatur ändern, Zustand und Teilchenbewegung sehen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Schmelz- und Siedetemperatur in °C bei normalem Luftdruck
const STOFFE = { wasser: [0, 100], alkohol: [-114, 78], queck: [-39, 357], blei: [327, 1749], stick: [-210, -196] };
const zustand = (s) => { const [f, g] = STOFFE[s.stoff]; return s.T < f ? 'fest' : s.T < g ? 'flüssig' : 'gasförmig'; };
const N = 30, SP = 6;

export default (el) => sim(el, {
  alt: 'Teilchen in einem Gefäß. Je höher die Temperatur, desto heftiger bewegen sie sich.', hoehe: (b) => Math.min(320, Math.max(250, b * 0.5)), lauf: 'gleich',
  wahl: [{ id: 'stoff', name: 'Stoff', werte: { wasser: 'Wasser', alkohol: 'Alkohol', queck: 'Quecksilber', blei: 'Blei', stick: 'Stickstoff' }, wert: 'wasser' }],
  regler: [{ id: 'T', name: 'Temperatur', min: -220, max: 400, schritt: 1, wert: 20, einheit: '°C' }],
  start: (s) => { s.p = Array.from({ length: N }, (_, i) => ({ x: 0, y: 0, vx: Math.cos(i * 2.4), vy: Math.sin(i * 2.4), ph: i * 1.7 })); s.alt = ''; },
  anzeige: (s) => [['Zustand', zustand(s)], ['in Kelvin', `etwa ${de(s.T + 273, 0)} K`], ['schmilzt bei', `${de(STOFFE[s.stoff][0])} °C`], ['siedet bei', `${de(STOFFE[s.stoff][1])} °C`]],
  schritt: (s, dt) => { s.dt = dt; },
  zeichne(c, s) {
    const bb = Math.min(380, c.b - 16), bx = (c.b - bb) / 2, by = 8, bh = c.h - 16, r = Math.max(9, Math.min(13, bb / 28)), z = zustand(s);
    c.kasten(bx, by, bb, bh, c.F.grund, { r: 10, rand: c.F.linie });
    const T = s.T + 273, tempo = Math.sqrt(T / 300); // Geschwindigkeit wächst mit der Temperatur
    const d = 2 * r + 2, gx = (i) => c.b / 2 + ((i % SP) - (SP - 1) / 2) * d, gy = (i) => by + bh - r - 3 - Math.floor(i / SP) * d;
    const dt = s.dt || 0, hf = by + bh - Math.ceil((N * 2 * r / bb) * 1.25) * 2 * r; // Oberfläche der Flüssigkeit, darunter liegen die Teilchen dicht
    if (s.alt !== z) { s.p.forEach((p, i) => { if (z === 'gasförmig') { p.x = bx + r + ((i * 0.618) % 1) * (bb - 2 * r); p.y = by + r + ((i * 0.381) % 1) * (bh - 2 * r); } else { p.x = c.b / 2 + ((i % 10) - 4.5) * (bb - 2 * r) / 10; p.y = by + bh - r - Math.floor(i / 10) * d; } }); s.alt = z; }
    s.p.forEach((p, i) => {
      if (z === 'fest') { const a = 0.5 + 3.2 * Math.min(1, T / 600); p.x = gx(i) + a * Math.sin(s.t * 17 + p.ph); p.y = gy(i) + a * Math.cos(s.t * 21 + p.ph * 2.3) * 0.7; }
      else {
        const v = (z === 'flüssig' ? 34 : 120) * tempo;
        if (z === 'flüssig') { p.vx += Math.sin(s.t * 3 + p.ph * 5) * dt * 4; p.vy += Math.cos(s.t * 2.3 + p.ph * 3) * dt * 4 + dt * 1.5; }
        const l = Math.hypot(p.vx, p.vy) || 1; p.vx /= l; p.vy /= l;
        p.x += p.vx * v * dt; p.y += p.vy * v * dt;
        const oben = z === 'flüssig' ? hf : by;
        if (p.x < bx + r) { p.x = bx + r; p.vx = Math.abs(p.vx); } if (p.x > bx + bb - r) { p.x = bx + bb - r; p.vx = -Math.abs(p.vx); }
        if (p.y < oben + r) { p.y = oben + r; p.vy = Math.abs(p.vy); } if (p.y > by + bh - r) { p.y = by + bh - r; p.vy = -Math.abs(p.vy); }
      }
    });
    if (z === 'flüssig') for (let n = 0; n < 2; n++) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = s.p[i], b = s.p[j], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 0.1; if (l < 2 * r) { const k = (2 * r - l) / (2 * l); a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; } }
    for (const p of s.p) c.kreis(Math.max(bx + r, Math.min(bx + bb - r, p.x)), Math.max(by + r, Math.min(by + bh - r, p.y)), r, c.F.blau, c.F.karte, 1.5);
    c.text(z, bx + bb - 10, 24, { aus: 'right', fett: true, gr: 15, grund: true });
  },
});
