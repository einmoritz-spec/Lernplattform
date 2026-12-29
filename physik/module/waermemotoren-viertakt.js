// Viertaktmotor (ein Zylinder): Kurbelwinkel 0 bis 720 Grad, Takt 1 beginnt im oberen Totpunkt
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const TAKTE = ['1. Ansaugen', '2. Verdichten', '3. Arbeiten', '4. Ausstoßen'];
const takt = (w) => Math.min(3, Math.floor(w / 180));
export default (el) => {
  const zeig = (s) => { const r = el.querySelector('[data-r="w"]'); if (!r) return; r.value = s.w; el.querySelector('[data-z="w"]').textContent = `${Math.round(s.w)}°`; };
  return sim(el, {
    alt: 'Schnitt durch einen Zylinder mit zwei Ventilen, Kolben, Pleuel und Kurbelwelle.', hoehe: (b) => (b < 500 ? 340 : 360), lauf: true,
    wahl: [{ id: 'motor', name: 'Motor', werte: { otto: 'Ottomotor', diesel: 'Dieselmotor' }, wert: 'otto' }],
    regler: [{ id: 'w', name: 'Kurbelwinkel', min: 0, max: 720, schritt: 5, wert: 90, text: (v) => `${Math.round(v)}°` }],
    start: (s) => { s.w = 0; zeig(s); },
    schritt: (s, dt) => { s.w = (s.w + dt * 120) % 720; zeig(s); },
    anzeige: (s) => { const i = takt(s.w); return [['Takt', TAKTE[i]], ['Kolben', i % 2 ? 'nach oben' : 'nach unten'], ['Einlassventil', i === 0 ? 'offen' : 'zu'], ['Auslassventil', i === 3 ? 'offen' : 'zu'], ['Umdrehung', s.w < 360 ? '1 von 2' : '2 von 2']]; },
    zeichne(c, s) {
      const i = takt(s.w), a = (s.w * Math.PI) / 180, k = c.h / 360, schmal = c.b < 500;
      const mx = schmal ? c.b / 2 : c.b * 0.36, r = 40 * k, l = 108 * k, wy = 296 * k;
      const hub = r * Math.cos(a) + Math.sqrt(l * l - (r * Math.sin(a)) ** 2); // Abstand Kurbelwelle bis Bolzen
      const oben = wy - l - r, deckel = oben - 34 * k, kol = wy - hub - 16 * k, br = 92 * k, ph = 40 * k;
      // Gas im Brennraum
      const funke = s.w >= 355 && s.w <= 385, diesel = s.motor === 'diesel';
      const gas = i === 0 ? (diesel ? c.F.himmel : c.F.gruen) : i === 1 ? (diesel ? c.F.blau : c.F.tuerkis) : i === 2 ? c.F.orange : c.F.grau;
      c.ctx.globalAlpha = i === 1 ? 0.3 + (0.5 * (s.w - 180)) / 180 : i === 2 ? 0.9 - (0.5 * (s.w - 360)) / 180 : 0.45;
      c.kasten(mx - br / 2, deckel, br, kol - deckel, gas); c.ctx.globalAlpha = 1;
      // Kanäle und Zylinder
      const vx = 25 * k, kanal = (seite, farbe) => { c.zug([[mx + seite * (vx - 12 * k), deckel], [mx + seite * (vx - 6 * k), deckel - 26 * k], [mx + seite * 78 * k, deckel - 36 * k]], farbe, 2); c.zug([[mx + seite * (vx + 12 * k), deckel], [mx + seite * (vx + 16 * k), deckel - 8 * k], [mx + seite * 78 * k, deckel - 14 * k]], farbe, 2); };
      kanal(-1, c.F.text); kanal(1, c.F.text);
      c.zug([[mx - br / 2, deckel], [mx - br / 2, wy - l + r + 30 * k]], c.F.text, 4); c.zug([[mx + br / 2, deckel], [mx + br / 2, wy - l + r + 30 * k]], c.F.text, 4);
      for (const [x1, x2] of [[-br / 2, -vx - 12 * k], [-vx + 12 * k, -5 * k], [5 * k, vx - 12 * k], [vx + 12 * k, br / 2]]) c.linie(mx + x1, deckel, mx + x2, deckel, c.F.text, 3);
      // Ventile: offen = nach unten in den Zylinder gedrückt
      const ventil = (seite, offen, farbe) => { const hubv = offen ? 13 * k * Math.sin((Math.PI * (s.w % 180)) / 180) + 3 * k : 0, x = mx + seite * vx; c.linie(x, deckel - 52 * k + hubv, x, deckel + hubv, farbe, 3); c.linie(x - 12 * k, deckel + hubv + 1, x + 12 * k, deckel + hubv + 1, farbe, 5); };
      ventil(-1, i === 0, c.F.gruen); ventil(1, i === 3, c.F.braun);
      // Zündkerze oder Einspritzdüse
      c.kasten(mx - 4 * k, deckel - 24 * k, 8 * k, 27 * k, c.F.metall, { rand: c.F.text, dicke: 1 });
      if (funke && !diesel) { c.ctx.save(); for (let j = 0; j < 8; j++) { const q = (j * Math.PI) / 4; c.linie(mx + Math.cos(q) * 4, deckel + 9 * k + Math.sin(q) * 4, mx + Math.cos(q) * 12 * k, deckel + 9 * k + Math.sin(q) * 12 * k, c.F.gelb, 3); } c.ctx.restore(); }
      if (funke && diesel) for (const q of [-0.9, -0.4, 0, 0.4, 0.9]) c.linie(mx + q * 5 * k, deckel + 5 * k, mx + q * 26 * k, deckel + 24 * k, c.F.gelb, 2.5, [3, 4]);
      // Kolben, Pleuel, Kurbel
      c.kasten(mx - br / 2 + 3, kol, br - 6, ph, c.F.metall, { r: 4, rand: c.F.text, dicke: 1.5 });
      const zx = mx + r * Math.sin(a), zy = wy - r * Math.cos(a), bz = wy - hub;
      c.kreis(mx, wy, r + 9 * k, null, c.F.linie, 1.5);
      c.linie(mx, wy, zx, zy, c.F.grau, 10 * k); c.linie(mx, bz, zx, zy, c.F.text, 6 * k);
      for (const [x, y] of [[mx, bz], [mx, wy], [zx, zy]]) c.kreis(x, y, 5 * k, c.F.karte, c.F.text, 2);
      // Gaswechsel
      if (i === 0) c.pfeil(mx - 80 * k, deckel - 25 * k, mx - 38 * k, deckel - 17 * k, c.F.gruen);
      if (i === 3) c.pfeil(mx + 38 * k, deckel - 17 * k, mx + 80 * k, deckel - 25 * k, c.F.braun);
      c.pfeil(mx + br / 2 + 16 * k, kol + (i % 2 ? 36 : 4) * k, mx + br / 2 + 16 * k, kol + (i % 2 ? 4 : 36) * k, c.F.blau);
      c.text('Einlass', mx - 62 * k, deckel - 50 * k, { gr: 12 }); c.text('Auslass', mx + 62 * k, deckel - 50 * k, { gr: 12 });
      c.text(diesel ? 'Düse' : 'Kerze', mx, deckel - 62 * k, { gr: 12 });
      if (!schmal) {
        const tx = c.b * 0.64, was = [diesel ? 'Luft strömt ein' : 'Gemisch aus Luft und Benzin strömt ein', diesel ? 'Luft wird sehr heiß' : 'Gemisch wird zusammengedrückt', diesel ? 'Diesel entzündet sich selbst' : 'Funke zündet, heißes Gas schiebt', 'Abgase werden hinausgeschoben'];
        TAKTE.forEach((n, j) => { const y = 80 + j * 62; c.kasten(tx - 12, y - 24, c.b - tx, 52, j === i ? c.F.grund : null, { r: 8, rand: j === i ? c.F.orange : null }); c.text(n, tx, y - 8, { aus: 'left', fett: j === i, gr: 14 }); c.text(was[j], tx, y + 12, { aus: 'left', gr: c.b < 650 ? 10 : 12, farbe: c.F.grau }); });
      }
    },
  });
};
