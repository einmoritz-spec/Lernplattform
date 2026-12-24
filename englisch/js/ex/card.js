// Gemeinsamer Rahmen für jede Übung: Titel, Bestwert, Prüfen / Lösung / Neu
import { el, esc, icon } from '../util.js';
import { store } from '../store.js';
import { ruleHint } from '../mistakes.js';
import { entryByKey } from '../data.js';
import { meldeKarte } from '../melden.js';

export function makeCard({ id, title, check, solve, reset, anchor, rule }){
  const foot = check ? `
    <div class="ex-foot">
      <button class="btn" data-a="check">${icon('check')} Prüfen</button>
      ${solve ? '<button class="btn ghost" data-a="solve">Lösung</button>' : ''}
      ${reset ? `<button class="btn ghost icon-only" data-a="reset" data-tip="Zurücksetzen" aria-label="Zurücksetzen">${icon('reset')}</button>` : ''}
      <span class="result"></span>
    </div>` : '';
  const card = el(`<section class="card ex" ${anchor ? `id="${anchor}"` : ''}>
      ${title ? `<div class="ex-head"><h3>${esc(title)}</h3><span class="score"></span>${id ? `<button type="button" class="mark-done" data-mark data-tip="Als erledigt abhaken" aria-label="Als erledigt abhaken">${icon('check')}</button>` : ''}</div>` : '<div class="ex-head" hidden><span class="score"></span></div>'}
      <div class="ex-body"></div>${foot}
    </section>`);
  const body = card.querySelector('.ex-body');
  const scoreEl = card.querySelector('.score');
  const resultEl = card.querySelector('.result');
  const hint = rule && check ? ruleHint(rule) : null;
  if(hint){ const f = card.querySelector('.ex-foot'); f ? f.before(hint) : card.append(hint); }

  const melden = meldeKarte(id);   // für „Mit Lehrer verbinden“
  const markBtn = card.querySelector('[data-mark]');
  const showScore = () => {
    const r = store.result(id) || {}, done = !!id && store.isDone(id);
    markBtn?.classList.toggle('on', done);
    markBtn?.setAttribute('data-tip', done ? 'Erledigt – nochmal klicken zum Zurücknehmen' : 'Als erledigt abhaken');
    if(!scoreEl) return;
    if(!done && !r.total){ scoreEl.textContent = ''; scoreEl.className = 'score'; return; }
    if(done){ scoreEl.innerHTML = `${icon('check')} geschafft`; scoreEl.className = 'score full'; scoreEl.querySelector('svg').style.cssText = 'width:15px;height:15px;vertical-align:-2px;stroke-width:2.6'; }
    else if(r.total) { scoreEl.textContent = `Bestwert ${r.best} / ${r.total}`; scoreEl.className = 'score'; }
  };
  showScore();
  const onProg = () => { if(!card.isConnected) return window.removeEventListener('progress', onProg); showScore(); };
  window.addEventListener('progress', onProg);
  markBtn?.addEventListener('click', e => {
    e.stopPropagation();
    if(store.isDone(id)){ store.setManual(id, false); if(store.isDone(id)) store.markDone(id, false); }
    else store.setManual(id, true);
    showScore();
  });

  // Lösung angesehen → Ergebnis wird gezeigt, aber bis zum Zurücksetzen nicht gewertet.
  // Der Merker steht als Klasse am Ergebnisfeld, damit ihn der Tagesmix beim Neuladen mitspeichert.
  const gesehen = () => !!resultEl?.classList.contains('seen');
  const zeige = (text, art) => { if(!resultEl) return; resultEl.textContent = text;
    resultEl.className = 'result' + (art ? ' ' + art : '') + (gesehen() ? ' seen' : ''); };
  // noch gar nichts eingegeben bzw. angetippt? Karten ohne Eingaben (Reihenfolge) sind nie leer.
  const leer = () => {
    const felder = [...body.querySelectorAll('input:not([type=checkbox]):not([type=radio]), textarea.blank, select')];
    if(!felder.length && !body.querySelector('.opt, .sp, .order, .sort-cat')) return false;
    return !felder.some(f => f.value.trim()) && !body.querySelector('.opt.sel, .sp.sel, .order-answer .tok, .sort-cat .tok');
  };

  const api = {
    el: card, body,
    get revealed(){ return gesehen(); },
    result(correct, total, save = true){
      const q = total ? correct / total : 0;
      zeige(`${correct} / ${total} richtig${gesehen() ? ' · nicht gewertet' : ''}`, q === 1 ? 'good' : q >= .6 ? 'mid' : 'low');
      if(save && id && !gesehen()){ store.save(id, correct, total); showScore(); }
    },
    clearResult(){ zeige('', ''); },
    done(){ if(id){ store.markDone(id); showScore(); } },
    melden
  };

  card.addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if(!b || !card.contains(b)) return;
    if(b.dataset.a === 'check' && check){
      if(leer()) zeige('Erst Antworten eintragen', 'mid');
      else { const r = check(); if(r){ if(!gesehen()) melden.geprueft(r); api.result(r.correct, r.total); if(hint) hint.hidden = r.correct === r.total; } }
    }
    if(b.dataset.a === 'solve' && solve){ if(!gesehen()) melden.loesung(); solve(); resultEl?.classList.add('seen'); }
    if(b.dataset.a === 'reset' && reset){ reset(); melden.neu(); resultEl?.classList.remove('seen'); api.clearResult(); if(hint) hint.hidden = true; }
  });
  // Antwort geändert → alte Farben und das alte Ergebnis passen nicht mehr
  const geaendert = e => {
    if(!check) return;
    const t = e.target;
    if(e.type === 'input'){
      if(!t.matches('input, textarea.blank')) return;
      t.classList.remove('ok', 'bad'); t.closest('.free')?.classList.remove('ok', 'bad');
    }
    api.clearResult();
  };
  card.addEventListener('input', geaendert);
  card.addEventListener('antwort', geaendert);
  // Trainer: drei Antworten wie bei Multiple Choice nebeneinander oder untereinander
  new MutationObserver(() => body.querySelectorAll('.ff-opts:not(.n3)').forEach(o => {
    if(o.children.length === 3) dreier(o, [...o.children].map(x => x.textContent));
  })).observe(body, { childList: true, subtree: true });
  // Enter springt zur nächsten Lücke, in der letzten wird geprüft
  card.addEventListener('keydown', e => {
    if(e.key !== 'Enter' || e.shiftKey || e.isComposing || !e.target.matches('input.blank, textarea.blank')) return;
    e.preventDefault();
    const inputs = [...card.querySelectorAll('input.blank, textarea.blank')];
    const i = inputs.indexOf(e.target);
    if(i < inputs.length - 1) return inputs[i + 1].focus();
    const btn = card.querySelector('[data-a="check"]');
    if(!btn) return;
    // Handy/Tablet: Tastatur schließen, damit Ergebnis und Knöpfe zu sehen sind
    if(matchMedia('(pointer: coarse)').matches) e.target.blur();
    btn.click();
    card.querySelector('.ex-foot').scrollIntoView({ block: 'nearest' });
  });
  return api;
}

