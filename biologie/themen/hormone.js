import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Hormon', 'Botenstoff, der im Blut transportiert wird und an Zielzellen wirkt'],
  ['Zielzelle', 'Zelle mit passendem Rezeptor für ein Hormon'],
  ['Rezeptor', 'Stelle der Zelle, an die ein Botenstoff passt'],
  ['Insulin', 'Hormon, das den Blutzucker senkt'],
  ['Glucagon', 'Hormon, das den Blutzucker erhöht'],
  ['Glykogen', 'Speicherform der Glucose in Leber und Muskeln'],
  ['negative Rückkopplung', 'Eine Abweichung löst eine Gegenwirkung aus'],
  ['Antagonisten', 'Gegenspieler mit entgegengesetzter Wirkung'],
  ['Hypophyse', 'Hirnanhangsdrüse, steuert viele andere Drüsen'],
]);
const A = aussagen([
  'Hormone wirken nur an Zellen mit passendem Rezeptor.',
  'Insulin senkt den Blutzucker.',
  'Glykogen wird in Leber und Muskeln gespeichert.',
  'Das Nervensystem wirkt schneller als das Hormonsystem.',
  'Bei Diabetes Typ 1 fehlt Insulin.',
], [
  ['Diabetes bekommt man nur, wenn man zu viel Süßes isst.', 'Typ 1 ist eine Autoimmunkrankheit. Bei Typ 2 wirken Übergewicht, Bewegungsmangel und Erbanlagen zusammen.'],
  ['Insulin ist ein Enzym, das Zucker abbaut.', 'Insulin ist ein Hormon. Es gibt den Zellen das Signal, Glucose aufzunehmen.'],
  ['Hormone wirken an jeder Zelle gleich.', 'Nur Zellen mit passendem Rezeptor reagieren, verschiedene Zellen können verschieden antworten.'],
  ['Bei negativer Rückkopplung verstärkt sich eine Abweichung immer weiter.', 'Negative Rückkopplung wirkt der Abweichung entgegen und stabilisiert.'],
]);
export default {
  einstieg: 'Nach einer Tafel Schokolade steigt dein Blutzucker, zwei Stunden später ist er wieder normal. Zwei Hormone halten ihn im Gleichgewicht.',
  abschnitte: [
    { titel: 'Botenstoffe im Blut', teile: [
      '**Hormone** werden in Drüsen gebildet und mit dem Blut im ganzen Körper verteilt. Sie wirken nur an **Zielzellen** mit passenden **Rezeptoren**. Schon winzige Mengen genügen.',
      { art: 'tabelle', kopf: ['Drüse', 'Hormon', 'Wirkung'], zeilen: [['Hypophyse', 'zum Beispiel Wachstumshormon, FSH, LH', 'steuert Wachstum und andere Drüsen'], ['Schilddrüse', 'Thyroxin', 'regelt den Energieumsatz'], ['Nebennieren', 'Adrenalin, Cortisol', 'machen den Körper leistungsbereit'], ['Bauchspeicheldrüse', 'Insulin, Glucagon', 'regeln den Blutzucker'], ['Eierstöcke, Hoden', 'Östrogen, Testosteron', 'Geschlechtsmerkmale, Fortpflanzung']] },
      { art: 'tabelle', kopf: ['Merkmal', 'Nervensystem', 'Hormonsystem'], zeilen: [['Signal', 'elektrisch, an Synapsen chemisch', 'chemisch'], ['Weg', 'Nerven', 'Blut'], ['Geschwindigkeit', 'Millisekunden', 'Sekunden bis Stunden'], ['Dauer der Wirkung', 'kurz', 'länger']] },
      'Beide arbeiten zusammen: Der **Hypothalamus** im Zwischenhirn gehört zum Nervensystem und steuert die Hypophyse.',
    ] },
    { titel: 'Der Blutzucker', teile: [
      bild('insulin-inseln', 'Langerhans-Insel in der Bauchspeicheldrüse'),
      'Nüchtern liegt der Wert bei etwa 70 bis 100 mg Glucose pro 100 ml Blut. **Insulin** senkt ihn: Zellen nehmen Glucose auf, Leber und Muskeln speichern sie als **Glykogen**. **Glucagon** erhöht ihn: Die Leber baut Glykogen wieder ab.',
      { art: 'modul', id: 'blutzucker', titel: 'Blutzucker regeln', text: 'Iss eine Mahlzeit oder treibe Sport und vergleiche gesund und Diabetes.' },
      { art: 'merke', text: 'Insulin senkt, Glucagon erhöht den Blutzucker. Sie sind Gegenspieler (**Antagonisten**).' },
      'Das ist ein **Regelkreis** mit **negativer Rückkopplung**: Eine Abweichung löst eine Gegenmaßnahme aus, die sie wieder verkleinert. So funktioniert auch eine Heizung mit Thermostat.',
    ] },
    { titel: 'Diabetes', teile: [
      { art: 'tabelle', kopf: ['Typ 1', 'Typ 2'], zeilen: [['Abwehrsystem zerstört die Insulin bildenden Zellen', 'Zellen reagieren zu schwach auf Insulin'], ['beginnt oft in Kindheit und Jugend', 'meist im Erwachsenenalter, zunehmend früher'], ['nicht durch Lebensweise verursacht', 'Übergewicht, Bewegungsmangel und Erbanlagen'], ['Insulin spritzen oder Pumpe', 'Ernährung, Bewegung, Tabletten, später oft Insulin']] },
      'Bei starker **Unterzuckerung** wird man zittrig, blass und verwirrt. Dann hilft Traubenzucker, wenn die Person bei Bewusstsein ist. Sonst sofort 112.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Diabetes bekommt man nur, wenn man zu viel Süßes isst.', richtig: 'Typ 1 ist eine Autoimmunkrankheit. Bei Typ 2 wirken Übergewicht, Bewegungsmangel und Erbanlagen zusammen.' },
      { art: 'irrtum', falsch: 'Insulin ist ein Enzym, das Zucker abbaut.', richtig: 'Insulin ist ein Hormon. Es gibt den Zellen das Signal, Glucose aufzunehmen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Insulin senkt, Glucagon erhöht den Blutzucker. Sie sind Gegenspieler (**Antagonisten**).'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe', text: 'Fachwörter kennen und erklären.',
      leicht: [
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welches Hormon bildet die Drüse?', paare: [['Schilddrüse', 'Thyroxin'], ['Nebenniere', 'Adrenalin'], ['Bauchspeicheldrüse', 'Insulin'], ['Eierstock', 'Östrogen']] },
        { art: 'sortieren', frage: 'Nerven- oder Hormonsystem?', gruppen: { Nervensystem: ['wirkt in Millisekunden', 'elektrische Signale'], Hormonsystem: ['Transport im Blut', 'wirkt länger'] } },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Nach dem Essen steigt der Blutzucker. Die Bauchspeicheldrüse gibt {Insulin} ab, Leber und Muskeln speichern Glucose als {Glykogen}.', dazu: ['Glucagon', 'Stärke'] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Du hast lange nichts gegessen. Ordne.', folge: ['Blutzucker sinkt', 'Bauchspeicheldrüse gibt Glucagon ab', 'Leber baut Glykogen ab', 'Glucose gelangt ins Blut', 'Blutzucker steigt auf den Normalwert'] },
        { frage: 'Weshalb muss Insulin gespritzt und kann nicht geschluckt werden?', richtig: 'Es ist ein Protein und würde verdaut.', falsch: ['Es schmeckt zu bitter.', 'Es wirkt nur in der Haut.', 'Es verdunstet im Magen.'] },
        { art: 'zuordnen', frage: 'Vergleiche mit einer Heizung.', paare: [['Raumtemperatur', 'Blutzuckerwert'], ['Thermostat', 'Bauchspeicheldrüse'], ['eingestellte Temperatur', 'Normalwert'], ['Heizkörper', 'Leber, die Glucose abgibt']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Kind mit Typ-1-Diabetes will beim Fußballturnier mitspielen. Worauf muss es achten und warum?', muster: 'Muskeln nehmen beim Sport viel Glucose auf, auch mit wenig Insulin. Der Blutzucker kann zu stark sinken. Es sollte vorher und in Pausen messen, Kohlenhydrate essen oder weniger Insulin spritzen, Traubenzucker dabeihaben und Betreuende informieren.' },
        { art: 'offen', frage: 'Bei einem Blutzuckertest trinken zwei Personen Glucoselösung. Nach zwei Stunden hat Person A 110 mg, Person B 230 mg pro 100 ml. Deute das Ergebnis.', muster: 'Bei A hat Insulin dafür gesorgt, dass Zellen die Glucose aufnehmen, der Wert ist fast normal. Bei B bleibt der Wert hoch. Entweder fehlt Insulin (Typ 1), oder die Zellen reagieren zu schwach darauf (Typ 2). Ab 200 mg spricht der Test für Diabetes, weitere Untersuchungen klären den Typ.' },
        A.berichtige,
      ] },
  ],
};
