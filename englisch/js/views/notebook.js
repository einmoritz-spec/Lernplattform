// Schreibheft (eigene Texte), Korrekturansicht (für die Lehrkraft) und Rückmeldung (zurück beim Schüler)
import { el, esc, icon, toast } from '../util.js';
import { renderSidebar } from '../shell.js';
import { store } from '../store.js';
import { pageHead } from './common.js';
import { notebook, ruleLabel, ruleLink } from '../write/notebook.js';
import { attachCheck, markedHtml, CAT_NAMES } from '../write/panel.js';
import { checkRules } from '../write/rules.js';
import { unpack, feedbackLink, shareLink } from '../write/share.js';

const date = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
const wordsOf = t => (String(t || '').match(/[A-Za-z][A-Za-z']*/g) || []).length;
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------------ Übersicht
export function notebookView(main){
  renderSidebar(null);
  document.title = 'Schreibheft · Englisch';
  const list = notebook.list();
  main.innerHTML = pageHead({ title: 'Schreibheft' });
  if(!list.length){
    main.append(el(`<section class="card"><p class="empty">Noch leer. Sobald du bei einer Schreibaufgabe auf <b>Prüfen</b> tippst, landet dein Text hier – mit allen Versionen und Rückmeldungen.</p>
      <p style="text-align:center;margin:0"><a class="btn" href="#/schreiben">${icon('pen')} Zum Schreiben</a></p></section>`));
    return;
  }
  const hist = notebook.history(), top = notebook.topRules().slice(0, 6);
  const totalWords = list.reduce((a, e) => a + wordsOf(e.text), 0);
  const recent = hist.slice(-12), maxR = Math.max(10, ...recent.map(p => p.rate));
  const firstRate = hist.length ? hist.slice(0, 3).reduce((a, p) => a + p.rate, 0) / Math.min(3, hist.length) : 0;
  const lastRate = hist.length ? hist.slice(-3).reduce((a, p) => a + p.rate, 0) / Math.min(3, hist.length) : 0;
  const stats = el(`<div class="nb-stats">
    <section class="card nb-nums"><div><b>${list.length}</b><span>${list.length === 1 ? 'Text' : 'Texte'}</span></div><div><b>${totalWords}</b><span>Wörter</span></div>
      <div><b>${hist.length ? lastRate.toFixed(1).replace('.', ',') : '–'}</b><span>Fehler je 100 Wörter</span></div></section>
    ${recent.length >= 2 ? `<section class="card nb-chart"><div class="ex-head"><h3>Verlauf</h3><span class="score ${lastRate < firstRate ? 'full' : ''}">${lastRate < firstRate ? 'weniger Fehler als am Anfang' : 'Fehler je 100 Wörter'}</span></div>
      <div class="nb-bars">${recent.map(p => `<i style="height:${Math.max(4, p.rate / maxR * 100)}%" title="${esc(p.title)}: ${p.rate.toFixed(1)}"></i>`).join('')}</div></section>` : ''}
    ${top.length ? `<section class="card nb-top"><div class="ex-head"><h3>Darauf achten</h3></div><ul>${top.map(([r, n]) =>
      `<li><span>${esc(ruleLabel(r))}</span><em>${n}×</em>${ruleLink(r) ? `<a href="${ruleLink(r)}">üben</a>` : ''}</li>`).join('')}</ul></section>` : ''}
  </div>`);
  main.append(stats);
  main.append(el(`<div class="nb-list">${list.map(e => {
    const fb = e.feedback.length, unseen = e.feedback.some(f => !f.seen), v = e.versions.length;
    return `<a class="ar-card nb-card${unseen ? ' new' : ''}" href="#/schreibheft/${encodeURIComponent(e.id)}">
      <span class="ar-top"><b>${esc(e.title || 'Eigener Text')}</b>${unseen ? '<span class="nb-badge">Rückmeldung</span>' : ''}</span>
      <small class="nb-snip">${esc(String(e.text || '').slice(0, 120))}</small>
      <span class="ar-meta">${date(e.updated)} · ${wordsOf(e.text)} Wörter${v > 1 ? ` · ${v} Versionen` : ''}${fb && !unseen ? ' · korrigiert' : ''}</span></a>`; }).join('')}</div>`));
}

// ------------------------------------------------------------------ Ein Text: Rückmeldung ansehen und überarbeiten
export function notebookEntryView(main, id){
  renderSidebar(null);
  const e = notebook.get(id);
  if(!e){ location.replace('#/schreibheft'); return; }
  document.title = `${e.title || 'Eigener Text'} · Schreibheft`;
  main.innerHTML = pageHead({ title: e.title || 'Eigener Text' });
  const h1 = main.querySelector('.page-head h1');
  h1.parentElement.classList.add('ph-title');
  h1.before(el(`<a class="lp-back" href="#/schreibheft"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg><span>Schreibheft</span></a>`));
  const fb = e.feedback[e.feedback.length - 1];
  const wrap = el(`<div class="nb-entry"></div>`);
  main.append(wrap);
  const left = wrap, side = wrap;
  if(e.task) left.append(el(`<section class="card nb-task"><div class="ex-head"><h3>Aufgabe</h3>${e.href ? `<a class="nb-open" href="${e.href}">Zur Aufgabe</a>` : ''}</div><p>${esc(plain(e.task))}</p></section>`));
  if(fb){
    const marks = fb.marks.map((m, i) => ({ ...m, cat: m.c, n: i + 1 }));
    const card = el(`<section class="card nb-fb"><div class="ex-head"><h3>Rückmeldung</h3><span class="score">${date(fb.t)}</span></div>
      <div class="wc-text nb-fbtext">${markedHtml(fb.text, marks, true)}</div>
      ${marks.length ? `<ol class="nb-marks">${marks.map(m => `<li class="cat-${m.cat}" data-i="${m.n - 1}"><span class="wc-chip cat-${m.cat}">${esc(CAT_NAMES[m.cat] || '')}</span>
        <q>${esc(fb.text.slice(m.s, m.e))}</q>${m.fix ? ` → <b>${esc(m.fix)}</b>` : ''}${m.note ? `<span class="nb-note">${esc(m.note)}</span>` : ''}</li>`).join('')}</ol>` : ''}
      ${fb.comment ? `<div class="nb-comment">${esc(fb.comment).replace(/\n/g, '<br>')}</div>` : ''}</section>`);
    card.addEventListener('click', ev => { const m = ev.target.closest('[data-i]'); if(!m) return;
      card.querySelectorAll('.on').forEach(x => x.classList.remove('on'));
      card.querySelectorAll(`[data-i="${m.dataset.i}"]`).forEach(x => x.classList.add('on')); });
    left.append(card);
    notebook.markSeen(e.id);
  }
  const ed = el(`<section class="card"><div class="ex-head"><h3>${fb ? 'Überarbeiten' : 'Dein Text'}</h3></div>
    <textarea class="field" style="min-height:240px" placeholder="Dein Text …">${esc(e.text || '')}</textarea><div class="counter"></div></section>`);
  left.append(ed);
  const ta = ed.querySelector('textarea'), counter = ed.querySelector('.counter');
  const count = () => { counter.textContent = `${wordsOf(ta.value)} Wörter`; };
  count();
  ta.addEventListener('input', () => { count(); notebook.upsert(e, ta.value); if(e.draft) store.setDraft(e.draft, ta.value); });
  attachCheck(ta, e, { after: counter });
  // Versionen und Löschen
  const foot = el(`<section class="card nb-vers">${e.versions.length > 1 ? `<details><summary>${e.versions.length} Versionen</summary><ul>${[...e.versions].reverse().map(v =>
      `<li><details><summary>${date(v.t)} · ${v.words} Wörter · ${v.errs} Fehler</summary><p>${esc(v.text)}</p></details></li>`).join('')}</ul></details>` : ''}
    <button class="btn ghost small" data-del>${icon('trash')} Text löschen</button></section>`);
  side.append(foot);
  foot.addEventListener('click', ev => { if(ev.target.closest('[data-del]') && confirmDelete()){ notebook.remove(e.id); location.hash = '#/schreibheft'; } });
}
function confirmDelete(){ return window.confirm('Diesen Text aus dem Schreibheft löschen?'); }

// ------------------------------------------------------------------ Korrigieren (geöffnet über den gesendeten Link)
export async function correctionView(main, code){
  renderSidebar(null);
  document.body.classList.add('solo');
  let o;
  try { o = await unpack(code); } catch { main.innerHTML = pageHead({ title: 'Korrektur' }); main.append(el('<section class="card"><p class="empty">Dieser Link ist beschädigt oder unvollständig.</p></section>')); return; }
  document.title = `Korrektur: ${o.ti || 'Text'}`;
  const KEY = 'lae.korr.' + o.id + '.' + o.d;
  let st; try { st = JSON.parse(localStorage.getItem(KEY)) || null; } catch { st = null; }
  st = st || { marks: [], comment: '' };
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
  const text = o.tx;
  main.innerHTML = pageHead({ title: o.ti || 'Text', meta: `${wordsOf(text)} Wörter · gesendet am ${date(o.d)}` });
  const wrap = el(`<div class="write-grid kr">
    <div>${o.ta ? `<section class="card nb-task"><div class="ex-head"><h3>Aufgabe</h3></div><p>${esc(plain(o.ta))}</p></section>` : ''}
      <section class="card"><div class="ex-head"><h3>Text</h3><button class="btn ghost small" data-auto>${icon('spark')} Automatisch vormarkieren</button></div>
        <div class="kr-text"></div><div class="kr-edit" hidden></div></section></div>
    <div class="w-side"><section class="card"><div class="ex-head"><h3>Anmerkungen</h3><span class="score kr-count"></span></div><ol class="nb-marks kr-list"></ol>
      <label class="kr-lbl">Gesamtrückmeldung</label><textarea class="field" style="min-height:110px" placeholder="Was ist schon gut? Woran soll sie als Nächstes arbeiten?">${esc(st.comment)}</textarea>
      <button class="btn" data-send style="margin-top:12px">${icon('send')} Korrektur senden</button></section></div></div>`);
  main.append(wrap);
  const tbox = wrap.querySelector('.kr-text'), edit = wrap.querySelector('.kr-edit'), listEl = wrap.querySelector('.kr-list');
  // Text in Wörter zerlegen – antippen markiert, zweites Antippen erweitert die Auswahl
  const toks = []; { const re = /[A-Za-z0-9][A-Za-z0-9'’-]*|[^\sA-Za-z0-9]/g; let m; while((m = re.exec(text))) toks.push({ s: m.index, e: m.index + m[0].length }); }
  let sel = null, editing = -1;
  const markAt = (s, e) => st.marks.findIndex(m => s < m.e && e > m.s);
  function draw(){
    let html = '', pos = 0;
    toks.forEach((t, i) => {
      html += esc(text.slice(pos, t.s));
      const mi = st.marks.findIndex(m => t.s >= m.s && t.e <= m.e);
      const inSel = sel && t.s >= sel.s && t.e <= sel.e;
      html += `<span class="kt${mi >= 0 ? ' cat-' + st.marks[mi].c + ' km' : ''}${inSel ? ' sel' : ''}" data-t="${i}">${esc(text.slice(t.s, t.e))}</span>`;
      if(mi >= 0 && st.marks[mi].e === t.e) html += `<sup class="kn">${mi + 1}</sup>`;
      pos = t.e;
    });
    tbox.innerHTML = html + esc(text.slice(pos));
    listEl.innerHTML = st.marks.map((m, i) => `<li class="cat-${m.c}" data-m="${i}"><span class="wc-chip cat-${m.c}">${CAT_NAMES[m.c]}</span>
      <q>${esc(text.slice(m.s, m.e))}</q>${m.fix ? ` → <b>${esc(m.fix)}</b>` : ''}${m.note ? `<span class="nb-note">${esc(m.note)}</span>` : ''}</li>`).join('') || '<li class="kr-empty">Tippe im Text auf ein Wort, um eine Stelle zu markieren.</li>';
    wrap.querySelector('.kr-count').textContent = st.marks.length ? `${st.marks.length}` : '';
  }
  function openEditor(){
    const m = editing >= 0 ? st.marks[editing] : { c: 'grammatik', fix: '', note: '' };
    const range = editing >= 0 ? m : sel;
    edit.hidden = false;
    edit.innerHTML = `<div class="kr-q">„${esc(text.slice(range.s, range.e))}“</div>
      <div class="kr-cats">${Object.entries(CAT_NAMES).filter(([k]) => k !== 'zeichen').map(([k, n]) => `<button type="button" class="wc-chip cat-${k}${m.c === k ? ' on' : ''}" data-c="${k}">${n}</button>`).join('')}</div>
      <input class="kr-in" data-fix placeholder="Besser so … (optional)" value="${esc(m.fix || '')}">
      <input class="kr-in" data-note placeholder="Kommentar (optional)" value="${esc(m.note || '')}">
      <div class="wd-acts"><button type="button" class="btn small" data-save>${editing >= 0 ? 'Speichern' : 'Hinzufügen'}</button>
        ${editing >= 0 ? '<button type="button" class="btn ghost small" data-rm>Entfernen</button>' : ''}<button type="button" class="btn ghost small" data-cancel>Abbrechen</button></div>`;
    edit.dataset.cat = m.c;
    edit.querySelector('[data-fix]').focus({ preventScroll: true });
  }
  const close = () => { sel = null; editing = -1; edit.hidden = true; draw(); };
  wrap.addEventListener('click', ev => {
    const t = ev.target.closest('.kt');
    if(t){
      const tk = toks[+t.dataset.t], mi = markAt(tk.s, tk.e);
      if(mi >= 0 && !sel){ editing = mi; sel = null; draw(); openEditor(); return; }
      if(sel && editing < 0){ sel = { s: Math.min(sel.s, tk.s), e: Math.max(sel.e, tk.e) }; if(markAt(sel.s, sel.e) >= 0) sel = { s: tk.s, e: tk.e }; }
      else { editing = -1; sel = { s: tk.s, e: tk.e }; }
      draw(); openEditor(); return;
    }
    const c = ev.target.closest('[data-c]'); if(c){ edit.dataset.cat = c.dataset.c; edit.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === c)); return; }
    if(ev.target.closest('[data-save]')){
      const m = { c: edit.dataset.cat, fix: edit.querySelector('[data-fix]').value.trim(), note: edit.querySelector('[data-note]').value.trim() };
      if(editing >= 0) Object.assign(st.marks[editing], m); else st.marks.push({ s: sel.s, e: sel.e, ...m });
      st.marks.sort((a, b) => a.s - b.s); persist(); close(); return;
    }
    if(ev.target.closest('[data-rm]')){ st.marks.splice(editing, 1); persist(); close(); return; }
    if(ev.target.closest('[data-cancel]')){ close(); return; }
    const li = ev.target.closest('[data-m]'); if(li){ editing = +li.dataset.m; sel = null; draw(); openEditor(); edit.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
    if(ev.target.closest('[data-auto]')){
      let n = 0;
      checkRules(text).forEach(f => { if(markAt(f.s, f.e) < 0){ st.marks.push({ s: f.s, e: f.e, c: f.cat === 'zeichen' ? 'rechtschreibung' : f.cat, fix: f.fix[0] || '', note: f.tip, r: f.rule }); n++; } });
      st.marks.sort((a, b) => a.s - b.s); persist(); draw();
      toast(n ? `${n} Stellen vormarkiert – bitte durchsehen` : 'Nichts Neues gefunden'); return;
    }
    if(ev.target.closest('[data-send]')){
      st.comment = wrap.querySelector('.w-side textarea').value; persist();
      feedbackLink({ id: o.id, title: o.ti, task: o.ta, text, marks: st.marks, comment: st.comment }).then(url => shareLink(url, 'Korrektur senden'));
    }
  });
  wrap.querySelector('.w-side textarea').addEventListener('input', ev => { st.comment = ev.target.value; persist(); });
  draw();
}

// ------------------------------------------------------------------ Rückmeldung empfangen → ins Schreibheft
export async function feedbackView(main, code){
  renderSidebar(null);
  try {
    const o = await unpack(code);
    notebook.addFeedback({ id: o.id, title: o.ti, task: o.ta, text: o.tx, t: o.d, comment: o.c, marks: o.m.map(([s, e, c, fix, note, r]) => ({ s, e, c, fix, note, r })) });
    location.replace('#/schreibheft/' + encodeURIComponent(o.id));
  } catch {
    main.innerHTML = pageHead({ title: 'Rückmeldung' });
    main.append(el('<section class="card"><p class="empty">Dieser Link ist beschädigt oder unvollständig.</p></section>'));
  }
}
