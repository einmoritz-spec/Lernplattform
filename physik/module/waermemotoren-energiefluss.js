// Energieflussbild für Motor, Kühlschrank und Wärmepumpe. Die Breite der Bänder ist die Energie.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const werte = (s) => {
  if (s.art === 'motor') { const nutz = (s.E * s.eta) / 100; return { ein: [['Kraftstoff', s.E, 'orange']], aus: [['Bewegung', nutz, 'gruen'], ['Abwärme', s.E - nutz, 'rot']] }; }
  const ab = s.E * s.z, auf = ab - s.E, ks = s.art === 'kuehl';
  return { ein: [[ks ? 'Wärme von innen' : 'Wärme von draußen', auf, 'blau'], ['Strom', s.E, 'violett']], aus: [[ks ? 'Wärme an die Küche' : 'Wärme ins Haus', ab, 'rot']] };
};
export default (el) => {
  const aktiv = (s) => { const q = (id) => el.querySelector(`[data-r="${id}"]`); if (!q('z')) return; q('z').disabled = s.art === 'motor'; q('eta').disabled = s.art !== 'motor'; };
  return sim(el, {
    alt: 'Energieflussbild: links die zugeführte, rechts die abgegebene Energie.', hoehe: (b) => Math.min(300, Math.max(250, b * 0.45)),
    wahl: [{ id: 'art', name: 'Gerät', werte: { motor: 'Motor', kuehl: 'Kühlschrank', pumpe: 'Wärmepumpe' }, wert: 'motor' }],
    regler: [{ id: 'E', name: 'Antriebsenergie', min: 1, max: 4, schritt: 1, wert: 2, einheit: 'kWh' }, { id: 'eta', name: 'Wirkungsgrad (Motor)', min: 10, max: 45, schritt: 5, wert: 30, einheit: '%' }, { id: 'z', name: 'Leistungszahl (Pumpen)', min: 2, max: 5, schritt: 0.5, wert: 3 }],
    start: aktiv, geaendert: aktiv,
    anzeige: (s) => { const w = werte(s), summe = w.ein.reduce((n, x) => n + x[1], 0); return [...w.ein, ...w.aus].map(([n, v]) => [n, `${de(v, 1)} kWh`]).concat([['Summe links und rechts', `${de(summe, 1)} kWh`]]); },
    zeichne(c, s) {
      aktiv(s);
      const w = werte(s), summe = w.ein.reduce((n, x) => n + x[1], 0), H = c.h - 100, mb = Math.min(150, c.b * 0.28), mx = (c.b - mb) / 2, y0 = 55, x1 = 10, x2 = c.b - 10;
      // Höhe wächst mit der Energie, größtmöglicher Fall füllt das Bild zur Hälfte bis ganz
      const k = (H / summe) * (0.6 + 0.4 * Math.min(1, summe / (s.art === 'motor' ? 4 : 20)));
      const band = (liste, links) => {
        let innen = y0, aussen = y0 - 20;
        for (const [name, v, f] of liste) {
          const h = Math.max(v * k, 2), ya = aussen, a = links ? x1 : x2, i = links ? mx : mx + mb, m = (a + i) / 2;
          const t = c.ctx; t.save(); t.fillStyle = c.F[f]; t.globalAlpha = 0.75; t.beginPath(); t.moveTo(a, ya); t.bezierCurveTo(m, ya, m, innen, i, innen); t.lineTo(i, innen + h); t.bezierCurveTo(m, innen + h, m, ya + h, a, ya + h); t.closePath(); t.fill(); t.restore();
          c.text(name, links ? x1 : x2, ya - 12, { aus: links ? 'left' : 'right', fett: true, gr: c.b < 500 ? 11 : 13 });
          c.text(`${de(v, 1)} kWh`, links ? x1 + 4 : x2 - 4, ya + Math.max(h / 2, 8), { aus: links ? 'left' : 'right', gr: 12, grund: true });
          innen += h; aussen += h + 40;
        }
      };
      band(w.ein, true); band(w.aus, false);
      c.kasten(mx, y0 - 8, mb, summe * k + 16, c.F.grund, { r: 10, rand: c.F.text });
      c.text(s.art === 'motor' ? 'Motor' : s.art === 'kuehl' ? (c.b < 400 ? 'Kühlgerät' : 'Kühlschrank') : (c.b < 400 ? 'Pumpe' : 'Wärmepumpe'), c.b / 2, y0 - 8 + (summe * k + 16) / 2, { fett: true, gr: c.b < 400 ? 12 : 15 });
    },
  });
};
