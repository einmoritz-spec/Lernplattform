import { aussagen, begriffe, besch, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  farbe: balken({ titel: 'Sauerstoffbildung bei gleicher Zahl an Lichtteilchen', modell: true, y: 'Blasen je Minute', namen: ['violett', 'blau', 'grün', 'gelb', 'rot'], reihen: [['Wasserpflanze', [18, 26, 7, 11, 24]]] }),
  dc: tabelle({ titel: 'Dünnschichtchromatogramm eines Blattextrakts', modell: true, kopf: ['Fleck', 'Farbe', 'Strecke in cm'], zeilen: [['A', 'orange', '9,5'], ['B', 'blaugrün', '6'], ['C', 'gelbgrün', '4,5'], ['D', 'gelb', '2,5'], ['Laufmittel', 'farblos', '10']] }),
};
const B = begriffe([
  ['Thylakoid', 'Membransystem im Chloroplasten, Ort der Lichtreaktion'],
  ['Stroma', 'Grundsubstanz des Chloroplasten, Ort des Calvin-Zyklus'],
  ['Fotolyse', 'Spaltung von Wasser mithilfe von Lichtenergie'],
  ['Fotosystem', 'Komplex aus Pigmenten und Proteinen, der Licht nutzt'],
  ['Rubisco', 'Enzym, das Kohlenstoffdioxid bindet'],
  ['Calvin-Zyklus', 'Kreisprozess, der aus Kohlenstoffdioxid Zucker aufbaut'],
  ['NADPH', 'Überträger von Elektronen und Protonen in der Fotosynthese'],
  ['Wirkungsspektrum', 'Fotosyntheseleistung in Abhängigkeit von der Wellenlänge'],
]);
const A = aussagen([
  'Der Sauerstoff stammt aus dem Wasser.',
  'Der Calvin-Zyklus findet im Stroma statt.',
  'Die Lichtreaktion liefert ATP und NADPH.',
  'Rubisco bindet Kohlenstoffdioxid.',
  'Carotinoide erweitern den nutzbaren Lichtbereich.',
], [
  ['Die Dunkelreaktion läuft nur nachts.', 'Sie braucht kein Licht direkt, aber ATP und NADPH aus der Lichtreaktion. Deshalb läuft sie am Tag und heißt besser lichtunabhängige Reaktion.'],
  ['Grünes Licht ist für Pflanzen völlig nutzlos.', 'Es wird schwächer absorbiert, trägt aber in tieferen Blattschichten zur Fotosynthese bei.'],
  ['Der Sauerstoff entsteht aus Kohlenstoffdioxid.', 'Versuche mit ¹⁸O zeigen, dass er aus Wasser stammt.'],
  ['ATP aus der Lichtreaktion dient vor allem dem Wachstum der Wurzel.', 'Es wird im Chloroplasten für den Calvin-Zyklus verbraucht.'],
]);
export default {
  einstieg: 'Aller Sauerstoff, den du gerade einatmest, war einmal Teil eines Wassermoleküls.',
  abschnitte: [
    { titel: 'Ort und Pigmente', teile: [
      bild('chloroplast', 'Bau des Chloroplasten'),
      { art: 'formel', tex: '\\begin{gathered}\\ce{6CO2 + 12H2O}\\\\ \\ce{-> C6H12O6 + 6O2 + 6H2O}\\end{gathered}', text: 'Gesamtgleichung, Energiequelle ist Licht' },
      { art: 'tabelle', kopf: ['Pigment', 'absorbiert vor allem'], zeilen: [['Chlorophyll a und b', 'Blau und Rot'], ['Carotinoide', 'Blau bis Blaugrün']] },
      'Das **Absorptionsspektrum** zeigt, welches Licht die Farbstoffe aufnehmen. Das **Wirkungsspektrum** zeigt, bei welchem Licht wie viel Fotosynthese läuft. Beide ähneln sich, das belegt die Rolle der Pigmente. Grünes Licht wird stärker zurückgeworfen.',
      '**Engelmann** (1882) belichtete eine Fadenalge mit einem Spektrum. Sauerstoffliebende Bakterien sammelten sich im blauen und roten Bereich.',
    ] },
    { titel: 'Lichtabhängige Reaktion (Thylakoidmembran)', teile: [
      { art: 'bild', ...S.lichtreaktion, unterschrift: 'Verlauf der Lichtreaktion im vereinfachten Schema' },
      { art: 'liste', nummern: true, punkte: ['Licht regt Chlorophyll im **Fotosystem II** an, Elektronen werden abgegeben.', '**Fotolyse:** Wasser wird gespalten und ersetzt die Elektronen. Es entsteht Sauerstoff.', 'Die Elektronen fließen über eine Transportkette, dabei gelangen Protonen in den Thylakoidinnenraum.', 'Im **Fotosystem I** werden sie erneut angeregt und auf **NADP⁺** übertragen: **NADPH + H⁺**.', 'Protonen strömen durch die **ATP-Synthase** zurück, **ATP** entsteht.'] },
      'Auf erhöhtem Niveau: **Lichtsammelkomplexe** aus vielen Pigmenten leiten die Energie zum Reaktionszentrum weiter. Das Zickzack der Elektronenenergie heißt **Z-Schema**.',
    ] },
    { titel: 'Lichtunabhängige Reaktion (Stroma)', teile: [
      'Der **Calvin-Zyklus** hat drei Phasen:',
      { art: 'tabelle', kopf: ['Phase', 'Vorgang'], zeilen: [['**Fixierung**', 'Rubisco bindet CO₂ an Ribulosebisphosphat (C₅), es entstehen zwei C₃-Moleküle'], ['**Reduktion**', 'ATP und NADPH wandeln sie in energiereiche Triosephosphate um'], ['**Regeneration**', 'ATP hilft, das C₅-Molekül zurückzubilden']] },
      'Für ein Molekül Glucose sind 6 CO₂, 18 ATP und 12 NADPH nötig.',
      { art: 'merke', text: 'Die Lichtreaktion liefert ATP und NADPH, der Calvin-Zyklus verbraucht beide und bildet Zucker.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Dunkelreaktion läuft nur nachts.', richtig: 'Sie braucht kein Licht direkt, aber ATP und NADPH aus der Lichtreaktion. Deshalb läuft sie am Tag und heißt besser lichtunabhängige Reaktion.' },
      { art: 'irrtum', falsch: 'Grünes Licht ist für Pflanzen völlig nutzlos.', richtig: 'Es wird schwächer absorbiert, trägt aber in tieferen Blattschichten zur Fotosynthese bei.' },
    ] },
  ],
  versuche: [
    { titel: 'Blattfarbstoffe trennen', frage: 'Welche Farbstoffe stecken in einem grünen Blatt?', material: ['Spinatblätter', 'Quarzsand', 'Calciumcarbonat', 'Mörser', 'Aceton oder Brennspiritus', 'DC-Platte oder Filterpapier', 'Laufmittel (Petroleumbenzin mit etwas Isopropanol)', 'Glas mit Deckel', 'Kapillare'], schritte: ['Zerreibe Blätter mit Sand, etwas Calciumcarbonat und Aceton.', 'Filtriere, arbeite bei wenig Licht.', 'Trage den Extrakt mehrfach als feinen Strich auf und lass ihn trocknen.', 'Stelle die Platte in das Laufmittel, der Strich bleibt darüber.', 'Nimm sie heraus, markiere die Front und berechne die Rf-Werte.'], beobachtung: 'Von oben nach unten erscheinen Carotine (orangegelb), Chlorophyll a (blaugrün), Chlorophyll b (gelbgrün) und Xanthophylle (gelb). Die Reihenfolge der Xanthophylle hängt vom Laufmittel ab.', auswertung: ['Die Farbstoffe lösen sich verschieden gut im Laufmittel und haften verschieden stark an der Platte. Unpolare Carotine wandern am weitesten.'], sicherheit: 'Laufmittel und Aceton sind leicht entzündlich. Abzug, keine offenen Flammen, Schutzbrille.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Die Lichtreaktion liefert ATP und NADPH, der Calvin-Zyklus verbraucht beide und bildet Zucker.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('chloroplast', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('chloroplast'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('chloroplast', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Welche Reaktion?', gruppen: { Lichtreaktion: ['Fotolyse', 'Sauerstoff entsteht', 'ATP-Bildung'], 'Calvin-Zyklus': ['Kohlenstoffdioxid wird gebunden', 'Zucker entsteht'] } },
        { art: 'reihenfolge', frage: 'Ordne den Weg der Elektronen.', folge: ['Wasser', 'Fotosystem II', 'Transportkette', 'Fotosystem I', 'NADPH'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Lichtreaktion läuft in der {Thylakoidmembran} ab, der Calvin-Zyklus im {Stroma}.', dazu: ['Zellplasma', 'Zellwand'] },
        { art: 'zuordnen', frage: 'Welche Aufgabe hat der Bestandteil?', paare: [['Lichtsammelkomplex', 'leitet Energie zum Reaktionszentrum'], ['ATP-Synthase', 'bildet ATP aus ADP und Phosphat'], ['Rubisco', 'bindet Kohlenstoffdioxid'], ['NADP⁺', 'nimmt Elektronen auf']] },
        { frage: 'In welcher Phase des Calvin-Zyklus wird NADPH verbraucht?', richtig: 'in der Reduktion', falsch: ['in der Fixierung', 'in der Regeneration', 'in der Fotolyse'], erkl: 'NADPH liefert die Elektronen, mit denen das C₃-Produkt zu Triosephosphat reduziert wird.' },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Wie viele Moleküle Kohlenstoffdioxid braucht der Calvin-Zyklus für 3 Moleküle Glucose?', wert: 18, einheit: 'Moleküle', tol: 0.001, weg: ['Je Glucose 6 CO₂.', '3 · 6 = 18'] },
        { frage: 'Man schaltet das Licht plötzlich aus. Was geschieht zuerst im Calvin-Zyklus?', richtig: 'Das C₃-Produkt der Fixierung häuft sich an.', falsch: ['Ribulosebisphosphat häuft sich an.', 'Es entsteht mehr Glucose.', 'Sauerstoff wird gebunden.'] },
        { frage: 'Man entzieht im Licht plötzlich das Kohlenstoffdioxid. Was häuft sich an?', richtig: 'Ribulosebisphosphat', falsch: ['das C₃-Produkt der Fixierung', 'Sauerstoff im Stroma', 'Glucose'] },
        { art: 'zuordnen', frage: 'Wo findet es statt?', paare: [['Fotolyse', 'Thylakoid'], ['Calvin-Zyklus', 'Stroma'], ['Zellatmung', 'Mitochondrium']] },
        { art: 'zahl', frage: 'Wie viele Moleküle ATP werden benötigt, um 2 Moleküle Glucose im Calvin-Zyklus aufzubauen?', wert: 36, einheit: 'Moleküle', tol: 0.001, weg: ['Für ein Molekül Glucose sind 18 ATP nötig.', '2 · 18 = 36'] },
        { frage: 'Pflanzen erhalten Wasser, das mit schwerem Sauerstoff ¹⁸O markiert ist. Wo findet sich die Markierung zuerst?', richtig: 'im abgegebenen Sauerstoff', falsch: ['in der gebildeten Glucose', 'im gebundenen Kohlenstoffdioxid', 'im Phosphatrest des ATP'], erkl: 'Der freigesetzte Sauerstoff stammt aus der Fotolyse des Wassers.' },
        { frage: 'Ein Hemmstoff blockiert nur die ATP-Synthase im Chloroplasten. Was ist im Licht zu erwarten?', richtig: ['Es entsteht kein ATP mehr.', 'Der Calvin-Zyklus kommt bald zum Stillstand.', 'Protonen stauen sich im Thylakoidinnenraum.'], falsch: ['Rubisco bindet schneller Kohlenstoffdioxid.', 'Die Protonen werden im Stroma zu Sauerstoff.'], erkl: 'Ohne ATP-Synthase können die Protonen nicht unter ATP-Bildung zurückströmen. Ohne ATP fehlen Reduktion und Regeneration.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Isolierte Thylakoide werden im Dunkeln erst in pH 4 und dann in pH 8 gebracht. ADP und Phosphat sind vorhanden, ATP entsteht. Deute.', muster: 'Bei pH 4 füllt sich der Innenraum mit Protonen. In der Lösung mit pH 8 ist die Konzentration außen niedrig. Protonen strömen durch die ATP-Synthase nach außen und treiben die ATP-Bildung an. Licht ist nur nötig, um den Protonengradienten aufzubauen (Jagendorf).' },
        { art: 'offen', frage: 'Das Herbizid Diuron blockiert den Elektronentransport hinter Fotosystem II. Erkläre die Folgen bis zum Absterben der Pflanze.', muster: 'Elektronen fließen nicht mehr weiter, die Fotolyse kommt zum Erliegen, Sauerstoff bleibt aus. Es fehlen Protonengradient, ATP und NADPH. Der Calvin-Zyklus stoppt, es entsteht kein Zucker. Die Pflanze verbraucht ihre Vorräte. Überschüssige Lichtenergie schädigt zudem die Pigmente.' },
        { frage: 'Eine Alge wird mit $\\ce{^{14}CO2}$ belichtet und nach wenigen Sekunden abgetötet. Welche Beobachtung stützt, dass die Fixierung der erste Schritt ist?', richtig: 'Radioaktiv ist vor allem ein Molekül mit drei Kohlenstoffatomen.', falsch: ['Radioaktiv ist vor allem die Stärke im Inneren der Chloroplasten.', 'Radioaktiv ist vor allem der Sauerstoff in der umgebenden Lösung.', 'Radioaktiv sind alle organischen Stoffe von Anfang an gleich stark.'], erkl: 'Nach sehr kurzer Zeit ist der markierte Kohlenstoff erst in den ersten Produkten. Bei C₃-Pflanzen ist das ein C₃-Molekül.' },
        { art: 'reihenfolge', frage: 'Licht trifft auf ein Blatt. Ordne die Vorgänge bis zum Zucker.', folge: ['Anregung der Elektronen im Fotosystem II', 'Elektronenfluss und Protonentransport', 'Anregung im Fotosystem I', 'Bildung von NADPH', 'Reduktion im Calvin-Zyklus'] },
        { art: 'offen', frage: 'Ein Schüler behauptet: „Grüne Pflanzen brauchen nur rotes und blaues Licht. Unter einer grünen Lampe findet deshalb keine Fotosynthese statt.“ Beurteile die Aussage mit Absorption und Blattbau.', muster: 'Die Aussage ist zu absolut. Chlorophyll absorbiert grünes Licht schwach, aber nicht gar nicht. Im Blatt wird das Licht mehrfach gestreut, sodass sich der Lichtweg verlängert und auch tiefere Zellschichten grünes Licht nutzen. Die Rate ist bei gleicher Lichtmenge im einzelnen Chloroplasten geringer als bei Rot oder Blau, aber nicht null.', punkte: ['schwache Absorption', 'Streuung im Blatt', 'tiefere Zellschichten', 'Rate nicht null'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Bei welcher Lichtfarbe entstehen die meisten Blasen?', richtig: 'blau', falsch: ['rot', 'violett', 'gelb'], erkl: 'Die Säule für blaues Licht ist mit 26 Blasen je Minute am höchsten.', bild: M.farbe },
        { art: 'zahl', frage: 'Wie weit ist das Laufmittel gewandert?', wert: 10, einheit: 'cm', tol: 0.001, weg: ['Die Zeile Laufmittel gibt die Strecke der Laufmittelfront an.'], bild: M.dc },
        { frage: 'Welcher Fleck ist nach Farbe und Laufstrecke am ehesten das Carotin?', richtig: 'Fleck A', falsch: ['Fleck B', 'Fleck C', 'Fleck D'], erkl: 'Carotine sind orange, unpolar und wandern bei diesem Trennsystem am weitesten.', bild: M.dc },
      ],
      mittel: [
        { art: 'zahl', frage: 'Berechne den Rf-Wert von Fleck B.', wert: 0.6, einheit: '| 0,01', tol: 0.02, weg: ['Rf = Strecke des Flecks : Strecke der Front', '6 : 10 = 0,6'], bild: M.dc },
        { frage: 'Welcher Zusammenhang mit den Pigmenten erklärt den niedrigen Wert bei grünem Licht?', richtig: 'Die Blattpigmente absorbieren dieses Licht nur schwach.', falsch: ['Die Blattpigmente absorbieren dieses Licht am stärksten.', 'Grünes Licht liefert keine Lichtteilchen an die Pflanze.', 'Grünes Licht zerstört die Pigmente schon nach Sekunden.'], erkl: 'Nur absorbiertes Licht kann Elektronen anregen. Im Grünen ist die Absorption gering.', bild: M.farbe },
        { frage: 'Welche Schlüsse sind mit diesen Daten zulässig?', richtig: ['Rotes Licht wird besser genutzt als gelbes.', 'Auch grünes Licht ermöglicht etwas Fotosynthese.', 'Das Ergebnis ähnelt einem Wirkungsspektrum.'], falsch: ['Die Pflanze gibt bei Blau doppelt so viel wie bei Violett ab.', 'Die Daten zeigen direkt, welche Pigmente vorhanden sind.'], erkl: 'Gemessen wurde die Leistung, nicht die Pigmentzusammensetzung. 26 ist weniger als das Doppelte von 18.', bild: M.farbe },
      ],
      schwer: [
        { frage: 'Die Platte bleibt länger im Laufmittel, die Front läuft weiter. Was gilt für Fleck C?', richtig: 'Strecke und Frontstrecke wachsen, der Rf-Wert bleibt etwa gleich.', falsch: ['Nur die Frontstrecke wächst, der Rf-Wert wird deutlich größer.', 'Nur die Fleckstrecke wächst, der Rf-Wert wird deutlich größer.', 'Der Rf-Wert steigt bis auf 1, sobald man lange genug wartet.'], erkl: 'Der Rf-Wert ist ein Verhältnis und bei gleichem Trennsystem eine weitgehend stoffspezifische Größe.', bild: M.dc },
        { frage: 'Im Versuch wurde jede Farbe mit gleich vielen Lichtteilchen eingestrahlt. Warum ist das für den Vergleich nötig?', richtig: 'Sonst könnte ein Unterschied allein auf der Lichtmenge beruhen.', falsch: ['Sonst würde die Pflanze bei jeder Farbe andere Pigmente bilden.', 'Sonst würde der Sauerstoff aus Kohlenstoffdioxid statt aus Wasser stammen.', 'Sonst könnten die Blasen kein Gas aus der Fotosynthese enthalten.'], erkl: 'Es soll nur eine Größe verändert werden. Nur dann lässt sich die Wirkung der Wellenlänge zuordnen.', bild: M.farbe },
        { art: 'offen', frage: 'Fleck D wandert viel weniger weit als Fleck A. Erkläre den Unterschied mit dem Bau der Farbstoffe und dem Trennprinzip.', muster: 'Fleck D passt zu den Xanthophyllen. Sie enthalten anders als die Carotine Sauerstoff und sind deshalb polarer. Sie haften stärker an der polaren stationären Phase und lösen sich schlechter im unpolaren Laufmittel. Carotine sind reine Kohlenwasserstoffe und werden mit der Front weit mitgetragen.', punkte: ['Polarität', 'stationäre Phase', 'Laufmittel', 'Sauerstoff im Xanthophyll'], bild: M.dc },
      ] },
  ],
};
