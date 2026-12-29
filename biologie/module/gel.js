// Genetischer Fingerabdruck: Vaterschaft oder Tatort, immer neue Fälle
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const wahl2 = () => { const a = 5 + Math.floor(Math.random() * 14); let b; do b = 5 + Math.floor(Math.random() * 14); while (b === a); return [a, b]; };
const O = 3; // drei Genorte, jeder mit eigenem Bereich im Gel
const neu = (s) => {
  const person = () => Array.from({ length: O }, wahl2), M = person(), V = [person(), person(), person()], r = Math.floor(Math.random() * 3);
  const spur = s.fall === 'vater' ? M.map((m, i) => [m[Math.random() < 0.5 ? 0 : 1], V[r][i][Math.random() < 0.5 ? 0 : 1]]) : V[r];
  const passt = (p) => s.fall === 'vater' ? spur.every(([a, b], i) => M[i].includes(a) && p[i].includes(b) || M[i].includes(b) && p[i].includes(a)) : p.every((x, i) => x.every((y) => spur[i].includes(y)));
  if (V.filter(passt).length !== 1) return neu(s); Object.assign(s, { M, V, r, spur, tipp: null, lauf2: 0 });
};
export default (el) => sim(el, {
  alt: 'Agarosegel mit Banden mehrerer Personen', hoehe: 370, lauf: true,
  wahl: [{ id: 'fall', name: 'Fall', werte: { vater: 'Wer ist der Vater?', tat: 'Wer war am Tatort?' }, wert: 'vater' }], schalter: [{ id: 'hilfe', name: 'Banden vergleichen', wert: false }],
  start: neu, geaendert(s, id) { if (id === 'fall') neu(s); }, schritt(s, dt) { s.lauf2 = Math.min(1, s.lauf2 + dt / 2.2); },
  zieh(s, x, y, art, c) { if (art !== 'start' && art !== 'tipp') return; const n = s.fall === 'vater' ? 5 : 4, i = Math.floor((x - 6) / ((c.b - 12) / n)) - (n - 3); if (i >= 0 && i < 3) s.tipp = i; },
  zeichne(c, s) {
    const F = c.F, sp = s.fall === 'vater' ? [['Mutter', s.M], ['Kind', s.spur]] : [['Spur', s.spur]], alle = [...sp, ...s.V.map((v, i) => [`${s.fall === 'vater' ? 'Mann' : 'Person'} ${i + 1}`, v])], w = (c.b - 12) / alle.length, x = c.ctx;
    const g = 300, oben = 34; c.kasten(6, oben, c.b - 12, g, '#1d2744', { r: 8 });
    alle.forEach(([n, p], i) => {
      const X = 6 + i * w, mitte = X + w / 2, da = i - sp.length, an = s.tipp === da && da >= 0; if (an) c.kasten(X + 2, oben + 2, w - 4, g - 4, '#33467a', { r: 6 });
      c.text(n, mitte, 18, { fett: true, gr: 13, farbe: an ? (da === s.r ? F.gruen : F.rot) : F.text }); c.kasten(mitte - w * 0.3, oben + 8, w * 0.6, 5, '#0d1326');
      p.forEach((o, k) => o.forEach((l) => { const y = oben + 14 + s.lauf2 * (12 + k * 88 + (18 - l) * 5.6), gl = s.hilfe && s.spur[k].includes(l); x.save(); x.shadowColor = gl ? '#ffd24d' : '#7fe9ff'; x.shadowBlur = 7; c.kasten(mitte - w * 0.3, y, w * 0.6, 4, gl ? '#ffd24d' : '#a6f1ff', { r: 2 }); x.restore(); }));
    });
    c.text(s.tipp == null ? `Tippe auf ${s.fall === 'vater' ? 'einen Mann' : 'eine Person'}.` : s.tipp === s.r ? 'Richtig, alle Banden passen.' : 'Das passt nicht an allen Orten.', c.b / 2, c.h - 14, { fett: true, farbe: s.tipp == null ? F.text : s.tipp === s.r ? F.gruen : F.rot });
  },
});
