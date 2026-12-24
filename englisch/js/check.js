// Antworten vergleichen: Groß-/Kleinschreibung, Satzzeichen und Kurzformen spielen keine Rolle.
// "doesn't" = "does not", "I'll" = "I will", britische und amerikanische Schreibweise werden beide akzeptiert.
// Bewusst ohne Importe und Seiteneffekte, damit tools/check_pruefen.mjs die Datei direkt laden kann.
export const SPELLING = {
  favorite:'favourite', color:'colour', colors:'colours', center:'centre', centers:'centres', theater:'theatre',
  traveled:'travelled', traveling:'travelling', traveler:'traveller', canceled:'cancelled', canceling:'cancelling',
  analyzing:'analysing', analyze:'analyse', analyzed:'analysed', realize:'realise', realized:'realised', realizes:'realises',
  apologize:'apologise', apologized:'apologised', organize:'organise', organized:'organised', organizes:'organises',
  recognize:'recognise', recognized:'recognised', criticize:'criticise', criticized:'criticised',
  practicing:'practising', neighbor:'neighbour', neighbors:'neighbours', neighborhood:'neighbourhood', "neighbor's":"neighbour's",
  behavior:'behaviour', humor:'humour', flavor:'flavour', honor:'honour', labor:'labour', harbor:'harbour',
  liter:'litre', meter:'metre', meters:'metres', kilometer:'kilometre', kilometers:'kilometres', defense:'defence',
  jewelry:'jewellery', installment:'instalment', installments:'instalments', gray:'grey',
  learned:'learnt', burned:'burnt', dreamed:'dreamt', spelled:'spelt', smelled:'smelt', spilled:'spilt', leaned:'leant', leaped:'leapt', gotten:'got'
};

// Gleichwertige Wörter (britisch/amerikanisch, umgangssprachlich) zählen als gleich
const SYNONYM = {
  movie:'film', movies:'films', grandma:'grandmother', granny:'grandmother', grandpa:'grandfather', grandad:'grandfather', granddad:'grandfather',
  mom:'mum', bicycle:'bike', bicycles:'bikes', mobile:'phone', cellphone:'phone', cellphones:'phones', mobiles:'phones', racquet:'racket', around:'round', apartment:'flat', apartments:'flats', soccer:'football',
  vacation:'holiday', vacations:'holidays', candy:'sweets', elevator:'lift', trash:'rubbish', garbage:'rubbish', kids:'children', kid:'child'
};

