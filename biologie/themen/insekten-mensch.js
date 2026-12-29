import { aussagen, begriffe, bild } from '../helfer.js';
import { balken } from '../diagramm.js';
const M = {
  apfel: balken({ titel: 'Früchte an Apfelzweigen mit und ohne Insektenbesuch', modell: true, y: 'Früchte je 100 Blüten', namen: ['frei zugänglich', 'im feinen Netz', 'Netz, mit Pinsel bestäubt'], reihen: [['Apfelbaum', [12, 1, 14]]] }),
};
const B = begriffe([
  ['Population', 'alle Lebewesen einer Art in einem Gebiet'],
  ['Massenvermehrung', 'sehr starke Zunahme einer Population in kurzer Zeit'],
  ['Insektizid', 'Mittel, das Insekten tötet'],
  ['biologische Schädlingsbekämpfung', 'Einsatz natürlicher Feinde gegen Schädlinge'],
  ['Neozoen', 'Tierarten, die durch den Menschen in neue Gebiete gelangt sind'],
  ['Drohne', 'männliche Biene'],
  ['Schwänzeltanz', 'Tanz, mit dem Bienen Richtung und Entfernung einer Futterquelle mitteilen'],
]);
const A = aussagen([
  'Nur die Königin legt im Bienenvolk normalerweise Eier.',
  'Marienkäfer fressen Blattläuse.',
  'Monokulturen begünstigen Massenvermehrungen.',
  'Schwebfliegen bestäuben Blüten.',
  'Insektizide können auch nützliche Insekten töten.',
], [
  ['Nur Honigbienen bestäuben Pflanzen.', 'Auch Hummeln, Wildbienen, Schwebfliegen, Käfer und Schmetterlinge sind wichtige Bestäuber.'],
  ['Schädlinge sind von Natur aus böse.', '„Schädling“ ist die Sicht des Menschen. In der Natur hat jede Art ihren Platz in der Nahrungskette.'],
  ['Alle Bienen eines Volkes sind gleich alt und tun dasselbe.', 'Arbeiterinnen haben je nach Alter verschiedene Aufgaben.'],
  ['Neozoen schaden immer.', 'Viele fügen sich unauffällig ein, nur einige verdrängen andere Arten. Diese heißen invasiv.'],
]);
export default {
  einstieg: 'Ohne Insekten gäbe es viel weniger Obst und kaum Schokolade. Trotzdem gelten viele als lästig.',
  abschnitte: [
    { titel: 'Das Bienenvolk', teile: [
      bild('f-honigbiene'),
      'In einem Volk leben eine **Königin**, im Sommer etwa 40 000 **Arbeiterinnen** und einige Hundert männliche **Drohnen**. Die Königin legt die Eier. Eine Arbeiterin putzt zuerst Zellen, dann füttert sie Larven, baut Waben, bewacht den Stock und sammelt zuletzt Nektar und Pollen.',
      bild('schwaenzeltanz', 'Schwänzeltanz: Richtung und Dauer verraten, wo Futter ist.'),
      'Mit dem **Schwänzeltanz** zeigen Sammlerinnen den anderen eine Futterquelle. Der Winkel gibt die Richtung zur Sonne an, die Dauer des Schwänzelns die Entfernung.',
    ] },
    { titel: 'Nutzen und Schaden', teile: [
      'Etwa drei Viertel der wichtigsten Nutzpflanzen profitieren von Bestäubern wie Bienen, Hummeln und Schwebfliegen. Insekten sind außerdem Nahrung für Vögel und Fledermäuse und bauen Totes ab. Manche übertragen Krankheiten oder fressen Ernten.',
    ] },
    { titel: 'Wenn es zu viele werden', teile: [
      'Alle Tiere einer Art in einem Gebiet bilden eine **Population**. Ist viel Nahrung da, ist es warm und fehlen Feinde, vermehren sich Insekten massenhaft. Große Flächen mit nur einer Pflanzenart fördern das.',
      bild('borkenkaefer', 'Der Buchdrucker, ein Borkenkäfer'),
      { art: 'tabelle', kopf: ['Bekämpfung', 'Beispiel', 'Vorteil', 'Nachteil'], zeilen: [['chemisch', 'Insektizid spritzen', 'wirkt schnell', 'trifft auch nützliche Insekten, Resistenzen'], ['biologisch', 'Marienkäfer gegen Blattläuse', 'schont andere Tiere', 'wirkt langsamer'], ['vorbeugend', 'Mischwald, Fruchtwechsel, Hecken', 'wirkt dauerhaft', 'braucht Zeit und Planung']] },
    ] },
    { titel: 'Neue Arten', teile: [
      '**Neozoen** sind Tiere, die durch den Menschen nach 1492 in neue Gebiete gelangt sind. Der **Asiatische Marienkäfer** wurde zur Schädlingsbekämpfung eingeführt und verdrängt heute einheimische Arten. Die Asiatische Hornisse erbeutet Honigbienen.',
    ] },
    { titel: 'Insekten schützen', teile: [
      'Die Masse fliegender Insekten ist in deutschen Schutzgebieten zwischen 1989 und 2016 um mehr als 75 Prozent zurückgegangen. Es helfen Blühstreifen, seltener gemähte Wiesen, weniger Insektizide und weniger Licht in der Nacht.',
      { art: 'merke', text: 'Insekten bestäuben, zersetzen und sind Nahrung. Wer sie schützt, schützt auch uns.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Nur Honigbienen bestäuben Pflanzen.', richtig: 'Auch Hummeln, Wildbienen, Schwebfliegen, Käfer und Schmetterlinge sind wichtige Bestäuber.' },
      { art: 'irrtum', falsch: 'Schädlinge sind von Natur aus böse.', richtig: '„Schädling“ ist die Sicht des Menschen. In der Natur hat jede Art ihren Platz in der Nahrungskette.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Insekten bestäuben, zersetzen und sind Nahrung. Wer sie schützt, schützt auch uns.'] }] },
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
        { art: 'zuordnen', frage: 'Welche Aufgabe hat welche Biene?', paare: [['Königin', 'legt Eier'], ['Arbeiterin', 'sammelt Nektar und füttert Larven'], ['Drohne', 'begattet eine Königin']] },
        { frage: 'Was verrät die Dauer des Schwänzelns?', richtig: 'die Entfernung der Futterquelle', falsch: ['die Farbe der Blüte', 'die Uhrzeit', 'die Zahl der Bienen'] },
        { art: 'sortieren', frage: 'Nutzen oder Schaden für den Menschen?', gruppen: { Nutzen: ['Bestäubung', 'Honig', 'Laub zersetzen'], Schaden: ['Ernte fressen', 'Krankheiten übertragen'] } },
        { frage: 'Wie heißen die männlichen Bienen eines Volkes?', richtig: 'Drohnen', falsch: ['Arbeiterinnen', 'Königinnen', 'Larven'], erkl: 'Die Drohnen begatten junge Königinnen.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Alle Tiere einer Art in einem Gebiet bilden eine {Population}. Tiere, die durch den Menschen in neue Gebiete gelangten, heißen {Neozoen}.', dazu: ['Kolonie', 'Zersetzer'] },
        { art: 'sortieren', frage: 'Welche Art der Bekämpfung ist das?', gruppen: { chemisch: ['Insektizid spritzen'], biologisch: ['Marienkäfer aussetzen', 'Vögel durch Nistkästen fördern'], vorbeugend: ['Mischwald pflanzen', 'Fruchtfolge einhalten'] } },
        { frage: 'Unter welcher Bedingung entstehen die wenigsten Früchte?', richtig: 'im feinen Netz ohne Pinsel', falsch: ['bei freiem Zugang für alle', 'im Netz mit Pinselbestäubung', 'überall entstehen gleich viele'], erkl: 'Im Netz ohne Pinsel entsteht nur 1 Frucht je 100 Blüten.', bild: M.apfel },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum breiten sich Borkenkäfer in Fichtenforsten nach trockenen Sommern stark aus?', richtig: 'Geschwächte Fichten bilden zu wenig Harz zur Abwehr.', falsch: ['Trockene Käfer fliegen schneller.', 'Borkenkäfer trinken Harz.', 'Fichten wachsen dann besonders gut.'] },
        { art: 'reihenfolge', frage: 'Ordne die Aufgaben einer Arbeiterin nach ihrem Alter.', folge: ['Zellen putzen', 'Larven füttern', 'Waben bauen', 'Stock bewachen', 'Nektar sammeln'] },
        { art: 'zahl', frage: 'Ein Blattlausweibchen bekommt durchschnittlich 5 Töchter am Tag. Wie viele Töchter sind es nach 8 Tagen?', wert: 40, einheit: 'Töchter', tol: 0.001, weg: ['5 · 8 = 40. Schon nach gut einer Woche haben diese Töchter selbst Nachwuchs.'] },
        { frage: 'Eine Biene schwänzelt heute viel länger als gestern. Was bedeutet das für die anderen?', richtig: 'Die Futterquelle liegt weiter entfernt.', falsch: ['Die Futterquelle liegt näher am Stock.', 'Die Futterquelle enthält mehr Zucker.', 'Die Futterquelle liegt höher am Himmel.'], erkl: 'Die Dauer des Schwänzelns gibt die Entfernung an.' },
        { frage: 'Welche Maßnahmen im Schulgarten helfen bestäubenden Insekten?', richtig: ['heimische Blütenpflanzen säen', 'eine Ecke nur selten mähen', 'auf Insektizide verzichten'], falsch: ['Lampen die ganze Nacht brennen lassen', 'alle abgestorbenen Stängel sofort entfernen'], erkl: 'Bestäuber brauchen Nahrung, Nistplätze und wenig Störung.' },
        { art: 'zuordnen', frage: 'Was ist hier passiert?', paare: [['Borkenkäfer nach Dürre im Fichtenforst', 'Massenvermehrung'], ['Asiatischer Marienkäfer verdrängt Arten', 'invasives Neozoon'], ['Schlupfwespe wird gegen Schädlinge genutzt', 'biologische Bekämpfung'], ['Hummel trägt Pollen von Blüte zu Blüte', 'Bestäubung']] },
        { art: 'zahl', frage: 'Ein Zweig mit 300 Blüten ist frei zugänglich. Wie viele Früchte erwartest du nach den Werten?', wert: 36, einheit: 'Früchte', tol: 0.001, weg: ['12 Früchte je 100 Blüten', '3 · 12 = 36'], bild: M.apfel },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Bauer spritzt gegen Blattläuse. Im nächsten Jahr gibt es mehr Blattläuse als vorher. Erkläre.', muster: 'Das Mittel hat auch Marienkäfer und andere Feinde getötet. Blattläuse vermehren sich viel schneller als ihre Feinde. Überlebende Blattläuse haben dann keine Gegner mehr. Außerdem können einige gegen das Mittel resistent gewesen sein.' },
        { art: 'offen', frage: 'Eine Gemeinde will eine Wiese im Park seltener mähen und abends Lampen ausschalten. Anwohner finden das unordentlich. Schreibe eine Begründung dafür.', muster: 'Auf seltener gemähten Wiesen blühen mehr Pflanzen, sie bieten Nektar, Pollen und Raum für Larven. Nachtaktive Insekten kreisen nicht mehr bis zur Erschöpfung um Lampen. Mehr Insekten bedeuten mehr Bestäubung und mehr Futter für Vögel. Ein gemähter Rand zeigt, dass die Fläche gepflegt wird.' },
        { frage: 'Ein Gärtner tötet im Frühjahr alle Blattläuse und Marienkäfer. Einige Läuse wandern neu ein. Was ist wahrscheinlich?', richtig: 'Die Läuse vermehren sich zunächst fast ungestört.', falsch: ['Die Marienkäfer sind schneller zurück als die Läuse.', 'Die neuen Läuse können sich ohne Käfer nicht vermehren.', 'Die Pflanzen bleiben ohne Käfer dauerhaft frei von Läusen.'], erkl: 'Blattläuse vermehren sich viel schneller als ihre Feinde, und diese finden erst später wieder genug Nahrung.' },
        { frage: 'Zwei Felder sind gleich groß. Feld 1 trägt nur Raps, Feld 2 ist durch Hecken geteilt und wechselt die Frucht. Wo ist eine Massenvermehrung von Rapsschädlingen weniger wahrscheinlich?', richtig: 'auf Feld 2, weil Feinde dort Lebensraum finden', falsch: ['auf Feld 1, weil Schädlinge dort wenig Nahrung finden', 'auf Feld 1, weil dort nur eine Pflanzenart wächst', 'auf beiden gleich, weil die Fläche gleich groß ist'], erkl: 'Hecken bieten Nützlingen Platz, und der Fruchtwechsel entzieht Schädlingen die Nahrung.' },
        { art: 'offen', frage: 'Ein Imker sagt: „Solange es genug Honigbienen gibt, ist die Bestäubung gesichert.“ Nimm Stellung.', muster: 'Das greift zu kurz. Auch Wildbienen, Hummeln und Schwebfliegen bestäuben viele Pflanzen. Manche Blüten werden von ihnen besser erreicht, und Hummeln fliegen auch bei kühlem Wetter. Fällt durch eine Krankheit ein Bienenvolk aus, sichern andere Arten die Bestäubung.', punkte: ['auch andere Insekten bestäuben', 'unterschiedliche Fähigkeiten', 'Vielfalt als Absicherung'] },
        { frage: 'Wozu dient der Ansatz, bei dem im Netz mit dem Pinsel bestäubt wird?', richtig: 'Er zeigt, dass nicht das Netz selbst den Fruchtansatz verhindert.', falsch: ['Er zeigt, dass das Netz mehr Sonnenlicht an die Blüten lässt.', 'Er zeigt, dass Insekten die Blüten beim Besuch beschädigen.', 'Er zeigt, dass Äpfel auch ganz ohne Bestäubung entstehen.'], erkl: 'Trotz Netz entstehen viele Früchte, also liegt es an der fehlenden Pollenübertragung.', bild: M.apfel },
        A.berichtige,
      ] },
  ],
};
