/* Zwergtaucher: rundes, weiches Heck statt eines eckig abgeschnittenen Blocks, Schwimmlappen */
const T = require("./_tauchvoegel.js");
module.exports = (alt, kleid, X) => ({
  kette: alt.kette.map((p, i) => i === 0 ? [-6.0, 2.5, 1.5, 1.2] : i === 1 ? [-4.6, 2.55, 3.0, 1.24] : p),
  plus: [...alt.plus.filter(p => p[0] > 0), [-5.6, 3.0, 0, 1.6, 1.25, 1.7, 1.8]],
  /* Heckflaum kürzer und anliegender, sonst franst er zu einer Kante aus */
  farbe(p) { const f = alt.farbe.call(this, p.x < -2.5 ? { ...p, x: -2.5 + (p.x + 2.5) * 1.25 } : p); return p.x < -2.5 && f.c ? { ...f, l: Math.min(f.l || 1, 1.45), heb: Math.min(f.heb || 0, .2), b: Math.max(f.b || .4, .3) } : f; },
  schwinge: T.flaum(alt, X, "#80634c", .65), fluegel: T.versteckt(alt), ...T.d3(alt, { lappen: 1, schlag: 9, wesen: T.WESEN.taucher }) });
