// Indirekte-Rede-Trainer: Zeiten zurückversetzen, Fragen, Aufforderungen, Zeit- und Ortsangaben
import { trainer } from '../ex/trainer.js';
import { third, ing, past, pp } from '../gen.js';

const SPEAKERS = [['Tom', 'he', 'his', 'him'], ['Emma', 'she', 'her', 'her'], ['My parents', 'they', 'their', 'them'], ['Our teacher', 'she', 'her', 'her'],
  ['Grandpa', 'he', 'his', 'him'], ['Lisa and Ben', 'they', 'their', 'them'], ['My best friend', 'she', 'her', 'her']];
// Handlungen (my → his/her im Bericht), 3. Feld: Zeiten, in denen der Satz natürlich klingt
const ACT = [['like', 'pizza', 'present past'], ['play', 'football every weekend', 'present past will goingto can'], ['live', 'in Leipzig', 'present past will goingto'],
  ['need', 'a new phone', 'present past will'], ['love', 'horror films', 'present past'], ['know', 'the answer', 'present past'],
  ['visit', '{my} grandparents', 'progressive past perfect will goingto can'], ['watch', 'a film', 'progressive past perfect will goingto can'], ['wait', 'for the bus', 'progressive past will can'],
  ['work', 'on {my} project', 'progressive past perfect will goingto can'], ['lose', '{my} keys', 'past perfect'], ['finish', '{my} homework', 'past perfect will goingto can'],
  ['buy', 'a new bike', 'progressive past perfect will goingto can'], ['see', 'a whale', 'past perfect'], ['forget', '{my} umbrella', 'past perfect'],
  ['help', 'the neighbours', 'present progressive past perfect will goingto can'], ['write', 'a story', 'progressive past perfect will goingto can'], ['read', 'the whole book', 'past perfect will goingto can'],
  ['speak', 'French', 'present past can'], ['go', 'to the cinema', 'progressive past will goingto can'], ['clean', 'the kitchen', 'progressive past perfect will goingto can'],
  ['make', 'a cake', 'progressive past perfect will goingto can'], ['meet', 'an old friend', 'progressive past perfect will goingto'], ['win', 'the match', 'past perfect will goingto can']];
const QACT = [['play', 'football'], ['go', 'to the cinema'], ['eat', 'pizza'], ['watch', 'TV'], ['meet', '{your} friends'], ['read', 'comics'], ['do', '{your} homework'],
  ['visit', '{your} grandparents'], ['practise', 'the piano'], ['go', 'swimming'], ['buy', '{your} clothes'], ['study', 'for tests']];
const STATIVE = /^(like|live|need|love|know)$/;
// Zeit in der direkten Rede → Zeit im Bericht
const TS = {
  present: { name: 'Simple Present → Simple Past', q: (v, we) => we ? v : v, d: (v, we) => `${we ? 'We' : 'I'} ${v}`, r: v => past(v) },
  progressive: { name: 'Present Progressive → Past Progressive', d: (v, we) => `${we ? 'We are' : "I'm"} ${ing(v)}`, r: (v, pl) => `${pl ? 'were' : 'was'} ${ing(v)}` },
  past: { name: 'Simple Past → Past Perfect', d: (v, we) => `${we ? 'We' : 'I'} ${past(v)}`, r: v => `had ${pp(v)}` },
  perfect: { name: 'Present Perfect → Past Perfect', d: (v, we) => `${we ? "We've" : "I've"} ${pp(v)}`, r: v => `had ${pp(v)}` },
  will: { name: 'will → would', d: (v, we) => `${we ? 'We' : 'I'} will ${v}`, r: v => `would ${v}` },
  can: { name: 'can → could', d: (v, we) => `${we ? 'We' : 'I'} can ${v}`, r: v => `could ${v}` },
  goingto: { name: 'am going to → was going to', d: (v, we) => `${we ? "We're" : "I'm"} going to ${v}`, r: (v, pl) => `${pl ? 'were' : 'was'} going to ${v}` }
};
const TIMES = [['tomorrow', 'the next day', 'the following day'], ['yesterday', 'the day before', 'the previous day'], ['next week', 'the following week', 'the next week'],
  ['last week', 'the week before', 'the previous week'], ['now', 'then', 'at that time'], ['today', 'that day'], ['here', 'there'], ['this morning', 'that morning'], ['two days ago', 'two days before', 'two days earlier']];
const CMD = [['Tidy your room!', 'tidy {his} room'], ['Close the window, please.', 'close the window'], ["Don't be late!", 'not be late'], ['Do your homework!', 'do {his} homework'],
  ["Don't touch that!", 'not touch that'], ['Be quiet!', 'be quiet'], ['Wash your hands!', 'wash {his} hands'], ["Don't forget your keys!", 'not forget {his} keys'],
  ['Turn off the TV!', 'turn off the TV'], ['Call me later!', 'call {him} later'], ["Don't eat all the biscuits!", 'not eat all the biscuits'], ['Hurry up!', 'hurry up']];
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

