import { aussagen, begriffe, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  insulin: linien({ titel: 'Insulin im Blut nach einem Glucosegetränk', modell: true, x: 'Zeit nach dem Trinken in Minuten', y: 'Insulin in mU je Liter', reihen: [['gesund', [[0, 10], [30, 60], [60, 50], [90, 35], [120, 20], [180, 10]]], ['Person X', [[0, 3], [30, 4], [60, 4], [90, 3], [120, 3], [180, 3]]], ['Person Y', [[0, 20], [30, 45], [60, 75], [90, 90], [120, 80], [180, 50]]]] }),
  leber: linien({ titel: 'Glykogen in der Leber beim Fasten', modell: true, x: 'Stunden seit der letzten Mahlzeit', y: 'Glykogen in der Leber in g', reihen: [['gesunde Person', [[0, 100], [6, 75], [12, 50], [18, 30], [24, 15]]]] }),
};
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
        { frage: 'Womit gelangen Hormone zu ihren Zielzellen?', richtig: 'mit dem Blut', falsch: ['über die Nervenbahnen', 'durch den Darm', 'mit der Atemluft'], erkl: 'Hormondrüsen geben ihre Botenstoffe ins Blut ab.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Ein Hormon wirkt nur an Zellen mit passendem {Rezeptor}. Die Schilddrüse bildet das Hormon {Thyroxin}.', dazu: ['Enzym', 'Adrenalin'] },
        { frage: 'Welche Stoffe sind Hormone?', richtig: ['Insulin', 'Glucagon'], falsch: ['Glykogen', 'Glucose'], erkl: 'Insulin und Glucagon sind Botenstoffe. Glucose ist ein Zucker und Glykogen seine Speicherform.' },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Du hast lange nichts gegessen. Ordne.', folge: ['Blutzucker sinkt', 'Bauchspeicheldrüse gibt Glucagon ab', 'Leber baut Glykogen ab', 'Glucose gelangt ins Blut', 'Blutzucker steigt auf den Normalwert'] },
        { frage: 'Weshalb muss Insulin gespritzt und kann nicht geschluckt werden?', richtig: 'Es ist ein Protein und würde verdaut.', falsch: ['Es schmeckt zu bitter.', 'Es wirkt nur in der Haut.', 'Es verdunstet im Magen.'] },
        { art: 'zuordnen', frage: 'Vergleiche mit einer Heizung.', paare: [['Raumtemperatur', 'Blutzuckerwert'], ['Thermostat', 'Bauchspeicheldrüse'], ['eingestellte Temperatur', 'Normalwert'], ['Heizkörper', 'Leber, die Glucose abgibt']] },
        { frage: 'Bei starker Kälte braucht der Körper mehr Wärme. Welches Hormon erhöht den Energieumsatz auf längere Zeit?', richtig: 'Thyroxin aus der Schilddrüse', falsch: ['Insulin aus der Bauchspeicheldrüse', 'Östrogen aus den Eierstöcken', 'Wachstumshormon aus der Hypophyse'], erkl: 'Thyroxin regelt, wie viel Energie die Zellen umsetzen.' },
        { art: 'reihenfolge', frage: 'Du isst ein Brötchen. Ordne die Vorgänge.', folge: ['Stärke wird im Darm zu Glucose gespalten', 'Blutzuckerwert steigt an', 'Bauchspeicheldrüse gibt Insulin ab', 'Zellen nehmen Glucose aus dem Blut auf', 'Blutzuckerwert sinkt wieder'] },
        { art: 'sortieren', frage: 'Was passt zu welchem Diabetestyp?', gruppen: { 'Typ 1': ['Abwehr zerstört eigene Zellen', 'Insulin von Anfang an nötig'], 'Typ 2': ['Zellen reagieren zu schwach', 'Bewegung kann viel verbessern'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Kind mit Typ-1-Diabetes will beim Fußballturnier mitspielen. Worauf muss es achten und warum?', muster: 'Muskeln nehmen beim Sport viel Glucose auf, auch mit wenig Insulin. Der Blutzucker kann zu stark sinken. Es sollte vorher und in Pausen messen, Kohlenhydrate essen oder weniger Insulin spritzen, Traubenzucker dabeihaben und Betreuende informieren.' },
        { art: 'offen', frage: 'Bei einem Blutzuckertest trinken zwei Personen Glucoselösung. Nach zwei Stunden hat Person A 110 mg, Person B 230 mg pro 100 ml. Deute das Ergebnis.', muster: 'Bei A hat Insulin dafür gesorgt, dass Zellen die Glucose aufnehmen, der Wert ist fast normal. Bei B bleibt der Wert hoch. Entweder fehlt Insulin (Typ 1), oder die Zellen reagieren zu schwach darauf (Typ 2). Ab 200 mg spricht der Test für Diabetes, weitere Untersuchungen klären den Typ.' },
        { frage: 'Eine Person mit Diabetes Typ 1 spritzt Insulin und lässt dann das Essen ausfallen. Was droht?', richtig: 'Unterzuckerung, weil weiter Glucose aus dem Blut verschwindet', falsch: ['Überzuckerung, weil ohne Essen kein Insulin wirken kann', 'Unterzuckerung, weil das Insulin die Leber zum Abbau anregt', 'Überzuckerung, weil die Zellen keine Glucose aufnehmen'], erkl: 'Das gespritzte Insulin senkt den Blutzucker auch ohne Nachschub aus der Nahrung.' },
        { frage: 'Bei einer Versuchsmaus fehlen den Leberzellen die Rezeptoren für Glucagon. Was ist zu erwarten?', richtig: ['Im Hungern wird weniger Leberglykogen abgebaut.', 'Beim Fasten sinkt der Blutzucker stärker ab.'], falsch: ['Die Bauchspeicheldrüse bildet kein Glucagon.', 'Nach dem Essen wird kein Insulin abgegeben.'], erkl: 'Das Hormon wird weiter gebildet, die Leber bemerkt es aber nicht. Die Abgabe von Insulin ist davon nicht direkt betroffen.' },
        { art: 'offen', frage: 'Jemand meint: „Wenn ein Hormon durch den ganzen Körper fließt, muss es auch überall wirken.“ Widerlege die Aussage an einem Beispiel.', muster: 'Ein Hormon erreicht mit dem Blut fast alle Zellen, wirkt aber nur dort, wo passende Rezeptoren vorhanden sind. Glucagon gelangt zum Beispiel auch zu den Muskeln, doch vor allem die Leber reagiert darauf und baut Glykogen ab. Zielzellen und Hormon passen zusammen wie Schloss und Schlüssel.', punkte: ['Verteilung mit dem Blut', 'Rezeptor als Bedingung', 'passendes Beispiel'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Wann ist der Insulinwert der gesunden Person am höchsten?', richtig: 'nach 30 Minuten', falsch: ['nach 60 Minuten', 'nach 90 Minuten', 'nach 180 Minuten'], erkl: 'Bei 30 Minuten erreicht ihre Kurve 60 mU je Liter.', bild: M.insulin },
        { art: 'zahl', frage: 'Wie viel Glykogen ist 12 Stunden nach der Mahlzeit noch in der Leber?', wert: 50, einheit: 'g', tol: 0.04, weg: ['Wert bei 12 Stunden ablesen'], bild: M.leber },
        { frage: 'Bei welcher Person bleibt das Insulin fast unverändert niedrig?', richtig: 'bei Person X', falsch: ['bei Person Y', 'bei der gesunden Person', 'bei allen drei Personen'], erkl: 'Die Kurve von Person X bleibt bei 3 bis 4 mU je Liter.', bild: M.insulin },
      ],
      mittel: [
        { frage: 'Welche Deutung passt zu Person X?', richtig: 'Sie bildet kaum Insulin, wie bei Diabetes Typ 1.', falsch: ['Sie bildet viel Insulin, wie bei Diabetes Typ 2.', 'Sie bildet genug Insulin, wie bei Gesunden üblich.', 'Sie nimmt keine Glucose aus ihrem Darm auf.'], erkl: 'Trotz des Getränks steigt ihr Insulin nicht an.', bild: M.insulin },
        { art: 'zahl', frage: 'Wie viel Gramm Glykogen verliert die Leber in den ersten 12 Stunden im Mittel pro Stunde? Runde auf eine Nachkommastelle.', wert: 4.2, einheit: 'g', tol: 0.0238, weg: ['100 g minus 50 g = 50 g', '50 g : 12 h = 4,2 g je Stunde'], bild: M.leber },
        { frage: 'Warum nimmt das Glykogen in der Leber beim Fasten ab?', richtig: 'Glucagon veranlasst den Abbau, die Glucose geht ins Blut.', falsch: ['Insulin veranlasst den Abbau, die Glucose geht ins Blut.', 'Glucagon veranlasst den Aufbau, die Glucose bleibt dort.', 'Insulin veranlasst den Aufbau, die Glucose geht in Muskeln.'], erkl: 'Ohne Nahrung hält die Leber so den Blutzucker nahe am Normalwert.', bild: M.leber },
      ],
      schwer: [
        { frage: 'Welche Schlüsse zu Person Y sind begründet?', richtig: ['Sie bildet Insulin, der Anstieg kommt aber spät.', 'Ihre Werte passen zu schwach reagierenden Zellen.'], falsch: ['Sie braucht kein Insulin, weil sie davon zu viel hat.', 'Ihre Zellen reagieren stärker als die der Gesunden.'], erkl: 'Hohe Werte zeigen, dass Insulin vorhanden ist. Bei Typ 2 reicht seine Wirkung nicht aus, und später kann trotzdem eine Behandlung mit Insulin nötig werden.', bild: M.insulin },
        { art: 'offen', frage: 'Die Bauchspeicheldrüse von Person Y gibt viel Insulin ab. Erkläre das mit dem Regelkreis und begründe, warum Bewegung helfen kann.', muster: 'Die Zellen reagieren zu schwach auf Insulin, deshalb bleibt der Blutzucker lange hoch. Die Abweichung besteht fort und löst weiter die Abgabe von Insulin aus. Arbeitende Muskeln nehmen mehr Glucose auf und reagieren mit der Zeit wieder besser auf Insulin. Dadurch sinkt der Blutzucker und die Bauchspeicheldrüse wird entlastet.', punkte: ['schwache Antwort der Zellen', 'anhaltende Abweichung', 'Glucoseaufnahme der Muskeln'], bild: M.insulin },
        { frage: 'Eine Person fastet wie im Diagramm, geht aber nach 6 Stunden eine Stunde lang joggen. Was ist gegenüber der Kurve zu erwarten?', richtig: 'Nach dem Lauf läge das Glykogen unter der gezeigten Kurve.', falsch: ['Nach dem Lauf läge das Glykogen über der gezeigten Kurve.', 'Nach dem Lauf bliebe das Glykogen genau auf der Kurve.', 'Nach dem Lauf stiege das Glykogen auf den Anfangswert.'], erkl: 'Beim Laufen verbrauchen die Muskeln Glucose, die Leber liefert nach und leert ihren Speicher schneller.', bild: M.leber },
      ] },
  ],
};
