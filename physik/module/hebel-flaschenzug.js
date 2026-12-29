// Feste Rolle und Flaschenzug: weniger Zugkraft, dafür längerer Zugweg
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export default (el) => sim(el, {
  alt: 'Ein Flaschenzug hebt eine Last. Das freie Seilende wird nach unten gezogen.', hoehe: 380,
  wahl: [{ id: 'n', name: 'Tragende Seilstücke', werte: { 1: '1', 2: '2', 4: '4' }, wert: '2' }],
  regler: [{ id: 'G', name: 'Gewichtskraft der Last', min: 40, max: 400, schritt: 20, wert: 200, einheit: 'N' }, { id: 'h', name: 'Hubhöhe der Last', min: 0, max: 1, schritt: 0.1, wert: 0.5, einheit: 'm' }],
  anzeige: (s) => [['Zugkraft', `${de(s.G / s.n, 1)} N`], ['Zugweg', `${de(s.h * s.n, 1)} m`], ['Zugkraft · Zugweg', `${de(s.G * s.h, 1)} Nm`], ['Last · Hubhöhe', `${de(s.G * s.h, 1)} Nm`]],
  zeichne(c, s) {
    const n = +s.n, r = Math.min(22, c.b / 16), oben = 14, yf = 52, k = 46, los = 232 - s.h * k, zug = 100 + s.h * n * k;
    const breite = n === 4 ? 8 * r : n === 2 ? 4 * r : 2 * r, x0 = c.b / 2 - breite / 2;
    const rolle = (x, y) => { c.kreis(x, y, r, c.F.karte, c.F.text, 2); c.kreis(x, y, 3, c.F.text); };
    const bogen = (x, y, ob) => { c.ctx.beginPath(); c.ctx.arc(x, y, r, ob ? Math.PI : 0, ob ? 2 * Math.PI : Math.PI); c.ctx.strokeStyle = c.F.braun; c.ctx.lineWidth = 3; c.ctx.stroke(); };
    const seil = (x, y1, y2) => c.linie(x, y1, x, y2, c.F.braun, 3);
    c.linie(x0 - 24, oben, x0 + breite + 24, oben, c.F.text, 5);
    const fest = n === 4 ? [3, 7] : n === 2 ? [3] : [1], lose = n === 4 ? [1, 5] : n === 2 ? [1] : [];
    for (const i of fest) { c.linie(x0 + i * r, oben, x0 + i * r, yf, c.F.metall, 4); rolle(x0 + i * r, yf); bogen(x0 + i * r, yf, true); }
    const xe = x0 + breite;
    seil(xe, yf, zug);
    let mitte;
    if (n === 1) { seil(x0, yf, los); mitte = x0; }
    else {
      seil(x0, oben, los);
      for (const i of lose) { rolle(x0 + i * r, los); bogen(x0 + i * r, los, false); seil(x0 + (i + 1) * r, yf, los); }
      if (n === 4) seil(x0 + 4 * r, yf, los);
      mitte = n === 4 ? x0 + 3 * r : x0 + r;
      for (const i of lose) c.linie(x0 + i * r, los, mitte, los + r + 12, c.F.metall, 4);
    }
    const ly = n === 1 ? los : los + r + 12;
    c.kasten(mitte - 24, ly, 48, 34, c.F.violett, { r: 4 });
    c.pfeil(mitte, ly + 34, mitte, ly + 34 + 14 + s.G * 0.09, c.F.rot);
    c.text(`Last ${s.G} N`, mitte - 30, ly + 17, { aus: 'right', grund: true, fett: true });
    c.kreis(xe, zug, 6, c.F.text);
    c.pfeil(xe, zug + 6, xe, zug + 6 + 14 + (s.G / n) * 0.09, c.F.rot);
    c.text(`Zug ${de(s.G / n, 1)} N`, xe + 10, zug + 14, { aus: 'left', grund: true, fett: true, farbe: c.F.rot });
  },
});
