// Diagramm mit positiven und negativen Werten, Zeitbeschriftung unter dem Feld (nicht auf den Kurven)
import { de } from '../../gemeinsam/nawi/js/kern.js';
export function plot(c, { x, y, b, h, xMin, xMax, yMax, yStep, yName, xName, zahlen = true, kurven }) {
  const X = (v) => x + ((v - xMin) / (xMax - xMin)) * b, Y = (v) => y + h / 2 - (v / yMax) * (h / 2);
  for (let v = Math.ceil(xMin); v <= xMax + 1e-9; v++) { c.linie(X(v), y, X(v), y + h, c.F.fein, 1); if (zahlen) c.text(de(v), X(v), y + h + 10, { gr: 11, farbe: c.F.grau }); }
  for (let v = -Math.floor(yMax / yStep) * yStep; v <= yMax + 1e-9; v += yStep) { c.linie(x, Y(v), x + b, Y(v), v ? c.F.fein : c.F.grau, v ? 1 : 1.5); c.text(de(v), x - 6, Y(v), { gr: 11, farbe: c.F.grau, aus: 'right' }); }
  c.linie(x, y, x, y + h, c.F.grau, 1.5);
  c.text(yName, x - 32, y - 14, { gr: 12, farbe: c.F.grau, aus: 'left' });
  if (xName) c.text(xName, x + b, y + h + (zahlen ? 24 : 12), { gr: 12, farbe: c.F.grau, aus: 'right' });
  c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(x, y - 2, b, h + 4); c.ctx.clip();
  for (const k of kurven) c.zug(k.p.map(([a, q]) => [X(a), Y(q)]), k.farbe, k.dicke || 2.5, { strich: k.strich });
  c.ctx.restore();
  return { x: X, y: Y };
}
