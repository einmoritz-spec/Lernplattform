// Seiten für Übungssammlungen, Vokabeln, Texte, Schreibaufgaben und die Verbliste
import { meldeText } from '../melden.js';
import { $, el, esc, icon, paragraphs, words, tts, toast, shuffle, gapHint, tabellen } from '../util.js';
import { load, href } from '../data.js';
import { store } from '../store.js';
import { vocabTest } from '../ex/vocabtest.js';
import { renderSet } from '../ex/index.js';
import { pageHead, metaLine, sidebarFor, setTotals, collapseRounds } from './common.js';
import { attachCheck } from '../write/panel.js';

// ------------------------------------------------------------------ Übungssammlung (eine Datei, mehrere Sets)
export async function exerciseView(entry, main){
  let data = await load(entry.file);
  if(data.type === 'speed' && data.sets.length > 1 && data.sets.every(s => s.mode === data.sets[0].mode))
    data = { ...data, sets: [{ mode: data.sets[0].mode, seconds: Math.max(...data.sets.map(s => s.seconds || 60)),
      items: data.sets.flatMap(s => s.items.map(it => ({ ...it, tag: s.title }))) }] };
  const ids = data.sets.map((_, i) => `${entry.key}/${i}`);
  setTotals(entry.key, ids);
  sidebarFor(entry, data.sets.length > 1 ? data.sets.map((s, i) => ({ title: s.title || `Teil ${i + 1}`, href: href(entry), anchor: `set-${i}`, done: store.isDone(ids[i]) })) : null);
  main.innerHTML = pageHead({ title: data.title, meta: metaLine(entry) });
  if(data.instruction) main.append(el(`<p class="instruction">${esc(data.instruction)}</p>`));
  const cards = data.sets.map((set, i) => main.appendChild(renderSet(data.type, set, { id: ids[i], anchor: `set-${i}`, labels: data.labels, title: data.sets.length > 1 ? (set.title || `Teil ${i + 1}`) : (set.title && set.title !== data.title ? set.title : ''), src: entry.key })));
  if(cards.every(c => c.querySelector('.ex-head:not([hidden])'))) collapseRounds(cards, ids);
}

