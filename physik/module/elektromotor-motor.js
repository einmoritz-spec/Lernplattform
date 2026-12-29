// Gleichstrommotor im Querschnitt: Nordpol links, Südpol rechts, eine Leiterschleife (A und B), Kommutator, Bürsten links und rechts
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const LUECKE = 0.14; // halbe Breite der Trennfuge im Bogenmaß
const pol = (s) => (s.tausch ? -1 : 1);
// Stromrichtung in Leiter A: +1 auf dich zu, −1 von dir weg, 0 wenn die Fuge an den Bürsten steht
const richtung = (s) => { const k = Math.cos(s.w); if (!s.komm) return pol(s); return Math.abs(k) < Math.sin(LUECKE) ? 0 : Math.sign(k) * pol(s); };
const staerke = (s) => s.i * (s.m === 'stark' ? 2 : 1);
export default (el) => sim(el, {
  alt: 'Querschnitt durch einen Gleichstrommotor mit Magnetpolen, Leiterschleife, Kommutator und Bürsten.', hoehe: (b) => Math.max(290, Math.min(350, b * 0.75)),
  lauf: true,
  wahl: [{ id: 'm', name: 'Magnet', werte: { schwach: 'schwach', stark: 'stark' }, wert: 'schwach' }],
  regler: [{ id: 'i', name: 'Stromstärke', min: 0, max: 2, schritt: 0.25, wert: 1, einheit: 'A' }],
  schalter: [{ id: 'komm', name: 'Kommutator polt um', wert: true }, { id: 'tausch', name: 'Plus und Minus vertauschen', wert: false }],
  start: (s) => { s.w = 0.6; s.om = 0; },
  schritt: (s, dt) => { for (let n = 0; n < 4; n++) { const d = dt / 4; s.om += (2.5 * staerke(s) * richtung(s) * Math.cos(s.w) - 0.8 * s.om) * d; s.w += s.om * d; } },
  anzeige: (s) => { const r = richtung(s) * (s.i ? 1 : 0); return [['Strom in Leiter A', r > 0 ? 'auf dich zu' : r < 0 ? 'von dir weg' : 'gerade keiner'], ['Drehung', s.om > 0.15 ? 'gegen den Uhrzeigersinn' : s.om < -0.15 ? 'im Uhrzeigersinn' : 'steht fast']]; },
  zeichne(c, s) {
    const cx = c.b / 2, cy = c.h / 2, R = Math.min(c.h * 0.26, c.b * 0.23), rp = R + 22, pb = Math.min(90, cx - rp - 4), ph = c.h * 0.66;
    for (const [x, n] of [[cx - rp - pb, 'N'], [cx + rp, 'S']]) { c.kasten(x, cy - ph / 2, pb, ph, c.F.metall, { r: 8 }); c.text(n, x + pb / 2, cy, { gr: 26, fett: true, grund: true }); }
    for (const q of [-0.3, 0.3]) { const y = cy + q * ph; c.linie(cx - rp, y, cx + rp, y, c.F.tuerkis, 1.5, [7, 6]); c.zug([[cx - 5, y - 6], [cx + 5, y], [cx - 5, y + 6]], c.F.tuerkis, 2); }
    const P = (w, r) => [cx + r * Math.cos(w), cy - r * Math.sin(w)];
    const A = P(s.w, R), B = P(s.w + Math.PI, R), rk = Math.max(20, R * 0.34);
    c.linie(...P(s.w, rk), ...A, c.F.braun, 5); c.linie(...P(s.w + Math.PI, rk), ...B, c.F.grau, 5);
    // Kommutator: zwei Halbringe, die sich mitdrehen
    for (const [w0, f] of s.komm ? [[s.w, c.F.braun], [s.w + Math.PI, c.F.grau]] : []) { const p = []; for (let j = 0; j <= 24; j++) p.push(P(w0 - Math.PI / 2 + LUECKE + (j / 24) * (Math.PI - 2 * LUECKE), rk)); c.zug(p, f, 9); }
    const plusRechts = !s.tausch;
    const anschluss = (x, y, plus) => { c.kasten(x - 9, y - 11, 18, 22, c.F.karte, { r: 4, rand: c.F.text }); c.text(plus ? '+' : '−', x, y, { gr: 17, fett: true }); };
    // Mit Kommutator stehen die Bürsten fest. Ohne ihn ist jeder Leiter fest mit einem Pol verbunden, der Anschluss dreht sich mit.
    if (s.komm) for (const v of [-1, 1]) anschluss(cx + v * (rk + 14), cy, (v > 0) === plusRechts);
    else for (const [w, plus] of [[s.w, plusRechts], [s.w + Math.PI, !plusRechts]]) anschluss(...P(w, rk), plus);
    const r = s.i ? richtung(s) : 0;
    for (const [[x, y], q, name, w] of [[A, r, 'A', s.w], [B, -r, 'B', s.w + Math.PI]]) {
      if (q) { const l = 14 + 13 * Math.min(3, staerke(s)); c.pfeil(x, y - q * 17, x, y - q * (17 + l), c.F.rot, { dicke: 4.5 }); }
      c.kreis(x, y, 15, c.F.karte, c.F.orange, 3.5);
      if (q > 0) c.kreis(x, y, 4.5, c.F.orange);
      if (q < 0) { c.linie(x - 6, y - 6, x + 6, y + 6, c.F.orange, 3); c.linie(x - 6, y + 6, x + 6, y - 6, c.F.orange, 3); }
      const n = q * Math.cos(w) < 0 ? -26 : 26; // Name neben dem Leiter, auf der Seite ohne Kraftpfeil
      c.text(name, x + n * Math.sin(w), y + n * Math.cos(w), { fett: true, grund: true });
    }
    c.text('rote Pfeile: Kraft', cx, c.h - 11, { farbe: c.F.rot, fett: true, grund: true });
  },
});
