// Prüfungen: zufällige Aufgaben aus Grammatik oder Wortschatz bis zur gewählten Klasse, mit Zeitlimit
import { el, esc, icon, shuffle, words } from '../util.js';
import { load, entries } from '../data.js';
import { store } from '../store.js';
import { same, splitBlanks, blanksOf } from '../check.js';
import { inputWidth } from '../ex/card.js';
import { shuffleOptions } from '../ex/choice.js';
import { pageHead, sidebarFor, setTotals } from './common.js';
import { fragen as frage } from '../shell.js';
import { note } from '../mistakes.js';
import { meldePruefung } from '../melden.js';

const CONF = {
  mc:   { n: 20, min: 12, label: 'Grammatik-Prüfung', text: '20 Multiple-Choice-Fragen aus allen Themen · 12 Minuten' },
  type: { n: 15, min: 15, label: 'Profi-Prüfung', text: '15 Sätze aus den Stufen „Schwer“ und „Profi“ selbst ausfüllen · 15 Minuten' },
  vocab: { n: 20, min: 10, label: 'Wortschatz-Prüfung', text: '20 Wörter von Deutsch nach Englisch · 10 Minuten' }
};
let timer = null;
const uhr = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// Laufende Prüfung bleibt für diese Seite erhalten (Reiter, Zurück, Neuladen); die Zeit läuft echt weiter
const merkKey = () => 'lae.pruefung:' + location.hash;
const gemerkt = () => { try { return JSON.parse(sessionStorage.getItem(merkKey())); } catch { return null; } };
const merke = s => { try { sessionStorage.setItem(merkKey(), JSON.stringify(s)); } catch { /* voll */ } };
const vergiss = () => { try { sessionStorage.removeItem(merkKey()); } catch { /* egal */ } };

// Vokabel → Lückenaufgabe; alle Schreibweisen zählen, Zusätze in Klammern sind freiwillig
function vokAufgabe(w, tag){
  const alts = w.en.replace(/\([^)]*\)/g, ' ').split(/\s*[\/;,]\s*/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean)
    .flatMap(x => [x, x.replace(/^to /, '')]);
  if(alts.some(x => x.toLowerCase() === w.de.toLowerCase())) return null;   // „Hobby → hobby“ wäre geschenkt
  return { sentence: `${w.de}${w.hint ? ` (${w.hint})` : ''} → ___`, answers: [w.en, ...alts], ...tag, vocab: true };
}
// gleiche deutsche Bedeutung in mehreren Wörtern („sich kümmern um“): jede Lösung zählt
function zusammen(list){
  const de = new Map();
  return list.filter(it => {
    if(!it.vocab) return true;
    const alt = de.get(it.sentence);
    if(alt) alt.answers.push(...it.answers); else de.set(it.sentence, it);
    return !alt;
  });
}

async function pool(mode, grade){
  const list = entries.filter(e => (mode === 'vocab' ? e.type === 'vocab' : e.type === 'topic') && (e.grade || 5) <= grade);
  const files = await Promise.all(list.map(t => load(t.file).then(d => ({ t, d })).catch(() => null)));
  const out = [];
  files.filter(Boolean).forEach(({ t, d }) => {
    const tag = { from: t.title, src: t.key };
    if(mode === 'mc') (d.multipleChoice || []).forEach(s => s.items.forEach(it => out.push({ ...it, ...tag })));
    else if(mode === 'vocab') d.words.forEach(w => { const it = vokAufgabe(w, tag); if(it) out.push(it); });
    else ['schwer', 'profi'].forEach(lv => (d.exercises?.[lv] || []).forEach(set => set.forEach(it => out.push({ ...it, ...tag }))));
  });
  // keine doppelten Fragen
  const seen = new Set();
  return shuffle(zusammen(out)).filter(it => { const k = it.question || it.sentence; if(seen.has(k)) return false; seen.add(k); return true; });
}

