// Vokabeltest mit Eintippen – Deutsch → Englisch oder Englisch → Deutsch
// words: [{en, de}] · opts: {id, title, leitner, src, anchor}
import { esc, icon, shuffle, tts, fitLine, splitDe } from '../util.js';
import { store } from '../store.js';
import { same } from '../check.js';
import { makeCard } from './card.js';

// mögliche Antworten aus einem Eintrag wie "to look after (sb)" oder "Zahn / Zähne"
const clean = s => s.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim();
// getrennt wird nie innerhalb von Klammern („(sb/sth)“); jeder Teil gilt mit und ohne Klammerzusatz
const withRaw = parts => parts.flatMap(p => [p, clean(p)]).filter(Boolean);
export function altsEn(en){
  // ganze Sätze („Can you help me, please?“) immer auch als Ganzes gelten lassen
  const parts = splitDe(en, '/;').flatMap(p => [p, ...(p.includes('(') ? splitDe(p, ',') : p.split(/,\s+(?=[a-z])/))]);
  const base = [en, ...withRaw(parts)];
  return [...new Set(base.flatMap(x => [x, x.replace(/^to /, ''), x.replace(/^(a|an|the) /i, '')]))];
}
export function altsDe(de){
  const base = [de, ...withRaw(splitDe(de))];
  return [...new Set(base.flatMap(x => [x, x.replace(/^(der|die|das|ein|eine|sich) /i, '')]))];
}

