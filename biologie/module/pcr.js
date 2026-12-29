// PCR Schritt für Schritt: trennen, Primer anlagern, verlängern
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const PH = [['Start', 25, 'Eine DNA mit zwei Strängen'], ['Denaturierung', 95, 'Die Stränge trennen sich.'], ['Hybridisierung', 58, 'Primer lagern sich an.'], ['Polymerisation', 72, 'Polymerase ergänzt die Stränge.']];
export default (el) => sim(el, {
  alt: 'DNA-Stränge und Temperaturverlauf bei der Polymerase-Kettenreaktion', hoehe: 400,
  regler: [{ id: 'k', name: 'Schritt', min: 0, max: 9, schritt: 1, wert: 1, text: (v) => (v ? `${Math.ceil(v / 3)}. Zyklus, ${['trennen', 'anlagern', 'verlängern'][(v - 1) % 3]}` : 'Anfang') }, { id: 'n', name: 'Hochrechnung: Zyklen', min: 1, max: 35, schritt: 1, wert: 30 }],
  zeichne(c, s) {
    const F = c.F, z = Math.max(1, Math.ceil(s.k / 3)), p = s.k ? (s.k - 1) % 3 + 1 : 0, x0 = 40, b = c.b - 52, Y = (t) => 108 - (t - 50) / 50 * 74;
    for (const t of [58, 72, 95]) { c.linie(x0, Y(t), x0 + b, Y(t), F.fein, 1); c.text(`${t}`, x0 - 6, Y(t), { gr: 11.5, farbe: F.grau, aus: 'right' }); } c.text('°C', 8, 16, { gr: 12, farbe: F.grau, aus: 'left' });
    const w = b / 9, zug = []; for (let i = 0; i < 9; i++) { const t = PH[i % 3 + 1][1]; zug.push([x0 + i * w + 3, Y(t)], [x0 + (i + 1) * w - 3, Y(t)]); } c.zug(zug, F.grau, 2.5); if (s.k) c.linie(x0 + (s.k - 1) * w + 3, Y(PH[p][1]), x0 + s.k * w - 3, Y(PH[p][1]), F.rot, 6);
    c.text(p ? `${PH[p][0]} bei ${PH[p][1]} °C` : 'Vor dem Start', c.b / 2, 136, { fett: true, gr: 15 }); c.text(PH[p][2], c.b / 2, 156, { farbe: F.grau });
    const vor = 2 ** (z - 1), sp = vor > 2 ? 2 : 1, zl = vor / sp, B = (c.b - 30 - (sp - 1) * 20) / sp, H = (c.h - 214) / zl, sprosse = (x, y1, y2) => { for (let i = 1; i < B / 13; i++) c.linie(x + i * 13, y1, x + i * 13, y2, F.linie, 1.5); };
    for (let i = 0; i < vor; i++) {
      const x = 15 + (i % sp) * (B + 20), m = 182 + Math.floor(i / sp) * H + H / 2, g = p ? Math.min(H * 0.27, 30) : 5, o = m - g, u = m + g, d = 9;
      if (!p) sprosse(x, o, u); if (p === 3) { sprosse(x, o, o + d); sprosse(x, u - d, u); }
      c.linie(x, o, x + B, o, F.blau, 4); c.linie(x, u, x + B, u, F.blau, 4);
      if (p >= 2) { if (p === 3) { c.linie(x, o + d, x + B, o + d, F.orange, 4); c.linie(x, u - d, x + B, u - d, F.orange, 4); } c.linie(x + B - B * 0.17, o + d, x + B, o + d, F.gruen, 4.5); c.linie(x, u - d, x + B * 0.17, u - d, F.gruen, 4.5); }
    }
    [['Vorlage', F.blau], ['Primer', F.gruen], ['neu', F.orange]].forEach(([t, f], i) => { const x = 18 + i * 100; c.kasten(x, c.h - 19, 14, 8, f, { r: 2 }); c.text(t, x + 20, c.h - 14, { aus: 'left', gr: 12.5 }); });
  },
  anzeige: (s) => { const z = Math.floor(s.k / 3), n = 2 ** s.n; return [['Jetzt vorhanden', `${2 ** z} ${z ? 'DNA-Abschnitte' : 'DNA-Abschnitt'}`], [`Nach ${s.n} Zyklen`, n < 1e6 ? n.toLocaleString('de-DE') : n < 1e9 ? `rund ${Math.round(n / 1e6)} Mio.` : `rund ${Math.round(n / 1e9)} Mrd.`]]; },
});