export async function examView(entry, main){
  clearInterval(timer);
  if(entry.mode === 'klassenarbeit') return classTestView(entry, main);
  const conf = CONF[entry.mode];
  const id = `${entry.key}/bestanden`;
  setTotals(entry.key, [id]);
  sidebarFor(entry, null);
  const lauf = gemerkt();
  if(lauf) return run(entry, main, lauf);
  const r = store.result(id);
  main.innerHTML = pageHead({ title: conf.label, meta: conf.text });
  const start = el(`<section class="card"><p style="margin:0 0 14px">Die Aufgaben werden jedes Mal neu gemischt. Bestanden ist die Prüfung ab 80 %.</p>
    ${r && r.total ? `<p class="instruction" style="margin:0 0 14px">Bisher bestes Ergebnis: <b>${r.best} / ${r.total}</b></p>` : ''}
    <div class="exam-opts"><label for="exam-grade">Stoff bis</label>
      <select id="exam-grade" class="field" style="width:auto;padding:6px 10px">${[5, 6, 7, 8, 9, 10, 11, 12].map(g => `<option value="${g}" ${g === (store.settings().examGrade || store.settings().klasse || 12) ? 'selected' : ''}>Klasse ${g}</option>`).join('')}</select></div>
    <button class="btn red" data-start>Prüfung starten</button></section>`);
  main.append(start);
  start.querySelector('select').addEventListener('change', e => store.set('examGrade', +e.target.value));
  const knopf = start.querySelector('[data-start]');
  knopf.addEventListener('click', async () => {
    knopf.disabled = true;
    const grade = +start.querySelector('select').value;
    const items = (await pool(entry.mode, grade)).slice(0, conf.n).map(it => entry.mode === 'mc' ? shuffleOptions(it) : it);
    if(!start.isConnected) return;   // inzwischen woanders
    run(entry, main, { art: 'pruefung', items, id, ende: Date.now() + conf.min * 60000, title: conf.label, meta: conf.text, gradeId: `${entry.key}/klasse-${grade}` });
  });
}

