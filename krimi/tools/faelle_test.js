// Rechnet jeden Fall nach: node krimi/tools/faelle_test.js
// Genau eine Lösung, die gespeicherte Lösung stimmt, Figuren lückenlos ab A, jeder Hinweis hat einen Satz, alles steht im Plan.
const F = require('../js/faelle.js'), Kern = require('../js/kern.js'), Leute = require('../js/leute.js'), Krimi = require('../js/zeichnen.js'), { suche, loesungen } = require('./loeser.js');
let schlecht = 0;
for (const f of F) {
  const m = [], p = Kern.plan(f), n = f.karte.length, L = loesungen(f), l = L[0] || {};
  if (f.karte.some((z) => z.length != n)) m.push('Plan nicht quadratisch');
  if (f.personen.length != n - 1) m.push('falsche Zahl an Figuren');
  if (f.personen.some((q, i) => Leute.L[q].n[0] != 'ABCDEFGH'[i])) m.push('Namen nicht lückenlos ab A');
  if (L.length != 1) m.push(L.length + ' Lösungen');
  else if (Object.keys(l).some((w) => l[w] != f.loesung[w] + '')) m.push('gespeicherte Lösung falsch');
  const r = (w) => p.raum[f.loesung[w] + ''];
  if (f.personen.filter((w) => r(w) == r('?')) + '' != f.taeter) m.push('Täter falsch');
  const belegt = {}; for (const [name, x, y, q = {}] of f.dinge) for (let i = 0; i < (q.w || Krimi.M[name].w || 1); i++) for (let j = 0; j < (q.h || Krimi.M[name].h || 1); j++) { const k = (x + i) + ',' + (y + j); if (!p.raum[k]) m.push(name + ' außerhalb'); if (belegt[k]) m.push('doppelt belegt: ' + k); belegt[k] = 1; }
  const saetze = [...f.personen.flatMap((w) => f.hinweise[w].map((h) => Kern.satz(f, Leute.L[w].n, h, (i) => Leute.L[i].n))), ...f.spuren.map((h) => Kern.satz(f, f.personen.includes(h.at(-1)) && h.length > 3 ? Leute.L[h.at(-1)].n : '', h, (i) => Leute.L[i].n))];
  if (saetze.some((s) => !s || /undefined/.test(s))) m.push('Satz fehlt');
  schlecht += m.length; const ohneRegel = f.luege ? '' : `, ohne die Regel „allein“ ${suche(f, { grenze: 99 }).length}`;
  console.log(m.length ? 'FEHLER' : 'ok    ', f.id, `${n} × ${n}, ${L.length} Lösung${ohneRegel}`, m.join('; ')); if (process.argv[2]) saetze.forEach((s) => console.log('        ' + s.replace(/<.?b>/g, '')));
}
process.exit(schlecht ? 1 : 0);
