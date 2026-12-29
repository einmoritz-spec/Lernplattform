// Gas im Zylinder mit Kolben: p · V / T = konstant. Druck absolut, Temperatur in Kelvin.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const K = (100 * 4) / 300; // kPa · l / K, gleiche Gasmenge in allen Fällen
const druck = (s) => (K * s.T) / s.V;
const tri = (v) => Math.abs((((v % 2) + 2) % 2) - 1);
export default (el) => {
  const regler = (id) => el.querySelector(`[data-r="${id}"]`);
  // nur der Regler, den man in diesem Fall wirklich verstellen kann, ist aktiv
  const stelle = (s) => { if (!regler('V')) return; regler('V').value = s.V; regler('T').value = s.T; regler('V').disabled = s.art !== 'T'; regler('T').disabled = s.art === 'T'; el.querySelector('[data-z="V"]').textContent = `${de(s.V, 1)} l`; };
  return sim(el, {
    alt: 'Gas in einem Zylinder mit Kolben, daneben das passende Diagramm.', hoehe: (b) => (b < 500 ? 380 : 320), lauf: 'gleich',
    wahl: [{ id: 'art', name: 'Konstant bleibt', werte: { T: 'Temperatur', p: 'Druck', V: 'Volumen' }, wert: 'T' }],
    regler: [{ id: 'V', name: 'Volumen', min: 2, max: 8, schritt: 0.1, wert: 4, text: (v) => `${de(v, 1)} l` }, { id: 'T', name: 'Temperatur', min: 150, max: 600, schritt: 10, wert: 300, einheit: 'K' }],
    start: (s) => { s.weg = 0; stelle(s); },
    geaendert: (s, id) => { if (id === 'art') { s.V = 4; s.T = 300; } if (s.art === 'p') s.V = (K * s.T) / 100; stelle(s); },
    schritt: (s, dt) => { s.weg += dt * Math.sqrt(s.T / 300); },
    anzeige: (s) => [['Druck p', `${de(druck(s), 0)} kPa`], ['Volumen V', `${de(s.V, 1)} l`], ['Temperatur T', `${de(s.T, 0)} K`], s.art === 'T' ? ['p · V', `${de(druck(s) * s.V, 0)} kPa·l`] : s.art === 'p' ? ['V : T', `${de(s.V / s.T, 4)} l/K`] : ['p : T', `${de(druck(s) / s.T, 3)} kPa/K`]],
    zeichne(c, s) {
      if (regler('V') && regler('T').disabled !== (s.art === 'T')) stelle(s);
      const schmal = c.b < 500, p = druck(s);
      const Z = schmal ? { x: 24, y: 26, b: c.b - 120, h: 118 } : { x: 30, y: 36, b: c.b * 0.36, h: c.h - 120 };
      // liegender Zylinder, Kolben rechts
      const lang = (s.V / 8) * (Z.b - 14), kx = Z.x + lang;
      c.ctx.globalAlpha = 0.08 + Math.abs(s.T - 300) / 1200; c.kasten(Z.x, Z.y, lang, Z.h, s.T < 300 ? c.F.blau : c.F.rot); c.ctx.globalAlpha = 1;
      c.zug([[Z.x + Z.b, Z.y], [Z.x, Z.y], [Z.x, Z.y + Z.h], [Z.x + Z.b, Z.y + Z.h]], c.F.text, 3);
      c.kasten(kx, Z.y + 2, 14, Z.h - 4, c.F.metall, { rand: c.F.text, dicke: 1.5 });
      c.kasten(kx + 14, Z.y + Z.h / 2 - 5, Z.b - lang + 8, 10, c.F.metall, { rand: c.F.text, dicke: 1 });
      const w = s.weg || 0, R = 4;
      for (let i = 0; i < 28; i++) {
        const x = Z.x + R + 2 + tri(i * 0.618 + (w * (60 + (i % 7) * 12)) / Math.max(20, lang - 12)) * Math.max(1, lang - 2 * R - 4);
        const y = Z.y + R + 3 + tri(i * 0.377 + (w * (45 + (i % 5) * 15)) / (Z.h - 14)) * (Z.h - 2 * R - 6);
        c.kreis(x, y, R, c.F.blau);
      }
      c.text(s.art === 'T' ? 'Temperatur bleibt gleich' : s.art === 'p' ? 'Kolben frei beweglich' : 'Kolben festgehalten', Z.x + Z.b / 2, Z.y - 13, { gr: 12, farbe: c.F.grau });
      // Druck als Balken
      if (schmal) { const bx = c.b - 40, f = Math.min(1, p / 400); c.kasten(bx, Z.y, 16, Z.h, c.F.grund, { rand: c.F.linie }); c.kasten(bx, Z.y + Z.h * (1 - f), 16, Z.h * f, c.F.rot); c.text('p', bx + 8, Z.y - 13, { gr: 12, fett: true }); c.text('400', bx - 4, Z.y + 6, { gr: 10, aus: 'right', farbe: c.F.grau }); c.text('0', bx - 4, Z.y + Z.h - 5, { gr: 10, aus: 'right', farbe: c.F.grau }); }
      else { const by = Z.y + Z.h + 40, f = Math.min(1, p / 400); c.text('Druck (0 bis 400 kPa)', Z.x, by - 14, { gr: 12, aus: 'left', farbe: c.F.grau }); c.kasten(Z.x, by, Z.b, 14, c.F.grund, { rand: c.F.linie }); c.kasten(Z.x, by, Z.b * f, 14, c.F.rot); }
      const D = schmal ? { x: 40, y: Z.y + Z.h + 34, b: c.b - 56, h: c.h - (Z.y + Z.h + 34) - 36 } : { x: c.b * 0.36 + 90, y: 30, b: c.b - (c.b * 0.36 + 90) - 18, h: c.h - 70 };
      const reihe = (a, b, f) => Array.from({ length: 50 }, (_, i) => { const v = a + ((b - a) * i) / 49; return [v, f(v)]; });
      if (s.art === 'T') c.diagramm({ ...D, xMax: 8, yMax: 400, xName: 'V in l', yName: 'p in kPa', kurven: [{ p: reihe(2, 8, (V) => (K * 300) / V), farbe: c.F.tuerkis }], punkte: [{ x: s.V, y: p }] });
      else {
        const f = s.art === 'p' ? (T) => (K * T) / 100 : (T) => (K * T) / 4;
        c.diagramm({ ...D, xMax: 600, yMax: s.art === 'p' ? 8 : 200, xName: 'T in K', yName: s.art === 'p' ? 'V in l' : 'p in kPa', kurven: [{ p: [[0, 0], [150, f(150)]], farbe: c.F.grau, dicke: 1.5, strich: [5, 5] }, { p: [[150, f(150)], [600, f(600)]], farbe: c.F.tuerkis }], punkte: [{ x: s.T, y: f(s.T) }] });
      }
    },
  });
};
