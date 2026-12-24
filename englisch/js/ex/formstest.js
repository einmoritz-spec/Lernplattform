// Unregelmäßige Formen üben: Grundform + Übersetzung → Simple Past und Past Participle eintippen
// words: [{en, de, forms:{past, pp}}] – falsche kommen am Ende der Runde noch einmal
import { esc, icon, shuffle, tts } from '../util.js';
import { store } from '../store.js';
import { same } from '../check.js';
import { makeCard } from './card.js';

// „was/were“ → [was, were] · „born(e)“ → [born, borne] · „learnt / learned“
// Genau wie in der Liste getippt („was/were“) gilt auch
const alts = f => [String(f), ...String(f).split(/\s*\/\s*/).flatMap(x => /\((\w+)\)$/.test(x) ? [x.replace(/\((\w+)\)$/, ''), x.replace(/\((\w+)\)$/, '$1')] : [x])];

export function formsTest(words, opts = {}){
  const card = makeCard({ title: opts.title ?? 'Verbformen' });
  card.el.querySelector('[data-mark]')?.remove();
  let queue, cur, firstTry, wrong, answered, total;
  let t0 = 0;   // Sperre gegen Doppeltippen
  const zuFrueh = () => Date.now() - t0 < 350;

  function start(list){
    queue = shuffle(list).map(w => ({ w, tries: 0 })); firstTry = 0; wrong = []; total = queue.length; card.melden.neu();
    card.body.innerHTML = `<div class="vt-top"><span></span><span class="vt-count"></span></div>
      <div class="fm-q"></div>
      <div class="fm-row">
        <label><small>Simple Past</small><input class="blank" data-f="past" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
        <label><small>Past Participle</small><input class="blank" data-f="pp" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
        <button class="btn" data-go>Prüfen</button></div>
      <div class="vt-fb fm-fb"></div>`;
    next();
  }
  function next(){
    card.body.querySelector('.vt-count').textContent = `${total - queue.length} / ${total}`;
    if(!queue.length) return finish();
    cur = queue[0]; answered = false;
    card.body.querySelector('.fm-q').innerHTML = `<b>${esc(cur.w.en)}</b><button class="icon-btn plain" data-say title="Vorlesen">${icon('speaker')}</button><small>${esc(cur.w.de)}</small>`;
    card.body.querySelectorAll('[data-f]').forEach(i => { i.value = ''; i.className = 'blank'; i.readOnly = false; });
    card.body.querySelector('[data-f="past"]').focus({ preventScroll: true });
    card.body.querySelector('.vt-fb').innerHTML = '';
    card.body.querySelector('[data-go]').textContent = 'Prüfen';
  }
  function check(){
    const ins = [...card.body.querySelectorAll('[data-f]')];
    if(!ins.length) return;
    if(ins.every(i => !i.value.trim())){ card.body.querySelector('.vt-fb').innerHTML = '<p class="instruction vt-hint">Erst Antworten eintragen</p>'; return; }
    t0 = Date.now();
    const res = ins.map(i => { const ok = same(i.value, alts(cur.w.forms[i.dataset.f])); i.classList.add(ok ? 'ok' : 'bad'); i.readOnly = true; return ok; });
    const ok = res.every(Boolean); answered = true;
    if(cur.tries === 0) card.melden.antwort({ ok, q: `${cur.w.en} (${cur.w.de})`, e: ins.map(i => i.value.trim() || '–').join(' / '), r: `${cur.w.forms.past} / ${cur.w.forms.pp}` });
    if(ok){ if(cur.tries === 0) firstTry++; queue.shift(); }
    else { if(cur.tries === 0) wrong.push(cur.w); cur.tries++; queue.push(queue.shift()); }
    const f = cur.w.forms, line = `${esc(cur.w.en)} – <b>${esc(f.past)}</b> – <b>${esc(f.pp)}</b>`;
    card.body.querySelector('.vt-fb').innerHTML = ok ? `<div class="gen-fb good">Richtig! <span>${line}</span></div>`
      : `<div class="gen-fb bad">Richtig wäre: ${line}<span>Das Verb kommt am Ende noch einmal.</span></div>`;
    tts.speak(`${cur.w.en}, ${f.past.split('/')[0]}, ${f.pp.replace(/\((\w+)\)$/, '')}`, 0.85);
    card.body.querySelector('[data-go]').textContent = 'Weiter';
  }
  function finish(){
    card.result(firstTry, total);
    card.body.innerHTML = `<div style="text-align:center;padding:14px 0">
      <p style="font-size:22px;font-weight:700;margin:0 0 6px">${firstTry} von ${total} beim ersten Versuch richtig</p>
      ${wrong.length ? `<p class="instruction" style="margin:0 0 14px">Schwierig waren: ${wrong.map(w => esc(w.en)).join(', ')}</p>` : '<p class="instruction" style="margin:0 0 14px">Alle Formen beim ersten Mal gewusst!</p>'}
      <span style="display:inline-flex;gap:8px">${wrong.length ? '<button class="btn" data-again>Schwierige wiederholen</button>' : ''}<button class="btn ghost" data-all>Neuer Durchgang</button></span></div>`;
    const w = wrong;
    card.body.querySelector('[data-again]')?.addEventListener('click', () => start(w));
    card.body.querySelector('[data-all]').addEventListener('click', () => start(words));
  }
  const go = () => { if(answered){ t0 = Date.now(); next(); } else check(); };
  card.body.addEventListener('click', e => {
    if(zuFrueh()) return;
    if(e.target.closest('[data-go]')) go();
    if(e.target.closest('[data-say]')) tts.speak(cur.w.en);
  });
  // Enter im ersten Feld springt ins zweite, im zweiten wird geprüft
  card.body.addEventListener('keydown', e => {
    if(e.key !== 'Enter') return;
    if(!e.target.matches('input')) return;
    e.preventDefault(); e.stopPropagation();
    if(e.repeat || zuFrueh()) return;
    if(!answered && e.target.dataset.f === 'past'){ card.body.querySelector('[data-f="pp"]').focus(); return; }
    go();
  }, true);
  start(words);
  return card.el;
}
