// Prüft die Antwortprüfung (js/check.js): richtige und falsche Paare und alle Lösungen aus data/.
// Aufruf:  node tools/check_pruefen.mjs
import { readFileSync, readdirSync } from 'node:fs';
// check.js hat keine Importe; so lädt Node sie ohne package.json
const { norm, same, numTokens } = await import('data:text/javascript,' + encodeURIComponent(readFileSync(new URL('../js/check.js', import.meta.url), 'utf8')));

// [Eingabe, Lösung] – muss richtig sein
const RICHTIG = [
  ["I'd gone", "I had gone"], ["I had gone", "I'd gone"], ["I'd go", "I would go"], ["I would go", "I'd go"],
  ["she'd have won", "she would have won"], ["we'd not missed", "we had not missed"], ["he'd never been there", "he had never been there"],
  ["there'd been a storm", "there had been a storm"], ["there'd be trouble", "there would be trouble"], ["that'd be great", "that would be great"],
  ["that'd happened before", "that had happened before"], ["I'd already left", "I had already left"], ["I'd finished", "I had finished"],
  ["I'd like a tea", "I would like a tea"], ["you'd better go", "you had better go"], ["I'd rather stay", "I would rather stay"],
  ["they'd come", "they had come"], ["they'd come", "they would come"], ["I'd put it there", "I had put it there"],
  ["had gone", "'d gone"], ["'d gone", "had gone"], ["Tom'd gone home", "Tom had gone home"], ["I'd a great idea", "I had a great idea"],
  ["Tom's playing football", "Tom is playing football"], ["Lisa's got a dog", "Lisa has got a dog"], ["Lisa's happy", "Lisa is happy"],
  ["When's she coming?", "When is she coming?"], ["The baby is crying", "The baby's crying"], ["My sister has got a big room", "My sister's got a big room"],
  ["My brother is going to watch a match", "My brother's going to watch a match"], ["Tom's been ill", "Tom has been ill"],
  ["The teacher's gone home", "The teacher has gone home"], ["my friend's a nurse", "my friend is a nurse"], ["Sam's finished", "Sam has finished"],
  ["he's got", "he has got"], ["he's gone", "he has gone"], ["he's gone", "he is gone"], ["it's made of wood", "it is made of wood"],
  ["it is raining", "it's raining"], ["what's happened", "what has happened"], ["she's not here", "she is not here"],
  ["let's go", "let us go"], ["let us go", "let's go"], ["OK, let's start", "OK, let us start"],
  ["isn't", "is not"], ["doesn't like", "does not like"], ["won't", "will not"], ["can't", "cannot"], ["mustn't", "must not"], ["shan't", "shall not"],
  ["I'm tired", "I am tired"], ["they're here", "they are here"], ["we've seen it", "we have seen it"], ["I'll do it", "I will do it"],
  ["Yes, I am.", "Yes, I am."], ["mustn´t", "must not"], ["don’t", "do not"],
  ["well known", "well-known"], ["well-known", "well known"], ["wellknown", "well-known"], ["part time job", "part-time job"],
  ["a five-year-old boy", "a five year old boy"], ["e-mail", "email"], ["twenty one", "twenty-one"], ["21", "twenty-one"], ["twenty-one", "21"],
  ["80,000", "eighty thousand"], ["80000", "80,000"], ["two thousand and five", "2005"], ["a hundred and", "a hundred and"], ["one hundred", "100"], ["at 7", "at seven"],
  ["instalment", "installment"], ["installment", "instalment"], ["colour", "color"], ["criticised", "criticized"], ["cafe", "café"], ["neighbour's cat", "neighbor's cat"],
  ["mum", "mom"], ["my mum's car", "my mom's car"], ["my grandma's house", "my grandmother's house"], ["my granny's house", "my grandma's house"],
  ["the children's room", "the kids' room"], ["the movie's end", "the film's end"],
  ["We will stay inside if it rains.", "If it rains, we will stay inside."], ["If it rains, we will stay inside.", "We will stay inside if it rains."],
  ["I'll call you when I arrive", "When I arrive, I'll call you."], ["When I arrive, I will call you", "I'll call you when I arrive."],
  ["He stayed at home because he was ill.", "Because he was ill, he stayed at home."], ["Because he was ill he stayed at home", "He stayed at home because he was ill."],
  ["Although it was cold, we went swimming.", "We went swimming although it was cold."], ["She sang while she was cooking", "While she was cooking, she sang."],
  ["We will go even if it rains", "Even if it rains, we will go."], ["What would you do if you won?", "If you won, what would you do?"],
  ["Yesterday I saw him", "I saw him yesterday."], ["I saw him yesterday", "Yesterday I saw him."], ["Did you see him yesterday?", "Did you see him yesterday?"],
  ["Now I am busy", "I am busy now."], ["He said he was tired", "He said that he was tired."], ["He said that he was tired", "He said he was tired."]
];
// [Eingabe, Lösung] – muss falsch bleiben
const FALSCH = [
  ["his", "he's"], ["he's", "his"], ["its", "it's"], ["it's", "its"], ["your", "you're"], ["you're", "your"], ["their", "they're"], ["there", "their"],
  ["whose", "who's"], ["who's", "whose"], ["lets go", "let's go"], ["let's go", "lets go"], ["They let's go", "They let us go"],
  ["I'd go", "I had gone"], ["I'd gone", "I would go"], ["I would gone", "I had gone"], ["I would gone", "I'd gone"], ["I had go", "I would go"], ["I had go", "I'd go"],
  ["I would finished", "I had finished"], ["I had like a tea", "I'd like a tea"], ["you would better go", "you'd better go"], ["I had rather stay", "I'd rather stay"],
  ["I would been there", "I'd been there"], ["I had be there", "I'd be there"], ["I'd went", "I had gone"], ["I'd gone", "I would have gone"],
  ["would gone", "had gone"], ["I would never been", "I'd never been"], ["there had be trouble", "there'd be trouble"],
  ["he willn't come", "he will not come"], ["He willn't come.", "He won't come."], ["I amn't sure", "I am not sure"], ["I ain't sure", "I am not sure"],
  ["he doesnt know", "he doesn't know"], ["he don't know", "he doesn't know"], ["she isn't", "she wasn't"],
  ["Yes, I'm.", "Yes, I am."], ["Yes, he's", "Yes, he is."], ["Yes, I'd", "Yes, I had."],
  ["Tom is car", "Tom's car"], ["Tom has car", "Tom's car"], ["my father is car", "my father's car"], ["my father has car", "my father's car"],
  ["Tom's car", "Toms car"], ["Toms car", "Tom's car"], ["Tom car", "Tom's car"], ["my sister is room", "my sister's room"],
  ["The article is tone", "The article's tone"], ["the childrens room", "the children's room"], ["the man is dog", "the man's dog"],
  ["he's a car", "he has a car"], ["Lisa's a dog", "Lisa has a dog"], ["he is got", "he's got"], ["he is been ill", "he has been ill"],
  ["Tom is go", "Tom goes"], ["he has playing", "he's playing"], ["she is finished it yesterday", "she finished it yesterday"],
  ["goes", "go"], ["go", "goes"], ["has gone", "had gone"], ["will go", "would go"], ["is playing", "plays"], ["was", "were"], ["did not went", "did not go"],
  ["a information", "information"], ["informations", "information"], ["an hour", "a hour"], ["childs", "children"], ["more better", "better"],
  ["well unknown", "well-known"], ["wellknown", "well known"], ["twenty", "twenty-one"], ["one twenty", "twenty-one"], ["800", "80,000"], ["8000", "eighty thousand"],
  ["3 5", "35"], ["3.5", "35"], ["nineteen", "ninety"], ["thirteen", "thirty"], ["instal", "instalment"],
  ["We will stay inside when it rains.", "If it rains, we will stay inside."], ["It rains if we will stay inside.", "If it rains, we will stay inside."],
  ["If we will stay inside, it rains.", "If it rains, we will stay inside."], ["If it will rain we stay inside", "If it rains, we will stay inside."],
  ["we stay inside will if it rains", "If it rains, we will stay inside."], ["If he is coming I don't know", "I don't know if he is coming."],
  ["When he arrives, ask him", "Ask him when he arrives."], ["When we met I remember the day", "I remember the day when we met."],
  ["Of the rain, we stayed because", "We stayed because of the rain."], ["Yesterday did you see him?", "Did you see him yesterday?"],
  ["Now what are you doing?", "What are you doing now?"], ["He said was true", "He said that was true."], ["I saw yesterday him", "I saw him yesterday."],
  ["He was tired said he", "He said he was tired."], ["you are here", "are you here"], ["", "a"], ["a", "an"], ["the", "a"], ["-", "the"], ["some", "any"]
];

