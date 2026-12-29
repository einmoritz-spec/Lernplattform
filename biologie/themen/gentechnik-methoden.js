import { aussagen, begriffe, bild } from '../helfer.js';
import { pcr } from '../generatoren.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  str: tabelle({ titel: 'Zahl der Wiederholungen an vier STR-Orten', modell: true, kopf: ['STR-Ort', 'Spur', 'Person A', 'Person B'], zeilen: [['1', '12, 15', '12, 15', '12, 16'], ['2', '8, 11', '8, 11', '8, 11'], ['3', '17, 21', '17, 21', '17, 19'], ['4', '9, 9', '9, 9', '9, 10']] }),
  kurve: linien({ titel: 'PCR: DNA-Menge in drei Ansätzen', modell: true, x: 'Zyklus', y: 'DNA-Menge (relativ)', reihen: [['Probe A', [[0, 0], [10, 0], [15, 1], [20, 30], [25, 85], [30, 98], [35, 100]]], ['Probe B', [[0, 0], [15, 0], [20, 1], [25, 30], [30, 85], [35, 98]]], ['ohne DNA', [[0, 0], [10, 0], [20, 0], [35, 0]]]] }),
};
const B = begriffe([
  ['Restriktionsenzym', 'schneidet DNA an einer bestimmten Basenfolge'],
  ['klebrige Enden', 'überstehende Einzelstränge nach dem Schnitt'],
  ['Vektor', 'Träger, der fremde DNA in eine Zelle bringt'],
  ['Selektionsmarker', 'Gen, mit dem man veränderte Zellen erkennt'],
  ['PCR', 'Verfahren zur Vervielfältigung von DNA-Abschnitten'],
  ['Taq-Polymerase', 'hitzestabile DNA-Polymerase aus einem Bakterium heißer Quellen'],
  ['Gelelektrophorese', 'Trennung von DNA nach Länge im elektrischen Feld'],
  ['STR', 'kurze Wiederholungen von Basen, von Mensch zu Mensch verschieden oft'],
]);
const A = aussagen([
  'DNA wandert im elektrischen Feld zum Pluspol.',
  'Kurze DNA-Stücke wandern weiter als lange.',
  'Die Taq-Polymerase übersteht 95 °C.',
  'Restriktionsenzyme stammen aus Bakterien.',
  'Bei der PCR verdoppelt sich die DNA im Idealfall in jedem Zyklus.',
], [
  ['Der genetische Fingerabdruck zeigt Aussehen und Krankheiten.', 'Verglichen werden nur Längen von Wiederholungen in nicht codierenden Bereichen.'],
  ['Bei der PCR wird immer die gesamte DNA kopiert.', 'Kopiert wird nur der Abschnitt zwischen den beiden Primern.'],
  ['In der PCR trennt die Helicase die Stränge.', 'Das übernimmt Hitze von etwa 95 °C.'],
  ['Lange DNA-Stücke wandern im Gel am weitesten.', 'Sie werden im Netz des Gels stärker aufgehalten.'],
]);
export default {
  einstieg: 'Eine einzige Hautschuppe am Tatort genügt. Zwei Stunden später liegen Milliarden Kopien der DNA vor.',
  abschnitte: [
    { titel: 'Ein Gen in ein Bakterium bringen', teile: [
      { art: 'liste', nummern: true, punkte: ['Ein **Restriktionsenzym** schneidet Gen und Plasmid an derselben Basenfolge. Es entstehen **klebrige Enden**.', 'Die passenden Enden lagern sich zusammen, **Ligase** verbindet sie. Das Plasmid dient als **Vektor**.', 'Bakterien nehmen Plasmide auf (Transformation).', '**Selektionsmarker**, etwa ein Resistenzgen, zeigen, welche Bakterien ein Plasmid haben.', 'Die Bakterien werden vermehrt und bilden das gewünschte Protein, zum Beispiel Insulin.'] },
      'Bei der **Blau-Weiß-Selektion** wird das Gen mitten in das lacZ-Gen gesetzt. Kolonien mit eingebautem Gen bleiben weiß, die anderen färben sich blau.',
    ] },
    { titel: 'PCR', teile: [
      { art: 'modul', id: 'pcr', titel: 'PCR Schritt für Schritt', text: 'Schiebe von Schritt zu Schritt und zähle die Kopien.' },
      { art: 'tabelle', kopf: ['Schritt', 'Temperatur', 'Vorgang'], zeilen: [['Denaturierung', 'etwa 95 °C', 'Stränge trennen sich'], ['Hybridisierung', 'etwa 50 bis 65 °C', 'Primer binden'], ['Polymerisation', '72 °C', 'hitzestabile Taq-Polymerase ergänzt']] },
      { art: 'formel', tex: 'N = N_0 \\cdot 2^n', text: 'Zahl der Kopien nach n Zyklen' },
    ] },
    { titel: 'Gelelektrophorese', teile: [
      bild('gel', 'DNA-Banden in einem Agarosegel'),
      'DNA ist wegen der Phosphatgruppen negativ geladen und wandert zum **Pluspol**. Kurze Stücke kommen schneller durch das Gel als lange.',
      { art: 'modul', id: 'gel', titel: 'Vaterschaft und Tatort', text: 'Vergleiche die Banden und finde die richtige Person.' },
    ] },
    { titel: 'Genetischer Fingerabdruck', teile: [
      'Untersucht werden **STR**, kurze Wiederholungen in nicht codierenden Bereichen. Ihre Zahl ist von Mensch zu Mensch verschieden. Ein Kind hat von jedem Elternteil je ein Allel pro Ort. Mit vielen Orten ist eine zufällige Übereinstimmung äußerst unwahrscheinlich, außer bei eineiigen Zwillingen.',
      '**CRISPR/Cas9:** Eine Leit-RNA führt das Enzym Cas9 zur passenden DNA-Stelle. Es schneidet, die Zelle repariert, dabei kann man Gene ausschalten oder verändern.',
      { art: 'merke', text: 'PCR vermehrt DNA, Gelelektrophorese trennt sie nach Länge.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der genetische Fingerabdruck zeigt Aussehen und Krankheiten.', richtig: 'Verglichen werden nur Längen von Wiederholungen in nicht codierenden Bereichen.' },
      { art: 'irrtum', falsch: 'Bei der PCR wird immer die gesamte DNA kopiert.', richtig: 'Kopiert wird nur der Abschnitt zwischen den beiden Primern.' },
    ] },
  ],
  versuche: [
    { titel: 'DNA aus Erdbeeren gewinnen', frage: 'Kann man DNA mit bloßem Auge sehen?', material: ['2 Erdbeeren', 'Gefrierbeutel', '1 Teelöffel Salz', 'Spülmittel', '100 ml Wasser', 'Kaffeefilter', 'eiskalter Brennspiritus', 'Glas', 'Holzstab'], schritte: ['Zerdrücke die Erdbeeren im Beutel.', 'Mische Wasser, Salz und einen Spritzer Spülmittel, gib es dazu und knete eine Minute.', 'Filtriere.', 'Lass kalten Spiritus vorsichtig am Glasrand auf das Filtrat laufen.', 'Warte zwei Minuten und wickle die Fäden auf.'], beobachtung: 'An der Grenze der Schichten entstehen weißliche, fädige Flocken.', auswertung: ['Spülmittel löst die Membranen, Salz schirmt die Ladungen der DNA ab. In Alkohol ist DNA unlöslich und fällt aus. Die Fäden enthalten auch noch Proteine und Pektine.'], sicherheit: 'Spiritus ist leicht entzündlich, keine Flamme in der Nähe.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['PCR vermehrt DNA, Gelelektrophorese trennt sie nach Länge.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne einen PCR-Zyklus.', folge: ['Erhitzen auf 95 °C', 'Stränge trennen sich', 'Abkühlen, Primer binden', 'Taq-Polymerase ergänzt bei 72 °C'] },
        { art: 'zuordnen', frage: 'Welches Werkzeug?', paare: [['schneidet DNA', 'Restriktionsenzym'], ['verbindet DNA', 'Ligase'], ['transportiert DNA in die Zelle', 'Vektor'], ['zeigt den Erfolg an', 'Selektionsmarker']] },
        pcr(1),
        { frage: 'Was bindet bei der PCR beim Abkühlen an die getrennten DNA-Stränge?', richtig: 'Primer', falsch: ['Restriktionsenzyme', 'Plasmide', 'Ligasen'], erkl: 'Die Primer legen fest, welcher Abschnitt kopiert wird.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei der Blau-Weiß-Selektion sind Kolonien ohne eingebautes Gen {blau}. Bei CRISPR führt die Leit-RNA das Enzym {Cas9} zur Zielstelle. Überstehende Einzelstränge nach dem Schnitt heißen {klebrige} Enden.', dazu: ['weiße', 'Ligase', 'stumpfe'] },
        { frage: 'Was braucht man für eine PCR?', richtig: ['DNA-Vorlage', 'zwei Primer', 'Nukleotide', 'hitzestabile DNA-Polymerase'], falsch: ['Restriktionsenzym', 'Ligase'], erkl: 'Die PCR baut neue Stränge auf. Geschnitten oder verbunden wird dabei nichts.' },
        A.eine,
      ],
      mittel: [
        pcr(2),
        { frage: 'Nach der Transformation wachsen Bakterien auf einem Nährboden mit Ampicillin. Was weiß man sicher?', richtig: 'Sie haben ein Plasmid mit dem Resistenzgen aufgenommen.', falsch: ['Sie enthalten das gewünschte Gen.', 'Sie bilden Insulin.', 'Sie sind Viren.'] },
        { frage: 'Kind: Banden bei 9 und 14. Mutter: 9 und 11. Welcher Mann kann der Vater sein?', richtig: '12 und 14', falsch: ['9 und 11', '10 und 13', '11 und 12'] },
        { art: 'zahl', frage: 'Wie viele PCR-Zyklen braucht man bei idealer Verdopplung mindestens, damit aus einem DNA-Molekül mehr als eine Million Moleküle werden?', wert: 20, einheit: 'Zyklen', tol: 0.001, weg: ['2¹⁹ = 524 288 reicht nicht', '2²⁰ = 1 048 576'] },
        { frage: 'Restriktionsenzyme erkennen oft Palindrome: Beide Stränge lesen sich von 5′ nach 3′ gleich. Welche Folge ist ein solches Palindrom?', richtig: 'GAATTC', falsch: ['GAAGTC', 'GGATTG', 'CTTGAA'], erkl: 'Der Gegenstrang zu GAATTC lautet von 5′ nach 3′ gelesen ebenfalls GAATTC.' },
        { art: 'reihenfolge', frage: 'Eine lineare DNA mit 5000 Basenpaaren wird bei Position 500 und bei Position 2000 geschnitten. Ordne die Stücke nach ihrer Laufstrecke im Gel, die weiteste zuerst.', folge: ['Stück vom Anfang bis Position 500', 'Stück von Position 500 bis 2000', 'Stück von Position 2000 bis zum Ende'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein ringförmiges Plasmid mit 6000 Basenpaaren wird mit Enzym A einmal, mit B zweimal geschnitten (Stücke 2000 und 4000). Mit A und B zusammen erhält man 1000, 2000 und 3000. Wo schneidet A?', muster: 'Das Stück mit 2000 bleibt erhalten, das mit 4000 ist verschwunden. A schneidet also im Stück mit 4000 und teilt es in 1000 und 3000. Die Schnittstelle liegt 1000 Basenpaare von einer der B-Schnittstellen entfernt.' },
        { art: 'offen', frage: 'Bei einer Straftat stimmt die Spur mit einer Person an 16 STR-Orten überein. Begründe, warum das stark belastet, aber die Tat nicht beweist.', muster: 'Die Häufigkeiten der einzelnen Orte werden multipliziert, eine zufällige Übereinstimmung ist deshalb extrem unwahrscheinlich, außer beim eineiigen Zwilling. Die Spur stammt also fast sicher von der Person. Sie zeigt aber nicht, wann und wie sie dorthin kam. Sie kann früher hinterlassen oder übertragen worden sein, auch Verunreinigung im Labor ist möglich.' },
        { frage: 'Gen und Plasmid werden an beiden Enden mit zwei verschiedenen Restriktionsenzymen geschnitten. Welchen Vorteil hat das?', richtig: 'Das Gen passt nur in einer Richtung in das Plasmid.', falsch: ['Die Ligase wird zum Verbinden nicht mehr gebraucht.', 'Alle Bakterien nehmen das neue Plasmid sicher auf.', 'Ein Selektionsmarker wird damit überflüssig.'], erkl: 'Die beiden Enden sind verschieden. Auch das Plasmid kann sich ohne Gen kaum wieder schließen.' },
        { frage: 'Jemand ersetzt in der PCR die Taq-Polymerase durch eine menschliche DNA-Polymerase. Nach 30 Zyklen gibt es fast kein Produkt. Warum?', richtig: 'Sie wird beim Erhitzen auf 95 °C zerstört.', falsch: ['Sie kann keine Primer als Startstück nutzen.', 'Sie baut Uracil statt Thymin in die DNA ein.', 'Sie verlängert Stränge nur von 3′ nach 5′.'], erkl: 'Menschliche Enzyme sind an etwa 37 °C angepasst und denaturieren in der Hitze.' },
        { art: 'offen', frage: 'Die Leit-RNA erkennt bei CRISPR/Cas9 etwa 20 Basen. Erkläre mit einer Überschlagsrechnung, warum das meist für eine eindeutige Stelle reicht, und warum trotzdem falsche Schnitte vorkommen.', muster: 'Es gibt $4^{20}$, also rund eine Billion verschiedene Folgen aus 20 Basen. Das menschliche Genom hat nur rund 3 Milliarden Basenpaare je Satz. Eine zufällige zweite vollständige Übereinstimmung ist daher unwahrscheinlich. Cas9 toleriert aber manche Fehlpaarungen, und ähnliche Folgen kommen im Genom öfter vor.', punkte: ['Zahl möglicher Folgen', 'Vergleich mit Genomgröße', 'Toleranz von Fehlpaarungen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welche der beiden Personen kommt als Verursacher der Spur in Betracht?', richtig: 'nur Person A', falsch: ['nur Person B', 'beide Personen', 'keine von beiden'], erkl: 'Nur bei Person A stimmen die Werte an allen vier Orten mit der Spur überein.', bild: M.str },
        { art: 'zahl', frage: 'An wie vielen der vier STR-Orte stimmt Person B vollständig mit der Spur überein?', wert: 1, einheit: 'Orte', tol: 0.001, weg: ['Nur an Ort 2 sind beide Werte gleich.'], bild: M.str },
        { frage: 'Welcher Ansatz erreicht zuerst die Hälfte der höchsten DNA-Menge?', richtig: 'Probe A', falsch: ['Probe B', 'ohne DNA', 'A und B zugleich'], erkl: 'Die Kurve von Probe A steigt früher an.', bild: M.kurve },
      ],
      mittel: [
        { frage: 'Was lässt sich aus der Tabelle ableiten?', richtig: ['Person A ist an Ort 4 homozygot.', 'Ort 2 allein kann A und B nicht unterscheiden.'], falsch: ['Person B hat an Ort 4 drei verschiedene Allele.', 'An Ort 1 sind Person B und die Spur identisch.'], erkl: 'Zwei gleiche Werte bedeuten, dass beide Elternteile dieselbe Zahl vererbt haben.', bild: M.str },
        { frage: 'Warum werden die Kurven der Proben A und B bei hohen Zykluszahlen flach?', richtig: 'Primer und Nukleotide werden allmählich verbraucht.', falsch: ['Die neu gebildete DNA wird bei 95 °C abgebaut.', 'Die Stränge lassen sich nun nicht mehr trennen.', 'Restriktionsenzyme schneiden die Kopien wieder.'], erkl: 'Fehlen Bausteine und lässt die Enzymaktivität nach, verdoppelt sich die DNA nicht mehr.', bild: M.kurve },
        { frage: 'Was folgt daraus, dass Probe B später ansteigt als Probe A?', richtig: 'B enthielt zu Beginn weniger passende DNA.', falsch: ['B enthielt zu Beginn mehr passende DNA.', 'B enthält deutlich längere Primer als A.', 'B wurde über weniger Zyklen erhitzt als A.'], erkl: 'Bei weniger Ausgangsmolekülen braucht es mehr Verdopplungen bis zur gleichen Menge.', bild: M.kurve },
      ],
      schwer: [
        { art: 'zahl', frage: 'Die Werte der Spur haben an den vier Orten die Häufigkeiten 0,1, 0,2, 0,05 und 0,1. Die Orte werden unabhängig vererbt. Auf wie viele Menschen kommt im Mittel einer mit diesem Profil?', wert: 10000, einheit: 'Menschen', tol: 0.001, weg: ['0,1 · 0,2 · 0,05 · 0,1 = 0,0001', '1 : 0,0001 = 10 000'], bild: M.str },
        { art: 'zahl', frage: 'Probe B erreicht jede Höhe 5 Zyklen später als A. Wie viel Mal weniger Ausgangs-DNA hatte B bei idealer Verdopplung?', wert: 32, einheit: '-fach', tol: 0.001, weg: ['Jeder Zyklus verdoppelt', '2⁵ = 32'], bild: M.kurve },
        { frage: 'Welche Aufgabe hat der Ansatz ohne DNA in diesem Versuch?', richtig: 'Er deckt eine Verunreinigung mit fremder DNA auf.', falsch: ['Er zeigt die höchste erreichbare Menge an DNA.', 'Er prüft, ob die Taq-Polymerase 95 °C übersteht.', 'Er gibt die Länge der gebildeten Kopien an.'], erkl: 'Steigt auch dieser Ansatz an, ist DNA in die Reagenzien geraten und die Ergebnisse sind nicht verlässlich.', bild: M.kurve },
        { art: 'offen', frage: 'Eine zweite Spur vom selben Ort zeigt an STR-Ort 1 die Werte 12, 15 und 16. Deute diesen Befund und nenne die Folgen für die Auswertung.', muster: 'Ein Mensch hat je Ort höchstens zwei Allele, von jedem Elternteil eines. Drei Werte sprechen deshalb für eine Mischspur von mindestens zwei Personen. Person A und Person B könnten dann beide beteiligt sein, was weitere Orte klären müssen. Auch eine Verunreinigung ist zu prüfen.', punkte: ['höchstens zwei Allele je Person', 'Mischspur', 'weitere Orte prüfen', 'Verunreinigung'], bild: M.str },
      ] },
  ],
};
