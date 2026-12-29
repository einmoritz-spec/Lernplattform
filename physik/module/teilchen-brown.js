// Brownsche Bewegung: ein großes Körnchen wird von vielen kleinen Wasserteilchen gestoßen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const N = 150, R = 4;
function start(s, b, h) {
  s.mass = `${b}|${h}`; s.k = { x: b / 2, y: h / 2, vx: 0, vy: 0 }; s.spurP = [[b / 2, h / 2]];
  s.p = Array.from({ length: N }, () => { let x, y; do { x = R + Math.random() * (b - 2 * R); y = R + Math.random() * (h - 2 * R); } while (Math.hypot(x - b / 2, y - h / 2) < 40); const w = Math.random() * 6.283; return { x, y, vx: Math.cos(w), vy: Math.sin(w) }; });
}
export default (el) => sim(el, {
  alt: 'Ein großes Körnchen zittert zwischen vielen kleinen, schnellen Wasserteilchen und zieht eine zackige Spur.', hoehe: () => 300, lauf: 'gleich',
  regler: [{ id: 'gr', name: 'Größe des Körnchens', min: 10, max: 34, schritt: 4, wert: 18, text: (v) => (v < 17 ? 'klein' : v < 27 ? 'mittel' : 'groß') }, { id: 'temp', name: 'Temperatur des Wassers', min: 0, max: 90, schritt: 10, wert: 20, einheit: '°C' }],
  schalter: [{ id: 'wasser', name: 'Wasserteilchen zeigen', wert: true }, { id: 'spur', name: 'Spur zeigen', wert: true }],
  start: (s) => { s.p = null; },
  geaendert: (s, id) => { if (id === 'gr' && s.k) s.spurP = [[s.k.x, s.k.y]]; },
  schritt: (s, dt) => {
    if (!s.p) return;
    const [b, h] = s.mass.split('|').map(Number), K = s.k, G = s.gr, M = (G / 7) ** 2 * 4;
    const v = 150 * Math.sqrt((s.temp + 273) / 293);
    for (let n = 0; n < 2; n++) {
      const t = dt / 2;
      K.x += K.vx * t; K.y += K.vy * t;
      if (K.x < G) { K.x = G; K.vx = Math.abs(K.vx); } if (K.x > b - G) { K.x = b - G; K.vx = -Math.abs(K.vx); }
      if (K.y < G) { K.y = G; K.vy = Math.abs(K.vy); } if (K.y > h - G) { K.y = h - G; K.vy = -Math.abs(K.vy); }
      for (const q of s.p) {
        const l0 = Math.hypot(q.vx, q.vy) || 1; q.vx *= v / l0; q.vy *= v / l0;
        q.x += q.vx * t; q.y += q.vy * t;
        if (q.x < R) q.vx = Math.abs(q.vx); if (q.x > b - R) q.vx = -Math.abs(q.vx);
        if (q.y < R) q.vy = Math.abs(q.vy); if (q.y > h - R) q.vy = -Math.abs(q.vy);
        const dx = q.x - K.x, dy = q.y - K.y, l = Math.hypot(dx, dy), m = G + R;
        if (l >= m || !l) continue;
        const nx = dx / l, ny = dy / l, rel = (q.vx - K.vx) * nx + (q.vy - K.vy) * ny;
        q.x = K.x + nx * m; q.y = K.y + ny * m;
        if (rel >= 0) continue;
        const j = (-2 * rel) / (1 + 1 / M); // elastischer Stoß, Wasserteilchen hat die Masse 1
        q.vx += j * nx; q.vy += j * ny; K.vx -= (j / M) * nx; K.vy -= (j / M) * ny;
      }
    }
    const z = s.spurP.at(-1);
    if (Math.hypot(K.x - z[0], K.y - z[1]) > 3) { s.spurP.push([K.x, K.y]); if (s.spurP.length > 400) s.spurP.shift(); }
  },
  zeichne(c, s) {
    const b = Math.min(c.b - 16, 440), h = c.h - 16, x0 = (c.b - b) / 2, y0 = 8;
    if (!s.p || s.mass !== `${b}|${h}`) start(s, b, h);
    c.kasten(x0, y0, b, h, c.F.grund, { r: 8, rand: c.F.text });
    if (s.wasser) for (const q of s.p) c.kreis(x0 + q.x, y0 + q.y, R, c.F.wasser, c.F.blau, 1);
    if (s.spur) c.zug(s.spurP.map(([x, y]) => [x0 + x, y0 + y]), c.F.rot, 2);
    c.kreis(x0 + s.k.x, y0 + s.k.y, s.gr, c.F.braun, c.F.text, 1.5);
  },
});
