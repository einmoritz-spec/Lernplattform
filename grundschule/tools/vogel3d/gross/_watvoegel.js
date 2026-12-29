/* Gemeinsames der Watvögel: ohne den Schenkelzusatz (stand als Stufe vor den Beinen unter dem Bauch), Schwanz dicht unter die Handschwingen,
   Schirmfedern lang genug, dass angelegt keine gezackten Flecken aus Arm- und Handschwingen bleiben */
const WESEN = { steher: { gewichte: { schreiten: 3.5, picken: 3, lauern: 0, strecken: .4 } },
  /* Regenpfeifer: kurzer Spurt, stehen, schauen, ein einzelner Pick */
  regenpfeifer: { schritt: .6, schrittdauer: .11, gewichte: { schreiten: 6, schauen: 4, picken: 1.6, lauern: 0 } },
  laeufer: { schrittdauer: .17, picktempo: 2.6, gewichte: { schreiten: 4, picken: 4, lauern: 0 } } };
module.exports = (alt, art = "steher", o = {}) => {
  const K = alt.kette, S = alt.schwanz, F = alt.fluegel, r = K[1][2];
  /* Flügelbinde nur als schmaler Saum der Armschwingen, sonst stand angelegt ein breiter weißer Klotz */
  const schwinge = (g, i, n, seite) => { const f = alt.schwinge(g, i, n, seite); if (g !== "AS" && g !== "GD" || seite === "u" || typeof f?.c !== "function") return f; const b = o.binde ?? .92; return { ...f, c: (t, q) => f.c(t < b ? Math.min(t, .3) : t, q) }; };
  return {
    schwinge,
    plus: [alt.plus[0]],
    schwanz: { ...S, ort: [S.ort[0], S.ort[1] + r * (o.hoch ?? .35)], winkel: o.winkel ?? 8, ruhe: 3 },
    fluegel: { ...F, schirm: o.schirm ?? .96, armEnde: o.armEnde ?? .50, gd: o.gd ?? .13, ...o.fluegel },
    d3: { wesen: { ...WESEN[art], flugfaecher: .3 } },
  };
};
module.exports.WESEN = WESEN;
