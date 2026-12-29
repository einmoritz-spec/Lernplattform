import { aussagen, begriffe, bild } from '../helfer.js';
import { pcr } from '../generatoren.js';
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
      bild('pcr', 'Polymerase-Kettenreaktion'),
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
        A.eine,
      ],
      mittel: [
        pcr(2),
        { frage: 'Nach der Transformation wachsen Bakterien auf einem Nährboden mit Ampicillin. Was weiß man sicher?', richtig: 'Sie haben ein Plasmid mit dem Resistenzgen aufgenommen.', falsch: ['Sie enthalten das gewünschte Gen.', 'Sie bilden Insulin.', 'Sie sind Viren.'] },
        { frage: 'Kind: Banden bei 9 und 14. Mutter: 9 und 11. Welcher Mann kann der Vater sein?', richtig: '12 und 14', falsch: ['9 und 11', '10 und 13', '11 und 12'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein ringförmiges Plasmid mit 6000 Basenpaaren wird mit Enzym A einmal, mit B zweimal geschnitten (Stücke 2000 und 4000). Mit A und B zusammen erhält man 1000, 2000 und 3000. Wo schneidet A?', muster: 'Das Stück mit 2000 bleibt erhalten, das mit 4000 ist verschwunden. A schneidet also im Stück mit 4000 und teilt es in 1000 und 3000. Die Schnittstelle liegt 1000 Basenpaare von einer der B-Schnittstellen entfernt.' },
        { art: 'offen', frage: 'Bei einer Straftat stimmt die Spur mit einer Person an 16 STR-Orten überein. Begründe, warum das stark belastet, aber die Tat nicht beweist.', muster: 'Die Häufigkeiten der einzelnen Orte werden multipliziert, eine zufällige Übereinstimmung ist deshalb extrem unwahrscheinlich, außer beim eineiigen Zwilling. Die Spur stammt also fast sicher von der Person. Sie zeigt aber nicht, wann und wie sie dorthin kam. Sie kann früher hinterlassen oder übertragen worden sein, auch Verunreinigung im Labor ist möglich.' },
        A.berichtige,
      ] },
  ],
};
