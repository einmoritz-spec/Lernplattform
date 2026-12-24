// Lückensätze und Lückentexte
import { esc, words, shuffle } from '../util.js';
import { same, splitBlanks, blanksOf } from '../check.js';
import { makeCard, inputWidth, themaTag } from './card.js';
import { note } from '../mistakes.js';

function sentenceHtml(sentence, width, item){
  const parts = splitBlanks(sentence);
  return parts.map((p, b) => words(p) + (b < parts.length - 1
    ? `<input class="blank" data-i="${item}" data-b="${b}" style="width:${width}" autocomplete="off" autocapitalize="off" spellcheck="false">`
    : '')).join('');
}

// frage(i): Aufgabentext für die Meldung an den Lehrer
function checker(card, getAlts, onItem, frage){
  const inputs = () => [...card.body.querySelectorAll('input.blank')];
  return {
    check(){
      const groups = new Map();
      inputs().forEach(inp => {
        inp.parentElement.querySelectorAll('.solution').forEach(s => s.remove());
        const ok = same(inp.value, getAlts(+inp.dataset.i, +inp.dataset.b));
        inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok);
        const g = inp.dataset.i;
        groups.set(g, (groups.get(g) ?? true) && ok);
      });
      if(onItem && !card.revealed) groups.forEach((ok, i) => {
        const filled = inputs().some(inp => inp.dataset.i === i && inp.value.trim());
        if(filled || ok) onItem(+i, ok);
      });
      const vals = [...groups.values()], falsch = [];
      groups.forEach((ok, i) => {
        const felder = inputs().filter(inp => inp.dataset.i === i);
        if(!ok && felder.some(inp => inp.value.trim())) falsch.push({ i, q: frage(+i), e: felder.map(inp => inp.value.trim() || '–').join(' / '), r: felder.map(inp => getAlts(+i, +inp.dataset.b)[0]).join(' / ') });
      });
      return { correct: vals.filter(Boolean).length, total: vals.length, falsch };
    },
    solve(){
      inputs().forEach(inp => {
        if(inp.classList.contains('ok')) return;
        if(inp.nextElementSibling?.classList.contains('solution')) return;
        const s = document.createElement('span');
        s.className = 'solution';
        s.textContent = getAlts(+inp.dataset.i, +inp.dataset.b)[0];
        inp.after(s);
      });
    },
    reset(){
      inputs().forEach(inp => { inp.value = ''; inp.classList.remove('ok', 'bad'); });
      card.body.querySelectorAll('.solution').forEach(s => s.remove());
    }
  };
}

// Vokabel-Lückensätze: deutsches Wort in der Klammer per Langdruck in die Wortliste (englisches Wort = Lösung)
function vokAttr(it){
  if(!it._en) return '';
  const de = it._de || (it.sentence.match(/\(([^)]*)\)\s*\.?$/) || it.sentence.match(/\(([^)]*)\)/) || [])[1] || '';
  return de ? ` data-vok-en="${esc(it._en)}" data-vok-de="${esc(de)}"` : '';
}

// ein ganzer Satz als Antwort (z. B. aus dem Satzbau-Trainer) braucht ein langes Feld
const ganzerSatz = it => blanksOf(it).length === 1 && String(blanksOf(it)[0][0]).split(/\s+/).length > 3;

// items: [{sentence, answers} | {sentence, blanks}]
export function sentences(set, ctx){
  const items = set.items || set;
  const handlers = {};
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor, rule: ctx.rule,
    check: () => handlers.check(), solve: () => handlers.solve(), reset: () => handlers.reset() });
  // gleiche Breite für alle Lücken eines Sets – die Feldlänge verrät sonst die Lösung
  const width = inputWidth(items.filter(it => !ganzerSatz(it)).flatMap(it => blanksOf(it).map(a => a[0])));
  card.body.innerHTML = `<div class="items ${ctx.single ? 'single' : ''}">${items.map((it, i) =>
    `<div class="item"${vokAttr(it)}><div>${sentenceHtml(it.sentence, ganzerSatz(it) ? '36ch' : width, i)}${themaTag(it, ctx)}</div></div>`).join('')}</div>`;
  Object.assign(handlers, checker(card, (i, b) => blanksOf(items[i])[b] || [], (i, ok) => { note(ctx, 's', items[i], ok); ctx.onItem?.(items[i], ok); }, i => items[i].sentence));
  return card.el;
}

// Wortkasten: Wort antippen → in die angetippte, sonst in die erste leere Lücke. Benutzte Wörter werden blass.
function wordbank(card){
  const bank = card.body.querySelector('.wordbank'), inputs = [...card.body.querySelectorAll('input.blank')];
  const haken = () => {
    const rest = inputs.map(i => i.value.trim().toLowerCase());
    bank.querySelectorAll('.chip').forEach(c => { const k = rest.indexOf(c.textContent.trim().toLowerCase());
      c.classList.toggle('used', k >= 0); if(k >= 0) rest.splice(k, 1); });
  };
  bank.addEventListener('pointerdown', e => e.preventDefault());   // Lücke behält den Fokus
  bank.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if(!c || c.classList.contains('used')) return;
    const dran = inputs.includes(document.activeElement) ? document.activeElement : null;
    const ziel = dran || inputs.find(i => !i.value.trim()); if(!ziel) return;
    ziel.value = c.textContent.trim();
    ziel.dispatchEvent(new Event('input', { bubbles: true }));
    if(dran) (inputs.slice(inputs.indexOf(dran) + 1).find(i => !i.value.trim()) || dran).focus();
  });
  card.body.addEventListener('input', haken);
  card.el.addEventListener('click', e => { if(e.target.closest('[data-a="reset"]')) haken(); });
}

// {title, text, blanks:[[…]], words?}
export function gaptext(set, ctx){
  const handlers = {};
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor, rule: ctx.rule,
    check: () => handlers.check(), solve: () => handlers.solve(), reset: () => handlers.reset() });
  const parts = splitBlanks(set.text);
  const width = inputWidth(set.blanks.map(a => a[0]));
  const html = parts.map((p, b) => words(p) + (b < parts.length - 1
    ? `<input class="blank" data-i="${b}" data-b="0" style="width:${width}" autocomplete="off" autocapitalize="off" spellcheck="false">` : '')).join('');
  card.body.innerHTML = `${set.words ? `<div class="wordbank">${shuffle(set.words).map(w => `<button type="button" class="chip">${esc(w)}</button>`).join('')}</div>` : ''}
    <div class="gaptext">${html}</div>`;
  if(set.words) wordbank(card);
  Object.assign(handlers, checker(card, i => set.blanks[i] || [], null, umfeld));
  // Lückentext: die Lücke mit ein paar Wörtern davor und danach
  function umfeld(i){ const vor = parts[i].split(/\s+/).slice(-9).join(' '), nach = (parts[i + 1] || '').split(/\s+/).slice(0, 7).join(' '); return `… ${vor}___${nach} …`; }
  return card.el;
}
