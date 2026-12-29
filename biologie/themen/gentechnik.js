import { aussagen, begriffe, bild } from '../helfer.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  platten: tabelle({ titel: 'Bakterien auf vier Nährböden', modell: true, kopf: ['Platte', 'Bakterien', 'Antibiotikum', 'Kolonien'], zeilen: [['1', 'unbehandelt', 'nein', 'sehr viele'], ['2', 'unbehandelt', 'ja', 'keine'], ['3', 'Plasmid dazu', 'nein', 'sehr viele'], ['4', 'Plasmid dazu', 'ja', 'wenige']] }),
  feld: balken({ titel: 'Insekten im Maisfeld bei drei Anbauweisen', modell: true, y: 'Anzahl in % (ohne Schutz = 100)', namen: ['ohne Schutz', 'Bt-Mais', 'Spritzmittel'], reihen: [['Maiszünsler', [100, 8, 20]], ['Marienkäfer', [100, 96, 45]]] }),
};
const B = begriffe([
  ['Auslesezüchtung', 'gezielte Vermehrung von Lebewesen mit gewünschten Merkmalen'],
  ['Klon', 'genetisch gleicher Nachkomme'],
  ['Plasmid', 'kleiner DNA-Ring aus Bakterien'],
  ['Restriktionsenzym', 'Enzym, das DNA an bestimmten Stellen schneidet'],
  ['Ligase', 'Enzym, das DNA-Stücke verknüpft'],
  ['transgen', 'mit einem Gen einer anderen Art'],
  ['Vektor', 'Transportmittel für ein Gen, zum Beispiel ein Plasmid'],
  ['CRISPR/Cas9', 'Genschere, die DNA an einer gewählten Stelle schneidet'],
]);
const A = aussagen([
  'Kartoffeln aus Knollen sind Klone.',
  'Restriktionsenzyme schneiden DNA.',
  'Insulin wird heute mit gentechnisch veränderten Mikroorganismen hergestellt.',
  'Bei der Kombinationszüchtung werden Merkmale durch Kreuzen verbunden.',
  'Transgene Lebewesen enthalten ein Gen einer anderen Art.',
], [
  ['Normale Tomaten enthalten keine Gene, nur gentechnisch veränderte.', 'Alle Lebewesen enthalten Gene. Wir essen mit jeder Mahlzeit DNA und verdauen sie.'],
  ['Klonen heißt immer Gentechnik.', 'Stecklinge und eineiige Zwillinge sind natürliche Klone. Dabei wird kein Gen verändert.'],
  ['Die Ligase schneidet das Plasmid auf.', 'Schneiden kann das Restriktionsenzym. Die Ligase verknüpft.'],
  ['Durch Züchtung kann man Gene eines Bakteriums in Mais bringen.', 'Züchtung funktioniert nur zwischen kreuzbaren Arten. Dafür braucht man Gentechnik.'],
]);
export default {
  einstieg: 'Jede Banane im Supermarkt ist ein Klon. Und fast jedes Insulin kommt heute aus veränderten Mikroorganismen.',
  abschnitte: [
    { titel: 'Klassische Züchtung', teile: [
      { art: 'tabelle', kopf: ['Verfahren', 'Wie es geht', 'Beispiel'], zeilen: [['Auslesezüchtung', 'nur Pflanzen oder Tiere mit gewünschten Merkmalen weitervermehren', 'Weizen, Milchkuh'], ['Kombinationszüchtung', 'Merkmale zweier Rassen oder Sorten durch Kreuzen verbinden', 'krankheitsfeste, ertragreiche Sorte'], ['Klonen', 'genetisch gleiche Nachkommen erzeugen', 'Stecklinge, Kartoffeln']] },
      'Aus dem Wildkohl entstanden durch Auslese Kohlrabi, Brokkoli, Blumenkohl und Rosenkohl. Das dauert viele Generationen und funktioniert nur innerhalb kreuzbarer Arten.',
    ] },
    { titel: 'Gene übertragen', teile: [
      bild('plasmid', 'Ein Plasmid ist ein kleiner DNA-Ring aus Bakterien.'),
      { art: 'liste', nummern: true, punkte: ['**Gen gewinnen:** Ein Enzym (Restriktionsenzym) schneidet das Gen heraus, zum Beispiel das für Insulin.', '**Plasmid öffnen:** Dasselbe Enzym schneidet den DNA-Ring auf.', '**Verknüpfen:** Das Enzym Ligase klebt Gen und Plasmid zusammen.', '**Einschleusen:** Bakterien nehmen das veränderte Plasmid auf.', '**Auswählen und vermehren:** Nur veränderte Bakterien werden in Tanks vermehrt. Sie bilden das Protein.'] },
      'Ein Lebewesen mit künstlich verändertem Erbgut heißt **gentechnisch veränderter Organismus** (GVO). Trägt es ein Gen einer anderen Art, ist es **transgen**.',
      'Mit der **Genschere CRISPR/Cas9** lässt sich DNA an einer gewählten Stelle schneiden und gezielt verändern. Dafür gab es 2020 den Nobelpreis für Chemie.',
      { art: 'merke', text: 'Weil der genetische Code universell ist, funktionieren Gene auch in fremden Arten.' },
    ] },
    { titel: 'Chancen und Risiken', teile: [
      { art: 'tabelle', kopf: ['Bereich', 'Chance', 'Bedenken'], zeilen: [['Medizin', 'Insulin, Impfstoffe, Gentherapie', 'hohe Kosten, Eingriffe in die Keimbahn'], ['Landwirtschaft', 'weniger Pflanzenschutzmittel, Trockenheit besser ertragen', 'Auskreuzen, Folgen für Insekten, Abhängigkeit von Konzernen'], ['Industrie', 'Enzyme für Waschmittel, weniger Energie', 'Freisetzung von Mikroorganismen']] },
      'Prüfe bei jedem Argument: Ist es eine überprüfbare Tatsache (**deskriptiv**) oder ein Werturteil (**normativ**)?',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Normale Tomaten enthalten keine Gene, nur gentechnisch veränderte.', richtig: 'Alle Lebewesen enthalten Gene. Wir essen mit jeder Mahlzeit DNA und verdauen sie.' },
      { art: 'irrtum', falsch: 'Klonen heißt immer Gentechnik.', richtig: 'Stecklinge und eineiige Zwillinge sind natürliche Klone. Dabei wird kein Gen verändert.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Weil der genetische Code universell ist, funktionieren Gene auch in fremden Arten.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne die Herstellung von Insulin.', folge: ['Insulin-Gen herausschneiden', 'Plasmid öffnen', 'Gen und Plasmid verknüpfen', 'Bakterien nehmen das Plasmid auf', 'Bakterien vermehren sich im Tank', 'Insulin wird gereinigt'] },
        { art: 'zuordnen', frage: 'Welche Aufgabe hat es?', paare: [['Restriktionsenzym', 'schneidet DNA'], ['Ligase', 'verklebt DNA'], ['Plasmid', 'bringt das Gen in die Zelle'], ['Bakterium', 'stellt das Protein her']] },
        { art: 'sortieren', frage: 'Welches Verfahren?', gruppen: { 'Auslesezüchtung': ['nur die süßesten Erdbeeren weitervermehren'], 'Kombinationszüchtung': ['eine süße mit einer großen Sorte kreuzen'], Gentechnik: ['Bakteriengen in Mais einbauen'] } },
        { frage: 'Was ist ein Klon?', richtig: 'ein genetisch gleicher Nachkomme', falsch: ['ein Nachkomme zweier Elternsorten', 'ein Tier mit einem fremden Gen', 'eine Zelle mit halbem Genbestand'], erkl: 'Klone haben dieselbe Erbinformation wie das Ausgangslebewesen.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Ein Restriktionsenzym {schneidet} die DNA, das Enzym {Ligase} verknüpft die Stücke wieder.', dazu: ['verdoppelt', 'Polymerase'] },
        { art: 'sortieren', frage: 'Gentechnik oder nicht?', gruppen: { 'mit Gentechnik': ['Insulin-Gen in Bakterien bringen', 'Gen mit CRISPR/Cas9 verändern'], 'ohne Gentechnik': ['Geranien über Stecklinge vermehren', 'zwei Apfelsorten kreuzen'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum schneidet man Gen und Plasmid mit demselben Restriktionsenzym?', richtig: 'Die Enden passen dann zueinander.', falsch: ['Es gibt nur ein solches Enzym.', 'Das Enzym färbt die DNA.', 'Sonst stirbt das Bakterium.'] },
        { frage: 'Welche Aussagen sind Werturteile?', richtig: ['Der Mensch darf nicht in die Natur eingreifen.', 'Gentechnik sollte gekennzeichnet werden.'], falsch: ['Bt-Mais bildet ein Gift gegen bestimmte Raupen.', 'Bakterien stellen Insulin her.'] },
        { frage: 'Warum sind Bananenplantagen durch eine einzige Pilzkrankheit bedroht?', richtig: 'Die Pflanzen sind Klone und alle gleich anfällig.', falsch: ['Bananen haben keine Gene.', 'Pilze mögen nur Bananen.', 'Bananen wachsen zu langsam.'] },
        { art: 'reihenfolge', frage: 'Eine Züchterin möchte eine pilzfeste und süße Sorte erhalten. Ordne die Schritte.', folge: ['Eltern mit je einem gewünschten Merkmal wählen', 'beide Sorten miteinander kreuzen', 'Nachkommen auf beide Merkmale prüfen', 'die besten Pflanzen weitervermehren'] },
        { frage: 'Ein Gen einer Qualle lässt Zellen grün leuchten. Man baut es in Mäuse ein, und sie leuchten. Was zeigt das?', richtig: 'Der genetische Code wird gleich gelesen.', falsch: ['Mäuse und Quallen gehören zu einer Art.', 'Alle Mäuse besaßen das Gen bereits.', 'Das Protein stammt aus dem Futter.'], erkl: 'Die Mauszellen übersetzen dieselben Codons in dieselben Aminosäuren.' },
        { frage: 'Welche Aussagen sind überprüfbare Tatsachen (deskriptiv)?', richtig: ['Bakterien mit dem Gen bilden Insulin.', 'Ein Plasmid ist ein DNA-Ring.'], falsch: ['Genpflanzen sollten verboten werden.', 'Es ist gut, Erbkrankheiten auszuschalten.'], erkl: 'Werturteile sagen, was sein soll oder gut ist, Tatsachen lassen sich prüfen.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Bt-Mais bildet ein Gift gegen den Maiszünsler. Nach einigen Jahren treten Zünsler auf, die es vertragen. Erkläre und schlage eine Gegenmaßnahme vor.', muster: 'Unter vielen Zünslern gab es zufällig einzelne mit einer Mutation, die sie widerstandsfähig macht. Auf Bt-Feldern überleben vor allem sie und vermehren sich. Felder mit normalem Mais daneben helfen: Dort überleben empfindliche Tiere, kreuzen sich mit den widerstandsfähigen und bremsen die Ausbreitung.' },
        { art: 'offen', frage: 'Gentherapie an Körperzellen ist erlaubt, Eingriffe in die Keimbahn sind in Deutschland verboten. Nenne den biologischen Unterschied und je ein Argument dafür und dagegen.', muster: 'Veränderte Körperzellen betreffen nur die behandelte Person. Eingriffe in Keimzellen oder frühe Embryonen werden an alle Nachkommen vererbt. Für das Verbot: Folgen sind nicht absehbar, und Betroffene können nicht zustimmen. Dagegen: Schwere Erbkrankheiten ließen sich dauerhaft vermeiden.' },
        { frage: 'Ein Restriktionsenzym schneidet ein Gen für ein Protein auch mitten im Gen. Warum ist es ungeeignet?', richtig: 'Das Gen wird dabei in Stücke zerlegt.', falsch: ['Das Plasmid wird dann nicht geöffnet.', 'Die Ligase kann die DNA nicht erkennen.', 'Die Bakterien teilen sich dann nicht.'], erkl: 'Ein zerschnittenes Gen liefert kein vollständiges Protein.' },
        { frage: 'Eine Pflanze wird mit CRISPR/Cas9 so verändert, dass in einem eigenen Gen eine Base fehlt. Welche Aussage trifft zu?', richtig: 'Sie ist verändert, enthält aber kein Artfremdgen.', falsch: ['Sie ist transgen, weil ihr eine Base fehlt.', 'Sie ist unverändert, weil nichts dazugekommen ist.', 'Sie ist ein Klon einer anderen Art.'], erkl: 'Transgen heißt, dass ein Gen einer anderen Art enthalten ist.' },
        { art: 'offen', frage: 'Beurteile den Einsatz von gentechnisch veränderten Bakterien für die Insulinherstellung. Trenne dabei Tatsachen und Wertungen.', muster: 'Tatsachen: Bakterien mit dem menschlichen Gen bilden in Tanks große Mengen Insulin, das dem menschlichen entsprechen kann. Früher gewann man Insulin aus Bauchspeicheldrüsen von Schlachttieren. Wertungen: Die gute Versorgung von Menschen mit Diabetes ist ein wichtiges Ziel. Die Bakterien bleiben in geschlossenen Anlagen, daher halten viele das Risiko für vertretbar. Ein begründetes Urteil nennt beides und gewichtet es.', punkte: ['mindestens eine Tatsache', 'mindestens eine Wertung', 'begründetes eigenes Urteil'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Auf welcher Platte wächst nichts?', richtig: 'Platte 2', falsch: ['Platte 1', 'Platte 3', 'Platte 4'], erkl: 'In der Zeile von Platte 2 steht „keine“.', bild: M.platten },
        { art: 'zahl', frage: 'Lies ab: Wie viel Prozent der Maiszünsler bleiben beim Bt-Mais übrig?', wert: 8, einheit: '%', tol: 0.125, weg: ['Der Zünslerbalken beim Bt-Mais steht bei 8 %.'], bild: M.feld },
        { frage: 'Bei welcher Anbauweise leiden die Marienkäfer am stärksten?', richtig: 'beim Spritzmittel', falsch: ['beim Bt-Mais', 'ohne Schutz', 'überall gleich'], erkl: 'Dort sind nur 45 % der Marienkäfer vorhanden.', bild: M.feld },
      ],
      mittel: [
        { frage: 'Das Plasmid trägt neben dem Zielgen ein Gen für die Resistenz gegen das Antibiotikum. Welche Bakterien wachsen auf Platte 4?', richtig: 'nur solche, die das Plasmid aufgenommen haben', falsch: ['nur solche, die kein Plasmid aufgenommen haben', 'alle, die vorher mit Plasmid behandelt wurden', 'alle, die bereits ohne Plasmid wachsen'], erkl: 'Nur das aufgenommene Resistenzgen schützt vor dem Antibiotikum.', bild: M.platten },
        { frage: 'Warum gibt es auf Platte 4 viel weniger Kolonien als auf Platte 3?', richtig: 'Nur wenige Zellen nehmen das Plasmid auf.', falsch: ['Das Plasmid tötet die meisten Zellen ab.', 'Die Ligase zerstört das Antibiotikum.', 'Auf Platte 3 fehlen die Nährstoffe.'], erkl: 'Beim Einschleusen gelangt das Plasmid nur in einen kleinen Teil der Bakterien.', bild: M.platten },
        { art: 'zahl', frage: 'Um wie viel Prozent ist die Zahl der Marienkäfer beim Spritzmittel gegenüber dem Feld ohne Schutz verringert?', wert: 55, einheit: '%', tol: 0.0182, weg: ['100 − 45 = 55'], bild: M.feld },
      ],
      schwer: [
        { frage: 'Wozu dient Platte 2?', richtig: 'Sie zeigt, dass das Mittel ohne Plasmid wirkt.', falsch: ['Sie zeigt, dass die Bakterien am Leben sind.', 'Sie zeigt, dass das Zielgen abgelesen wird.', 'Sie zeigt, wie viele Zellen Insulin bilden.'], erkl: 'Wüchsen dort Kolonien, könnte man das Wachstum auf Platte 4 nicht dem Plasmid zuschreiben.', bild: M.platten },
        { art: 'offen', frage: 'Ein Schüler sagt: „Die Kolonien auf Platte 4 beweisen, dass die Bakterien Insulin herstellen.“ Prüfe die Aussage.', muster: 'Die Kolonien zeigen nur, dass die Bakterien das Resistenzgen besitzen und damit sehr wahrscheinlich ein Plasmid aufgenommen haben. Ob das Plasmid das Insulin-Gen enthält und ob es abgelesen wird, ist damit nicht gezeigt. Manche Plasmide können sich ohne das Gen wieder geschlossen haben. Man muss die DNA prüfen oder das Insulin nachweisen.', punkte: ['Resistenz zeigt nur Plasmidaufnahme', 'Plasmid ohne Gen möglich', 'weiterer Nachweis nötig'], bild: M.platten },
        { frage: 'Welche Schlüsse sind durch diese Daten gedeckt?', richtig: ['Bt-Mais verringert hier den Zünsler stark.', 'Das Spritzmittel trifft auch Marienkäfer.'], falsch: ['Bt-Mais schadet keinem anderen Insekt.', 'Der Zünsler kann nie widerstandsfähig werden.'], erkl: 'Untersucht wurden nur zwei Insektenarten und kein langer Zeitraum.', bild: M.feld },
        { art: 'offen', frage: 'Ein Landwirt folgert aus dem Diagramm: „Bt-Mais ist für die Umwelt unbedenklich.“ Beurteile diese Folgerung.', muster: 'Die Daten zeigen, dass Marienkäfer beim Bt-Mais kaum seltener sind und der Zünsler stark zurückgeht. Sie erfassen aber nur eine weitere Insektenart, keine anderen Falter, keine Bodenlebewesen und keinen langen Zeitraum. Auch die Entstehung widerstandsfähiger Zünsler wurde nicht untersucht. Die Folgerung geht zu weit, es braucht weitere Untersuchungen.', punkte: ['was die Daten zeigen', 'was nicht untersucht wurde', 'begründetes Urteil'], bild: M.feld },
      ] },
  ],
};
