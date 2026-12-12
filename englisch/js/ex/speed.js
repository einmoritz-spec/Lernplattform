// Blitzrunde: 60 Sekunden, so viele richtige Antworten wie möglich
import { esc, shuffle, icon } from '../util.js';
import { same } from '../check.js';
import { store } from '../store.js';
import { makeCard } from './card.js';

// {title, mode:"type"|"choice", items:[{prompt, answer} | {question, options, correctIndex}]}
export function speed(set, ctx){
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor });
  card.el.classList.add('sp-card');
  const key = ctx.id, SEC = set.seconds || 60;
  let st = null;
  const TARGET = Math.min(10, set.items.length);

  function idle(res){
    card.body.innerHTML = `<div class="sp-idle">
      ${res ? `<div class="sp-res"><b>${res.ok}</b><span>richtig</span></div><div class="sp-res bad"><b>${res.bad}</b><span>falsch</span></div>${res.rec ? '<div class="sp-rec">Neuer Rekord!</div>' : ''}` : ''}
      <div class="sp-info"><span>${icon('play')} ${SEC} Sekunden</span><span>Rekord <b>${store.best(key)}</b></span></div>
      <button class="btn red sp-go" data-go>${res ? 'Nochmal' : 'Los geht\'s'}</button></div>`;
  }
  function next(){
    if(st.pos >= st.order.length){ st.order = shuffle(set.items.map((_, i) => i)); st.pos = 0; }
    const it = set.items[st.order[st.pos]];
    const top = `<div class="sp-top"><div class="sp-time"><i style="width:${st.left / SEC * 100}%"></i><b>${st.left}</b></div>
      <span class="sp-n ok">${icon('check')}${st.ok}</span><span class="sp-n bad">${icon('x')}${st.bad}</span>${st.streak > 1 ? `<span class="sp-n streak">${st.streak}er-Serie</span>` : ''}</div>`;
    const tag = it.tag ? `<div class="sp-tag">${esc(it.tag)}</div>` : '';
    // Rückmeldung zur vorigen Aufgabe – mit der Aufgabe, damit klar ist, worauf sie sich bezieht
    const last = st.last ? `<div class="sp-last ${st.last.ok ? 'ok' : 'bad'}"><small>Eben:</small> ${esc(st.last.q)} → <b>${esc(st.last.sol)}</b> ${st.last.ok ? icon('check') : icon('x')}</div>` : '<div class="sp-last"></div>';
    if(set.mode === 'choice'){
      card.body.innerHTML = top + tag + (it.text ? `<div class="speed-text">${esc(it.text)}</div>` : '') + `<div class="sp-q${it.text ? ' small' : ''}">${esc(it.question)}</div>
        <div class="opts sp-opts">${it.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>` + last;
    } else {
      card.body.innerHTML = top + tag + `<div class="sp-q">${esc(it.prompt)}</div>
        <div class="sp-row"><input class="blank wide" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort"><button class="btn" data-ok aria-label="Weiter">${icon('arrow')}</button></div>` + last;
      card.body.querySelector('input').focus();
    }
  }
  function answer(ok){
    const it = set.items[st.order[st.pos]];
    st.last = { ok, q: it.prompt ?? it.question, sol: [].concat(it.answer ?? it.options?.[it.correctIndex])[0] };
    if(ok){ st.ok++; st.streak++; } else { st.bad++; st.streak = 0; }
    st.pos++; next();
  }
  function stop(){
    clearInterval(st.timer);
    const rec = store.setBest(key, st.ok);
    card.result(Math.min(st.ok, TARGET), TARGET);
    const res = { ok: st.ok, bad: st.bad, rec };
    st = null; idle(res);
  }
  card.body.addEventListener('click', e => {
    if(e.target.closest('[data-go]')){
      st = { order: shuffle(set.items.map((_, i) => i)), pos: 0, ok: 0, bad: 0, streak: 0, left: SEC, last: null };
      st.timer = setInterval(() => {
        if(!card.el.isConnected){ clearInterval(st.timer); return; }
        st.left--;
        const t = card.body.querySelector('.sp-time'); if(t){ t.querySelector('b').textContent = st.left; t.querySelector('i').style.width = `${st.left / SEC * 100}%`; t.classList.toggle('low', st.left <= 10); }
        if(st.left <= 0) stop();
      }, 1000);
      next(); return;
    }
    if(!st) return;
    const it = set.items[st.order[st.pos]];
    const o = e.target.closest('.opt');
    if(o) answer(+o.dataset.k === it.correctIndex);
    if(e.target.closest('[data-ok]')) answer(same(card.body.querySelector('input').value, [].concat(it.answer)));
  });
  card.body.addEventListener('keydown', e => {
    if(e.key === 'Enter' && st && e.target.matches('input')){ e.preventDefault(); e.stopPropagation(); answer(same(e.target.value, [].concat(set.items[st.order[st.pos]].answer))); }
  }, true);
  idle();
  return card.el;
}