let fehler = 0;
const melde = t => { fehler++; console.log('✗ ' + t); };
RICHTIG.forEach(([g, s]) => same(g, [s]) || melde(`sollte richtig sein: „${g}“ für „${s}“`));
FALSCH.forEach(([g, s]) => same(g, [s]) && melde(`sollte falsch sein: „${g}“ für „${s}“`));
// Diktat-Hilfe: Zahlen über Satzzeichen hinweg nicht zusammenziehen
if(numTokens('I am twenty. Two of us'.split(' ')).map(t => t.k).join(' ') !== 'i am 20 2 of us') melde('numTokens zieht Zahlen über einen Punkt zusammen');

// alle Lösungen in data/
let loesungen = 0, optionen = 0, dateien = 0;
const root = new URL('../data/', import.meta.url);
const strings = a => Array.isArray(a) && a.length && a.every(x => typeof x === 'string');
function alle(liste, wo){ liste.forEach(a => { if(!a.trim()) return; loesungen++; if(!same(a, liste)) melde(`${wo}: Lösung „${a}“ wird nicht angenommen`); }); }
function walk(o, wo){
  if(Array.isArray(o)) return o.forEach(x => walk(x, wo));
  if(!o || typeof o !== 'object') return;
  for(const k of ['answers', 'correctAnswers']) if(strings(o[k])) alle(o[k], wo);
  if(Array.isArray(o.blanks)) o.blanks.forEach(b => strings(b) && alle(b, wo));
  if(typeof o.answer === 'string') alle([o.answer], wo);
  // Multiple Choice: keine falsche Option darf als gleich zur richtigen gelten
  if(Array.isArray(o.options) && typeof o.correctIndex === 'number'){
    // (Optionen werden angeklickt; unterscheiden sie sich nur in Großschreibung, Komma oder Bindestrich
    // wie bei Wortbetonung und Relativsätzen, ist genau das die Aufgabe)
    const r = String(o.options[o.correctIndex]), bare = s => String(s).toLowerCase().replace(/[-,]/g, '');
    o.options.forEach((x, i) => {
      if(i === o.correctIndex || bare(x) === bare(r)) return;
      // dieselben Wörter, nur andere Satzzeichen, Kurzform oder Reihenfolge: genau das wird dort gefragt
      const woerter = s => norm(s).split(' ').sort().join(' ');
      if(woerter(x) === woerter(r)) return;
      optionen++;
      if(same(String(x), [r])) melde(`${wo}: falsche Option „${x}“ gilt als „${r}“`);
    });
  }
  // Fehler finden: der Satz mit dem Fehler darf nicht als Lösung gelten
  if(typeof o.sentence === 'string' && o.wrong !== undefined && strings(o.answers)){
    const w = o.sentence.split(' '), i = [].concat(o.wrong)[0];
    o.answers.forEach(a => { const fix = w.map((x, k) => k === i ? a + (x.match(/[.,!?]+$/)?.[0] || '') : x).join(' ');
      if([].concat(o.wrong).length === 1 && fix !== o.sentence && same(o.sentence, [fix])) melde(`${wo}: Fehlersatz „${o.sentence}“ gilt als richtig`); });
  }
  Object.values(o).forEach(v => walk(v, wo));
}
for(const f of readdirSync(root, { recursive: true }).filter(f => f.endsWith('.json'))){
  dateien++;
  walk(JSON.parse(readFileSync(new URL(f, root), 'utf8')), f);
}
console.log(`${RICHTIG.length} richtige und ${FALSCH.length} falsche Paare, ${loesungen} Lösungen und ${optionen} falsche Optionen aus ${dateien} Dateien`);
console.log(fehler ? `${fehler} Problem(e).` : '✓ alles in Ordnung.');
process.exit(fehler ? 1 : 0);