export function vocabTest(words, opts = {}){
  const card = makeCard({ id: opts.id, title: opts.title ?? 'Vokabeltest', anchor: opts.anchor });
  let dirEn = store.settings().vtDir ? store.settings().vtDir === 'en' : true;
  let queue, cur, firstTry, wrong, answered, total;
  let t0 = 0;   // Sperre gegen Doppeltippen: sonst ist die Rückmeldung sofort wieder weg
  const zuFrueh = () => Date.now() - t0 < 350;

  const head = () => `<div class="vt-top"><button class="btn ghost small" data-dir>${dirEn ? 'Deutsch' : 'Englisch'} ${icon('swap')} ${dirEn ? 'Englisch' : 'Deutsch'}</button><span class="vt-count"></span></div>`;
  function start(list){
    queue = shuffle(list).map(w => ({ w, tries: 0 })); firstTry = 0; wrong = []; total = queue.length; card.melden.neu();
    card.body.innerHTML = head() + `<div class="vt-q"></div><div class="vt-row"><input class="blank vt-in" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn" data-go>Prüfen</button></div><div class="vt-fb"></div>`;
    next();
  }
  function next(){
    const done = total - queue.length;
    card.body.querySelector('.vt-count').textContent = `${done} / ${total}`;
    if(!queue.length) return finish();
    cur = queue[0]; answered = false;
    const q = dirEn ? cur.w.de + (cur.w.hint ? ` (${cur.w.hint})` : '') : cur.w.en;   // hint: grenzt Synonyme ab, z. B. „nicht: answer“
    const vq = card.body.querySelector('.vt-q');
    if(dirEn) Object.assign(vq.dataset, { vokEn: cur.w.en, vokDe: cur.w.de, vokGanz: '' }); else { delete vq.dataset.vokEn; delete vq.dataset.vokDe; delete vq.dataset.vokGanz; }
    card.body.querySelector('.vt-q').innerHTML = `${esc(q)}${dirEn ? '' : ` <button class="icon-btn plain" data-say title="Vorlesen">${icon('speaker')}</button>`}`;
    fitLine(card.body.querySelector('.vt-q'), 18);
    const inp = card.body.querySelector('.vt-in');
    inp.value = ''; inp.className = 'blank vt-in'; inp.readOnly = false; inp.placeholder = dirEn ? 'auf Englisch' : 'auf Deutsch'; inp.dataset.tastatur = dirEn ? 'en' : 'de';
    inp.focus({ preventScroll: true });
    card.body.querySelector('.vt-fb').innerHTML = '';
    card.body.querySelector('[data-go]').textContent = 'Prüfen';
  }
  function check(){
    const inp = card.body.querySelector('.vt-in');
    if(!inp) return;
    if(!inp.value.trim()){ card.body.querySelector('.vt-fb').innerHTML = '<p class="instruction vt-hint">Erst Antworten eintragen</p>'; return; }
    t0 = Date.now();
    // gleiche Bedeutung in der Liste (big / tall = groß): jedes passende Wort gilt
    const gleich = words.filter(w => dirEn ? w.de === cur.w.de : w.en === cur.w.en);
    const alts = gleich.flatMap(w => dirEn ? altsEn(w.en) : altsDe(w.de));
    const ok = same(inp.value, alts);
    inp.classList.add(ok ? 'ok' : 'bad'); inp.readOnly = true; answered = true;
    if(cur.tries === 0) card.melden.antwort({ ok, q: dirEn ? cur.w.de : cur.w.en, e: inp.value, r: dirEn ? cur.w.en : cur.w.de });
    if(opts.leitner && cur.tries === 0){ const b = store.box(cur.w.en); store.setBox(cur.w.en, ok ? Math.min(5, b + 1) : 1); }
    if(ok){ if(cur.tries === 0) firstTry++; queue.shift(); }
    else { if(cur.tries === 0) wrong.push(cur.w); cur.tries++; queue.push(queue.shift()); }
    const sol = dirEn ? cur.w.en : cur.w.de;
    card.body.querySelector('.vt-fb').innerHTML = ok ? `<div class="gen-fb good">Richtig!${sol.toLowerCase() !== inp.value.trim().toLowerCase() ? ` <span>${esc(sol)}</span>` : ''}</div>`
      : `<div class="gen-fb bad">Richtig wäre: <b>${esc(sol)}</b><span>Das Wort kommt am Ende noch einmal.</span></div>`;
    if(dirEn) tts.speak(cur.w.en.replace(/\(.*?\)/g, ''));
    card.body.querySelector('[data-go]').textContent = 'Weiter';
  }
  function finish(){
    // nur ein voller Durchgang zählt – „Schwierige wiederholen“ überschreibt sonst den Bestwert
    const voll = total === words.length;
    card.result(firstTry, total, voll);
    if(voll && firstTry === total) card.done();
    card.body.innerHTML = head() + `<div style="text-align:center;padding:14px 0">
      <p style="font-size:22px;font-weight:700;margin:0 0 6px">${firstTry} von ${total} beim ersten Versuch richtig</p>
      ${wrong.length ? `<p class="instruction" style="margin:0 0 14px">Schwierig waren: ${wrong.map(w => esc(dirEn ? w.en : w.de)).join(', ')}</p>` : '<p class="instruction" style="margin:0 0 14px">Alles beim ersten Mal gewusst!</p>'}
      <span style="display:inline-flex;gap:8px">${wrong.length ? '<button class="btn" data-again>Schwierige wiederholen</button>' : ''}<button class="btn ghost" data-all>Neuer Durchgang</button></span></div>`;
    card.body.querySelector('.vt-count').textContent = '';
    const w = wrong;
    card.body.querySelector('[data-again]')?.addEventListener('click', () => start(w));
    card.body.querySelector('[data-all]').addEventListener('click', () => start(words));
  }
  card.body.addEventListener('click', e => {
    if(zuFrueh()) return;
    if(e.target.closest('[data-dir]')){ dirEn = !dirEn; store.set('vtDir', dirEn ? 'en' : 'de'); start(words); return; }
    if(e.target.closest('[data-go]')){ if(answered){ t0 = Date.now(); next(); } else check(); }
    if(e.target.closest('[data-say]')) tts.speak(cur.w.en.replace(/\(.*?\)/g, ''));
  });
  card.body.addEventListener('keydown', e => {
    if(e.key !== 'Enter' || !e.target.matches('input')) return;
    e.preventDefault(); e.stopPropagation();
    if(e.repeat || zuFrueh()) return;
    if(answered){ t0 = Date.now(); next(); } else check();
  }, true);
  start(words);
  return card.el;
}
