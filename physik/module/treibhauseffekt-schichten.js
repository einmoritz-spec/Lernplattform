// Einschichtmodell: Die Atmosphäre absorbiert den Anteil e der Wärmestrahlung des Bodens
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const SIG = 5.67e-8;
function werte(s) {
  const e = s.e / 100, ein = (1361 / 4) * (1 - 0.3), boden = ein / (1 - e / 2), Ts = (boden / SIG) ** 0.25;
  return { ein, boden, Ts, durch: (1 - e) * boden, luft: (e * boden) / 2 };
}
export default (el) => sim(el, {
  alt: 'Energieflüsse zwischen Weltraum, einer Atmosphärenschicht und dem Boden.', hoehe: (b) => Math.min(350, Math.max(310, b * 0.55)),
  regler: [{ id: 'e', name: 'Atmosphäre absorbiert von der Wärmestrahlung', min: 0, max: 100, schritt: 1, wert: 78, einheit: '%' }],
  anzeige: (s) => { const w = werte(s); return [['Bodentemperatur', `${de(w.Ts - 273.15, 1)} °C`], ['Erklärung', s.e === 0 ? 'ohne Treibhausgase' : s.e === 78 ? 'etwa wie heute' : s.e > 78 ? 'mehr Treibhausgase' : 'weniger Treibhausgase']]; },
  zeichne(c, s) {
    const w = werte(s), W = c.b, ya = c.h * 0.4, yb = c.h - 30, k = Math.min(0.07, W / 4200);
    c.ctx.globalAlpha = 0.15 + 0.6 * (s.e / 100); c.kasten(0, ya - 14, W, 28, c.F.himmel); c.ctx.globalAlpha = 1;
    c.kasten(0, yb, W, 30, c.F.braun);
    const fluss = (x, y1, y2, q, farbe) => { if (q < 1) return; const d = Math.sign(y2 - y1), b = Math.max(2, q * k), sp = Math.min(12, Math.abs(y2 - y1) / 2); c.zug([[x - b / 2, y1], [x + b / 2, y1], [x + b / 2, y2 - sp * d], [x + b / 2 + 5, y2 - sp * d], [x, y2], [x - b / 2 - 5, y2 - sp * d], [x - b / 2, y2 - sp * d]], farbe, 0, { zu: true, fuell: farbe }); };
    const x1 = W * 0.12, x2 = W * 0.37, x3 = W * 0.62, x4 = W * 0.86;
    fluss(x1, 32, yb - 2, w.ein, c.F.gelb);
    fluss(x2, yb - 2, ya + 16, w.boden, c.F.rot);
    fluss(x2, ya - 16, 32, w.durch, c.F.rot);
    fluss(x3, ya - 16, 32, w.luft, c.F.orange);
    fluss(x4, ya + 16, yb - 2, w.luft, c.F.orange);
    const t = (s0, x, y, o) => c.text(s0, x, y, { gr: 12, grund: true, ...o });
    t(`Sonne ${de(w.ein, 0)}`, x1, 14);
    t(`durch ${de(w.durch, 0)}`, x2, 14);
    t(`Luft ${de(w.luft, 0)}`, x3, 14);
    t(`Boden ${de(w.boden, 0)}`, x2, (ya + yb) / 2 + 6);
    t(`zurück ${de(w.luft, 0)}`, x4, (ya + yb) / 2 + 6);
    t('Atmosphäre', x4, ya);
    c.text(`Erdboden ${de(w.Ts - 273.15, 0)} °C   (Zahlen in W/m²)`, W / 2, yb + 15, { gr: 12, farbe: c.F.karte, fett: true });
  },
});
