// Schreibtraining: freie Kurzaufgaben (Fragen beantworten, Satz-Upgrade, Sätze verbinden, bessere Wörter,
// Absätze, Anfang & Schluss, Weiterschreiben, Tagesimpuls) und Texte in Schritten (Ideen → Gliedern → Schreiben → Prüfen → Vergleichen).
// Es gibt keine einzig richtige Lösung: Geprüft werden Anforderungen (z. B. „mit because begründet“) und Fehler.
import { el, esc, icon, words, paragraphs, toast } from '../util.js';
import { load, href } from '../data.js';
import { store } from '../store.js';
import { pageHead, setTotals, sidebarFor } from './common.js';
import { attachCheck } from '../write/panel.js';
import { notebook } from '../write/notebook.js';
import { meldeText } from '../melden.js';

let HILFEN = null;
const hilfen = async () => HILFEN || (HILFEN = await load('schreiben/schreibhilfen.json'));
const wc = t => (String(t).match(/[A-Za-z][A-Za-z']*/g) || []).length;
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ');

// ---------- Anforderungen live prüfen
// {t: Text, any: [Wörter/Wendungen]} · {t, min: Wörter} · {t, none: [Wörter]} · {t, sentences: n} · {t, full: true} · {t, not: "Ausgangssatz"}
function testCheck(c, text){
  const low = ' ' + text.toLowerCase().replace(/’/g, "'") + ' ';
  const has = w => new RegExp(`(^|[^a-z'])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+')}([^a-z']|$)`).test(low);
  if(c.any) return c.any.filter(has).length >= (c.count || 1);   // count: so viele verschiedene Treffer nötig
  if(c.min) return wc(text) >= c.min;
  if(c.none) return wc(text) > 3 && !c.none.some(has);
  if(c.max) return wc(text) > 3 && (low.match(new RegExp(`(^|[^a-z'])${c.max[0]}(?=[^a-z']|$)`, 'g')) || []).length <= c.max[1];
  if(c.count) return text.split(c.count[0]).length - 1 >= c.count[1];
  if(c.sentences) return (text.match(/[A-Za-z][^.!?]*[.!?]/g) || []).length >= c.sentences;
  if(c.full){ const t = text.trim(); return wc(t) >= 4 && /^[A-Z]/.test(t) && /[.!?]$/.test(t); }
  if(c.not) return wc(text) > 0 && text.trim().toLowerCase().replace(/[^a-z ]/g, '') !== c.not.toLowerCase().replace(/[^a-z ]/g, '');
  return true;
}

// ---------- Formulierungshilfen (antippen fügt an der Schreibstelle ein)
function helpHtml(sets, H, open){
  const list = (sets || []).map(k => H.sets[k]).filter(Boolean);
  if(!list.length) return '';
  return `<details class="wt-help"${open ? ' open' : ''}><summary>${icon('spark')} Formulierungshilfen</summary>${list.map(s =>
    `<div class="wt-hgroup"><small>${esc(s.title)}</small><div>${s.items.map(x => `<button type="button" class="chip-btn" data-ins="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`).join('')}</details>`;
}
function insertAt(ta, phrase){
  // „…“ mitten in der Wendung: dort steht danach die Schreibmarke
  const open = phrase.replace(/\s*…$/, ' '), gap = open.indexOf('…'), p = open.replace(/…/g, '');
  const s = ta.selectionStart ?? ta.value.length, e = ta.selectionEnd ?? s, before = ta.value.slice(0, s);
  const pre = before && !/[\s(]$/.test(before) ? ' ' : '';
  ta.value = before + pre + p + ta.value.slice(e);
  const pos = (before + pre).length + (gap >= 0 ? gap : p.length);
  ta.focus(); ta.setSelectionRange(pos, pos);
  ta.dispatchEvent(new Event('input', { bubbles: true }));
}

// ---------- eine Aufgabe
function itemCard(entry, data, it, i, H, ids){
  const key = it.key || `${entry.key}/${i}`, id = ids[i];
  const checks = it.checks || [];
  const card = el(`<section class="card wt-item" id="a${i + 1}">
    <div class="ex-head"><h3>${data.items.length > 1 ? `${i + 1}. ` : ''}${esc(it.title || data.itemTitle || 'Aufgabe')}</h3><span class="score"></span></div>
    ${it.prompt ? `<p class="wt-prompt">${/[äöüß]|\b(der|die|das|und|ist|nicht|eine?|Schreib|Beantworte|Verbinde|Ersetze|Mach)\b/.test(it.prompt) ? esc(it.prompt) : words(it.prompt)}</p>` : ''}
    ${it.given ? `<div class="wt-given">${it.givenHtml || words(it.given)}</div>` : ''}
    ${it.frame ? `<button type="button" class="btn ghost small wt-framebtn" data-frame>${icon('eye')} Satzgerüst</button><div class="wt-frame" hidden>${esc(it.frame)}</div>` : ''}
    ${helpHtml(it.help || data.help, H)}
    <textarea class="field" style="min-height:${it.rows ? it.rows * 28 : 96}px" placeholder="${esc(it.placeholder || 'Schreib hier auf Englisch …')}"></textarea>
    ${checks.length ? `<ul class="wt-checks">${checks.map((c, k) => `<li data-k="${k}">${icon('check')}<span>${esc(c.t)}</span></li>`).join('')}</ul>` : ''}
    ${it.samples?.length ? `<button type="button" class="btn ghost small wt-samplebtn" data-sample>Beispiele zeigen</button><div class="sample" hidden>${it.samples.map(s => `<p>${words(s)}</p>`).join('')}</div>` : ''}
  </section>`);
  const ta = card.querySelector('textarea'), score = card.querySelector('.score');
  ta.value = store.draft(key) || (it.prefill ? it.given : '');
  const lis = [...card.querySelectorAll('.wt-checks li')];
  const live = () => { lis.forEach((li, k) => li.classList.toggle('ok', testCheck(checks[k], ta.value))); };
  const done = () => { score.textContent = 'geschafft'; score.className = 'score full'; };
  if(store.isDone(id)) done();
  live();
  ta.addEventListener('input', () => { store.setDraft(key, ta.value); live(); });
  attachCheck(ta, { id: key, draft: key, title: `${data.title} – ${i + 1}`, task: [it.task || it.prompt, it.given].filter(Boolean).join(' – '), href: href(entry) }, {
    after: lis.length ? card.querySelector('.wt-checks') : ta,
    onCheck(found){
      live();
      const allOk = checks.every(c => testCheck(c, ta.value));
      const errs = found.filter(f => !f.done && (f.cat === 'grammatik' || f.cat === 'rechtschreibung')).length;
      if(allOk && !errs && wc(ta.value) >= 3){ if(!store.isDone(id)){ toast('Stark – Aufgabe geschafft!'); meldeText(entry); } store.markDone(id); done(); }
      else if(!allOk) toast('Schau noch auf die Punkte in der Liste.');
    }
  });
  card.addEventListener('click', e => {
    const ins = e.target.closest('[data-ins]'); if(ins){ insertAt(ta, ins.dataset.ins); return; }
    if(e.target.closest('[data-frame]')){ const f = card.querySelector('.wt-frame'); f.hidden = !f.hidden; return; }
    const b = e.target.closest('[data-sample]');
    if(b){ const s = b.nextElementSibling; s.hidden = !s.hidden; b.textContent = s.hidden ? 'Beispiele zeigen' : 'Beispiele verbergen'; }
  });
  return card;
}

export async function writingView(entry, main){
  const [data, H] = await Promise.all([load(entry.file), hilfen()]);
  if(data.kind === 'steps') return stepsView(entry, main, data, H);
  main.innerHTML = pageHead({ title: data.title });
  sidebarFor(entry, null);
  // Tagesimpuls: jeden Tag eine andere Aufgabe
  let items = data.items;
  if(data.daily){
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
    const ids = [`${entry.key}/${day}`];
    setTotals(entry.key, ids);
    // Frage des Tages als Überschrift, rechts daneben „andere Frage“
    const make = () => {
      const off = +(sessionStorage.getItem('lae.impuls') || 0), n = (day + off) % items.length, it = items[n];
      // eigener Schlüssel je Tag und Frage – sonst stünde der alte Text unter der neuen Frage
      const card = itemCard(entry, { ...data, items: [it] }, { ...it, key: `${entry.key}/d${day}-${n}`, task: it.prompt, title: it.prompt, prompt: null }, 0, H, ids);
      card.classList.add('wt-daycard');
      card.querySelector('.ex-head').insertAdjacentHTML('beforeend', `<button type="button" class="icon-btn plain wt-other" data-other data-tip="Andere Frage" aria-label="Andere Frage">${icon('reset')}</button>`);
      card.querySelector('[data-other]').addEventListener('click', () => { sessionStorage.setItem('lae.impuls', off + 1); card.replaceWith(make()); });
      return card;
    };
    // früher lagen alle Tage unter einem Schlüssel: diesen Text einmalig ins Schreibheft legen
    const oldKey = `${entry.key}/0`, old = store.draft(oldKey);
    if(old && !notebook.get(oldKey)){
      notebook.upsert({ id: oldKey, title: data.title, href: href(entry) }, old);
      if(notebook.get(oldKey)) store.setDraft(oldKey, '');
    }
    main.append(make());
    return;
  }
  const ids = items.map((_, i) => `${entry.key}/${i}`);
  setTotals(entry.key, ids);
  // Lesetext für „Fragen beantworten“
  if(data.text){
    main.append(el(`<section class="card wt-text"><div class="ex-head"><h3>${esc(data.textTitle || 'Text')}</h3></div><div class="reading">${paragraphs(data.text)}</div></section>`));
  }
  if(data.tips) main.append(el(`<section class="card wt-tips"><div class="ex-head"><h3>So geht's</h3></div><ul>${data.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>`));
  const wrap = el('<div class="wt-items"></div>');
  items.forEach((it, i) => wrap.append(itemCard(entry, data, it, i, H, ids)));
  main.append(wrap);
}

// ---------- Texte in Schritten
function stepsView(entry, main, data, H){
  const id = `${entry.key}/fertig`, k = s => `${entry.key}/${s}`;
  setTotals(entry.key, [id]);
  main.innerHTML = pageHead({ title: data.title, meta: [data.words, data.grammar].filter(Boolean).join(' · ') });
  sidebarFor(entry, null);
  const level = store.settings().hilfe || 'viel';
  const wrap = el(`<div class="ws">
    <section class="card ws-task"><div class="ex-head"><h3>Aufgabe</h3></div><p>${esc(data.task)}</p>${data.situation ? `<p class="wt-sub">${esc(data.situation)}</p>` : ''}</section>
    <section class="card ws-step" data-step="1"><div class="ex-head"><h3><i>1</i> Ideen sammeln</h3><span class="ws-note">auf Deutsch erlaubt</span></div>
      <ul class="ws-qs">${data.ideas.map(q => `<li>${esc(q)}</li>`).join('')}</ul>
      <textarea class="field" data-k="ideen" data-tastatur="de" style="min-height:110px" placeholder="Stichpunkte – Deutsch oder Englisch"></textarea></section>
    <section class="card ws-step" data-step="2"><div class="ex-head"><h3><i>2</i> Gliedern</h3><span class="ws-note">Stichpunkte je Teil</span></div>
      <div class="ws-plan">${data.parts.map((p, i) => `<label class="ws-part"><b>${esc(p.name)}</b><small>${esc(p.hint)}</small><textarea class="field" data-k="plan${i}" rows="2"></textarea></label>`).join('')}</div></section>
    <section class="card ws-step" data-step="3"><div class="ex-head"><h3><i>3</i> Schreiben &amp; prüfen</h3>
      <nav class="gf-seg ws-level">${[['viel', 'Viel Hilfe'], ['wenig', 'Satzanfänge'], ['ohne', 'Ohne Hilfe']].map(([v, n]) => `<button type="button" data-lv="${v}" class="${v === level ? 'on' : ''}">${n}</button>`).join('')}</nav></div>
      <div class="ws-write"><div class="ws-main"><div class="ws-planview"></div><textarea class="field" data-k="text" style="min-height:280px" placeholder="Dein Text …"></textarea><div class="counter"></div>
        <ul class="wt-checks">${data.checks.map((c, i) => `<li data-c="${i}">${icon('check')}<span>${esc(c.t)}</span></li>`).join('')}</ul></div>
        <aside class="ws-aside"><details class="ws-helpbox"${matchMedia('(min-width:901px)').matches ? ' open' : ''}><summary>${icon('spark')} Formulierungshilfen</summary>${data.parts.map(p => p.phrases ? `<div class="wt-hgroup"><small>${esc(p.name)}</small><div>${p.phrases.map(x => `<button type="button" class="chip-btn" data-ins="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>` : '').join('')}
          <div class="ws-extra">${(data.help || ['verbinden', 'gefuehle', 'wortfeld-gut']).map(s => H.sets[s]).filter(Boolean).map(s => `<div class="wt-hgroup"><small>${esc(s.title)}</small><div>${s.items.map(x => `<button type="button" class="chip-btn" data-ins="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`).join('')}</div></details></aside></div></section>
    <section class="card ws-step" data-step="4"><div class="ex-head"><h3><i>4</i> Vergleichen</h3></div>
      <p class="wt-sub">Lies deinen Text und dann den Mustertext. Was hat der Mustertext, das dir noch fehlt? Übernimm eine gute Idee oder Formulierung in deinen Text.</p>
      <button type="button" class="btn ghost small" data-model>Mustertext zeigen</button><div class="sample ws-model" hidden>${data.model.split(/\n/).map(l => `<p>${words(l)}</p>`).join('')}</div></section>
  </div>`);
  main.append(wrap);
  const tas = [...wrap.querySelectorAll('textarea[data-k]')], text = wrap.querySelector('[data-k="text"]'), counter = wrap.querySelector('.ws-main .counter');
  tas.forEach(t => { t.value = store.draft(k(t.dataset.k)); });
  const lis = [...wrap.querySelectorAll('[data-c]')];
  const planView = () => {
    const pv = wrap.querySelector('.ws-planview');
    const rows = data.parts.map((p, i) => [p.name, store.draft(k('plan' + i))]).filter(r => r[1].trim());
    pv.innerHTML = rows.length ? `<details open><summary>Deine Gliederung</summary><ol>${rows.map(r => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ol></details>` : '';
  };
  const live = () => { counter.textContent = `${wc(text.value)} Wörter`; lis.forEach((li, i) => li.classList.toggle('ok', testCheck(data.checks[i], text.value))); };
  const applyLevel = lv => { wrap.dataset.level = lv; wrap.querySelectorAll('[data-lv]').forEach(b => b.classList.toggle('on', b.dataset.lv === lv)); };
  applyLevel(level); planView(); live();
  wrap.addEventListener('input', e => { const t = e.target.closest('textarea[data-k]'); if(!t) return; store.setDraft(k(t.dataset.k), t.value); if(t === text) live(); else planView(); });
  attachCheck(text, { id: k('text'), draft: k('text'), title: data.title, task: data.task, href: href(entry) }, {
    after: wrap.querySelector('.ws-main .wt-checks'),
    onCheck(found){
      const allOk = data.checks.every(c => testCheck(c, text.value));
      const errs = found.filter(f => !f.done && (f.cat === 'grammatik' || f.cat === 'rechtschreibung')).length;
      if(allOk && errs <= 1){ if(!store.isDone(id)){ toast('Text geschafft – super!'); meldeText(entry); } store.markDone(id); }
      else if(!allOk) toast('Schau noch auf die Punkte in der Liste.');
    }
  });
  if(store.isDone(id)) wrap.querySelector('[data-step="3"] .ex-head').insertAdjacentHTML('beforeend', '<span class="score full">geschafft</span>');
  wrap.addEventListener('click', e => {
    const ins = e.target.closest('[data-ins]'); if(ins){ insertAt(text, ins.dataset.ins); return; }
    const lv = e.target.closest('[data-lv]'); if(lv){ store.set('hilfe', lv.dataset.lv); applyLevel(lv.dataset.lv); return; }
    const m = e.target.closest('[data-model]'); if(m){ const s = m.nextElementSibling; s.hidden = !s.hidden; m.textContent = s.hidden ? 'Mustertext zeigen' : 'Mustertext verbergen'; }
  });
}
