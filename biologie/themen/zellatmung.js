import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { atp } from '../generatoren.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Glykolyse', 'Abbau von Glucose zu zwei Pyruvat im Zellplasma'],
  ['Pyruvat', 'Endprodukt der Glykolyse mit drei Kohlenstoffatomen'],
  ['Acetyl-CoA', 'aktivierte Essigsäure, Ausgangsstoff des Tricarbonsäurezyklus'],
  ['Tricarbonsäurezyklus', 'Kreisprozess, in dem Acetyl-CoA vollständig zu Kohlenstoffdioxid oxidiert wird'],
  ['Atmungskette', 'Elektronentransport in der inneren Mitochondrienmembran bis zum Sauerstoff'],
  ['ATP-Synthase', 'Enzym, das mit einem Protonengradienten ATP bildet'],
  ['NADH', 'Überträger von Elektronen und Protonen'],
  ['Oxidation', 'Abgabe von Elektronen'],
  ['Reduktion', 'Aufnahme von Elektronen'],
]);
const A = aussagen([
  'Die Glykolyse läuft im Zellplasma ab.',
  'Sauerstoff wird erst in der Atmungskette gebraucht.',
  'Das Kohlenstoffdioxid entsteht in der Matrix.',
  'Der Protonengradient treibt die ATP-Synthase an.',
  'Das meiste ATP entsteht in der Atmungskette.',
], [
  ['Der eingeatmete Sauerstoff wird zu Kohlenstoffdioxid.', 'Er wird am Ende der Atmungskette zu Wasser reduziert. Das Kohlenstoffdioxid entsteht vorher, bei der oxidativen Decarboxylierung und im Tricarbonsäurezyklus.'],
  ['ATP ist ein Langzeitspeicher für Energie.', 'ATP wird ständig gebildet und verbraucht. Speicher sind Glykogen und Fett.'],
  ['Die Glykolyse findet im Mitochondrium statt.', 'Sie läuft im Zellplasma ab. Erst Pyruvat gelangt in das Mitochondrium.'],
  ['Die ATP-Synthase pumpt Protonen in den Intermembranraum.', 'Das tun die Komplexe der Atmungskette. Durch die ATP-Synthase strömen die Protonen zurück.'],
]);
export default {
  einstieg: 'Dein Körper setzt am Tag ungefähr so viel ATP um, wie du wiegst. Vorrätig ist davon nur ein winziger Bruchteil.',
  abschnitte: [
    { titel: 'ATP und Redoxreaktionen', teile: [
      '**ATP** (Adenosintriphosphat) überträgt Energie. Bei der Spaltung zu ADP und Phosphat werden unter Standardbedingungen etwa 30 kJ/mol frei. Elektronen werden von Reduktionsäquivalenten transportiert: **NADH + H⁺** und **FADH₂**. **Oxidation** ist Elektronenabgabe, **Reduktion** Elektronenaufnahme.',
      { art: 'formel', tex: '\\begin{gathered}\\ce{C6H12O6 + 6O2 + 6H2O}\\\\ \\ce{-> 6CO2 + 12H2O}\\end{gathered}', text: 'Gesamtgleichung der Zellatmung' },
    ] },
    { titel: 'Vier Teilschritte', teile: [
      { art: 'bild', ...S.zellatmung, unterschrift: 'Überblick über die Zellatmung' },
      { art: 'tabelle', kopf: ['Schritt', 'Ort', 'Ausgangsstoff', 'Ergebnis je Glucose'], zeilen: [['**Glykolyse**', 'Zellplasma', 'Glucose', '2 Pyruvat, 2 ATP, 2 NADH'], ['**Oxidative Decarboxylierung**', 'Matrix', '2 Pyruvat', '2 Acetyl-CoA, 2 CO₂, 2 NADH'], ['**Tricarbonsäurezyklus**', 'Matrix', '2 Acetyl-CoA', '4 CO₂, 6 NADH, 2 FADH₂, 2 ATP (GTP)'], ['**Atmungskette**', 'innere Membran', '10 NADH, 2 FADH₂, 6 O₂', 'Wasser und etwa 26 bis 28 ATP']] },
    ] },
    { titel: 'Die Atmungskette', teile: [
      bild('mitochondrium', 'Bau des Mitochondriums'),
      'NADH und FADH₂ geben Elektronen an Enzymkomplexe der inneren Membran ab. Die Elektronen fließen stufenweise zu Stoffen mit höherem Redoxpotenzial. Die frei werdende Energie pumpt **Protonen** in den Intermembranraum. Am Ende nimmt **Sauerstoff** die Elektronen auf, es entsteht Wasser.',
      'Der Protonengradient treibt die **ATP-Synthase** an: Protonen strömen durch das Enzym zurück in die Matrix, ADP und Phosphat werden verknüpft. Das ist die **chemiosmotische ATP-Bildung**.',
      { art: 'merke', text: 'Sauerstoff ist der letzte Elektronenempfänger. Ohne ihn staut sich die Atmungskette.' },
      'Je Glucose entstehen rund **30 bis 32 ATP**. Ältere Bücher nennen 36 bis 38, weil sie Transportverluste nicht berücksichtigen. Unter Standardbedingungen steckt darin rund ein Drittel der Energie der Glucose, der Rest wird Wärme.',
      { art: 'beispiel', aufgabe: 'Wie viel ATP liefert die Atmungskette aus 10 NADH und 2 FADH₂, wenn man 2,5 und 1,5 ATP rechnet?', schritte: ['10 · 2,5 = 25', '2 · 1,5 = 3', 'zusammen 28 ATP'] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der eingeatmete Sauerstoff wird zu Kohlenstoffdioxid.', richtig: 'Er wird am Ende der Atmungskette zu Wasser reduziert. Das Kohlenstoffdioxid entsteht vorher, bei der oxidativen Decarboxylierung und im Tricarbonsäurezyklus.' },
      { art: 'irrtum', falsch: 'ATP ist ein Langzeitspeicher für Energie.', richtig: 'ATP wird ständig gebildet und verbraucht. Speicher sind Glykogen und Fett.' },
    ] },
  ],
  versuche: [
    { titel: 'Atmen keimende Erbsen?', frage: 'Geben keimende Samen Kohlenstoffdioxid ab?', material: ['keimende Erbsen', 'abgekochte Erbsen', '2 Waschflaschen mit Kalkwasser', 'Natronkalk', 'Schlauch', 'Pumpe', 'Thermometer', 'Isoliergefäße'], schritte: ['Leite Luft zuerst durch Natronkalk, damit sie frei von Kohlenstoffdioxid ist.', 'Leite sie dann über die keimenden Erbsen und durch Kalkwasser.', 'Wiederhole mit abgekochten Erbsen als Kontrolle.', 'Miss nach einem Tag auch die Temperatur in beiden Isoliergefäßen.'], beobachtung: 'Bei keimenden Erbsen trübt sich das Kalkwasser, und die Temperatur steigt. Bei abgekochten geschieht nichts.', auswertung: ['Keimende Samen bauen Reservestoffe durch Zellatmung ab. Ein Teil der Energie wird als Wärme frei. Abgekochte Erbsen haben keine aktiven Enzyme.'], sicherheit: 'Natronkalk ätzt, Kalkwasser reizt Haut und schädigt die Augen. Schutzbrille und Handschuhe tragen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Sauerstoff ist der letzte Elektronenempfänger. Ohne ihn staut sich die Atmungskette.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('mitochondrium', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('mitochondrium'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('mitochondrium', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne die Teilschritte.', folge: ['Glykolyse', 'oxidative Decarboxylierung', 'Tricarbonsäurezyklus', 'Atmungskette'] },
        { art: 'sortieren', frage: 'Wo läuft es ab?', gruppen: { Zellplasma: ['Glykolyse'], Matrix: ['Tricarbonsäurezyklus', 'oxidative Decarboxylierung'], 'innere Membran': ['Atmungskette'] } },
        A.eine,
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Welche Kohlenstoffzahl hat das Molekül?', paare: [['Glucose', '6'], ['Pyruvat', '3'], ['Acetylgruppe', '2'], ['Kohlenstoffdioxid', '1']] },
        atp(1),
        { frage: 'Cyanid blockiert das letzte Enzym der Atmungskette. Was folgt zuerst?', richtig: 'NADH staut sich, der Protonengradient bricht zusammen.', falsch: ['Die Glykolyse bildet mehr Sauerstoff.', 'Kohlenstoffdioxid entsteht schneller.', 'Die ATP-Synthase pumpt stärker.'] },
        { frage: 'In braunem Fettgewebe lässt ein Protein Protonen an der ATP-Synthase vorbei zurückströmen. Was entsteht?', richtig: 'Wärme statt ATP', falsch: ['mehr ATP', 'mehr Glucose', 'Sauerstoff'] },
        A.mehrere,
      ],
      schwer: [
        atp(2),
        { art: 'offen', frage: 'Mit dem Isotop ¹⁸O markierter Sauerstoff wird Zellen angeboten. In welchem Produkt findet man es, und was zeigt das?', muster: 'Man findet es im Wasser. Sauerstoff nimmt am Ende der Atmungskette Elektronen und Protonen auf. Die Tracer-Methode zeigt damit, dass der eingeatmete Sauerstoff nicht direkt in das Kohlenstoffdioxid gelangt.' },
        { art: 'offen', frage: 'Man bringt Mitochondrien aus pH 8 rasch in eine Lösung mit pH 4, dazu ADP und Phosphat. Ohne Nährstoffe entsteht kurz ATP. Deute.', muster: 'Außen ist die Konzentration der Protonen nun viel höher als in der Matrix. Es besteht ein Protonengradient ohne Elektronentransport. Protonen strömen durch die ATP-Synthase ein, ATP entsteht. Ist der Gradient ausgeglichen, endet die Bildung. Das stützt die chemiosmotische Theorie.' },
        A.berichtige,
      ] },
  ],
};
