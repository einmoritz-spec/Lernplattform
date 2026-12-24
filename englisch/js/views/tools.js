// Werkzeuge aus der Kopfzeile: Wortliste, Karteikarten, Fortschritt
import { dateLocale } from '../i18n.js';
import { el, esc, icon, shuffle, tts, toast } from '../util.js';
import { manifest, entries, load, href, entryByKey } from '../data.js';
import { store } from '../store.js';
import { renderSidebar, renderRail, fragen } from '../shell.js';
import { translate } from '../dictionary.js';
import { pageHead, sidebarFor } from './common.js';
import { renderSet } from '../ex/index.js';
import { vocabTest } from '../ex/vocabtest.js';
import { formsTest } from '../ex/formstest.js';
import { dayDone, streak } from './daily.js';
import { keyOf } from '../mistakes.js';

// ------------------------------------------------------------------ Wortliste
export function wordListView(main){
  renderSidebar(null);
  main.innerHTML = pageHead({ title: 'Meine Wortliste' });
  const card = el(`<section class="card wl">
    <div class="toolbar">
      <input type="text" data-en placeholder="Englisch"><input type="text" data-de data-tastatur="de" placeholder="Deutsch">
      <button class="btn" data-add>${icon('plus')} Hinzufügen</button>
      <span style="flex:1"></span>
      <span class="wl-tools"><button class="btn ghost small" data-dir></button>
      <button class="icon-btn plain" data-hide></button>
      <a class="btn small" href="#/karteikarten">${icon('cards')} Üben</a>
      <a class="btn ghost small" href="#/vokabeltest">${icon('check')} Test</a>
      <a class="btn ghost small" href="#/verbformen" data-forms hidden>Formen</a>
      <button class="icon-btn plain" data-csv data-tip="Als CSV herunterladen">${icon('down')}</button>
      <button class="icon-btn plain" data-clear data-tip="Liste leeren">${icon('trash')}</button></span>
    </div><div data-list></div></section>`);
  main.append(card);
  let hide = true;   // Übersetzung standardmäßig verdeckt – antippen deckt einzeln auf
  const offen = new Set();   // einzeln Aufgedecktes bleibt beim Neuzeichnen offen
  const deFirst = () => store.settings().wlDir === 'de';
  // Fach 1–5: Klick auf einen Punkt setzt das Fach direkt
  const dots = (n, en) => `<span class="wl-box" data-word="${esc(en)}" aria-label="Fach ${n} von 5">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-box="${i}" class="${i <= n ? 'on' : ''}" title="Fach ${i}"></button>`).join('')}<b>${n}</b></span>`;
  const draw = () => {
    const list = store.words(), rev = deFirst();
    card.querySelector('[data-forms]').hidden = !list.some(w => w.forms);
    // unregelmäßige Formen klein und grau hinter dem englischen Wort
    const enHtml = w => `${esc(w.en)}${w.forms ? `<small class="wl-forms">${esc(w.forms.past)} · ${esc(w.forms.pp)}</small>` : ''}`;
    const dirBtn = card.querySelector('[data-dir]');
    dirBtn.innerHTML = `${rev ? 'Deutsch' : 'Englisch'} ${icon('swap')} ${rev ? 'Englisch' : 'Deutsch'}`;
    dirBtn.dataset.tip = 'Richtung tauschen';
    const hb = card.querySelector('[data-hide]');
    hb.innerHTML = icon(hide ? 'eye-off' : 'eye');
    hb.dataset.tip = hide ? `${rev ? 'Englisch' : 'Deutsch'} zeigen` : `${rev ? 'Englisch' : 'Deutsch'} verdecken`;
    hb.classList.toggle('on', hide);
    const key = w => (rev ? w.de : w.en).replace(/^(to|a|an|the|der|die|das|ein|eine|sich)\s+/i, '');
    const sorted = [...list].sort((x, y) => key(x).localeCompare(key(y), 'de', { sensitivity: 'base' }));
    card.querySelector('[data-list]').innerHTML = list.length ? `<p class="wl-count">${list.length} ${list.length === 1 ? 'Wort' : 'Wörter'}</p><ul class="wl-list">
      ${sorted.map(w => {
        const a = rev ? w.de : w.en, b = rev ? w.en : w.de;
        return `<li><button class="wl-say" data-say="${esc(w.en)}" data-tip="Vorlesen">${icon('speaker')}</button>
          <span class="wl-a${rev ? '' : ' en'}">${rev ? esc(a) : enHtml(w)}</span>
          <span class="wl-b${hide && !offen.has(w.en) ? ' hid' : ''}${rev ? ' en' : ''}" ${hide ? `data-reveal="${esc(w.en)}"` : ''}>${rev ? enHtml(w) : esc(b)}</span>
          ${dots(store.box(w.en), w.en)}
          <button class="wl-del" data-del="${esc(w.en)}" data-tip="Entfernen">${icon('x')}</button></li>`;
      }).join('')}</ul>`
      : `<p class="empty">Noch leer. ${matchMedia('(pointer:coarse)').matches ? 'Halte in einem englischen Text ein Wort gedrückt – es landet dann hier.' : 'Klicke in einem englischen Text mit der rechten Maustaste auf ein Wort – es landet dann hier.'}</p>`;
  };
  draw();
  const en = card.querySelector('[data-en]'), de = card.querySelector('[data-de]');
  // Übersetzung nur vorschlagen (grau im Feld), damit eigenes Tippen sie nicht verdoppelt
  const vorschlag = t => { de.dataset.vorschlag = t; de.placeholder = t || 'Deutsch'; };
  en.addEventListener('change', () => { const w = en.value.trim(); vorschlag((w && translate(w)?.de) || ''); });
  card.addEventListener('click', e => {
    if(e.target.closest('[data-add]')){
      const deutsch = de.value.trim() || de.dataset.vorschlag;
      if(!en.value.trim()) return en.focus();
      if(!deutsch) return de.focus();
      store.addDict(en.value.trim().toLowerCase(), deutsch);
      if(!store.addWord(en.value.trim(), deutsch, 'selbst eingetragen')) toast('Steht schon in der Liste');
      en.value = de.value = ''; vorschlag(''); en.focus(); draw();
    }
    const d = e.target.closest('[data-del]'); if(d){ store.removeWord(d.dataset.del); draw(); }
    const bx = e.target.closest('[data-box]');
    if(bx){ const wrap = bx.closest('.wl-box'), n = +bx.dataset.box; store.setBox(wrap.dataset.word, n);
      wrap.querySelectorAll('[data-box]').forEach(b => b.classList.toggle('on', +b.dataset.box <= n)); wrap.querySelector('b').textContent = n; wrap.setAttribute('aria-label', `Fach ${n} von 5`); }
    const s = e.target.closest('[data-say]'); if(s) tts.speak(s.dataset.say, 0.9);
    const r = e.target.closest('[data-reveal]'); if(r){ r.classList.toggle('hid') ? offen.delete(r.dataset.reveal) : offen.add(r.dataset.reveal); }
    if(e.target.closest('[data-hide]')){ hide = !hide; offen.clear(); draw(); }
    if(e.target.closest('[data-dir]')){ store.set('wlDir', deFirst() ? 'en' : 'de'); offen.clear(); draw(); }
    if(e.target.closest('[data-clear]') && store.words().length) fragen('Wirklich alle Wörter löschen?', 'Löschen').then(ja => { if(ja){ store.clearWords(); draw(); } });
    if(e.target.closest('[data-csv]')){
      const rows = [['Englisch', 'Deutsch', 'Simple Past', 'Past Participle'], ...store.words().map(w => [w.en, w.de, w.forms?.past || '', w.forms?.pp || ''])];
      const csv = rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(';')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' })); a.download = 'wortliste.csv'; a.click();
    }
  });
  en.addEventListener('keydown', e => { if(e.key === 'Enter') de.focus(); });
  de.addEventListener('keydown', e => { if(e.key === 'Enter') card.querySelector('[data-add]').click(); });
  // beim Überfahren zeigt die Zahl das Fach, das ein Klick setzen würde
  card.addEventListener('mouseover', e => { const bx = e.target.closest('[data-box]'); if(bx) bx.parentElement.querySelector('b').textContent = bx.dataset.box; });
  card.addEventListener('mouseout', e => { const w = e.target.closest('.wl-box'); if(w && !w.contains(e.relatedTarget)) w.querySelector('b').textContent = store.box(w.dataset.word); });
}

// ------------------------------------------------------------------ Lernpfad: alle Inhalte einer Klasse in sinnvoller Reihenfolge
// Feste Reihenfolge je Klasse aus data/lernpfad.json (Etappen nach Themenfeld); fehlt eine Klasse dort, wird automatisch verteilt.
const KAT = [
  ['G', 'Grammatik', e => e.tab === 'grammatik' && e.type === 'topic'],
  ['W', 'Wortschatz', e => e.tab === 'wortschatz' && e.type !== 'guide'],
  ['L', 'Lesen', e => e.tab === 'lesen' && e.type !== 'guide'],
  ['H', 'Hören', e => e.tab === 'hoeren' && e.type !== 'guide'],
  ['S', 'Schreiben', e => e.tab === 'schreiben' && e.type !== 'guide']
];
const ART = { grammatik: ['G', 'Grammatik'], wortschatz: ['W', 'Wortschatz'], lesen: ['L', 'Lesen'], hoeren: ['H', 'Hören'], schreiben: ['S', 'Schreiben'], training: ['T', 'Training'] };
const PRE = { diktat: 'Diktat', aussprache: 'Aussprache', dialoge: 'Dialog', mediation: 'Sprachmittlung', uebersetzen: 'Übersetzen', literatur: 'Literatur', lerntechniken: 'Lerntechnik', werkstatt: '' };
const label = e => { const [a, b] = e.title.split(' – '), pre = PRE[e.area];
  if(pre && b && a.trim() === pre) return `<small class="lp-pre">${pre}</small> ${esc(b)}`;
  return `${pre ? `<small class="lp-pre">${pre}</small> ` : ''}${esc(a)}`; };
const PRUEF = [['training/pruefung/mc', 'Grammatik-Prüfung'], ['training/pruefung/wortschatz', 'Wortschatz-Prüfung'], ['training/pruefung/klassenarbeit', 'Klassenarbeit']];
const wdhId = (grade, i) => `lernpfad/${grade}/wdh/${i + 1}`;

function autoStages(grade){
  const pools = KAT.map(([k, name, f]) => entries.filter(e => (e.grade === grade) && f(e)));
  const stages = [];
  const n = Math.max(pools[0].length, Math.ceil(pools.reduce((a, p) => a + p.length, 0) / 4), 1);
  for(let i = 0; i < n; i++) stages.push({ titel: '', list: [] });
  const texts = []; for(let i = 0; i < Math.max(pools[2].length, pools[3].length); i++){ if(pools[2][i]) texts.push(pools[2][i]); if(pools[3][i]) texts.push(pools[3][i]); }
  [pools[0], pools[1], texts, pools[4]].forEach(p => p.forEach((e, i) => stages[Math.min(n - 1, Math.floor(i * n / p.length))].list.push(e)));
  return stages.filter(s => s.list.length);
}
async function stagesFor(grade){
  const plan = await load('lernpfad.json').catch(() => null);
  const own = plan && plan[grade];
  if(!own) return autoStages(grade);
  return own.map(s => ({ titel: s.titel, list: s.eintraege.map(entryByKey).filter(Boolean) }));
}
// Stoff einer Etappe für die Wiederholung: Grammatikthemen und Themenwortschatz
const reviewKeys = s => s.list.filter(e => e.type === 'topic' && e.tab === 'grammatik' || e.type === 'vocab').map(e => e.key);

export async function learnPathView(main, g, sub, nr){
  renderSidebar(null);
  const grade = +g || store.settings().klasse || 5;
  const stages = await stagesFor(grade);
  if(sub === 'wiederholung'){
    const i = +nr - 1, s = stages[i];
    if(!s){ location.replace(`#/lernpfad/${grade}`); return; }
    const { reviewView } = await import('./exam.js');
    return reviewView(main, { keys: reviewKeys(s), id: wdhId(grade, i), title: `Wiederholung${s.titel ? ` – ${s.titel}` : ` – Etappe ${i + 1}`}`,
      back: `<a class="lp-back" href="#/lernpfad/${grade}"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg><span>Lernpfad <small>Klasse ${grade}</small></span></a>` });
  }
  // Einträge mit Art, Link und Erledigt-Zustand
  const item = e => ({ e, k: ART[e.tab][0], name: ART[e.tab][1], href: href(e),
    prog: () => e.n ? Math.min(1, store.share([e])) : 0, done: () => store.prefixDone(e.key) || (e.n ? store.share([e]) >= 1 : false) });
  const blocks = stages.map((s, i) => {
    const its = s.list.map(item);
    if(reviewKeys(s).length) its.push({ k: 'R', name: 'Rückblick', href: `#/lernpfad/${grade}/wiederholung/${i + 1}`, text: 'Kurz wiederholen', prog: () => 0, done: () => store.isDone(wdhId(grade, i)) });
    return { titel: s.titel, its };
  });
  blocks.push({ titel: 'Abschluss', abschluss: true, its: PRUEF.map(([key, text]) => ({ k: 'P', name: 'Prüfung', href: '#/' + key, text: `${text} <small class="lp-pre">bis Klasse ${grade}</small>`, exam: true,
    prog: () => 0, done: () => store.isDone(`${key}/klasse-${grade}`) })) });
  const all = blocks.flatMap(b => b.its);
  const nextIt = all.find(it => !it.done());
  const total = all.length ? Math.round(all.reduce((a, it) => a + (it.done() ? 1 : it.prog()), 0) / all.length * 100) : 0;
  const text = it => it.text || label(it.e);
  const kurz = it => it.e ? esc(it.e.title.split(' – ')[0]) : it.text.replace(/<small.*$/, '');
  main.innerHTML = pageHead({ title: `Lernpfad Klasse ${grade}`, meta: `${stages.length} Etappen · ${all.length} Schritte` });
  const box = el(`<div class="lp">
    <div class="lp-top"><div class="gen-levels">${[5, 6, 7, 8, 9, 10, 11, 12].map(k => `<a class="chip-btn${k === grade ? ' on' : ''}" href="#/lernpfad/${k}">${k}</a>`).join('')}</div>
      <span class="stat-bar lp-bar"><i style="width:${total}%"></i></span><b class="lp-pct">${total} %</b>
      ${nextIt ? `<a class="btn red" href="${nextIt.href}"${nextIt.exam ? ' data-exam' : ''}>${icon('play')} Weiter: ${kurz(nextIt)}</a>` : '<span class="lp-done">Alles geschafft!</span>'}</div>
    <div class="lp-grid">${blocks.map((b, i) => {
      const d = b.its.filter(it => it.done()).length;
      return `<section class="card lp-stage${d === b.its.length ? ' complete collapsed' : ''}${b.abschluss ? ' lp-end' : ''}"><div class="ex-head"><h3>${b.abschluss ? 'Abschluss' : `<small class="lp-nr">Etappe ${i + 1}</small>${esc(b.titel || '')}`}</h3><span class="score">${d} / ${b.its.length}</span></div>
        <ul>${b.its.map(it => `<li class="${it.done() ? 'ok' : ''}${it === nextIt ? ' next' : ''}"><span class="lp-k k${it.k}">${it.name}</span>
          <a href="${it.href}"${it.exam ? ' data-exam' : ''}>${text(it)}</a>
          ${it.done() ? `<svg class="done"><use href="#i-check"/></svg>` : it.prog() > 0 ? `<small>${Math.round(it.prog() * 100)} %</small>` : ''}</li>`).join('')}</ul></section>`;
    }).join('')}</div></div>`);
  // Prüfungen aus dem Lernpfad: Stoff bis zu dieser Klasse vorwählen
  box.addEventListener('click', e => {
    if(e.target.closest('[data-exam]')) store.set('examGrade', grade);
    // fertige Etappen sind zugeklappt – Klick auf den Kopf klappt sie auf
    const h = e.target.closest('.lp-stage.complete > .ex-head'); if(h) h.parentElement.classList.toggle('collapsed');
  });
  main.append(box);
}

