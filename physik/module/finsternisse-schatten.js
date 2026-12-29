// Sonnen- und Mondfinsternis: Schattenkegel von der Seite, Mond ein Stück über oder unter der Linie Sonne–Erde (nicht maßstäblich)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
// Maße in Bildeinheiten (360 breit, 220 hoch): Sonne, Erde und Mond als Kreise auf einer Achse
const RS = 46, XS = 26, M = 110;
const FALL = { sonne: { xe: 300, re: 27, xm: 232, rm: 13 }, mond: { xe: 208, re: 27, xm: 290, rm: 10 } };
// Halbe Höhe von Kern- und Halbschatten eines Körpers (Ort xk, Radius rk) an der Stelle x
const kern = (xk, rk, x) => rk - ((RS - rk) / (xk - XS)) * (x - xk);
const halb = (xk, rk, x) => rk + ((RS + rk) / (xk - XS)) * (x - xk);
export function art(s) {
  const f = FALL[s.fall], v = Math.abs(s.v);
  if (s.fall === 'sonne') {
    // trifft der Schatten des Mondes die Erdkugel? An jeder Stelle x der Erde prüfen
    let teil = false;
    for (let x = f.xe - f.re; x <= f.xe; x++) {
      const scheibe = Math.sqrt(f.re ** 2 - (x - f.xe) ** 2), mitte = (v * (x - XS)) / (f.xm - XS), k = kern(f.xm, f.rm, x);
      if (k > 0 && mitte - k < scheibe) return 'total';
      if (mitte - halb(f.xm, f.rm, x) < scheibe) teil = true;
    }
    return teil ? 'teil' : 'keine';
  }
  const k = kern(f.xe, f.re, f.xm), h = halb(f.xe, f.re, f.xm);
  if (v + f.rm <= k) return 'total';
  if (v - f.rm < k) return 'teil';
  if (v - f.rm < h) return 'halb';
  return 'keine';
}
const NAME = { sonne: { total: 'stellenweise total', teil: 'nur teilweise', keine: 'keine' }, mond: { total: 'total', teil: 'teilweise', halb: 'kaum zu sehen', keine: 'keine' } };

export default (el) => sim(el, {
  alt: 'Sonne, Erde und Mond von der Seite mit Kernschatten und Halbschatten.', hoehe: (b) => Math.min(350, Math.max(230, b * 0.62)),
  wahl: [{ id: 'fall', name: 'Finsternis', werte: { sonne: 'Sonnenfinsternis', mond: 'Mondfinsternis' }, wert: 'sonne' }],
  regler: [{ id: 'v', name: 'Mond unter oder über der Linie', min: -85, max: 85, schritt: 1, wert: 0, text: (v) => v === 0 ? 'genau auf der Linie' : `${Math.abs(v)} ${v > 0 ? 'darüber' : 'darunter'}` }],
  ziehAchse: 'y', zieh: (s, x, y, a, c) => { if (a !== 'ab') { const k = Math.min(c.b / 360, c.h / 220); s.v = Math.max(-85, Math.min(85, Math.round(M - (y - (c.h - 220 * k) / 2) / k))); } },
  anzeige: (s) => [['Mond steht als', s.fall === 'sonne' ? 'Neumond' : 'Vollmond'], [s.fall === 'sonne' ? 'Sonnenfinsternis auf der Erde' : 'Mondfinsternis', NAME[s.fall][art(s)]]],
  zeichne(c, s) {
    const k = Math.min(c.b / 360, c.h / 220), ox = (c.b - 360 * k) / 2, oy = (c.h - 220 * k) / 2;
    const f = FALL[s.fall], X = (x) => ox + x * k, Y = (y) => oy + y * k;
    const sonnef = s.fall === 'sonne', xk = sonnef ? f.xm : f.xe, rk = sonnef ? f.rm : f.re, yk = sonnef ? M - s.v : M, ym = M - s.v;
    // Schatten des vorderen Körpers bis zum Bildrand, Kanten berühren Sonne und Körper
    const ys = (x, yo, yu) => yo + ((yu - yo) * (x - XS)) / (xk - XS);
    const ende = 360;
    const rand = (vz, wz) => [ys(xk, M + vz * RS, yk + wz * rk), ys(ende, M + vz * RS, yk + wz * rk)];
    const flaeche = (o, u, alpha) => { c.ctx.globalAlpha = alpha; c.zug([[X(xk), Y(o[0])], [X(ende), Y(o[1])], [X(ende), Y(u[1])], [X(xk), Y(u[0])]], '', 0, { zu: true, fuell: c.F.grau }); c.ctx.globalAlpha = 1; };
    flaeche(rand(1, -1), rand(-1, 1), 0.3); // Halbschatten
    const spitze = xk + (rk * (xk - XS)) / (RS - rk), yspitze = ys(spitze, M, yk);
    c.ctx.globalAlpha = 0.75; c.zug([[X(xk), Y(yk - rk)], [X(Math.min(spitze, ende)), Y(spitze > ende ? rand(-1, -1)[1] : yspitze)], ...(spitze > ende ? [[X(ende), Y(rand(1, 1)[1])]] : []), [X(xk), Y(yk + rk)]], '', 0, { zu: true, fuell: c.F.grau }); c.ctx.globalAlpha = 1;
    for (const vz of [-1, 1]) { const [, e] = rand(vz, vz), xe = Math.min(spitze, ende); c.linie(X(XS), Y(M + vz * RS), X(xe), Y(spitze > ende ? e : yspitze), c.F.orange, 1.5); c.linie(X(XS), Y(M + vz * RS), X(ende), Y(rand(vz, -vz)[1]), c.F.orange, 1.5, [5, 4]); }
    c.linie(X(XS), Y(M), X(355), Y(M), c.F.linie, 1, [3, 5]);
    c.kreis(X(XS), Y(M), RS * k, c.F.gelb);
    const erde = () => c.kreis(X(f.xe), Y(M), f.re * k, c.F.blau);
    const a = art(s);
    const mond = () => {
      c.kreis(X(f.xm), Y(ym), f.rm * k, c.F.metall, c.F.text, 1);
      if (!sonnef && a === 'total') { c.ctx.globalAlpha = 0.75; c.kreis(X(f.xm), Y(ym), f.rm * k, c.F.braun); c.ctx.globalAlpha = 1; }
    };
    erde(); mond();
    c.text('Sonne', X(XS), Y(M + RS) + 13, { gr: 12, grund: true });
    c.text('Erde', X(f.xe), Y(M + f.re) + 13, { gr: 12, grund: true });
    c.text('Mond', X(f.xm), Y(ym - f.rm) - 11, { gr: 12, grund: true });
    // Zeichenerklärung: Ränder der beiden Schatten
    c.linie(6, c.h - 24, 22, c.h - 24, c.F.orange, 1.5); c.text('Kernschatten', 26, c.h - 24, { aus: 'left', gr: 11 });
    c.linie(6, c.h - 9, 22, c.h - 9, c.F.orange, 1.5, [5, 4]); c.text('Halbschatten', 26, c.h - 9, { aus: 'left', gr: 11 });
    c.text('nicht maßstäblich', c.b - 6, c.h - 9, { aus: 'right', gr: 11, farbe: c.F.grau, grund: true });
  },
});
