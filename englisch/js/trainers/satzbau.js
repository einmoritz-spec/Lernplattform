// Satzbau-Trainer: Wörter in die richtige Reihenfolge bringen (Sätze kommen aus dem Zeiten-Generator)
import { trainer } from '../ex/trainer.js';
import { tenseTask, TENSES } from '../gen.js';

const GROUPS = { gegenwart: ['simple-present', 'present-progressive', 'present-perfect', 'present-perfect-progressive'],
  vergangenheit: ['simple-past', 'past-progressive', 'past-perfect'], zukunft: ['will-future', 'going-to'] };
// Nur diese Wörter werden am Satzanfang klein geschrieben (Namen und Ausrufe wie „Look!“ bleiben groß)
const LOWER = /^(The|My|Our|He|She|We|We've|They|You|It|A|An|Do|Does|Did|Is|Are|Was|Were|Will|Has|Have|Had|Why|What|Where|When|How|At|In|On|This|Two|Last|While|After|By|If|As|Maybe|Yesterday|Neither|Somebody)$/;

// Zeitangaben dürfen am Satzanfang oder -ende stehen, Nebensätze vor oder nach dem Hauptsatz
const TIME = "(?:at (?:\\d{1,2}(?: p\\.m\\.|:\\d\\d)|(?:seven|eight|nine|ten)(?: o'clock)?)(?: (?:last night|yesterday|tonight|tomorrow|every morning))?"
  + "|this time (?:yesterday|tomorrow|next week)|the day before yesterday|yesterday|today|tomorrow|tonight|last (?:weekend|week|night|summer)|next (?:saturday|summer|week)|this (?:week|weekend|month)"
  + "|two days ago|in (?:\\d{4}|the (?:morning|afternoon|evening))|every (?:weekend|summer|morning|afternoon)|on (?:saturdays|sundays|fridays)|(?:twice|three times) (?:a week|this year)"
  + "|right now|at the moment|now|for two hours|since (?:nine o'clock|monday|this morning)|all (?:morning|afternoon)|by (?:friday|tonight|2040|(?:six|eight|ten) o'clock)|during the week|after school)";
const AT_START = new RegExp(`^(${TIME}),? (.+)$`, 'i'), AT_END = new RegExp(`^(.+?) (${TIME})$`, 'i');
function moves(s){
  const out = [];
  let m;
  // einzelne Teilsätze („…, but today …“): Zeitangabe innerhalb des Teilsatzes verschieben
  const parts = s.split(/(?<=,) (?=but |so )/);
  parts.forEach((part, i) => {
    const [, link = '', body, comma = ''] = part.match(/^((?:but|so) )?(.*?)(,)?$/);
    const put = x => out.push(parts.map((q, j) => j === i ? link + x + comma : q).join(' '));
    if((m = body.match(AT_START))) put(`${m[2]} ${m[1]}`);
    if((m = body.match(AT_END)) && !/^(?:while|when|by the time|after|as soon as|if)$/i.test(m[1])) put(`${m[2]} ${m[1]}`);
  });
  if((m = s.match(/^((?:while|when|by the time|after|as soon as|if) [^,]+), (.+)$/i))) out.push(`${m[2]} ${m[1]}`);
  else if((m = s.match(/^([^,]+?) ((?:while|when|by the time|as soon as|if) [^,]+)$/i))) out.push(`${m[2]} ${m[1]}`);
  return out;
}
export function orderAlts(s){
  const all = new Set([s]);
  for(let n = 0; n < 2; n++) for(const x of [...all]) moves(x).forEach(y => all.add(y));
  all.delete(s);
  return [...all];
}

function make(f, recent){
  for(let i = 0; i < 30; i++){
    const tenses = f.zeiten.flatMap(z => GROUPS[z]);
    const t = tenseTask({ tenses, kinds: f.satzart, level: f.laenge === 'lang' ? 3 : 2, recent });
    // Lösung einsetzen, Hinweise und Markierungen entfernen
    let k = 0;
    let s = t.sentence.replace(/___(\s*\([^)]*\))?/g, () => t.blanks[k++][0]).replace(/\[|\]/g, '').replace(/\s+/g, ' ').trim();
    if(/[–—]/.test(s) || /\. /.test(s)) continue;   // Sätze mit Einschub sind zum Bauen ungeeignet
    const end = (s.match(/[.?!]$/) || [''])[0];
    s = s.slice(0, s.length - end.length);
    const tokens = s.split(' ');
    if(f.laenge === 'kurz' && tokens.length > 8) continue;
    if(tokens.length < 4 || tokens.length > 16) continue;
    if(LOWER.test(tokens[0].replace(/,/g, ''))) tokens[0] = tokens[0].charAt(0).toLowerCase() + tokens[0].slice(1);
    const answer = s;
    if(recent.includes(answer)) continue;
    // Fragen beginnen nicht mit der Zeitangabe („Yesterday did you …?“)
    const alts = end === '?' ? [] : orderAlts(answer);
    return { type: 'order', tokens, answer, alts, end, badge: t.tense, info: `${t.tense} – ${t.why}`, topic: t.topic, key: answer };
  }
  return null;
}

export const satzbautrainer = trainer({
  key: 'tr_satzbau',
  filters: [
    { id: 'satzart', label: 'Satzart', kind: 'multi', options: [['aff', 'Aussage'], ['neg', 'Verneinung'], ['q', 'Frage']], allLabel: 'alle Satzarten' },
    { id: 'zeiten', label: 'Zeiten', kind: 'multi', options: [['gegenwart', 'Gegenwart'], ['vergangenheit', 'Vergangenheit'], ['zukunft', 'Zukunft']], allLabel: 'alle Zeiten' },
    { id: 'laenge', label: 'Länge', kind: 'one', options: [['kurz', 'kurz'], ['mittel', 'mittel'], ['lang', 'lang (zwei Satzteile)']] }
  ],
  defaults: k => ({ satzart: ['aff', 'neg', 'q'], zeiten: k && k < 6 ? ['gegenwart', 'vergangenheit'] : ['gegenwart', 'vergangenheit', 'zukunft'], laenge: k && k < 7 ? 'kurz' : 'mittel' }),
  make,
  rule: t => t.topic ? `#/grammatik/zeiten/${t.topic}` : null
});
export { TENSES };
