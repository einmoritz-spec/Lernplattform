// Hör-Aufgaben: Diktat und Minimalpaare (Sprachausgabe des Browsers)
import { esc, icon, tts, toast } from '../util.js';
import { store } from '../store.js';
import { SPELLING, numTokens } from '../check.js';
import { makeCard } from './card.js';

const tidy = t => t.replace(/[’‘ʼ´`]/g, "'").replace(/[“”„]/g, '"').replace(/[éèê]/g, 'e').replace(/\s+/g, ' ').trim();
// britisch = amerikanisch (Groß-/Kleinschreibung und Satzzeichen bleiben erhalten)
const spell = w => w.replace(/[A-Za-z']+/, x => {
  const y = SPELLING[x.toLowerCase()];
  return !y ? x : x[0] === x[0].toLowerCase() ? y : y[0].toUpperCase() + y.slice(1);
});
// Satz in Wörter mit Vergleichswert zerlegen: „80,000“ = „80000“ = „eighty thousand“, Kommas zählen nicht
function tokens(t){
  const words = tidy(t).replace(/(\d),(?=\d{3}\b)/g, '$1').split(' ').filter(Boolean);
  return numTokens(words).map(x => ({ w: x.w, k: (/^\d+$/.test(x.k) ? x.k + x.p : spell(x.w)).replace(/,/g, '') })).filter(x => x.k);
}
function compare(target, given){
  const a = tokens(target), b = tokens(given);
  // fehlt nur der Schlusspunkt, ist der Satz trotzdem richtig (die Lösung wird dann gezeigt)
  const last = a[a.length - 1];
  if(last && !/[.!?]["')]*$/.test(tidy(given))) last.k = last.k.replace(/\.$/, '');
  return { a, b, ok: a.map(x => x.k).join(' ') === b.map(x => x.k).join(' ') };
}

// Wortweiser Vergleich (längste gemeinsame Teilfolge): richtige Wörter grün, falsche durchgestrichen
// mit dem richtigen Wort dahinter, fehlende unterstrichen, überflüssige durchgestrichen
function wordDiff({ a, b }){
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for(let i = a.length - 1; i >= 0; i--) for(let j = b.length - 1; j >= 0; j--)
    L[i][j] = a[i].k === b[j].k ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  const span = (cls, x) => out.push(`<span class="${cls}">${esc(x.w)}</span>`);
  while(i < a.length || j < b.length){
    if(i < a.length && j < b.length && a[i].k === b[j].k){ span('right', a[i]); i++; j++; }
    else if(i < a.length && j < b.length && L[i + 1][j + 1] === L[i][j]){ span('extra', b[j]); span('wrong', a[i]); i++; j++; }
    else if(j < b.length && (i >= a.length || L[i][j + 1] >= L[i + 1][j])){ span('extra', b[j]); j++; }
    else { span('miss', a[i]); i++; }
  }
  return out.join(' ');
}
// Vorlesetempo aus den Einstellungen, für einzelne Sätze etwas langsamer
const tempo = f => f * (store.settings().rate || 1);

// {title, items:[{text}]}
export function dictation(set, ctx){
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor,
    check(){
      let c = 0; const falsch = [];
      card.body.querySelectorAll('.free').forEach((row, i) => {
        const target = set.items[i].text, field = row.querySelector('textarea'), given = field.value;
        // Kommas hört man beim Vorlesen nicht – sie zählen nicht als Fehler (die Lösung zeigt sie trotzdem)
        const res = compare(target, given), ok = res.ok, empty = !given.trim();
        field.classList.toggle('ok', ok); field.classList.toggle('bad', !ok && !empty);
        if(!ok && !empty){ row.querySelector('.diff').innerHTML = wordDiff(res); row.querySelector('.diff').hidden = false; }
        else if(ok && tidy(given) !== tidy(target)){ row.querySelector('.diff').textContent = target; row.querySelector('.diff').hidden = false; }
        else row.querySelector('.diff').hidden = true;
        if(ok) c++; else if(!empty) falsch.push({ i, q: 'Diktat', e: given, r: target });
      });
      return { correct: c, total: set.items.length, falsch };
    },
    solve(){ card.body.querySelectorAll('.free').forEach((row, i) => { const d = row.querySelector('.diff'); d.textContent = set.items[i].text; d.hidden = false; }); },
    reset(){ card.body.querySelectorAll('.free').forEach(row => { const f = row.querySelector('textarea'); f.value = ''; f.className = 'blank wide'; f.style.height = ''; row.querySelector('.diff').hidden = true; }); }
  });
  card.body.innerHTML = `<p class="instruction" style="margin:0 0 6px">Exakt mitschreiben – mit Großschreibung und Satzzeichen (Kommas zählen nicht als Fehler).</p>` + set.items.map((it, i) => `
    <div class="free" style="display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:center">
      <button class="icon-btn" data-say="${i}" title="Vorlesen">${icon('speaker')}</button>
      <textarea class="blank wide" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" placeholder="Satz ${i + 1}"></textarea>
      <div></div><div class="diff" hidden></div>
    </div>`).join('');
  card.body.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if(b) tts.speak(set.items[+b.dataset.say].text, tempo(0.85));
  });
  // Lautsprecher antippen lässt den Cursor im Feld, die Tastatur bleibt offen
  ['pointerdown', 'mousedown'].forEach(type => card.body.addEventListener(type, e => { if(e.target.closest('[data-say]')) e.preventDefault(); }));
  // das Feld wächst bei langen Sätzen mit
  card.body.addEventListener('input', e => { const t = e.target; t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; });
  return card.el;
}

// {title, pairs:[{a, ade, b, bde}]}
export function minpairs(set, ctx){
  const done = new Set();
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor });
  card.body.innerHTML = `<div class="pairs">${set.pairs.map((p, i) => `
    <div class="pair" data-i="${i}">
      <span class="word" data-say="${esc(p.a)}"><span class="say-b">${icon('speaker')}</span><b>${esc(p.a)}</b><small>${esc(p.ade)}</small></span>
      <span class="vs">vs.</span>
      <span class="word" data-say="${esc(p.b)}"><span class="say-b">${icon('speaker')}</span><b>${esc(p.b)}</b><small>${esc(p.bde)}</small></span>
      <span class="quiz"><button class="btn small ghost" data-test>${icon('speaker')} Hörtest</button></span>
    </div>`).join('')}</div><p class="mp-count">0 / ${set.pairs.length} Paare erkannt</p>`;
  card.body.addEventListener('click', e => {
    const s = e.target.closest('[data-say]');
    if(s){ tts.speak(s.dataset.say, tempo(0.8)); return; }
    const row = e.target.closest('.pair'); if(!row) return;
    const p = set.pairs[+row.dataset.i];
    if(e.target.closest('[data-test]')){
      const pick = Math.random() < .5 ? 'a' : 'b';
      row.dataset.pick = pick; row.dataset.t = Date.now();
      tts.speak(p[pick], tempo(0.8));
      row.querySelector('.quiz').innerHTML = `<button class="opt" data-g="a">${esc(p.a)}</button><button class="opt" data-g="b">${esc(p.b)}</button><button class="icon-btn" data-again title="Nochmal">${icon('speaker')}</button>`;
      return;
    }
    if(e.target.closest('[data-again]')){ tts.speak(p[row.dataset.pick], tempo(0.8)); return; }
    const g = e.target.closest('[data-g]');
    if(g){
      if(Date.now() - row.dataset.t < 350) return;   // Doppeltipp auf „Hörtest“ ist noch keine Antwort
      const ok = g.dataset.g === row.dataset.pick;
      // nur der erste Tipp zählt – sonst wäre nach einem Fehlversuch die andere Antwort sicher richtig
      row.querySelectorAll('[data-g]').forEach(b => { b.disabled = true; });
      g.classList.add(ok ? 'ok' : 'bad');
      card.melden.antwort({ ok, q: `Hörtest: ${p.a} oder ${p.b}`, e: p[g.dataset.g], r: p[row.dataset.pick] });
      if(ok){ done.add(+row.dataset.i); row.classList.add('won'); card.body.querySelector('.mp-count').textContent = `${done.size} / ${set.pairs.length} Paare erkannt`; card.result(done.size, set.pairs.length); if(done.size === set.pairs.length) toast('Alle Paare richtig erkannt!'); }
      setTimeout(() => { row.querySelector('.quiz').innerHTML = `<button class="btn small ghost" data-test>${icon('speaker')} ${row.classList.contains('won') ? 'Nochmal testen' : 'Hörtest'}</button>`; }, ok ? 700 : 1200);
    }
  });
  return card.el;
}
