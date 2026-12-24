// Eigene Prüfregeln für freie Texte (läuft ohne Internet).
// Findet typische Fehler von Lernenden (Kl. 5–8) und gibt Hinweise in drei Stufen:
//   title = was ungefähr nicht stimmt, tip = Erklärung, fix = Vorschlag(e).
// Außerdem Stil-Rückmeldungen für den ganzen Text (notes).

const G = '#/grammatik';
export const LINKS = {
  present: `${G}/zeiten/simple-present`,
  past: `${G}/zeiten/simple-past`,
  perfect: `${G}/zeiten/present-perfect`,
  article: `${G}/satzbau/artikel-plural`,
  order: `${G}/satzbau/satzbau`,
  compare: `${G}/satzbau/adjektive`,
  linking: `${G}/satzbau/linking-words`,
  prep: `${G}/satzbau/praepositionen`,
  verbs: '#/wortschatz/verben/liste'
};

// häufige Verben: Grundform → he/she/it-Form
const VERBS = {};
('go:goes do:does have:has like:likes play:plays want:wants live:lives work:works watch:watches eat:eats read:reads make:makes come:comes ' +
 'get:gets love:loves need:needs say:says see:sees know:knows think:thinks take:takes help:helps walk:walks swim:swims ride:rides visit:visits ' +
 'look:looks listen:listens speak:speaks write:writes sleep:sleeps run:runs drink:drinks buy:buys try:tries study:studies wash:washes fly:flies ' +
 'cry:cries hate:hates feel:feels find:finds give:gives meet:meets sing:sings dance:dances cook:cooks clean:cleans open:opens start:starts ' +
 'finish:finishes stay:stays travel:travels laugh:laughs miss:misses wear:wears bring:brings tell:tells call:calls use:uses enjoy:enjoys ' +
 'leave:leaves sit:sits stand:stands win:wins lose:loses teach:teaches learn:learns understand:understands carry:carries hurry:hurries ' +
 'keep:keeps catch:catches draw:draws drive:drives fall:falls')
  .split(' ').forEach(p => { const [a, b] = p.split(':'); VERBS[a] = b; });
const S_FORMS = new Set(Object.values(VERBS));

// unregelmäßige Verben: Grundform → [Simple Past, Partizip]
const IRR = {
  go: ['went', 'gone'], see: ['saw', 'seen'], come: ['came', 'come'], eat: ['ate', 'eaten'], drink: ['drank', 'drunk'], buy: ['bought', 'bought'],
  bring: ['brought', 'brought'], think: ['thought', 'thought'], teach: ['taught', 'taught'], catch: ['caught', 'caught'], run: ['ran', 'run'],
  swim: ['swam', 'swum'], write: ['wrote', 'written'], speak: ['spoke', 'spoken'], make: ['made', 'made'], take: ['took', 'taken'],
  give: ['gave', 'given'], sleep: ['slept', 'slept'], feel: ['felt', 'felt'], fall: ['fell', 'fallen'], leave: ['left', 'left'],
  find: ['found', 'found'], tell: ['told', 'told'], say: ['said', 'said'], get: ['got', 'got'], have: ['had', 'had'], do: ['did', 'done'],
  meet: ['met', 'met'], sing: ['sang', 'sung'], sit: ['sat', 'sat'], stand: ['stood', 'stood'], win: ['won', 'won'], lose: ['lost', 'lost'],
  ride: ['rode', 'ridden'], fly: ['flew', 'flown'], draw: ['drew', 'drawn'], drive: ['drove', 'driven'], know: ['knew', 'known'],
  read: ['read', 'read'], hurt: ['hurt', 'hurt'], put: ['put', 'put'], cut: ['cut', 'cut'], pay: ['paid', 'paid'], wear: ['wore', 'worn'],
  break: ['broke', 'broken'], begin: ['began', 'begun'], forget: ['forgot', 'forgotten'], keep: ['kept', 'kept'], send: ['sent', 'sent'],
  spend: ['spent', 'spent'], lend: ['lent', 'lent'], build: ['built', 'built'], hear: ['heard', 'heard'], sell: ['sold', 'sold'],
  understand: ['understood', 'understood'], wake: ['woke', 'woken'], become: ['became', 'become'], choose: ['chose', 'chosen'],
  hide: ['hid', 'hidden'], throw: ['threw', 'thrown'], grow: ['grew', 'grown'], shoot: ['shot', 'shot']
};
const PAST_IRR = new Set(Object.values(IRR).map(x => x[0]).filter(w => w !== 'read' && w !== 'put' && w !== 'cut' && w !== 'hurt'));
// falsch gebildete Vergangenheit → richtige Form
const BAD_PAST = {};
Object.entries(IRR).forEach(([base, [past]]) => {
  const reg = base.endsWith('e') ? base + 'd' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ied' : base + 'ed';
  if(reg !== past) BAD_PAST[reg] = past;
  if(/[^aeiou][aeiou][bdgmnprt]$/.test(base)) BAD_PAST[base + base.slice(-1) + 'ed'] = past;   // runned, swimmed …
});
Object.assign(BAD_PAST, { goed: 'went', seed: 'saw', comed: 'came', maked: 'made', taked: 'took', sayed: 'said', payed: 'paid' });

