// Umströmung eines Tragflächenprofils: ebene Potentialströmung um ein Joukowski-Profil (mit Kutta-Bedingung),
// Kräfte für ein kleines Flugzeug aus F = c · ρ/2 · v² · A. Der Strömungsabriss ist nur angedeutet.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const MX = -0.08, MY = 0.09, R = Math.hypot(1 - MX, MY), BETA = Math.asin(MY / R), RAD = Math.PI / 180;
const ABRISS = 15, DT = 0.06, FLAECHE = 16, FG = 10; // Flügelfläche in m², Gewichtskraft in kN
const ca = (a) => (a <= ABRISS ? 0.08 * (a + 4) : Math.max(0.8, 1.52 - 0.13 * (a - ABRISS)));
const cw = (a) => 0.02 + ca(a) ** 2 / 20 + (a > ABRISS ? 0.03 * (a - 14) : 0);
const kN = (c, v) => (c * 0.6 * v * v * FLAECHE) / 1000;
const mal = (a, b, c, d) => [a * c - b * d, a * d + b * c];
// W = dF/dζ und J = dz/dζ an der Stelle ζ = (x, y)
function feld(x, y, al) {
  const dx = x - MX, dy = y - MY, n = dx * dx + dy * dy, ix = dx / n, iy = -dy / n; // 1/(ζ−μ)
  const [qx, qy] = mal(ix, iy, ix, iy), [bx, by] = mal(qx, qy, Math.cos(al), Math.sin(al));
  const g = 2 * R * Math.sin(al + BETA); // Γ/(2πU)
  const W = [Math.cos(al) - R * R * bx - g * iy, -Math.sin(al) - R * R * by + g * ix];
  const m = x * x + y * y, ux = x / m, uy = -y / m, [vx, vy] = mal(ux, uy, ux, uy);
  return { W, J: [1 - vx, -vy] };
}
const bild = (x, y) => { const m = x * x + y * y; return [x + x / m, y - y / m]; }; // z = ζ + 1/ζ
const speicher = {};
function linien(grad) {
  if (speicher[grad]) return speicher[grad];
  const al = Math.min(grad, ABRISS) * RAD, co = Math.cos(al), si = Math.sin(al);
  const welt = ([x, y]) => [x * co + y * si, -x * si + y * co];
  const tempo = (x, y) => { const { W, J } = feld(x, y, al), n = Math.max(1e-3, J[0] * J[0] + J[1] * J[1]); return [W[0] / n, -W[1] / n, Math.hypot(...W) / Math.sqrt(n)]; };
  return (speicher[grad] = [-2.7, -1.9, -1.25, -0.75, -0.38, -0.08, 0.22, 0.55, 1, 1.6, 2.4].map((y0) => {
    // Start weit vorn, alle an derselben Stelle x = −5
    const s0 = -5, h0 = y0 - 0.05 - 0.035 * grad, zx = s0 * co - h0 * si, zy = s0 * si + h0 * co;
    const wx = zx * zx - zy * zy - 4, wy = 2 * zx * zy, r = Math.hypot(wx, wy);
    let qx = Math.sqrt((r + wx) / 2), qy = Math.sign(wy || 1) * Math.sqrt((r - wx) / 2);
    if (qx * zx + qy * zy < 0) { qx = -qx; qy = -qy; }
    let x = (zx + qx) / 2, y = (zy + qy) / 2, oben = false;
    const p = [welt(bild(x, y))];
    for (let n = 0; n < 500 && p[p.length - 1][0] < 5.5; n++) {
      let rest = DT;
      for (let k = 0; k < 60 && rest > 1e-6; k++) {
        const [u, v, betrag] = tempo(x, y), d = Math.min(rest, 0.025 / Math.max(0.2, betrag));
        const [u2, v2] = tempo(x + (u * d) / 2, y + (v * d) / 2);
        x += u2 * d; y += v2 * d; rest -= d;
        const a = x - MX, b = y - MY, l = Math.hypot(a, b); if (l < R * 1.004) { x = MX + (a / l) * R * 1.004; y = MY + (b / l) * R * 1.004; }
      }
      const z = bild(x, y); if (Math.abs(z[0]) < 0.3 && z[1] > 0) oben = true;
      p.push(welt(z));
    }
    return { p, oben };
  }));
}
export default (el) => sim(el, {
  alt: 'Luft strömt um den Querschnitt einer Tragfläche, wird hinter ihr nach unten gelenkt. Pfeile zeigen Auftrieb und Luftwiderstand.', hoehe: (b) => Math.max(270, Math.min(370, b * 0.6)),
  lauf: 'gleich',
  regler: [{ id: 'a', name: 'Anstellwinkel', min: -6, max: 22, schritt: 1, wert: 4, einheit: '°' }, { id: 'v', name: 'Fluggeschwindigkeit', min: 20, max: 60, schritt: 1, wert: 40, einheit: 'm/s' }],
  schalter: [{ id: 'marken', name: 'Rauchmarken: gleichzeitig gestartet', wert: true }, { id: 'druck', name: 'Druck an der Oberfläche zeigen', wert: false }],
  start: (s) => { s.lauf = 3.6; },
  schritt: (s, dt) => { s.lauf += (dt * s.v) / 40; },
  anzeige: (s) => { const a = kN(ca(s.a), s.v); return [['Auftrieb', `${de(a, 1)} kN`], ['Gewichtskraft', `${FG} kN`], ['Luftwiderstand', `${de(kN(cw(s.a), s.v), 1)} kN`], ['Auftrieb reicht', a < FG - 0.7 ? 'nicht, es sinkt' : a > FG + 0.7 ? 'mehr als genug' : 'genau, Höhe bleibt'], ...(s.a > ABRISS ? [['Strömung', 'abgerissen']] : [])]; },
  zeichne(c, s) {
    const k = c.b / 8.6, cx = c.b / 2, cy = c.h * 0.54, X = (x) => cx + x * k, Y = (y) => cy - y * k, ab = s.a > ABRISS;
    const al = s.a * RAD, al0 = Math.min(s.a, ABRISS) * RAD, co = Math.cos(al), si = Math.sin(al);
    const L = linien(s.a);
    const punkt = (l, i) => {
      let [x, y] = l.p[i];
      if (ab && l.oben && x > -1.4) { let j = 0; while (j < i && l.p[j][0] <= -1.4) j++; const [x1, y1] = l.p[j], weit = x - x1; y = Math.max(y, y1 - 0.04 * weit) + 0.12 * Math.min(1, weit) * Math.sin(3.2 * x - 7 * (s.lauf || 0) + y1 * 4); }
      return [X(x), Y(y)];
    };
    for (const l of L) c.zug(l.p.map((_, i) => punkt(l, i)), c.F.linie, 1.5);
    if (ab) for (const [x, y, r] of [[0.1, 0.05, 0.3], [1.1, -0.15, 0.38], [2.3, -0.35, 0.45]]) { const w = -(s.lauf || 0) * 5, p = []; for (let j = 0; j <= 20; j++) { const t = w + j * 0.27, q = (r * (j + 6)) / 26; p.push([X(x + q * Math.cos(t)), Y(y - q * Math.sin(t))]); } c.zug(p, c.F.grau, 1.5); }
    // Profil
    const um = [];
    for (let j = 0; j <= 120; j++) { const f = (j / 120) * 2 * Math.PI, [x, y] = bild(MX + R * Math.cos(f), MY + R * Math.sin(f)); um.push([X(x * co + y * si), Y(-x * si + y * co)]); }
    c.zug(um, c.F.text, 1.5, { zu: true, fuell: c.F.metall });
    if (s.marken) {
      // Marken, die gleichzeitig gestartet sind, werden verbunden (oben und unten getrennt)
      const T = 1.2, wellen = new Map();
      L.forEach((l) => { for (let t = (s.lauf || 0) % T; t / DT < l.p.length - 1; t += T) {
        const i = Math.floor(t / DT), [x, y] = punkt(l, i), [x2, y2] = punkt(l, i + 1), q = t / DT - i, nr = Math.floor(((s.lauf || 0) - t) / T + 0.5);
        const w = wellen.get(nr) || { oben: [], unten: [] }; wellen.set(nr, w); w[l.oben ? 'oben' : 'unten'].push([x + q * (x2 - x), y + q * (y2 - y)]);
      } });
      for (const [nr, w] of wellen) { const f = ((nr % 2) + 2) % 2 ? c.F.blau : c.F.gruen; for (const p of [w.oben, w.unten]) { if (!ab) c.zug(p, f, 1.5); for (const [x, y] of p) c.kreis(x, y, 3, f); } }
    }
    if (s.druck) {
      for (let j = 1; j < 26; j++) {
        const f = -BETA + (j / 26) * 2 * Math.PI, x = MX + R * Math.cos(f), y = MY + R * Math.sin(f), { W, J } = feld(x, y, al0);
        const jb = Math.hypot(...J); if (jb < 0.08) continue;
        let cp = 1 - (Math.hypot(...W) / jb) ** 2;
        const [zx, zy] = bild(x, y); if (ab && zy > 0) cp = Math.max(cp, -0.6);
        const [nx0, ny0] = mal(J[0] / jb, J[1] / jb, Math.cos(f), Math.sin(f)), nx = nx0 * co + ny0 * si, ny = -nx0 * si + ny0 * co;
        const px = X(zx * co + zy * si), py = Y(-zx * si + zy * co), lg = Math.min(2.4, Math.abs(cp)) * 0.55 * k;
        if (lg < 5) continue;
        const aussen = [px + nx * lg, py - ny * lg];
        if (cp < 0) c.pfeil(px, py, ...aussen, c.F.tuerkis, { dicke: 2 }); else c.pfeil(...aussen, px, py, c.F.braun, { dicke: 2 });
      }
    }
    // Kräfte, Angriffspunkt bei einem Viertel der Flügeltiefe
    const ax = X(-1 * co), ay = Y(si), sk = (c.h * 0.33) / 16;
    const a = Math.max(-6, Math.min(19, kN(ca(s.a), s.v))), w = Math.min(14, kN(cw(s.a), s.v));
    c.pfeil(ax, ay, ax, ay - a * sk, c.F.rot, { dicke: 5 });
    c.pfeil(ax, ay, ax + Math.max(16, w * sk), ay, c.F.rot, { dicke: 5 });
    c.kreis(ax, ay, 4, c.F.rot);
    c.text('Auftrieb', ax - 8, Math.max(14, Math.min(c.h - 40, ay - a * sk * 0.8)), { aus: 'right', farbe: c.F.rot, fett: true, grund: true });
    c.text('Widerstand', ax + 6, ay + (s.a > 9 ? -14 : 16), { aus: 'left', farbe: c.F.rot, fett: true, grund: true });
    if (s.druck) { c.text('Sog', 10, c.h - 30, { aus: 'left', farbe: c.F.tuerkis, fett: true, grund: true }); c.text('Überdruck', 10, c.h - 13, { aus: 'left', farbe: c.F.braun, fett: true, grund: true }); }
    c.text('Luft strömt nach rechts', c.b - 8, c.h - 13, { aus: 'right', farbe: c.F.grau, gr: 12, grund: true });
  },
});