// ------------------------------------------------------------------ Vokabeltest mit der eigenen Wortliste
export function vocabTestView(main){
  renderSidebar(null);
  main.innerHTML = pageHead({ title: 'Vokabeltest', meta: 'Aus deiner Wortliste' });
  const words = store.words();
  if(!words.length){ main.append(el(`<section class="card"><p class="empty">Deine Wortliste ist noch leer.</p></section>`)); return; }
  const test = vocabTest(words, { title: `${words.length} ${words.length === 1 ? 'Wort' : 'Wörter'}`, leitner: true });
  main.append(test);
  // erst jetzt im Dokument; am Handy nicht, sonst klappt sofort die Tastatur auf
  if(matchMedia('(pointer:fine)').matches) test.querySelector('.vt-in').focus({ preventScroll: true });
}

// ------------------------------------------------------------------ Unregelmäßige Formen der Verben aus der Wortliste üben
export function verbFormsView(main){
  renderSidebar(null);
  const words = store.words().filter(w => w.forms);
  main.innerHTML = pageHead({ title: 'Verbformen üben', meta: 'Unregelmäßige Verben aus deiner Wortliste' });
  if(!words.length){ main.append(el(`<section class="card"><p class="empty">Noch keine unregelmäßigen Verben in deiner Wortliste. Verben, die du in einer Blitzrunde falsch hast, landen automatisch hier.</p></section>`)); return; }
  main.append(formsTest(words, { title: `${words.length} ${words.length === 1 ? 'Verb' : 'Verben'}` }));
}

