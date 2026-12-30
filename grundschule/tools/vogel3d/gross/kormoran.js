/* Kormoran steht aufrecht wie auf Pfahl oder Ufer (Haltung "sitz" der Werkstatt als Grundform): nur so lässt sich das Flügeltrocknen zeigen. Zum Schwimmen gibt es die Fassung "wasser" */
const G = require("./_gaense-taucher.js");
/* Schwimmend: liegt tief, nur ein flacher Rücken schaut heraus, Hals steil, Schnabel schräg nach oben, Schwanz flach auf dem Wasser */
const schwimmend = (alt, kleid, X) => ({
  linie: 28.4, kette: alt.kette.map((p, i) => i === 0 ? [p[0], p[1] + 1.6, p[2], p[3]] : i === 1 ? [p[0], p[1] + .8, p[2], p[3]] : p),
  plus: [...alt.plus, ...G.mulde(8.2, -4, 29)],
  schnabel: { ...alt.schnabel, winkel: 13 },
  farbe(p) { const f = alt.farbe.call(this, p.s > .55 ? p : G.gerade(p, this.kette)); return p.s < .82 && f.glanz ? { ...f, glanz: .62 } : f; },
  schwinge: schwinge(alt, X),
  fluegel: { ...alt.fluegel, schulter: [11, 30], spitze: [-30, 28.6], hoehe: 9.5, flanke: .15, schirm: .82, ende: .15, bogen: .04, schulterfedern: 1.2 },
  schwanz: { ...alt.schwanz, ort: [-21.5, 27.4], winkel: -2, breite: 3.4, ruhe: 9 },
  haltungen: { ruhe: { beine: false },
    tauchen: { beine: false, kette: [[], [], [], [], [9.4, 26.6], [16.4, 30], [22.4, 30.6, 3.4], [28, 28.4, 2.8], [32, 24.6], [34, 21.6]], kopf: -40 } },
  d3: { ...alt.d3, auge: { vor: .25 }, bau: "schwimmer", schlag: 3.6, gleiten: .15, wesen: { tempo: 1.3, gewichte: { tauchen: 4.5, schwimmen: 5, gruendeln: 0, picken: 0, trocknen: 0, putzen: 1.4, schlafen: .4, schwanzwackeln: 0, fluegelschlagen: .7 } } },
});
/* bronzebraune Schuppen mit schwarzem Rand */
const schwinge = (alt, X) => (g, i, n, seite) => seite === "u" || g === "ST" ? alt.schwinge(g, i, n, seite) : g === "HS" || g === "AS" ? { c: "#26241f", saum: ["#14171a", .16] } : G.schuppe(X.M("#51483a", "#443d32", i % 3 / 2), "#12171a", .24, .86);
module.exports = (alt, kleid, X) => {
  if (kleid.includes("wasser")) return schwimmend(alt, kleid, X);
  const R = alt.kette, S = alt.haltungen.sitz.kette, dk = i => [S[i][0] - R[i][0], S[i][1] - R[i][1]], kopf = dk(R.length - 1);
  /* Punkte der liegenden Grundform um 46 Grad aufgerichtet, für die Färbung zurück */
  const C = Math.cos(.80), N = Math.sin(.80), auf = (x, y, s = 1) => [S[3][0] + (x - R[3][0]) * C - (y - R[3][1]) * N * s, S[3][1] + (x - R[3][0]) * N * s + (y - R[3][1]) * C];
  const zurueck = p => { const x = p.x - S[3][0], y = p.y - S[3][1]; return { ...p, x: R[3][0] + x * C + y * N, y: R[3][1] - x * N + y * C }; };
  const mit = h => ({ ...h, kette: h.kette.map((q, i) => q.length ? [q[0] + dk(i)[0], q[1] + dk(i)[1], ...q.slice(2)] : q) });
  return {
    wasser: false, kette: R.map((p, i) => [S[i][0], S[i][1], p[2], p[3]]),
    plus: alt.plus.map(p => [p[0] + kopf[0], p[1] + kopf[1], ...p.slice(2)]).concat([4, -4, -12, -19].map((x, i) => [...auf(x, 28.4 - i * .3), 12.0 - i * 1.4, 6.5, 6.5, 4.0 - i * .2, 1, true])),
    /* nur ein Hauch Blaugrün auf Schwarz */
    farbe(p) { const f = alt.farbe.call(this, p.s > .55 ? p : zurueck(p)); return p.s < .82 && f.glanz ? { ...f, glanz: .62 } : f; },
    schwinge: schwinge(alt, X),
    fluegel: { ...alt.fluegel, schulter: auf(10.5, 29.4), spitze: auf(-31, 28.4), hoehe: 11.5, flanke: .1, schirm: .82, ende: .15, bogen: .03, schulterfedern: 1.1 },
    /* Stoßschwanz als Stütze bis fast auf den Boden */
    schwanz: { ...alt.schwanz, ort: [...auf(...alt.schwanz.ort)], winkel: 46, breite: 3.6, ruhe: 14, laengen: [18, 17.6, 16.6, 15, 13, 11] },
    haltungen: { ruhe: {}, putzen: mit(alt.haltungen.putzen), schlaf: mit(alt.haltungen.schlaf) },
    d3: { ...alt.d3, auge: { vor: .25 }, bau: "steher", schlag: 3.6, gleiten: .15, wesen: { gewichte: { trocknen: 4, schreiten: .8, picken: 0, lauern: 0, schauen: 4, putzen: 2, strecken: .6 } } },
  };
};
module.exports.fassungen = { wasser: "", "schlicht-wasser": "schlicht" };
