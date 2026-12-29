// Druckdose im Wasser: Schweredruck, Luftdruck und Gesamtdruck
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const RHO = { suess: 1000, salz: 1025, oel: 900 };
const schwere = (s) => (RHO[s.stoff] * 10 * s.h) / 100000; // in bar, g = 10 N/kg
export default (el) => sim(el, {
  alt: 'Eine Messdose taucht in eine Flüssigkeit. Ein Säulendiagramm zeigt Luftdruck und Schweredruck.', hoehe: (b) => Math.min(360, Math.max(300, b * 0.62)),
  wahl: [{ id: 'stoff', name: 'Flüssigkeit', werte: { suess: 'Süßwasser', salz: 'Salzwasser', oel: 'Öl' }, wert: 'suess' }],
  regler: [{ id: 'h', name: 'Tiefe', min: 0, max: 40, schritt: 1, wert: 10, einheit: 'm' }],
  ziehAchse: 'y', zieh: (s, x, y, art, c) => { if (art !== 'ab') s.h = Math.max(0, Math.min(40, Math.round(((y - 56) / (c.h - 56 - 44)) * 40))); },
  anzeige: (s) => [['Schweredruck', `${de(schwere(s), 2)} bar`], ['Luftdruck', '1 bar'], ['Gesamtdruck', `${de(1 + schwere(s), 2)} bar`]],
  zeichne(c, s) {
    const oben = 56, unten = c.h - 44, w = c.b * 0.56, Y = (h) => oben + (h / 40) * (unten - oben);
    c.kasten(0, 0, w, oben, c.F.himmel);
    c.kasten(0, oben, w, c.h - oben, c.F.wasser);
    c.linie(0, oben, w, oben, c.F.blau, 2.5);
    c.text('Luft', w - 8, 20, { aus: 'right', grund: true });
    for (let h = 0; h <= 40; h += 10) { c.linie(0, Y(h), 10, Y(h), c.F.text, 1.5); c.text(`${h} m`, 14, Math.max(Y(h), oben + 11), { aus: 'left', gr: 12, grund: true }); }
    // Dose mit Druckpfeilen von allen Seiten
    const x = w * 0.6, y = Y(s.h), p = 1 + schwere(s), l = 6 + p * 4;
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; c.pfeil(x + Math.cos(a) * (14 + l), y + Math.sin(a) * (14 + l), x + Math.cos(a) * 14, y + Math.sin(a) * 14, c.F.text, { dicke: 2.5 }); }
    c.kreis(x, y, 12, c.F.metall, c.F.text);
    // Säule
    const g = c.h - 30, k = (g - 34) / 5.2, bx = w + (c.b - w) * 0.14, bw = Math.min(56, (c.b - w) * 0.3), tx = bx + bw + 8;
    for (let v = 0; v <= 5; v++) c.linie(bx - 4, g - v * k, bx + bw, g - v * k, c.F.fein, 1);
    c.kasten(bx, g - k, bw, k, c.F.tuerkis);
    c.kasten(bx, g - p * k, bw, schwere(s) * k, c.F.blau);
    c.linie(bx - 4, g, bx + bw + 4, g, c.F.text, 2);
    c.text('Luft', tx, g - k / 2, { aus: 'left' });
    if (s.h) c.text('Wasser'.replace('Wasser', s.stoff === 'oel' ? 'Öl' : 'Wasser'), tx, Math.min(g - k - 12, g - k - (schwere(s) * k) / 2), { aus: 'left', farbe: c.F.blau, fett: true });
    c.text(`${de(p, 2)} bar`, bx + bw / 2, g - p * k - 12, { fett: true, grund: true });
    c.text('gesamt', bx + bw / 2, c.h - 13);
  },
});