// ------------------------------------------------------------------ Karteikarten (Leitner-System)
export async function flashcardsView(main, unitPath){
  renderSidebar(null);
  let words, title = 'Karteikarten', meta = 'Aus deiner Wortliste · Fach 1 kommt am häufigsten dran';
  if(unitPath){
    const e = entries.find(x => x.key === `wortschatz/${unitPath}`) || entries.find(x => x.key === `lesen/${unitPath}` || x.key === `hoeren/${unitPath}`);
    if(e){ const d = await load(e.file); words = d.words || d.keywords; title = d.title; meta = d.words ? 'Karteikarten · Themenwortschatz' : 'Karteikarten · Schlüsselwörter zum Text'; }
  }
  if(!words) words = store.words();
  main.innerHTML = pageHead({ title, meta });
  if(!words.length){
    main.append(el(`<section class="card"><p class="empty">Deine Wortliste ist noch leer. Halte in einem Text ein Wort gedrückt (am Computer: Rechtsklick) oder übe einen <a href="#/wortschatz/themen">Themenwortschatz</a>.</p></section>`));
    return;
  }
  let reverse = !unitPath && store.settings().wlDir === 'de';
  // niedrige Fächer zuerst, innerhalb gemischt
  const deck = () => { const byBox = {}; words.forEach(w => (byBox[store.box(w.en)] ||= []).push(w)); return Object.keys(byBox).sort().flatMap(b => shuffle(byBox[b])); };
  let cards = deck(), pos = 0, known = 0, again = 0;
  const card = el(`<section class="card"></section>`);
  main.append(card);
  const draw = () => {
    const boxes = [1, 2, 3, 4, 5].map(b => `<div class="box"><b>${words.filter(w => store.box(w.en) === b).length}</b>Fach ${b}</div>`).join('');
    if(pos >= cards.length){
      card.innerHTML = `<div style="text-align:center;padding:20px 0"><h3 style="font-size:26px">Runde geschafft</h3>
        <p class="instruction" style="margin:8px 0 16px">Gewusst: ${known} · Nochmal: ${again}</p>
        <button class="btn" data-new>Neue Runde</button></div><div class="boxes">${boxes}</div>`;
      return;
    }
    const w = cards[pos];
    const fm = w.forms ? `<small class="flash-forms">${esc(w.en)} – ${esc(w.forms.past)} – ${esc(w.forms.pp)}</small>` : '';
    const front = reverse ? w.de : w.en, back = reverse ? w.en : w.de;
    card.innerHTML = `<div class="toolbar" style="justify-content:space-between"><span class="instruction" style="margin:0">Karte ${pos + 1} von ${cards.length} · Fach ${store.box(w.en)}</span>
        <span style="display:flex;gap:8px"><button class="icon-btn" data-say title="Vorlesen">${icon('speaker')}</button><button class="btn ghost small" data-dir>${reverse ? 'Deutsch' : 'Englisch'} ${icon('swap')} ${reverse ? 'Englisch' : 'Deutsch'}</button></span></div>
      <div class="flash"><div class="flash-inner"><div class="flash-face">${esc(front)}</div><div class="flash-face flash-back">${esc(back)}${fm}</div></div></div>
      <div class="flash-actions" hidden><button class="btn ghost" data-k="0">Nochmal</button><button class="btn" data-k="1">${icon('check')} Gewusst</button></div>
      <p class="instruction" style="text-align:center;margin:10px 0 0" data-tipline>Karte antippen oder Leertaste zum Umdrehen</p>
      <div class="boxes">${boxes}</div>`;
  };
  const flip = () => { const f = card.querySelector('.flash'); if(!f) return; f.classList.toggle('flipped'); card.querySelector('.flash-actions').hidden = !f.classList.contains('flipped'); card.querySelector('[data-tipline]').hidden = f.classList.contains('flipped'); };
  const answer = ok => { const w = cards[pos]; const b = store.box(w.en); store.setBox(w.en, ok ? Math.min(5, b + 1) : 1); ok ? known++ : again++; pos++; draw(); };
  card.addEventListener('click', e => {
    if(e.target.closest('.flash')) flip();
    const k = e.target.closest('[data-k]'); if(k) answer(k.dataset.k === '1');
    if(e.target.closest('[data-new]')){ cards = deck(); pos = known = again = 0; draw(); }
    if(e.target.closest('[data-dir]')){ reverse = !reverse; if(!unitPath) store.set('wlDir', reverse ? 'de' : 'en'); draw(); }
    if(e.target.closest('[data-say]')) tts.speak(cards[pos].en);
  });
  const keys = e => {
    if(!card.isConnected){ document.removeEventListener('keydown', keys); return; }
    if(e.target.matches('input,textarea')) return;
    if(e.key === ' ' && e.target.closest?.('button,a')) return;   // Leertaste drückt den Knopf
    if(e.key === ' '){ e.preventDefault(); flip(); }
    if(!card.querySelector('.flash-actions')?.hidden){ if(e.key === '1') answer(false); if(e.key === '2') answer(true); }
  };
  document.addEventListener('keydown', keys);
  draw();
}

