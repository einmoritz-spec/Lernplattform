import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
      { art: 'tabelle', kopf: ['Merkmal', 'Insektenbestäubung', 'Windbestäubung'], zeilen: [['Blüte', 'auffällig, duftend, mit Nektar', 'klein, unscheinbar, ohne Duft'], ['Pollen', 'klebrig, wenig', 'trocken, leicht, sehr viel'], ['Narbe', 'klein, klebrig', 'groß, oft federartig'], ['Beispiele', 'Kirsche, Raps, Salbei', 'Hasel, Gräser, Kiefer']] },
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
        A.eine,
      ],
      mittel: [
        { frage: 'Woran erkennst du eine Windblüte?', richtig: ['unscheinbare Blüte', 'sehr viel leichter Pollen'], falsch: ['starker Duft', 'viel Nektar'] },
        { art: 'reihenfolge', frage: 'Ordne den Weg zur Frucht.', folge: ['Pollen gelangt auf die Narbe', 'Pollenschlauch wächst durch den Griffel', 'Zellkerne verschmelzen', 'Frucht und Samen reifen'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Männliche Geschlechtszellen entstehen in den {Staubblättern|Staubbeuteln}. Die Eizelle liegt im {Fruchtknoten}.', dazu: [] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'In einem Apfelgarten regnet es während der ganzen Blüte. Im Herbst gibt es kaum Äpfel. Erkläre.', muster: 'Bei Regen und Kälte fliegen Bienen und andere Insekten kaum. Die Blüten werden nicht bestäubt, also gelangt kein Pollen auf die Narben. Ohne Bestäubung gibt es keine Befruchtung, die Fruchtknoten reifen nicht zu Früchten, die Blüten fallen ab.' },
        { art: 'offen', frage: 'Hasel und Birke blühen, bevor ihre Blätter austreiben. Welchen Vorteil hat das?', muster: 'Beide werden vom Wind bestäubt. Ohne Laub kann der Wind den Pollen ungehindert von Baum zu Baum tragen, er bleibt nicht an Blättern hängen.' },
        A.berichtige,
      ] },
  ],
};
