// Kristallgitter: Paarbildung bei Wärme, Dotierung mit Phosphor oder Bor, Wandern im Feld (stark vergröbertes Bild)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const SP = 6, ZE = 4, FREMD = [[1, 1], [4, 2], [2, 3], [4, 0]];
const paare = (s) => Math.round(((s.T + 100) / 250) ** 2 * 8);
export default (el) => sim(el, {
  alt: 'Siliciumgitter mit freien Elektronen und Löchern.', hoehe: (b) => Math.min(330, Math.max(260, b * 0.6)), lauf: 'gleich',
  wahl: [{ id: 'art', name: 'Kristall', werte: { rein: 'rein', n: 'n (Phosphor)', p: 'p (Bor)' }, wert: 'rein' }],
  regler: [{ id: 'T', name: 'Temperatur', min: -100, max: 150, schritt: 10, wert: 20, einheit: '°C' }],
  schalter: [{ id: 'u', name: 'Spannung anlegen (Pluspol rechts)', wert: false }],
  start: (s) => { s.x = 0; }, schritt: (s, dt) => { s.x += s.u ? dt * 0.12 : 0; },
  anzeige: (s) => { const n = paare(s), extra = s.art === 'rein' ? 0 : FREMD.length; return [['Freie Elektronen', String(n + (s.art === 'n' ? extra : 0))], ['Löcher', String(n + (s.art === 'p' ? extra : 0))]]; },
  zeichne(c, s) {
    const oben = 8, unten = c.h - 44, dx = (c.b - 16) / SP, dy = (unten - oben) / ZE, r = Math.min(15, dx / 3.4, dy / 3.2);
    for (let i = 0; i < SP; i++) for (let j = 0; j < ZE; j++) {
      const x = 8 + dx * (i + 0.5), y = oben + dy * (j + 0.5);
      if (i < SP - 1) for (const o of [-3, 3]) c.linie(x + r, y + o, x + dx - r, y + o, c.F.linie, 1.5);
      if (j < ZE - 1) for (const o of [-3, 3]) c.linie(x + o, y + r, x + o, y + dy - r, c.F.linie, 1.5);
      const f = s.art !== 'rein' && FREMD.some(([a, b]) => a === i && b === j);
      c.kreis(x, y, r, f ? c.F.gelb : c.F.grund, c.F.grau, 1.5); c.text(f ? (s.art === 'n' ? 'P' : 'B') : 'Si', x, y, { gr: 11, fett: f, farbe: f ? '#111' : c.F.text });
    }
    const n = paare(s), extra = s.art === 'rein' ? 0 : FREMD.length, B = c.b - 16, H = unten - oben;
    const teil = (k, start, richtung, loch) => {
      const zitter = 3 + Math.max(0, s.T + 100) / 60;
      let x = (((k * 0.618 + start + richtung * s.x) % 1) + 1) % 1, y = ((k * 0.381 + start * 1.7) % 1);
      x = 8 + x * B + Math.sin(s.t * 3 + k * 2) * zitter; y = oben + (Math.floor(y * (ZE - 1)) + 1) * H / ZE + Math.cos(s.t * 4 + k * 3) * zitter + ((k % 3) - 1) * 4;
      if (loch) c.kreis(x, y, 6.5, c.F.karte, c.F.rot, 2.5); else c.kreis(x, y, 5.5, c.F.blau);
    };
    for (let k = 0; k < n + (s.art === 'n' ? extra : 0); k++) teil(k, 0.11, 1, false);
    for (let k = 0; k < n + (s.art === 'p' ? extra : 0); k++) teil(k, 0.57, -0.6, true);
    const u = c.h - 28;
    c.kreis(14, u, 5.5, c.F.blau); c.text('Elektron', 24, u, { aus: 'left', gr: 12 });
    c.kreis(100, u, 6, c.F.karte, c.F.rot, 2.5); c.text('Loch', 111, u, { aus: 'left', gr: 12 });
    if (s.u) { c.text('−', 12, c.h - 9, { gr: 18, fett: true }); c.text('+', c.b - 12, c.h - 9, { gr: 18, fett: true }); c.text('Elektronen nach rechts, Löcher nach links', c.b / 2, c.h - 9, { gr: 12, farbe: c.F.grau }); }
  },
});
