import { aussagen, begriffe, besch, bild } from '../helfer.js';
import * as S from '../schemata.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Wie viele Moleküle Kohlenstoffdioxid braucht der Calvin-Zyklus für 3 Moleküle Glucose?', wert: 18, einheit: 'Moleküle', tol: 0.001, weg: ['Je Glucose 6 CO₂.', '3 · 6 = 18'] },
        { frage: 'Man schaltet das Licht plötzlich aus. Was geschieht zuerst im Calvin-Zyklus?', richtig: 'Das C₃-Produkt der Fixierung häuft sich an.', falsch: ['Ribulosebisphosphat häuft sich an.', 'Es entsteht mehr Glucose.', 'Sauerstoff wird gebunden.'] },
        { frage: 'Man entzieht im Licht plötzlich das Kohlenstoffdioxid. Was häuft sich an?', richtig: 'Ribulosebisphosphat', falsch: ['das C₃-Produkt der Fixierung', 'Sauerstoff im Stroma', 'Glucose'] },
        { art: 'zuordnen', frage: 'Wo findet es statt?', paare: [['Fotolyse', 'Thylakoid'], ['Calvin-Zyklus', 'Stroma'], ['Zellatmung', 'Mitochondrium']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Isolierte Thylakoide werden im Dunkeln erst in pH 4 und dann in pH 8 gebracht. ADP und Phosphat sind vorhanden, ATP entsteht. Deute.', muster: 'Bei pH 4 füllt sich der Innenraum mit Protonen. In der Lösung mit pH 8 ist die Konzentration außen niedrig. Protonen strömen durch die ATP-Synthase nach außen und treiben die ATP-Bildung an. Licht ist nur nötig, um den Protonengradienten aufzubauen (Jagendorf).' },
        { art: 'offen', frage: 'Das Herbizid Diuron blockiert den Elektronentransport hinter Fotosystem II. Erkläre die Folgen bis zum Absterben der Pflanze.', muster: 'Elektronen fließen nicht mehr weiter, die Fotolyse kommt zum Erliegen, Sauerstoff bleibt aus. Es fehlen Protonengradient, ATP und NADPH. Der Calvin-Zyklus stoppt, es entsteht kein Zucker. Die Pflanze verbraucht ihre Vorräte. Überschüssige Lichtenergie schädigt zudem die Pigmente.' },
        A.berichtige,
      ] },
  ],
};
