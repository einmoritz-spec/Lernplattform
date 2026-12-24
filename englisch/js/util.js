// Kleine Hilfsfunktionen für DOM, Text und Sprachausgabe
import { store } from './store.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

export function el(html){
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

export function shuffle(arr){
  const a = [...arr];
  for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Mischen, aber nie in der Originalreihenfolge (bei mehr als einem Element)
export function shuffleNew(arr, same = (a, b) => a === b){
  if(arr.length < 2) return [...arr];
  for(let n = 0; n < 12; n++){ const s = shuffle(arr); if(!s.every((x, i) => same(x, arr[i]))) return s; }
  return [...arr].reverse();
}

// Englische Wörter anklickbar machen (Rechtsklick = Übersetzung)
export function words(text){
  return String(text ?? '').split(/([A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’-]*)/).map((part, i) =>
    i % 2 ? `<span class="w">${esc(part)}</span>` : esc(part)).join('');
}
export function paragraphs(text, withWords = true){
  return String(text).split(/\n\s*\n/).map(p => `<p>${withWords ? words(p) : esc(p)}</p>`).join('');
}

export function slug(s){
  return String(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

export function toast(msg){
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 2200);
}

export const gradeLabel = g => g ? `Kl. ${g}` : '';

// ------------------------------------------------------------------ Sprachausgabe
// Wählt die natürlichste englische Stimme, die das Gerät hat (Edge: „Natural“, Safari: „Premium/Enhanced“,
// Chrome: „Google UK English“), liest Satz für Satz und gibt Dialogen verschiedene Stimmen – ohne die Namen vorzulesen.
const FEMALE = /sonia|libby|maisie|abbie|bella|hollie|emma|amy|serena|kate|martha|stephanie|fiona|moira|tessa|karen|samantha|aria|jenny|ava|allison|susan|catherine|natasha|female|zira|hazel|olivia|lily|isabella/i;
const MALE = /ryan|thomas|elliot|ethan|noah|oliver|daniel|arthur|george|alfie|guy|brian|andrew|eric|christopher|roger|alex|fred|liam|william|james|male|david|mark|lewis/i;
function quality(v){
  let q = 0;
  if(/natural|neural|online/i.test(v.name)) q += 60;          // Microsoft Edge (sehr gut)
  if(/premium/i.test(v.name)) q += 55;                         // Apple Premium
  if(/enhanced|siri/i.test(v.name)) q += 45;                   // Apple Enhanced
  if(/^google/i.test(v.name)) q += 35;                         // Chrome-Netzwerkstimmen
  if(/espeak|festival|pico|mbrola/i.test(v.name)) q -= 60;     // sehr roboterhaft
  if(/en[-_]GB/i.test(v.lang)) q += 12; else if(/en[-_](IE|AU|NZ)/i.test(v.lang)) q += 6; else if(/en[-_]US/i.test(v.lang)) q += 4;
  if(v.localService === false) q += 5;
  return q;
}
// Vornamen und Rollen aus data/hoeren und data/lesen (auch „Host mum“, „Mr Hughes“)
const SPEAKER_F = /\b(leah|priya|amara|laura|emily|emma|mia|sophie|lucy|hannah|lena|anna|lisa|sara|sarah|jo|karen|ms|mrs|grandma|mum|mother|woman|girl|nurse|waitress|aoife|ellie|nora|ava|zoe|chloe|olivia)\b/i;
const SPEAKER_M = /\b(sam|jake|jamie|tom|tim|ben|max|paul|leo|jonas|daniel|mark|kofi|tunde|liam|mr|man|boy|grandpa|dad|father|waiter|james|george|ryan|josh|luke|noah|oliver)\b/i;
const gender = v => FEMALE.test(v.name) ? 'f' : MALE.test(v.name) ? 'm' : '?';
// „Name: Text“ am Zeilenanfang (auch „Dr Lopez:“, „Host mum:“, „KAREN (quietly):“)
const SPEAKER_LINE = /^([A-Z][\w'’.]*(?: (?:[A-Z][\w'’.]*|mum|dad|assistant|officer)){0,2})(?: \([^)]*\))?:\s+(.*)$/;
// Sätze trennen, aber nicht an „p.m.“, „Mr.“ oder „3.50“
const ABBR = /^["“‘(]*(mr|mrs|ms|dr|prof|st|e\.g|i\.e|vs|approx|[a-hj-z])\.$/i, MAYBE_END = /(a\.m|p\.m|etc)\.$/i;
const STARTER = /^(The|I|We|He|She|It|They|You|Then|But|And|So|At|In|After|Please|There|This|That|Don’t|Don't)$/;
export function sentences(text){
  const out = [], words = String(text).split(/\s+/).filter(Boolean);
  let cur = [];
  words.forEach((w, i) => {
    cur.push(w);
    if(!/[.!?…]["”’)]*$/.test(w) || ABBR.test(w) || (MAYBE_END.test(w) && !STARTER.test(words[i + 1] || ''))) return;
    out.push(cur.join(' ')); cur = [];
  });
  if(cur.length) out.push(cur.join(' '));
  return out;
}
let queue = [], speaking = false, cbEnd = null, gen = 0, watchdog = 0;
const castCache = {};   // Sprecher → Stimme, bleibt gleich, solange die Seite offen ist

export const tts = {
  ok: 'speechSynthesis' in window,
  voices(){ return this.ok ? speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => quality(b) - quality(a)) : []; },
  isNatural: v => quality(v) >= 35,
  pick(){
    const list = this.voices();
    const wanted = store.settings().voice;
    return list.find(v => v.name === wanted) || list[0] || null;
  },
  // eine zweite, gut klingende Stimme mit anderem Geschlecht (für Dialoge)
  partner(main){
    const list = this.voices().filter(v => v !== main && quality(v) >= quality(main) - 25);
    const g = gender(main);
    return list.find(v => gender(v) !== g && gender(v) !== '?' && v.lang.slice(0, 2) === 'en')
      || list.find(v => gender(v) !== g) || list[0] || main;
  },
  // Stimme für eine Sprecherrolle: passend zum Vornamen (Leah → weiblich), sonst eine noch nicht vergebene gute Stimme
  voiceFor(name, used, main){
    const g = SPEAKER_F.test(name) ? 'f' : SPEAKER_M.test(name) ? 'm' : '?';
    const good = this.voices().filter(v => quality(v) >= quality(main) - 30);
    const free = good.filter(v => !used.includes(v));
    return free.find(v => g !== '?' && gender(v) === g) || (g === '?' && !used.length ? main : null)
      || free.find(v => g === '?' || gender(v) === g || gender(v) === '?') || free[0]
      || good.find(v => g !== '?' && gender(v) === g) || main;
  },
  // text: Zeichenkette („Name: Text“ je Zeile = Dialog) oder Liste von { who, text }
  speak(text, rate, onend){
    if(!this.ok){
      toast('Dein Browser kann leider nicht vorlesen.');
      if(onend) setTimeout(onend, 0);   // erst nach dem Aufrufer, der den Knopf vielleicht gerade umstellt
      return false;
    }
    this.stop();
    const main = this.pick();
    const lines = Array.isArray(text) ? text
      : String(text).split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => { const m = l.match(SPEAKER_LINE); return m ? { who: m[1], text: m[2] } : { text: l }; });
    lines.forEach(({ who, text }) => {
      let role = { voice: main, pitch: 1 };
      // Dialog → Sprecher bekommen verschiedene Stimmen, die Namen werden nicht vorgelesen
      if(who){
        if(!castCache[who]){
          const roles = Object.values(castCache), voice = this.voiceFor(who, roles.map(r => r.voice), main);
          // zu wenige Stimmen: über die Tonhöhe unterscheiden
          const n = roles.filter(r => r.voice === voice).length;
          castCache[who] = { voice, pitch: [1, 0.8, 1.2, 0.9, 1.1][n % 5] };
        }
        role = castCache[who];
      }
      // in Sätze teilen: klingt natürlicher und umgeht das Abbrechen langer Texte in Chrome
      sentences(text).forEach((sent, i, arr) => queue.push({ text: sent, ...role, pause: i === arr.length - 1 ? (who ? 450 : 280) : 90 }));
    });
    this._rate = rate || store.settings().rate || 1;
    cbEnd = onend || null;
    next();
    return true;
  },
  resetVoices(){ for(const k in castCache) delete castCache[k]; },
  // bricht ab und sagt dem Aufrufer Bescheid, damit sein Knopf nicht auf „Stopp“ stehen bleibt
  stop(){
    const cb = cbEnd; cbEnd = null; queue = []; speaking = false; gen++; clearTimeout(watchdog);
    if(this.ok) speechSynthesis.cancel();
    if(cb) cb();
  }
};
function fail(){
  toast('Vorlesen klappt nicht: Auf diesem Gerät fehlt eine englische Stimme.');
  tts.stop();
}
function next(){
  const item = queue.shift();
  if(!item){ speaking = false; const cb = cbEnd; cbEnd = null; if(cb) cb(); return; }
  speaking = true;
  const g = gen, u = new SpeechSynthesisUtterance(item.text);
  if(item.voice){ u.voice = item.voice; u.lang = item.voice.lang; } else u.lang = 'en-GB';
  // natürliche Stimmen klingen bei normalem Tempo am besten, einfache etwas langsamer
  u.rate = tts._rate * (item.voice && tts.isNatural(item.voice) ? 1 : 0.95);
  u.pitch = item.pitch;
  // Meldungen abgebrochener Äußerungen kommen verspätet an – nur die aktuelle zählt
  const later = ms => { if(g === gen && speaking) setTimeout(() => { if(g === gen) next(); }, ms); };
  u.onstart = () => clearTimeout(watchdog);
  u.onend = () => { if(g === gen) clearTimeout(watchdog); later(item.pause); };
  u.onerror = e => {
    if(g !== gen) return;
    clearTimeout(watchdog);
    if(e.error === 'interrupted' || e.error === 'canceled') later(50);
    else if(e.error === 'not-allowed') tts.stop();
    else fail();
  };
  clearTimeout(watchdog);
  watchdog = setTimeout(() => { if(g === gen && !speechSynthesis.speaking) fail(); }, 4000);
  speechSynthesis.speak(u);
}
// neue Seite → Stimmen neu verteilen
if(typeof window !== 'undefined') window.addEventListener('hashchange', () => tts.resetVoices());
if(tts.ok){ speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; }

// Schrift verkleinern, bis der Text in eine Zeile passt (min = kleinste Schriftgröße in px).
// cut: statt umzubrechen wird das Element .q darin mit „…“ gekürzt; sonst bei Nichtpassen normale Größe und Umbruch.
// Passt sich neu an, wenn sich die Breite ändert (z. B. Element war beim Zeichnen noch ausgeblendet).
export function fitLine(el, min, cut){
  if(!el) return;
  const reset = () => { el.style.fontSize = ''; el.style.whiteSpace = ''; el.style.flexWrap = ''; };
  const run = () => {
    reset();
    if(!el.clientWidth) return;
    el.style.whiteSpace = 'nowrap'; el.style.flexWrap = 'nowrap';
    const m = (cut && el.querySelector('.q')) || el, over = () => m.scrollWidth > m.clientWidth + 1;
    let fs = parseFloat(getComputedStyle(el).fontSize);
    while(over() && fs > min){ fs -= 1; el.style.fontSize = fs + 'px'; }
    if(over() && !cut) reset();
  };
  run();
  if(typeof ResizeObserver !== 'undefined' && !el._fitRO){
    let w = el.clientWidth;
    el._fitRO = new ResizeObserver(() => { if(el.clientWidth !== w){ w = el.clientWidth; run(); } });
    el._fitRO.observe(el);
  }
}

// Deutsche Bedeutungen trennen („,“ „;“ „/“), aber nie innerhalb von Klammern: „Geschichte (Fach, Vergangenheit)“ bleibt ganz
export function splitDe(de, seps = ',;/'){
  const out = []; let cur = '', depth = 0;
  for(const c of String(de)){
    if(c === '(') depth++; else if(c === ')') depth = Math.max(0, depth - 1);
    if(!depth && seps.includes(c)){ out.push(cur.trim()); cur = ''; } else cur += c;
  }
  out.push(cur.trim());
  return out.filter(Boolean);
}
// Hinweis für Lückensätze: die Bedeutungen (nur sehr lange Listen werden gekürzt – eine allein wäre oft mehrdeutig); weicht die Lösung von der Grundform ab (Plural, Vergangenheit …), steht „Form anpassen“ dabei
export function gapHint(w, word){
  let de = String(w.de).trim();
  if(de.length > 60){
    const [first, ...more] = splitDe(de, ',;');
    de = first;
    for(const m of more){ if(`${de}, ${m}`.length > 60) break; de += `, ${m}`; }
  }
  if(w.hint) de += `; ${w.hint}`;   // hint: grenzt Synonyme ab, z. B. „nicht: answer“
  const n = s => String(s).toLowerCase().replace(/\(.*?\)/g, '').replace(/[.,!?…–—"“”]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^to /, '');
  const same = String(w.en).split(/\s*[/;]\s*/).map(n).includes(n(word));
  return same ? de : `${de}; Form anpassen`;
}

// Tabellen mit mehreren Spalten und längeren Texten bekommen die Klasse „stapel“: am Handy stehen die Spalten
// untereinander, die Spaltenüberschrift klein davor. Kurze Tabellen (Verbformen) bleiben Tabellen.
export function tabellen(root){
  root.querySelectorAll('table').forEach(t => {
    const kopf = [...(t.querySelector('tr')?.children || [])], zeilen = [...t.querySelectorAll('tr')].slice(1);
    if(kopf.length < 3 || !kopf.every(c => c.tagName === 'TH') || t.querySelector('[colspan], [rowspan]')) return;
    const lang = zeilen.filter(z => [...z.children].reduce((n, c) => n + c.textContent.trim().length, 0) > 60).length;
    if(lang < zeilen.length / 2) return;
    // ohne <thead> trotzdem als Kopf behandeln
    if(!t.tHead){ const h = document.createElement('thead'); h.append(kopf[0].parentElement); t.prepend(h); }
    t.classList.add('stapel');
    zeilen.forEach(z => [...z.children].forEach((c, i) => { if(i && kopf[i]?.textContent.trim()) c.dataset.l = kopf[i].textContent.trim(); }));
  });
  return root;
}