function make(f, recent){
  for(let i = 0; i < 40; i++){
    const task = pick(f.aufgaben), [S, pro, poss] = pick(SPEAKERS), pl = pro === 'they', we = pl;
    let t;
    if(task === 'aussage'){
      const tk = pick(f.zeiten), [v, c0, ok] = pick(ACT);
      if(!ok.split(' ').includes(tk)) continue;
      const c = c0.replace('{my}', we ? 'our' : 'my'), cr = c0.replace('{my}', poss);
      const direct = `${S} said, "${TS[tk].d(v, we)} ${c}."`;
      const r = TS[tk].r(v, pl);
      t = { type: 'blanks', sentence: `${direct} → ${S} said that ${pro} ___ (${v}) ${cr}.`, blanks: [[r]], badge: TS[tk].name, info: `Zurückversetzen: ${TS[tk].name}` };
    }
    if(task === 'frage'){
      const [v, c0] = pick(QACT), cq = c0.replace('{your}', 'your'), cr = c0.replace('{your}', 'my');
      const wh = pick(['', 'Where', 'Why', 'When', 'How often']);
      if(wh === 'Where' && /visit|homework|clothes/.test(`${v} ${c0}`)) continue;
      const direct = wh ? `${S} asked, "${wh} do you ${v} ${cq}?"` : `${S} asked, "Do you ${v} ${cq}?"`;
      t = { type: 'blanks', sentence: `${direct} → ${S} asked me ${wh ? wh.toLowerCase() : 'if'} I ___ (${v}) ${cr}.`, blanks: [[past(v)]], badge: 'Frage', info: wh ? 'Fragewort bleibt, danach Aussage-Satzstellung (ohne do), Zeit zurückversetzen.' : 'Ja/Nein-Frage → if/whether + Aussage-Satzstellung, Zeit zurückversetzen.' };
    }
    if(task === 'befehl'){
      const [d, r] = pick(CMD), neg = r.startsWith('not ');
      const said = r.replace(/\{his\}/g, 'my').replace(/\{him\}/g, pro === 'they' ? 'them' : pro === 'he' ? 'him' : 'her');
      const ans = neg ? `not to ${said.slice(4).split(' ')[0]}` : `to ${said.split(' ')[0]}`;
      const rest = (neg ? said.slice(4) : said).split(' ').slice(1).join(' ');
      t = { type: 'blanks', sentence: `${S} said, "${d}" → ${S} told me ___${rest ? ' ' + rest : ''}.`, blanks: [[ans]], badge: 'Aufforderung', info: neg ? 'Verbot: tell somebody not to + Grundform' : 'Aufforderung: tell somebody to + Grundform' };
    }
    if(task === 'zeit'){
      const [d, ...r] = pick(TIMES), [v, c1] = pick(ACT.filter(a => !STATIVE.test(a[0]) && !/\{my\}/.test(a[1]))), c0 = c1.replace(' every weekend', '');
      // Ablenker, die nicht auch richtig sein könnten
      const near = /^(now|today|this morning)$/.test(d) ? /^(then|that day|that morning)$/ : null;
      const other = shuffle(TIMES.filter(x => x[0] !== d && !near?.test(x[1]))).slice(0, 2).map(x => x[1]);
      const opts = shuffle([r[0], d, ...other].filter((x, i, a) => a.indexOf(x) === i)).slice(0, 4);
      if(!opts.includes(r[0])) continue;
      const tense = /tomorrow|next week|here/.test(d) ? ['I will ' + v, 'would ' + v] : d === 'now' ? ["I'm " + ing(v), (pl ? 'were ' : 'was ') + ing(v)] : ['I ' + past(v), 'had ' + pp(v)];
      const direct = `${S} said, "${tense[0].replace(/^I/, we ? 'We' : 'I').replace("We'm", "We're")} ${c0} ${d}."`;
      t = { type: 'mc', lead: direct, question: `${S} said that ${pro} ${tense[1]} ${c0} ___.`, options: opts, correct: opts.indexOf(r[0]), badge: 'Zeit- und Ortsangaben', info: `${d} → ${r.join(' / ')}` };
    }
    if(!t) continue;
    t.key = t.sentence || t.lead;
    if(recent.includes(t.key)) continue;
    return t;
  }
  return null;
}

export const reportedtrainer = trainer({
  key: 'tr_reported',
  filters: [
    { id: 'aufgaben', label: 'Aufgaben', kind: 'multi', options: [['aussage', 'Aussagen'], ['frage', 'Fragen'], ['befehl', 'Aufforderungen'], ['zeit', 'Zeit- und Ortsangaben']], allLabel: 'alle Aufgaben' },
    { id: 'zeiten', label: 'Zeiten', kind: 'multi', options: Object.entries(TS).map(([k, v]) => [k, v.name.split(' → ')[0]]), allLabel: 'alle Zeiten' }
  ],
  defaults: () => ({ aufgaben: ['aussage', 'frage', 'befehl', 'zeit'], zeiten: Object.keys(TS) }),
  make,
  rule: () => '#/grammatik/strukturen/indirekte-rede'
});
