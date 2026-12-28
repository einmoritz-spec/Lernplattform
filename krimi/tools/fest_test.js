// Prüft die Fälle der Weihnachtskampagne ohne Browser: node krimi/tools/fest_test.js
// Genau eine Lösung je Fall, bei zwei Lesarten über beide gerechnet, Tipps ohne Raten, und die alten Pläne werden wirklich gebraucht.
const Krimi = require('../js/zeichnen.js'), Leute = require('../js/leute.js'); require('../js/fest-leute.js');
const F = require('../js/fest-faelle.js'), Kern = require('../js/kern.js'), Tipps = require('../js/tipps.js'), { suche, loesungen, taeter } = require('./loeser.js');
let schlecht = 0; const key = String, bloss = (t) => t.replace(/<[^>]*>/g, ''), pruefe = (was, ok, mehr = '') => { if (!ok) schlecht++; console.log((ok ? 'ok     ' : 'FEHLER ') + was + (ok ? '' : ' ' + mehr)); };
const fest = Object.fromEntries(F.map((f) => [f.id, f])), stand = (f) => Object.fromEntries(Object.entries(f.loesung).map(([k, v]) => [k, key(v)]));
pruefe('zehn Fälle, fest1 bis fest10', F.map((f) => f.id) + '' == Array.from({ length: 10 }, (_, i) => 'fest' + (i + 1)) + '');
for (const f of F) {
  const m = [], p = Kern.plan(f), n = f.karte.length, L = loesungen(f), l = Kern.lesarten(f), s = stand(f);
  if (L.length != 1) m.push(L.length + ' Lösungen'); else if (Object.keys(s).some((w) => L[0][w] != s[w])) m.push('gespeicherte Lösung falsch');
  if (!f.rest && taeter(f, s) != f.taeter) m.push('falsche gesuchte Figur');
  if (f.karte.some((z) => z.length != n) || f.personen.length != n - 1 || f.personen.some((w, i) => Leute.L[w].n[0] != 'ABCDEFGH'[i])) m.push('Karte oder Figuren passen nicht');
  const da = {}; for (const [d, x, y] of f.dinge) for (let i = 0; i < (Krimi.M[d].w || 1); i++) for (let j = 0; j < (Krimi.M[d].h || 1); j++) { const k = key([x + i, y + j]); if (da[k]) m.push('doppelt belegt ' + k); da[k] = d; if (!p.raum[k] || p.raum[k] != p.raum[key([x, y])]) m.push(d + ' steht in zwei Räumen'); }
  if (!Krimi.SACHE[f.ding]) m.push('Gesuchtes fehlt: ' + f.ding);
  if (l) { // die falsche Lesart darf auch ohne die Regel „allein im Raum“ nirgends aufgehen
    const g = (i) => suche({ ...f, hinweise: l.L[i].hinweise }).length; if (g(1 - l.gilt)) m.push('falsche Lesart geht auf'); if (!g(l.gilt)) m.push('richtige Lesart geht nicht auf'); }
  const t = Tipps.weg(f), soll = n + (l ? 1 : 0) - (f.fahrplan ? 1 : 0); if (t.length != soll || t.some((q) => q.geraten)) m.push('Tipps müssen raten'); if (l && t.filter((q) => q.lesart === l.gilt).length != 1) m.push('Lesart wird nicht geklärt');
  for (const q of t) for (const e of q.stufen) if (bloss(e.text).length > 200 || /undefined|null/.test(e.text)) m.push('Tipp: ' + bloss(e.text));
  if (f.schilder && suche({ ...f, schilder: null }).filter((q) => taeter(f, q)).length < 2) m.push('geht auch ohne Zahlen');
  if (f.regeln && suche({ ...f, regeln: null }).length < 2) m.push('geht auch ohne die alten Pläne');
  for (const [, , text] of f.regeln || []) if (!text) m.push('feste Angabe ohne Satz');
  if (f.fahrplan && f.fahrplan.zeichen.some((z, y) => [...z].some((c, x) => (c == '.') != (f.karte[y][x] != '.')))) m.push('Zeichen passen nicht zur Karte');
  for (const [w, r] of f.daneben?.bilder || []) { const alt = F.find((q) => !q.rest && q.ding == 'fest_paket' && q.taeter == w); if (!alt) m.push('Bild ohne alten Fall: ' + w); else if (!f.regeln.some(([o, h]) => o == w && h + '' == 'nichtin,' + r)) m.push('Bild ohne Angabe: ' + w); }
  pruefe(`${f.id}: ${L.length} Lösung, ${t.length} Tipps`, !m.length, [...new Set(m)].join('; '));
}
pruefe('Fall 8 spielt auf dem Plan von Fall 7, das Paket liegt am selben Platz', fest.fest8.karte == fest.fest7.karte && fest.fest8.dinge == fest.fest7.dinge && key(fest.fest8.loesung['?']) == key(fest.fest7.loesung['?']));
const finder = [2, 3, 5, 6, 7].map((i) => fest['fest' + i].taeter); pruefe('fünf Pakete, fünf Finder', new Set(finder).size == 5, finder + '');
process.exitCode = schlecht ? 1 : 0;
