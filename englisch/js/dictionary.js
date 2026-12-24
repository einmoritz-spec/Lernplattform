// Wörterbuch für die Rechtsklick-Übersetzung: findet auch gebeugte Formen (went → go, cities → city)
import { load, entries } from './data.js';
import { store } from './store.js';

let dict = {}, forms = {};
// nur eigene Einträge: „constructor“ oder „toString“ sind sonst scheinbar übersetzt
const has = (o, k) => Object.hasOwn(o, k) && !!o[k];

export async function initDictionary(){
  const d = await load('woerterbuch.json');
  dict = { ...d.words }; forms = d.forms || {};
  // Vokabeln aus dem Themenwortschatz ergänzen
  const units = entries.filter(e => e.type === 'vocab');
  const lists = await Promise.all(units.map(u => load(u.file).catch(() => null)));
  lists.forEach(l => l && l.words.forEach(w => {
    const k = w.en.toLowerCase().replace(/^to\s+/, '').replace(/\s*\(.*?\)\s*/g, '').trim();
    if(!has(dict, k)) dict[k] = w.de;
  }));
}

function candidates(w){
  const c = [w];
  if(has(forms, w)) c.push(forms[w]);
  if(/ies$/.test(w)) c.push(w.slice(0, -3) + 'y');
  if(/(sses|shes|ches|xes|zes|oes)$/.test(w)) c.push(w.slice(0, -2));
  if(/s$/.test(w) && w.length > 3) c.push(w.slice(0, -1));
  if(/'s$/.test(w)) c.push(w.slice(0, -2));
  for(const [suf, min] of [['ing', 5], ['ed', 4], ['er', 4], ['est', 5]]){
    if(w.endsWith(suf) && w.length > min){
      const b = w.slice(0, -suf.length);
      c.push(b, b + 'e');
      if(/([b-df-hj-np-tv-z])\1$/.test(b)) c.push(b.slice(0, -1));
      if(/i$/.test(b)) c.push(b.slice(0, -1) + 'y');
    }
  }
  if(/ly$/.test(w)){ c.push(w.slice(0, -2)); if(/ily$/.test(w)) c.push(w.slice(0, -3) + 'y'); }
  return c;
}

export function translate(word){
  const w = word.toLowerCase().replace(/[’]/g, "'").replace(/^'+|'+$/g, '');
  const own = store.dict();
  for(const c of candidates(w)){
    if(has(own, c)) return { lemma: c, de: own[c] };
    if(has(dict, c)) return { lemma: c, de: dict[c] };
  }
  return null;
}

// ---------- Übersetzung mit Blick auf die Nachbarwörter (mehrdeutige Wörter wie like, so, well, kind …)
// before / after: Text direkt vor und nach dem Wort (nur bis zum Satzende)
const SUBJ = /^(i|you|we|they|don't|doesn't|didn't|do|does|did|really|also|still|always|never|both|all|who|people|kids|children|friends|parents|usually|often|sometimes|dont|didnt)$/;
const BE = /^(is|are|was|were|be|been|am|it's|that's|he's|she's|just|exactly|more|much|not|nothing|something|anything|everything|things|sports|animals)$/;
export function translateIn(word, before = '', after = ''){
  const w = word.toLowerCase().replace(/[’]/g, "'");
  const b = before.replace(/[’]/g, "'").split(/[.!?;:]/).pop().toLowerCase().match(/[a-z']+/g) || [];
  const p = b[b.length - 1] || '', start = !p;
  const aRaw = after.replace(/[’]/g, "'"), a = (aRaw.split(/[.!?;:]/)[0].toLowerCase().match(/[a-z0-9']+/g) || []), n = a[0] || '';
  const comma = /^\s*,/.test(aRaw);
  const S = (lemma, de) => ({ lemma, de });
  switch(w){
    case 'like':
      if(p === 'would' || p === "i'd" || p === "you'd" || p === "we'd" || p === "they'd" || p === "he'd" || p === "she'd") return S('would like', 'möchte(n), hätte gern');
      if(/^look(s|ed|ing)?$/.test(p)) return S('look like', 'aussehen wie');
      if(/^feel(s|ing)?$|^felt$/.test(p)) return S('feel like', 'Lust haben auf; sich anfühlen wie');
      if(/^sound(s|ed)?$/.test(p)) return S('sound like', 'klingen wie');
      if(SUBJ.test(p)) return S('like', 'mögen');
      if(BE.test(p) || /^(a|an|the|this|that|these|those|me|him|us|them|my|your|his|our|their)$/.test(n) && !/^(i|you|we|they)$/.test(p)) return S('like', 'wie');
      return S('like', 'mögen; wie');
    case 'so':
      if(n === 'that') return S('so that', 'damit, sodass');
      if(start || p === 'and' || comma) return S('so', 'also, deshalb');
      if(/^(much|many|good|nice|big|small|happy|sad|tired|cold|hot|funny|beautiful|important|fast|well|bad|great|long|far)$/.test(n)) return S('so', 'so');
      return null;
    case 'well':
      if(p === 'as') return S('as well', 'auch, ebenfalls');
      if(start && comma) return S('well', 'nun, na ja');
      return S('well', 'gut');
    case 'fun':
      if(/^(have|has|had|having|much|lots|of|great|a)$/.test(p) || p === 'lot') return S('fun', 'Spaß');
      if(/^(is|was|are|were|be|very|so|really|it's)$/.test(p)) return S('fun', 'lustig, macht Spaß');
      return null;
    case 'mean':
      if(/^(is|was|are|were|be|very|so|really|too)$/.test(p)) return S('mean', 'gemein');
      return S('mean', 'bedeuten, meinen');
    case 'kind':
      if(n === 'of' || /^(what|this|that|every|a|any|some|which|the|another)$/.test(p)) return S('kind', 'Art, Sorte');
      if(/^(is|was|are|were|be|very|so|really|too)$/.test(p)) return S('kind', 'freundlich, nett');
      return null;
    case 'right':
      if(n === 'now') return S('right now', 'jetzt gerade, sofort');
      if(/^(the|on|to|turn|your|my)$/.test(p) || n === 'hand' || n === 'side') return S('right', 'rechts');
      if(/^(is|was|are|were|be|that's|you're|all)$/.test(p)) return S('right', 'richtig');
      return null;
    case 'last':
      if(/^(will|can|did|does|to|would|'ll|won't|didn't|doesn't|should|might)$/.test(p)) return S('last', 'dauern');
      if(/^(week|weekend|month|year|night|summer|winter|spring|autumn|time|monday|tuesday|wednesday|thursday|friday|saturday|sunday|holidays?)$/.test(n)) return S('last', 'letzte(r/s), vergangene(r/s)');
      return null;
    case 'since':
      if(/^(\d+|yesterday|last|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|then|i|we|she|he|my|the)$/.test(n) && !comma) return S('since', /^(i|we|she|he)$/.test(n) ? 'seit; da (weil)' : 'seit');
      return null;
  }
  return null;
}
