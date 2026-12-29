import { aussagen, begriffe, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Warum breiten sich Borkenkäfer in Fichtenforsten nach trockenen Sommern stark aus?', richtig: 'Geschwächte Fichten bilden zu wenig Harz zur Abwehr.', falsch: ['Trockene Käfer fliegen schneller.', 'Borkenkäfer trinken Harz.', 'Fichten wachsen dann besonders gut.'] },
        { art: 'reihenfolge', frage: 'Ordne die Aufgaben einer Arbeiterin nach ihrem Alter.', folge: ['Zellen putzen', 'Larven füttern', 'Waben bauen', 'Stock bewachen', 'Nektar sammeln'] },
        { art: 'zahl', frage: 'Ein Blattlausweibchen bekommt durchschnittlich 5 Töchter am Tag. Wie viele Töchter sind es nach 8 Tagen?', wert: 40, einheit: 'Töchter', tol: 0.001, weg: ['5 · 8 = 40. Schon nach gut einer Woche haben diese Töchter selbst Nachwuchs.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Bauer spritzt gegen Blattläuse. Im nächsten Jahr gibt es mehr Blattläuse als vorher. Erkläre.', muster: 'Das Mittel hat auch Marienkäfer und andere Feinde getötet. Blattläuse vermehren sich viel schneller als ihre Feinde. Überlebende Blattläuse haben dann keine Gegner mehr. Außerdem können einige gegen das Mittel resistent gewesen sein.' },
        { art: 'offen', frage: 'Eine Gemeinde will eine Wiese im Park seltener mähen und abends Lampen ausschalten. Anwohner finden das unordentlich. Schreibe eine Begründung dafür.', muster: 'Auf seltener gemähten Wiesen blühen mehr Pflanzen, sie bieten Nektar, Pollen und Raum für Larven. Nachtaktive Insekten kreisen nicht mehr bis zur Erschöpfung um Lampen. Mehr Insekten bedeuten mehr Bestäubung und mehr Futter für Vögel. Ein gemähter Rand zeigt, dass die Fläche gepflegt wird.' },
        A.berichtige,
      ] },
  ],
};