// ------------------------------------------------------------------ Themenwortschatz
export async function vocabView(entry, main){
  const data = await load(entry.file);
  const id = `${entry.key}/zuordnen`, idS = `${entry.key}/saetze`;
  const hasEx = data.words.some(w => w.example && /\[.+\]/.test(w.example));
  setTotals(entry.key, hasEx ? [id, idS] : [id]);
  sidebarFor(entry, [{ title: 'Wörter', href: href(entry), anchor: 'woerter' }, { title: 'Zuordnen', href: href(entry), anchor: 'zuordnen', done: store.isDone(id) },
    ...(hasEx ? [{ title: 'Lückensätze', href: href(entry), anchor: 'saetze', done: store.isDone(idS) }] : []),
    { title: 'Vokabeltest', href: href(entry), anchor: 'test', done: store.isDone(`${entry.key}/test`) }]);
  main.innerHTML = pageHead({ title: data.title, meta: metaLine(entry, `${data.words.length} Wörter`) });
  const card = el(`<section class="card" id="woerter">
      <div class="toolbar">
        <button class="btn ghost small" data-hide>${icon('eye')} Deutsch zeigen</button>
        <a class="btn ghost small" href="#/karteikarten/${entry.area}/${entry.id}">${icon('cards')} Als Karteikarten</a>
        <button class="btn ghost small" data-all>${icon('plus')} Alle in die Wortliste</button>
      </div>
      <div class="vocab-grid hide-de">${data.words.map(w => `<div class="vcard" data-en="${esc(w.en)}">
        <svg class="say"><use href="#i-speaker"/></svg><div class="en">${esc(w.en)}</div><div class="de">${esc(w.de)}</div>${w.example ? `<div class="ex-sentence">${words(w.example.replace(/[\[\]]/g, ''))}</div>` : ''}</div>`).join('')}</div>
    </section>`);
  main.append(card);
  card.addEventListener('click', e => {
    if(e.target.closest('[data-hide]')){
      const g = card.querySelector('.vocab-grid'); g.classList.toggle('hide-de');
      g.querySelectorAll('.vcard').forEach(c => c.classList.remove('show'));
      e.target.closest('button').innerHTML = `${icon('eye')} ${g.classList.contains('hide-de') ? 'Deutsch zeigen' : 'Deutsch verdecken'}`;
      return;
    }
    if(e.target.closest('[data-all]')){
      let n = 0; data.words.forEach(w => { if(store.addWord(w.en, w.de, data.title)) n++; });
      toast(n ? `${n} Wörter in die Wortliste übernommen` : 'Alle Wörter stehen schon in der Wortliste'); return;
    }
    const c = e.target.closest('.vcard');
    if(c){
      if(card.querySelector('.vocab-grid').classList.contains('hide-de') && !c.classList.contains('show')) c.classList.add('show');
      else tts.speak(c.dataset.en.replace(/\(.*?\)/g, ''));
    }
  });
  const m = renderSet('match', { pairs: data.words.map(w => ({ left: w.en, right: w.de })) }, { id, anchor: 'zuordnen', title: 'Zuordnen', labels: ['Englisch', 'Deutsch'], vokabel: true, runden: 8 });
  main.append(m);
  if(hasEx){
    // Lückensätze: das Wort in [Klammern] wird zur Lücke, die deutsche Bedeutung ist der Hinweis
    const items = shuffle(data.words.filter(w => w.example && /\[.+\]/.test(w.example))).map(w => {
      const m = w.example.match(/\[(.*?)\]/);
      return { sentence: w.example.replace(/\[.*?\]/, `___ (${gapHint(w, m[1])})`), answers: [m[1]], _en: w.en, _de: w.de };
    });
    main.append(renderSet('sentences', { items }, { id: idS, anchor: 'saetze', title: 'Lückensätze', src: entry.key }));
  }
  main.append(vocabTest(data.words, { id: `${entry.key}/test`, anchor: 'test', title: 'Vokabeltest' }));
}

// ------------------------------------------------------------------ Lese- und Hörtexte
// Hör-Lückentext: aus dem Hörtext werden inhaltlich wichtige Wörter herausgenommen (immer dieselben)
const STOP = new Set('about after again always because before being between could didn every first going great little maybe might never other people really should something still their there these thing things think those through today together tomorrow usually where which while would years yesterday'.split(' '));
// Zeile für Zeile: Sprecher („Mr Hughes: “) und Absätze bleiben stehen und werden nie zur Lücke
const SPRECHER = /^([A-Z][\w'’.]*(?: [A-Z][\w'’.]*){0,2}:\s+)?(.*)$/;
export function makeCloze(text, n = 10){
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => {
    const [, who = '', body] = l.match(SPRECHER);
    return { who, sents: body.split(/(?<=[.!?])\s+/) };
  });
  const step = Math.max(1, Math.floor(lines.reduce((a, l) => a + l.sents.length, 0) / n));
  const blanks = [];
  let i = 0;
  const gap = s => {
    if(i++ % step || blanks.length >= n) return s;
    // längstes passendes Wort im Satz (kein Name, kein Füllwort)
    const cands = [...s.matchAll(/(?<![A-Za-z'’-])([a-z][a-z]{4,})(?![A-Za-z'’-])/g)].filter(m => !STOP.has(m[1]));
    if(!cands.length) return s;
    const m = cands.sort((a, b) => b[1].length - a[1].length)[0];
    blanks.push([m[1]]);
    return s.slice(0, m.index) + '___' + s.slice(m.index + m[1].length);
  };
  const out = lines.map(l => l.who + l.sents.map(gap).join(' '));
  return { title: 'Hör-Lückentext', text: out.join('\n'), blanks };
}

