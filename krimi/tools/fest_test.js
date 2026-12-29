// Prüft die Fälle der Weihnachtskampagne ohne Browser: node krimi/tools/fest_test.js
// Genau eine Lösung je Fall, bei zwei Lesarten über beide gerechnet, Tipps ohne Raten und wer allein beim Gesuchten war, stimmt mit der Geschichte.
const Krimi = require('../js/zeichnen.js'), Leute = require('../js/leute.js'); require('../js/fest-leute.js');
const F = require('../js/fest-faelle.js'), Kern = require('../js/kern.js'), Tipps = require('../js/tipps.js'), { suche, loesungen, taeter } = require('./loeser.js');
let schlecht = 0; const key = String, bloss = (t) => t.replace(/<[^>]*>/g, ''), pruefe = (was, ok, mehr = '') => { if (!ok) schlecht++; console.log((ok ? 'ok     ' : 'FEHLER ') + was + (ok ? '' : ' ' + mehr)); };
const fest = Object.fromEntries(F.map((f) => [f.id, f])), stand = (f) => Object.fromEntries(Object.entries(f.loesung).map(([k, v]) => [k, key(v)]));
pruefe('zehn Fälle, fest1 bis fest10', F.map((f) => f.id) + '' == Array.from({ length: 10 }, (_, i) => 'fest' + (i + 1)) + '');
for (const f of F) {
  const m = [], p = Kern.plan(f), n = f.karte.length, L = loesungen(f), l = Kern.lesarten(f), s = stand(f);
  if (L.length != 1) m.push(L.length + ' Lösungen'); else if (Object.keys(s).some((w) => L[0][w] != s[w])) m.push('gespeicherte Lösung falsch');
  if (f.taeter && taeter(f, s) != f.taeter) m.push('falsche gesuchte Figur');
  if (f.karte.some((z) => z.length != n) || f.personen.length != n - 1 || f.personen.some((w, i) => Leute.L[w].n[0] != 'ABCDEFGH'[i])) m.push('Karte oder Figuren passen nicht');
  const da = {}; for (const [d, x, y] of f.dinge) for (let i = 0; i < (Krimi.M[d].w || 1); i++) for (let j = 0; j < (Krimi.M[d].h || 1); j++) { const k = key([x + i, y + j]); if (da[k]) m.push('doppelt belegt ' + k); da[k] = d; if (!p.raum[k] || p.raum[k] != p.raum[key([x, y])]) m.push(d + ' steht in zwei Räumen'); }
  if (!Krimi.SACHE[f.ding]) m.push('Gesuchtes fehlt: ' + f.ding);
  if (l) { // die falsche Lesart darf auch ohne die Regel „allein im Raum“ nirgends aufgehen
    const g = (i) => suche({ ...f, hinweise: l.L[i].hinweise }).length; if (g(1 - l.gilt)) m.push('falsche Lesart geht auf'); if (!g(l.gilt)) m.push('richtige Lesart geht nicht auf'); }
  const t = Tipps.weg(f), soll = n + (l ? 1 : 0); if (t.length != soll || t.some((q) => q.geraten)) m.push('Tipps müssen raten'); if (l && t.filter((q) => q.lesart === l.gilt).length != 1) m.push('Lesart wird nicht geklärt');
  for (const q of t) for (const e of q.stufen) if (bloss(e.text).length > 200 || /undefined|null/.test(e.text)) m.push('Tipp: ' + bloss(e.text));
  if (f.schilder && suche({ ...f, schilder: null }).filter((q) => taeter(f, q)).length < 2) m.push('geht auch ohne Zahlen');
  for (const [, , text] of f.regeln || []) if (!text) m.push('feste Angabe ohne Satz');
  pruefe(`${f.id}: ${L.length} Lösung, ${t.length} Tipps`, !m.length, [...new Set(m)].join('; '));
}
// Leicht genug: Vom leeren Plan an hat immer jemand nur noch ein Feld übrig, wenn man die gesetzten Figuren (und in Fall 6 die Zahlen) beachtet. Bei zwei Lesarten müssen alle anderen ohne das Wort feststehen
for (const f of F) {
  const p = Kern.plan(f), s = stand(f), l = Kern.lesarten(f), H = l ? l.L[l.gilt].hinweise : f.hinweise, da = {}, xy = (k) => k.split(','), m = [];
  const passt = (w, k) => H[w].every(([a, ...r]) => Kern.EINS[a] ? Kern.EINS[a](p, k, ...r) : Kern.ZWEI[a] ? !da[r[0]] || Kern.ZWEI[a](p, k, da[r[0]], r[1]) : true)
    && Object.values(da).every((q) => xy(q)[0] != xy(k)[0] && xy(q)[1] != xy(k)[1]) && (!f.schilder || Object.keys(da).filter((o) => p.raum[da[o]] == p.raum[k]).length < f.schilder[p.raum[k]]);
  const eins = (w) => p.frei.filter((k) => passt(w, k)).length == 1, sofort = f.personen.filter(eins).length;
  for (let offen = [...f.personen]; offen.length;) { const w = offen.find((o) => eins(o) && !(l && o == f.wisch.wer && offen.length > 1)); if (!w) { m.push('hier hat niemand nur noch ein Feld: ' + offen); break; } da[w] = s[w]; offen = offen.filter((o) => o != w); }
  if (!sofort) m.push('niemand steht sofort fest'); if (f.personen.some((w) => f.hinweise[w].length > 2)) m.push('mehr als zwei Hinweise für eine Figur');
  pruefe(`${f.id}: leicht genug, ${sofort} sofort`, !m.length, m.join('; '));
}
pruefe('Fall 9 spielt auf dem Plan von Fall 7', fest.fest9.karte == fest.fest7.karte && fest.fest9.dinge == fest.fest7.dinge);
const allein = (f, wer) => { const r = Kern.plan(f).raum, s = stand(f); return Object.keys(s).filter((w) => w != wer && r[s[w]] == r[s[wer]]); };   // wer noch im selben Raum ist
pruefe('Fall 8: Asta war allein bei der Kiste', allein(fest.fest8, '?') + '' == 'fest_asta');
pruefe('Fall 9: Teretia ist allein, und Fenja ist allein im Empfang', !allein(fest.fest9, '?').length && !allein(fest.fest9, 'fest_fenja').length && fest.fest9.raeume[Kern.plan(fest.fest9).raum[stand(fest.fest9).fest_fenja]].name == 'Empfang');
for (const i of [2, 3, 4, 5, 6, 7]) pruefe(`Fall ${i}: genau eine Person war dort`, allein(fest['fest' + i], '?') + '' == fest['fest' + i].taeter);
const finder = [2, 3, 5, 6, 7].map((i) => fest['fest' + i].taeter); pruefe('fünf Pakete, fünf Verstecker', new Set(finder).size == 5, finder + '');
process.exitCode = schlecht ? 1 : 0;
