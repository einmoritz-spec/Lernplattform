import { aussagen, begriffe } from '../helfer.js';
import { allele } from '../generatoren.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Genpool', 'Gesamtheit aller Allele einer Population'],
  ['Allelfrequenz', 'Häufigkeit eines Allels in der Population'],
  ['Gendrift', 'zufällige Änderung der Allelhäufigkeit'],
  ['Genfluss', 'Austausch von Allelen zwischen Populationen'],
  ['Flaschenhalseffekt', 'Verlust genetischer Vielfalt durch starke Verkleinerung der Population'],
  ['Gründereffekt', 'geringe Vielfalt, weil wenige Individuen eine Population begründen'],
  ['reproduktive Fitness', 'Beitrag zum Genpool der nächsten Generation'],
  ['gerichtete Selektion', 'Selektion, die einen Rand der Verteilung begünstigt'],
]);
const A = aussagen([
  'Selektion wirkt am Phänotyp.',
  'Gendrift wirkt in kleinen Populationen besonders stark.',
  'Mutationen geschehen unabhängig vom Nutzen.',
  'Genfluss macht Populationen einander ähnlicher.',
  'Die Population ist die Einheit der Evolution.',
], [
  ['Einzelne Lebewesen passen sich im Lauf ihres Lebens evolutionär an.', 'Ein Individuum evoluiert nicht. Es verändert sich die Zusammensetzung der Population über Generationen.'],
  ['Der Stärkste überlebt.', 'Fitness meint Fortpflanzungserfolg. Tarnung, Partnerwahl oder Sparsamkeit können wichtiger sein als Kraft.'],
  ['Gendrift führt zu besserer Angepasstheit.', 'Sie wirkt zufällig, auch günstige Allele können verloren gehen.'],
  ['Bakterien bilden Resistenzen, weil sie das Antibiotikum bemerken.', 'Resistente Varianten gibt es zufällig schon vorher, das Mittel begünstigt sie.'],
]);
export default {
  einstieg: 'Evolution heißt im Kern: Die Häufigkeit von Allelen in einer Population verändert sich.',
  abschnitte: [
    { titel: 'Synthetische Evolutionstheorie', teile: [
      'Sie verbindet Darwins Selektionstheorie mit Genetik, Populationsbiologie und Paläontologie. Betrachtet wird die **Population** mit ihrem **Genpool**, also der Gesamtheit aller Allele.',
      { art: 'tabelle', kopf: ['Faktor', 'Wirkung auf den Genpool'], zeilen: [['**Mutation**', 'schafft neue Allele, zufällig'], ['**Rekombination**', 'mischt Allele neu, schafft Vielfalt der Phänotypen'], ['**Selektion**', 'verändert Häufigkeiten gerichtet nach Angepasstheit'], ['**Gendrift**', 'verändert Häufigkeiten zufällig, stark in kleinen Populationen'], ['**Genfluss**', 'Zu- und Abwanderung tauschen Allele aus'], ['**Isolation**', 'unterbricht den Genfluss']] },
      { art: 'merke', text: 'Mutation und Rekombination liefern Vielfalt. Selektion gibt der Evolution eine Richtung.' },
    ] },
    { titel: 'Selektionstypen', teile: [
      { art: 'bild', ...S.selektionstypen, unterschrift: 'Drei Typen der Selektion, gestrichelt der Zustand vorher' },
      { art: 'tabelle', kopf: ['Typ', 'Begünstigt', 'Beispiel'], zeilen: [['**stabilisierend**', 'mittlere Werte', 'Geburtsgewicht beim Menschen'], ['**gerichtet**', 'einen Rand', 'Resistenz gegen Antibiotika'], ['**aufspaltend** (disruptiv)', 'beide Ränder', 'Finken mit kleinen und großen Schnäbeln']] },
      '**Selektionsfaktoren** sind abiotisch (Kälte, Trockenheit) oder biotisch (Räuber, Parasiten, Konkurrenz, Partnerwahl).',
    ] },
    { titel: 'Gendrift', teile: [
      { art: 'modul', id: 'gendrift', titel: 'Zufall in kleinen Populationen', text: 'Vergleiche kleine und große Populationen.' },
      'Beim **Flaschenhalseffekt** überleben nur wenige, zum Beispiel beim Geparden. Beim **Gründereffekt** besiedeln wenige einen neuen Lebensraum. In beiden Fällen sinkt die genetische Vielfalt.',
      '**Reproduktive Fitness** ist der Beitrag eines Individuums zum Genpool der nächsten Generation.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Einzelne Lebewesen passen sich im Lauf ihres Lebens evolutionär an.', richtig: 'Ein Individuum evoluiert nicht. Es verändert sich die Zusammensetzung der Population über Generationen.' },
      { art: 'irrtum', falsch: 'Der Stärkste überlebt.', richtig: 'Fitness meint Fortpflanzungserfolg. Tarnung, Partnerwahl oder Sparsamkeit können wichtiger sein als Kraft.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Mutation und Rekombination liefern Vielfalt. Selektion gibt der Evolution eine Richtung.'] }] },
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
        { art: 'sortieren', frage: 'Zufällig oder gerichtet?', gruppen: { 'zufällig': ['Mutation', 'Gendrift', 'Rekombination'], gerichtet: ['Selektion'] } },
        { art: 'zuordnen', frage: 'Welcher Selektionstyp?', paare: [['mittlere Größe im Vorteil', 'stabilisierend'], ['große Tiere im Vorteil', 'gerichtet'], ['kleine und große im Vorteil', 'aufspaltend']] },
        { frage: 'Was schafft als einziger Faktor völlig neue Allele?', richtig: 'Mutation', falsch: ['Selektion', 'Gendrift', 'Isolation'] },
        A.eine,
      ],
      mittel: [
        allele(1),
        { frage: 'Fünf Vögel gründen auf einer Insel eine Population. Ein auf dem Festland seltenes Allel ist dort nun häufig. Das ist ein', richtig: 'Gründereffekt', falsch: ['Selektionsvorteil in jedem Fall', 'Genfluss', 'Flaschenhals durch Räuber'] },
        { frage: 'Sichelzellanämie ist gefährlich, das Allel ist in Malariagebieten trotzdem häufig. Warum?', richtig: 'Mischerbige sind besser gegen schwere Malaria geschützt.', falsch: ['Malaria erzeugt die Mutation.', 'Das Allel ist dominant tödlich.', 'Dort gibt es keine Selektion.'] },
        A.mehrere,
      ],
      schwer: [
        allele(2),
        { art: 'offen', frage: 'Elefanten ohne Stoßzähne wurden in Mosambik nach Jahren starker Wilderei häufiger. Erkläre mit der synthetischen Theorie.', muster: 'Allele für Stoßzahnlosigkeit gab es durch Mutation schon vorher in geringer Häufigkeit. Wilderer töteten vor allem Tiere mit Stoßzähnen. Tiere ohne Stoßzähne überlebten häufiger und bekamen mehr Nachkommen, das Allel wurde häufiger. Es ist eine gerichtete Selektion durch den Menschen. In der kleinen Restpopulation kann auch Gendrift beigetragen haben.' },
        A.berichtige,
      ] },
  ],
};