// Genau drei Antworten: CSS stellt sie nebeneinander, wenn die längste (--l Zeichen) Platz hat, sonst untereinander
export function dreier(box, texte){
  box.classList.add('n3');
  box.style.setProperty('--l', Math.max(...texte.map(t => String(t).length)));
}

// Breite eines Eingabefelds: gleich für alle Lücken eines Sets (verrät nichts), wächst beim Tippen mit
export function inputWidth(alts){
  const n = Math.max(...alts.map(a => a.length), 4);
  return `${Math.min(Math.max(n + 3, 7), 15)}ch`;
}
document.addEventListener('input', e => {
  const t = e.target;
  if(!t.matches || !t.matches('input.blank:not(.wide):not(.verb-input)')) return;
  if(!t.dataset.w) t.dataset.w = parseFloat(t.style.width) || 9;
  t.style.width = Math.max(+t.dataset.w, t.value.length + 2) + 'ch';
});

// In gemischten Übungen (Tagesmix, Meine Fehler) zeigt jede Aufgabe klein, aus welchem Thema sie stammt –
// sonst ist z. B. bei „I ___ (not / listen).“ nicht klar, welche Zeitform gemeint ist.
export function themaTag(it, ctx){
  if(!ctx?.thema) return '';
  const t = entryByKey(it._src || it.src || '')?.title;
  return t ? ` <small class="ka-from">${esc(t)}</small>` : '';
}
