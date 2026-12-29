// Feldlinien von Stabmagneten, berechnet aus Polen auf den Stirnflächen; Kompass und zweiter Magnet verschiebbar
import { sim } from '../../gemeinsam/nawi/js/sim.js';
// Magnet: Mitte (x, y) in Bildeinheiten, richtung +1: Nordpol rechts. Breite der Fläche 100 × H Einheiten
const LANG = 30, DICK = 9;
const pole = (m) => [-3, -1.5, 0, 1.5, 3].flatMap((dy) => [{ x: m.x + m.r * (LANG / 2 - 1.5), y: m.y + dy, q: 1 }, { x: m.x - m.r * (LANG / 2 - 1.5), y: m.y + dy, q: -1 }]);
const feld = (p, x, y) => { let bx = 0, by = 0; for (const a of p) { const dx = x - a.x, dy = y - a.y, r3 = Math.max(1, dx * dx + dy * dy) ** 1.5; bx += (a.q * dx) / r3; by += (a.q * dy) / r3; } return [bx, by]; };
const drin = (ms, x, y, rand = 0) => ms.some((m) => Math.abs(x - m.x) < LANG / 2 + rand && Math.abs(y - m.y) < DICK / 2 + rand);
// eine Linie verfolgen; v = +1 vom Nordpol weg, −1 rückwärts vom Südpol weg
function linie(ms, p, x, y, v, H) {
  const l = [[x, y]];
  for (let i = 0; i < 700; i++) {
    const [ax, ay] = feld(p, x, y), a = Math.hypot(ax, ay) || 1, mx = x + (v * 0.5 * ax) / a, my = y + (v * 0.5 * ay) / a;
    const [bx, by] = feld(p, mx, my), b = Math.hypot(bx, by) || 1; x += (v * bx) / b; y += (v * by) / b;
    l.push([x, y]);
    if (drin(ms, x, y)) return { l, trifft: true };
    if (x < -40 || x > 140 || y < -40 || y > H + 40) break;
  }
  return { l, trifft: false };
}
function starts(m, pol) { // Punkte rund um ein Ende des Magneten
  const s = m.r * pol, xe = m.x + (s * LANG) / 2, a = 0.6;
  return [...[-3.6, -1.6, 0, 1.6, 3.6].map((dy) => [xe + s * a, m.y + dy]), ...[2.5, 7].flatMap((dx) => [[xe - s * dx, m.y - DICK / 2 - a], [xe - s * dx, m.y + DICK / 2 + a]])];
}
const magnete = (s) => [{ x: s.x1, y: s.y1, r: 1 }, ...(s.zwei ? [{ x: s.x2, y: s.y2, r: s.lage === 'an' ? 1 : -1 }] : [])];
const kraft = (a, b) => { let fx = 0, fy = 0; for (const i of pole(a)) for (const j of pole(b)) { const dx = j.x - i.x, dy = j.y - i.y, r3 = Math.hypot(dx, dy) ** 3; fx += (i.q * j.q * dx) / r3; fy += (i.q * j.q * dy) / r3; } return [fx, fy]; }; // Kraft auf b

