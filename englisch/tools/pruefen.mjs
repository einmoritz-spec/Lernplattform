// Prüft alle Inhaltsdateien auf typische Fehler.  Aufruf:  node tools/pruefen.mjs
//          node tools/pruefen.mjs grammatik/satzbau/pronomen …   nur Dateien, deren Pfad eines der Wörter enthält
import { readFileSync } from 'node:fs';
import { same, norm } from '../js/check.js';
const root = new URL('../data/', import.meta.url);
const read = p => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
const manifest = read('manifest.json');
let fehler = 0, dateien = 0;
const melde = (datei, text) => { fehler++; console.log(`✗ ${datei}: ${text}`); };
const NUR = process.argv.slice(2);
const kern = s => norm(String(s).replace(/\([^)]*\)/g, ' ').replace(/___/g, ' _ ')).replace(/\s+/g, ' ');
// dieselbe Aufgabe zweimal in einer Datei
function pruefeDoppelt(datei, liste, was){
  const da = new Set();
  liste.forEach(s => { const k = kern(s); if(da.has(k)) melde(datei, `${was} doppelt: „${s}“`); da.add(k); });
}
const lueckenZahl = s => (String(s).match(/___/g) || []).length;

function pruefeSatz(datei, it, wo){
  const blanks = it.blanks || [it.answers];
  if(!blanks || blanks.some(b => !Array.isArray(b) || !b.length)) return melde(datei, `${wo}: Antworten fehlen – „${it.sentence}“`);
  if(lueckenZahl(it.sentence) !== blanks.length) melde(datei, `${wo}: ${lueckenZahl(it.sentence)} Lücke(n), aber ${blanks.length} Antwort-Gruppe(n) – „${it.sentence}“`);
  for(const m of String(it.sentence).matchAll(/\(([^)]*)\)/g))
    if(/\b\w+(ing|ed)\b/.test(m[1]) && !/\b(going|allowed|interesting|boring|exciting|surprising|amazing|bring|sing|ring|need|succeed|feed|bleed|speed|proceed|hard-working|red|sleeping|running|wooden|tired|bored|interested)\b/.test(m[1]))
      melde(datei, `${wo}: Hinweis „(${m[1]})“ enthält vermutlich eine schon gebeugte Form`);
}
function pruefeMC(datei, it, wo){
  if(!Array.isArray(it.options) || it.correctIndex == null || it.correctIndex >= it.options.length) return melde(datei, `${wo}: correctIndex passt nicht zu den Optionen`);
  if(new Set(it.options.map(o => String(o).trim())).size !== it.options.length) melde(datei, `${wo}: gleiche Option zweimal – „${it.question}“`);
}
// Format-Prüfungen, die für Themen („more“) und Übungssammlungen gleich sind
function pruefeSet(datei, format, m, wo){
  if(format === 'spot') m.items.forEach(it => {
    const w = it.sentence.split(' '), [a, b] = [].concat(it.wrong, it.wrong).slice(0, 2);
    if(a < 0 || b >= w.length || !it.answers?.length) return melde(datei, `${wo}: „${it.sentence}“ – falsches Wort außerhalb des Satzes`);
    const alt = w.slice(a, b + 1).join(' ');
    if(it.answers.some(x => String(x).toLowerCase().replace(/[.,!?]/g, '') === alt.toLowerCase().replace(/[.,!?]/g, ''))) melde(datei, `${wo}: Korrektur ist gleich dem falschen Wort – „${it.sentence}“`);
  });
  if(format === 'match'){
    if(new Set(m.pairs.map(p => p.right)).size !== m.pairs.length) melde(datei, `${wo}: doppelte rechte Seite`);
    if(new Set(m.pairs.map(p => p.left)).size !== m.pairs.length) melde(datei, `${wo}: doppelte linke Seite`);
  }
  if(format === 'free') m.items.forEach(it => {
    if(!it.answers?.length) return melde(datei, `${wo}: Lösung fehlt bei „${it.task}“`);
    if(!it.sentence && same(it.task, it.answers)) melde(datei, `${wo}: Aufgabe wird unverändert als richtig gewertet – „${it.task}“`);
  });
  if(format === 'sort') m.items.forEach(it => { if(it.cat == null || it.cat >= m.categories.length) melde(datei, `${wo}: „${it.text}“ – Kategorie existiert nicht`); });
  if(format === 'order') m.items.forEach(s => { if(/___/.test(s) || s.split(/\s+/).length < 3) melde(datei, `${wo}: Satz zum Bauen zu kurz oder mit Lücke – „${s}“`); });
  if(format === 'gaptext' && m.words && m.words.length <= new Set(m.blanks.map(b => b[0])).size) melde(datei, `${wo}: Wortkasten ohne zusätzliche Ablenker`);
}

