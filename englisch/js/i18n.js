// Oberfläche auf Englisch (Einstellung „lang“ = 'en').
// Zwei Wörterbücher: data/en/ui.json (Bedienung, Hinweise) und data/en/inhalte.json (Titel, Aufgabenstellungen,
// Checklisten aus den Inhaltsdateien). Inhalte werden beim Laden übersetzt, die Bedienung direkt im Seiteninhalt.
// Bewusst deutsch bleiben: Erklärseiten (.explain), deutsche Sätze zum Übersetzen, Vokabel-Bedeutungen, Ausgangstexte.
const KEY = 'lae.settings';
const lang = () => { try { return (JSON.parse(localStorage.getItem(KEY)) || {}).lang || 'de'; } catch { return 'de'; } };
export const isEn = () => lang() === 'en';
export const dateLocale = () => isEn() ? 'en-GB' : 'de-DE';

let ui = {}, data = {}, pats = [];
// Felder in Inhaltsdateien, die nie übersetzt werden (deutsche Inhalte, die zur Übung gehören)
const KEEP = new Set(['de', 'german', 'germanText', 'sourceText', 'sourceHtml', 'sourceTitle', 'bde', 'ade', 'right', 'left', 'options',
  'words', 'answer', 'answers', 'blanks', 'text', 'sentence', 'question', 'statement', 'explanation', 'sample', 'sampleSolution', 'model', 'guide', 'fake', 'reasons', 'grammar']);
// Bereiche der Seite, die deutsch bleiben
const SKIP = '.explain, .w, .de, .ff-de, .source, .sample, p.task, .wl-a, .wl-b, .flash-face, .sp-de, .wc-text, .nb-fbtext, .nb-lines, .kr-text, textarea, input, script, style, [data-keep-de]';
const ATTRS = ['placeholder', 'title', 'data-tip', 'aria-label'];
const norm = s => s.replace(/\s+/g, ' ').trim();
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function initI18n(){
  if(!isEn()) return;
  document.documentElement.lang = 'en';
  document.body.classList.add('lang-en');
  try {
    const [u, d] = await Promise.all(['data/en/ui.json', 'data/en/inhalte.json'].map(p => fetch(p).then(r => r.json())));
    ui = u; data = d;
  } catch { return; }
  // Einträge mit Platzhaltern werden zu Mustern: {} = kurzes Stück ohne Leerzeichen (Zahl, Wort), {*} = beliebiger Text
  Object.keys(ui).filter(k => /\{\*?\}/.test(k)).sort((a, b) => b.length - a.length).forEach(k => {
    const re = new RegExp('^' + k.split(/(\{\*?\})/).map(p => p === '{}' ? '([^\\s]{1,24})' : p === '{*}' ? '(.+?)' : escRe(p)).join('') + '$');
    pats.push([re, ui[k]]);
  });
  observe();
}

// einen Text übersetzen (oder null, wenn nichts passt)
export function tr(s){
  if(!s) return null;
  const k = norm(s);
  if(!k) return null;
  if(ui[k] != null) return ui[k];
  if(data[k] != null) return data[k];
  for(const [re, en] of pats){
    const m = k.match(re);
    if(m){ let i = 1; return en.replace(/\{\*?\}/g, () => { const part = m[i++] ?? ''; return tr(part) ?? part; }); }
  }
  // „Titel – Untertitel“, „a · b“, „x, y“ stückweise – nur wenn kein deutscher Rest übrig bleibt
  for(const sep of [' – ', ' · ', ', ']){
    if(k.includes(sep)){
      const parts = k.split(sep), out = parts.map(p => tr(p));
      if(out.some(x => x != null) && parts.every((p, i) => out[i] != null || !GER.test(p))) return parts.map((p, i) => out[i] ?? p).join(sep);
    }
  }
  return null;
}
const GER = /[äöüßÄÖÜ]|\b(der|das|den|dem|des|und|ist|sind|nicht|mit|ein|eine|einen|zu|für|im|auf|oder|wenn|sich|wie|wer|ich|du|sie|wir|ihr|kein|keine|auch|nur|noch|schon|aus|bei|nach|von|vor|über)\b/;
// Inhalte (Titel, Aufgaben aus gespeicherten Texten): übersetzen, sonst unverändert
export const trText = s => (isEn() && tr(s)) || s;

// Inhaltsdatei nach dem Laden übersetzen (nur Felder mit Aufgaben, Titeln, Checklisten …)
export function trData(o, key = ''){
  if(!isEn() || !o) return o;
  if(Array.isArray(o)) return o.map(x => trData(x, key));
  if(typeof o === 'object'){ const r = {}; for(const k in o) r[k] = KEEP.has(k) ? o[k] : trData(o[k], k); return r; }
  if(typeof o === 'string' && !KEEP.has(key)){ const k = norm(o); return data[k] ?? o; }
  return o;
}

// ---------- Seiteninhalt laufend übersetzen
function textNode(n){
  const p = n.parentElement;
  if(!p || p.closest(SKIP)) return;
  const v = n.nodeValue;
  if(!/[A-Za-zÄÖÜäöü]/.test(v)) return;
  const en = tr(v);
  if(en != null && en !== norm(v)){
    const lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0];
    n.nodeValue = lead + en + tail;
  }
}
function element(el){
  if(el.nodeType !== 1) return;
  if(el.closest(SKIP) && !el.matches('input, textarea')) return;
  ATTRS.forEach(a => { const v = el.getAttribute(a); if(v){ const en = tr(v); if(en != null && en !== v) el.setAttribute(a, en); } });
}
function walk(root){
  if(root.nodeType === 3) return textNode(root);
  if(root.nodeType !== 1) return;
  element(root);
  root.querySelectorAll('[placeholder],[title],[data-tip],[aria-label]').forEach(element);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while((n = w.nextNode())) textNode(n);
}
let busy = false;
function observe(){
  walk(document.body);
  const titleEl = document.querySelector('title');
  const fixTitle = () => { const en = tr(document.title); if(en && en !== document.title) document.title = en; };
  fixTitle();
  if(titleEl) new MutationObserver(fixTitle).observe(titleEl, { childList: true, characterData: true, subtree: true });
  new MutationObserver(list => {
    if(busy) return;
    busy = true;
    for(const m of list){
      if(m.type === 'childList') m.addedNodes.forEach(walk);
      else if(m.type === 'characterData') textNode(m.target);
      else if(m.type === 'attributes') element(m.target);
    }
    busy = false;
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
