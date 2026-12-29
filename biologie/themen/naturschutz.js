import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Nachhaltigkeit', 'Nutzung, bei der nicht mehr verbraucht wird, als nachwächst'],
  ['Biodiversität', 'Vielfalt der Arten, Gene und Ökosysteme'],
  ['Neobiota', 'Arten, die durch Menschen nach 1492 in neue Gebiete kamen'],
  ['invasive Art', 'gebietsfremde Art, die heimische Arten oder Ökosysteme gefährdet'],
  ['Monokultur', 'Anbau nur einer Pflanzenart auf großer Fläche'],
  ['ökologischer Fußabdruck', 'Fläche, die für unseren Verbrauch nötig ist'],
  ['nachwachsender Rohstoff', 'pflanzlicher oder tierischer Stoff, der sich erneuert'],
]);
const A = aussagen([
  'Waldboden speichert Wasser.',
  'Mischwälder verteilen das Risiko bei Schädlingen.',
  'Nicht jede eingewanderte Art ist invasiv.',
  'Holz speichert Kohlenstoff.',
  'Zur Biodiversität gehört auch die Vielfalt der Gene.',
], [
  ['Aufforsten allein löst die Klimakrise.', 'Bäume binden Kohlenstoff nur langsam und begrenzt. Emissionen zu senken ist wichtiger.'],
  ['Holz zu nutzen schadet immer dem Wald.', 'Nachhaltige Forstwirtschaft entnimmt nicht mehr, als nachwächst. Verbautes Holz speichert Kohlenstoff weiter.'],
  ['Alle Neobiota sind schädlich.', 'Die meisten fallen kaum auf. Nur ein kleiner Teil ist invasiv. Auch Kartoffel und Mais kamen aus Amerika.'],
  ['Borkenkäfer kommen nur in kranken Wäldern vor.', 'Sie gehören zum Wald. Zur Plage werden sie bei Dürre, Sturmholz und in Fichtenforsten.'],
]);
export default {
  einstieg: 'Der Begriff Nachhaltigkeit stammt aus dem Wald: Hans Carl von Carlowitz schrieb 1713, man solle nur so viel Holz schlagen, wie nachwächst.',
  abschnitte: [
    { titel: 'Was der Wald leistet', teile: [
      { art: 'tabelle', kopf: ['Aufgabe', 'Erklärung'], zeilen: [['Wasserspeicher', 'Waldboden saugt Regen auf und gibt ihn langsam und gefiltert ab'], ['Klima', 'bindet Kohlenstoff in Holz und Boden, kühlt durch Verdunstung'], ['Rohstoff', 'Holz für Bau, Papier, Wärme, wächst nach'], ['Schutz', 'hält Boden fest, bremst Lawinen, Lärm und Staub'], ['Lebensraum', 'Heimat vieler Tausend Arten'], ['Erholung', 'Wandern, Ruhe, saubere Luft']] },
      'Rund ein Drittel Deutschlands ist Wald, in Sachsen-Anhalt etwa ein Viertel.',
    ] },
    { titel: 'Warum der Wald leidet', teile: [
      bild('borken-gaenge', 'Buchdrucker fressen unter der Rinde der Fichte und unterbrechen den Stofftransport.'),
      'Dürre schwächt Bäume. Fichten bilden dann zu wenig Harz, um **Borkenkäfer** abzuwehren. In einem Forst aus nur einer Baumart (**Monokultur**) breiten sie sich schnell aus. Im Harz starben ab 2018 große Fichtenflächen ab. **Mischwälder** verteilen das Risiko.',
      'In den 1980er Jahren schädigte **saurer Regen** aus Schwefeldioxid und Stickstoffoxiden die Wälder. Filter in Kraftwerken und Katalysatoren haben das stark verringert.',
    ] },
    { titel: 'Neue Arten', teile: [
      '**Neobiota** sind Arten, die seit 1492 durch Menschen in neue Gebiete gelangt sind. Verdrängen sie heimische Arten, nennt man sie **invasiv**.',
      bild('f-waschbaer', 'Der Waschbär stammt aus Nordamerika und wurde 1934 am Edersee in Hessen ausgesetzt.'),
      { art: 'tabelle', kopf: ['Art', 'Herkunft', 'Folge'], zeilen: [['Waschbär', 'Nordamerika', 'frisst Eier, Amphibien und Jungvögel'], ['Riesen-Bärenklau', 'Kaukasus', 'verdrängt Pflanzen, Saft verbrennt die Haut im Licht'], ['Douglasie', 'Nordamerika', 'Holzbaum, gilt als trockenheitsfester als die Fichte']] },
    ] },
    { titel: 'Nachhaltig handeln', teile: [
      '**Biodiversität** meint die Vielfalt der Arten, der Gene und der Ökosysteme. **Nachhaltig** handelt, wer nur so viel nutzt, wie nachwächst, damit auch spätere Generationen gut leben können. Der **ökologische Fußabdruck** gibt an, wie viel Fläche unser Lebensstil braucht. In Deutschland sind es rund drei Erden, wenn alle so leben würden.',
      '**Beschreiben oder bewerten?** „In diesem Forst wachsen zu 80 Prozent Fichten“ ist eine **deskriptive** Aussage, man kann sie prüfen. „Dieser Forst sollte Mischwald werden“ ist **normativ**, sie enthält ein Werturteil.',
      { art: 'merke', text: 'Mischwälder überstehen Dürre, Sturm und Schädlinge besser als Monokulturen.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Aufforsten allein löst die Klimakrise.', richtig: 'Bäume binden Kohlenstoff nur langsam und begrenzt. Emissionen zu senken ist wichtiger.' },
      { art: 'irrtum', falsch: 'Holz zu nutzen schadet immer dem Wald.', richtig: 'Nachhaltige Forstwirtschaft entnimmt nicht mehr, als nachwächst. Verbautes Holz speichert Kohlenstoff weiter.' },
    ] },
  ],
  versuche: [
    { titel: 'Wie viel Regen hält Waldboden zurück?', frage: 'Speichert Waldboden mehr Wasser als Sand?', material: ['3 Trichter mit Filterpapier', '3 Messzylinder', 'je 50 g trockene Walderde', 'Moos und Sand', 'Wasser', 'Stoppuhr'], schritte: ['Fülle die Proben in die Trichter.', 'Gieße auf jede langsam 100 ml Wasser.', 'Miss nach 10 Minuten, wie viel durchgelaufen ist.', 'Berechne das gespeicherte Wasser.'], beobachtung: 'Durch Sand läuft das meiste Wasser rasch hindurch. Walderde und besonders Moos halten viel zurück.', auswertung: ['Humus und Moos wirken wie ein Schwamm. Waldboden mindert Hochwasser und versorgt Bäume in trockenen Zeiten.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Mischwälder überstehen Dürre, Sturm und Schädlinge besser als Monokulturen.'] }] },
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
        { art: 'zuordnen', frage: 'Welche Aufgabe des Waldes passt?', paare: [['Regen versickert langsam', 'Wasserspeicher'], ['Balken für ein Dach', 'Rohstoff'], ['Wurzeln halten den Hang', 'Schutz'], ['Kohlenstoff im Holz', 'Klima']] },
        { frage: 'Was heißt nachhaltig im ursprünglichen Sinn?', richtig: 'nur so viel Holz schlagen, wie nachwächst', falsch: ['gar kein Holz schlagen', 'nur alte Bäume pflanzen', 'Holz sofort verbrennen'] },
        { art: 'sortieren', frage: 'Beschreibende oder wertende Aussage?', gruppen: { beschreibend: ['Der Wald ist 40 Hektar groß.', '2018 fiel wenig Regen.'], wertend: ['Man sollte weniger Papier verbrauchen.', 'Windräder gehören nicht in den Wald.'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum sterben in einem Fichtenforst nach einer Dürre so viele Bäume auf einmal?', richtig: 'Alle Bäume sind geschwächt und für denselben Käfer geeignet.', falsch: ['Fichten brauchen kein Wasser.', 'Der Borkenkäfer frisst alle Baumarten gleich gern.', 'In Forsten gibt es keine Mineralstoffe.'] },
        { frage: 'Welche Maßnahmen fördern die Biodiversität im Wald?', richtig: ['Totholz liegen lassen', 'verschiedene Baumarten pflanzen', 'alte Höhlenbäume erhalten'], falsch: ['alle Sträucher entfernen', 'nur Fichten pflanzen'] },
        { art: 'zahl', frage: 'Ein Wald von 50 Hektar hat einen Zuwachs von 11 Kubikmetern Holz je Hektar und Jahr. Wie viele Kubikmeter darf man im Jahr höchstens schlagen, um nachhaltig zu wirtschaften?', wert: 550, einheit: 'm³', tol: 0.0018, weg: ['50 · 11 m³ = 550 m³'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Auf einer abgestorbenen Fichtenfläche im Harz stehen zwei Wege zur Wahl: neu pflanzen oder sich selbst überlassen. Nenne je zwei Argumente und entscheide dich begründet.', muster: 'Pflanzen: Man kann klimafeste Mischbaumarten wählen, und es gibt schneller Holz und Erosionsschutz. Überlassen: Es kostet nichts, Totholz fördert viele Arten, und es setzen sich angepasste Bäume durch. Die Entscheidung hängt vom Ziel ab: Im Nationalpark zählt der natürliche Ablauf, im Wirtschaftswald eher das Pflanzen.', punkte: ['Argumente für beide Wege', 'Fakten und Werte getrennt', 'eigene Entscheidung begründet'] },
        { art: 'offen', frage: 'Soll man Waschbären stärker bejagen? Trenne in deiner Antwort Tatsachen und Werte.', muster: 'Tatsachen: Der Waschbär ist eingeführt, vermehrt sich stark und frisst Eier und Amphibien. Bejagung senkt den Bestand oft nur kurz, weil mehr Junge überleben. Werte: Schutz bedrohter Arten gegen Tierschutz des einzelnen Tieres. Ein möglicher Mittelweg ist, Nester und Teiche gezielt zu schützen.' },
        A.berichtige,
      ] },
  ],
};
