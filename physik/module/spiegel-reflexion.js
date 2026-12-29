// Reflexion am ebenen Spiegel: Einfallswinkel wählen, glatte oder raue Oberfläche
import { sim } from '../../gemeinsam/nawi/js/sim.js';
export const strahl = (c, x1, y1, x2, y2, farbe, dicke = 2.5) => {
  c.linie(x1, y1, x2, y2, farbe, dicke);
  const a = Math.atan2(y2 - y1, x2 - x1), x = x1 + (x2 - x1) * 0.55, y = y1 + (y2 - y1) * 0.55, k = 9;
  c.zug([[x + Math.cos(a) * 5, y + Math.sin(a) * 5], [x - k * Math.cos(a - 0.5), y - k * Math.sin(a - 0.5)], [x - k * Math.cos(a + 0.5), y - k * Math.sin(a + 0.5)]], farbe, 0, { zu: true, fuell: farbe });
};
const NEIGUNG = [0, 24, -18, 31, -29, 12, -8]; // Neigung kleiner Flächenstücke in Grad
export default (el) => sim(el, {
  alt: 'Ein Lichtstrahl trifft auf einen Spiegel und wird zurückgeworfen.', hoehe: (b) => Math.max(230, Math.min(330, b * 0.55)),
  wahl: [{ id: 'o', name: 'Oberfläche', werte: { glatt: 'glatter Spiegel', rau: 'raues Papier' }, wert: 'glatt' }],
  regler: [{ id: 'a', name: 'Einfallswinkel', min: 0, max: 75, schritt: 1, wert: 40, einheit: '°' }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art !== 'ab') s.a = Math.max(0, Math.min(75, Math.round((Math.atan2(c.b / 2 - x, Math.max(1, c.h - 34 - y)) * 180) / Math.PI))); },
  anzeige: (s) => s.o === 'glatt' ? [['Einfallswinkel', `${s.a}°`], ['Reflexionswinkel', `${s.a}°`]] : [['Einfallswinkel', `${s.a}° (zur ganzen Fläche)`], ['Zurückgeworfenes Licht', 'in viele Richtungen']],
  zeichne(c, s) {
    const m = c.b / 2, u = c.h - 34, L = Math.min(u - 24, (m - 10) / Math.sin((75 * Math.PI) / 180)), w = (s.a * Math.PI) / 180;
    const dx = Math.sin(w), dy = Math.cos(w);
    if (s.o === 'glatt') {
      c.linie(8, u, c.b - 8, u, c.F.text, 3);
      for (let x = 14; x < c.b - 8; x += 12) c.linie(x, u + 2, x - 7, u + 10, c.F.grau, 1.5);
      c.linie(m, u, m, 12, c.F.grau, 1.5, [6, 5]); c.text('Lot', m, 12, { grund: true, gr: 12 });
      strahl(c, m - L * dx, u - L * dy, m, u, c.F.orange);
      strahl(c, m, u, m + L * dx, u - L * dy, c.F.orange);
      if (s.a > 3) {
        const r = Math.min(62, L * 0.45), g = c.ctx; g.lineWidth = 2;
        for (const [von, bis, f] of [[-Math.PI / 2 - w, -Math.PI / 2, c.F.blau], [-Math.PI / 2, -Math.PI / 2 + w, c.F.gruen]]) { g.beginPath(); g.arc(m, u, r, von, bis); g.strokeStyle = f; g.stroke(); }
        const t = Math.max(w / 2, 0.22), R = r + 17;
        c.text(`${s.a}°`, m - R * Math.sin(t) - 4, u - R * Math.cos(t), { farbe: c.F.blau, fett: true, grund: true });
        c.text(`${s.a}°`, m + R * Math.sin(t) + 4, u - R * Math.cos(t), { farbe: c.F.gruen, fett: true, grund: true });
      }
      c.text('Spiegel', c.b - 8, u + 22, { aus: 'right', gr: 12 });
    } else {
      // raue Fläche: kleine gerade Stücke, jedes spiegelt nach dem Reflexionsgesetz
      const n = 7, br = Math.min(34, (c.b - 40) / 9), x0 = m - ((n - 1) / 2) * br, punkte = [];
      for (let i = 0; i < n; i++) { const t = (NEIGUNG[i] * Math.PI) / 180, x = x0 + i * br; punkte.push([x - br / 2, u - (Math.tan(t) * br) / 4], [x + br / 2, u + (Math.tan(t) * br) / 4]); }
      c.zug(punkte, c.F.text, 3);
      for (let i = 0; i < n; i++) {
        const t = (NEIGUNG[i] * Math.PI) / 180, x = x0 + i * br;
        // Normale des Stücks (nach oben), einfallende Richtung, gespiegelte Richtung
        const nx = Math.tan(t) * 0.5, l = Math.hypot(nx, 1), Nx = nx / l, Ny = -1 / l;
        const p = dx * Nx + dy * Ny, rx = dx - 2 * p * Nx, ry = dy - 2 * p * Ny;
        const La = Math.min(u - 20, (x - 6) / Math.max(dx, 0.01));
        strahl(c, x - La * dx, u - La * dy, x, u, c.F.orange, 1.8);
        if (ry < -0.02) { const Lr = Math.min((u - 14) / -ry, rx > 0.01 ? (c.b - 6 - x) / rx : rx < -0.01 ? (x - 6) / -rx : 999, L); strahl(c, x, u, x + Lr * rx, u + Lr * ry, c.F.gruen, 1.8); }
      }
      c.text('raue Oberfläche, stark vergrößert', m, u + 22, { gr: 12 });
      c.text('ankommend', 6, 12, { aus: 'left', gr: 12, farbe: c.F.orange, grund: true });
      c.text('zurückgeworfen', c.b - 6, 12, { aus: 'right', gr: 12, farbe: c.F.gruen, grund: true });
    }
  },
});
