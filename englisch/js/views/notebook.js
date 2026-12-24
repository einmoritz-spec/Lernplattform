// Schreibheft (eigene Texte), Korrekturansicht (für die Lehrkraft) und Rückmeldung (zurück beim Schüler)
import { dateLocale } from '../i18n.js';
import { el, esc, icon, toast } from '../util.js';
import { renderSidebar, fragen } from '../shell.js';
import { store } from '../store.js';
import { pageHead } from './common.js';
import { notebook, ruleLabel, ruleLink } from '../write/notebook.js';
import { attachCheck, markedHtml, CAT_NAMES } from '../write/panel.js';
import { checkRules } from '../write/rules.js';
import { unpack, feedbackLink, shareLink } from '../write/share.js';
import { cleanSubmission, cleanFeedback, cleanMarks } from '../write/eingaben.js';

const date = t => new Date(t).toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short' });
const wordsOf = t => (String(t || '').match(/[A-Za-z][A-Za-z']*/g) || []).length;
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------------ Übersicht
// Stand eines Textes
const stateOf = e => {
  const fb = e.feedback[e.feedback.length - 1];
  if(fb && !fb.seen) return ['neu', 'Neue Rückmeldung'];
  if(fb && e.versions.some(v => v.t > fb.t)) return ['ueberarbeitet', 'Überarbeitet'];
  if(fb) return ['korrigiert', 'Korrigiert'];
  if(e.versions.length) return ['geprueft', 'Geprüft'];
  return ['entwurf', 'Entwurf'];
};
const sourceOf = e => String(e.title || 'Eigener Text').split(/\s[–—]\s/)[0];
const headOf = e => plain(e.task) || sourceOf(e);
const lastErrs = e => { const v = e.versions[e.versions.length - 1]; return v && v.text === e.text ? v.errs : null; };

export function notebookView(main){
  renderSidebar(null);
  document.title = 'Schreibheft · Englisch';
  const list = notebook.list();
  if(!list.length){
    main.innerHTML = pageHead({ title: 'Schreibheft' });
    main.append(el(`<section class="card nb-empty"><p>Noch keine Texte. Sobald du bei einer Schreibaufgabe auf <b>Prüfen</b> oder <b>Senden</b> tippst, landet dein Text hier.</p>
      <a class="btn" href="#/schreiben/schreibtraining">${icon('pen')} Zum Schreibtraining</a></section>`));
    return;
  }
  const hist = notebook.history(), top = notebook.topRules().slice(0, 8);
  const totalWords = list.reduce((a, e) => a + wordsOf(e.text), 0);
  const avg = a => a.reduce((x, p) => x + p.rate, 0) / a.length;
  const rate = hist.length ? avg(hist.slice(-3)) : null;
  const trend = hist.length >= 4 ? avg(hist.slice(-3)) - avg(hist.slice(0, 3)) : 0;
  const fmt = n => n.toFixed(1).replace('.', ',');
  main.innerHTML = pageHead({ title: 'Schreibheft', meta: `${list.length} ${list.length === 1 ? 'Text' : 'Texte'} · ${totalWords} Wörter${rate != null ? ` · ${fmt(rate)} Fehler je 100 Wörter` : ''}${trend < -0.3 ? ' · <b class="nb-up">besser als am Anfang</b>' : trend > 0.3 ? ' · <b class="nb-down">mehr Fehler als am Anfang</b>' : ''}` });

  const link = e => `#/schreibheft/${encodeURIComponent(e.id)}`;
  // eine Heftseite: Quelle + Stand, Aufgabe, Textanfang auf Linien, Datum und Wörter
  const page = e => { const [k, label] = stateOf(e), n = lastErrs(e);
    return `<a class="nb-page st-${k}" href="${link(e)}">
      <span class="nb-top"><small>${esc(sourceOf(e))}</small><em>${label}</em></span>
      <b class="nb-head">${esc(headOf(e))}</b>
      <span class="nb-lines">${esc(e.text || '')}</span>
      <span class="nb-foot">${date(e.updated)} · ${wordsOf(e.text)} Wörter${n != null ? ` · ${n ? `${n} ${n === 1 ? 'Fehler' : 'Fehler'}` : 'ohne Fehler'}` : ''}</span></a>`; };

  const fresh = list.filter(e => stateOf(e)[0] === 'neu'), rest = list.filter(e => stateOf(e)[0] !== 'neu');
  fresh.forEach(e => { const fb = e.feedback[e.feedback.length - 1];
    main.append(el(`<a class="nb-new" href="${link(e)}"><span class="nb-new-ic">${icon('check')}</span>
      <span class="nb-main"><small>Neue Rückmeldung</small><b>${esc(headOf(e))}</b>
        <q>${fb.comment ? esc(fb.comment) : `${fb.marks.length} ${fb.marks.length === 1 ? 'Anmerkung' : 'Anmerkungen'}`}</q></span>${icon('arrow')}</a>`)); });

  const wrap = el(`<div class="nb-layout"><div class="nb-grid">${rest.map(page).join('')}</div><aside class="nb-aside"></aside></div>`);
  const aside = wrap.querySelector('.nb-aside');
  if(!rest.length) wrap.querySelector('.nb-grid').remove();
  if(top.length) aside.append(el(`<section class="card nb-focus"><div class="ex-head"><h3>Darauf achten</h3></div>
    <div class="nb-chips">${top.map(([r, n]) => { const l = ruleLink(r);
      return `<${l ? `a href="${l}"` : 'span'} class="nb-chip">${esc(ruleLabel(r))}<em>${n}×</em></${l ? 'a' : 'span'}>`; }).join('')}</div></section>`));
  if(hist.length >= 5) aside.append(el(`<section class="card nb-trend"><div class="ex-head"><h3>Verlauf</h3><span class="score">Fehler je 100 Wörter</span></div>${chart(hist.slice(-20))}</section>`));
  if(!aside.children.length) aside.remove();
  main.append(wrap);
}

// kleine Linie: Fehler je 100 Wörter über die Zeit
function chart(pts){
  const W = 300, H = 110, pad = 22, max = Math.max(5, ...pts.map(p => p.rate)), step = (W - pad - 6) / Math.max(1, pts.length - 1);
  const xy = pts.map((p, i) => [pad + i * step, H - 16 - (p.rate / max) * (H - 30)]);
  const line = xy.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  return `<svg class="nb-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Fehler je 100 Wörter">
    <line x1="${pad}" y1="${H - 16}" x2="${W}" y2="${H - 16}" class="ax"/><text x="${pad - 6}" y="${H - 13}" text-anchor="end">0</text>
    <text x="${pad - 6}" y="${H - 16 - (H - 30) + 4}" text-anchor="end">${Math.round(max)}</text>
    <path d="${line}" class="ln"/>${xy.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3"/>`).join('')}
    <text x="${pad}" y="${H - 2}">${date(pts[0].t)}</text><text x="${W}" y="${H - 2}" text-anchor="end">${date(pts[pts.length - 1].t)}</text></svg>`;
}

// ------------------------------------------------------------------ Ein Text: lesen, Rückmeldung ansehen, überarbeiten
export function notebookEntryView(main, id){
  renderSidebar(null);
  const e = notebook.get(id);
  if(!e){ location.replace('#/schreibheft'); return; }
  document.title = `${headOf(e)} · Schreibheft`;
  const [k, label] = stateOf(e);
  main.innerHTML = pageHead({ title: headOf(e) === sourceOf(e) ? sourceOf(e) : headOf(e) });
  const h1 = main.querySelector('.page-head h1');
  h1.parentElement.classList.add('ph-title', 'nb-ph');
  h1.before(el(`<a class="lp-back" href="#/schreibheft"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg><span>Schreibheft</span></a>`));
  h1.after(el(`<div class="meta nb-meta"><span class="nb-state st-${k}">${label}</span><span>${esc(sourceOf(e))}</span>${e.href ? `<span>·</span><a href="${esc(e.href)}">zur Aufgabe</a>` : ''}</div>`));
  main.querySelector('.page-head').append(el(`<button class="icon-btn plain nb-del" data-del data-tip="Text löschen">${icon('trash')}</button>`));
  main.querySelector('[data-del]').addEventListener('click', () => { fragen('Diesen Text aus dem Schreibheft löschen?', 'Löschen').then(ja => { if(ja){ notebook.remove(e.id); location.hash = '#/schreibheft'; } }); });

  const fb = e.feedback[e.feedback.length - 1];
  const wrap = el(`<div class="nb-entry${fb ? ' has-fb' : ''}"><div class="nb-left"></div><aside class="nb-right"></aside></div>`);
  main.append(wrap);
  const left = wrap.querySelector('.nb-left'), right = wrap.querySelector('.nb-right');

  if(fb){
    const marks = fb.marks.map((m, i) => ({ ...m, cat: m.c, n: i + 1 }));
    // korrigierter Text mit Nummern; die Anmerkungen stehen daneben (Handy: darunter)
    const txt = el(`<section class="card nb-fb"><div class="ex-head"><h3>Rückmeldung</h3><span class="score">${date(fb.t)}</span></div>
      ${fb.comment ? `<div class="nb-comment">${esc(fb.comment).replace(/\n/g, '<br>')}</div>` : ''}
      <div class="wc-text nb-fbtext">${markedHtml(fb.text, marks, true)}</div></section>`);
    left.append(txt);
    if(marks.length){
      const ml = el(`<section class="card nb-mlist"><div class="ex-head"><h3>Anmerkungen</h3><span class="score">${marks.length}</span></div>
        <ol class="nb-marks">${marks.map(m => `<li class="cat-${esc(m.cat)}" data-i="${m.n - 1}"><span class="wc-chip cat-${esc(m.cat)}">${esc(CAT_NAMES[m.cat] || '')}</span>
        <q>${esc(fb.text.slice(m.s, m.e))}</q>${m.fix ? ` → <b>${esc(m.fix)}</b>` : ''}${m.note ? `<span class="nb-note">${esc(m.note)}</span>` : ''}</li>`).join('')}</ol></section>`);
      right.append(ml);
      const pick = i => wrap.querySelectorAll('.nb-fb [data-i], .nb-mlist [data-i]').forEach(x => x.classList.toggle('on', x.dataset.i === i));
      wrap.addEventListener('click', ev => { const m = ev.target.closest('.nb-fb [data-i], .nb-mlist [data-i]'); if(m) pick(m.dataset.i); });
    }
    notebook.markSeen(e.id);
  }

  const ed = el(`<section class="card nb-edit"><div class="ex-head"><h3>${fb ? 'Überarbeiten' : 'Dein Text'}</h3><span class="score nb-count"></span></div>
    <textarea class="field nb-ta" placeholder="Dein Text …">${esc((e.draft && store.draft(e.draft)) || e.text)}</textarea></section>`);
  left.append(ed);
  const ta = ed.querySelector('textarea'), counter = ed.querySelector('.nb-count');
  // Feld wächst mit dem Text – kein Scrollen im Kasten
  const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.max(160, ta.scrollHeight + 2) + 'px'; };
  const count = () => { counter.textContent = `${wordsOf(ta.value)} Wörter`; };
  count(); requestAnimationFrame(grow);
  ta.addEventListener('input', () => { count(); grow(); notebook.upsert(e, ta.value); if(e.draft) store.setDraft(e.draft, ta.value); });
  attachCheck(ta, e, { inNotebook: true });

  // Versionen: kompakt in der Seitenspalte
  if(e.versions.length){
    const vs = [...e.versions].reverse();
    right.append(el(`<section class="card nb-vers"><div class="ex-head"><h3>Versionen</h3><span class="score">${vs.length}</span></div>
      <ul>${vs.map((v, i) => `<li><details><summary><span>${date(v.t)}</span><small>${v.words} Wörter · ${v.errs ? `${v.errs} Fehler` : 'ohne Fehler'}</small></summary><p>${esc(v.text)}</p></details></li>`).join('')}</ul></section>`));
  }
  if(!right.children.length){ right.remove(); wrap.classList.add('single'); }
}

// ------------------------------------------------------------------ Korrigieren (geöffnet über den gesendeten Link)
export async function correctionView(main, code){
  renderSidebar(null);
  document.body.classList.add('solo');
  let o;
  try { o = cleanSubmission(await unpack(code)); } catch { main.innerHTML = pageHead({ title: 'Korrektur' }); main.append(el('<section class="card"><p class="empty">Dieser Link ist beschädigt oder unvollständig.</p></section>')); return; }
  document.title = `Korrektur: ${o.ti || 'Text'}`;
  const KEY = 'lae.korr.' + o.id + '.' + o.d;
  let st; try { st = JSON.parse(localStorage.getItem(KEY)) || null; } catch { st = null; }
  st = { marks: cleanMarks(st?.marks, o.tx.length), comment: typeof st?.comment === 'string' ? st.comment : '' };
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { window.dispatchEvent(new CustomEvent('speicher-voll')); } };
  const text = o.tx;
  main.innerHTML = pageHead({ title: o.ti || 'Text', meta: `${o.n ? `<span data-keep-de>${esc(o.n)}</span> · ` : ''}<span>${wordsOf(text)} Wörter · gesendet am ${date(o.d)}</span>` });
  const wrap = el(`<div class="write-grid kr">
    <div>${o.ta ? `<section class="card nb-task"><div class="ex-head"><h3>Aufgabe</h3></div><p>${esc(plain(o.ta))}</p></section>` : ''}
      <section class="card"><div class="ex-head"><h3>Text</h3><button class="btn ghost small" data-auto>${icon('spark')} Automatisch vormarkieren</button></div>
        <div class="kr-text"></div><div class="kr-edit" hidden></div></section></div>
    <div class="w-side"><section class="card"><div class="ex-head"><h3>Anmerkungen</h3><span class="score kr-count"></span></div><ol class="nb-marks kr-list"></ol>
      <label class="kr-lbl">Gesamtrückmeldung</label><textarea class="field" data-tastatur="de" style="min-height:110px" placeholder="Was ist schon gut? Was soll als Nächstes geübt werden?">${esc(st.comment)}</textarea>
      <button class="btn" data-send style="margin-top:12px">${icon('send')} Korrektur senden</button></section></div></div>`);
  main.append(wrap);
  const tbox = wrap.querySelector('.kr-text'), edit = wrap.querySelector('.kr-edit'), listEl = wrap.querySelector('.kr-list');
  // Text in Wörter zerlegen – antippen markiert, zweites Antippen erweitert die Auswahl
  const toks = []; { const re = /[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*|[^\s\p{L}\p{N}](?:\p{M}|\p{Emoji_Modifier}|\uFE0F|\u200D\p{Extended_Pictographic})*/gu; let m; while((m = re.exec(text))) toks.push({ s: m.index, e: m.index + m[0].length }); }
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
      <input class="kr-in" data-note data-tastatur="de" placeholder="Kommentar (optional)" value="${esc(m.note || '')}">
      <div class="wd-acts"><button type="button" class="btn small" data-save>${editing >= 0 ? 'Speichern' : 'Hinzufügen'}</button>
        ${editing >= 0 ? '<button type="button" class="btn ghost small" data-rm>Entfernen</button>' : ''}<button type="button" class="btn ghost small" data-cancel>Abbrechen</button></div>`;
    edit.dataset.cat = m.c;
    edit.querySelector('[data-fix]').focus({ preventScroll: true });
  }
  const close = () => { sel = null; editing = -1; edit.hidden = true; draw(); };
  const uebernehmen = () => {
    const m = { c: edit.dataset.cat, fix: edit.querySelector('[data-fix]').value.trim(), note: edit.querySelector('[data-note]').value.trim() };
    if(editing >= 0) Object.assign(st.marks[editing], m); else st.marks.push({ s: sel.s, e: sel.e, ...m });
    st.marks.sort((a, b) => a.s - b.s); persist(); close();
  };
  edit.addEventListener('keydown', ev => { if(ev.key === 'Escape'){ ev.preventDefault(); ev.stopPropagation(); close(); } });
  wrap.addEventListener('click', ev => {
    const t = ev.target.closest('.kt');
    if(t){
      const tk = toks[+t.dataset.t], mi = markAt(tk.s, tk.e);
      if(mi >= 0){ editing = mi; sel = null; draw(); openEditor(); return; }
      if(sel && editing < 0){ sel = { s: Math.min(sel.s, tk.s), e: Math.max(sel.e, tk.e) }; if(markAt(sel.s, sel.e) >= 0) sel = { s: tk.s, e: tk.e }; }
      else { editing = -1; sel = { s: tk.s, e: tk.e }; }
      draw(); openEditor(); return;
    }
    const c = ev.target.closest('[data-c]'); if(c){ edit.dataset.cat = c.dataset.c; edit.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === c)); return; }
    if(ev.target.closest('[data-save]')){ uebernehmen(); return; }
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
      // offene Anmerkung mit Inhalt nicht verlieren
      if(!edit.hidden && (editing >= 0 || edit.querySelector('[data-fix]').value.trim() || edit.querySelector('[data-note]').value.trim())) uebernehmen();
      st.comment = wrap.querySelector('.w-side textarea').value; persist();
      feedbackLink({ id: o.id, title: o.ti, task: o.ta, text, marks: st.marks, comment: st.comment })
        .then(url => shareLink(url, 'Korrektur senden', 'Schick diesen Link zurück. Er wird auf dem Gerät geöffnet, auf dem der Text geschrieben wurde.'),
          () => toast('Der Link konnte nicht erstellt werden. Bitte aktualisiere deinen Browser.'));
    }
  });
  wrap.querySelector('.w-side textarea').addEventListener('input', ev => { st.comment = ev.target.value; persist(); });
  draw();
}

// ------------------------------------------------------------------ Rückmeldung empfangen → ins Schreibheft
export async function feedbackView(main, code){
  renderSidebar(null);
  try {
    const o = cleanFeedback(await unpack(code));
    notebook.addFeedback({ id: o.id, title: o.ti, task: o.ta, text: o.tx, t: o.d, comment: o.c, marks: o.m });
    location.replace('#/schreibheft/' + encodeURIComponent(o.id));
  } catch {
    main.innerHTML = pageHead({ title: 'Rückmeldung' });
    main.append(el('<section class="card"><p class="empty">Dieser Link ist beschädigt oder unvollständig.</p></section>'));
  }
}