// Eine laufende Prüfung anzeigen (neu oder wiederhergestellt).
// lauf: {art: 'pruefung'|'ka'|'review', items, id, ende (0 = ohne Zeitlimit), title, meta, gradeId, back, antworten}
function run(entry, main, lauf, neu){
  clearInterval(timer);
  const { items, id } = lauf;
  const liste = lauf.art !== 'pruefung';   // gemischte Liste: Auswahl und Lücken nebeneinander
  let submitted = false, abgegeben = 0, gefragt = 0;
  main.innerHTML = pageHead({ title: lauf.title, meta: lauf.meta });
  if(lauf.back) main.prepend(el(lauf.back));
  const bar = el(`<div class="exam-bar" data-run><span class="time"></span><button class="btn" data-submit>Abgeben</button><button class="btn ghost small" data-abbruch>Abbrechen</button><span class="result" style="font-weight:700"></span></div>`);
  const card = el(`<section class="card"></section>`);
  main.append(bar, card);
  const width = inputWidth(items.filter(it => !it.options).flatMap(it => blanksOf(it).map(a => a[0])));   // gleiche Breite für alle Lücken
  const feld = b => `<input class="blank" data-b="${b}" style="width:${width}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  const luecken = it => splitBlanks(it.sentence).map((p, b, arr) => words(p) + (b < arr.length - 1 ? feld(b) : '')).join('');
  const von = it => liste ? ` <small class="ka-from">${esc(it.from)}</small>` : '';
  const html = items.map((it, i) => it.options
    ? `<div class="mc-q${liste ? ' ka-q' : ''}" data-i="${i}"><p><span class="qn">${i + 1}</span><span>${words(it.question)}${von(it)}</span></p>
      <div class="opts">${it.options.map((o, k) => `<button class="opt" data-o="${k}">${esc(o)}</button>`).join('')}</div></div>`
    : liste ? `<div class="ka-q ka-type" data-i="${i}"><div>${i + 1}. ${luecken(it)}${von(it)}</div></div>`
    : `<div class="item" data-i="${i}"><div>${luecken(it)}<small style="color:var(--faint);margin-left:8px">${esc(it.from)}</small></div></div>`).join('');
  card.innerHTML = `<div class="${liste ? 'ka-list' : items[0]?.options ? 'mc-list' : 'items single'}">${html}</div>`;
  const fragen = () => [...card.querySelectorAll('[data-i]')];
  const felder = () => [...card.querySelectorAll('input.blank')];

  // Eingaben wiederherstellen und laufend merken
  fragen().forEach((q, i) => {
    const a = lauf.antworten?.[i]; if(a == null) return;
    if(items[i].options) q.querySelector(`.opt[data-o="${a}"]`)?.classList.add('sel');
    else q.querySelectorAll('input.blank').forEach((x, b) => { x.value = a[b] || ''; });
  });
  const sichern = () => { if(submitted) return;
    lauf.antworten = fragen().map((q, i) => items[i].options ? q.querySelector('.opt.sel')?.dataset.o ?? null : [...q.querySelectorAll('input.blank')].map(x => x.value));
    merke(lauf); };
  sichern();
  card.addEventListener('input', sichern);
  card.addEventListener('click', e => { const b = e.target.closest('.opt'); if(!b || submitted) return;
    b.parentElement.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b)); sichern(); });
  // Enter springt zur nächsten Lücke (abgegeben wird nur mit dem Knopf)
  card.addEventListener('keydown', e => {
    if(e.key !== 'Enter' || !e.target.matches('input.blank')) return;
    e.preventDefault(); const f = felder(); f[f.indexOf(e.target) + 1]?.focus();
  });

  const time = bar.querySelector('.time'), res = bar.querySelector('.result');
  const btn = bar.querySelector('[data-submit]'), weg = bar.querySelector('[data-abbruch]');
  const rest = () => Math.max(0, Math.ceil((lauf.ende - Date.now()) / 1000));
  if(lauf.ende){
    const tick = () => { time.textContent = uhr(rest()); if(!rest()) submit(true); };
    const t = setInterval(() => { if(!bar.isConnected || submitted) return clearInterval(t); tick(); }, 1000);
    timer = t;
    const wach = () => { if(!bar.isConnected || submitted) return document.removeEventListener('visibilitychange', wach); tick(); };
    document.addEventListener('visibilitychange', wach);
    time.textContent = uhr(rest());
  }
  const offen = () => fragen().filter((q, i) => items[i].options ? !q.querySelector('.opt.sel') : [...q.querySelectorAll('input.blank')].some(x => !x.value.trim())).length;

  function frageZu(){ bar.querySelector('.exam-frage')?.remove(); btn.hidden = weg.hidden = false; }
  // Rückfrage direkt in der Leiste, wenn noch Aufgaben offen sind
  function abgeben(){
    const n = offen();
    if(!n) return submit();
    btn.hidden = weg.hidden = true; gefragt = Date.now();
    bar.append(el(`<span class="exam-frage"><b>${n === 1 ? '1 Aufgabe offen' : `${n} Aufgaben offen`} – trotzdem abgeben?</b>
      <button class="btn red small" data-ja>Abgeben</button><button class="btn ghost small" data-nein>Weitermachen</button></span>`));
  }
  function neueRunde(){
    if(lauf.art === 'review') return lauf.again();
    window.scrollTo(0, 0);
    if(lauf.art === 'ka') classTestView(entry, main); else examView(entry, main);
  }
  function abbrechen(){
    submitted = true; clearInterval(timer); vergiss();
    if(lauf.art === 'review') location.hash = lauf.zurueck;
    else neueRunde();
  }
  bar.addEventListener('click', async e => {
    const b = e.target.closest('button'); if(!b) return;
    if(b === btn){ if(!submitted) abgeben(); else if(e.detail < 2 && Date.now() - abgegeben > 800) neueRunde(); }
    else if(b === weg){
      if(!fragen().some(q => q.querySelector('.opt.sel') || [...q.querySelectorAll('input.blank')].some(x => x.value.trim()))) return abbrechen();
      if(await frage('Wirklich abbrechen? Deine Antworten gehen dabei verloren.', 'Abbrechen', 'Weitermachen') && bar.isConnected && !submitted) abbrechen();
    }
    else if(Date.now() - gefragt < 350) return;
    else if(b.hasAttribute('data-ja')){ frageZu(); submit(); }
    else frageZu();
  });

  function submit(zeit){
    if(submitted) return; submitted = true; abgegeben = Date.now(); clearInterval(timer); vergiss(); frageZu();
    delete bar.dataset.run; weg.remove();
    if(lauf.ende) time.textContent = uhr(rest());
    let c = 0; const falsch = [];
    fragen().forEach((q, i) => {
      const it = items[i];
      if(it.options){
        const pick = q.querySelector('.opt.sel'), k = pick ? +pick.dataset.o : -1;
        q.querySelectorAll('.opt').forEach(x => { const o = +x.dataset.o; x.disabled = true; if(o === it.correctIndex) x.classList.add('ok'); else if(o === k) x.classList.add('bad'); });
        if(k === it.correctIndex) c++;
        else falsch.push({ q: it.question, e: k < 0 ? 'keine Antwort' : it.options[k], r: it.options[it.correctIndex] });
        if(k >= 0) note({ src: it.src }, 'm', it, k === it.correctIndex);   // Unbeantwortetes ist kein Fehler
      } else {
        let good = true, getippt = false;
        q.querySelectorAll('input.blank').forEach(inp => {
          const alts = blanksOf(it)[+inp.dataset.b], ok = same(inp.value, alts);
          inp.classList.add(ok ? 'ok' : 'bad'); inp.disabled = true; good = good && ok; getippt = getippt || !!inp.value.trim();
          if(!ok){ const s = document.createElement('span'); s.className = 'solution'; s.textContent = alts[0]; inp.after(s); }
        });
        if(good) c++;
        else falsch.push({ q: it.sentence, e: getippt ? [...q.querySelectorAll('input.blank')].map(x => x.value.trim() || '–').join(' / ') : 'keine Antwort', r: blanksOf(it).map(a => a[0]).join(' / ') });
        if(!it.vocab && (good || getippt)) note({ src: it.src }, 's', it, good);
      }
    });
    const pct = Math.round(c / items.length * 100), note6 = NOTE(pct), passed = pct >= 80;
    store.save(id, c, items.length);
    meldePruefung({ art: lauf.art, titel: lauf.title, n: items.length, ok: c, falsch: [...falsch].sort((a, b) => (a.e === 'keine Antwort') - (b.e === 'keine Antwort')), themen: items.map(it => it.from) });
    const um = zeit ? '<span class="exam-um">Die Zeit ist um!</span> ' : '';
    if(lauf.art === 'ka'){
      if(note6 <= 2){ store.markDone(id); store.markDone(lauf.gradeId); }
      res.innerHTML = `${um}<span>${c} / ${items.length} Punkte (${pct} %) ·</span> <span class="ka-note n${note6}">Note ${note6}</span>`;
    } else {
      if(passed){ store.markDone(id); if(lauf.gradeId) store.markDone(lauf.gradeId); }
      const fazit = passed ? (lauf.art === 'review' ? 'geschafft!' : 'bestanden!') : (lauf.art === 'review' ? 'ab 80 % ist die Etappe abgeschlossen' : 'noch nicht bestanden');
      res.innerHTML = `${um}<span>${c} / ${items.length} richtig (${pct} %) – ${fazit}</span>`;
      res.style.color = passed ? 'var(--ok)' : 'var(--bad)';
    }
    btn.innerHTML = `${icon('reset')} ${lauf.art === 'ka' ? 'Neue Klassenarbeit' : lauf.art === 'review' ? 'Neue Runde' : 'Neue Prüfung'}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if(lauf.ende && !rest()) submit(true);
}