// ------------------------------------------------------------------ Fortschritt
export function statsView(main){
  renderSidebar(null);
  main.innerHTML = pageHead({ title: 'Mein Fortschritt', meta: 'Balken = erledigte Übungen · Häkchen, wenn eine Übung einmal komplett richtig war' });
  let all = 0, done = 0;
  const grid = el(`<div class="stats"></div>`);
  manifest.tabs.forEach(tab => {
    const rows = tab.areas.map(a => {
      const list = entries.filter(e => e.tab === tab.id && e.area === a.id && e.n);
      if(!list.length) return '';
      const d = list.filter(e => store.prefixDone(e.key)).length;
      all += list.length; done += d;
      const pct = Math.round(store.share(list) * 100);
      return `<a class="stat-row" href="#/${tab.id}/${a.id}" style="text-decoration:none"><span>${esc(a.title)}</span><span class="stat-bar"><i style="width:${pct}%"></i></span><span class="num">${d}/${list.length}</span></a>`;
    }).join('');
    grid.append(el(`<section class="card"><div class="ex-head"><h3>${esc(tab.title)}</h3></div>${rows}</section>`));
  });
  // Tagesmix zählt mit: gelöste Aufgaben (bester Stand je Übung) und geschaffte Tage
  const prog = store.progressAll(), keys = Object.keys(prog);
  const geloest = keys.reduce((a, k) => a + (prog[k].best || 0), 0);
  const mixKeys = keys.filter(k => k.startsWith('tagesmix/'));
  const mixGeloest = mixKeys.reduce((a, k) => a + (prog[k].best || 0), 0);
  const tage = [...new Set(mixKeys.map(k => k.split('/')[1]))].filter(dayDone);
  const seit30 = tage.filter(t => (Date.now() - new Date(t)) / 864e5 < 30).length;
  const serie = streak();
  const tr = grid.querySelectorAll('section.card')[[...manifest.tabs].findIndex(t => t.id === 'training')];
  tr?.querySelector('.ex-head')?.insertAdjacentHTML('afterend', `<a class="stat-row" href="#/training/wiederholen/tagesmix" style="text-decoration:none"><span>Tagesmix</span><span class="stat-bar"><i style="width:${Math.round(seit30 / 30 * 100)}%"></i></span><span class="num">${tage.length} ${tage.length === 1 ? 'Tag' : 'Tage'}</span></a>`);
  main.append(el(`<div class="stat-tiles">
    <div class="stat-tile"><b>${geloest}</b><span>Aufgaben richtig gelöst</span><small>davon ${mixGeloest} im Tagesmix</small></div>
    <div class="stat-tile"><b>${tage.length}</b><span>${tage.length === 1 ? 'Tag' : 'Tage'} Tagesmix geschafft</span><small>${serie ? `Serie: ${serie} ${serie === 1 ? 'Tag' : 'Tage'}` : 'ab 80 % richtig in allen drei Teilen'}</small></div>
    <div class="stat-tile"><b>${store.words().length}</b><span>Wörter in der Wortliste</span><small>${(n => `${n} ${n === 1 ? 'offener Fehler' : 'offene Fehler'}`)(store.mistakes().length)}</small></div>
  </div>`));
  const pct = Math.round(store.share(entries) * 100);
  main.append(el(`<section class="card"><div class="stat-row" style="grid-template-columns:1fr 2fr 70px;font-size:18px"><b>Insgesamt</b><span class="stat-bar" style="height:12px"><i style="width:${pct}%"></i></span><span class="num" style="font-size:16px">${pct} %</span></div>
    <p class="instruction" style="margin:6px 0 0">${done} von ${all} Einträgen vollständig erledigt · ${store.words().length} Wörter in der Wortliste</p></section>`), grid);
  // Blitzrunden: wie oft gespielt, richtig/falsch, Serien
  const blitz = store.blitzAll(), played = entries.filter(e => e.format === 'speed' && (blitz[`${e.key}/0`] || []).length);
  if(played.length){
    const d = t => new Date(t).toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short' });
    main.append(el(`<section class="card bz-stats"><div class="ex-head"><h3>Blitzrunden</h3></div>
      <div class="bz-table"><div class="bz-row bz-hd"><span></span><span>Runden</span><span>Richtig</span><span>Falsch</span><span>Quote</span><span>Rekord</span><span>Beste Serie</span><span>Zuletzt</span></div>
      ${played.map(e => { const r = blitz[`${e.key}/0`], ok = r.reduce((a, x) => a + x.ok, 0), bad = r.reduce((a, x) => a + x.bad, 0);
        return `<a class="bz-row" href="${href(e)}"><b>${esc(e.title.split(' – ')[0])}</b><span data-l="Runden">${r.length}</span><span data-l="Richtig" class="ok">${ok}</span><span data-l="Falsch" class="bad">${bad}</span>
          <span data-l="Quote">${ok + bad ? Math.round(ok / (ok + bad) * 100) : 0} %</span><span data-l="Rekord">${Math.max(...r.map(x => x.ok))}</span><span data-l="Beste Serie">${Math.max(...r.map(x => x.streak || 0))}</span><span data-l="Zuletzt">${d(r[r.length - 1].t)}</span></a>`; }).join('')}</div></section>`));
  }
}

