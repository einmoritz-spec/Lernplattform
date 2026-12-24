// Präpositionen-Trainer: Zeit (in/on/at), Ort, Adjektiv + Präposition, Verb + Präposition
import { trainer } from '../ex/trainer.js';

const pick = a => a[Math.floor(Math.random() * a.length)];
// Zeit: [Präposition, Ausdrücke], dazu passende Satzrahmen
const TIME = {
  at: ['seven o\'clock', 'half past three', 'midnight', 'lunchtime', 'night', 'the weekend', 'Christmas', 'noon', 'the end of the lesson', 'sunrise'],
  on: ['Monday', 'Friday evening', 'my birthday', '12 May', 'Christmas Day', 'Sunday morning', 'New Year\'s Eve', 'the first day of school', 'Tuesdays'],
  in: ['May', '2015', 'the summer', 'the morning', 'the evening', 'winter', 'the 21st century', 'the afternoon', 'the holidays', 'the 1990s']
};
// Satzrahmen, die zum Zeitausdruck passen
const CLOCK = ['seven o\'clock', 'half past three', 'midnight', 'lunchtime', 'noon', 'sunrise'];
const REGULAR = ['night', 'the morning', 'the evening', 'the afternoon', 'winter', 'the summer', 'Tuesdays', 'the weekend'];
const TFRAME_CLOCK = ['Let\'s meet ___ {x}.', 'The train leaves ___ {x}.', 'The alarm went off ___ {x}.', 'We have to be there ___ {x}.'];
const TFRAME_REGULAR = ['I often feel tired ___ {x}.', 'My cousins sometimes visit us ___ {x}.', 'The streets are very quiet ___ {x}.'];
const TFRAME_DATE = ['The museum is closed ___ {x}.', 'We are having a party ___ {x}.', 'My cousins are going to visit us ___ {x}.', 'Something strange happened ___ {x}.'];
const TFRAME_PAST = { '2015': ['My sister was born ___ {x}.', 'This house was built ___ {x}.', 'My parents got married ___ {x}.'],
  'the 21st century': ['Smartphones changed our lives ___ {x}.'], 'the 1990s': ['My parents went to school ___ {x}.', 'This song was very popular ___ {x}.'] };
TFRAME_PAST['the end of the lesson'] = ['Please hand in your tests ___ {x}.', 'We can talk about it ___ {x}.'];
const timeFrames = x => TFRAME_PAST[x] || (CLOCK.includes(x) ? TFRAME_CLOCK : REGULAR.includes(x) ? TFRAME_REGULAR : TFRAME_DATE);
// Ort: Satz | Lösung. Der deutsche Hinweis legt fest, welche Lage gemeint ist (sonst passen oft mehrere Präpositionen).
const PLACE = [
  ['Don\'t leave your wet towel lying ___ (auf) the floor.', 'on'], ['There is some milk ___ (in) the fridge.', 'in|inside'], ['Wait for me ___ (an) the bus stop.', 'at'],
  ['The picture is ___ (an) the wall.', 'on'], ['My keys are ___ (in) my bag.', 'in|inside'], ['We met ___ (am) the station.', 'at'], ['She lives ___ (in) London.', 'in'],
  ['He is sitting ___ (hinten in) the back of the classroom.', 'at|in'], ['There\'s a spider ___ (an) the ceiling.', 'on'], ['I read it ___ a magazine.', 'in'],
  ['They are ___ (in der) school right now.', 'at|in'], ['Put the plates ___ (auf) the table.', 'on|onto'], ['My grandma lives ___ (im) the second floor.', 'on'],
  ['The children are playing ___ (im) the garden.', 'in'], ['I\'ll see you ___ (bei) the party.', 'at'], ['The car is parked ___ (vor) front of the house.', 'in'],
  ['There\'s a nice café ___ (an) the corner.', 'on|at'], ['We stayed ___ (in) a hotel.', 'in|at'], ['He was ___ hospital for a week.', 'in'], ['Let\'s sit ___ (im) the shade.', 'in'],
  ['The book is ___ (auf) the shelf.', 'on'], ['She\'s waiting ___ (am) the entrance.', 'at|by'], ['We swam ___ (im) the sea.', 'in'], ['I saw it ___ TV.', 'on'],
  ['We walked ___ (über) the bridge to the other side of the river.', 'across|over'], ['He jumped ___ (in … hinein) the pool.', 'into|in'],
  ['The glass fell ___ (vom … herunter) the table and broke on the floor.', 'off|from'], ['The plane was flying high ___ (über) the clouds.', 'above|over']
];
// Adjektiv/Verb + Präposition: [Ausdruck, Präposition, Ergänzungen, eigene Subjekte?]
// {poss} = my/her/… passend zum Subjekt, {refl} = myself/herself/…
const THINGS = [['My new school', 'is'], ['This story', 'is'], ['Her idea', 'is'], ['These shoes', 'are']];
const GROWNUPS = [['She', 'is'], ['He', 'is'], ['My aunt', 'is'], ['My uncle', 'is']];
const ADJ = [['good', 'at', ['maths', 'drawing', 'football']], ['interested', 'in', ['history', 'art', 'animals']], ['afraid', 'of', ['spiders', 'the dark', 'dogs']],
  ['proud', 'of', ['{poss} brother', 'the team', '{poss} work']], ['tired', 'of', ['the rain', 'waiting']],
  ['keen', 'on', ['football', 'cooking']], ['different', 'from', ['the others', '{poss} friends']], ['responsible', 'for', ['the class pet', 'the money']],
  ['angry', 'with', ['{poss} brother', 'the neighbours']], ['worried', 'about', ['the test', '{poss} grandma']], ['excited', 'about', ['the trip', 'the holidays']],
  ['bored', 'with', ['the lesson', 'the game']], ['married', 'to', ['a doctor', 'an artist'], GROWNUPS], ['similar', 'to', ['mine', 'the old one'], THINGS],
  ['fond', 'of', ['cats', 'chocolate']], ['jealous', 'of', ['{poss} best friend', '{poss} cousin']], ['nice', 'to', ['everybody', 'the new girl']]];
