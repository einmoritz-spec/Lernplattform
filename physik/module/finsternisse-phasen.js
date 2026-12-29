// Mondphasen: Blick von oben auf Erde und Mondbahn, daneben der Mond, wie man ihn von der Erde sieht (Nordhalbkugel)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const name = (w) => w < 12 || w > 348 ? 'Neumond' : w < 78 ? 'zunehmende Sichel' : w <= 102 ? 'zunehmender Halbmond' : w < 168 ? 'zunehmend, fast voll' : w <= 192 ? 'Vollmond' : w < 258 ? 'abnehmend, fast voll' : w <= 282 ? 'abnehmender Halbmond' : 'abnehmende Sichel';
const tage = (w) => Math.round((w / 360) * 29.5);
const lage = (b) => { const p = Math.max(112, Math.min(190, b * 0.34)), feld = b - p; return { p, feld, h: Math.max(250, Math.min(340, b * 0.6)) }; };

export default (el) => sim(el, {
  alt: 'Von oben gesehen kreist der Mond um die Erde. Daneben steht, wie der Mond von der Erde aus aussieht.',
  hoehe: (b) => lage(b).h,
  regler: [{ id: 'w', name: 'Mond auf seiner Bahn', min: 0, max: 357, schritt: 3, wert: 45, text: (w) => `Tag ${tage(w)}` }],
  zieh: (s, x, y, art, c) => {
    if (art === 'ab') return;
    const { feld } = lage(c.b), mx = (feld + 30) / 2, my = c.h / 2;
    if (x > feld) return;
    const a = (Math.atan2(my - y, x - mx) * 180) / Math.PI; // mathematisch, 0 = rechts
    s.w = (Math.round((a + 180 + 360) / 3) * 3) % 360;
  },
  anzeige: (s) => [['Mondphase', name(s.w)], ['Tage seit Neumond', `etwa ${tage(s.w)}`]],
  zeichne(c, s) {
    const { p, feld } = lage(c.b), mx = (feld + 30) / 2, my = c.h / 2, R = Math.min((feld - 30) / 2 - 16, c.h / 2 - 46);
    // Sonnenlicht von links
    for (let i = -2; i <= 2; i++) c.pfeil(3, my + i * 30, 26, my + i * 30, c.F.orange, { dicke: 2.5 });
    c.text('Sonnenlicht', 3, 14, { aus: 'left', gr: 12 });
    c.kreis(mx, my, R, null, c.F.linie, 1.5);
    const halb = (x, y, r, dunkel) => { c.kreis(x, y, r, dunkel); c.ctx.beginPath(); c.ctx.arc(x, y, r, Math.PI / 2, (3 * Math.PI) / 2); c.ctx.fillStyle = c.F.licht; c.ctx.fill(); c.kreis(x, y, r, null, c.F.grau, 1); };
    halb(mx, my, 17, c.F.blau);
    c.text('Erde', mx, my + 29, { gr: 12, grund: true });
    const a = ((180 + s.w) * Math.PI) / 180, x = mx + R * Math.cos(a), y = my - R * Math.sin(a);
    c.linie(mx, my, x, y, c.F.grau, 1.5, [4, 4]);
    halb(x, y, 12, c.F.nacht);
    // Trennlinie: diese Hälfte des Mondes zeigt zur Erde
    const zurErde = Math.atan2(my - y, mx - x);
    c.ctx.beginPath(); c.ctx.arc(x, y, 16, zurErde - Math.PI / 2, zurErde + Math.PI / 2); c.ctx.strokeStyle = c.F.tuerkis; c.ctx.lineWidth = 3; c.ctx.stroke();
    c.text('Bogen: Seite zur Erde', mx, c.h - 25, { gr: 12, farbe: c.F.tuerkis });
    c.text('von oben gesehen', mx, c.h - 9, { gr: 12, farbe: c.F.grau });
    // Blick von der Erde
    const bx = feld + 4, bb = p - 6, cx = bx + bb / 2, r = Math.min(bb / 2 - 10, 62);
    c.kasten(bx, 26, bb, c.h - 52, c.F.nacht, { r: 10 });
    c.text('Blick zum Mond', cx, 13, { gr: 12 });
    const g = c.ctx, w = (s.w * Math.PI) / 180, k = Math.cos(w), zu = s.w <= 180;
    c.kreis(cx, my, r, c.F.metall); g.globalAlpha = 0.72; c.kreis(cx, my, r, c.F.nacht); g.globalAlpha = 1;
    // beleuchteter Teil: halber Rand auf der Sonnenseite und eine halbe Ellipse als Schattengrenze
    g.beginPath();
    for (let i = 0; i <= 40; i++) { const t = -Math.PI / 2 + (Math.PI * i) / 40; g.lineTo(cx + (zu ? 1 : -1) * r * Math.cos(t), my + r * Math.sin(t)); }
    for (let i = 40; i >= 0; i--) { const t = -Math.PI / 2 + (Math.PI * i) / 40; g.lineTo(cx + (zu ? 1 : -1) * r * k * Math.cos(t), my + r * Math.sin(t)); }
    g.closePath(); g.fillStyle = c.F.licht; g.fill();
    c.kreis(cx, my, r, null, c.F.metall, 1);
    c.text(`Tag ${tage(s.w)}`, cx, c.h - 10, { gr: 12, farbe: c.F.grau });
  },
});
