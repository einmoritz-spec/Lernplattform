// Vakuum-Fotozelle mit Gegenfeld: Wellenlänge, Intensität, Gegenspannung und Kathodenmetall
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const WA = { cs: 2.1, k: 2.3, zn: 4.3 };
const eph = (s) => 1239.84 / s.l; // Photonenenergie in eV (Wellenlänge in nm)
const ekin = (s) => eph(s) - WA[s.m];
const anteil = (s) => (ekin(s) <= 0 || s.U >= ekin(s) ? 0 : (1 - s.U / ekin(s)) ** 2); // Modell für die Energieverteilung
const farbe = (F, l) => (l < 450 ? F.violett : l < 495 ? F.blau : l < 570 ? F.gruen : l < 590 ? F.gelb : l < 620 ? F.orange : F.rot);
export default (el) => sim(el, {
  alt: 'Eine Fotozelle: Licht trifft auf die Kathode, Elektronen fliegen gegen eine Gegenspannung zur Anode.', hoehe: 300, lauf: 'gleich',
  wahl: [{ id: 'm', name: 'Kathode', werte: { cs: 'Cäsium', k: 'Kalium', zn: 'Zink' }, wert: 'cs' }],
  regler: [{ id: 'l', name: 'Wellenlänge des Lichts', min: 250, max: 700, schritt: 5, wert: 405, einheit: 'nm' }, { id: 'p', name: 'Intensität', min: 20, max: 100, schritt: 10, wert: 60, einheit: '%' }, { id: 'U', name: 'Gegenspannung', min: 0, max: 3, schritt: 0.05, wert: 0, einheit: 'V' }],
  start: (s) => { s.e = []; s.rest = 0; },
  schritt(s, dt) {
    if (ekin(s) > 0) s.rest += dt * s.p * 0.16;
    while (s.rest >= 1) { s.rest -= 1; const E = ekin(s) * (1 - Math.sqrt(Math.random())); s.e.push({ x: 0, y: Math.random(), v: Math.sqrt(E + 0.03) * 0.55 }); }
    const a = -(0.55 ** 2) * s.U / 2; // Gegenfeld bremst gleichmäßig
    for (const q of s.e) { q.x += q.v * dt + (a * dt * dt) / 2; q.v += a * dt; }
    s.e = s.e.filter((q) => q.x >= 0 && q.x < 1);
  },
  geaendert: (s, id) => { if (id === 'm' || id === 'l') s.e = []; },
  anzeige: (s) => [['Energie eines Photons', `${de(eph(s), 2)} eV`], ['Austrittsarbeit', `${de(WA[s.m], 1)} eV`], ['größte Bewegungsenergie', ekin(s) > 0 ? `${de(ekin(s), 2)} eV` : 'kein Elektron'], ['Fotostrom (Höchstwert 100)', de(s.p * anteil(s), 0)]],
  zeichne(c, s) {
    const x0 = 34, x1 = c.b - 34, o = 62, u = 206, F = c.F, fl = farbe(F, s.l);
    c.kasten(8, 36, c.b - 16, u - 26, F.grund, { r: 40, rand: F.linie, dicke: 2 });
    c.kasten(x0 - 10, o, 10, u - o, F.metall); c.kasten(x1, o, 10, u - o, F.metall);
    // Licht von oben rechts auf die Kathode
    c.ctx.globalAlpha = 0.25 + s.p / 140;
    for (let i = 0; i < 3; i++) c.pfeil(x0 + 92 + i * 26, 14 + i * 4, x0 + 6 + i * 6, o + 50 + i * 36, s.l < 380 ? F.grau : fl, { dicke: 2.5 });
    c.ctx.globalAlpha = 1;
    c.text(s.l < 380 ? 'UV-Licht' : 'Licht', x0 + 104, 18, { aus: 'left', grund: true });
    for (const q of s.e || []) c.kreis(x0 + 4 + q.x * (x1 - x0 - 8), o + 8 + q.y * (u - o - 16), 4, F.blau);
    c.text('Kathode', x0 - 16, u + 24, { aus: 'left' }); c.text('Anode', x1 + 16, u + 24, { aus: 'right' });
    // Stromkreis mit Gegenspannung und Strommesser
    const y = 270, m = c.b / 2;
    c.zug([[x0 - 5, u], [x0 - 5, u + 8]], F.text, 2); c.zug([[x1 + 5, u], [x1 + 5, u + 8]], F.text, 2);
    c.zug([[x0 - 5, u + 36], [x0 - 5, y], [m - 75, y]], F.text, 2); c.zug([[x1 + 5, u + 36], [x1 + 5, y], [m + 75, y]], F.text, 2); c.linie(m - 45, y, m + 45, y, F.text, 2);
    c.kasten(m - 75, y - 13, 30, 26, F.karte, { rand: F.orange }); c.text('A', m - 60, y, { fett: true, farbe: F.orange });
    c.kasten(m + 45, y - 13, 30, 26, F.karte, { rand: F.violett }); c.text('U', m + 60, y, { fett: true, farbe: F.violett });
    c.text(`Gegenspannung ${de(s.U, 2)} V`, m, y + 22, { farbe: F.violett, gr: 12 });
    c.text('Kathode +, Anode −', m, u + 40, { gr: 12, farbe: F.grau });
  },
});
