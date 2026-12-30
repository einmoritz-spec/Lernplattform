/* Junge Spechte: Man sieht sie von Nahem fast nur im Höhleneingang. Große dunkle Augen, und rundherum kurze Federn, sonst decken sie das Auge halb zu */
module.exports = alt => { const r = alt.auge.r * 1.42, [ex, ey] = alt.auge.ort; return {
  auge: { ...alt.auge, r }, d3: { ...alt.d3, auge: { frei: 1.14, vor: .04 } },
  farbe(p) { const c = alt.farbe.call(this, p); if (!c || !(p.s > .6) || Math.hypot(p.kx - ex, p.ky - ey) > r * 2.4) return c; return { ...(c.c ? c : { c }), l: .42, b: .28, heb: 0 }; },
}; };
