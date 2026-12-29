// Flächenbedarf für Solarmodule: Bedarf / (Einstrahlung mal Wirkungsgrad)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ertrag = (s) => (s.H * s.eta) / 100;
export default (el) => sim(el, {
  alt: 'Benötigte Modulfläche, dargestellt als Felder von je einem Quadratmeter.', hoehe: 240,
  regler: [{ id: 'E', name: 'Bedarf im Jahr', min: 1000, max: 6000, schritt: 500, wert: 3000, einheit: 'kWh' }, { id: 'eta', name: 'Wirkungsgrad', min: 10, max: 24, schritt: 1, wert: 20, einheit: '%' }, { id: 'H', name: 'Einstrahlung je m² im Jahr', min: 900, max: 1200, schritt: 50, wert: 1000, einheit: 'kWh' }],
  anzeige: (s) => [['Ertrag je m² im Jahr', `${de(ertrag(s), 0)} kWh`], ['Modulfläche', `${de(s.E / ertrag(s), 1)} m²`]],
  zeichne(c, s) {
    const A = s.E / ertrag(s), sp = 12, ze = 6, q = Math.min((c.b - 16) / sp, (c.h - 34) / ze), x0 = (c.b - sp * q) / 2;
    for (let i = 0; i < sp * ze; i++) {
      const x = x0 + (i % sp) * q, y = 6 + Math.floor(i / sp) * q, anteil = Math.max(0, Math.min(1, A - i));
      c.kasten(x + 1.5, y + 1.5, q - 3, q - 3, c.F.grund, { r: 2 });
      if (anteil > 0) c.kasten(x + 1.5, y + 1.5, (q - 3) * anteil, q - 3, c.F.tuerkis, { r: 2 });
    }
    c.text(`${de(A, 1)} Felder zu je 1 m²`, c.b / 2, c.h - 12, { fett: true });
  },
});
