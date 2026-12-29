// Vereinfachtes Modell des Blutzuckers über acht Stunden
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const iss = (s, g) => { s.magen += g; };
export default (el) => {
  let S; const weg = sim(el, {
    alt: 'Kurve des Blutzuckers mit Insulin und Glucagon', hoehe: 330, lauf: true, tempo: 0.5,
    wahl: [{ id: 'wer', name: 'Person', werte: { gesund: 'gesund', typ1: 'Typ 1 ohne Insulin' }, wert: 'gesund' }],
    start(s) { S = s; s.g = s.wer === 'typ1' ? 160 : 85; s.ins = 0; s.glu = 0; s.magen = 0; s.sport = 0; s.p = [[0, s.g]]; s.i = [[0, 0]]; s.k = [[0, 0]]; },
    geaendert(s, id) { if (id === 'wer') { s.t = 0; this.start(s); } },
    schritt(s, dt) {
      const h = dt, auf = Math.min(s.magen, 130 * h); s.magen -= auf; s.sport = Math.max(0, s.sport - h);
      const zi = s.wer === 'gesund' ? Math.max(0, (s.g - 88) / 60) : 0, zg = Math.max(0, (92 - s.g) / 30); s.ins += (Math.min(1, zi) - s.ins) * Math.min(1, 6 * h); s.glu += (Math.min(1, zg) - s.glu) * Math.min(1, 6 * h);
      s.g += auf * 1.25 - s.ins * (s.g - 60) * 3.2 * h + s.glu * 95 * h - 16 * h - (s.sport > 0 ? 70 * h : 0) + (s.wer === 'typ1' ? 18 * h : 6 * h) - Math.max(0, s.g - 180) * 0.35 * h; s.g = Math.max(45, s.g);
      s.p.push([s.t, s.g]); s.i.push([s.t, s.ins * 100]); s.k.push([s.t, s.glu * 100]); if (s.t >= 8) { s.fertig = true; return 'halt'; }
    },
    zeichne(c, s) {
      const F = c.F, x = 42, b = c.b - x - 14, y = 34, h = 160, Y = (v) => y + h - (v - 40) / 280 * h; c.kasten(x, Y(140), b, Y(70) - Y(140), F.gruen + '26');
      c.diagramm({ x, y, b, h, xMax: 8, yMin: 40, yMax: 320, yName: 'Blutzucker in mg pro 100 ml', kurven: [{ p: s.p || [[0, 85]], farbe: F.rot, dicke: 3 }] }); c.text('Normalbereich', x + b - 4, Y(105), { gr: 11.5, farbe: F.gruen, aus: 'right' });
      const y2 = y + h + 44, h2 = c.h - y2 - 34; c.linie(x, y2 + h2, x + b, y2 + h2, F.grau, 1.5); const z = (p, f) => c.zug((p || []).map(([a, v]) => [x + a / 8 * b, y2 + h2 - v / 100 * h2]), f, 2.5); z(s.i, F.blau); z(s.k, F.orange);
      c.text('Insulin', x, y2 - 10, { farbe: F.blau, fett: true, aus: 'left', gr: 12.5 }); c.text('Glucagon', x + 62, y2 - 10, { farbe: F.orange, fett: true, aus: 'left', gr: 12.5 }); c.text('Zeit in Stunden', x + b, c.h - 12, { gr: 12, farbe: F.grau, aus: 'right' });
    },
    anzeige: (s) => [['Blutzucker', `${Math.round(s.g || 85)} mg`], ['Zustand', s.g > 180 ? 'viel zu hoch' : s.g > 140 ? 'erhöht' : s.g < 65 ? 'zu niedrig' : 'normal'], ['Zeit', `${Math.floor(s.t)} h ${Math.floor(s.t % 1 * 60)} min`]],
  });
  const l = document.createElement('div'); l.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:10px'; l.innerHTML = '<button type="button" class="knopf leise" data-m="70">Mittagessen</button><button type="button" class="knopf leise" data-m="25">Süßigkeit</button><button type="button" class="knopf leise" data-m="s">30 min Sport</button>'; el.append(l);
  l.addEventListener('click', (e) => { const m = e.target.closest('button')?.dataset.m; if (!m || !S) return; if (S.fertig) { S.t = 0; S.fertig = false; S.g = S.wer === 'typ1' ? 160 : 85; S.ins = S.glu = S.magen = S.sport = 0; S.p = [[0, S.g]]; S.i = [[0, 0]]; S.k = [[0, 0]]; } if (m === 's') S.sport = 0.5; else iss(S, +m); S.los(); });
  return () => { weg(); l.remove(); };
};
