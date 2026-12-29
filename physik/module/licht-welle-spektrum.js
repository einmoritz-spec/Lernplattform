// Elektromagnetisches Spektrum: Wellenlänge logarithmisch wählen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { css } from './licht-welle-farbe.js';
const C = 2.998e8, H = 6.626e-34, E = 1.602e-19;
const HOCH = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const pot = (v) => { let e = Math.floor(Math.log10(v)), m = v / 10 ** e; if (m >= 9.995) { m = 1; e++; } return e === 0 ? de(m, 2) : `${de(m, 2)} · 10${[...String(e)].map((z) => HOCH[z]).join('')}`; };
const laenge = (l) => (l >= 1 ? `${de(l, l < 10 ? 2 : 0)} m` : l >= 1e-3 ? `${de(l * 1e3, l < 1e-2 ? 2 : 0)} mm` : l >= 1e-6 ? `${de(l * 1e6, l < 1e-5 ? 2 : 0)} µm` : l >= 1e-9 ? `${de(l * 1e9, l < 1e-8 ? 2 : 0)} nm` : `${de(l * 1e12, 2)} pm`);
const BEREICHE = [[-12, -11, 'Gamma', 'violett', 'Kernumwandlungen, Strahlentherapie'], [-11, -8, 'Röntgen', 'tuerkis', 'Durchleuchten, ionisierend'], [-8, Math.log10(380e-9), 'UV', 'blau', 'Bräunung, Sonnenbrand, Vitamin D'], [Math.log10(380e-9), Math.log10(780e-9), 'sichtbar', 'gelb', 'Sehen, Fotosynthese'], [Math.log10(780e-9), -3, 'Infrarot', 'rot', 'Wärmestrahlung, Fernbedienung'], [-3, 0, 'Mikrowellen', 'orange', 'Mobilfunk, WLAN, Mikrowellenherd'], [0, 3, 'Radio', 'gruen', 'Rundfunk']];
export default (el) => sim(el, {
  alt: 'Skala aller elektromagnetischen Wellen von Gammastrahlung bis Radiowellen mit Markierung der gewählten Wellenlänge.', hoehe: 210,
  regler: [{ id: 'x', name: 'Wellenlänge', min: -12, max: 3, schritt: 0.05, wert: -6.25, text: (v) => laenge(10 ** v) }],
  anzeige: (s) => { const l = 10 ** s.x, f = C / l; return [['Frequenz', `${pot(f)} Hz`], ['Energie je Photon', `${pot((H * f) / E)} eV`]]; },
  zeichne(c, s) {
    const x0 = 10, b = c.b - 20, X = (v) => x0 + ((v + 12) / 15) * b, y = 46, h = 40;
    const akt = BEREICHE.find((r) => s.x < r[1]) || BEREICHE.at(-1);
    for (const r of BEREICHE) { c.ctx.globalAlpha = r === akt ? 0.85 : 0.35; c.kasten(X(r[0]), y, X(r[1]) - X(r[0]), h, c.F[r[3]]); c.ctx.globalAlpha = 1; }
    c.linie(X(s.x), y - 10, X(s.x), y + h + 8, c.F.text, 3);
    c.text(akt[2], Math.max(50, Math.min(c.b - 50, X(s.x))), y - 24, { fett: true, gr: 15 });
    [[-12, '1 pm'], [-9, '1 nm'], [-6, '1 µm'], [-3, '1 mm'], [0, '1 m'], [3, '1 km']].forEach(([v, t]) => { c.linie(X(v), y + h, X(v), y + h + 5, c.F.grau, 1); c.text(t, Math.max(20, Math.min(c.b - 20, X(v))), y + h + 18, { gr: 11, farbe: c.F.grau }); });
    c.text(akt[4], c.b / 2, 132, { gr: c.b < 420 ? 12 : 13 });
    // sichtbarer Ausschnitt, gedehnt
    const vx = (nm) => x0 + ((nm - 380) / 400) * b, nm = 10 ** s.x * 1e9;
    for (let n = 380; n < 780; n += 4) c.kasten(vx(n), 160, b / 100 + 1, 18, css(n));
    if (nm >= 380 && nm <= 780) c.linie(vx(nm), 154, vx(nm), 184, c.F.text, 3);
    c.text('sichtbarer Bereich vergrößert', c.b / 2, 148, { gr: 11, farbe: c.F.grau });
    c.text('380 nm', x0, 192, { aus: 'left', gr: 11, farbe: c.F.grau }); c.text('780 nm', x0 + b, 192, { aus: 'right', gr: 11, farbe: c.F.grau });
  },
});