// ------------------------------------------------------------------ Klassenarbeit: Themen wählen, gemischte Aufgaben, Note
const NOTE = pct => pct >= 92 ? 1 : pct >= 81 ? 2 : pct >= 67 ? 3 : pct >= 50 ? 4 : pct >= 30 ? 5 : 6;

async function classTestView(entry, main){
  const id = `${entry.key}/bestanden`;
  setTotals(entry.key, [id]);
  sidebarFor(entry, null);
  const lauf = gemerkt();
  if(lauf) return run(entry, main, lauf);
  const st = store.settings();
  let grade = st.examGrade || st.klasse || 7;
  main.innerHTML = pageHead({ title: 'Klassenarbeit', meta: 'Themen auswählen · gemischte Aufgaben · mit Note' });
  const card = el(`<section class="card ka"></section>`);
  main.append(card);
  const group = (list, g) => list.filter(e => (e.grade || 5) === g);
  let anzahl = 25, mitZeit = true;
  const draw = () => {
    const gram = entries.filter(e => e.type === 'topic' && e.tab === 'grammatik' && (e.grade || 5) <= grade);
    const voc = entries.filter(e => e.type === 'vocab' && (e.grade || 5) <= grade);
    const block = (title, list) => {
      const grades = [...new Set(list.map(e => e.grade || 5))].sort((a, b) => b - a);
      return `<div class="ka-col"><h4>${title}</h4>${grades.map(g => `<details ${g === grade ? 'open' : ''}><summary>Klasse ${g} <small>${group(list, g).length}</small></summary>
        ${group(list, g).map(e => `<label class="ka-item"><input type="checkbox" value="${esc(e.key)}" ${g === grade ? 'checked' : ''}> ${esc(e.title.split(' – ')[0])}</label>`).join('')}</details>`).join('')}</div>`;
    };
    card.innerHTML = `<div class="ka-opts">
        <label>Klasse <select class="field" data-grade>${[5, 6, 7, 8, 9, 10, 11, 12].map(g => `<option value="${g}" ${g === grade ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
        <label>Aufgaben <select class="field" data-n>${[15, 25, 35].map(n => `<option ${n === anzahl ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="ka-check"><input type="checkbox" data-time ${mitZeit ? 'checked' : ''}> 45 Minuten</label>
        <span style="flex:1"></span><button class="btn red" data-start>Klassenarbeit starten</button></div>
      <div class="ka-grid">${block('Grammatik', gram)}${block('Wortschatz', voc)}</div>`;
  };
  draw();
  card.addEventListener('change', e => {
    if(e.target.matches('[data-n]')) anzahl = +e.target.value;
    if(e.target.matches('[data-time]')) mitZeit = e.target.checked;
    if(e.target.matches('[data-grade]')){ grade = +e.target.value; store.set('examGrade', grade); draw(); }
  });
  card.addEventListener('click', async e => {
    const knopf = e.target.closest('[data-start]');
    if(!knopf) return;
    const keys = [...card.querySelectorAll('.ka-item input:checked')].map(i => i.value);
    if(!keys.length){ toastMsg(card, 'Bitte mindestens ein Thema auswählen.'); return; }
    knopf.disabled = true;
    const items = await classPool(keys, anzahl);
    if(!card.isConnected) return;
    run(entry, main, { art: 'ka', items, id, ende: mitZeit ? Date.now() + 45 * 60000 : 0, gradeId: `${entry.key}/klasse-${grade}`,
      title: 'Klassenarbeit', meta: `${items.length} Aufgaben${mitZeit ? ' · 45 Minuten' : ''}` });
  });
}
function toastMsg(card, msg){ let p = card.querySelector('.ka-msg'); if(!p){ p = el('<p class="ka-msg"></p>'); card.prepend(p); } p.textContent = msg; }

async function classPool(keys, n){
  const list = entries.filter(e => keys.includes(e.key));
  const pools = await Promise.all(list.map(async t => {
    const d = await load(t.file).catch(() => null); if(!d) return [];
    const tag = { from: t.title.split(' – ')[0], src: t.key };
    const out = [];
    if(t.type === 'vocab') d.words.forEach(w => { const it = vokAufgabe(w, tag); if(it) out.push(it); });
    else {
      ['mittel', 'schwer'].forEach(lv => (d.exercises?.[lv] || []).forEach(set => set.forEach(it => out.push({ ...it, ...tag }))));
      (d.multipleChoice || []).forEach(s => s.items.forEach(it => out.push(shuffleOptions({ ...it, ...tag }))));
    }
    return shuffle(out);
  }));
  // gleichmäßig auf die Themen verteilen
  const out = [];
  for(let round = 0; out.length < n && pools.some(p => p.length > round); round++) pools.forEach(p => { if(p[round] && out.length < n) out.push(p[round]); });
  return zusammen(shuffle(out));
}

// ------------------------------------------------------------------ Wiederholung am Ende einer Lernpfad-Etappe
// Gemischte Aufgaben aus Grammatik und Wortschatz der Etappe, ohne Zeitlimit; ab 80 % gilt die Etappe als wiederholt.
export async function reviewView(main, { keys, id, title, back, n = 12 }){
  clearInterval(timer);
  const nochmal = () => { window.scrollTo(0, 0); reviewView(main, { keys, id, title, back, n }); };
  const zurueck = (back && back.match(/href="([^"]+)"/) || [])[1] || '#/lernpfad';
  const alt = gemerkt();
  if(alt) return run(null, main, { ...alt, again: nochmal });
  const items = await classPool(keys, n);
  if(!main.isConnected) return;
  if(!items.length){ main.innerHTML = pageHead({ title }); main.append(el(`<section class="card"><p class="empty">Zu dieser Etappe gibt es keine Wiederholungsaufgaben.</p></section>`)); return; }
  run(null, main, { art: 'review', items, id, ende: 0, title, back, zurueck, again: nochmal,
    meta: `${items.length} gemischte Aufgaben aus der Etappe · ab 80 % geschafft` });
}
