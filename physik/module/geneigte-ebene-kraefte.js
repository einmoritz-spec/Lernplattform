// Klotz auf der Rampe: Kräftezerlegung, Haft- und Gleitreibung. Der Klotz steht fest im Bild, die Ebene kippt um ihn.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const MU = { holz: [0.5, 0.3], stahl: [0.15, 0.1], gummi: [0.9, 0.7] };
const kraft = (s) => {
  const w = (s.a * Math.PI) / 180, G = s.m * 9.81, H = G * Math.sin(w), N = G * Math.cos(w), [mh, mg] = MU[s.p];
  const los = H > mh * N + 1e-9, gleitet = los || s.stoss;
  const R = gleitet ? mg * N : H;
  return { w, G, H, N, R, gleitet, los, a: gleitet ? (H - R) / s.m : 0 };
};
// Formelzeichen F mit echtem Index
function zeichen(c, index, x, y, farbe, aus = 'center') {
  const { ctx } = c, gross = '700 16px Inter, system-ui, sans-serif', klein = '700 11px Inter, system-ui, sans-serif';
  ctx.font = gross; const bf = ctx.measureText('F').width; ctx.font = klein; const b = bf + ctx.measureText(index).width;
  const x0 = Math.max(4, Math.min(c.b - b - 4, aus === 'center' ? x - b / 2 : aus === 'right' ? x - b : x));
  ctx.fillStyle = c.F.karte; ctx.globalAlpha = 0.85; ctx.fillRect(x0 - 3, y - 10, b + 6, 22); ctx.globalAlpha = 1;
  c.text('F', x0, y, { gr: 16, fett: true, farbe, aus: 'left' }); c.text(index, x0 + bf, y + 4, { gr: 11, fett: true, farbe, aus: 'left' });
}
export default (el) => sim(el, {
  alt: 'Klotz auf einer geneigten Ebene mit Gewichtskraft, Hangabtriebskraft, Normalkraft und Reibungskraft.', hoehe: (b) => Math.min(440, Math.max(400, b * 0.7)),
  wahl: [{ id: 'p', name: 'Flächen', werte: { holz: 'Holz auf Holz', stahl: 'Stahl auf Stahl', gummi: 'Gummi auf Asphalt' }, wert: 'holz' }],
  regler: [{ id: 'a', name: 'Neigungswinkel', min: 0, max: 45, schritt: 1, wert: 20, einheit: '°', text: (v) => `${v}°` }, { id: 'm', name: 'Masse', min: 1, max: 3, schritt: 0.5, wert: 2, einheit: 'kg' }],
  schalter: [{ id: 'stoss', name: 'Klotz angestoßen (rutscht schon)', wert: false }],
  anzeige: (s) => { const k = kraft(s); return [['Gewichtskraft', `${de(k.G, 1)} N`], ['Hangabtrieb', `${de(k.H, 1)} N`], ['Normalkraft', `${de(k.N, 1)} N`], ['Reibung', `${de(k.R, 1)} N`], ['Beschleunigung', `${de(k.a, 2)} m/s²`]]; },
  zeichne(c, s) {
    const k = kraft(s), cw = Math.cos(k.w), sw = Math.sin(k.w), u = [cw, -sw], n = [-sw, -cw];
    const boden = c.h - 58, f = 6; // Pixel je Newton
    // Berührpunkt unter dem Klotz, die Ebene läuft über die ganze Breite
    const bx = c.b * 0.52, by = boden - 188, p = (a, b) => [bx + u[0] * a + n[0] * b, by + u[1] * a + n[1] * b];
    const flaecheY = (x) => by - (x - bx) * Math.tan(k.w);
    c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(0, 26, c.b, boden - 26); c.ctx.clip();
    c.zug([[0, flaecheY(0)], [c.b, flaecheY(c.b)], [c.b, boden], [0, boden]], c.F.linie, 0, { zu: true, fuell: c.F.grund });
    c.linie(0, flaecheY(0), c.b, flaecheY(c.b), c.F.grau, 2.5);
    c.ctx.restore();
    // Neigungswinkel an der Waagerechten
    if (s.a) {
      const d = Math.min(bx - 12, (boden - 22 - by) / Math.tan(k.w)), wx = bx - d, wy = by + d * Math.tan(k.w);
      c.linie(wx, wy, wx + 84, wy, c.F.text, 1.5, [5, 4]);
      c.ctx.strokeStyle = c.F.text; c.ctx.lineWidth = 2; c.ctx.beginPath(); c.ctx.arc(wx, wy, 46, -k.w, 0); c.ctx.stroke();
      c.text(`α = ${s.a}°`, wx + 30, wy + 13, { aus: 'left', fett: true });
    }
    c.zug([p(-34, 1), p(34, 1), p(34, 44), p(-34, 44)], c.F.text, 2, { zu: true, fuell: c.F.karte });
    const [sx, sy] = p(0, 22), G = k.G * f, H = k.H * f, N = k.N * f, R = k.R * f;
    const eH = [sx - u[0] * H, sy - u[1] * H], eN = [sx - n[0] * N, sy - n[1] * N], eG = [sx, sy + G];
    c.zug([eH, eG, eN], c.F.grau, 1.5, { strich: [5, 5] });
    c.pfeil(sx, sy, ...eG, c.F.rot, { dicke: 5 });
    c.pfeil(sx, sy, ...eN, c.F.violett, { dicke: 3 });
    if (H > 3) c.pfeil(sx, sy, ...eH, c.F.orange, { dicke: 3.5 });
    let eR = null;
    if (R > 3) { const a = p(14, 5); eR = [a[0] + u[0] * R, a[1] + u[1] * R]; c.pfeil(...a, ...eR, c.F.gruen, { dicke: 4 }); }
    c.kreis(sx, sy, 3.5, c.F.text);
    zeichen(c, 'G', eG[0] - 9, eG[1] - 6, c.F.rot, 'right');
    zeichen(c, 'N', eN[0] + 11, eN[1] - 2, c.F.violett, 'left');
    if (H > 3) zeichen(c, 'H', eH[0] - 9, eH[1] + 2, c.F.orange, 'right');
    if (eR) zeichen(c, 'R', eR[0] + 10, eR[1] - 6, c.F.gruen, 'left');
    // Legende
    [['G', 'Gewichtskraft', c.F.rot], ['H', 'Hangabtrieb', c.F.orange], ['N', 'Normalkraft', c.F.violett], ['R', 'Reibung', c.F.gruen]].forEach(([i, name, farbe], j) => {
      const x = 8 + (j % 2) * (c.b / 2), y = c.h - 40 + Math.floor(j / 2) * 24;
      zeichen(c, i, x, y, farbe, 'left'); c.text(name, x + 26, y, { aus: 'left' });
    });
    const txt = !k.gleitet ? 'Klotz haftet' : k.a > 0.005 ? 'Klotz rutscht schneller' : k.a < -0.005 ? 'Angestoßen: Klotz wird langsamer' : 'rutscht gleichmäßig';
    c.text(txt, c.b / 2, 13, { fett: true, gr: 14 });
  },
});