const PRONOUN_S = /^(he|she|it)$/i;
const PRONOUN_PL = /^(i|you|we|they)$/i;
const BLOCK_BEFORE = /^(does|did|doesn't|didn't|can|could|will|would|should|must|may|might|shall|to|let|lets|make|makes|made|help|helps|watch|see|saw|hear|heard|don't|do|not)$/i;
const PAST_SIGNAL = /\b(yesterday|last (?:week|weekend|month|year|summer|winter|spring|autumn|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday|time|holidays?)|\d+ (?:days?|weeks?|months?|years?|hours?|minutes?) ago|ago|in 20[01]\d|in 19\d\d|when I was)\b/i;
const VOWEL_EXCEPT = /^(uni|use|usu|euro|one|once|ufo|u-)/i;
const SILENT_H = /^(hour|honest|honou?r|heir)/i;
const UNCOUNT = { informations: 'information', homeworks: 'homework', furnitures: 'furniture', advices: 'advice', luggages: 'luggage', breads: 'bread', musics: 'music', knowledges: 'knowledge', equipments: 'equipment', newses: 'news' };
const PLURAL = { childs: 'children', mans: 'men', womans: 'women', foots: 'feet', tooths: 'teeth', mouses: 'mice', sheeps: 'sheep', fishs: 'fish', peoples: 'people', persones: 'people' };
const COMMON_SHORT = { becaus: 'because', wich: 'which', freind: 'friend', freinds: 'friends', beautifull: 'beautiful', realy: 'really', tommorow: 'tomorrow', tomorow: 'tomorrow',
  untill: 'until', wierd: 'weird', thier: 'their', alot: 'a lot', allways: 'always', togehter: 'together', diffrent: 'different', intresting: 'interesting',
  interessting: 'interesting', interessant: 'interesting', favourit: 'favourite', favorit: 'favourite', wonderfull: 'wonderful', definately: 'definitely',
  goverment: 'government', begining: 'beginning', writting: 'writing', comming: 'coming', runing: 'running', swiming: 'swimming', stoped: 'stopped',
  planed: 'planned', shoping: 'shopping', geting: 'getting', siting: 'sitting', Englisch: 'English', englisch: 'English' };

const words = text => { const out = []; const re = /[A-Za-z][A-Za-z']*/g; let m; while((m = re.exec(text))) out.push({ w: m[0], s: m.index, e: m.index + m[0].length, lw: m[0].toLowerCase().replace(/’/g, "'") }); return out; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

export function checkRules(raw){
  const text = raw.replace(/’/g, "'");
  const out = [];
  const add = (s, e, cat, rule, title, tip, fix, link) => out.push({ s, e, cat, rule, title, tip, fix: fix == null ? [] : [].concat(fix), link, src: 'regel' });
  const W = words(text);

  // ---------- Rechtschreibung & Großschreibung
  W.forEach((t, i) => {
    if(t.w === 'i') add(t.s, t.e, 'rechtschreibung', 'i-klein', 'Großschreibung', '„I“ (ich) schreibt man im Englischen immer groß.', 'I');
    if(t.lw in COMMON_SHORT && COMMON_SHORT[t.lw]) add(t.s, t.e, 'rechtschreibung', 'schreibung', 'Rechtschreibung', 'Dieses Wort ist falsch geschrieben. Sprich es langsam und überleg, welche Buchstaben fehlen, zu viel sind oder vertauscht wurden.', COMMON_SHORT[t.lw]);
    if(/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december|english|german|french|spanish|england|germany|london|berlin)$/.test(t.w))
      add(t.s, t.e, 'rechtschreibung', 'eigenname-klein', 'Großschreibung', 'Wochentage, Monate, Sprachen, Länder und Städte schreibt man im Englischen groß.', cap(t.w));
    if(BAD_PAST[t.lw]) add(t.s, t.e, 'grammatik', 'past-irregular', 'Verbform', 'Dieses Verb ist unregelmäßig – die Vergangenheit bildet man nicht mit -ed.', BAD_PAST[t.lw], LINKS.verbs);
    if(UNCOUNT[t.lw]) add(t.s, t.e, 'grammatik', 'uncountable', 'Mehrzahl', `„${UNCOUNT[t.lw]}“ ist im Englischen nicht zählbar und hat keine Mehrzahl mit -s.`, UNCOUNT[t.lw], LINKS.article);
    if(PLURAL[t.lw]) add(t.s, t.e, 'grammatik', 'plural-irregular', 'Mehrzahl', 'Dieses Wort hat eine unregelmäßige Mehrzahl.', PLURAL[t.lw], LINKS.article);
  });
  // doppeltes Wort
  for(let i = 1; i < W.length; i++) if(W[i].lw === W[i - 1].lw && !/^(had|that|very|bye|ha|no|so)$/.test(W[i].lw) && /^\s+$/.test(text.slice(W[i - 1].e, W[i].s)))
    add(W[i - 1].s, W[i].e, 'rechtschreibung', 'doppelt', 'Doppeltes Wort', 'Hier steht ein Wort zweimal hintereinander.', W[i].w);

  // ---------- Satzanfänge & Zeichen
  const sentences = [];
  { const re = /[^.!?\n]+[.!?]*/g; let m; while((m = re.exec(text))){ const lead = m[0].match(/^\s*/)[0].length; if(m[0].trim()) sentences.push({ s: m.index + lead, e: m.index + m[0].replace(/\s+$/, '').length, t: m[0].trim() }); } }
  sentences.forEach(st => {
    const first = text.slice(st.s).match(/^[a-z][a-z']*/);
    const prev = text.slice(0, st.s).replace(/\s+$/, '');
    if(st.s > 0 && !/\s/.test(text[st.s - 1])) return;            // z. B. www.bbc.co.uk
    if(/\b([a-z]\.){1,3}$|\b(Mr|Mrs|Ms|Dr|St|etc|e\.g|i\.e)\.$/i.test(prev)) return;   // a.m., Mr. …
    if(first && (prev === '' || (/[.!?]$/.test(prev) && !/\.\.$/.test(prev)))) add(st.s, st.s + first[0].length, 'rechtschreibung', 'satzanfang', 'Satzanfang', 'Am Satzanfang schreibt man groß.', cap(first[0]));
  });
  { const re = / +([,.!?])(?![.\d])/g; let m; while((m = re.exec(text))) add(m.index, m.index + m[0].length, 'zeichen', 'leer-vor-zeichen', 'Leerzeichen', 'Vor Satzzeichen steht kein Leerzeichen.', m[1]); }
  { const re = /[,.!?](?=[A-Za-z])/g; let m; while((m = re.exec(text))){ const before = text.slice(0, m.index), after = text.slice(m.index + 1);
      if(/\d$/.test(before) || /\b(Mr|Mrs|Ms|Dr|St|[a-z])$/i.test(before) && m[0] === '.' && (/^[a-z]\./i.test(after) || /\b[a-z]$/i.test(before)) || /[@\/]|www|\.(com|de|org|net|uk)\b/i.test(before.split(/\s/).pop() + after.split(/\s/)[0])) continue; add(m.index, m.index + 1, 'zeichen', 'leer-nach-zeichen', 'Leerzeichen', 'Nach einem Satzzeichen folgt ein Leerzeichen.', m[0] + ' '); } }
  { const t = text.replace(/\s+$/, ''), last = t.split('\n').pop(); if(t.length > 25 && /[A-Za-z]$/.test(t) && (last.match(/[A-Za-z']+/g) || []).length >= 5) add(t.length - 1, t.length, 'zeichen', 'kein-punkt', 'Satzende', 'Am Ende des Textes fehlt ein Satzzeichen (Punkt, Frage- oder Ausrufezeichen).', null); }

  // ---------- Grammatik mit Wortfolgen
  for(let i = 0; i < W.length; i++){
    const a = W[i], b = W[i + 1], c = W[i + 2], p = W[i - 1];
    if(!b) continue;
    const gap = (x, y) => /^[ ]+$/.test(text.slice(x.e, y.s));
    // I have 12 years
    if(/^(have|has|am|is|are)$/.test(a.lw) && /^\s*\d+\s+years?\b(?!\s+ago)/.test(text.slice(a.e, a.e + 12)) && /^(have|has)$/.test(a.lw)){
      const m = text.slice(a.s).match(/^(have|has)\s+(\d+)\s+years?( old)?/i);
      if(m) add(a.s, a.s + m[0].length, 'wortwahl', 'age', 'Alter angeben', 'Das Alter gibt man mit „be“ an: I am 12 (years old).', `${!p ? 'am' : p.lw === 'i' ? 'am' : /^(you|we|they)$/.test(p.lw) ? 'are' : 'is'} ${m[2]} years old`);
    }
    // since + Zeitraum
    if(a.lw === 'since' && /^\s*(\d+|two|three|four|five|six|ten|a few|many|some)\s+(days?|weeks?|months?|years?|hours?|minutes?)\b(?!\s+(ago|before|after|later))/.test(text.slice(a.e, a.e + 32)))
      add(a.s, a.e, 'grammatik', 'since-for', 'since oder for?', '„since“ steht vor einem Zeitpunkt (since Monday), „for“ vor einem Zeitraum (for two years).', 'for', LINKS.perfect);
    // my sister have / the boy don't
    if(/^(my|his|her|our|your|their|the|this|that)$/.test(a.lw) && c && gap(a, b) && gap(b, c) && /^[a-z]+$/.test(b.lw) && !/(s|people|children|men|women|police|family|team|class|parents)$/.test(b.lw) && b.lw.length > 2 && !/^(you|they|we|she|who|one)$/.test(b.lw) && !(p && /^(and|or)$/.test(p.lw)) && /^(have|don't|dont)$/.test(c.lw) && !(W[i + 3] && /^(to|got)$/.test(W[i + 3].lw) && false))
      add(c.s, c.e, 'grammatik', 'he-she-it-s', 'Verbform', `„${b.w}“ ist eine Person oder Sache (he, she oder it) – darum ${c.lw === 'have' ? '„has“' : '„doesn\'t“'}.`, c.lw === 'have' ? 'has' : "doesn't", LINKS.present);
    if(!gap(a, b)) continue;
    // Pronomen ist nicht das Subjekt: „next to you is“, „Neither of you was“, „Tom and I are“
    const noSubj = p && gap(p, a) && (/^(to|of|for|with|behind|near|than|like|about|from|at|by|without)$/.test(p.lw) || (/^(and|or|nor)$/.test(p.lw) && /^(are|were|have)$/.test(b.lw)));
    if(noSubj && /^(is|am|are|was|were|has|have)$/.test(b.lw)) continue;
    // he go / she like
    if(PRONOUN_S.test(a.w) && VERBS[b.lw] && !/^(read|put|cut|hurt)$/.test(b.lw) && !(p && BLOCK_BEFORE.test(p.lw)))
      add(b.s, b.e, 'grammatik', 'he-she-it-s', 'Verbform', 'Bei he, she, it hängt im Simple Present ein -s an das Verb. („he, she, it – das s muss mit“)', VERBS[b.lw], LINKS.present);
    // he don't
    if(PRONOUN_S.test(a.w) && /^(don't|dont)$/.test(b.lw)) add(b.s, b.e, 'grammatik', 'doesnt', 'Verneinung', 'Bei he, she, it verneint man mit doesn\'t.', "doesn't", LINKS.present);
    if(PRONOUN_PL.test(a.w) && /^(doesn't|doesnt)$/.test(b.lw)) add(b.s, b.e, 'grammatik', 'dont', 'Verneinung', 'Bei I, you, we, they verneint man mit don\'t.', "don't", LINKS.present);
    // I has / he have
    if(PRONOUN_PL.test(a.w) && b.lw === 'has' && !(p && /^(what|which)$/.test(p.lw))) add(b.s, b.e, 'grammatik', 'have-has', 'Verbform', '„has“ gehört nur zu he, she, it. Bei I, you, we, they heißt es „have“.', 'have', LINKS.present);
    // I is / he are / they is
    if(a.lw === 'i' && /^(is|are)$/.test(b.lw)) add(b.s, b.e, 'grammatik', 'be', 'Verbform', 'Zu „I“ gehört „am“.', 'am', LINKS.present);
    if(PRONOUN_S.test(a.w) && /^(are|am)$/.test(b.lw) && !(p && /^(what|where|who|how)$/.test(p.lw))) add(b.s, b.e, 'grammatik', 'be', 'Verbform', 'Zu he, she, it gehört „is“.', 'is', LINKS.present);
    if(/^(you|we|they)$/.test(a.lw) && /^(is|am)$/.test(b.lw) && !(p && /^(what|where|who|how)$/.test(p.lw))) add(b.s, b.e, 'grammatik', 'be', 'Verbform', 'Zu you, we, they gehört „are“.', 'are', LINKS.present);
    if(/^(i|you|we|they)$/.test(a.lw) && b.lw === 'was' && a.lw !== 'i') add(b.s, b.e, 'grammatik', 'was-were', 'Verbform', 'Zu you, we, they gehört in der Vergangenheit „were“.', 'were', LINKS.past);
    // doesn't goes
    if(/^(doesn't|doesnt|does)$/.test(a.lw) && S_FORMS.has(b.lw) && b.lw !== 'does')
      add(b.s, b.e, 'grammatik', 'does-base', 'Verbform', 'Nach does/doesn\'t steht das Verb in der Grundform – das -s steckt schon in „does“.', Object.keys(VERBS).find(k => VERBS[k] === b.lw), LINKS.present);
    // didn't went / did you went
    if(/^(didn't|didnt)$/.test(a.lw) && (PAST_IRR.has(b.lw) || (/ed$/.test(b.lw) && b.lw.length > 4)))
      add(b.s, b.e, 'grammatik', 'did-base', 'Verbform', 'Nach didn\'t steht das Verb in der Grundform – die Vergangenheit steckt schon in „did“.', Object.keys(IRR).find(k => IRR[k][0] === b.lw) || b.lw.replace(/ied$/, 'y').replace(/ed$/, ''), LINKS.past);
    if(a.lw === 'did' && c && /^(i|you|he|she|it|we|they)$/.test(b.lw) && PAST_IRR.has(c.lw) && gap(b, c))
      add(c.s, c.e, 'grammatik', 'did-base', 'Verbform', 'In Fragen mit did steht das Verb in der Grundform.', Object.keys(IRR).find(k => IRR[k][0] === c.lw), LINKS.past);
    // I am agree
    if((a.lw === 'am' || a.lw === "i'm" || a.lw === 'is' || a.lw === 'are') && b.lw === 'agree') add(a.s, b.e, 'grammatik', 'agree', 'Ausdruck', '„agree“ ist ein Verb – man sagt „I agree“ ohne „am“.', a.lw === "i'm" ? 'I agree' : 'agree');
    // more better
    if((a.lw === 'more' || a.lw === 'most') && /^(better|best|bigger|smaller|taller|older|younger|faster|nicer|happier|biggest|smallest|easier|cheaper|longer|worse|worst)$/.test(b.lw) && text[b.e] !== '-')
      add(a.s, b.e, 'grammatik', 'more-er', 'Steigerung', 'Doppelt gesteigert: entweder „-er/-est“ oder „more/most“, nicht beides.', b.w, LINKS.compare);
    // a apple / an dog
    const abbr = /^([A-Z0-9]{2,}|[A-Z](-|$))/.test(b.w);                                  // MP3, FBI, X-ray
    const letter = a.w === 'A' && p && !/[.!?]/.test(text.slice(p.e, a.s));                // „an A in …“, „Plan A is“
    if(!abbr && !letter && a.lw === 'a' && /^[aeiou]/.test(b.lw) && !VOWEL_EXCEPT.test(b.lw) && b.w !== 'I' ) add(a.s, a.e, 'grammatik', 'a-an', 'Artikel', 'Vor einem Vokal-Laut (a, e, i, o, u) heißt es „an“.', a.w === 'A' ? 'An' : 'an', LINKS.article);
    if(SILENT_H.test(b.lw) && a.lw === 'a') add(a.s, a.e, 'grammatik', 'a-an', 'Artikel', 'Bei „hour“ und „honest“ spricht man das h nicht – darum „an“.', 'an', LINKS.article);
    if(!abbr && a.lw === 'an' && /^[b-df-hj-np-tv-z]/.test(b.lw) && !SILENT_H.test(b.lw)) add(a.s, a.e, 'grammatik', 'a-an', 'Artikel', 'Vor einem Konsonanten-Laut heißt es „a“.', 'a', LINKS.article);
    // listen music, go to home
    if(/^(listen|listens|listened|listening)$/.test(a.lw) && /^(music|the|my|your|his|her|our|their|a|an|songs?|radio|podcasts?|him|me|them|us)$/.test(b.lw)) add(a.s, a.e, 'grammatik', 'listen-to', 'Präposition', 'Man sagt „listen to something“.', a.w + ' to', LINKS.prep);
    if(/^(go|goes|went|come|came|comes|get|got)$/.test(a.lw) && b.lw === 'to' && c && c.lw === 'home' && gap(b, c)) add(b.s, c.e, 'grammatik', 'go-home', 'Präposition', 'Bei „home“ fällt das „to“ weg: go home, come home, get home.', 'home', LINKS.prep);
    if(/^(explain|explained|explains)$/.test(a.lw) && /^(me|him|her|us|them)$/.test(b.lw)) add(a.s, b.e, 'grammatik', 'explain-to', 'Präposition', 'Man sagt „explain something to somebody“.', `${a.w} to ${b.w}`, LINKS.prep);
    if(/^(discuss|discussed)$/.test(a.lw) && b.lw === 'about') add(a.e, b.e, 'grammatik', 'discuss', 'Präposition', 'Nach „discuss“ steht kein „about“.', '', LINKS.prep);
    // Germanismen mit make
    if(/^(make|makes|made|making)$/.test(a.lw)){
      const rest = text.slice(b.s, b.s + 20).toLowerCase();
      const pick = (re, verb, tip) => { if(re.test(rest)){ const m = rest.match(re); add(a.s, b.s + m[0].length, 'wortwahl', 'make-do', 'Wortwahl', tip, verb); return true; } };
      pick(/^(a |some )?(photo|photos|picture|pictures)\b(?!\s+(frame|book))/, ({ make: 'take', makes: 'takes', made: 'took', making: 'taking' })[a.lw] + ' ' + rest.match(/^(a |some )?(photos?|pictures?)/)?.[0], 'Fotos „macht“ man im Englischen nicht – man sagt „take a photo“.')
        || pick(/^(my |your |his |her |our |their |the )?homework\b/, 'do ' + (rest.match(/^(my |your |his |her |our |their |the )?homework/)?.[0] || 'homework'), 'Hausaufgaben: „do your homework“.')
        || pick(/^(sport|sports)\b/, 'do sport', 'Sport treiben: „do sport“.')
        || pick(/^a (party)\b/, 'have a party', 'Eine Party feiern: „have a party“ oder „throw a party“.')
        || pick(/^a (pause|break)\b/, 'take a break', 'Eine Pause machen: „take a break“.')
        || pick(/^(holidays?|a holiday|vacation)\b/, 'go on holiday', 'Urlaub machen: „go on holiday“.');
    }
    // Yesterday went I (Wortstellung wie im Deutschen)
    if(/^(yesterday|today|then|tomorrow|now|later|afterwards|sometimes|often|usually)$/.test(a.lw) && c && /^(i|we|he|she|they|you|it)$/.test(c.lw) && (PAST_IRR.has(b.lw) || VERBS[b.lw] || S_FORMS.has(b.lw)) && !/^(do|does|did|have|has|had)$/.test(b.lw) && gap(b, c))
      add(b.s, c.e, 'grammatik', 'wortstellung', 'Wortstellung', 'Im Englischen bleibt die Reihenfolge Subjekt – Verb, auch wenn der Satz mit einer Zeitangabe beginnt: „Yesterday I went …“', `${c.w === 'i' ? 'I' : c.w} ${b.w}`, LINKS.order);
  }

  const PAT = [
    [/\b(i am|i'm|he is|she is|he's|she's|you are) \d+ years\b(?=\s*(?:[.!?,]|and\b|but\b|$))/gi, 'age', 'Nach der Zahl: „years old“ (oder „years“ weglassen).', m => m[0] + ' old'],
    [/\bit's to\b(?= (cold|hot|late|big|small|expensive|far))/gi, 'too', '„zu“ (zu sehr) heißt „too“.', () => "it's too"],
    [/(?<=^|[.!?]\s+|,\s*)your welcome\b(?=\s*(?:[.!?,]|$))/gi, 'youre', '„Gern geschehen“ = you’re welcome.', () => "You're welcome"],
    [/\bits (a|an|the|not)\b/gi, 'its', '„it’s“ = it is.', m => "It's " + m[1]],
    [/\btheir (is|are)\b/gi, 'there', '„es gibt“ = there is / there are.', m => 'there ' + m[1]],
    [/\b(taller|bigger|smaller|older|younger|faster|better|worse|more \w+) then\b(?= (?:me|you|him|her|us|them|i|he|she|we|they|my|your|his|our|their|the|a|an)\b)/gi, 'than', 'Beim Vergleich: „than“.', m => m[1] + ' than'],
    [/(?<!\b(?:the|a|his|her|my|your|their|our|no|free|good|what|all|as|everything|anything|best) (?:\w+ )?)\b(can|must|will|should|could|would) to\b(?! (the|a|an|my)\b)/gi, 'modal-to', 'Nach can, must, will … steht kein „to“.', m => m[1]],
    [/(?<!\b(?:the|a|his|her|my|your|their|our|free) )\b(will|would|don't|doesn't) can\b/gi, 'modal-can', 'Zwei Hilfsverben: benutze „be able to“ oder nur „can“ bzw. „can’t“.', m => /n't/.test(m[1]) ? "can't" : m[1] + ' be able to'],
    [/(?<!\b(?:the|a|this|that|his|her|my|your|their|our|free) )\b(can|must|will|should|could|would) (sings|goes|plays|likes|comes|does|has|swims|speaks|works|makes|takes)\b/gi, 'modal-s', 'Nach can, will … steht die Grundform.', m => m[1] + ' ' + Object.keys(VERBS).find(k => VERBS[k] === m[2].toLowerCase())],
    [/(?<!\b(?:do|did|does) )\b(am|is|are) (go|play|have|make|come|eat|watch)\b(?! (and|or)\b)/gi, 'be-base', 'Entweder „I go“ (ohne am/are) oder „I am going“.', m => m[2]],
    [/\blook(ing|s)? forward to (see|hear|meet)\b/gi, 'forward-ing', '„look forward to“ + -ing.', m => `look${m[1] || ''} forward to ${m[2]}ing`],
    [/(?<!\b(?:very|pretty) )(?:(?<!\bhow )\bmuch (brothers|sisters|friends|books|people|things|pets|animals)\b|(?<=\bhow )much (brothers|sisters|friends|books|people|things|pets|animals)\b(?= (?:do|does|are|did|have)\b))/gi, 'much-many', 'Zählbares: „many“.', m => 'many ' + (m[1] || m[2])],
    [/\bthis (people|children|men|women)\b(?!')/gi, 'these', 'Mehrzahl: „these“.', m => 'these ' + m[1]],
    [/\bthere is (many|two|three|four|five)\b/gi, 'there-are', 'Mehrzahl: „there are“.', m => 'there are ' + m[1]],
    [/\bthere are (a|an|one)\b(?! (lot|few|number|couple|or|hundred|thousand|million|dozen|good|great)\b)/gi, 'there-is', 'Einzahl: „there is“.', m => 'there is ' + m[1]],
    [/(?<=\b(?:is|are|am|was|were) )(?<!\bthere (?:is|are|was|were) )more (tall|big|small|old|young|fast|nice|happy|easy|cheap|long)\b(?!-| (people|things))|\bmore (tall|big|small|old|young|fast|nice|happy|easy|cheap|long)\b(?= than\b)/gi, 'er-form', 'Kurze Adjektive steigert man mit -er.', m => { const w = m[1] || m[3]; return ({ big: 'bigger', happy: 'happier', easy: 'easier', nice: 'nicer' })[w.toLowerCase()] || w + 'er'; }]
  ];
  PAT.forEach(([re, rule, tip, fix]) => { for(const m of text.matchAll(re)) add(m.index, m.index + m[0].length, 'grammatik', rule, 'Prüfen', tip, /^[A-Z]/.test(m[0]) ? cap(fix(m)) : fix(m)); });

  // Zeitform passt nicht zum Signalwort der Vergangenheit
  sentences.forEach(st => {
    if(!PAST_SIGNAL.test(st.t) || /\b(since|now|today|nowadays|says?|said|that)\b/i.test(st.t)) return;
    const SW = W.filter(t => t.s >= st.s && t.e <= st.e);
    for(let i = 0; i < SW.length - 1; i++){
      const a = SW[i], b = SW[i + 1];
      if(/^(i|we|you|they|he|she|it)$/.test(a.lw) && (VERBS[b.lw] || S_FORMS.has(b.lw) || /^(am|is|are)$/.test(b.lw)) && !/^(think|thinks|know|knows|hope|hopes|feel|feels|read|put|cut|hurt)$/.test(b.lw) && !(SW[i - 1] && BLOCK_BEFORE.test(SW[i - 1].lw))){
        if(out.some(f => f.s <= b.s && f.e >= b.e)) continue;
        const base = VERBS[b.lw] ? b.lw : Object.keys(VERBS).find(k => VERBS[k] === b.lw);
        const past = b.lw === 'am' || b.lw === 'is' ? 'was' : b.lw === 'are' ? 'were' : base && IRR[base] ? IRR[base][0] : base ? (base.endsWith('e') ? base + 'd' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ied' : base + 'ed') : null;
        add(b.s, b.e, 'grammatik', 'tense-past', 'Zeitform', 'Der Satz hat ein Signalwort für die Vergangenheit (z. B. yesterday, last …, ago). Dann steht das Verb im Simple Past.', past, LINKS.past);
      }
    }
  });

  // Überlappungen entfernen (erste Regel gewinnt)
  out.sort((x, y) => x.s - y.s || (y.e - y.s) - (x.e - x.s));
  const clean = [];
  out.forEach(f => { if(!clean.some(c => f.s < c.e && f.e > c.s)) clean.push(f); });
  return clean;
}

// ---------- Stil-Rückmeldung für den ganzen Text
const CONNECTORS = /\b(and|but|because|so|then|after that|first|finally|although|however|when|while|that's why|also|or|before|after|if|which|who|that|for example|in addition|on the other hand|in my opinion|I think)\b/gi;
const BORING = { nice: 'lovely, pleasant, friendly, beautiful', good: 'great, excellent, fantastic', bad: 'terrible, awful, horrible, disappointing',
  big: 'huge, enormous, large', small: 'tiny, little', thing: 'object, idea, item, activity', things: 'objects, ideas, activities', got: 'received, became, bought', get: 'receive, buy, become',
  'a lot': 'many, lots of, plenty of', very: 'really, extremely, incredibly', said: 'explained, shouted, whispered, answered', went: 'walked, ran, travelled, drove', like: 'love, enjoy, prefer', fun: 'exciting, enjoyable, entertaining', happy: 'glad, delighted, excited, cheerful', sad: 'unhappy, disappointed, upset' };
// Nur zählen (und Ersatzwörter anbieten), wenn das Wort in der gemeinten Bedeutung steht.
// like als Verb (I like …) – nicht „is like a friend“, „looks like“, „would like“, „animals like dogs“
// p = Wort davor, n = Wort danach (klein), ends = Satzgrenze dazwischen
const SENSE = {
  like: (p, n) => /^(i|you|we|they|don't|didn't|do|really|also|still|always|never|both|all|usually|often|sometimes)$/.test(p),
  very: (p, n) => n !== 'much' && n !== 'well',
  got: (p, n) => !/^(have|has|had|i've|you've|we've|they've|he's|she's|it's|haven't|hasn't)$/.test(p) && /^(a|an|the|my|your|his|her|our|their|some|lots|many|new|two|three|presents?)$/.test(n),
  get: (p, n) => /^(a|an|the|my|your|his|her|our|their|some|lots|many|new|presents?)$/.test(n),
  went: (p, n) => /^(to|into|by|with|from|across|along|through|around|home|back)$/.test(n),
  fun: (p, n) => /^(is|was|are|were|be|very|so|really)$/.test(p),
  good: (p, n) => !/^(morning|afternoon|evening|night|luck|bye)$/.test(n),
  nice: (p, n) => n !== 'to' && n !== 'and',
  happy: (p, n) => n !== 'birthday' && n !== 'new',
  thing: (p, n) => true, things: (p, n) => true
};
// Ersatzwörter passend zur Stelle (I like to swim → love/prefer, nicht „enjoy to swim“)
const fixFor = (k, p, n) => {
  if(k === 'like') return n === 'to' ? ['love', 'prefer'] : /^(you|him|them|me|us)$/.test(n) ? ['love', 'really like'] : ['love', 'enjoy', 'prefer'];
  if(k === 'got') return ['received', 'bought'];
  if(k === 'get') return ['receive', 'buy'];
  if(k === 'went') return n === 'home' || n === 'back' ? ['walked', 'ran', 'drove'] : BORING[k].split(', ');
  return BORING[k].split(', ');
};
const STOP = new Set('the a an and or but so to of in on at for with my your his her our their it is are was were be been i you he she we they me him us them this that there then very not do does did have has had can will just from as by up out about all some what when who how which if because'.split(' '));

export function stats(raw){
  const text = raw.replace(/’/g, "'");
  const W = words(text);
  const sents = text.split(/[.!?]+(?:\s|$)|\n+/).map(s => s.trim()).filter(s => /[A-Za-z]/.test(s));
  const content = W.filter(t => !STOP.has(t.lw) && t.lw.length > 2);
  const uniq = new Set(content.map(t => t.lw));
  const conn = (text.match(CONNECTORS) || []).map(x => x.toLowerCase());
  return { words: W.length, sentences: sents.length, avg: sents.length ? W.length / sents.length : 0, variety: content.length ? uniq.size / content.length : 1,
    connectors: [...new Set(conn)], sents };
}

export function styleNotes(raw){
  const text = raw.replace(/’/g, "'"), W = words(text), st = stats(raw), notes = [];
  if(st.words < 25) return { notes, marks: [] };
  const marks = [];
  // langweilige / sehr häufige Wörter
  const count = {};
  W.forEach(t => { count[t.lw] = (count[t.lw] || 0) + 1; });
  // Nachbarwörter innerhalb desselben Satzes
  const near = i => { const t = W[i], pv = W[i - 1], nx = W[i + 1];
    const p = pv && !/[.!?;:]/.test(text.slice(pv.e, t.s)) ? pv.lw : '', n = nx && !/[.!?;:,]/.test(text.slice(t.e, nx.s)) ? nx.lw : '';
    return [p, n]; };
  const lot = (text.match(/\ba lot of\b/gi) || []).length;
  Object.keys(BORING).forEach(k => {
    if(k === 'a lot'){ if(lot >= 2) notes.push({ cat: 'wortwahl', text: `„a lot of“ kommt ${lot}-mal vor. Abwechslung: lots of, plenty of, many (bei zählbaren Dingen), much (bei nicht zählbaren).` }); return; }
    const hits = W.map((t, i) => ({ t, i })).filter(({ t, i }) => t.lw === k && (!SENSE[k] || SENSE[k](...near(i))));
    const n = hits.length;
    if(n >= (k === 'very' || k === 'like' || k === 'went' || k === 'said' ? 3 : 2)) {
      notes.push({ cat: 'wortwahl', text: `„${k}“${k === 'like' ? ' (= mögen)' : ''} kommt ${n}-mal vor. Abwechslung: ${BORING[k]}.` });
      hits.slice(1).forEach(({ t, i }) => marks.push({ s: t.s, e: t.e, cat: 'wortwahl', rule: 'wortfeld-' + k, title: 'Wortwahl', tip: `Probier ein genaueres Wort statt „${t.w}“.`, fix: fixFor(k, ...near(i)), src: 'stil' }));
    }
  });
  // Wortwiederholung
  Object.entries(count).forEach(([w, n]) => {
    if(n >= 3 && !STOP.has(w) && !BORING[w] && w.length > 3 && !/^(people|school|friend|friends|english)$/.test(w) && n / st.words > .04)
      notes.push({ cat: 'stil', text: `„${w}“ wiederholt sich (${n}-mal). Manchmal hilft ein Pronomen (it, they, he, she) oder ein anderes Wort.` });
  });
  // gleiche Satzanfänge
  const starts = st.sents.map(s => (s.match(/^[A-Za-z']+/) || [''])[0].toLowerCase());
  for(let i = 2; i < starts.length; i++) if(starts[i] && starts[i] === starts[i - 1] && starts[i] === starts[i - 2]){
    notes.push({ cat: 'stil', text: `Mehrere Sätze hintereinander beginnen mit „${cap(starts[i])}“. Abwechslung: Then …, After that …, In the morning …, Usually …` }); break; }
  // Satzlänge & Verbindungswörter
  if(st.sentences >= 5 && st.avg < 5.5) notes.push({ cat: 'stil', text: 'Deine Sätze sind sehr kurz. Verbinde manche mit and, but, because oder when.' });
  if(st.sentences >= 5 && st.connectors.filter(c => c !== 'and').length < 2) notes.push({ cat: 'stil', text: 'Nutze mehr Verbindungswörter, z. B. because, but, so, then, after that, when.' });
  st.sents.forEach(s => { const n = (s.match(/[A-Za-z']+/g) || []).length; if(n > 32) notes.push({ cat: 'stil', text: `Ein Satz ist sehr lang (${n} Wörter). Teile ihn in zwei Sätze.` }); });
  const andThen = (text.match(/\band then\b/gi) || []).length;
  if(andThen >= 3) notes.push({ cat: 'stil', text: `„and then“ steht ${andThen}-mal im Text. Abwechslung: after that, later, finally, a few minutes later.` });
  return { notes, marks };
}
