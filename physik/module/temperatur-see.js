// Ein tiefer See im Jahreslauf: Schichten der Wassertemperatur (Schema)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Temperatur in °C bei Tiefe t (0 oben, 1 Grund), nach längerer Zeit mit dieser Lufttemperatur
const wasser = (luft, t) => {
  if (luft >= 4) return 4 + (luft - 4) * Math.max(0, 1 - t / 0.75) ** 1.3;
  const oben = Math.max(0, luft);
  return oben + (4 - oben) * Math.min(1, t / 0.75);
};
const eis = (luft) => (luft < 0 ? 8 + -luft * 1.6 : 0);

export default (el) => sim(el, {
  alt: 'Querschnitt durch einen See mit den Wassertemperaturen in verschiedenen Tiefen.', hoehe: (b) => Math.min(320, Math.max(250, b * 0.5)),
  regler: [{ id: 'L', name: 'Temperatur der Luft', min: -15, max: 24, schritt: 1, wert: 20, einheit: '°C' }],
  anzeige: (s) => [['an der Oberfläche', s.L < 0 ? 'Eis' : `${de(Math.max(0, s.L), 0)} °C`], ['am Grund', '4 °C']],
  zeichne(c, s) {
    const w = c.b, ys = 46, yg = c.h - 34, h = yg - ys;
    c.kasten(0, 0, w, ys, c.F.himmel);
    c.text(`Luft ${de(s.L)} °C`, w / 2, 22, { fett: true, grund: true });
    for (let y = ys; y < yg; y += 3) {
      const T = wasser(s.L, (y - ys) / h);
      c.kasten(0, y, w, 3.5, c.F.wasser);
      c.ctx.globalAlpha = Math.min(0.55, Math.abs(T - 4) / 28); c.kasten(0, y, w, 3.5, T > 4 ? c.F.rot : c.F.karte); c.ctx.globalAlpha = 1;
    }
    c.kasten(0, yg, w, c.h - yg, c.F.braun);
    const e = eis(s.L);
    if (e) { c.kasten(0, ys - 3, w, e, c.F.karte, { rand: c.F.linie }); c.text('Eis', 24, ys - 3 + Math.max(10, e / 2), { grund: true }); }
    let vorige = 0;
    for (const [t, oben] of [[0, 1], [0.25], [0.5], [0.75], [1, -1]]) {
      const y = ys + t * h + (oben === 1 ? Math.max(14, e + 10) : oben === -1 ? -14 : 0);
      if (y - vorige < 24) continue;
      vorige = y;
      c.text(`${de(wasser(s.L, t), 0)} °C`, w * 0.68, y, { grund: true });
    }
    // Fisch als Markierung der frostfreien Zone
    c.text('hier überleben Fische', w * 0.3, yg - 16, { grund: true, gr: 12 });
    c.text('Grund', w / 2, c.h - 16, { grund: true, gr: 12 });
  },
});
