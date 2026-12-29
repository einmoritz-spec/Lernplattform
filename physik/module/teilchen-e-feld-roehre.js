// Ablenkröhre: Beschleunigen mit U_B (Längsfeld), ablenken mit U_y (Querfeld). y1 = U_y·l²/(4·d·U_B)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const e = 1.602e-19;
const ART = { e: { q: -e, m: 9.109e-31, z: '−' }, p: { q: e, m: 1.673e-27, z: '+' }, a: { q: 2 * e, m: 6.645e-27, z: '+' } };
// Maße in cm: Austritt 0, Anode 3, Platten 4 bis 9, Schirm 17
const XA = 3, X1 = 4, l = 5, d = 2, XS = 17, DAUER = 3;
const werte = (s) => {
  const t = ART[s.art], v = Math.sqrt((2 * Math.abs(t.q) * s.UB) / t.m);
  // y nach oben; obere Platte positiv bei U_y > 0: positive Teilchen werden nach unten abgelenkt
  const y1 = (-Math.sign(t.q) * s.Uy * l * l) / (4 * d * s.UB);
  const triff = Math.abs(y1) > d / 2 ? X1 + l * Math.sqrt(d / 2 / Math.abs(y1)) : null;
  return { t, v, y1, triff, ys: y1 * (1 + (2 * (XS - X1 - l)) / l) };
};
const ort = (w, x) => (x <= X1 ? 0 : x <= X1 + l ? w.y1 * ((x - X1) / l) ** 2 : w.y1 + (x - X1 - l) * ((2 * w.y1) / l));
export default (el) => sim(el, {
  alt: 'Teilchen werden beschleunigt, zwischen zwei Platten abgelenkt und treffen auf einen Schirm.',
  hoehe: (b) => Math.max(270, Math.min(340, b * 0.52)), lauf: 'gleich',
  wahl: [{ id: 'art', name: 'Teilchen', werte: { e: 'Elektron (−e)', p: 'Proton (+e)', a: 'Alphateilchen (+2e)' }, wert: 'e' }],
  regler: [{ id: 'UB', name: '<span>Beschleunigungsspannung U<sub>B</sub></span>', min: 500, max: 3000, schritt: 100, wert: 1000, einheit: 'V' }, { id: 'Uy', name: '<span>Ablenkspannung U<sub>y</sub> (+ heißt oben positiv)</span>', min: -200, max: 200, schritt: 10, wert: 100, einheit: 'V' }],
  anzeige: (s) => { const w = werte(s); return [['Geschwindigkeit nach der Anode', w.v > 1e6 ? `${de(w.v / 1e6, 1)} · 10⁶ m/s` : `${de(w.v / 1000, 0)} km/s`], ['Ablenkung am Plattenende', w.triff ? 'trifft Platte' : `${de(Math.abs(w.y1) * 10, 1)} mm`], ['Ablenkung am Schirm', w.triff ? 'keine' : `${de(Math.abs(w.ys) * 10, 1)} mm`]]; },
  zeichne(c, s) {
    const w = werte(s), k = (c.b - 34) / XS, ky = (c.h - 50) / 9.4, my = c.h / 2, X = (x) => 14 + x * k, Y = (y) => my - y * ky;
    const pos = w.t.q > 0;
    // Elektroden zum Beschleunigen
    const links = pos ? '+' : '−', rechts = pos ? '−' : '+', farbe = (z) => (z === '+' ? c.F.rot : c.F.blau);
    c.kasten(X(0) - 6, Y(1), 6, 2 * ky, farbe(links)); c.text(links, X(0), Y(1) - 11, { fett: true, gr: 17, farbe: farbe(links) });
    for (const [a, b] of [[1, 0.18], [-0.18, -1]]) c.kasten(X(XA) - 3, Y(a), 6, (a - b) * ky, farbe(rechts));
    c.text(rechts, X(XA), Y(1) - 11, { fett: true, gr: 17, farbe: farbe(rechts) });
    c.text('U', X(1.5) - 3, Y(-1) + 14, { gr: 13, farbe: c.F.violett, fett: true }); c.text('B', X(1.5) + 6, Y(-1) + 18, { gr: 10, farbe: c.F.violett, fett: true });
    // Ablenkplatten
    const oben = s.Uy > 0 ? '+' : s.Uy < 0 ? '−' : '', unten = s.Uy > 0 ? '−' : s.Uy < 0 ? '+' : '';
    for (const [y, z, r] of [[d / 2, oben, -1], [-d / 2, unten, 1]]) { c.kasten(X(X1), Y(y) - (r < 0 ? 6 : 0), l * k, 6, z ? farbe(z) : c.F.metall); if (z) c.text(z, X(X1 + l / 2), Y(y) + r * 15, { fett: true, gr: 17, farbe: farbe(z) }); }
    c.linie(X(XS), Y(4.5), X(XS), Y(-4.5), c.F.gruen, 4); c.text('Schirm', X(XS) - 7, Y(-4.5) - 4, { gr: 12, aus: 'right', farbe: c.F.grau });
    c.linie(X(0), my, X(XS), my, c.F.grau, 1, [3, 5]);
    const ende = w.triff || XS, p = [];
    for (let i = 0; i <= 140; i++) { const x = (ende * i) / 140; p.push([X(x), Y(ort(w, x))]); }
    c.zug(p, c.F.tuerkis, 2);
    if (!w.triff) c.kreis(X(XS), Y(w.ys), 5, c.F.gruen);
    // fliegendes Teilchen (Zeitlupe): in der Kanone gleichmäßig beschleunigt, danach vx = konstant
    const tk = (2 * XA) / 1, gesamt = tk + (XS - XA), tt = ((s.t / DAUER) % 1) * gesamt, x = tt < tk ? XA * (tt / tk) ** 2 : XA + (tt - tk);
    if (x > ende) return;
    const px = X(x), py = Y(ort(w, x)), vx = x < XA ? tt / tk : 1, vy = x <= X1 ? 0 : x <= X1 + l ? (2 * w.y1 * (x - X1)) / (l * l) : (2 * w.y1) / l;
    c.pfeil(px, py, px + vx * 34, py - vy * 34 * (ky / k), c.F.blau, { dicke: 3 });
    if (x < XA) { c.pfeil(px, py, px + 30, py, c.F.rot, { dicke: 3 }); c.text('F', px + 36, py - 12, { fett: true, farbe: c.F.rot }); }
    else if (x > X1 && x < X1 + l && s.Uy) { const L = 12 + Math.abs(s.Uy) / 8, r = w.y1 > 0 ? -1 : 1; c.pfeil(px, py, px, py + r * L, c.F.rot, { dicke: 3 }); c.text('F', px - 11, py + r * L * 0.7, { fett: true, farbe: c.F.rot }); }
    c.text('v', px + 42, py - vy * 34 * (ky / k) + 11, { fett: true, farbe: c.F.blau });
    c.kreis(px, py, 7, pos ? c.F.rot : c.F.blau); c.text(w.t.z, px, py + 0.5, { fett: true, gr: 13, farbe: c.F.karte });
  },
});