// ------------------------------------------------------------------ Zahlwörter
const list = s => s.split(' ');
const UNIT = Object.fromEntries(list('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen').map((w, i) => [w, i]));
const TENS = Object.fromEntries(list('twenty thirty forty fifty sixty seventy eighty ninety').map((w, i) => [w, 20 + 10 * i]));
const SCALE = { thousand:1e3, million:1e6 };
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// Fasst Zahlwörter zu einer Zahl zusammen („eighty thousand“ → „80000“, „twenty-one“ → „21“).
// Gibt für jedes Stück { w: Originaltext, k: Vergleichswert, p: Satzzeichen dahinter } zurück.
export function numTokens(words){
  const parts = words.map(w => {
    const m = String(w).match(/^(.*?)([.,!?;:…"”)]*)$/), k = m[1].toLowerCase();
    return { w:String(w), k, p:m[2] };
  });
  const at = i => parts[i]?.k;
  const linked = i => i === 0 || !parts[i - 1].p;   // Satzzeichen trennen Zahlen
  // 1–99 ab Stelle i: [Wert, nächste Stelle]
  const small = i => {
    const k = at(i);
    if(k === undefined) return null;
    if(own(UNIT, k)) return [UNIT[k], i + 1];
    const [t, u] = k.split('-');
    if(own(TENS, t)){
      if(u !== undefined) return own(UNIT, u) && UNIT[u] > 0 && UNIT[u] < 10 ? [TENS[t] + UNIT[u], i + 1] : null;
      const n = at(i + 1);
      return linked(i + 1) && own(UNIT, n) && UNIT[n] > 0 && UNIT[n] < 10 ? [TENS[t] + UNIT[n], i + 2] : [TENS[t], i + 1];
    }
    return /^\d{1,3}$/.test(k) ? [+k, i + 1] : null;
  };
  // bis 999
  const group = i => {
    let s = small(i), j = s ? s[1] : i;
    if(at(j) !== 'hundred' || (j > i && !linked(j))) return s;
    let v = (s ? s[0] : 1) * 100; j++;
    let k = linked(j) && at(j) === 'and' ? j + 1 : j;
    const r = linked(k) ? small(k) : null;
    return r && r[0] < 100 ? [v + r[0], r[1]] : [v, j];
  };
  const number = i => {
    let total = 0, j = i, any = false;
    for(;;){
      const g = group(j), e = g ? g[1] : j, sc = at(e);
      if(own(SCALE, sc) && (e === i || linked(e))){
        total += (g ? g[0] : 1) * SCALE[sc]; j = e + 1; any = true;
        if(!linked(j)) break;
        if(at(j) === 'and' && group(j + 1)) j++;
        continue;
      }
      if(g){ total += g[0]; j = g[1]; any = true; }
      break;
    }
    return any ? [total, j] : null;
  };
  const out = [];
  for(let i = 0; i < parts.length;){
    let n = number(i);
    if(!n){ out.push(parts[i]); i++; continue; }
    // Jahreszahlen: „nineteen ninety“, „twenty twenty-five“
    if((n[0] === 19 || n[0] === 20) && linked(n[1])){
      const r = small(n[1]);
      if(r && r[0] >= 10) n = [n[0] * 100 + r[0], r[1]];
    }
    out.push({ w: words.slice(i, n[1]).join(' '), k: String(n[0]), p: parts[n[1] - 1].p });
    i = n[1];
  }
  return out;
}

// Wort vereinheitlichen, auch mit Genitiv („mom's“ → „mum's“, „kids'“ → „children's“)
function canon(w){
  const m = w.match(/^(.*?)('s|')?$/), stem = m[1], tail = m[2] || '';
  const s = own(SYNONYM, stem) ? SYNONYM[stem] : own(SPELLING, stem) ? SPELLING[stem] : stem;
  if(own(SPELLING, w)) return SPELLING[w];
  return s + (tail === "'" && s !== stem && !s.endsWith('s') ? "'s" : tail);
}

export function norm(s){
  let t = String(s ?? '').toLowerCase()
    .replace(/[’‘ʼ′`´]/g, "'").replace(/[“”„"]/g, '')
    .replace(/[éèêë]/g, 'e').replace(/ï/g, 'i')
    .replace(/(\d),(?=\d{3}\b)/g, '$1');
  // nur echte Verneinungen auflösen – „willn't“ oder „amn't“ bleiben falsch
  t = t.replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not')
    .replace(/\bshan't\b/g, 'shall not')
    .replace(/\b(is|are|was|were|do|does|did|have|has|had|would|could|should|must|might|need|dare|ought)n't\b/g, '$1 not');
  // „Yes, I'm.“ ist kein Englisch: solche Kurzantworten bleiben, wie sie sind
  if(!SHORT_YES.test(t)) t = t.replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will');
  t = t.replace(/([a-z0-9])[-‐‑](?=[a-z0-9])/g, '$1 ')
    .replace(/(\d)\.(?=\d)/g, '$1·')
    .replace(/[.,!?;:()…–—]/g, ' ').replace(/·/g, '.').replace(/\s+/g, ' ').trim();
  t = numTokens(t.split(' ')).map(x => canon(x.k)).join(' ');
  return t.replace(/\b(?:mobile|cell) phone(s?)\b/g, 'phone$1').replace(/\bcyber attack/g, 'cyberattack');
}

// ------------------------------------------------------------------ Kurzformen 's und 'd
const SHORT_YES = /^\s*yes\b[^']*\b(i|you|he|she|it|we|they|there)'(m|re|s|ve|ll|d)\s*[.!]?\s*$/;
const PRONOUN_S = new Set(list("it he she that there what who where here how"));
const ADVERB = new Set(list('not never already just ever always really also only probably certainly definitely still even all both quite much'));
// Partizipien unregelmäßiger Verben
const PP = new Set(list('been got done gone seen taken given eaten written spoken driven ridden broken chosen frozen stolen woken awoken worn torn sworn born borne forgotten forgiven forbidden hidden bitten beaten fallen flown grown known thrown blown drawn withdrawn shown sewn sown mown swum drunk sung rung sunk shrunk begun stood understood misunderstood made had said paid laid told sold held withheld upheld bought brought thought caught taught fought sought kept slept left felt dealt meant sent spent lent bent built lost shot sat met led fed fled bled bred sped heard learnt burnt dreamt spelt smelt spilt leant leapt crept swept wept knelt lit slid dug stuck struck swung hung clung flung stung wrung spun won shone lain risen arisen shaken woven mistaken undertaken overtaken proven outgrown rewritten bound'));
// Grundform und Partizip sehen gleich aus
const BOTH = new Set(list('come become overcome run put cut let set read hit cost shut hurt quit split spread upset burst cast bet fit found wound ground'));
const BASE_ED = new Set(list('need feed bleed speed proceed succeed exceed shed wed embed shred breed bed'));
const isPP = w => PP.has(w) || (/..ed$/.test(w) && !BASE_ED.has(w) && w !== 'red');
// nächstes bedeutungstragendes Wort (Adverbien überspringen)
function nextWord(w, i){
  for(i++; i < w.length; i++){
    if(ADVERB.has(w[i]) || (/..ly$/.test(w[i]) && !/^(fly|apply|reply|supply|rely|multiply|comply|imply|ally)$/.test(w[i]))) continue;
    return w[i];
  }
}
function dKind(w, i){
  if(/^(better|best)$/.test(w[i + 1])) return ['had'];
  if(/^(rather|sooner)$/.test(w[i + 1])) return ['would'];
  const n = nextWord(w, i);
  if(n === undefined || BOTH.has(n) || /^(i|you|he|she|it|we|they)$/.test(n)) return ['had', 'would'];
  return isPP(n) || /^(a|an|the|no|some|any|my|his|her|our|their|to|\d+)$/.test(n) ? ['had'] : ['would'];
}
function sKind(w, i){
  const n = nextWord(w, i);
  if(n === undefined) return ['is', 'has'];
  if(n === 'been' || n === 'got' || n === 'had') return ['has'];
  return isPP(n) ? ['is', 'has'] : ['is'];
}
// Folgt auf „Tom's …“ eines dieser Wörter, ist es sicher kein Genitiv
const VERBAL = /^(been|got|not|a|an|the|just|already|never|always|very|so|too|going|here|there|(?!(thing|king|ring|string|evening|morning|wedding|building|meeting|painting|feeling|clothing|ceiling|wing|spring)$)\w+ing)$/;

// alle Schreibweisen eines Satzes mit ausgeschriebenen Kurzformen.
// solution: In der Lösung wird „Name's“ nur ausgeschrieben, wenn es eindeutig kein Genitiv ist.
function expand(n, solution, raw){
  if(SHORT_YES.test(String(raw).toLowerCase().replace(/[’‘ʼ′`´]/g, "'"))) return [n];
  const w = n.split(' ');
  let out = [''];
  w.forEach((t, i) => {
    let alts = [t];
    const m = t.match(/^([a-z0-9]*)'(d)$/) || t.match(/^([a-z0-9]+)'(s)$/);
    if(t === "let's"){ if(i === 0 || /^(and|so|ok|okay|well|then|now|on)$/.test(w[i - 1])) alts = [t, 'let us']; }
    else if(m && m[2] === 'd') alts = dKind(w, i).map(v => `${m[1]} ${v}`.trim());
    else if(m){
      const full = sKind(w, i).map(v => `${m[1]} ${v}`);
      if(PRONOUN_S.has(m[1])) alts = full;
      else if(!solution || VERBAL.test(w[i + 1] || '')) alts = [t, ...full];
    }
    const next = [];
    out.forEach(a => alts.forEach(b => next.push(a ? `${a} ${b}` : b)));
    out = next.slice(0, 64);
  });
  return out;
}

// ------------------------------------------------------------------ Satzbau
// Zeitangaben dürfen am Satzanfang oder -ende stehen („Yesterday I …“ = „I … yesterday“),
// „that“ nach said/told/thought darf fehlen – außer es ist selbst das Subjekt („He said that was true“).
const TIME = /^(yesterday|today|tomorrow|tonight|now|right now|at the moment|every (?:day|morning|evening|week|weekend|summer|winter|year|sunday|monday|saturday)|on (?:mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?|sundays?)|(?:last|next|this) (?:week|weekend|month|year|summer|winter|night|morning|monday|sunday|friday|saturday)|in the (?:morning|afternoon|evening)|at the weekend|(?:a|\d+) (?:days?|weeks?|months?|years?) ago|in \d{4}|usually|sometimes|normally)$/;
const dropThat = s => s.replace(/\b(said|told \w+|thought|explained|promised) that\b(?! (?:is|was|are|were|has|had|have|will|would|can|could|should|might|must|does|did)\b)/g, '$1');
function moved(n, question){
  const out = [n], w = n.split(' ');
  if(w.length >= 4) for(let k = 1; k <= 4 && k < w.length - 1; k++){
    const head = w.slice(0, k).join(' '), tail = w.slice(-k).join(' ');
    if(TIME.test(head)) out.push(w.slice(k).join(' ') + ' ' + head);
    // Fragen beginnen nicht mit der Zeitangabe („Yesterday did you …“ ist falsch)
    if(!question && TIME.test(tail)) out.push(tail + ' ' + w.slice(0, -k).join(' '));
  }
  return out;
}
// „If A, B“ = „B if A“ (auch when, while, because, although) – beide Teile wortgleich
const CONJ = 'even if|even though|if|when|while|because|although';
const FRONT = new RegExp(`^\\s*(${CONJ})\\s+([^,.!?;:]+),\\s*([^.!?;:]+?)\\s*[.!?]?\\s*$`, 'i');
const BACK = new RegExp(`^\\s*([^.!?;:]+?),?\\s+(${CONJ})\\s+([^,.!?;:]+?)\\s*[.!?]?\\s*$`, 'i');
function swapped(s){
  let m = s.match(FRONT);
  if(m) return [s, `${m[3]} ${m[1]} ${m[2]}`];
  m = s.match(BACK);
  if(!m) return [s];
  const [, main, conj, sub] = m, two = x => x.trim().includes(' ');
  if(!two(main) || !two(sub) || /^of\b/i.test(sub)) return [s];
  if(/,|\b(and|but|or|if|when|while|because|although|that)\b/i.test(main) || /\b(as|what|only|even|since|and|not)$/i.test(main)) return [s];
  // indirekte Fragen („I don't know if …“) und Relativsätze („the day when …“) nicht umstellen
  if(/^(even )?(if|when)$/i.test(conj) && /\b(know|knows|knew|ask|asks|asked|wonder|wonders|wondered|tell|told|sure|see|saw|check|remember|forget|decide|doubt|care|mind|matter|idea|question|understand|say|said|find out|day|time|moment|year|week|summer|period|age|night|morning)\b/i.test(main)) return [s];
  return [s, `${conj} ${sub}, ${main}`];
}

// mit Bindestrich geschrieben? Dann gilt auch die zusammengeschriebene Form („well-known“ = „wellknown“)
const joined = s => { const t = String(s).replace(/([a-z])[-‐‑](?=[a-z])/gi, '$1'); return t === String(s) ? [t] : [String(s), t]; };

export function same(given, alternatives){
  const g = norm(given);
  if(!g) return false;
  const gv = new Set();
  joined(given).forEach(v => expand(norm(v), false, v).forEach(x => { gv.add(x); gv.add(dropThat(x)); }));
  return alternatives.some(a => {
    if(norm(a) === g) return true;
    const question = /\?\s*$|^\s*((what|where|when|why|who|how|which)\s+(is|are|was|were|do|does|did|have|has|will|would|can|could)\b|(do|does|did|is|are|have|has|will|would|can|could)\s+(i|you|he|she|it|we|they)\b)/i.test(a);
    return joined(a).some(v => swapped(v).some(s => expand(norm(s), true, s).some(x =>
      moved(x, question).some(y => gv.has(y) || gv.has(dropThat(y))))));
  });
}

// Satz in Text und Lücken zerlegen
export const splitBlanks = s => String(s).split('___');
// Lücken eines Items (eine oder mehrere)
export const blanksOf = it => it.blanks || [it.answers];