export default (el) => sim(el, {
  alt: 'Feldlinien um einen oder zwei Stabmagneten mit verschiebbarem Kompass.', hoehe: (b) => Math.round(Math.min(380, Math.max(270, b * 0.55))),
  wahl: [{ id: 'lage', name: 'Zweiter Magnet zeigt dem ersten', werte: { an: 'den Südpol', ab: 'den Nordpol' }, wert: 'an' }],
  schalter: [{ id: 'zwei', name: 'Zweiter Magnet', wert: false }, { id: 'linien', name: 'Feldlinien zeigen', wert: true }],
  zieh: (s, x, y, art, c) => {
    const k = 100 / c.b, u = x * k, v = y * k, H = c.h * k;
    if (art === 'an') {
      const d = (px, py) => Math.hypot(u - px, v - py);
      s.greif = d(s.kx, s.ky) < 8 ? 'k' : s.zwei && Math.abs(u - s.x2) < LANG / 2 + 2 && Math.abs(v - s.y2) < DICK / 2 + 3 ? '2' : Math.abs(u - s.x1) < LANG / 2 + 2 && Math.abs(v - s.y1) < DICK / 2 + 3 ? '1' : 'k';
      s.dx = s.greif === 'k' ? 0 : s['x' + s.greif] - u; s.dy = s.greif === 'k' ? 0 : s['y' + s.greif] - v;
    }
    const nx = u + s.dx, ny = v + s.dy;
    if (s.greif === 'k') { const x2 = Math.max(4, Math.min(96, nx)), y2 = Math.max(4, Math.min(H - 4, ny)); if (!drin(magnete(s), x2, y2, 3.5)) { s.kx = x2; s.ky = y2; } return; }
    s.bewegt = s.bewegt || s.greif !== 'k';
    const m = s.greif, o = m === '1' ? '2' : '1', px = Math.max(LANG / 2, Math.min(100 - LANG / 2, nx)), py = Math.max(DICK / 2, Math.min(H - DICK / 2, ny));
    if (!s.zwei || Math.abs(px - s['x' + o]) > LANG + 2 || Math.abs(py - s['y' + o]) > DICK + 2) { s['x' + m] = px; s['y' + m] = py; }
  },
  start: (s) => { s.x1 = 0; },
  geaendert: (s, id) => { if (id === 'lage' && !s.zwei) s.zwei = true; },
  anzeige: (s) => {
    if (!s.zwei) return [['Kompass', 'ziehe ihn um den Magneten']];
    const [a, b] = magnete(s), [fx, fy] = kraft(a, b), zieht = fx * (b.x - a.x) + fy * (b.y - a.y) < 0;
    return [['Die beiden Magnete', zieht ? 'ziehen sich an' : 'stoßen sich ab']];
  },
  zeichne(c, s) {
    const k = c.b / 100, H = c.h / k;
    if (!s.x1) { s.x1 = 24; s.y1 = H * 0.4; s.x2 = 76; s.y2 = H * 0.4; s.kx = 50; s.ky = H * 0.78; }
    const knopf = el.querySelector('[data-h="zwei"]'); if (knopf) knopf.checked = s.zwei;
    // ein einzelner Magnet liegt in der Mitte, zwei liegen nebeneinander
    if (!s.bewegt) s.x1 = s.zwei ? 24 : 50;
    if (s.zwei && Math.abs(s.x1 - s.x2) <= LANG + 2 && Math.abs(s.y1 - s.y2) <= DICK + 2) { s.x1 = 24; s.x2 = 76; }
    const ms = magnete(s);
    while (drin(ms, s.kx, s.ky, 3.5)) s.ky = s.ky + 4 < H - 4 ? s.ky + 4 : 4;
    const p = ms.flatMap(pole), P = ([x, y]) => [x * k, y * k];
    c.kasten(0, 0, c.b, c.h, c.F.grund);
    if (s.linien) {
      const zeichneLinie = (l) => {
        c.zug(l.map(P), c.F.grau, 1.4);
        let i = Math.min(Math.floor(l.length / 2), 20);
        const [x, y] = P(l[i]), [bx, by] = feld(p, ...l[i]), w = Math.atan2(by, bx);
        if (x > 6 && x < c.b - 6 && y > 6 && y < c.h - 6 && l.length > 10) c.zug([[x + 5 * Math.cos(w), y + 5 * Math.sin(w)], [x + 5 * Math.cos(w + 2.5), y + 5 * Math.sin(w + 2.5)], [x + 5 * Math.cos(w - 2.5), y + 5 * Math.sin(w - 2.5)]], c.F.grau, 0, { zu: true, fuell: c.F.text });
      };
      for (const m of ms) {
        for (const [x, y] of starts(m, 1)) zeichneLinie(linie(ms, p, x, y, 1, H).l);
        // rückwärts vom Südpol: nur Linien, die nicht schon von einem Nordpol kommen
        for (const [x, y] of starts(m, -1)) { const r = linie(ms, p, x, y, -1, H); if (!r.trifft) zeichneLinie(r.l.slice().reverse()); }
      }
    }
    for (const m of ms) {
      const x = (m.x - LANG / 2) * k, y = (m.y - DICK / 2) * k, b = (LANG / 2) * k, h = DICK * k;
      c.kasten(x, y, b, h, m.r > 0 ? c.F.gruen : c.F.rot); c.kasten(x + b, y, b, h, m.r > 0 ? c.F.rot : c.F.gruen); c.kasten(x, y, 2 * b, h, null, { rand: c.F.text, dicke: 1.5 });
      c.text(m.r > 0 ? 'S' : 'N', x + b / 2, y + h / 2, { farbe: c.F.karte, fett: true, gr: 16 }); c.text(m.r > 0 ? 'N' : 'S', x + 1.5 * b, y + h / 2, { farbe: c.F.karte, fett: true, gr: 16 });
    }
    if (s.zwei) {
      const [fx, fy] = kraft(ms[0], ms[1]), a = Math.hypot(fx, fy) || 1, L = Math.min(16, 6 + 120 * Math.sqrt(a)) * k;
      ms.forEach((m, i) => { const v = i ? 1 : -1, x = m.x * k, y = (m.y + DICK / 2) * k + 10; c.pfeil(x, y, x + (v * L * fx) / a, y + (v * L * fy) / a, c.F.rot, { dicke: 4 }); });
    }
    const [bx, by] = feld(p, s.kx, s.ky), w = Math.atan2(by, bx), kx = s.kx * k, ky = s.ky * k, r = Math.max(15, 4.2 * k);
    c.kreis(kx, ky, r, c.F.karte, c.F.text, 2);
    const spitze = (a, f) => c.zug([[kx + Math.cos(a) * r * 0.85, ky + Math.sin(a) * r * 0.85], [kx - Math.sin(a) * r * 0.24, ky + Math.cos(a) * r * 0.24], [kx + Math.sin(a) * r * 0.24, ky - Math.cos(a) * r * 0.24]], f, 0, { zu: true, fuell: f });
    spitze(w, c.F.rot); spitze(w + Math.PI, c.F.metall); c.kreis(kx, ky, 2.5, c.F.text);
    c.text('Kompass', kx, ky + r + 10 > c.h - 6 ? ky - r - 10 : ky + r + 10, { gr: 12, grund: true });
  },
});