// Ablenker für den Wortkasten: 2–3 Wörter, die in keine Lücke gehören (nicht im Text), je Text immer dieselben
const EXTRA = 'kitchen borrow quiet journey weather healthy arrive neighbour expensive forget invite collect island pocket breakfast careful'.split(' ');
function distractors(text, more = []){
  const lower = text.toLowerCase(), h = text.length;
  const free = w => !/\s/.test(w) && !lower.includes(w.toLowerCase());
  const pool = [...more.filter(free), ...EXTRA.map((_, i) => EXTRA[(i + h) % EXTRA.length]).filter(free)];
  return [...new Set(pool)].slice(0, 2 + h % 2);
}

// Lückentext aus dem Text selbst: die Schlüsselwörter (einzelne Wörter) werden beim ersten Vorkommen zur Lücke, mit Wortkasten
function keywordCloze(data, source){
  const blanks = [], used = [];
  const text = source.replace(/\n\s*\n/g, "\n");
  const found = data.keywords.filter(k => !/\s/.test(k.en))
    .map(k => {
      // auch am Satzanfang großgeschrieben finden
      const q = k.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), first = k.en[0];
      const pat = /[a-z]/i.test(first) ? `[${first.toLowerCase()}${first.toUpperCase()}]${q.slice(1)}` : q;
      return { k: k.en, m: text.match(new RegExp(`(?<![A-Za-z'’-])${pat}(?![A-Za-z'’-])`)) };
    })
    .filter(x => x.m).sort((a, b) => a.m.index - b.m.index);
  if(found.length < 6) return null;
  let out = '', pos = 0;
  found.forEach(x => { out += text.slice(pos, x.m.index) + '___'; pos = x.m.index + x.m[0].length; blanks.push([x.m[0]]); used.push(x.k); });
  out += text.slice(pos);
  return { title: 'Lückentext', text: out, blanks, words: [...used, ...distractors(source, data.keywords.map(k => k.en))] };
}

function autoCloze(text){
  const c = makeCloze(text.replace(/\n\s*\n/g, '\n'), 10);
  if(c.blanks.length < 5) return null;
  return { title: 'Lückentext', text: c.text, blanks: c.blanks, words: [...c.blanks.map(b => b[0]), ...distractors(text)] };
}

