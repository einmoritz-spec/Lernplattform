import { auswerte } from '../js/werkzeuge/raum/sprache.js';
import * as R from '../js/core/raum.js';
let fehler = 0;
const pruef = (ok, was) => { if (!ok) { fehler++; console.log('✗', was); } };
const r = auswerte([
  'A = (1|2|3)', 'B(3|-1|0,5)', 'C = (0|0|4)', 'u = (1, 0, 2)', 'AB', 'v = AC',
  'g: X = A + t*AB', 'h: AB', 'k: (0|0|0) + s(1;1;1)', 'E: 2x + y - z = 4', 'F: A + r*AB + s*AC', 'G: ABC', 'ABC', '[AB]',
  'w = (1|2)', 'H: x + y', 'q = Q', 'g2 = A + t·u', 'K: -x + 3z = 1/2',
].map((text) => ({ text }))).map((e) => e || {});
pruef(r[0].art === 'punkt' && r[0].w.join() === '1,2,3', 'Punkt');
pruef(r[1].art === 'punkt' && r[1].w[2] === 0.5, 'Punkt kurz mit Komma');
pruef(r[3].art === 'vektor' && r[3].w.join() === '1,0,2', 'Vektor');
pruef(r[4].art === 'vektor' && r[4].w.join() === '2,-3,-2.5' && r[4].von.join() === '1,2,3', 'AB');
pruef(r[5].art === 'vektor' && r[5].w.join() === '-1,-2,1', 'v = AC');
pruef(r[6].art === 'gerade' && r[6].v.join() === '2,-3,-2.5', 'Gerade Parameterform');
pruef(r[7].art === 'gerade', 'Gerade AB');
pruef(r[8].art === 'gerade' && r[8].v.join() === '1,1,1', 'Gerade mit ;');
pruef(r[9].art === 'ebene' && r[9].n.join() === '2,1,-1' && r[9].d === 4, 'Koordinatenform ' + JSON.stringify(r[9]));
pruef(r[10].art === 'ebene' && Math.abs(R.skalar(r[10].n, [1, 2, 3]) - r[10].d) < 1e-9 && Math.abs(R.skalar(r[10].n, [0, 0, 4]) - r[10].d) < 1e-9, 'Parameterform');
pruef(r[11].art === 'ebene', 'Ebene ABC');
pruef(r[12].art === 'dreieck', 'Dreieck');
pruef(r[13].art === 'strecke', 'Strecke');
pruef(r[14].fehler, 'Fehler zwei Koordinaten');
pruef(r[15].fehler, 'Fehler ohne =');
pruef(r[16].fehler, 'Fehler unbekannt');
pruef(r[17].art === 'gerade', 'Gerade mit = ' + JSON.stringify(r[17]));
pruef(r[18].art === 'ebene' && r[18].d === 0.5, 'Bruch rechts');
// Rechnen mit Punkten und Vektoren
const s = auswerte(['A = (1|2|3)', 'B = (3|0|1)', 'u = (1,0,2)', 'M = (A+B)/2', 'w = 2u - u', 'P = A + u', 'n = u×u', 's = u·u', '|AB|',
  'E: x = 3', 'F: x1 + 2x3 = 1', 'g: X = (A+B)/2 + t*(B−A)'].map((text) => ({ text })));
pruef(s[3].art === 'punkt' && s[3].w.join() === '2,1,2', 'Mittelpunkt');
pruef(s[4].art === 'vektor' && s[4].w.join() === '1,0,2', 'Vektorsumme');
pruef(s[5].art === 'punkt' && s[5].w.join() === '2,2,5', 'Punkt plus Vektor');
pruef(s[6].w.join() === '0,0,0' && s[7].wert === 5 && Math.abs(s[8].wert - Math.sqrt(12)) < 1e-9, 'Produkte und Länge');
pruef(s[9].art === 'ebene' && s[9].n.join() === '1,0,0' && s[9].d === 3, 'Ebene x = 3');
pruef(s[10].art === 'ebene' && s[10].n.join() === '1,0,2', 'x1, x3');
pruef(s[11].art === 'gerade' && s[11].p.join() === '2,1,2', 'Gerade mit Rechnung');
// Lagebeziehungen gegen Zufall prüfen
for (let i = 0; i < 2000; i++) {
  const z = () => [0, 1, 2].map(() => Math.round(Math.random() * 10 - 5));
  const g = { p: z(), v: z() }, h = { p: z(), v: z() }; if (R.istNull(g.v) || R.istNull(h.v)) continue;
  const l = R.geradeGerade(g, h);
  if (l.art === 'schneiden') { const d = R.punktGerade(l.punkt, g).abstand + R.punktGerade(l.punkt, h).abstand; pruef(d < 1e-6, 'Schnittpunkt liegt nicht auf beiden'); }
  const e = { n: z(), d: Math.round(Math.random() * 8 - 4) }; if (R.istNull(e.n)) continue;
  const ge = R.geradeEbene(g, e);
  if (ge.art === 'schneiden') pruef(Math.abs(R.skalar(e.n, ge.punkt) - e.d) < 1e-6, 'Durchstoßpunkt');
  const f = { n: z(), d: 1 }; if (R.istNull(f.n)) continue;
  const ee = R.ebeneEbene(e, f);
  if (ee.art === 'schneiden') { const q = R.add(ee.gerade.p, ee.gerade.v); pruef(Math.abs(R.skalar(e.n, q) - e.d) < 1e-6 && Math.abs(R.skalar(f.n, q) - f.d) < 1e-6, 'Schnittgerade'); }
}
console.log(fehler ? `Raum: ${fehler} Fehler` : 'Raum: alles richtig');
if (fehler) process.exitCode = 1;
