// Fehler merken und Regel-Hinweise: falsche Antworten landen unter Training › Meine Fehler
import { store } from './store.js';
import { load, entryByKey, href } from './data.js';
import { openOverlay } from './shell.js';
import { esc, icon, tabellen } from './util.js';

// Schlüssel eines Fehlers: Frage plus Antworten – „Which sentence is correct?“ gibt es sehr oft.
// Alte Einträge (Schlüssel nur aus der Frage) werden über ihren Inhalt wiedergefunden.
export function keyOf(kind, item){
  return kind + ':' + (item.sentence || item.question) + '|' + JSON.stringify(
    kind === 'm' ? [...(item.options || [])].sort() : item.blanks || [item.answers]);
}

// kind: 's' = Lückensatz {sentence, answers|blanks}, 'm' = Multiple Choice {question, options, correctIndex}
export function note(ctx, kind, item, ok){
  if(!ctx || ctx.noMistakes) return;
  const k = keyOf(kind, item);
  store.mistakes().filter(m => m.k === k || keyOf(m.f, m.it) === k).forEach(m => store.removeMistake(m.k));
  if(!ok){
    const clean = kind === 's' ? { sentence: item.sentence, ...(item.blanks ? { blanks: item.blanks } : { answers: item.answers }) }
      : { question: item.question, options: item.options, correctIndex: item.correctIndex };
    store.addMistake({ k, f: kind, it: clean, src: item._src || ctx.src || '' });
  }
}

// Erklärung eines Grammatikthemas als Fenster über der Übung
export async function openRule(key){
  const e = entryByKey(key);
  if(!e) return;
  const d = await load(e.file);
  const html = await load(e.file.replace(/[^/]+$/, d.explanation));
  const box = openOverlay(`<div class="dialog rule-pop" role="dialog" aria-label="Erklärung">
    <div class="dialog-head"><b style="flex:1">${esc(d.title)}</b><a class="btn ghost small" href="${href(e)}">Ganze Seite</a></div>
    <div class="dialog-body explain">${html}</div></div>`);
  tabellen(box);
  box.querySelector('a').addEventListener('click', () => { document.getElementById('overlay').hidden = true; });
}
export function ruleHint(key){
  const e = entryByKey(key);
  if(!e || e.type !== 'topic') return null;
  const div = document.createElement('div');
  div.className = 'rule-hint'; div.hidden = true;
  div.innerHTML = `<span>Nicht alles richtig – die Regel noch einmal ansehen?</span><a href="#" data-rule>Erklärung: ${esc(e.title)}</a>`;
  div.querySelector('[data-rule]').addEventListener('click', ev => { ev.preventDefault(); openRule(key); });
  return div;
}
