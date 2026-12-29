import { aussagen, begriffe, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  blitz: linien({ titel: 'Membranspannung eines Stäbchens nach einem Lichtblitz', modell: true, x: 'Zeit in ms', y: 'Spannung in mV', reihen: [['schwacher Blitz', [[0, -40], [100, -45], [200, -50], [300, -47], [500, -41]]], ['starker Blitz', [[0, -40], [100, -58], [200, -68], [300, -66], [500, -55]]]] }),
  zapfen: linien({ titel: 'Empfindlichkeit der drei Zapfentypen', modell: true, x: 'Wellenlänge in nm', y: 'Empfindlichkeit in %', reihen: [['S-Zapfen', [[400, 70], [420, 100], [460, 55], [500, 10], [530, 1], [560, 0], [600, 0]]], ['M-Zapfen', [[400, 8], [420, 15], [460, 40], [500, 80], [530, 100], [560, 80], [600, 25]]], ['L-Zapfen', [[400, 8], [420, 12], [460, 25], [500, 55], [530, 85], [560, 100], [600, 70]]]] }),
};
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
        { frage: 'Welcher Teil des Rhodopsins ändert bei Licht zuerst seine Form?', richtig: 'das Retinal', falsch: ['das Opsin', 'das cGMP', 'das Glutamat'], erkl: 'Retinal geht von der cis-Form in die trans-Form über und aktiviert so das Opsin.' },
        { frage: 'Was ist für ein Stäbchen im Dunkeln typisch?', richtig: ['cGMP hält Na⁺-Kanäle offen.', 'Es wird viel Glutamat abgegeben.'], falsch: ['Die Membran ist stark hyperpolarisiert.', 'Es bildet viele Aktionspotenziale.'], erkl: 'Im Dunkeln fließt der Dunkelstrom, die Spannung liegt bei etwa −40 mV.' },
        { art: 'zuordnen', frage: 'Ordne jedem Netzhautbereich sein Merkmal zu.', paare: [['Netzhautgrube', 'vor allem Zapfen, hohe Schärfe'], ['äußere Netzhaut', 'viele Stäbchen, hohe Empfindlichkeit'], ['blinder Fleck', 'keine Lichtsinneszellen']] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Signalkette bei Licht.', folge: ['Retinal ändert seine Form', 'Enzymkette wird aktiviert', 'cGMP wird abgebaut', 'Natriumkanäle schließen', 'Zelle hyperpolarisiert', 'weniger Glutamat wird abgegeben'] },
        { frage: 'Ein Mangel an Vitamin A führt zuerst zu', richtig: 'Nachtblindheit', falsch: ['Farbenblindheit für Blau', 'Kurzsichtigkeit', 'grauem Star'] },
        { frage: 'Warum ist die Sehschärfe außerhalb der Netzhautgrube geringer?', richtig: 'Viele Rezeptoren teilen sich eine Ganglienzelle.', falsch: ['Dort gibt es keine Rezeptoren.', 'Dort ist das Licht umgekehrt.', 'Dort fehlt Rhodopsin ganz.'] },
        { frage: 'Einen schwachen Stern siehst du besser, wenn du knapp daran vorbeischaust. Warum?', richtig: 'Sein Licht trifft dann auf die empfindlichen Stäbchen.', falsch: ['Sein Licht trifft dann auf die Zapfen der Netzhautgrube.', 'Sein Licht trifft dann auf den blinden Fleck der Netzhaut.', 'Sein Licht wird dann durch die Linse stärker verstärkt.'], erkl: 'In der Netzhautgrube liegen kaum Stäbchen, daneben sehr viele, die auch wenig Licht melden.' },
        { art: 'sortieren', frage: 'Primäre oder sekundäre Sinneszelle?', gruppen: { 'primär': ['Riechzelle', 'freie Nervenendigung'], 'sekundär': ['Haarsinneszelle im Ohr', 'Geschmackszelle'] } },
        { art: 'zahl', frage: 'Ein angeregtes Rhodopsin aktiviert 100 Enzymmoleküle. Jedes baut 1000 cGMP ab. Wie viele cGMP-Moleküle werden abgebaut?', wert: 100000, einheit: 'Moleküle', tol: 0.001, weg: ['100 · 1000 = 100 000'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Potenzmittel wie Sildenafil hemmen ein Enzym, das cGMP abbaut, in geringem Maß auch im Auge. Erkläre mögliche Sehstörungen.', muster: 'Im Licht muss cGMP abgebaut werden, damit die Na⁺-Kanäle schließen. Wird das Enzym gehemmt, bleibt mehr cGMP erhalten. Die Hyperpolarisation ist schwächer oder verzögert. Betroffene berichten über Blaustich und erhöhte Lichtempfindlichkeit.' },
        { art: 'offen', frage: 'An der Grenze zwischen einer hellen und einer dunklen Fläche erscheint der helle Rand noch heller. Erkläre mit lateraler Hemmung.', muster: 'Jeder Rezeptor hemmt über Horizontalzellen seine Nachbarn, umso stärker, je mehr Licht er erhält. Eine Zelle am hellen Rand hat auf einer Seite dunkle Nachbarn und wird weniger gehemmt als Zellen mitten in der hellen Fläche. Ihre Erregung ist höher, der Rand wirkt heller.' },
        { frage: 'Ein Stoff, der wie cGMP wirkt, aber nicht abgebaut werden kann, gelangt in Stäbchen. Was geschieht bei Belichtung?', richtig: 'Die Na⁺-Kanäle bleiben offen, die Hyperpolarisation bleibt weitgehend aus.', falsch: ['Die Na⁺-Kanäle schließen schneller und die Zelle antwortet viel stärker.', 'Das Retinal kann seine Form nicht mehr ändern und bleibt im Zustand cis.', 'Die Zelle bildet Aktionspotenziale, weil nun dauerhaft Na⁺ einströmt.'], erkl: 'Die Signalkette läuft ab, kann aber den Ersatzstoff nicht spalten, der die Kanäle offen hält.' },
        { frage: 'Durch eine Mutation bleiben die Na⁺-Kanäle der Stäbchen immer geschlossen. Welche Folgen sind zu erwarten?', richtig: ['Die Zelle ist auch im Dunkeln hyperpolarisiert.', 'Ein Wechsel zwischen hell und dunkel wird kaum gemeldet.'], falsch: ['Die Zelle gibt im Dunkeln besonders viel Glutamat ab.', 'Die Zelle bildet nun ständig Aktionspotenziale.'], erkl: 'Ohne Dunkelstrom verhält sich die Zelle wie bei dauerndem Licht und kann auf Licht nicht weiter reagieren.' },
        { art: 'offen', frage: 'In der Dämmerung erkennst du Umrisse, aber kaum noch Farben. Erkläre mit den Sinneszellen und dem Farbsehen.', muster: 'Bei wenig Licht werden die Zapfen kaum erregt, weil sie weniger empfindlich sind. Dann sehen fast nur die Stäbchen. Sie besitzen nur einen Sehfarbstoff, deshalb kann das Gehirn keine Erregungen verschiedener Typen vergleichen. Farbunterschiede werden so nicht erkannt, Helligkeit und Umrisse schon.', punkte: ['Zapfen brauchen viel Licht', 'Stäbchen nur ein Typ', 'Farbsehen beruht auf Vergleich'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Welche Spannung erreicht das Stäbchen 200 ms nach dem starken Blitz?', wert: -68, einheit: 'mV', tol: 0.0147, weg: ['Beim starken Blitz liegt der Punkt bei 200 ms bei −68 mV.'], bild: M.blitz },
        { frage: 'Welcher Blitz führt zur stärkeren Hyperpolarisation?', richtig: 'der starke Blitz', falsch: ['der schwache Blitz', 'beide genau gleich', 'keiner von beiden'], erkl: 'Die Spannung wird beim starken Blitz deutlich negativer.', bild: M.blitz },
        { frage: 'Welcher Zapfentyp ist bei 420 nm am empfindlichsten?', richtig: 'S-Zapfen', falsch: ['M-Zapfen', 'L-Zapfen', 'alle gleich'], erkl: 'Bei 420 nm erreicht der S-Zapfen 100 %.', bild: M.zapfen },
      ],
      mittel: [
        { art: 'zahl', frage: 'Um wie viele Millivolt ändert sich die Spannung beim schwachen Blitz höchstens gegenüber dem Start?', wert: 10, einheit: 'mV', tol: 0.1, weg: ['Von −40 mV auf −50 mV sind es 10 mV.'], bild: M.blitz },
        { frage: 'Wie meldet das Stäbchen im Versuch eine größere Lichtstärke?', richtig: 'durch eine stärkere und länger anhaltende Hyperpolarisation', falsch: ['durch eine größere Zahl gleich hoher Aktionspotenziale', 'durch eine stärkere Depolarisation mit mehr Glutamat', 'durch eine gleich hohe, aber früher beginnende Antwort'], erkl: 'Rezeptorpotenziale sind abgestuft und hängen von der Reizstärke ab.', bild: M.blitz },
        { frage: 'Welche Aussagen zu Licht von 500 nm stimmen?', richtig: ['Der M-Zapfen wird stärker erregt als der L-Zapfen.', 'Der S-Zapfen wird nur noch schwach erregt.'], falsch: ['Allein der M-Zapfen reagiert auf dieses Licht.', 'Der L-Zapfen wird am stärksten von allen erregt.'], erkl: 'Bei 500 nm liegen M bei 80 %, L bei 55 % und S bei 10 %.', bild: M.zapfen },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre mithilfe des Diagramms, warum ein einzelner Zapfentyp keine Farben unterscheiden kann.', muster: 'Der M-Zapfen reagiert zum Beispiel bei 500 nm und bei 560 nm gleich stark. Seine Erregung zeigt also nicht, welche Wellenlänge vorliegt. Zudem lässt sich eine schwächere Empfindlichkeit durch mehr Licht ausgleichen. Erst der Vergleich mehrerer Zapfentypen mit verschiedenen Empfindlichkeiten ergibt eine eindeutige Farbinformation.', punkte: ['gleiche Erregung bei zwei Wellenlängen', 'Lichtstärke als Störfaktor', 'Vergleich mehrerer Typen'], bild: M.zapfen },
        { frage: 'Bei einem Menschen fehlt der M-Zapfen. Warum kann er viele Grün- und Rottöne schlecht unterscheiden?', richtig: 'Oberhalb von etwa 530 nm reagiert dann fast nur noch der L-Zapfen.', falsch: ['Oberhalb von etwa 530 nm reagiert dann gar keine Sinneszelle mehr.', 'Der S-Zapfen übernimmt den Bereich und meldet Rot und Grün gleich.', 'Die Stäbchen senden dann bei Tageslicht ständig falsche Farbsignale.'], erkl: 'Zum Vergleich braucht das Gehirn zwei Typen, die in diesem Bereich verschieden antworten.', bild: M.zapfen },
        { frage: 'Welche Aussagen lassen sich mit den Kurven und deinem Wissen begründen?', richtig: ['Die Antwort des Stäbchens ist abgestuft.', 'Beim starken Blitz wird die Glutamatabgabe mehr gesenkt.'], falsch: ['Das Stäbchen bildet bei starkem Licht Aktionspotenziale.', 'Licht führt beim Stäbchen zu einer Depolarisation.'], erkl: 'Die Spannung wird negativer, je stärker der Blitz ist, und dabei sinkt die Abgabe von Glutamat.', bild: M.blitz },
      ] },
  ],
};