// Lückentext zum Mithören nur bei etwa jedem dritten Hörtext (fest je Text, damit er nicht hin und her springt)
function withListenCloze(entry){
  let h = 0; for(const c of entry.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 3 === 0;
}

export async function textView(entry, main){
  const data = await load(entry.file);
  const id = `${entry.key}/fragen`, idT = `${entry.key}/richtig-falsch`, idL = `${entry.key}/hoerluecken`, idK = `${entry.key}/lueckentext`;
  // Lückentext: aus den Schlüsselwörtern, sonst automatisch. Bei Hörtexten nur ab und zu ein Lückentext zum Mithören
  // (er verrät sonst den Text) – als letzter Reiter, erst sichtbar, wenn man ihn öffnet
  // Tabellen stehen im Fließtext noch einmal am Ende („Timetable, …“) – das gehört nicht in den Lückentext
  const source = data.clozeText || (/<table/.test(data.html || '') ? data.text.replace(/\s*\bTimetable,[\s\S]*$/, '') : data.text);
  const cloze = data.listening ? null : (data.keywords && keywordCloze(data, source)) || autoCloze(source);
  const listenCloze = data.listening && withListenCloze(entry) ? makeCloze(data.text) : null;
  setTotals(entry.key, [id, ...(data.trueFalse ? [idT] : []), ...(listenCloze ? [idL] : []), ...(cloze ? [idK] : [])]);
  const subs = [{ title: data.listening ? 'Hören' : 'Text', href: href(entry), anchor: 'text' }, { title: 'Fragen', href: href(entry), anchor: 'fragen', done: store.isDone(id) }];
  if(data.trueFalse) subs.push({ title: 'Richtig oder falsch?', href: href(entry), anchor: 'richtig-falsch', done: store.isDone(idT) });
  if(listenCloze) subs.push({ title: 'Hör-Lückentext', href: href(entry), anchor: 'hoerluecken', done: store.isDone(idL) });
  if(cloze) subs.push({ title: 'Lückentext', href: href(entry), anchor: 'lueckentext', done: store.isDone(idK) });
  if(data.keywords) subs.push({ title: 'Schlüsselwörter', href: href(entry), anchor: 'schluesselwoerter' });
  if(data.openQuestions?.length) subs.push({ title: 'Eigene Meinung', href: href(entry), anchor: 'vertiefung' });
  if(data.examTasks?.length) subs.push({ title: 'Klausuraufgaben', href: href(entry), anchor: 'klausur' });
  sidebarFor(entry, subs);
  main.innerHTML = pageHead({ title: data.title, meta: metaLine(entry) });
  const wrap = el(`<div class="text-wrap"><div class="text-main"></div><div class="text-side"></div></div>`);
  main.append(wrap);
  const left = wrap.querySelector('.text-main'), right = wrap.querySelector('.text-side');

  const textCard = el(`<section class="card" id="text">
      ${data.listening ? `<div class="player">
        <button class="btn play-btn" data-play>${icon('play')} Abspielen</button>
        <label>Tempo <input type="range" min="0.6" max="1.2" step="0.05" value="${store.settings().rate || 1}" data-rate></label>
        <button class="btn ghost small icon-only" data-show data-tip="Text zeigen" aria-label="Text zeigen" style="margin-left:auto">${icon('eye')}</button></div>` : ''}
      <div class="reading-wrap">${data.listening ? `<button class="btn show-text" data-show>${icon('eye')} Text zeigen</button>` : ''}<div class="reading ${data.listening ? 'hidden-text' : ''}">${data.html || paragraphs(data.text)}</div></div></section>`);
  left.append(textCard);
  textCard.addEventListener('click', e => {
    const pb = e.target.closest('[data-play]');
    if(pb){
      // ein Knopf: Abspielen ↔ Stopp
      const label = on => { pb.innerHTML = on ? `${icon('stop')} Stopp` : `${icon('play')} Abspielen`; pb.classList.toggle('on', on); };
      if(pb.classList.contains('on')){ tts.stop(); label(false); }
      else { label(true); tts.speak(data.text, +textCard.querySelector('[data-rate]').value, () => label(false)); if(!tts.ok) label(false); }
    }
    if(e.target.closest('[data-show]')){
      const r = textCard.querySelector('.reading'), zu = r.classList.toggle('hidden-text');
      textCard.querySelector('.show-text').hidden = !zu;
      const b = textCard.querySelector('.player [data-show]');
      b.dataset.tip = zu ? 'Text zeigen' : 'Text verbergen'; b.setAttribute('aria-label', b.dataset.tip); b.classList.toggle('on', !zu);
    }
  });
  textCard.querySelector('[data-rate]')?.addEventListener('change', e => store.set('rate', +e.target.value));
  const qc = right.appendChild(renderSet('mc', { items: data.questions }, { id, anchor: 'fragen', title: 'Fragen zum Text', single: true, noMistakes: true }));
  const rc = [qc], rid = [id], rn = ['Fragen'];
  if(data.trueFalse){
    rc.push(right.appendChild(renderSet('mc', { items: data.trueFalse }, { id: idT, anchor: 'richtig-falsch', title: 'Richtig, falsch oder nicht im Text?', single: true, keepOrder: true })));
    rid.push(idT); rn.push('Richtig / falsch');
  }
  if(listenCloze){
    // Lückentext zum Mithören: Abspielen und dabei die fehlenden Wörter eintragen
    const cl = renderSet('gaptext', listenCloze, { id: idL, anchor: 'hoerluecken', noMistakes: true });
    cl.querySelector('.ex-body').insertAdjacentHTML('beforebegin', `<p class="instruction" style="margin:-4px 0 12px">Hör den Text noch einmal und trage die fehlenden Wörter ein.</p>`);
    rc.push(right.appendChild(cl)); rid.push(idL); rn.push('Mithören');
  }
  // Reiter immer alle sichtbar (kein Ausklappmenü), damit man sieht, was es noch gibt
  if(rc.length > 1) collapseRounds(rc, rid, rn, { visible: true });
  if(data.keywords){
    const kc = el(`<section class="card" id="schluesselwoerter"><div class="ex-head"><h3>Schlüsselwörter</h3>
      <span style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn ghost small" href="#/karteikarten/${entry.area}/${entry.id}">${icon('cards')} Als Karteikarten</a>
      <button class="btn ghost small" data-all>${icon('plus')} Alle in die Wortliste</button></span></div>
      <div class="vocab-grid">${data.keywords.map(w => `<div class="vcard" data-en="${esc(w.en)}"><svg class="say"><use href="#i-speaker"/></svg><div class="en">${esc(w.en)}</div><div class="de">${esc(w.de)}</div></div>`).join('')}</div></section>`);
    kc.addEventListener('click', e => {
      if(e.target.closest('[data-all]')){
        let n = 0; data.keywords.forEach(w => { if(store.addWord(w.en, w.de, data.title)) n++; });
        toast(n ? `${n} Wörter in die Wortliste übernommen` : 'Alle Wörter stehen schon in der Wortliste'); return;
      }
      const c = e.target.closest('.vcard'); if(c) tts.speak(c.dataset.en);
    });
    right.append(kc);
  }
  if(cloze){
    const cl = renderSet('gaptext', cloze, { id: idK, anchor: 'lueckentext', noMistakes: true });
    cl.querySelector('.ex-body').insertAdjacentHTML('beforebegin', `<p class="instruction" style="margin:-4px 0 12px">Im Kasten sind mehr Wörter als Lücken.</p>`);
    left.insertBefore(cl, textCard.nextSibling);
  }
  if(data.openQuestions?.length){
    const oq = el(`<section class="card" id="vertiefung"><div class="ex-head"><h3>Eigene Meinung</h3></div>
      ${data.openQuestions.map((q, i) => `<div class="open-q"><p>${i + 1}. ${words(q.question)}</p>
        <textarea class="field" style="min-height:84px" data-draft="${entry.key}/o${i}">${esc(store.draft(`${entry.key}/o${i}`))}</textarea>
        <button class="btn ghost small" data-sample style="margin-top:6px">Beispielantwort</button>
        <div class="sample" hidden>${words(q.sample)}</div></div>`).join('')}</section>`);
    oq.addEventListener('click', e => { const b = e.target.closest('[data-sample]'); if(b){ const s = b.nextElementSibling; s.hidden = !s.hidden; } });
    oq.addEventListener('input', e => { if(e.target.dataset.draft) store.setDraft(e.target.dataset.draft, e.target.value); });
    oq.querySelectorAll('textarea').forEach((ta, i) => attachCheck(ta, { id: ta.dataset.draft, draft: ta.dataset.draft, title: `${data.title} – Frage ${i + 1}`, task: data.openQuestions[i].question, href: href(entry) }));
    (data.keywords ? right : left).append(oq);
  }
  // Klausuraufgaben (Comprehension, Analysis, Evaluation) unter dem Text, mit Entwurf, Prüfen und Musterlösung
  if(data.examTasks?.length){
    const ex = el(`<section class="card" id="klausur"><div class="ex-head"><h3>Klausuraufgaben</h3></div>
      ${data.examTasks.map((t, i) => { const k = `${entry.key}/k${i}`; return `<div class="w-task">
        <div class="ex-head"><h3>${esc(t.part)}${t.words ? ` <small class="w-words">${esc(t.words)}</small>` : ''}</h3></div>
        <p style="margin:0 0 12px">${words(t.prompt)}</p>
        <textarea class="field" style="min-height:160px" placeholder="Dein Text …" data-draft="${k}">${esc(store.draft(k))}</textarea>
        <button class="btn ghost small" data-sample style="margin-top:8px">Musterlösung zeigen</button>
        <div class="sample" hidden style="margin-top:10px">${t.sample}</div></div>`; }).join('<hr class="w-sep">')}</section>`);
    ex.addEventListener('click', e => { const b = e.target.closest('[data-sample]'); if(b){ const s = b.nextElementSibling; s.hidden = !s.hidden; b.textContent = s.hidden ? 'Musterlösung zeigen' : 'Musterlösung verbergen'; } });
    ex.addEventListener('input', e => { if(e.target.dataset.draft) store.setDraft(e.target.dataset.draft, e.target.value); });
    ex.querySelectorAll('textarea').forEach((ta, i) => attachCheck(ta, { id: ta.dataset.draft, draft: ta.dataset.draft, title: `${data.title} – ${data.examTasks[i].part}`, task: data.examTasks[i].prompt, href: href(entry) }));
    left.append(ex);
  }
}

// ------------------------------------------------------------------ Schreiben & Mediation
// Felder: prompt | tasks:[{prompt, sample}], guide (HTML: Aufbau, Redemittel), sourceTitle + sourceText | sourceHtml,
// germanText (Mediation), wordCount, timeLimit, sampleSolution, checklist
export async function openView(entry, main){
  const data = await load(entry.file);
  const id = `${entry.key}/fertig`;
  setTotals(entry.key, [id]);
  const tasks = data.tasks || [{ prompt: data.prompt, sample: data.sampleSolution }];
  const subs = [
    ...(data.guide ? [{ title: 'So geht\'s', href: href(entry), anchor: 'guide' }] : []),
    ...(data.sourceText || data.sourceHtml || data.sourceLines || data.germanText ? [{ title: 'Vorlage', href: href(entry), anchor: 'vorlage' }] : []),
    { title: tasks.length > 1 ? 'Aufgaben' : 'Aufgabe', href: href(entry), anchor: 'aufgabe' }];
  sidebarFor(entry, subs.length > 1 ? subs : null);
  main.innerHTML = pageHead({ title: data.title, meta: metaLine(entry, [data.wordCount, data.timeLimit].filter(Boolean).join(' · ')) });
  const en = t => /[äöüß]/.test(t) || /\b(der|die|das|und|ist|nicht|eine?)\b/.test(t) ? esc(t) : words(t);
  const g = el(`<div class="write-grid">
    <div>
      ${data.guide ? `<details class="card guide" id="guide"><summary><h3>So geht's <small>Aufbau, Redemittel, Tipps</small></h3></summary><div class="explain">${data.guide}</div></details>` : ''}
      ${data.germanText ? `<section class="card" id="vorlage"><div class="ex-head"><h3>Ausgangstext</h3></div><div class="source">${esc(data.germanText).replace(/\n\n/g, '<br><br>')}</div></section>` : ''}
      ${data.sourceText || data.sourceHtml || data.sourceLines ? `<section class="card" id="vorlage"><div class="ex-head"><h3>${esc(data.sourceTitle || 'Text')}</h3></div><div class="source reading">${data.sourceLines ? numbered(data.sourceLines) : data.sourceHtml || paragraphs(data.sourceText)}</div></section>` : ''}
      <section class="card" id="aufgabe">${tasks.map((t, i) => `<div class="w-task">
        <div class="ex-head"><h3>${tasks.length > 1 ? `Aufgabe ${i + 1}` : 'Aufgabe'}${t.words ? ` <small class="w-words">${esc(t.words)}</small>` : ''}</h3></div><p style="margin:0 0 12px">${en(tasks.length > 1 ? t.prompt.replace(/^\d+\.\s*/, '') : t.prompt)}</p>
        <textarea class="field" style="min-height:${tasks.length > 1 ? 200 : 300}px" placeholder="Dein Text …" data-k="${i}">${esc(store.draft(i ? `${entry.key}/${i}` : entry.key))}</textarea>
        <div class="counter"></div>
        ${t.sample ? `<button class="btn ghost small" data-sample style="margin-top:8px">Musterlösung zeigen</button><div class="sample" hidden style="margin-top:10px">${t.sample}</div>` : ''}</div>`).join('<hr class="w-sep">')}</section>
    </div>
    <div class="w-side">
      <section class="card"><div class="ex-head"><h3>Checkliste</h3><span class="score"></span></div>
        <ul class="checklist">${data.checklist.map((c, i) => `<li><input type="checkbox" id="c${i}"><label for="c${i}">${esc(c)}</label></li>`).join('')}</ul></section>
    </div></div>`);
  tabellen(g); main.append(g);
  const count = ta => { const n = (ta.value.match(/[A-Za-zÄÖÜäöüß0-9'’-]+/g) || []).length; ta.nextElementSibling.textContent = `${n} Wörter`; };
  g.querySelectorAll('textarea').forEach(ta => { count(ta); ta.addEventListener('input', () => { store.setDraft(+ta.dataset.k ? `${entry.key}/${ta.dataset.k}` : entry.key, ta.value); count(ta); }); });
  g.querySelectorAll('textarea').forEach(ta => { const k = +ta.dataset.k, key = k ? `${entry.key}/${k}` : entry.key;
    attachCheck(ta, { id: key, draft: key, title: tasks.length > 1 ? `${data.title} – Aufgabe ${k + 1}` : data.title, task: tasks[k].prompt, href: href(entry) }, { after: ta.nextElementSibling }); });
  const boxes = [...g.querySelectorAll('.checklist input')];
  const score = g.querySelector('.score');
  // auch halb abgehakte Listen bleiben erhalten
  const ticks = store.draft(`${entry.key}/check`);
  boxes.forEach((b, i) => { b.checked = ticks[i] === '1'; });
  if(store.isDone(id)){ boxes.forEach(b => b.checked = true); score.textContent = 'geschafft'; score.className = 'score full'; }
  g.addEventListener('change', e => {
    if(!e.target.matches('.checklist input')) return;
    store.setDraft(`${entry.key}/check`, boxes.map(b => +b.checked).join(''));
    if(boxes.every(b => b.checked)){ if(!store.isDone(id)) meldeText(entry); store.markDone(id); score.textContent = 'geschafft'; score.className = 'score full'; toast('Alle Punkte erfüllt – stark!'); }
  });
  g.addEventListener('click', e => { const b = e.target.closest('[data-sample]'); if(b){ const s = b.nextElementSibling; s.hidden = !s.hidden; b.textContent = s.hidden ? 'Musterlösung zeigen' : 'Musterlösung verbergen'; } });
}

// Text mit Zeilennummern (jede 5. Zeile), Absätze als Abstand – wie in Klausuren
function numbered(lines){
  let n = 0;
  return `<div class="lined">${lines.map(l => l === '' ? '<div class="ln-gap"></div>'
    : (n++, `<div class="ln"><span>${n % 5 === 0 ? n : ''}</span><p>${words(l)}</p></div>`)).join('')}</div>`;
}

// ------------------------------------------------------------------ Nachschlagen (Operatoren, Stilmittel …)
export async function guideView(entry, main){
  const html = await load(entry.file);
  sidebarFor(entry, null);
  main.innerHTML = pageHead({ title: entry.title.replace(/\u00ad/g, ''), meta: metaLine(entry) });
  main.append(tabellen(el(`<article class="card explain">${html}</article>`)));
}

// ------------------------------------------------------------------ Liste aller unregelmäßigen Verben
export async function verbListView(entry, main){
  const data = await load(entry.file);
  sidebarFor(entry, null);
  main.innerHTML = pageHead({ title: data.title, meta: `${data.verbs.length} Verben · Grundform – Simple Past – Past Participle` });
  const card = el(`<section class="card"><div class="toolbar"><input type="search" placeholder="Verb oder deutsche Bedeutung suchen …"></div>
    <table class="table vtable"><thead><tr><th>Grundform</th><th>Simple Past</th><th>Past Participle</th><th>Deutsch</th></tr></thead><tbody></tbody></table></section>`);
  main.append(card);
  const body = card.querySelector('tbody'), q = card.querySelector('input');
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    // „burnt/burned“ darf am Schrägstrich umbrechen
    const form = f => esc(f).replace(/\//g, '/<wbr>');
    body.innerHTML = data.verbs.filter(v => !s || Object.values(v).some(x => x.toLowerCase().includes(s))).map(v =>
      `<tr><td>${esc(v.base)}<small class="vb-de" lang="de" data-keep-de>${esc(v.de)}</small></td><td>${form(v.past)}</td><td>${form(v.pp)}</td><td style="color:var(--muted)">${esc(v.de)}</td></tr>`).join('')
      || '<tr><td colspan="3">Nichts gefunden.</td></tr>';
  };
  q.addEventListener('input', draw); draw();
}
