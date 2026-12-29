// Laden und Entladen über einen Widerstand: Schaltplan mit Stromrichtung und U(t)- bzw. I(t)-Diagramm.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const U0 = 10, T = 60;
const tau = (s) => s.R * 1000 * s.C * 1e-6;
const spannung = (s, t) => (s.art === 'laden' ? U0 * (1 - Math.exp(-t / tau(s))) : U0 * Math.exp(-t / tau(s)));
const strom = (s, t) => ((s.art === 'laden' ? 1 : -1) * U0 * Math.exp(-t / tau(s))) / s.R; // mA, Laderichtung positiv
export default (el) => sim(el, {
  alt: 'Schaltung aus Quelle, Wechselschalter, Widerstand und Kondensator mit einem Zeitdiagramm.',
  hoehe: 370, lauf: true, tempo: 2,
  wahl: [{ id: 'art', name: 'Vorgang', werte: { laden: 'Laden', entladen: 'Entladen' }, wert: 'entladen' }, { id: 'was', name: 'Diagramm', werte: { u: 'Spannung', i: 'Stromstärke' }, wert: 'u' }],
  regler: [{ id: 'R', name: 'Widerstand R', min: 10, max: 100, schritt: 10, wert: 30, einheit: 'kΩ' }, { id: 'C', name: 'Kapazität C', min: 100, max: 1000, schritt: 100, wert: 500, einheit: 'µF' }],
  geaendert: (s, id) => { if (id !== 'was') { s.halt(); s.t = 0; s.fertig = false; } },
  schritt: (s) => { if (s.t >= T) { s.t = T; s.fertig = true; return 'halt'; } return undefined; },
  anzeige: (s) => [['Zeit t', `${de(s.t, 0)} s (2-fach)`], ['τ = R·C', `${de(tau(s), 1)} s`], ['U am Kondensator', `${de(spannung(s, s.t), 2)} V`], ['Stromstärke', `${de(Math.abs(strom(s, s.t)), 3)} mA`]],
  zeichne(c, s) {
    const w = Math.min(c.b, 460), x0 = (c.b - w) / 2, xa = x0 + 30, xs = x0 + w * 0.34, xc = x0 + w - 42, o = 36, u = 136, my = (o + u) / 2, laden = s.art === 'laden';
    // Leitungen
    c.zug([[xa, my - 7], [xa, o], [xs - 36, o]], c.F.text, 2); c.zug([[xs, o], [xc, o], [xc, my - 7]], c.F.text, 2);
    c.zug([[xc, my + 7], [xc, u], [xa, u], [xa, my + 7]], c.F.text, 2); c.zug([[xs - 36, o + 30], [xs - 36, u]], c.F.text, 2); c.kreis(xs - 36, u, 3, c.F.text);
    for (const [x, y] of [[xs - 36, o], [xs - 36, o + 30], [xs, o]]) c.kreis(x, y, 3.5, c.F.text);
    c.linie(xs, o, xs - 36, laden ? o : o + 30, c.F.text, 3);
    // Quelle, Widerstand, Kondensator
    c.linie(xa - 14, my - 7, xa + 14, my - 7, c.F.text, 2); c.linie(xa - 7, my + 7, xa + 7, my + 7, c.F.text, 5);
    c.text('+', xa - 18, my - 15, { fett: true }); c.text(`${U0} V`, xa + 18, my + 10, { aus: 'left', farbe: c.F.violett, fett: true, gr: 12 });
    const xr = (xs + xc) / 2 - 4; c.kasten(xr - 24, o - 9, 48, 18, c.F.karte, { rand: c.F.text }); c.text('R', xr, o + 22, { fett: true });
    c.linie(xc - 18, my - 7, xc + 18, my - 7, c.F.text, 3.5); c.linie(xc - 18, my + 7, xc + 18, my + 7, c.F.text, 3.5); c.text('C', xc + 28, my, { fett: true });
    // Ladung auf den Platten
    const n = Math.round((spannung(s, s.t) / U0) * 4);
    for (let i = 0; i < n; i++) { const x = xc - 40 + i * 6.5; c.text('+', x, my - 16, { farbe: c.F.rot, gr: 12, fett: true }); c.text('−', x, my + 18, { farbe: c.F.blau, gr: 12, fett: true }); }
    // technische Stromrichtung
    const i = strom(s, s.t);
    if (Math.abs(i) > 0.004) {
      const r = Math.sign(i), mitte = [(xs + xr - 24) / 2, o - 12];
      c.pfeil(mitte[0] - 14 * r, mitte[1], mitte[0] + 14 * r, mitte[1], c.F.orange, { dicke: 4 }); c.text('I', mitte[0], mitte[1] - 12, { farbe: c.F.orange, fett: true });
    }
    // Diagramm
    const istU = s.was === 'u', max = istU ? 12 : Math.ceil((U0 / s.R) * 10) / 10, f = istU ? spannung : strom;
    const min = istU || laden ? 0 : -max, hoch = !istU && !laden ? 0 : max;
    const kurve = (bis) => { const p = []; for (let k = 0; k <= 120; k++) { const t = (bis * k) / 120; p.push([t, f(s, t)]); } return p; };
    const farbe = istU ? c.F.violett : c.F.orange;
    const d = c.diagramm({ x: 46, y: 182, b: c.b - 62, h: c.h - 214, xMax: T, yMin: min, yMax: hoch, xName: 't in s', yName: istU ? 'U in V' : 'I in mA', kurven: [{ p: kurve(T), farbe: c.F.linie, strich: [5, 5], dicke: 1.5 }, { p: kurve(s.t), farbe, dicke: 3 }], punkte: [{ x: s.t, y: f(s, s.t), farbe, r: 4 }] });
    const t = tau(s);
    if (t <= T) { c.linie(d.x(t), 182, d.x(t), c.h - 32, c.F.grau, 1, [3, 4]); c.text('τ', d.x(t) + 9, 180, { gr: 13, fett: true, farbe: c.F.grau }); }
  },
});
