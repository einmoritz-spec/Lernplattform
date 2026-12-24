// Zuordnen: links antippen, dann rechts das Passende (oder umgekehrt).
// Gefundene Paare bekommen eine eigene Farbe und eine Verbindungslinie.
import { esc, shuffle, icon } from '../util.js';
import { makeCard } from './card.js';

const COLORS = ['#17905f', '#2a6fdb', '#c2410c', '#8b3fd1', '#0e8a9a', '#b8860b', '#d6336c', '#4d6b1f', '#1b2b4f', '#a0522d', '#5b6ee1', '#0f766e'];

// {title, pairs:[{left, right}], labels?:[links, rechts]} · ctx.runden: höchstens so viele Paare auf einmal
export function match(set, ctx){
  let state;
  let runden = [], nr = 0;
  const labels = set.labels || ctx.labels;
  const card = makeCard({ id: ctx.id, title: ctx.title ?? set.title, anchor: ctx.anchor, check: null });
  const foot = document.createElement('div');
  foot.className = 'ex-foot';
  foot.innerHTML = `<button class="btn ghost" data-r>${icon('reset')} Neu mischen</button><span class="m-count"></span><span class="result"></span><button class="btn" data-weiter hidden>Nächste Runde ${icon('arrow')}</button>`;
  card.el.append(foot);
  const res = foot.querySelector('.result'), count = foot.querySelector('.m-count'), weiter = foot.querySelector('[data-weiter]');
  // eine lange und eine kurze Seite: die lange bekommt mehr Platz, die kurze bleibt am Handy beim Scrollen sichtbar
  const laenge = k => Math.max(...set.pairs.map(p => p[k].length));
  const lang = laenge('left') > 45 && laenge('left') > 2 * laenge('right') ? ' long-l' : laenge('right') > 45 && laenge('right') > 2 * laenge('left') ? ' long-r' : '';

  // alle Paare mischen und gleichmäßig auf Runden verteilen (ohne ctx.runden: eine Runde)
  function start(){
    const ids = shuffle(set.pairs.map((_, i) => i)), n = Math.ceil(ids.length / (ctx.runden || ids.length || 1)) || 1;
    runden = Array.from({ length: n }, (_, k) => ids.slice(Math.round(k * ids.length / n), Math.round((k + 1) * ids.length / n)));
    state = { misses: 0, wrong: new Set(), found: 0, erst: {} }; card.melden.neu();
    nr = 0; runde();
  }
  function runde(){
    clearTimeout(state.timer);
    Object.assign(state, { left: shuffle(runden[nr]), right: shuffle(runden[nr]), done: [], selL: null, selR: null, flash: null, missStart: state.misses, wrongStart: new Set(state.wrong) });
    res.textContent = ''; res.className = 'result'; weiter.hidden = true;
    draw();
  }
  // „Neu mischen“: nur die laufende Runde von vorn (nach der letzten: alles von vorn)
  function neu(){
    if(runden.length < 2 || state.found === set.pairs.length) return start();
    state.found -= state.done.length; card.melden.neu();
    state.misses = state.missStart; state.wrong = new Set(state.wrongStart);
    runde();
  }
  const colorOf = i => { const k = state.done.indexOf(i); return k < 0 ? '' : COLORS[k % COLORS.length]; };
  function draw(){
    const btn = (side, i, text) => {
      const c = colorOf(i), sel = (side === 'l' ? state.selL : state.selR) === i, bad = state.flash && state.flash[side] === i;
      return `<button class="mbtn${c ? ' done' : ''}${sel ? ' sel' : ''}${bad ? ' bad' : ''}" data-s="${side}" data-i="${i}"${side === 'r' && ctx.vokabel ? ` data-vok-en="${esc(set.pairs[i].left)}" data-vok-de="${esc(text)}" data-vok-ganz` : ''} ${c ? `disabled style="--c:${c}"` : ''}><span>${esc(text)}</span></button>`;
    };
    card.body.innerHTML = `<div class="match${labels ? ' labelled' : ''}${lang}">
      ${labels ? `<div class="match-lbl">${esc(labels[0])}</div><div></div><div class="match-lbl">${esc(labels[1])}</div>` : ''}
      <div class="match-col l">${state.left.map(i => btn('l', i, set.pairs[i].left)).join('')}</div>
      <svg class="match-lines" aria-hidden="true"></svg>
      <div class="match-col r">${state.right.map(i => btn('r', i, set.pairs[i].right)).join('')}</div></div>`;
    lines();
    count.textContent = `${runden.length > 1 ? `Runde ${nr + 1} von ${runden.length} · ` : ''}${state.done.length} / ${state.left.length} Paare`;
  }
  // Verbindungslinien zwischen den gefundenen Paaren
  function lines(){
    const svg = card.body.querySelector('.match-lines'); if(!svg) return;
    const box = svg.getBoundingClientRect(); if(!box.width) return;
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    svg.innerHTML = state.done.map(i => {
      const a = card.body.querySelector(`[data-s="l"][data-i="${i}"]`).getBoundingClientRect();
      const b = card.body.querySelector(`[data-s="r"][data-i="${i}"]`).getBoundingClientRect();
      const y1 = a.top + a.height / 2 - box.top, y2 = b.top + b.height / 2 - box.top, w = box.width, c = colorOf(i);
      return `<path d="M0 ${y1} C ${w * .5} ${y1}, ${w * .5} ${y2}, ${w} ${y2}" stroke="${c}"/><circle cx="2" cy="${y1}" r="4" fill="${c}"/><circle cx="${w - 2}" cy="${y2}" r="4" fill="${c}"/>`;
    }).join('');
  }
  new ResizeObserver(lines).observe(card.body);
  // die kurze Spalte läuft am Handy beim Scrollen mit – die Linien müssen folgen
  if(lang){
    const onScroll = () => { if(!card.el.isConnected) return window.removeEventListener('scroll', onScroll); lines(); };
    requestAnimationFrame(() => window.addEventListener('scroll', onScroll, { passive: true }));
  }

  card.body.addEventListener('click', e => {
    const b = e.target.closest('.mbtn');
    if(!b || b.disabled) return;
    // Tippen während des roten Blinkens: Blinken sofort beenden, der Tipp zählt
    if(state.flash){ clearTimeout(state.timer); state.flash = null; state.selL = state.selR = null; }
    const i = +b.dataset.i;
    if(b.dataset.s === 'l') state.selL = state.selL === i ? null : i; else state.selR = state.selR === i ? null : i;
    if(state.selL !== null && state.selR !== null){
      if(state.selL === state.selR){
        const p = set.pairs[state.selL];
        card.melden.antwort({ ok: !state.wrong.has(state.selL), q: p.left, e: state.erst[state.selL], r: p.right });
        state.done.push(state.selL); state.selL = state.selR = null; state.found++; draw();
        if(state.done.length === state.left.length && nr < runden.length - 1){
          res.textContent = 'Runde geschafft!'; res.className = 'result good'; weiter.hidden = false;
        } else if(state.done.length === state.left.length){
          // Paare, bei denen man sich vertan hat, zählen nicht als richtig – ein Haken gibt es bis ca. 10 % Fehlversuche
          const total = set.pairs.length, correct = total - state.wrong.size;
          card.result(correct, total);
          if(state.misses <= Math.max(1, Math.floor(total / 10))) card.done();
          res.textContent = state.misses ? `Alle gefunden · ${state.misses} Fehlversuch${state.misses > 1 ? 'e' : ''}` : 'Alle gefunden, ohne Fehler!';
          res.className = 'result ' + (state.misses ? 'mid' : 'good');
        }
      } else {
        state.erst[state.selL] ??= set.pairs[state.selR].right;
        state.misses++; state.wrong.add(state.selL); state.wrong.add(state.selR);
        state.flash = { l: state.selL, r: state.selR }; draw();
        state.timer = setTimeout(() => { state.flash = null; state.selL = state.selR = null; draw(); }, 520);
      }
    } else draw();
  });
  foot.querySelector('[data-r]').addEventListener('click', neu);
  weiter.addEventListener('click', () => { nr++; runde(); card.el.scrollIntoView({ block: 'start' }); });
  start();
  return card.el;
}
