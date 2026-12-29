// Einsteinsche Gerade: Messpunkte sammeln, Metalle vergleichen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const WA = { cs: 2.1, k: 2.3, zn: 4.3 }, H = 0.41357; // h in eV je 10^14 Hz
const NAME = { cs: 'Cäsium', k: 'Kalium', zn: 'Zink' };
export default (el) => sim(el, {
  alt: 'Diagramm der größten Bewegungsenergie der Elektronen über der Frequenz des Lichts.', hoehe: 330,
  wahl: [{ id: 'm', name: 'Kathode', werte: NAME, wert: 'cs' }],
  regler: [{ id: 'f', name: 'Frequenz', min: 3, max: 12, schritt: 0.25, wert: 8, text: (v) => `${de(v, 2)} · $10^{14}$ Hz` }],
  schalter: [{ id: 'v', name: 'Gerade bis zur y-Achse verlängern', wert: false }],
  start: (s) => { s.p = { cs: new Set(), k: new Set(), zn: new Set() }; s.p[s.m].add(s.f); },
  geaendert: (s) => { s.p[s.m].add(s.f); },
  anzeige: (s) => { const E = H * s.f - WA[s.m]; return [['größte Bewegungsenergie', E > 0 ? `${de(E, 2)} eV` : 'kein Elektron'], ['Gegenspannung dafür', E > 0 ? `${de(E, 2)} V` : '0 V'], ['Grenzfrequenz', `${de(WA[s.m] / H, 2)} · $10^{14}$ Hz`]]; },
  zeichne(c, s) {
    const F = c.F, farben = { cs: F.violett, k: F.tuerkis, zn: F.braun };
    const kurven = [];
    for (const m of Object.keys(NAME)) {
      if (!s.p?.[m].size) continue;
      const fg = WA[m] / H, f2 = Math.min(12, (3 + WA[m]) / H);
      if (f2 > fg) kurven.push({ p: [[fg, 0], [f2, H * f2 - WA[m]]], farbe: farben[m] });
      if (s.v) kurven.push({ p: [[0, -WA[m]], [fg, 0]], farbe: farben[m], strich: [6, 5] });
    }
    const punkte = Object.keys(NAME).flatMap((m) => [...(s.p?.[m] || [])].filter((f) => H * f > WA[m]).map((f) => ({ x: f, y: H * f - WA[m], farbe: farben[m], r: 4 })));
    const d = c.diagramm({ x: 40, y: 28, b: c.b - 56, h: 262, xMax: 12, yMin: -5, yMax: 3, yName: 'Bewegungsenergie in eV', xName: 'f in 10¹⁴ Hz', kurven, punkte });
    const E = H * s.f - WA[s.m];
    c.kreis(d.x(s.f), d.y(Math.max(0, E)), 7, null, farben[s.m], 2.5);
    if (s.v && s.p[s.m].size) { c.kreis(d.x(0), d.y(-WA[s.m]), 5, farben[s.m]); c.text(`−${de(WA[s.m], 1)} eV`, d.x(0) + 10, d.y(-WA[s.m]), { aus: 'left', farbe: farben[s.m], grund: true, fett: true }); }
    Object.keys(NAME).filter((m) => s.p?.[m].size).forEach((m, i) => c.text(NAME[m], c.b - 18, d.y(-3) + i * 20, { aus: 'right', farbe: farben[m], fett: true, grund: true }));
  },
});
