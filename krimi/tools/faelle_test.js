// Rechnet jeden Fall nach: node krimi/tools/faelle_test.js
// Genau eine Lösung, die gespeicherte Lösung stimmt, Figuren lückenlos ab A, jeder Hinweis hat einen Satz, alles steht im Plan.
const F = require('../js/faelle.js'), Kern = require('../js/kern.js'), Leute = require('../js/leute.js'), Krimi = require('../js/zeichnen.js'), { suche, loesungen } = require('./loeser.js');
// Stufe 1 und 2 sind gemessen, nicht geschätzt: Das Prüfprogramm des Bausteins muss auf dieselbe Stufe und feine Stufe kommen, und das Gesuchte steht als Letztes fest.
const P = require('../../grundschule/js/blatt/krimi-pruefen.js'), V = require('../../grundschule/js/blatt/krimi-vorlagen.js');
let schlecht = 0;
for (const n of Object.keys(Krimi.M)) if (!Krimi.MASSE[n]) { schlecht++; console.log(`FEHLER ${n}: nicht gemessen, bitte krimi/tools/masse.js laufen lassen`); }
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
  if (f.stufe < 3) { const w = P.weg(V.ausFertig(f)); if (w.stufe != f.stufe || w.fein != f.fein) m.push(`gemessen Stufe ${w.stufe}.${w.fein}, angegeben ${f.stufe}.${f.fein}`); if (w.zuletzt != '?') m.push('Das Gesuchte steht nicht als Letztes fest'); if (f.personen.some((q) => f.hinweise[q].length > 2)) m.push('zu viele Hinweise für eine Figur'); }
  if (saetze.some((s) => !s || /undefined/.test(s))) m.push('Satz fehlt');
  // Fälle für Lagebeziehungen: nur die eingeschalteten Wörter, mindestens drei verschiedene Lagewörter
  if (f.lage) { const h = f.personen.flatMap((w) => f.hinweise[w].map((q) => q[0])); if (h.some((k) => !Kern.an(f).includes(k))) m.push('ausgeschaltetes Wort'); if (new Set(h.filter((k) => k != 'in' && k != 'auf')).size < 3) m.push('zu wenige Lagewörter'); }
  // „Neben“ heißt in jedem Fall nur links oder rechts. Wer darüber oder darunter war, bekommt „hinter“ oder „vor“
  if (f.woerter?.neben != 'seite') m.push('„neben“ nicht nur links und rechts');
  if (!f.lage && (f.woerter.text?.ueber != 'hinter' || f.woerter.text?.unter != 'vor')) m.push('andere Wörter als üblich');
  for (const w of f.personen) for (const [k, a] of f.hinweise[w]) if (k == 'neben' && !(f.luege && w == f.taeter)) { const [x, y] = f.loesung[w]; if (![x - 1, x + 1].some((q) => p.ding[q + ',' + y]?.art == a)) m.push(`${w} nicht links oder rechts neben ${a}`); }
  schlecht += m.length; const ohneRegel = f.luege ? '' : `, ohne die Regel „allein“ ${suche(f, { grenze: 99 }).length}`;
  console.log(m.length ? 'FEHLER' : 'ok    ', f.id, `${n} × ${n}, ${L.length} Lösung${ohneRegel}`, m.join('; ')); if (process.argv[2]) saetze.forEach((s) => console.log('        ' + s.replace(/<.?b>/g, '')));
}
process.exit(schlecht ? 1 : 0);
