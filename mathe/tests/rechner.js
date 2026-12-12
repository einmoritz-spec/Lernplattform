// Rechner-Werkzeuge: quadratische Gleichungen, Dreiecke, Binomialverteilung
import { Bruch } from '../js/core/bruch.js';
import { loese as quad } from '../js/werkzeuge/quadratisch/index.js';
import { loese as dreieck } from '../js/werkzeuge/dreieck/index.js';
import { rechne, verteilung } from '../js/werkzeuge/binomial/index.js';

let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 8) console.log('✗', was); } };
const B = (z) => new Bruch(z);
const zufall = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

// Quadratisch: alle drei Verfahren liefern Nullstellen, die die Gleichung erfüllen
for (let i = 0; i < 1500; i++) {
  const [a, b, c] = [zufall(-5, 5) || 1, zufall(-9, 9), zufall(-9, 9)];
  const D = b * b - 4 * a * c;
  for (const m of ['pq', 'abc', 'qe']) {
    const r = quad(B(a), B(b), B(c), m);
    const erwartet = D > 0 ? 2 : D === 0 ? 1 : 0;
    pruef(r.punkte.length === erwartet, `Anzahl ${a},${b},${c} ${m}`);
    pruef(r.punkte.every((x) => Math.abs(a * x * x + b * x + c) < 1e-8), `Probe ${a},${b},${c} ${m}`);
  }
}

// (Toleranz 1e-3: bei fast rechtem Winkel ist der Sinussatz schlecht konditioniert)
// Dreieck: alle Fälle ergeben ein stimmiges Dreieck (Winkelsumme, Sinussatz)
const stimmt = (L) => Math.abs(L.w[0] + L.w[1] + L.w[2] - 180) < 1e-6 && [0, 1, 2].every((i) => Math.abs(L.s[i] / Math.sin((L.w[i] * Math.PI) / 180) - L.s[0] / Math.sin((L.w[0] * Math.PI) / 180)) < 1e-6);
for (let i = 0; i < 1500; i++) {
  const a = zufall(30, 120) / 10, b = zufall(30, 120) / 10, ga = zufall(200, 1500) / 10;
  const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((ga * Math.PI) / 180));
  const al = (Math.acos((b * b + c * c - a * a) / (2 * b * c)) * 180) / Math.PI, be = 180 - al - ga;
  for (const [s, w] of [[[a, b, c], [null, null, null]], [[a, b, null], [null, null, ga]], [[null, null, c], [al, be, null]], [[a, null, null], [al, null, ga]], [[a, b, null], [al, null, null]]]) {
    const r = dreieck(s, w);
    pruef(!r.fehler && r.loesungen.length >= 1 && r.loesungen.every(stimmt), `Dreieck ${JSON.stringify(s)} ${JSON.stringify(w)} ${r.fehler || ''}`);
    pruef(r.loesungen?.some((L) => L.s.every((x, k) => Math.abs(x - [a, b, c][k]) < 1e-3)), `Ausgangsdreieck unter Lösungen ${JSON.stringify(s)} ${JSON.stringify(w)}`);
  }
}
pruef(!!dreieck([1, 1, 5], [null, null, null]).fehler, 'Dreiecksungleichung');
pruef(dreieck([8, 10, null], [40, null, null]).loesungen.length === 2, 'mehrdeutiger Fall');

// Binomial: Verteilung summiert zu 1, Kenngrößen, bekannte Werte
for (let i = 0; i < 300; i++) {
  const nn = zufall(1, 400), p = zufall(0, 100) / 100;
  const f = verteilung(nn, p);
  pruef(Math.abs(f.reduce((s, x) => s + x, 0) - 1) < 1e-9, `Summe ${nn} ${p}`);
  const r = rechne(nn, p, 'zwischen', 0, zufall(0, nn), nn);
  pruef(r.erg >= 0 && r.erg <= 1 + 1e-9 && Math.abs(r.mu - nn * p) < 1e-9, `Kenngrößen ${nn} ${p}`);
}
const nah = (x, y) => Math.abs(x - y) < 1e-4;
pruef(nah(rechne(20, 0.3, 'hoechstens', 5, 0, 0).erg, 0.4164), 'P(X≤5)');
pruef(nah(rechne(20, 0.3, 'gleich', 6, 0, 0).erg, 0.1916), 'P(X=6)');
pruef(nah(rechne(20, 0.3, 'mindestens', 5, 0, 0).erg, 0.7625), 'P(X≥5)');
pruef(nah(rechne(10, 0.5, 'zwischen', 0, 3, 7).erg, 0.8906), 'P(3≤X≤7)');
pruef(nah(rechne(10, 0.5, 'weniger', 3, 0, 0).erg, rechne(10, 0.5, 'hoechstens', 2, 0, 0).erg), 'P(X<3)=P(X≤2)');
pruef(rechne(10, 0.5, 'weniger', 0, 0, 0).leer && rechne(10, 0.5, 'weniger', 0, 0, 0).erg === 0, 'leeres Intervall');

console.log(`Rechner-Werkzeuge: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
