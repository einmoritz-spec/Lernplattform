// „Prüfen“ und „Senden“ unter einem freien Textfeld.
// Prüfen: eigene Regeln sofort, LanguageTool dazu, sobald die Antwort da ist. Fehler werden zuerst nur markiert;
// Hinweise gibt es in Stufen (Art des Fehlers → Tipp → Lösung), damit man selbst verbessert.
import { esc, icon, toast } from '../util.js';
import { checkRules, styleNotes } from './rules.js';
import { checkOnline } from './lt.js';
import { notebook } from './notebook.js';
import { sendDialog } from './share.js';

export const CAT_NAMES = { grammatik: 'Grammatik', rechtschreibung: 'Rechtschreibung', wortwahl: 'Wortwahl', zeichen: 'Zeichensetzung', stil: 'Stil', inhalt: 'Inhalt', lob: 'Lob' };

// Text mit markierten Stellen als HTML (marks: {s, e, cat})
export function markedHtml(text, marks, numbered){
  let html = '', pos = 0;
  [...marks].map((m, i) => ({ ...m, i })).sort((a, b) => a.s - b.s).forEach(m => {
    if(m.s < pos) return;
    html += esc(text.slice(pos, m.s)) + `<mark class="wm cat-${esc(m.cat)}${m.done ? ' done' : ''}" data-i="${m.i}" tabindex="0">${esc(text.slice(m.s, m.e) || ' ')}${numbered ? `<sup>${m.n ?? m.i + 1}</sup>` : ''}</mark>`;
    pos = m.e;
  });
  return html + esc(text.slice(pos));
}

