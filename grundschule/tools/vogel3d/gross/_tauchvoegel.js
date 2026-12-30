/* Gemeinsames der Tauchvögel (Enten, Säger, Taucher, Rallen) */
"use strict";
/* Entenschwanz: flach und breit in der Rückenlinie, sonst steht er als abgesetzter Stummel nach oben. Kettenende voller, damit nichts einknickt */
const heck = (alt, dreh = 9, b = 1.25) => { const K = alt.kette[0]; return { schwanz: { ...alt.schwanz, winkel: (alt.schwanz.winkel ?? 0) + dreh, breite: alt.schwanz.breite * b, ruhe: Math.max(alt.schwanz.ruhe ?? 4, 18), dach: .3, laengen: alt.schwanz.laengen.map((l, i) => l * (1.28 - i * .07)) },
  /* flacher Keil hinter dem Kettenende: der Rumpf läuft in den Schwanz aus statt als Stiel zu enden */
  plus: [...alt.plus, [K[0] - .6, K[1] - .35, 0, K[2] * 1.7, K[2] * .75, K[2] * 1.15, K[2] * .9]] }; };
/* Verhalten: Tauchenten und Säger tauchen und gründeln nie, Picken an Land gibt es bei ihnen nicht */
const WESEN = {
  tauchente: { gewichte: { gruendeln: 0, picken: 0, tauchen: 4, schwimmen: 5 } },
  saeger: { gewichte: { gruendeln: 0, picken: 0, tauchen: 4.5, schwimmen: 6, schlafen: .5 }, tempo: 1.4 },
  meerente: { gewichte: { gruendeln: 0, picken: 0, tauchen: 4, fluegelschlagen: .7 } },
  taucher: { gewichte: { gruendeln: 0, picken: 0, tauchen: 4.5, schwimmen: 5, putzen: 2, schwanzwackeln: 0, fluegelschlagen: .2, schuetteln: .5 } },
};
const d3 = (alt, mehr) => ({ d3: { ...alt.d3, ...mehr } });
/* Angelegte Flügel und Schultern der Taucher heben sich sonst als dunkler Fleck ab: zur Rückenfarbe hin aufhellen, Weißes bleibt */
const flaum = (alt, X, ziel, t = .55) => { const f = X.F(ziel), m = c => { const a = X.F(c); return (a[0] + a[1] + a[2]) / 3 > .6 ? a : X.M(a, f, t); };
  return (g, i, n, seite) => { const o = alt.schwinge(g, i, n, seite), q = o && o.c ? o : { c: o || "#888888" }; if (seite === "u") return q; const c = q.c; return { ...q, c: typeof c === "function" ? (a, b) => m(c(a, b)) : m(c), ...(q.saum ? { saum: [m(q.saum[0]), q.saum[1]] } : {}) }; }; };
/* Flügel tief in Schultern und Flanken, wie bei schwimmenden Tauchern */
const versteckt = alt => ({ ...alt.fluegel, schulterfedern: 1.6, flanke: .42 });
module.exports = { flaum, versteckt, heck, WESEN, d3 };
