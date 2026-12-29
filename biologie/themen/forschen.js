import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  kresse: balken({ titel: 'Kresse: hell, warm und feucht, wenn nichts anderes dasteht', modell: true, y: 'Anzahl von 20 nach 5 Tagen', namen: ['hell, feucht', 'trocken', 'dunkel, feucht', 'kalt, dunkel'], reihen: [['Kresse', [19, 0, 18, 2]]] }),
  asseln: tabelle({ titel: '20 Asseln in einer Kammer mit zwei Hälften', modell: true, kopf: ['Minute', 'feuchte Hälfte', 'trockene Hälfte'], zeilen: [['0', '10', '10'], ['5', '14', '6'], ['10', '17', '3']] }),
};
const B = begriffe([
  ['Vermutung', 'begründete Antwort, die man mit einem Versuch prüfen kann'],
  ['Kontrollversuch', 'Vergleichsversuch ohne die Bedingung, die untersucht wird'],
  ['Beobachtung', 'was man mit den Sinnen oder Messgeräten feststellt'],
  ['Deutung', 'Erklärung, was eine Beobachtung bedeutet'],
  ['Protokoll', 'geordnete Aufzeichnung eines Versuchs'],
  ['Modell', 'vereinfachte Nachbildung, die einige Eigenschaften des Originals zeigt'],
]);
const A = aussagen([
  'In einem fairen Versuch verändert man nur eine Bedingung.',
  'Auch eine widerlegte Vermutung bringt neues Wissen.',
  'Mehrere Samen je Schale machen ein Ergebnis sicherer.',
  'Ein Modell zeigt nur einige Eigenschaften des Originals.',
], [
  ['Die Vermutung schreibt man erst nach dem Versuch auf.', 'Sie kommt vor dem Versuch. Sonst passt man sie leicht an das Ergebnis an.'],
  ['Eine Beobachtung und eine Deutung sind dasselbe.', 'Die Beobachtung sagt, was zu sehen ist. Die Deutung erklärt es.'],
  ['Ein Modell stimmt in allen Eigenschaften mit dem Original überein.', 'Es ist vereinfacht und zeigt nur ausgewählte Eigenschaften.'],
  ['Ein Versuch mit einem einzigen Samen genügt.', 'Ein einzelner Samen kann zufällig nicht keimen. Mehrere machen das Ergebnis sicherer.'],
]);
export default {
  einstieg: 'Wie du aus einer Frage einen fairen Versuch machst und ihn richtig aufschreibst.',
  abschnitte: [
    { titel: 'Vom Staunen zur Antwort', teile: [
      'Forschen beginnt mit einer genauen Frage. „Was mögen Pflanzen?“ ist zu ungenau. „Keimt Kresse auch im Dunkeln?“ lässt sich prüfen.',
      { art: 'liste', nummern: true, punkte: ['**Frage** stellen', '**Vermutung** (Hypothese) aufschreiben und begründen', '**Versuch** planen und durchführen', '**Beobachtung** festhalten: Was siehst, hörst, riechst oder misst du?', '**Deutung:** Was bedeutet das für deine Vermutung?'] },
    ] },
    { titel: 'Ein fairer Versuch', teile: [
      { art: 'bild', ...S.versuchsplan, unterschrift: 'Ein fairer Versuch verändert nur eine Bedingung.' },
      'Beim **Kontrollversuch** lässt du genau die Bedingung weg, die du untersuchst. Nur so weißt du, woran ein Unterschied liegt. Nimm mehrere Samen, denn ein einzelner kann zufällig taub sein.',
      { art: 'merke', text: 'Verändere immer nur eine Bedingung. Alles andere bleibt gleich.' },
    ] },
    { titel: 'Beobachten und deuten', teile: [
      { art: 'tabelle', kopf: ['Beobachtung', 'Deutung'], zeilen: [['Die Kresse im Schrank ist gelb und lang.', 'Ohne Licht bildet sie kein Blattgrün.'], ['Drei Asseln sitzen im feuchten Teil, eine im trockenen.', 'Asseln bevorzugen wahrscheinlich Feuchtigkeit.']] },
    ] },
    { titel: 'Modelle helfen', teile: [
      'Manches ist zu groß, zu klein oder zu verborgen. Dann baut man ein **Modell**. Es zeigt nur einige Eigenschaften des Originals. Ein Ballon in einer Flasche zeigt, wie die Lunge Luft ansaugt. Dass sie aus Millionen Bläschen besteht, zeigt er nicht.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Eine Beobachtung und eine Deutung sind dasselbe.', richtig: 'Die Beobachtung sagt, was zu sehen ist. Die Deutung erklärt es.' },
      { art: 'irrtum', falsch: 'Ein Modell stimmt in allen Eigenschaften mit dem Original überein.', richtig: 'Es ist vereinfacht und zeigt nur ausgewählte Eigenschaften.' },
    ] },
  ],
  versuche: [
    { titel: 'Was brauchen Kressesamen zum Keimen?', frage: 'Keimt Kresse ohne Wasser, ohne Licht und ohne Wärme?', material: ['4 flache Schalen', 'Watte', 'Kressesamen', 'Wasser', 'Schrank', 'Kühlschrank'], schritte: ['Lege in jede Schale Watte und 20 Samen.', 'Schale A: feucht, hell, Zimmer.', 'Schale B: trocken, sonst wie A.', 'Schale C: feucht, im dunklen Schrank im Zimmer.', 'Schale D: feucht, im dunklen Kühlschrank.', 'Zähle fünf Tage lang die gekeimten Samen.'], beobachtung: 'In A und C keimen fast alle Samen, in B keiner, in D kaum einer.', auswertung: ['Kresse braucht zum Keimen Wasser und Wärme, aber kein Licht. D vergleichst du mit C, denn beide stehen dunkel. Nur die Temperatur ist verschieden.'], sicherheit: 'Die Kresse aus dem Versuch nicht essen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Verändere immer nur eine Bedingung. Alles andere bleibt gleich.'] }] },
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
        { art: 'reihenfolge', frage: 'Bringe die Schritte eines Versuchs in die richtige Reihenfolge.', folge: ['Frage stellen', 'Vermutung aufschreiben', 'Versuch durchführen', 'Beobachtung notieren', 'Ergebnis deuten'] },
        { art: 'sortieren', frage: 'Beobachtung oder Deutung?', gruppen: { Beobachtung: ['Die Blätter hängen nach unten.', 'Der Samen hat eine Wurzel.', 'Die Maus läuft in die Röhre.'], Deutung: ['Der Pflanze fehlt Wasser.', 'Die Maus sucht Schutz.'] } },
        { frage: 'Welche Frage lässt sich mit einem Versuch gut prüfen?', richtig: 'Keimen Bohnen im Kühlschrank?', falsch: ['Sind Bohnen schön?', 'Wie sind Bohnen so?', 'Warum gibt es Bohnen?'], erkl: 'Hier kann man zählen und vergleichen, ob Samen bei Kälte keimen.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Vor dem Versuch schreibst du eine {Vermutung} auf. Was du siehst, ist eine {Beobachtung}.', dazu: ['Deutung'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Lena will wissen, ob Dünger Tomaten wachsen lässt. Pflanze A bekommt Dünger und steht am Fenster. Pflanze B bekommt keinen und steht im Keller. Was ist der Fehler?', richtig: 'Es sind mehrere Bedingungen verschieden.', falsch: ['Tomaten brauchen niemals Dünger.', 'Der Versuch hat zu wenig Wasser.', 'Man darf Pflanzen nicht vergleichen.'], erkl: 'Nicht nur der Dünger, auch Licht und Wärme unterscheiden sich. So bleibt offen, woran der Unterschied liegt.' },
        { frage: 'Du prüfst, ob Asseln lieber im Dunkeln sitzen. Was muss in beiden Hälften gleich sein?', richtig: ['die Feuchtigkeit', 'die Temperatur', 'der Boden'], falsch: ['die Helligkeit'], erkl: 'Die Helligkeit ist die Bedingung, die du untersuchst. Sie muss verschieden sein.' },
        { art: 'zuordnen', frage: 'Ordne jedem Teil des Protokolls ein Beispiel zu.', paare: [['Frage', 'Keimt Kresse im Dunkeln?'], ['Vermutung', 'Ich glaube, sie keimt auch dort.'], ['Beobachtung', '18 von 20 Samen sind gekeimt.'], ['Deutung', 'Kresse braucht zum Keimen kein Licht.']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Plane einen fairen Versuch zu der Frage: Wachsen Bohnen mit warmem Gießwasser schneller?', muster: 'Man nimmt zwei Gruppen mit je mehreren gleich alten Bohnen. Eine Gruppe bekommt lauwarmes, die andere kaltes Wasser. Wassermenge, Erde, Licht und Topf sind gleich. Man misst jeden zweiten Tag die Höhe und vergleicht.', punkte: ['nur die Wassertemperatur ist verschieden', 'mehrere Pflanzen je Gruppe', 'Höhe regelmäßig messen'] },
        { art: 'offen', frage: 'Ein Luftballon in einer Flasche dient als Modell der Lunge. Nenne eine Eigenschaft, die das Modell gut zeigt, und eine, die es nicht zeigt.', muster: 'Es zeigt, dass Luft einströmt, wenn der Raum um die Lunge größer wird. Es zeigt nicht, dass die Lunge aus vielen kleinen Bläschen besteht und Sauerstoff ins Blut übergeht.', punkte: ['eine passende Eigenschaft', 'eine Grenze des Modells'] },
        { frage: 'Tims Vermutung hat sich im Versuch nicht bestätigt. Was sollte er tun?', richtig: 'das Ergebnis aufschreiben und neu überlegen', falsch: ['die Messwerte passend ändern', 'den Versuch nicht erwähnen', 'die Vermutung trotzdem als richtig eintragen'], erkl: 'Ehrliche Ergebnisse sind wichtig, auch wenn sie überraschen.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Unter welcher Bedingung ist kein Samen gekeimt?', richtig: 'trocken', falsch: ['hell, feucht', 'dunkel, feucht', 'kalt, dunkel'], erkl: 'Der Balken für trocken hat die Höhe null.', bild: M.kresse },
        { art: 'zahl', frage: 'Wie viele Asseln sitzen nach zehn Minuten in der feuchten Hälfte?', wert: 17, einheit: 'Asseln', tol: 0.001, weg: ['In der letzten Zeile steht der Wert 17.'], bild: M.asseln },
        { frage: 'Wie viele Samen lagen in jeder Schale?', richtig: '20', falsch: ['19', '18', '5'], erkl: 'Die Beschriftung sagt: Anzahl von 20.', bild: M.kresse },
      ],
      mittel: [
        { frage: 'Welche zwei Schalen musst du vergleichen, um die Wirkung des Lichts zu prüfen?', richtig: 'hell, feucht und dunkel, feucht', falsch: ['trocken und kalt, dunkel', 'hell, feucht und trocken', 'trocken und dunkel, feucht'], erkl: 'Diese beiden Schalen unterscheiden sich nur im Licht.', bild: M.kresse },
        { frage: 'Was zeigt der Vergleich von „dunkel, feucht“ mit „kalt, dunkel“?', richtig: 'Kresse keimt bei Wärme besser.', falsch: ['Kresse braucht Licht zum Keimen.', 'Kresse keimt ohne Wasser.', 'Kresse mag den Kühlschrank.'], erkl: 'Beide sind feucht und dunkel, nur die Temperatur ist verschieden.', bild: M.kresse },
        { frage: 'Welche Deutung passt zu den Messwerten?', richtig: 'Asseln sammeln sich eher im Feuchten.', falsch: ['Asseln bewegen sich überhaupt nicht.', 'Asseln meiden feuchte Stellen.', 'Asseln verteilen sich immer gleich.'], erkl: 'Die Zahl in der feuchten Hälfte steigt von 10 auf 17.', bild: M.asseln },
      ],
      schwer: [
        { frage: 'Mia sagt: „Die Kälte ist schuld, dass bei trocken nichts keimt.“ Was stimmt?', richtig: 'Es liegt am fehlenden Wasser, die Schale stand warm.', falsch: ['Es liegt am Licht, die Schale stand dunkel.', 'Mia hat recht, die Schale stand kalt.', 'Man kann aus dem Versuch nichts ablesen.'], erkl: '„Trocken“ unterscheidet sich von „hell, feucht“ nur im Wasser.', bild: M.kresse },
        { art: 'offen', frage: 'Beurteile, ob der Versuch schon beweist, dass alle Asseln Feuchtigkeit bevorzugen.', muster: 'Der Versuch spricht dafür, weil nach zehn Minuten 17 von 20 im Feuchten sitzen. Dass alle Asseln Feuchtigkeit bevorzugen, ist damit nicht bewiesen: 3 sitzen im Trockenen, und es ist nur ein Durchgang mit 20 Tieren. Man sollte ihn wiederholen und die Hälften tauschen, damit zum Beispiel die Helligkeit keine Rolle spielt.', punkte: ['17 von 20 im Feuchten, also nicht alle', 'Wiederholung nötig', 'andere Bedingungen ausschließen'], bild: M.asseln },
        { art: 'zahl', frage: 'Um wie viele Tiere hat die Zahl in der feuchten Hälfte von Minute 0 bis Minute 10 zugenommen?', wert: 7, einheit: 'Tiere', tol: 0.001, weg: ['17 − 10 = 7'], bild: M.asseln },
      ] },
  ],
};
