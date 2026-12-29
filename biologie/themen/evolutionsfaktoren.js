import { aussagen, begriffe } from '../helfer.js';
import { allele } from '../generatoren.js';
import * as S from '../schemata.js';
import { balken, linien } from '../diagramm.js';
const M = {
  drift: linien({ titel: 'Häufigkeit eines neutralen Allels in drei Populationen', modell: true, x: 'Generation', y: 'Allelfrequenz in %', reihen: [['P', [[0, 50], [10, 70], [20, 60], [30, 85], [40, 100]]], ['Q', [[0, 50], [10, 35], [20, 20], [30, 10], [40, 0]]], ['R', [[0, 50], [10, 52], [20, 49], [30, 51], [40, 50]]]] }),
  koerner: balken({ titel: 'Schnabelhöhe einer Finkenpopulation vor und nach einer Dürre', modell: true, y: 'Anteil der Tiere in %', namen: ['8 mm', '9 mm', '10 mm', '11 mm', '12 mm'], reihen: [['vor der Dürre', [10, 25, 30, 25, 10]], ['danach geschlüpft', [4, 14, 28, 34, 20]]] }),
};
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
        { frage: 'Wie nennt man die Gesamtheit aller Allele einer Population?', richtig: 'Genpool', falsch: ['Genotyp', 'Genom', 'Genfluss'], erkl: 'Der Genotyp beschreibt ein Individuum, der Genpool die ganze Population.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Verändern sich Allelhäufigkeiten durch Zufall, spricht man von {Gendrift}. Der Austausch von Allelen durch Zuwanderung heißt {Genfluss}.', dazu: ['Selektion', 'Rekombination'] },
        { art: 'zuordnen', frage: 'Welcher Evolutionsfaktor wirkt hier?', paare: [['ein Kopierfehler erzeugt ein neues Allel', 'Mutation'], ['Crossing-over mischt elterliche Allele', 'Rekombination'], ['ein Sturm tötet zufällig viele Käfer', 'Gendrift'], ['zugewanderte Frösche pflanzen sich hier fort', 'Genfluss']] },
        A.eine,
      ],
      mittel: [
        allele(1),
        { frage: 'Fünf Vögel gründen auf einer Insel eine Population. Ein auf dem Festland seltenes Allel ist dort nun häufig. Das ist ein', richtig: 'Gründereffekt', falsch: ['Selektionsvorteil in jedem Fall', 'Genfluss', 'Flaschenhals durch Räuber'] },
        { frage: 'Sichelzellanämie ist gefährlich, das Allel ist in Malariagebieten trotzdem häufig. Warum?', richtig: 'Mischerbige sind besser gegen schwere Malaria geschützt.', falsch: ['Malaria erzeugt die Mutation.', 'Das Allel ist dominant tödlich.', 'Dort gibt es keine Selektion.'] },
        { frage: 'Auf einer windigen Insel haben viele Insektenarten kurze Flügel. Welche Erklärung entspricht der synthetischen Theorie?', richtig: 'Kurzflügelige Varianten wurden seltener ins Meer geweht.', falsch: ['Die Insekten verkürzten ihre Flügel, weil Fliegen gefährlich war.', 'Der Wind erzeugte gezielt Mutationen für kurze Flügel.', 'Die Tiere nutzten die Flügel wenig und vererbten das an Junge.'], erkl: 'Varianten entstehen zufällig. Wer seltener verweht wird, hinterlässt mehr Nachkommen.' },
        { frage: 'Welche Situationen sind Beispiele für gerichtete Selektion?', richtig: ['Eine Dürre begünstigt Finken mit besonders kräftigen Schnäbeln.', 'Ein Herbizid lässt resistente Unkräuter häufiger werden.', 'Große Maschen im Netz begünstigen kleiner bleibende Fische.'], falsch: ['Sehr kleine und sehr große Neugeborene sterben häufiger.', 'Ein Erdrutsch tötet zufällig die Hälfte aller Schnecken.'], erkl: 'Bei gerichteter Selektion hat ein Rand der Merkmalsverteilung den Vorteil.' },
        { art: 'sortieren', frage: 'Flaschenhals oder Gründereffekt?', gruppen: { Flaschenhalseffekt: ['Jagd lässt von Tausenden Robben wenige übrig', 'eine Flut verschont nur wenige Mäuse eines Tals'], 'Gründereffekt': ['wenige Echsen treiben auf eine leere Insel', 'einige Samen begründen einen neuen Bestand'] } },
        A.mehrere,
      ],
      schwer: [
        allele(2),
        { art: 'offen', frage: 'Elefanten ohne Stoßzähne wurden in Mosambik nach Jahren starker Wilderei häufiger. Erkläre mit der synthetischen Theorie.', muster: 'Allele für Stoßzahnlosigkeit gab es durch Mutation schon vorher in geringer Häufigkeit. Wilderer töteten vor allem Tiere mit Stoßzähnen. Tiere ohne Stoßzähne überlebten häufiger und bekamen mehr Nachkommen, das Allel wurde häufiger. Es ist eine gerichtete Selektion durch den Menschen. In der kleinen Restpopulation kann auch Gendrift beigetragen haben.' },
        { frage: 'Ein Antibiotikum wird abgesetzt. Die resistenten Bakterien werden danach langsam seltener. Welche Erklärung passt?', richtig: 'Ohne das Mittel kostet die Resistenz oft Wachstum, ohne zu nützen.', falsch: ['Ohne das Mittel verlernen die Bakterien die Resistenz durch Nichtgebrauch.', 'Ohne das Mittel entstehen gezielt Mutationen zurück zur alten Form.', 'Ohne das Mittel wirkt keine Selektion mehr auf die Bakterien ein.'], erkl: 'Resistenzmechanismen verursachen häufig Kosten. Dann vermehren sich empfindliche Zellen etwas schneller.' },
        { frage: 'Ein Forscher will zeigen, dass die Mutation zur Resistenz schon vor dem Kontakt mit dem Mittel entsteht. Welcher Befund stützt das?', richtig: 'Proben aus einer nie behandelten Kultur enthalten einzelne resistente Zellen.', falsch: ['Nach langer Behandlung besteht die Kultur fast nur aus resistenten Zellen.', 'Höhere Dosen des Mittels töten in kurzer Zeit mehr empfindliche Zellen.', 'Resistente Zellen geben die Eigenschaft bei der Teilung an Tochterzellen weiter.'], erkl: 'Nur resistente Zellen ohne jeden Kontakt zeigen, dass das Mittel die Variante nicht erst hervorruft.' },
        { art: 'offen', frage: 'Eine Vogelart legt meist vier Eier. Gelege mit zwei oder sieben Eiern hinterlassen im Mittel weniger überlebende Junge. Erkläre den Befund und nenne den Selektionstyp.', muster: 'Bei sehr wenigen Eiern ist die mögliche Zahl der Nachkommen gering. Bei sehr vielen können die Eltern nicht alle Jungen ausreichend füttern, viele verhungern. Die höchste reproduktive Fitness haben Vögel mit mittlerer Gelegegröße, ihre Allele werden häufiger. Es liegt stabilisierende Selektion vor, die beide Ränder benachteiligt.', punkte: ['Kosten der Brutpflege', 'reproduktive Fitness', 'mittlere Werte im Vorteil', 'stabilisierende Selektion'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'In welcher Population geht das Allel verloren?', richtig: 'in Population Q', falsch: ['in Population P', 'in Population R', 'in keiner davon'], erkl: 'Die Kurve von Q erreicht 0 %.', bild: M.drift },
        { art: 'zahl', frage: 'Welche Häufigkeit hat das Allel in Population P in Generation 30?', wert: 85, einheit: '%', tol: 0.001, weg: ['Der Punkt der Kurve P bei Generation 30 liegt bei 85 %.'], bild: M.drift },
        { frage: 'Welche Schnabelhöhe war bei den nach der Dürre geschlüpften Tieren am häufigsten?', richtig: '11 mm', falsch: ['10 mm', '12 mm', '9 mm'], erkl: 'Bei den danach geschlüpften Tieren hat 11 mm mit 34 % den höchsten Balken.', bild: M.koerner },
      ],
      mittel: [
        { frage: 'Welche Population ist vermutlich am größten?', richtig: 'R, weil die Häufigkeit nur wenig schwankt.', falsch: ['P, weil das Allel am Ende überall vorkommt.', 'Q, weil sich die Häufigkeit stetig ändert.', 'P, weil die Häufigkeit am stärksten steigt.'], erkl: 'Gendrift wirkt in großen Populationen schwach. Die starken Ausschläge von P und Q sprechen für kleine Bestände.', bild: M.drift },
        { frage: 'Welcher Selektionstyp zeigt sich?', richtig: 'gerichtete Selektion', falsch: ['stabilisierende Selektion', 'aufspaltende Selektion', 'keine Selektion'], erkl: 'Die Verteilung hat sich zu höheren Schnäbeln verschoben.', bild: M.koerner },
        { art: 'zahl', frage: 'Wie viel Prozent der nach der Dürre geschlüpften Tiere haben mindestens 11 mm Schnabelhöhe?', wert: 54, einheit: '%', tol: 0.001, weg: ['34 % + 20 % = 54 %'], bild: M.koerner },
      ],
      schwer: [
        { frage: 'Warum belegt Population P nicht, dass das Allel vorteilhaft ist?', richtig: 'Auch ein neutrales Allel kann allein durch Zufall fixiert werden.', falsch: ['Ein vorteilhaftes Allel kann niemals eine Häufigkeit von 100 % erreichen.', 'Die Häufigkeit sinkt zwischendurch, deshalb wirkt hier nur Genfluss.', 'Ein Vorteil zeigt sich erst, wenn das Allel wieder verschwunden ist.'], erkl: 'Bei Gendrift führt Zufall in kleinen Populationen zur Fixierung oder zum Verlust, wie der Vergleich mit Q zeigt.', bild: M.drift },
        { frage: 'Was muss zusätzlich belegt sein, damit die Verschiebung als Evolution durch Selektion gelten kann?', richtig: ['Die Schnabelhöhe ist zumindest teilweise erblich.', 'Vögel mit hohen Schnäbeln überlebten die Dürre häufiger.', 'Die Unterschiede beruhen nicht nur auf besserem Futter beim Aufwachsen.'], falsch: ['Jeder einzelne Vogel vergrößerte während der Dürre seinen Schnabel.', 'Die Dürre erzeugte gezielt Mutationen für hohe Schnäbel.'], erkl: 'Nur erbliche Unterschiede mit unterschiedlichem Fortpflanzungserfolg verändern den Genpool.', bild: M.koerner },
        { art: 'offen', frage: 'Ein Naturschutzprojekt will drei kleine, getrennte Bestände eines Lurchs verbinden. Begründe den Nutzen mithilfe des Diagramms.', muster: 'In kleinen isolierten Populationen schwanken Allelhäufigkeiten stark, Allele gehen wie bei Q verloren oder werden wie bei P fixiert. Dadurch sinkt die genetische Vielfalt. Eine Verbindung ermöglicht Genfluss, der verlorene Allele zurückbringt und den wirksamen Bestand vergrößert. So wirkt Gendrift schwächer und die Fähigkeit zur Anpassung bleibt eher erhalten.', punkte: ['Gendrift in kleinen Beständen', 'Verlust von Allelen', 'Genfluss', 'Anpassungsfähigkeit'], bild: M.drift },
      ] },
  ],
};