export function attachCheck(ta, ctx, opts = {}){
  const box = document.createElement('div');
  box.className = 'wc';
  box.innerHTML = `<div class="wc-bar">
      <button type="button" class="btn small" data-check>${icon('check')} Prüfen</button>
      <button type="button" class="btn ghost small" data-send>${icon('send')} Senden</button>
      <span class="wc-status"></span>${opts.inNotebook ? '' : `<a class="wc-nb" href="#/schreibheft/${encodeURIComponent(ctx.id)}"${notebook.get(ctx.id) ? '' : ' hidden'}>${icon('notebook')} Im Schreibheft</a>`}</div>
    <small class="wc-privacy">Beim Prüfen wird dein Text an LanguageTool (languagetool.org) geschickt.</small>
    <div class="wc-result" hidden><div class="wc-sum"></div><div class="wc-text"></div><div class="wc-detail" hidden></div><ul class="wc-notes"></ul></div>`;
  (opts.after || ta).after(box);
  const $ = s => box.querySelector(s);
  let found = [], checked = null, run = 0, open = -1;

  const status = t => { $('.wc-status').textContent = t || ''; };
  // online: erst wenn die genaue Prüfung geantwortet hat, darf es grün „Keine Fehler“ heißen
  let online = false;
  const showNb = () => { const nb = box.querySelector('.wc-nb'); if(nb) nb.hidden = !notebook.get(ctx.id); };
  const render = notes => {
    const res = $('.wc-result'); res.hidden = false; res.classList.remove('stale');
    const errs = found.filter(f => !f.done);
    const by = {}; errs.forEach(f => by[f.cat] = (by[f.cat] || 0) + 1);
    $('.wc-sum').innerHTML = errs.length
      ? Object.entries(by).map(([c, n]) => `<span class="wc-chip cat-${c}">${n} ${CAT_NAMES[c]}</span>`).join('') + '<span class="wc-hint">Tippe auf eine Markierung</span>'
      : online ? `<span class="wc-ok">${icon('check')} Keine Fehler gefunden</span>` : '<span class="wc-hint">Grundprüfung: nichts gefunden. Lies selbst noch einmal genau.</span>';
    $('.wc-text').innerHTML = markedHtml(checked, found);
    $('.wc-text').hidden = !errs.length;
    if(notes) $('.wc-notes').innerHTML = notes.map(n => `<li class="cat-${n.cat}">${esc(n.text)}</li>`).join('');
    showDetail(-1);
  };
  const showDetail = (i, stage = 1) => {
    open = i;
    const d = $('.wc-detail');
    box.querySelectorAll('.wm').forEach(m => m.classList.toggle('on', +m.dataset.i === i));
    if(i < 0){ d.hidden = true; return; }
    const f = found[i];
    d.hidden = false;
    d.className = `wc-detail cat-${f.cat}`;
    d.innerHTML = `<div class="wd-head"><b>${esc(f.title)}</b>${f.title !== CAT_NAMES[f.cat] ? `<span>${esc(CAT_NAMES[f.cat])}</span>` : ''}</div>
      ${stage >= 2 ? `<p class="wd-tip">${esc(f.tip)}${f.link ? ` <a href="${f.link}">Zur Übung</a>` : ''}</p>` : ''}
      ${stage >= 3 ? (f.fix.length ? `<div class="wd-fix">${f.fix.map((x, k) => `<button type="button" class="chip-btn" data-fix="${k}">${esc(x || '(weglassen)')}</button>`).join('')}</div>` : '<p class="wd-tip">Hier gibt es keinen festen Vorschlag – überleg selbst, wie es besser geht.</p>') : ''}
      <div class="wd-acts">${stage < 2 ? '<button type="button" class="btn ghost small" data-stage="2">Tipp</button>' : ''}${stage < 3 ? '<button type="button" class="btn ghost small" data-stage="3">Lösung</button>' : ''}
        <button type="button" class="btn ghost small" data-ignore>Passt so</button></div>`;
  };

  async function doCheck(){
    const text = ta.value;
    if(!text.trim()){ toast('Schreib zuerst etwas.'); return; }
    const my = ++run;
    checked = text; online = false;
    const st = styleNotes(text);
    found = [...checkRules(text), ...st.marks.filter(m => !checkRules(text).some(f => m.s < f.e && m.e > f.s))];
    render(st.notes);
    status('Genaue Prüfung läuft …');
    notebook.addCheck(ctx, text, found);
    showNb();
    const result = await checkOnline(text);
    if(my !== run) return;
    if(ta.value !== text){
      // inzwischen eine Lösung übernommen: die Aufgabe trotzdem werten
      if(ta.value === checked){ status(''); opts.onCheck?.(found, ta.value); }
      return;
    }
    if(result){
      online = true;
      result.forEach(o => { if(!found.some(f => o.s < f.e && o.e > f.s)) found.push(o); });
      found.sort((a, b) => a.s - b.s);
      render();
      notebook.addCheck(ctx, text, found);
      status('');
    } else status('Genaue Prüfung gerade nicht erreichbar – nur Grundprüfung');
    opts.onCheck?.(found, text);
  }

  box.addEventListener('click', async e => {
    if(e.target.closest('[data-check]')) return doCheck();
    if(e.target.closest('[data-send]')){
      if(!ta.value.trim()){ toast('Schreib zuerst etwas.'); return; }
      const entry = notebook.upsert(ctx, ta.value);
      showNb();
      sendDialog(entry);
      return;
    }
    const m = e.target.closest('.wm'); if(m){ showDetail(+m.dataset.i === open ? -1 : +m.dataset.i); return; }
    const sg = e.target.closest('[data-stage]'); if(sg){ showDetail(open, +sg.dataset.stage); return; }
    if(e.target.closest('[data-ignore]')){ found[open].done = true; render(); return; }
    const fx = e.target.closest('[data-fix]');
    if(fx){
      const f = found[open], rep = f.fix[+fx.dataset.fix];
      if(ta.value !== checked){ toast('Der Text wurde geändert – bitte neu prüfen.'); return; }
      ta.value = checked = checked.slice(0, f.s) + rep + checked.slice(f.e);
      const delta = rep.length - (f.e - f.s);
      found.forEach(x => { if(x !== f && x.s >= f.e){ x.s += delta; x.e += delta; } });
      found.splice(open, 1);
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      checked = ta.value; render();
    }
  });
  box.addEventListener('keydown', e => { const m = e.target.closest('.wm'); if(m && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); m.click(); } });
  ta.addEventListener('input', () => {
    // schon im Schreibheft: dort immer den neuesten Stand halten
    if(!opts.inNotebook && notebook.get(ctx.id)) notebook.upsert(ctx, ta.value);
    if(checked == null) return;
    const stale = ta.value !== checked;
    $('.wc-result').classList.toggle('stale', stale);
    status(stale ? 'Text geändert – nochmal prüfen' : '');
  });
  return { check: doCheck, box };
}
