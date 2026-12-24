// Fehler finden: das falsche Wort anklicken und die Korrektur eintippen
// {title, items:[{sentence, wrong: Index des falschen Worts oder [von, bis], answers:[…]}]}
import { esc } from '../util.js';
import { same } from '../check.js';
import { makeCard, inputWidth } from './card.js';

const range = it => Array.isArray(it.wrong) ? it.wrong : [it.wrong, it.wrong];
const fullWith = (it, fix) => { const w = it.sentence.split(' '), [a, b] = range(it); return [...w.slice(0, a), fix, ...w.slice(b + 1)].join(' '); };
const hits = (it, k) => Array.isArray(it.wrong) ? k >= it.wrong[0] && k <= it.wrong[1] : k === it.wrong;

export function spot(set, ctx){
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor, rule: ctx.rule,
    check(){
      let c = 0; const falsch = [];
      rows().forEach((row, i) => {
        const it = set.items[i], pick = row.querySelector('.sp.sel'), inp = row.querySelector('input');
        const okWord = pick && hits(it, +pick.dataset.k);
        // auch richtig: die Eingabe ergibt zusammen mit dem Rest des Satzes den richtigen Satz
        const soll = it.answers.map(a => fullWith(it, a));
        // … auch wenn nur das eine angetippte Wort ersetzt wird oder der ganze richtige Satz im Feld steht
        const okFix = okWord && (same(inp.value, it.answers) || same(inp.value, soll)
          || same(fullWith(it, inp.value), soll) || same(fullWith({ ...it, wrong: +pick.dataset.k }, inp.value), soll));
        row.querySelectorAll('.sp').forEach(s => s.classList.remove('ok', 'bad'));
        if(pick) pick.classList.add(okWord ? 'ok' : 'bad');
        const tried = pick || inp.value.trim();
        inp.classList.toggle('ok', okFix); inp.classList.toggle('bad', !okFix && !!tried);
        if(okFix) c++;
        else if(tried) falsch.push({ i, q: it.sentence, e: `${pick ? pick.textContent : '–'} → ${inp.value.trim() || '–'}`, r: soll[0] });
      });
      return { correct: c, total: set.items.length, falsch };
    },
    solve(){
      rows().forEach((row, i) => {
        const it = set.items[i];
        row.querySelectorAll('.sp').forEach(s => s.classList.toggle('sol', hits(it, +s.dataset.k)));
        const sol = row.querySelector('.solution'); sol.textContent = it.answers[0]; sol.hidden = false;
      });
    },
    reset(){
      rows().forEach(row => { row.querySelectorAll('.sp').forEach(s => s.className = 'sp'); const inp = row.querySelector('input'); inp.value = ''; inp.className = 'blank'; row.querySelector('.solution').hidden = true; });
    }
  });
  const rows = () => [...card.body.querySelectorAll('.spot-row')];
  const width = inputWidth(set.items.map(it => it.answers[0]));
  card.body.innerHTML = `<div class="spot-list">${set.items.map((it, i) => `<div class="spot-row">
      <span class="spot-n">${i + 1}</span>
      <div class="spot-words">${it.sentence.split(' ').map((w, k) => `<button class="sp" data-k="${k}">${esc(w)}</button>`).join(' ')}</div>
      <div class="spot-fix"><input class="blank" style="width:${width}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Korrektur"><span class="solution" hidden></span></div>
    </div>`).join('')}</div>`;
  card.body.addEventListener('click', e => {
    const b = e.target.closest('.sp'); if(!b) return;
    const row = b.closest('.spot-row');
    const an = !b.classList.contains('sel');
    row.querySelectorAll('.sp').forEach(s => { s.classList.remove('ok', 'bad'); s.classList.toggle('sel', s === b && an); });
    card.clearResult();
    // am Touchgerät nicht selbst fokussieren – sonst öffnet sich die Tastatur erst beim zweiten Antippen des Felds
    if(an && !matchMedia('(pointer: coarse)').matches) row.querySelector('input').focus();
  });
  return card.el;
}