// ------------------------------------------------------------------ Meine Fehler
// Falsch beantwortete Sätze und Fragen aus allen Übungen. Richtig gelöst → verschwindet aus der Liste.
export function mistakesView(entry, main){
  sidebarFor(entry, null);
  const daily = entries.find(e => e.type === 'daily');
  if(daily) renderRail([{ href: href(daily), icon: 'play', tip: 'Tagesmix' }, { href: href(entry), icon: 'reset', tip: 'Meine Fehler', active: true, badge: store.mistakes().length || '' }]);
  const list = store.mistakes();
  const sents = list.filter(m => m.f === 's'), mcs = list.filter(m => m.f === 'm');
  main.innerHTML = pageHead({ title: 'Meine Fehler', meta: list.length ? `${list.length} offen · richtig gelöst verschwinden sie` : '' });
  if(!list.length){
    main.append(el(`<section class="card"><p style="margin:0">Keine offenen Fehler. Alles, was du in Übungen falsch beantwortest, landet hier zum Wiederholen.</p></section>`));
    return;
  }
  const onItem = (it, ok) => { if(ok){ const k = keyOf(it.sentence ? 's' : 'm', it); list.filter(m => keyOf(m.f, m.it) === k).forEach(m => store.removeMistake(m.k)); } };
  if(sents.length){
    const pick = shuffle(sents).slice(0, 10);
    main.append(renderSet('sentences', { items: pick.map(m => ({ ...m.it, _src: m.src })) }, { thema: true, title: `Lückensätze (${Math.min(10, sents.length)} von ${sents.length})`, noMistakes: true, onItem }));
  }
  if(mcs.length){
    const pick = shuffle(mcs).slice(0, 10);
    main.append(renderSet('mc', { items: pick.map(m => ({ ...m.it, _src: m.src })) }, { thema: true, title: `Multiple Choice (${Math.min(10, mcs.length)} von ${mcs.length})`, noMistakes: true, onItem }));
  }
  const bar = el(`<div style="display:flex;gap:10px"><button class="btn" data-next>${icon('reset')} Neue Runde</button><button class="btn ghost" data-clear>${icon('trash')} Liste leeren</button></div>`);
  // über den Router neu zeichnen, damit Zurück-Knopf und Zähler stimmen
  const neu = () => { history.replaceState(null, ''); window.dispatchEvent(new HashChangeEvent('hashchange')); window.scrollTo(0, 0); };
  bar.querySelector('[data-next]').onclick = neu;
  bar.querySelector('[data-clear]').onclick = () => { fragen('Alle gemerkten Fehler löschen?', 'Löschen').then(ja => { if(ja){ store.clearMistakes(); neu(); } }); };
  main.append(bar);
}
