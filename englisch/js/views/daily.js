// Tagesmix: jeden Tag eine feste Mischung aus offenen Fehlern, Grammatik und Vokabeln der eigenen Klasse
import { dateLocale } from '../i18n.js';
import { el, esc, icon, gapHint } from '../util.js';
import { load, entries, entryByKey, href } from '../data.js';
import { renderRail, klassenWahl } from '../shell.js';
import { store } from '../store.js';
import { renderSet } from '../ex/index.js';
import { shuffleOptions } from '../ex/choice.js';
import { pageHead, sidebarFor } from './common.js';

export const today = () => new Date().toLocaleDateString('sv');   // JJJJ-MM-TT in Ortszeit

// gleicher Zufall für denselben Tag – nach dem Neuladen bleibt der Mix gleich
function seeded(seed){
  let h = 1779033703 ^ seed.length;
  for(let i = 0; i < seed.length; i++){ h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
const pick = (arr, n, rnd) => { const a = [...arr]; for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };

const A_GRAM = 'Setze die fehlenden Wörter ein – Verben in Klammern in der richtigen Form.';
// Aufgabenstellung über die Übung setzen
function auftrag(card, text){
  card.querySelector('.ex-body')?.insertAdjacentHTML('beforebegin', `<p class="instruction round-instr">${esc(text)}</p>`);
  return card;
}

export const IDS = d => ['a', 'b', 'c'].map(x => `tagesmix/${d}/${x}`);

// Tag zählt, wenn alle drei Teile geprüft wurden und insgesamt ≥ 80 % richtig waren
export function dayDone(d){
  const rs = IDS(d).map(id => store.result(id));
  if(rs.some(r => !r || !r.total)) return false;
  const best = rs.reduce((a, r) => a + r.best, 0), total = rs.reduce((a, r) => a + r.total, 0);
  return best / total >= 0.8;
}
export function streak(){
  let n = 0;
  const d = new Date();
  if(!dayDone(today())) d.setDate(d.getDate() - 1);     // heute noch offen: Serie zählt bis gestern
  for(;;){ if(!dayDone(d.toLocaleDateString('sv'))) break; n++; d.setDate(d.getDate() - 1); }
  return n;
}

export async function dailyView(entry, main){
  sidebarFor(entry, null);
  const fehler = entries.find(e => e.type === 'mistakes');
  renderRail([{ href: href(entry), icon: 'play', tip: 'Tagesmix', active: true },
    ...(fehler ? [{ href: href(fehler), icon: 'reset', tip: 'Meine Fehler', badge: store.mistakes().length || '' }] : [])]);
  const klasse = store.settings().klasse;
  if(!klasse){   // ohne Klasse passt der Mix nicht – erst fragen
    main.innerHTML = pageHead({ title: 'Tagesmix' });
    const card = el(`<section class="card"></section>`);
    card.append(klassenWahl()); main.append(card);
    return;
  }
  const d = today(), rnd = seeded(d + klasse);
  const levels = g => g >= klasse ? ['leicht', 'mittel'] : g >= klasse - 2 ? ['mittel', 'schwer'] : ['schwer', 'profi'];

  // Der Mix eines Tages bleibt fest – samt Eingaben, auch wenn man zwischendurch woanders nachliest.
  // Steht er schon, wird nichts neu geladen (schneller, vor allem auf Tablets).
  const KEY = 'lae.tagesmix';
  let mix = null, tdata = [];
  try { mix = JSON.parse(localStorage.getItem(KEY)); } catch { /* leer */ }
  if(!mix || mix.d !== d || mix.klasse !== klasse){
    // Grammatik: bevorzugt Themen, die noch nicht fertig sind
    const topics = entries.filter(e => e.type === 'topic' && (e.grade || 5) <= klasse);
    const open = topics.filter(t => !store.prefixDone(t.key));
    const chosen = pick(open.length >= 3 ? open : topics, 3, rnd);
    const tdata0 = await Promise.all(chosen.map(t => load(t.file).then(x => ({ t, x }))));
    const sentences = [], mcs = [];
    tdata0.forEach(({ t, x }) => {
      const pool = levels(t.grade || 5).flatMap(lv => (x.exercises?.[lv] || []).flat());
      pick(pool, 2, rnd).forEach(it => sentences.push({ ...it, _src: t.key }));
      pick((x.multipleChoice || []).flatMap(s => s.items), 2, rnd).forEach(it => mcs.push({ ...it, _src: t.key }));
    });
    // offene Fehler nach vorn
    const mist = store.mistakes();
    pick(mist.filter(m => m.f === 's'), 3, rnd).forEach(m => sentences.unshift({ ...m.it, _src: m.src }));
    pick(mist.filter(m => m.f === 'm'), 2, rnd).forEach(m => mcs.unshift({ ...m.it, _src: m.src }));

    // Vokabeln: Wörter aus niedrigen Karteikarten-Fächern
    const units = entries.filter(e => e.type === 'vocab' && (e.grade || 5) <= klasse);
    const udata = await Promise.all(units.map(u => load(u.file)));
    const words = udata.flatMap(u => u.words).filter(w => w.example);
    const low = Math.min(...words.map(w => store.box(w.en)));
    const vocab = pick(words.filter(w => store.box(w.en) <= low + 1), 6, rnd).map(w => ({
      sentence: w.example.replace(/\[.*?\]/, `___ (${gapHint(w, w.example.match(/\[(.*?)\]/)[1])})`), answers: [w.example.match(/\[(.*?)\]/)[1]], _en: w.en, _de: w.de
    }));
    tdata = tdata0;
    mix = { d, klasse, gram: sentences.slice(0, 8), mc: mcs.slice(0, 6).map(it => ({ ...shuffleOptions(it), _src: it._src })), vocab, retry: [], antworten: [] };
  }
  const merke = () => { try { localStorage.setItem(KEY, JSON.stringify(mix)); } catch { /* voll */ } };
  merke();
  // Mix in einem zweiten Tab weitergemacht oder zurückgesetzt: hier neu zeichnen, statt ihn später zu überschreiben
  window.addEventListener('storage', function neu(e){
    if(!main.isConnected) return window.removeEventListener('storage', neu);
    if(e.key === KEY) window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  const s = streak();
  main.innerHTML = pageHead({ title: 'Tagesmix', meta: `Klasse ${klasse} · ${new Date().toLocaleDateString(dateLocale(), { weekday: 'long', day: 'numeric', month: 'long' })}` });
  const head = el(`<section class="card daily-head">
      <div><b>${s ? `${s} Tag${s > 1 ? 'e' : ''} in Folge` : 'Starte deine Serie'}</b><small>Ein Tag zählt ab 80 % richtig in allen drei Teilen.</small></div>
      <span class="daily-state"></span></section>`);
  main.append(head);
  const [ida, idb, idc] = IDS(d);
  const ctx = { noMistakes: false };
  // Falsch beantwortet? Dann gleich ein neuer Satz zur selben Regel
  const poolOf = {}, shown = new Set(mix.gram.map(s => s.sentence));
  tdata.forEach(({ t, x }) => poolOf[t.key] = levels(t.grade || 5).flatMap(lv => (x.exercises?.[lv] || []).flat()));
  let retry = [], timer = null, anchor = null;
  mix.gram.forEach(x => shown.add(x.sentence)); mix.retry.flat().forEach(x => shown.add(x.sentence));
  mix.retried ||= [];   // je falschem Satz nur ein neuer, auch bei mehrmaligem „Prüfen“
  const onItem = (it, ok) => { if(ok || !it._src || mix.retried.includes(it.sentence)) return; mix.retried.push(it.sentence); merke(); retry.push(it._src); clearTimeout(timer); timer = setTimeout(showRetry, 0); };
  async function showRetry(){
    const items = [];
    for(const key of retry){
      let pool = poolOf[key];
      if(!pool){ const e = entryByKey(key); if(!e || e.type !== 'topic') continue; const x = await load(e.file); pool = poolOf[key] = Object.values(x.exercises || {}).flat(2); }
      const cand = pool.filter(p => !shown.has(p.sentence));
      if(!cand.length) continue;
      const p = cand[Math.floor(Math.random() * cand.length)];
      shown.add(p.sentence); items.push({ ...p, _src: key });
    }
    retry = [];
    if(!items.length) return;
    mix.retry.push(items); merke();
    const card = retryCard(items);
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    sichern();
  }
  function retryCard(items){
    const card = auftrag(renderSet('sentences', { items }, { title: 'Noch einmal – gleiche Regel, neuer Satz', thema: true, onItem }), A_GRAM);
    card.classList.add('retry-card');
    anchor.after(card); anchor = card;
    return card;
  }
  const gram = auftrag(renderSet('sentences', { items: mix.gram }, { ...ctx, id: ida, title: 'Grammatik', src: '', thema: true, onItem }), A_GRAM);
  anchor = gram;
  main.append(gram);
  mix.retry.forEach(items => retryCard(items));
  const mcCard = auftrag(renderSet('mc', { items: mix.mc }, { ...ctx, id: idb, title: 'Multiple Choice', fest: true, thema: true }), 'Wähle die richtige Antwort.');
  main.append(mcCard);
  const vocCard = auftrag(renderSet('sentences', { items: mix.vocab }, { id: idc, title: 'Vokabeln', noMistakes: true,
    onItem: (it, ok) => { const b = store.box(it._en); store.setBox(it._en, ok ? Math.min(5, b + 1) : 1); } }), 'Setze das englische Wort für den Begriff in Klammern ein.');
  main.append(vocCard);

  // Ein Teil ist fertig, sobald er mit allen Antworten und mindestens 80 % richtig geprüft wurde – dann automatisch abhaken
  [[gram, ida], [mcCard, idb], [vocCard, idc]].forEach(([c, id]) => {
    c?.addEventListener('click', e => {
      if(!e.target.closest('[data-a="check"]')) return;
      setTimeout(() => {
        const ins = [...c.querySelectorAll('input.blank')], qs = [...c.querySelectorAll('.mc-q')];
        const voll = ins.every(x => x.value.trim()) && qs.every(q => q.querySelector('.opt.sel'));
        const r = store.result(id);
        if(voll && !c.querySelector('.result.seen') && r?.total && r.best / r.total >= 0.8 && !store.isDone(id)) store.markDone(id);
      });
    });
  });

  // Eingaben, Auswahl, Lösungen und Ergebnisse der Karten festhalten und wiederherstellen
  const karten = () => [...main.querySelectorAll('section.card.ex')];
  function sichern(){
    mix.antworten = karten().map(c => ({
      i: [...c.querySelectorAll('input.blank')].map(x => [x.value, x.className, x.nextElementSibling?.classList.contains('solution') ? x.nextElementSibling.textContent : '']),
      o: [...c.querySelectorAll('.opt')].map(x => x.className),
      q: [...c.querySelectorAll('.mc-q')].map(x => x.className),
      r: (r => r ? [r.textContent, r.className] : null)(c.querySelector('.result'))
    }));
    merke();
  }
  karten().forEach((c, k) => {
    const a = mix.antworten[k]; if(!a) return;
    c.querySelectorAll('input.blank').forEach((x, j) => { const v = a.i?.[j]; if(!v) return;
      x.value = v[0]; x.className = v[1];
      if(v[2]){ const sp = document.createElement('span'); sp.className = 'solution'; sp.textContent = v[2]; x.after(sp); } });
    c.querySelectorAll('.opt').forEach((x, j) => { if(a.o?.[j]) x.className = a.o[j]; });
    c.querySelectorAll('.mc-q').forEach((x, j) => { if(a.q?.[j]) x.className = a.q[j].replace(/\bcur\b/, ''); });
    const r = c.querySelector('.result'); if(r && a.r){ r.textContent = a.r[0]; r.className = a.r[1]; }
  });
  let st = null;
  const spaeter = () => { clearTimeout(st); st = setTimeout(sichern, 150); };
  main.addEventListener('input', spaeter);
  main.addEventListener('click', spaeter);
  document.addEventListener('keydown', function k(){ if(!main.isConnected) return document.removeEventListener('keydown', k); spaeter(); });

  const state = head.querySelector('.daily-state');
  const upd = () => { if(!state.isConnected) return window.removeEventListener('progress', upd);
    state.innerHTML = dayDone(d) ? `${icon('check')} heute geschafft` : ''; };
  window.addEventListener('progress', upd); upd();
}
