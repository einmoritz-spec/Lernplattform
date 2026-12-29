/* Kormoran steht aufrecht wie auf Pfahl oder Ufer (Haltung "sitz" der Werkstatt als Grundform): nur so lässt sich das Flügeltrocknen zeigen. Im Wasser läge es unsichtbar */
module.exports = alt => {
  const R = alt.kette, S = alt.haltungen.sitz.kette, dk = i => [S[i][0] - R[i][0], S[i][1] - R[i][1]], kopf = dk(R.length - 1);
  /* Punkte der liegenden Grundform um 46 Grad aufgerichtet, für die Färbung zurück */
  const C = Math.cos(.80), N = Math.sin(.80), auf = (x, y, s = 1) => [S[3][0] + (x - R[3][0]) * C - (y - R[3][1]) * N * s, S[3][1] + (x - R[3][0]) * N * s + (y - R[3][1]) * C];
  const zurueck = p => { const x = p.x - S[3][0], y = p.y - S[3][1]; return { ...p, x: R[3][0] + x * C + y * N, y: R[3][1] - x * N + y * C }; };
  const mit = h => ({ ...h, kette: h.kette.map((q, i) => q.length ? [q[0] + dk(i)[0], q[1] + dk(i)[1], ...q.slice(2)] : q) });
  return {
    wasser: false, kette: R.map((p, i) => [S[i][0], S[i][1], p[2], p[3]]),
    plus: alt.plus.map(p => [p[0] + kopf[0], p[1] + kopf[1], ...p.slice(2)]),
    farbe(p) { return alt.farbe.call(this, p.s > .55 ? p : zurueck(p)); },
    fluegel: { ...alt.fluegel, schulter: auf(...alt.fluegel.schulter), spitze: auf(...alt.fluegel.spitze), flanke: .16 },
    /* Stoßschwanz als Stütze bis fast auf den Boden */
    schwanz: { ...alt.schwanz, ort: [...auf(...alt.schwanz.ort)], winkel: 42 },
    haltungen: { ruhe: {}, putzen: mit(alt.haltungen.putzen), schlaf: mit(alt.haltungen.schlaf) },
    d3: { ...alt.d3, bau: "steher", schlag: 3.6, gleiten: .15, wesen: { gewichte: { trocknen: 4, schreiten: .8, picken: 0, lauern: 0, schauen: 4, putzen: 2, strecken: .6 } } },
  };
};
