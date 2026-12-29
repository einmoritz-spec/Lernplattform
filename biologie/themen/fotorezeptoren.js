import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Rezeptorpotenzial', 'abgestufte Spannungsänderung einer Sinneszelle'],
  ['Signaltransduktion', 'Umwandlung eines Reizes in ein Signal der Zelle'],
  ['primäre Sinneszelle', 'Sinneszelle mit eigenem Axon'],
  ['sekundäre Sinneszelle', 'Sinneszelle ohne Axon, die ein Neuron über eine Synapse erregt'],
  ['Rhodopsin', 'lichtempfindlicher Sehfarbstoff der Stäbchen'],
  ['Dunkelstrom', 'Einstrom von Natrium-Ionen in den unbelichteten Fotorezeptor'],
  ['laterale Hemmung', 'gegenseitige Hemmung benachbarter Zellen, verstärkt Kontraste'],
  ['second messenger', 'Botenstoff im Inneren der Zelle, zum Beispiel cGMP'],
]);
const A = aussagen([
  'Rezeptorpotenziale sind abgestuft.',
  'Im Dunkeln geben Stäbchen ständig Glutamat ab.',
  'Licht führt am Fotorezeptor zu einer Hyperpolarisation.',
  'Retinal wird aus Vitamin A gebildet.',
  'Viele Stäbchen werden auf eine Ganglienzelle zusammengeschaltet.',
], [
  ['Im Dunkeln ist ein Stäbchen untätig.', 'Gerade dann fließt der Dunkelstrom, und es gibt viel Transmitter ab.'],
  ['Die Netzhaut arbeitet wie der Chip einer Kamera.', 'Sie verarbeitet schon: Sie fasst Signale zusammen und verstärkt Kontraste.'],
  ['Stäbchen bilden bei Licht Aktionspotenziale.', 'Sie bilden abgestufte Rezeptorpotenziale. Aktionspotenziale bilden die Ganglienzellen.'],
  ['Starkes Licht öffnet die Natriumkanäle der Stäbchen.', 'Licht führt zum Abbau von cGMP, die Kanäle schließen sich.'],
]);
export default {
  einstieg: 'Ein Stäbchen reagiert auf ein einziges Lichtteilchen. Und es meldet Licht, indem es weniger Transmitter abgibt.',
  abschnitte: [
    { titel: 'Sinneszellen', teile: [
      'Sinneszellen wandeln einen Reiz in ein **Rezeptorpotenzial** um (**Signaltransduktion**). Es ist abgestuft: stärkerer Reiz, größere Änderung.',
      { art: 'tabelle', kopf: ['Typ', 'Bau', 'Beispiel'], zeilen: [['**primäre Sinneszelle**', 'hat ein eigenes Axon und bildet Aktionspotenziale', 'Riechzelle, freie Nervenendigung'], ['**sekundäre Sinneszelle**', 'ohne Axon, gibt Transmitter an ein Neuron ab', 'Haarsinneszelle, Geschmackszelle']] },
      'Lichtsinneszellen geben ebenfalls Transmitter an nachfolgende Zellen ab und bilden selbst keine Aktionspotenziale. Manche Bücher zählen sie zu den primären, andere zu den sekundären Sinneszellen.',
    ] },
    { titel: 'Fotorezeptoren', teile: [
      bild('netzhaut', 'Schichten der Netzhaut'),
      'Im Außensegment der Stäbchen liegen Membranscheibchen mit **Rhodopsin**, bestehend aus dem Protein Opsin und dem Farbstoff **Retinal**.',
      { art: 'tabelle', kopf: ['Dunkelheit', 'Licht'], zeilen: [['cGMP hält Na⁺-Kanäle offen', 'Retinal ändert seine Form (cis zu trans)'], ['Na⁺ strömt ein (**Dunkelstrom**), etwa −40 mV', 'Signalkette aktiviert ein Enzym, das cGMP abbaut'], ['viel Glutamat wird abgegeben', 'Na⁺-Kanäle schließen, **Hyperpolarisation** auf etwa −70 mV'], ['', 'weniger Glutamat wird abgegeben']] },
      { art: 'merke', text: 'Licht hyperpolarisiert den Fotorezeptor. Das ist eine Besonderheit unter den Sinneszellen.' },
      'Die Signalkette **verstärkt**: Ein Lichtteilchen führt zum Abbau Tausender cGMP-Moleküle.',
    ] },
    { titel: 'Verarbeitung in der Netzhaut', teile: [
      'Über 100 Millionen Rezeptoren stehen rund 1 Million Ganglienzellen gegenüber. In der Netzhautgrube ist ein Zapfen oft mit einer Ganglienzelle verschaltet: hohe Schärfe. Außen laufen viele Stäbchen zusammen: hohe Empfindlichkeit. **Laterale Hemmung** durch Nachbarzellen verstärkt Kontraste an Kanten.',
      '**Farbsehen:** Drei Zapfentypen mit Maxima bei etwa 420, 530 und 560 nm. Das Gehirn vergleicht ihre Erregung.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Im Dunkeln ist ein Stäbchen untätig.', richtig: 'Gerade dann fließt der Dunkelstrom, und es gibt viel Transmitter ab.' },
      { art: 'irrtum', falsch: 'Die Netzhaut arbeitet wie der Chip einer Kamera.', richtig: 'Sie verarbeitet schon: Sie fasst Signale zusammen und verstärkt Kontraste.' },
    ] },
  ],
  versuche: [
    { titel: 'Farbnachbilder', frage: 'Warum siehst du nach einem roten Quadrat ein grünliches?', material: ['je ein kräftig rotes', 'blaues und gelbes Quadrat (5 cm) mit kleinem schwarzen Punkt in der Mitte', 'weißes Blatt', 'Stoppuhr'], schritte: ['Schaue 30 Sekunden aus 30 cm Abstand fest auf den schwarzen Punkt.', 'Blicke danach auf das weiße Blatt und beschreibe, was du siehst.', 'Wiederhole mit Blau und Gelb.', 'Wiederhole und verdecke beim Anschauen ein Auge. Prüfe das Nachbild mit dem verdeckten Auge.'], beobachtung: 'Auf dem weißen Blatt erscheint ein blaugrünes Quadrat, bei Blau ein gelbliches. Mit dem zuvor verdeckten Auge ist nichts zu sehen.', auswertung: ['Die lang gereizten Zapfentypen sind weniger empfindlich. Weißes Licht erregt danach die anderen stärker. Da nur das gereizte Auge betroffen ist, entsteht das Nachbild überwiegend in der Netzhaut.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Licht hyperpolarisiert den Fotorezeptor. Das ist eine Besonderheit unter den Sinneszellen.'] }] },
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
        { art: 'sortieren', frage: 'Im Dunkeln oder im Licht?', gruppen: { Dunkelheit: ['Natriumkanäle offen', 'viel Glutamat'], Licht: ['Hyperpolarisation', 'cGMP wird abgebaut', 'Retinal ändert die Form'] } },
        { frage: 'Was unterscheidet primäre und sekundäre Sinneszellen?', richtig: 'das eigene Axon', falsch: ['die Farbe', 'der Zellkern', 'die Größe des Reizes'] },
        { art: 'zuordnen', frage: 'Welche Zelle passt?', paare: [['Zapfen', 'Farbsehen'], ['Stäbchen', 'Dämmerungssehen'], ['Ganglienzelle', 'bildet Aktionspotenziale, Axone bilden den Sehnerv'], ['Horizontalzelle', 'laterale Hemmung']] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Signalkette bei Licht.', folge: ['Retinal ändert seine Form', 'Enzymkette wird aktiviert', 'cGMP wird abgebaut', 'Natriumkanäle schließen', 'Zelle hyperpolarisiert', 'weniger Glutamat wird abgegeben'] },
        { frage: 'Ein Mangel an Vitamin A führt zuerst zu', richtig: 'Nachtblindheit', falsch: ['Farbenblindheit für Blau', 'Kurzsichtigkeit', 'grauem Star'] },
        { frage: 'Warum ist die Sehschärfe außerhalb der Netzhautgrube geringer?', richtig: 'Viele Rezeptoren teilen sich eine Ganglienzelle.', falsch: ['Dort gibt es keine Rezeptoren.', 'Dort ist das Licht umgekehrt.', 'Dort fehlt Rhodopsin ganz.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Potenzmittel wie Sildenafil hemmen ein Enzym, das cGMP abbaut, in geringem Maß auch im Auge. Erkläre mögliche Sehstörungen.', muster: 'Im Licht muss cGMP abgebaut werden, damit die Na⁺-Kanäle schließen. Wird das Enzym gehemmt, bleibt mehr cGMP erhalten. Die Hyperpolarisation ist schwächer oder verzögert. Betroffene berichten über Blaustich und erhöhte Lichtempfindlichkeit.' },
        { art: 'offen', frage: 'An der Grenze zwischen einer hellen und einer dunklen Fläche erscheint der helle Rand noch heller. Erkläre mit lateraler Hemmung.', muster: 'Jeder Rezeptor hemmt über Horizontalzellen seine Nachbarn, umso stärker, je mehr Licht er erhält. Eine Zelle am hellen Rand hat auf einer Seite dunkle Nachbarn und wird weniger gehemmt als Zellen mitten in der hellen Fläche. Ihre Erregung ist höher, der Rand wirkt heller.' },
        A.berichtige,
      ] },
  ],
};
