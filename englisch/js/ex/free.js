// Freie Eingabe ganzer Sätze: Übersetzen, Korrigieren, Umformen, Wortfamilien
import { esc, words } from '../util.js';
import { same } from '../check.js';
import { makeCard } from './card.js';

// deutsche Aufgabensätze (nur Wörter, die es im Englischen so nicht gibt)
const isGerman = s => /[äöüßÄÖÜ]|\b(ich|du|er|es|wir|ihr|sie|der|die|das|dem|den|ein|eine|einen|einem|einer|mein|meine|dein|deine|mir|mich|dir|dich|ihm|ihn|uns|euch|ist|habe|nicht|und|mit|gern|werden|wird|seit|geht|ging|jeden|schon|wo|wurde|wurden|diese|dieser|kein|keine|auf|kann)\b/i.test(s);
// Wird eine geprüfte Antwort geändert, verschwindet ihre Markierung
function unmarkOnInput(card){
  card.body.addEventListener('input', e => {
    const inp = e.target.closest('input');
    if(!inp || !(inp.classList.contains('ok') || inp.classList.contains('bad'))) return;
    inp.classList.remove('ok', 'bad'); inp.closest('.free').classList.remove('ok', 'bad'); card.clearResult();
  });
}

// {title, items:[{task, sentence?, answers}]}
export function free(set, ctx){
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor, rule: ctx.rule,
    check(){
      let c = 0; const falsch = [];
      card.body.querySelectorAll('.free').forEach((row, i) => {
        const inp = row.querySelector('input');
        const ok = same(inp.value, set.items[i].answers);
        inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok);
        row.classList.toggle('ok', ok); row.classList.toggle('bad', !ok && !!inp.value.trim());
        row.querySelector('.sol').hidden = true;
        const it = set.items[i];
        if(ok) c++; else if(inp.value.trim()) falsch.push({ i, q: [it.task, it.sentence].filter(Boolean).join(': '), e: inp.value, r: it.answers[0] });
      });
      return { correct: c, total: set.items.length, falsch };
    },
    solve(){ card.body.querySelectorAll('.free').forEach(row => { if(!row.querySelector('input').classList.contains('ok')) row.querySelector('.sol').hidden = false; }); },
    reset(){ card.body.querySelectorAll('.free').forEach(row => { const i = row.querySelector('input'); i.value = ''; i.className = 'blank wide'; row.classList.remove('ok', 'bad'); row.querySelector('.sol').hidden = true; }); }
  });
  card.body.innerHTML = `<div class="free-list${set.items.some(it => String(it.task).length > 70) ? ' long' : ''}">` + set.items.map((it, i) => {
    let task;
    if(it.sentence){
      // Wortfamilien: Stammwort + Satz mit Lücke
      task = `<span class="src">${esc(it.task)}</span>${words(it.sentence)}`;
    } else if(/^[^:.?!]{2,45}: \S/.test(it.task)){
      // „Verneine: She likes cats.“ → Arbeitsanweisung als kleines Etikett, Satz kursiv
      const k = it.task.indexOf(': ');
      task = `<span class="src">${esc(it.task.slice(0, k))}</span><em>${words(it.task.slice(k + 2))}</em>`;
    } else if(isGerman(it.task)){
      task = esc(it.task);
    } else {
      task = `<em>${words(it.task)}</em>`;
    }
    const sol = String(it.answers[0]);
    // Wortfamilien: die Lösung steht mitten im Satz, also nicht großschreiben
    const pretty = it.sentence ? sol : sol.charAt(0).toUpperCase() + sol.slice(1);
    return `<div class="free"><p class="task"><span class="qn">${i + 1}</span><span>${task}</span></p>
      <input class="blank wide" autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="sol" hidden>→ ${esc(pretty)}</div></div>`;
  }).join('') + '</div>';
  unmarkOnInput(card);
  return card.el;
}

// Sprachvergleich: {title, items:[{german, wrong, correctAnswers, explanation}]}
export function deen(set, ctx){
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor, rule: ctx.rule,
    check(){
      let c = 0; const falsch = [];
      card.body.querySelectorAll('.free').forEach((row, i) => {
        const inp = row.querySelector('input');
        const ok = same(inp.value, set.items[i].correctAnswers);
        inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok);
        if(ok) c++; else if(inp.value.trim()) falsch.push({ i, q: set.items[i].german, e: inp.value, r: set.items[i].correctAnswers[0] });
      });
      return { correct: c, total: set.items.length, falsch };
    },
    solve(){ card.body.querySelectorAll('.sample').forEach(s => s.hidden = false); },
    reset(){ card.body.querySelectorAll('input').forEach(i => { i.value = ''; i.className = 'blank wide'; }); card.body.querySelectorAll('textarea').forEach(t => t.value = ''); card.body.querySelectorAll('.sample').forEach(s => s.hidden = true); }
  });
  card.body.innerHTML = set.items.map((it, i) => `<div class="free">
      <p class="task">${i + 1}. ${esc(it.german)}</p>
      <p class="task"><span class="src">falsch</span><em>${words(it.wrong)}</em></p>
      <input class="blank wide" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Richtige Übersetzung">
      <textarea class="field" data-tastatur="de" style="min-height:70px;margin-top:8px" placeholder="Warum ist die wörtliche Übersetzung falsch?"></textarea>
      <div class="sample" hidden><b>${esc(it.correctAnswers[0])}</b><br>${esc(it.explanation)}</div>
    </div>`).join('');
  unmarkOnInput(card);
  return card.el;
}