for(const tab of manifest.tabs) for(const area of tab.areas) for(const e of area.entries){
  if(!e.file || (NUR.length && !NUR.some(n => e.file.includes(n)))) continue;
  dateien++;
  if(e.type === 'guide'){ try { readFileSync(new URL(e.file, root), 'utf8'); } catch { melde(e.file, 'Datei fehlt'); } continue; }
  let d;
  try { d = read(e.file); } catch(err){ melde(e.file, 'nicht lesbar: ' + err.message); continue; }
  if(e.type === 'topic'){
    try { readFileSync(new URL(e.file.replace(/[^/]+$/, d.explanation), root)); } catch { melde(e.file, 'Erklärung (HTML) fehlt'); }
    Object.entries(d.exercises || {}).forEach(([lv, sets]) => sets.forEach((set, i) => set.forEach((it, k) => pruefeSatz(e.file, it, `${lv} Runde ${i + 1} Nr. ${k + 1}`))));
    Object.entries(d.gapTexts || {}).forEach(([lv, list]) => list.forEach(g => { if(lueckenZahl(g.text) !== g.blanks.length) melde(e.file, `Lückentext „${g.title}“: Zahl der Lücken passt nicht`); }));
    // Wortkasten mit genau so vielen Wörtern wie Lücken verrät die letzten Lösungen (Ausschlussprinzip)
    Object.entries(d.gapTexts || {}).forEach(([lv, list]) => list.forEach(g => { if(g.words && g.words.length <= new Set(g.blanks.map(b => b[0])).size) melde(e.file, `Lückentext „${g.title}“: Wortkasten ohne zusätzliche Ablenker`); }));
    // Mehr Übungen
    (d.more || []).forEach((m, k) => {
      const wo = `Mehr Übungen ${k + 1} (${m.format})`;
      if(!['order', 'free', 'sort', 'spot', 'match', 'mc', 'sentences'].includes(m.format)) melde(e.file, `${wo}: unbekanntes Format`);
      pruefeSet(e.file, m.format, m, wo);
    });
    (d.multipleChoice || []).forEach((s, i) => s.items.forEach((it, k) => pruefeMC(e.file, it, `MC ${i + 1}.${k + 1}`)));
    pruefeDoppelt(e.file, Object.values(d.exercises || {}).flat(2).map(it => it.sentence), 'Lückensatz');
    pruefeDoppelt(e.file, (d.multipleChoice || []).flatMap(s => s.items.map(it => it.question + (/___/.test(it.question) ? '' : ' ' + it.options.join(' ')))), 'Multiple-Choice-Frage');
    Object.entries(d.exerciseTitles || {}).forEach(([lv, t]) => { if(t.length !== (d.exercises[lv] || []).length) melde(e.file, `exerciseTitles.${lv}: ${t.length} Titel für ${(d.exercises[lv] || []).length} Runden`); });
  }
  if(e.type === 'exercise'){
    d.sets.forEach((s, i) => {
      if(d.type === 'mc') s.items.forEach((it, k) => pruefeMC(e.file, it, `Set ${i + 1} Nr. ${k + 1}`));
      if(d.type === 'gaptext' && lueckenZahl(s.text) !== s.blanks.length) melde(e.file, `Set ${i + 1}: Zahl der Lücken passt nicht`);
      if(['spot', 'match', 'free', 'sort', 'order', 'gaptext'].includes(d.type)) pruefeSet(e.file, d.type, s, `Set ${i + 1}`);
    });
  }
  if(e.type === 'vocab'){
    if(area.id === 'themen') try { readFileSync(new URL(`../assets/wortschatz/${e.id}.svg`, root)); } catch { melde(e.file, 'Bild fehlt (tools/wortschatzbilder/README.md)'); }
    pruefeDoppelt(e.file, d.words.map(w => w.en), 'Wort');
    // gleiche Bedeutung zweimal: beim Zuordnen wäre nicht klar, welches Paar gemeint ist
    pruefeDoppelt(e.file, d.words.map(w => w.de), 'Bedeutung');
    d.words.forEach(w => { if(w.example && (w.example.match(/\[[^\]]+\]/g) || []).length !== 1) melde(e.file, `„${w.en}“: Beispielsatz braucht genau ein Wort in [Klammern]`); });
  }
  if(e.type === 'text'){
    d.questions.forEach((q, k) => pruefeMC(e.file, q, `Frage ${k + 1}`));
    (d.trueFalse || []).forEach((q, k) => pruefeMC(e.file, q, `Richtig/falsch ${k + 1}`));
    (d.examTasks || []).forEach((q, k) => { if(!q.prompt || !q.sample || !['Comprehension', 'Analysis', 'Evaluation'].includes(q.part)) melde(e.file, `Klausuraufgabe ${k + 1}: part, prompt oder sample fehlt`); });
  }
}
console.log(fehler ? `\n${fehler} Problem(e) in ${dateien} Dateien gefunden.` : `✓ ${dateien} Dateien geprüft – alles in Ordnung.`);
process.exit(fehler ? 1 : 0);
