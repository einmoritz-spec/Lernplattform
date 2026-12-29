// Vermehrung von Darmbakterien je nach Temperatur (Verdopplungszeit nach Literaturwerten gerundet)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { tz, de } from '../../gemeinsam/nawi/js/kern.js';
const T = [[4, 0], [8, 0], [10, 0.05], [20, 0.5], [30, 2], [37, 3], [42, 2.4], [46, 0], [60, -4], [80, -12]];
const rate = (t) => { const i = Math.max(1, T.findIndex((x) => x[0] >= t)), [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * (t - a) / (b - a); };
const zahlen = (r, h) => { const p = []; let n = 100; for (let x = 0; x <= h + 1e-9; x += 0.1) { p.push([x, n]); n = Math.max(0, n + 0.1 * r * Math.LN2 * n * (r > 0 ? 1 - n / 1e6 : 1)); } return p; };
export default (el) => sim(el, {
  alt: 'Kurve der Bakterienzahl bei einstellbarer Temperatur', hoehe: 280,
  regler: [{ id: 'temp', name: 'Temperatur', min: 4, max: 80, schritt: 1, wert: 20, einheit: '°C' }, { id: 'h', name: 'Zeit', min: 1, max: 12, schritt: 1, wert: 8, einheit: 'h' }],
  zeichne(c, s) {
    const p = zahlen(rate(s.temp), 12), bis = p.filter((x) => x[0] <= s.h + 0.01), e = bis.at(-1), l = (n) => Math.log10(Math.max(1, n));
    const x = 58, y = 34, b = c.b - x - 14, h = c.h - y - 44;
    const X = (v) => x + v / 12 * b, Y = (n) => y + h - l(n) / 6 * h;
    for (let k = 0; k <= 6; k++) { c.linie(x, y + h - k / 6 * h, x + b, y + h - k / 6 * h, c.F.fein, 1); if (k % 2 === 0) c.text(['1', '', '100', '', '10 000', '', '1 Mio.'][k], x - 6, y + h - k / 6 * h, { gr: 11, farbe: c.F.grau, aus: 'right' }); }
    for (let k = 0; k <= 12; k += 2) c.text(String(k), X(k), y + h + 13, { gr: 11, farbe: c.F.grau });
    c.linie(x, y + h, x + b, y + h, c.F.grau, 1.5); c.text('Zeit in Stunden', x + b, y + h + 30, { gr: 12, farbe: c.F.grau, aus: 'right' }); c.text('Zahl der Bakterien (jede Linie mal 10)', x - 50, 14, { gr: 12, farbe: c.F.grau, aus: 'left' });
    c.zug(p.map((q) => [X(q[0]), Y(q[1])]), c.F.linie, 2, { strich: [4, 5] }); c.zug(bis.map((q) => [X(q[0]), Y(q[1])]), rate(s.temp) < 0 ? c.F.rot : c.F.gruen, 3.5); c.kreis(X(e[0]), Y(e[1]), 6, c.F.gruen);
  },
  anzeige(s) { const r = rate(s.temp), n = zahlen(r, s.h).at(-1)[1]; return [['Bakterien', n < 1 ? '0' : n > 9.5e5 ? 'rund 1 Million (Nahrung verbraucht)' : `rund ${tz(+n.toPrecision(2))}`], ['Verdopplung', r > 0.03 ? `alle ${r >= 1 ? `${Math.round(60 / r)} min` : `${de(Math.round(10 / r) / 10)} h`}` : r < 0 ? 'keine, sie sterben ab' : 'fast keine']]; },
});