const VERB = [['listen', 'to', ['music', 'the teacher']], ['wait', 'for', ['the bus', '{poss} friends']], ['look', 'after', ['the baby', 'the dog']],
  ['apologise', 'for', ['the noise', 'being late']], ['think', 'about', ['the problem', 'the holidays']],
  ['dream', 'of', ['a big house', 'becoming famous']], ['agree', 'with', ['the teacher', '{poss} parents']], ['laugh', 'at', ['the joke', 'the clown']], ['look', 'for', ['{poss} keys', 'a job']],
  ['ask', 'for', ['help', 'the bill']], ['pay', 'for', ['the tickets', 'lunch']], ['believe', 'in', ['ghosts', '{refl}']],
  ['complain', 'about', ['the food', 'the noise']], ['concentrate', 'on', ['{poss} work', 'the game']], ['shout', 'at', ['the dog', 'the referee']]];
const SUBJ = [['I', 'am', 'am', 1], ['She', 'is', 'is', 3], ['Tom', 'is', 'is', 3], ['We', 'are', 'are', 4], ['My parents', 'are', 'are', 4], ['He', 'is', 'is', 3]];
const POSS = { I: ['my', 'myself'], She: ['her', 'herself'], Tom: ['his', 'himself'], We: ['our', 'ourselves'], 'My parents': ['their', 'themselves'], He: ['his', 'himself'],
  'My aunt': ['her', 'herself'], 'My uncle': ['his', 'himself'] };
const own = (c, S) => c.replace('{poss}', POSS[S]?.[0]).replace('{refl}', POSS[S]?.[1]);
const third = v => /(s|sh|ch|x|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's';

function make(f, recent){
  for(let i = 0; i < 40; i++){
    const task = pick(f.arten);
    let s, ans, info, badge;
    if(task === 'zeit'){
      const prep = pick(Object.keys(TIME)), x = pick(TIME[prep]);
      s = pick(timeFrames(x)).replace('{x}', x); ans = [prep];
      if(x === 'the weekend') ans.push('on');
      badge = 'Zeit'; info = 'at + Uhrzeit, Feste, night, the weekend · on + Tag, Datum · in + Monat, Jahr, Jahreszeit, Tageszeit';
    }
    if(task === 'ort'){ const [a, b] = pick(PLACE); s = a; ans = b.split('|'); badge = 'Ort'; info = 'in = in etwas drin · on = auf einer Fläche · at = an einem Punkt / Treffpunkt'; }
    if(task === 'adj'){ const [a, p, c, who] = pick(ADJ), [S, be] = pick(who || SUBJ); s = `${S} ${be} ${a} ___ ${own(pick(c), S)}.`; ans = [p]; badge = 'Adjektiv + Präposition'; info = `${a} ${p}`; }
    if(task === 'verb'){
      const [v, p, c] = pick(VERB), [S, , , pr] = pick(SUBJ), when = v === 'believe' ? '' : pick(['often', 'never', 'always', '']);
      const form = pr === 3 ? third(v) : v;
      s = `${S}${when ? ' ' + when : ''} ${form} ___ ${own(pick(c), S)}.`; ans = [p]; badge = 'Verb + Präposition'; info = `${v} ${p}`;
    }
    if(!s || recent.includes(s)) continue;
    return { type: 'blanks', sentence: s, blanks: [ans], badge, info, key: s };
  }
  return null;
}

export const praeptrainer = trainer({
  key: 'tr_praep',
  filters: [{ id: 'arten', label: 'Bereiche', kind: 'multi', options: [['zeit', 'Zeit: in / on / at'], ['ort', 'Ort'], ['adj', 'Adjektiv + Präposition'], ['verb', 'Verb + Präposition']], allLabel: 'alle Bereiche' }],
  defaults: k => ({ arten: k && k < 7 ? ['zeit', 'ort'] : ['zeit', 'ort', 'adj', 'verb'] }),
  make,
  rule: t => t.badge === 'Zeit' || t.badge === 'Ort' ? '#/grammatik/satzbau/praepositionen' : '#/grammatik/satzbau/praepositionalverben'
});
