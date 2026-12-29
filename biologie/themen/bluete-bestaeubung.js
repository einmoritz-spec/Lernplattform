import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { balken } from '../diagramm.js';
const M = {
  netz: balken({ titel: 'Kirschblüten an drei Zweigen', modell: true, y: 'Früchte von 100 Blüten', namen: ['frei zugänglich', 'im Netz', 'Netz und Pinsel'], reihen: [['Ernte', [30, 2, 33]]] }),
};
const B = begriffe([
  ['Bestäubung', 'Übertragung von Pollen auf die Narbe'],
  ['Befruchtung', 'Verschmelzen der Zellkerne von männlicher und weiblicher Geschlechtszelle'],
  ['Pollen', 'Blütenstaub, enthält die männlichen Geschlechtszellen'],
  ['Stempel', 'weiblicher Blütenteil aus Narbe, Griffel und Fruchtknoten'],
  ['Staubblatt', 'männlicher Blütenteil, bildet den Pollen'],
  ['Nektar', 'zuckerhaltiger Saft, der Insekten anlockt'],
  ['Fruchtknoten', 'Teil des Stempels, aus dem die Frucht entsteht'],
]);
const A = aussagen([
  'Aus der Samenanlage wird der Samen.',
  'Windblüten bilden sehr viel leichten Pollen.',
  'Kelchblätter schützen die Blütenknospe.',
  'Nach der Befruchtung entwickelt sich der Fruchtknoten zur Frucht.',
  'Hasel und Gräser werden vom Wind bestäubt.',
], [
  ['Bestäubung und Befruchtung sind dasselbe.', 'Bei der Bestäubung kommt nur der Pollen auf die Narbe. Erst wenn die Zellkerne verschmelzen, ist die Eizelle befruchtet.'],
  ['Bienen bestäuben, um der Pflanze zu helfen.', 'Sie sammeln Nahrung. Die Bestäubung geschieht nebenbei.'],
  ['Aus den Kronblättern entsteht die Frucht.', 'Die Kronblätter fallen ab, die Frucht entsteht aus dem Fruchtknoten.'],
  ['Windblüten sind groß und duften stark.', 'Sie sind klein und unscheinbar, denn sie müssen keine Insekten anlocken.'],
  ['Nektar ist dasselbe wie Pollen.', 'Nektar ist ein zuckerhaltiger Saft, Pollen ist Blütenstaub mit männlichen Geschlechtszellen.'],
]);
export default {
  einstieg: 'Wie Pollen auf die Narbe kommt und eine Frucht entsteht.',
  abschnitte: [
    { titel: 'Aufbau der Blüte', teile: [
      bild('bluete', 'Schema einer Blüte'),
      { art: 'liste', punkte: ['**Kelchblätter** schützen die Knospe.', '**Kronblätter** locken Insekten an.', '**Staubblätter** bilden in den Staubbeuteln den **Pollen**, darin liegen die männlichen Geschlechtszellen.', 'Der **Stempel** besteht aus Narbe, Griffel und Fruchtknoten. Im Fruchtknoten liegen die Samenanlagen mit je einer **Eizelle**.'] },
      { art: 'modell', id: 'bluete' },
    ] },
    { titel: 'Bestäubung', teile: [
      '**Bestäubung** heißt: Pollen gelangt auf die Narbe einer Blüte derselben Art.',
      { art: 'tabelle', kopf: ['Merkmal', 'Insektenbestäubung', 'Windbestäubung'], zeilen: [['Blüte', 'auffällig, duftend, mit Nektar', 'klein, unscheinbar, ohne Duft'], ['Pollen', 'klebrig, wenig', 'trocken, leicht, sehr viel'], ['Narbe', 'klein, klebrig', 'groß, oft federartig'], ['Beispiele', 'Kirsche, Raps, Salbei', 'Hasel, Gräser, Erle']] },
      'Insekten bekommen Nektar und Pollen, die Pflanze wird bestäubt. Beide haben einen Vorteil. Ohne Bestäuber gäbe es viel weniger Äpfel, Kirschen und Erdbeeren.',
    ] },
    { titel: 'Befruchtung und Frucht', teile: [
      'Das Pollenkorn keimt auf der Narbe und bildet einen **Pollenschlauch** bis zur Samenanlage. Dort verschmilzt der Kern der männlichen Zelle mit dem Kern der Eizelle: die **Befruchtung**. Danach wird aus der Samenanlage der **Samen**, aus dem Fruchtknoten die **Frucht**.',
      { art: 'merke', text: 'Erst Bestäubung (Pollen auf der Narbe), dann Befruchtung (Kerne verschmelzen).' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Bestäubung und Befruchtung sind dasselbe.', richtig: 'Bei der Bestäubung kommt nur der Pollen auf die Narbe. Erst wenn die Zellkerne verschmelzen, ist die Eizelle befruchtet.' },
      { art: 'irrtum', falsch: 'Bienen bestäuben, um der Pflanze zu helfen.', richtig: 'Sie sammeln Nahrung. Die Bestäubung geschieht nebenbei.' },
    ] },
  ],
  versuche: [
    { titel: 'Eine Blüte zerlegen', material: ['Tulpe', 'Kirsch- oder Rapsblüte', 'Pinzette', 'Lupe', 'Klebestreifen', 'Papier'], schritte: ['Zupfe die Blüte von außen nach innen auseinander.', 'Ordne die Teile in Kreisen auf dem Papier und klebe sie fest.', 'Schneide den Fruchtknoten längs auf und suche die Samenanlagen.', 'Beschrifte dein Legebild.'], beobachtung: 'Die Blütenteile stehen in Kreisen um den Stempel. Im Fruchtknoten liegen kleine helle Samenanlagen.', auswertung: ['Anzahl und Anordnung der Teile sind typisch für die Pflanzenfamilie. Bei der Tulpe sehen Kelch und Krone gleich aus.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Erst Bestäubung (Pollen auf der Narbe), dann Befruchtung (Kerne verschmelzen).'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('bluete', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('bluete'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('bluete', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Was entsteht woraus?', paare: [['Fruchtknoten', 'Frucht'], ['Samenanlage', 'Samen'], ['befruchtete Eizelle', 'Keimling']] },
        { frage: 'Was ist Bestäubung?', richtig: 'Pollen gelangt auf die Narbe.', falsch: ['Samen- und Eizelle verschmelzen.', 'Der Samen fällt ab.', 'Die Knospe öffnet sich.'] },
        { frage: 'Welcher Blütenteil lockt vor allem Insekten an?', richtig: 'Kronblatt', falsch: ['Kelchblatt', 'Fruchtknoten', 'Samenanlage'], erkl: 'Die oft bunten Kronblätter sind gut sichtbar.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Der Stempel besteht aus Narbe, {Griffel} und Fruchtknoten. Die Kelchblätter schützen die {Knospe}.', dazu: ['Staubbeutel', 'Frucht'] },
        { art: 'sortieren', frage: 'Sortiere die Blütenteile.', gruppen: { 'männlich': ['Staubbeutel', 'Pollenkörner'], weiblich: ['Narbe', 'Griffel', 'Samenanlage'] } },
        { frage: 'Wie viele Früchte bildeten sich an 100 Blüten im Netz?', richtig: '2', falsch: ['30', '33', '100'], erkl: 'Bei den Blüten im Netz zeigt das Diagramm nur 2 Früchte.', bild: M.netz },
        A.eine,
      ],
      mittel: [
        { frage: 'Woran erkennst du eine Windblüte?', richtig: ['unscheinbare Blüte', 'sehr viel leichter Pollen'], falsch: ['starker Duft', 'viel Nektar'] },
        { art: 'reihenfolge', frage: 'Ordne den Weg zur Frucht.', folge: ['Pollen gelangt auf die Narbe', 'Pollenschlauch wächst durch den Griffel', 'Zellkerne verschmelzen', 'Frucht und Samen reifen'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Männliche Geschlechtszellen entstehen in den {Staubblättern|Staubbeuteln}. Die Eizelle liegt im {Fruchtknoten}.', dazu: [] },
        { art: 'sortieren', frage: 'Wie werden diese Pflanzen bestäubt? Sortiere.', gruppen: { 'durch Insekten': ['Apfelbaum', 'Salbei', 'Raps'], 'durch den Wind': ['Roggen', 'Birke', 'Haselstrauch'] } },
        { frage: 'Eine Biene trägt Pollen von einer Löwenzahnblüte auf die Narbe einer Kirschblüte. Entsteht daraus eine Kirsche?', richtig: 'nein, der Pollen stammt von einer anderen Art', falsch: ['ja, jeder Pollen kann jede Eizelle befruchten', 'ja, aber die Kirsche schmeckt dann bitter', 'nein, Bienen bringen nie Pollen auf Narben'], erkl: 'Eine Bestäubung mit Erfolg braucht Pollen derselben Art.' },
        { art: 'zuordnen', frage: 'Was wird nach der Befruchtung aus den Teilen der Kirschblüte?', paare: [['Fruchtknoten', 'Kirsche mit Fruchtfleisch und Stein'], ['Samenanlage', 'Samen im Inneren des Steins'], ['Kronblätter', 'fallen welk ab']] },
        { frage: 'Beim Pinseln kam Pollen einer anderen Kirschsorte auf die Narben. Wessen Aufgabe wurde damit ersetzt?', richtig: 'die der Insekten', falsch: ['die der Wurzeln', 'die der Kelchblätter', 'die der Fruchtknoten'], erkl: 'Der Pinsel überträgt Pollen, wie es sonst Bienen und andere Insekten tun.', bild: M.netz },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'In einem Apfelgarten regnet es während der ganzen Blüte. Im Herbst gibt es kaum Äpfel. Erkläre.', muster: 'Bei Regen und Kälte fliegen Bienen und andere Insekten kaum. Die Blüten werden nicht bestäubt, also gelangt kein Pollen auf die Narben. Ohne Bestäubung gibt es keine Befruchtung, die Fruchtknoten reifen nicht zu Früchten, die Blüten fallen ab.' },
        { art: 'offen', frage: 'Hasel und Erle blühen, bevor ihre Blätter austreiben. Welchen Vorteil hat das?', muster: 'Beide werden vom Wind bestäubt. Ohne Laub kann der Wind den Pollen ungehindert von Baum zu Baum tragen, er bleibt nicht an Blättern hängen.' },
        { frage: 'Von einer Tulpenblüte werden vor dem Öffnen alle Staubblätter entfernt. Trotzdem bildet sie Samen. Was ist die beste Erklärung?', richtig: 'Pollen einer anderen Tulpe gelangte auf die Narbe.', falsch: ['Die Kronblätter haben die Eizellen befruchtet.', 'Samen entstehen bei Tulpen immer ohne Pollen.', 'Die Narbe hat selbst neue Pollenkörner gebildet.'], erkl: 'Ohne eigene Staubblätter kann Pollen von anderen Blüten der Art kommen.' },
        { frage: 'Eine Blüte hat eine sehr lange, enge Röhre mit Nektar am Grund. Welcher Besucher ist am besten geeignet?', richtig: 'ein Falter mit langem Saugrüssel', falsch: ['eine Fliege mit kurzem Tupfrüssel', 'ein Käfer mit beißenden Mundteilen', 'der Wind, der durch die Wiese weht'], erkl: 'Nur ein langer Rüssel reicht bis zum Nektar. Dabei berührt der Falter Staubblätter und Narbe.' },
        { art: 'offen', frage: 'Ein Landwirt stellt zur Rapsblüte Bienenvölker an sein Feld, obwohl Raps auch durch Wind bestäubt werden kann. Begründe, warum das beiden Seiten nützen kann.', muster: 'Die Bienen finden im Raps viel Nektar und Pollen. Der Imker erhält Honig. Beim Sammeln tragen die Bienen Pollen auf viele Narben. Dadurch können mehr Samenanlagen befruchtet werden und die Ernte steigt.', punkte: ['Nahrung für die Bienen', 'Bestäubung nebenbei', 'mehr Samen und höherer Ertrag'] },
        { frage: 'Welche Schlüsse sind durch den Versuch gestützt?', richtig: ['Ohne Insektenbesuch entstehen an diesem Baum kaum Kirschen.', 'Das Netz selbst verhindert die Fruchtbildung nicht.'], falsch: ['Kirschen werden vor allem durch den Wind bestäubt.', 'Jede bestäubte Blüte wird sicher zu einer Kirsche.'], erkl: 'Der Ansatz mit Netz und Pinsel liefert viele Früchte, das Netz schadet also nicht. Trotz Bestäubung bringt nur ein Teil der Blüten Früchte.', bild: M.netz },
        A.berichtige,
      ] },
  ],
};
