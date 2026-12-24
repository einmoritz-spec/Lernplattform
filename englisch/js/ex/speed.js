// Blitzrunde: 60 Sekunden, so viele richtige Antworten wie möglich
import { esc, shuffle, icon, fitLine } from '../util.js';
import { shuffleOptions } from './choice.js';
import { same } from '../check.js';
import { store } from '../store.js';
import { makeCard } from './card.js';
import { translate } from '../dictionary.js';
import { loadVerbs, verbOf, verbDe, irregular } from '../verbs.js';

// {title, mode:"type"|"choice", items:[{prompt, answer} | {question, options, correctIndex}]}
export function speed(set0, ctx){
  // Auswahl-Optionen mischen, damit die richtige Antwort nicht immer an derselben Stelle steht
  const set = { ...set0, items: set0.items.map(it => it.options && it.correctIndex != null && !it.fest ? shuffleOptions(it) : it) };
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor });
  card.el.classList.add('sp-card');
  // Blitzrunden hakt man nicht ab – sie werden in der Statistik gezählt
  card.el.querySelector('[data-mark]')?.remove();
  card.el.querySelector('.ex-head .score')?.remove();
  const key = ctx.id, SEC = set.seconds || 60;
  loadVerbs();
  // Übersetzung des Verbs klein unter der Aufgabe – vorher wählbar, bleibt gespeichert
  const HAS_VERBS = set.items.some(it => verbOf(it));
  let showDe = !!store.settings().blitzDe;
  let st = null;
  let t0 = 0;   // Sperre gegen Doppeltippen: die nächste Aufgabe wird nicht blind beantwortet
  const zuFrueh = () => Date.now() - t0 < 350;
  const TARGET = Math.min(10, set.items.length);
  // Teile (z. B. Simple Past / Present / Perfect) wählbar – standardmäßig alle gemischt
  const TAGS = [...new Set(set.items.map(it => it.tag).filter(Boolean))];
  const short = t => t.replace(/\s*\(.*?\)\s*/g, ' ').replace(/^[^:]{2,12}:\s*/, '').replace(/,.*$/, '').trim();
  let on; try { on = JSON.parse(sessionStorage.getItem('lae.blitz.' + key)) || null; } catch { on = null; }
  if(!on || !on.length || on.some(t => !TAGS.includes(t))) on = [...TAGS];
  const pool = () => set.items.map((it, i) => i).filter(i => !TAGS.length || on.includes(set.items[i].tag));

  // gemischt: jede gewählte Zeit gleich oft, egal wie viele Verben sie hat; ohne Wiederholung, bis alle dran waren
  function mixOrder(){
    const ids = pool();
    if(on.length < 2 || !TAGS.length) return shuffle(ids);
    const q = on.map(t => shuffle(ids.filter(i => set.items[i].tag === t)));
    const out = [];
    for(let r = 0; r < Math.max(...q.map(x => x.length)); r++) out.push(...shuffle(q.map(x => x[r % x.length])));
    return out;
  }
  // Zusammenfassung: alle falschen Aufgaben der Runde mit Lösung, Übersetzung und Formen
  function summary(res){
    if(!res.wrong.length) return res.ok ? '<div class="sp-allok">Alles richtig – keine Fehler!</div>' : '';
    const forms = f => f ? ` · ${esc(f.base)} – ${esc(f.past)} – ${esc(f.pp)}` : '';
    return `<div class="sp-wrong"><h4>Falsch beantwortet <small>${res.wrong.length}</small></h4><ul>
      ${res.wrong.map(w => `<li><span class="q">${esc(w.q)}</span><span class="a">${w.given ? `<s>${esc(w.given)}</s>` : '<s class="none">–</s>'}<b>${esc(w.sol)}</b></span>
        ${w.de || w.forms ? `<small class="de">${esc(w.de)}${forms(w.forms)}</small>` : ''}</li>`).join('')}</ul>
      ${res.added.length ? `<p class="sp-wl">${icon('check')}<span>In deiner Wortliste: ${res.added.map(esc).join(', ')}</span>
        <span class="sp-links">${res.added.some(a => res.wrong.some(w => w.forms && w.en === a)) ? `<a class="btn small" href="#/verbformen">${icon('cards')} Formen üben</a>` : ''}<a class="btn ghost small" href="#/wortliste">Wortliste</a></span></p>` : ''}</div>`;
  }
  function idle(res){
    const runs = store.blitzRuns(key), best = runs.length ? Math.max(...runs.map(x => x.streak || 0)) : 0;
    const info = [`${SEC} Sekunden`, `Rekord ${store.best(key)}`, runs.length && `${runs.length} ${runs.length === 1 ? 'Runde' : 'Runden'}`, best && `beste Serie ${best}`].filter(Boolean).join(' · ');
    card.body.innerHTML = `<div class="sp-idle">
      ${res ? `<div class="sp-result">
        <div class="sp-tile ok"><b>${res.ok}</b><span>richtig</span></div>
        <div class="sp-tile bad"><b>${res.bad}</b><span>falsch</span></div>
        <div class="sp-tile"><b>${res.streak}</b><span>Serie</span></div></div>
        ${res.rec ? '<div class="sp-rec">Neuer Rekord!</div>' : ''}${summary(res)}` : ''}
      ${TAGS.length > 1 || HAS_VERBS ? `<div class="sp-pick">${TAGS.length > 1 ? TAGS.map(t => `<button type="button" class="sp-chip${on.includes(t) ? ' on' : ''}" data-tag="${esc(t)}">${esc(short(t))}</button>`).join('') : ''}
        ${HAS_VERBS ? `${TAGS.length > 1 ? '<span class="sp-sep"></span>' : ''}<button type="button" class="sp-chip${showDe ? ' on' : ''}" data-de aria-pressed="${showDe}">Übersetzung</button>` : ''}</div>` : ''}
      <button class="btn red sp-go" data-go>${icon('play')} ${res ? 'Nochmal' : 'Los geht\'s'}</button>
      <div class="sp-info">${esc(info)}</div></div>`;
  }
  function next(){
    if(st.pos >= st.order.length){ st.order = mixOrder(); st.pos = 0; }
    const it = set.items[st.order[st.pos]];
    const top = `<div class="sp-top"><div class="sp-time"><i style="width:${st.left / SEC * 100}%"></i><b>${st.left}</b></div>
      <span class="sp-n ok">${icon('check')}${st.ok}</span><span class="sp-n bad">${icon('x')}${st.bad}</span>${st.streak > 1 ? `<span class="sp-n streak">${st.streak}er-Serie</span>` : ''}</div>`;
    // nur ein Teil gewählt: ohne Signalwörter (plain); mehrere: mit Signalwörtern, damit man die Zeit erkennt
    const prompt = on.length === 1 && it.plain ? it.plain : it.prompt;
    const gloss = showDe ? verbDe(verbOf(it)) : '', tag = '';
    const de = gloss ? `<div class="sp-de">${esc(gloss)}</div>` : '';
    // Rückmeldung zur vorigen Aufgabe – mit der Aufgabe, damit klar ist, worauf sie sich bezieht
    const last = st.last ? `<div class="sp-last ${st.last.ok ? 'ok' : 'bad'}"><small>Eben:</small> <span class="q">${esc(st.last.q)}</span> → <b>${esc(st.last.sol)}</b> ${st.last.ok ? icon('check') : icon('x')}</div>` : '<div class="sp-last"></div>';
    if(set.mode === 'choice'){
      card.body.innerHTML = top + tag + (it.text ? `<div class="speed-text">${esc(it.text)}</div>` : '') + `<div class="sp-q${it.text ? ' small' : ''}${de ? ' has-de' : ''}">${esc(it.question)}</div>${de}
        <div class="opts sp-opts">${it.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>` + last;
    } else {
      card.body.innerHTML = top + tag + `<div class="sp-q${de ? ' has-de' : ''}">${esc(prompt)}</div>${de}
        <div class="sp-row"><input class="blank wide" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort"><button class="btn" data-ok aria-label="Weiter">${icon('arrow')}</button></div>` + last;
      card.body.querySelector('input').focus();
    }
    fitLine(card.body.querySelector('.sp-q:not(.small)'), 15); fitLine(card.body.querySelector('.sp-last'), 12, true);
  }
  function answer(ok, given){
    if(zuFrueh()) return;
    t0 = Date.now();
    const it = set.items[st.order[st.pos]];
    st.last = { ok, q: (on.length === 1 && it.plain ? it.plain : it.prompt) ?? it.question, sol: [].concat(it.answer ?? it.options?.[it.correctIndex]).join(' / ') };
    if(!ok && !st.wrong.some(w => w.it === it)) st.wrong.push({ it, q: it.prompt ?? it.question, sol: st.last.sol, given: (given || '').trim() });
    if(ok){ st.ok++; st.streak++; st.maxStreak = Math.max(st.maxStreak || 0, st.streak); } else { st.bad++; st.streak = 0; }
    st.pos++; next();
  }
  function stop(){
    clearInterval(st.timer);
    const rec = store.setBest(key, st.ok);
    store.addBlitzRun(key, { ok: st.ok, bad: st.bad, streak: st.maxStreak || 0, parts: TAGS.length > 1 && on.length < TAGS.length ? on.map(short) : null });
    card.melden.runde({ n: st.ok + st.bad, ok: st.ok, falsch: st.wrong.map(w => ({ q: w.q, e: w.given, r: w.sol })) });
    if(st.ok + st.bad > 0) store.markDone(key);   // gespielt – zählt im Lernpfad
    const res = { ok: st.ok, bad: st.bad, rec, streak: st.maxStreak || 0, ...collect(st.wrong) };
    st = null; t0 = Date.now(); idle(res);
  }
  // falsche Verben mit Übersetzung (und unregelmäßigen Formen) automatisch in die Wortliste
  function collect(list){
    const wrong = [], added = [];
    list.forEach(w => {
      const base = verbOf(w.it), p = String(w.it.prompt || '');
      let en = base, de = verbDe(base), f = irregular(base);
      // Wortfamilien (decide → Nomen): gelernt werden muss das gesuchte Wort
      if(/→/.test(p)){ en = [].concat(w.it.answer)[0]; const t = translate(en); de = t && t.lemma === en.toLowerCase() ? t.de : ''; f = null; }
      const forms = f ? { base, ...f } : null;
      wrong.push({ ...w, en, de, forms });
      if(en && de && !added.includes(en)){ store.addWord(en, de, 'Blitzrunde', f ? { forms: f } : undefined); added.push(en); }
    });
    return { wrong, added };
  }
  card.body.addEventListener('click', e => {
    if(e.target.closest('[data-de]') && !st){
      showDe = !showDe; store.set('blitzDe', showDe);
      const b = e.target.closest('[data-de]'); b.classList.toggle('on', showDe); b.setAttribute('aria-pressed', showDe);
      return;
    }
    if(e.target.closest('[data-go]')){
      if(st || zuFrueh()) return;
      t0 = Date.now();
      st = { order: mixOrder(), pos: 0, ok: 0, bad: 0, streak: 0, left: SEC, last: null, wrong: [] };
      st.timer = setInterval(() => {
        if(!card.el.isConnected){ clearInterval(st.timer); return; }
        st.left--;
        const t = card.body.querySelector('.sp-time'); if(t){ t.querySelector('b').textContent = st.left; t.querySelector('i').style.width = `${st.left / SEC * 100}%`; t.classList.toggle('low', st.left <= 10); }
        if(st.left <= 0) stop();
      }, 1000);
      next(); return;
    }
    const chip = e.target.closest('[data-tag]');
    if(chip && !st){
      const t = chip.dataset.tag;
      on = on.includes(t) ? (on.length > 1 ? on.filter(x => x !== t) : on) : [...on, t];
      try { sessionStorage.setItem('lae.blitz.' + key, JSON.stringify(on)); } catch {}
      card.body.querySelectorAll('[data-tag]').forEach(b => b.classList.toggle('on', on.includes(b.dataset.tag)));
      return;
    }
    if(!st) return;
    const it = set.items[st.order[st.pos]];
    const o = e.target.closest('.opt');
    if(o) answer(+o.dataset.k === it.correctIndex, o.textContent);
    if(e.target.closest('[data-ok]')){ const v = card.body.querySelector('input').value; answer(same(v, [].concat(it.answer)), v); }
  });
  card.body.addEventListener('keydown', e => {
    if(e.key === 'Enter' && st && e.target.matches('input')){ e.preventDefault(); e.stopPropagation(); if(!e.repeat) answer(same(e.target.value, [].concat(set.items[st.order[st.pos]].answer)), e.target.value); }
  }, true);
  idle();
  return card.el;
}
