import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { atp } from '../generatoren.js';
import * as S from '../schemata.js';
import { balken, linien } from '../diagramm.js';
const M = {
  sauer: linien({ titel: 'Mitochondrien mit Pyruvat: ADP bei Minute 2, Cyanid bei Minute 6', modell: true, x: 'Zeit in min', y: 'Sauerstoff in der Lösung in %', reihen: [['Sauerstoffgehalt', [[0, 100], [1, 97], [2, 94], [3, 82], [4, 70], [5, 58], [6, 46], [7, 46], [8, 46]]]] }),
  erbsen: balken({ titel: 'Sauerstoffverbrauch von je 50 g Erbsen', modell: true, y: 'ml O₂ pro Stunde', namen: ['10 °C', '20 °C', '30 °C'], reihen: [['keimende Erbsen', [0.4, 0.9, 1.7]], ['trockene Erbsen', [0.02, 0.03, 0.05]]] }),
};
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
        { art: 'zuordnen', frage: 'Ordne jedem Teilschritt ein Ergebnis zu.', paare: [['Glykolyse', '2 Pyruvat'], ['Oxidative Decarboxylierung', '2 Acetyl-CoA'], ['Tricarbonsäurezyklus', '2 FADH₂'], ['Atmungskette', 'Wasser']] },
        { frage: 'Welcher Stoff nimmt am Ende der Atmungskette die Elektronen auf?', richtig: 'Sauerstoff', falsch: ['Kohlenstoffdioxid', 'Wasser', 'Pyruvat'], erkl: 'Sauerstoff wird dabei mit Protonen zu Wasser reduziert.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'In der inneren Membran bildet die {ATP-Synthase} das meiste ATP. Angetrieben wird sie vom Rückstrom der {Protonen}.', dazu: ['Elektronen', 'Amylase'] },
        A.eine,
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Welche Kohlenstoffzahl hat das Molekül?', paare: [['Glucose', '6'], ['Pyruvat', '3'], ['Acetylgruppe', '2'], ['Kohlenstoffdioxid', '1']] },
        atp(1),
        { frage: 'Cyanid blockiert das letzte Enzym der Atmungskette. Was folgt zuerst?', richtig: 'NADH staut sich, der Protonengradient bricht zusammen.', falsch: ['Die Glykolyse bildet mehr Sauerstoff.', 'Kohlenstoffdioxid entsteht schneller.', 'Die ATP-Synthase pumpt stärker.'] },
        { frage: 'In braunem Fettgewebe lässt ein Protein Protonen an der ATP-Synthase vorbei zurückströmen. Was entsteht?', richtig: 'Wärme statt ATP', falsch: ['mehr ATP', 'mehr Glucose', 'Sauerstoff'] },
        { art: 'zahl', frage: 'Wie viele Moleküle Kohlenstoffdioxid entstehen beim vollständigen Abbau von 3 Molekülen Glucose?', wert: 18, einheit: 'Moleküle', tol: 0.001, weg: ['Je Glucose entstehen 6 CO₂.', '3 · 6 = 18'] },
        { frage: 'NADH gibt an einen Enzymkomplex der inneren Membran Elektronen ab. Wie bezeichnest du diesen Vorgang für NADH?', richtig: 'Oxidation, weil NADH dabei Elektronen abgibt.', falsch: ['Reduktion, weil NADH dabei Elektronen abgibt.', 'Oxidation, weil NADH dabei Elektronen aufnimmt.', 'Reduktion, weil dabei Sauerstoff freigesetzt wird.'], erkl: 'Oxidation ist die Abgabe von Elektronen, dabei entsteht NAD⁺.' },
        { frage: 'Ein Stoff macht die innere Mitochondrienmembran für Protonen durchlässig. Welche Folgen erwartest du?', richtig: ['Mehr Energie wird als Wärme frei.', 'Der Sauerstoffverbrauch steigt.'], falsch: ['Je Glucose entsteht mehr ATP.', 'Der Abbau von Glucose kommt zum Stillstand.'], erkl: 'Die Protonen umgehen die ATP-Synthase. Die Atmungskette läuft ungebremst, die Energie wird aber kaum noch als ATP gespeichert.' },
        A.mehrere,
      ],
      schwer: [
        atp(2),
        { art: 'offen', frage: 'Mit dem Isotop ¹⁸O markierter Sauerstoff wird Zellen angeboten. In welchem Produkt findet man es, und was zeigt das?', muster: 'Man findet es im Wasser. Sauerstoff nimmt am Ende der Atmungskette Elektronen und Protonen auf. Die Tracer-Methode zeigt damit, dass der eingeatmete Sauerstoff nicht direkt in das Kohlenstoffdioxid gelangt.' },
        { art: 'offen', frage: 'Man bringt Mitochondrien aus pH 8 rasch in eine Lösung mit pH 4, dazu ADP und Phosphat. Ohne Nährstoffe entsteht kurz ATP. Deute.', muster: 'Außen ist die Konzentration der Protonen nun viel höher als in der Matrix. Es besteht ein Protonengradient ohne Elektronentransport. Protonen strömen durch die ATP-Synthase ein, ATP entsteht. Ist der Gradient ausgeglichen, endet die Bildung. Das stützt die chemiosmotische Theorie.' },
        { art: 'offen', frage: 'Ohne Sauerstoff kommt auch der Tricarbonsäurezyklus zum Stillstand, obwohl er selbst keinen Sauerstoff verbraucht. Erkläre.', muster: 'Ohne Sauerstoff kann die Atmungskette keine Elektronen mehr abgeben und kommt zum Stehen. NADH und FADH₂ werden nicht mehr oxidiert. Dadurch fehlen NAD⁺ und FAD, die der Tricarbonsäurezyklus als Elektronenempfänger braucht.', punkte: ['Atmungskette steht', 'NADH und FADH₂ stauen sich', 'NAD⁺ und FAD fehlen'] },
        { art: 'zahl', frage: 'Glucose liefert bei vollständiger Oxidation etwa 2870 kJ/mol. Welcher Anteil wird in 30 ATP gespeichert, wenn je Mol ATP 30 kJ gerechnet werden?', wert: 31, einheit: '%', tol: 0.0323, weg: ['30 · 30 kJ = 900 kJ', '900 : 2870 ≈ 0,31, also etwa 31 %'] },
        { frage: 'Ein Hemmstoff verschließt den Protonenkanal der ATP-Synthase. Warum sinkt dadurch auch der Sauerstoffverbrauch?', richtig: 'Der Protonengradient wird so steil, dass der Elektronentransport fast stoppt.', falsch: ['Die ATP-Synthase ist das Enzym, das den Sauerstoff zu Wasser umsetzt.', 'Ohne Rückstrom gelangt kein Sauerstoff mehr durch die innere Membran.', 'Der Protonengradient bricht zusammen, sodass keine Elektronen fließen.'], erkl: 'Die Komplexe müssen gegen den immer höheren Gradienten pumpen. Elektronentransport und ATP-Bildung sind gekoppelt.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viel Prozent Sauerstoff enthält die Lösung nach 6 Minuten?', wert: 46, einheit: '%', tol: 0.0217, weg: ['Bei Minute 6 liegt der Punkt bei 46 %.'], bild: M.sauer },
        { frage: 'In welchem Zeitraum nimmt der Sauerstoffgehalt am schnellsten ab?', richtig: 'von Minute 2 bis Minute 6', falsch: ['von Minute 0 bis Minute 2', 'von Minute 6 bis Minute 8', 'überall gleich schnell'], erkl: 'In diesem Abschnitt fällt die Kurve am steilsten.', bild: M.sauer },
        { art: 'zahl', frage: 'Wie viel Sauerstoff verbrauchen die keimenden Erbsen bei 20 °C in einer Stunde?', wert: 0.9, einheit: 'ml', tol: 0.0556, weg: ['Balken der keimenden Erbsen bei 20 °C ablesen: 0,9 ml'], bild: M.erbsen },
      ],
      mittel: [
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte sinkt der Sauerstoffgehalt zwischen Minute 2 und 6 durchschnittlich je Minute?', wert: 12, einheit: 'Prozentpunkte', tol: 0.0417, weg: ['94 % − 46 % = 48 Prozentpunkte', '48 : 4 = 12 je Minute'], bild: M.sauer },
        { frage: 'Warum beschleunigt die Zugabe von ADP den Sauerstoffverbrauch?', richtig: 'Protonen strömen nun durch die ATP-Synthase, der Elektronenfluss nimmt zu.', falsch: ['ADP wird in der Atmungskette verbrannt und bindet dabei viel Sauerstoff.', 'ADP ersetzt das Pyruvat als Brennstoff und liefert mehr Elektronen.', 'ADP pumpt Protonen in den Intermembranraum und verbraucht dabei Sauerstoff.'], erkl: 'Mit ADP kann ATP gebildet werden. Dadurch sinkt der Protonengradient, und die Atmungskette arbeitet schneller.', bild: M.sauer },
        { art: 'zahl', frage: 'Auf das Wievielfache steigt der Verbrauch der keimenden Erbsen von 10 °C auf 20 °C?', wert: 2.25, einheit: '', tol: 0.0222, weg: ['0,9 ml : 0,4 ml = 2,25'], bild: M.erbsen },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre, warum die Kurve nach der Zugabe von Cyanid waagerecht verläuft, obwohl noch Sauerstoff vorhanden ist.', muster: 'Cyanid hemmt den letzten Komplex der Atmungskette. Elektronen können nicht mehr auf Sauerstoff übertragen werden. Der gesamte Elektronentransport staut sich, und es wird kein Sauerstoff mehr verbraucht.', punkte: ['Hemmung des letzten Komplexes', 'keine Elektronen auf Sauerstoff', 'Stau des Elektronentransports'], bild: M.sauer },
        { frage: 'Gemessen wird die Volumenabnahme in einem geschlossenen Gefäß mit Kalilauge, die CO₂ bindet. Welcher Zusatzansatz schließt Schwankungen von Luftdruck und Raumtemperatur aus?', richtig: 'ein gleiches Gefäß mit Glasperlen vom Volumen der Erbsen', falsch: ['ein gleiches Gefäß mit keimenden Erbsen ohne Kalilauge', 'ein größeres Gefäß mit der doppelten Menge keimender Erbsen', 'ein offenes Gefäß mit trockenen Erbsen und etwas Wasser'], erkl: 'Ohne Lebewesen ändert sich das Volumen nur durch äußere Einflüsse, die man so abziehen kann.', bild: M.erbsen },
        { frage: 'Welche Deutungen sind durch das Diagramm gedeckt?', richtig: ['Trockene Samen haben einen sehr geringen Stoffwechsel.', 'Die Atmung keimender Samen nimmt bis 30 °C zu.'], falsch: ['Trockene Samen sind abgestorben und atmen deshalb kaum.', 'Die Atmung steigt auch oberhalb von 60 °C weiter an.'], erkl: 'Gemessen wurde nur bis 30 °C. Trockene Samen leben und können später keimen.', bild: M.erbsen },
      ] },
  ],
};
