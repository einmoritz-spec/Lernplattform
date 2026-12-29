// Michelson-Interferometer: ein Spiegel wird verschoben, am Detektor wechseln hell und dunkel
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { css } from './licht-welle-farbe.js';
export default (el) => sim(el, {
  alt: 'Aufbau eines Michelson-Interferometers: Laser, Strahlteiler, zwei Spiegel und Detektor.', hoehe: 320,
  regler: [{ id: 'x', name: 'Spiegel 1 verschoben um', min: 0, max: 2000, schritt: 10, wert: 0, einheit: 'nm' }, { id: 'l', name: 'Wellenlänge', min: 450, max: 650, schritt: 10, wert: 630, einheit: 'nm' }],
  anzeige: (s) => [['Wegunterschied 2·Δx', `${de(2 * s.x)} nm`], ['Δs : λ', de((2 * s.x) / s.l, 2)], ['Helligkeit', `${de(100 * Math.cos((2 * Math.PI * s.x) / s.l) ** 2, 0)} %`]],
  zeichne(c, s) {
    const mx = c.b * 0.46, my = 130, rot = css(s.l), v = (s.x / 2000) * 28, xs = c.b - 40 - 28 + v;
    c.linie(14, my, xs, my, rot, 3); c.linie(mx, my, mx, 30, rot, 3); c.linie(mx, my, mx, 230, rot, 3);
    c.kasten(8, my - 12, 38, 24, c.F.metall, { r: 4, rand: c.F.text, dicke: 1 }); c.text('Laser', 27, my + 27, { gr: 12 });
    c.linie(mx - 24, my + 24, mx + 24, my - 24, c.F.tuerkis, 5); c.text('Strahlteiler', mx - 30, my - 24, { aus: 'right', gr: 12, grund: true });
    c.kasten(mx - 28, 18, 56, 10, c.F.metall, { rand: c.F.text, dicke: 1 }); c.text('Spiegel 2 (fest)', mx + 36, 24, { aus: 'left', gr: 12 });
    c.kasten(xs, my - 30, 10, 60, c.F.metall, { rand: c.F.text, dicke: 1 }); c.text('Spiegel 1', c.b - 8, my - 44, { aus: 'right', gr: 12 });
    c.pfeil(c.b - 60, my + 46, c.b - 22, my + 46, c.F.text, { dicke: 2 }); c.text('Δx', c.b - 72, my + 46, { gr: 12 });
    // Detektor: Ringsystem, Phase wächst zum Rand hin
    const cy = 268, R = 36, ph = (2 * Math.PI * s.x) / s.l;
    c.kreis(mx, cy, R, '#000', c.F.text, 1);
    for (let r = R; r > 0; r -= 1) { c.ctx.globalAlpha = 1; c.kreis(mx, cy, r, '#000'); c.ctx.globalAlpha = Math.cos(ph - 2.2 * Math.PI * (r / R) ** 2) ** 2; c.kreis(mx, cy, r, rot); }
    c.ctx.globalAlpha = 1;
    c.text('Schirm', mx + R + 10, cy - 8, { aus: 'left', gr: 12 }); c.text('Mitte zählt', mx + R + 10, cy + 10, { aus: 'left', gr: 12, farbe: c.F.grau });
  },
});
