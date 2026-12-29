import { aussagen, begriffe, bild } from '../helfer.js';
import { balken } from '../diagramm.js';
const M = {
  huhn: balken({ titel: 'Was Hühner am Tag tun', modell: true, y: 'Anteil der Tageszeit in %', namen: ['Scharren', 'Staubbaden', 'Ruhen'], reihen: [['mit Einstreu', [35, 8, 25]], ['ohne Einstreu', [5, 1, 55]]] }),
};
const B = begriffe([
  ['Züchtung', 'Auswahl und Vermehrung von Tieren mit gewünschten Eigenschaften'],
  ['Wildform', 'wild lebende Art, von der ein Haustier abstammt'],
  ['artgerecht', 'so gehalten, dass ein Tier sein natürliches Verhalten zeigen kann'],
  ['Rasse', 'Gruppe von Haustieren einer Art mit gemeinsamen gezüchteten Merkmalen'],
  ['Nutztier', 'Tier, das zum Beispiel wegen Milch, Fleisch, Eiern oder Wolle gehalten wird'],
  ['Tierschutzgesetz', 'Gesetz, das verbietet, Tieren ohne vernünftigen Grund Schmerzen, Leiden oder Schäden zuzufügen'],
]);
const A = aussagen([
  'Der Hund stammt vom Wolf ab.',
  'Alle Hunderassen gehören zu derselben Art.',
  'Meerschweinchen brauchen Artgenossen.',
  'Wer ein Tier hält, trägt Verantwortung für Futter, Pflege und Unterbringung.',
  'Das Hausschwein stammt vom Wildschwein ab.',
], [
  ['Ein Kaninchen allein ist glücklich, wenn ich viel mit ihm spiele.', 'Kaninchen leben in Gruppen. Ein Mensch ersetzt keinen Artgenossen.'],
  ['Der Dackel ist eine andere Tierart als der Schäferhund.', 'Beide gehören zur selben Art. Es sind verschiedene Rassen.'],
  ['Die Hauskatze stammt vom Luchs ab.', 'Sie stammt von der Falbkatze ab.'],
  ['Hunderassen sind verschiedene Arten.', 'Alle Hunde gehören zu einer Art und können miteinander Nachkommen haben.'],
  ['Ein einzelnes Kaninchen fühlt sich wohl, wenn der Mensch oft mit ihm spielt.', 'Kaninchen leben in Gruppen, ein Mensch ersetzt keinen Artgenossen.'],
]);
export default {
  einstieg: 'Was Tiere brauchen, damit es ihnen beim Menschen gut geht.',
  abschnitte: [
    { titel: 'Vom Wildtier zum Haustier', teile: [
      'Der Hund stammt vom **Wolf** ab. Menschen hielten zahme Wölfe und vermehrten immer wieder die Tiere mit gewünschten Eigenschaften. Das nennt man **Züchtung**. So entstanden sehr verschiedene Hunderassen, die alle zur selben Art gehören.',
      bild('hund', 'Hunde tragen noch viele Eigenschaften des Wolfs in sich.'),
      { art: 'tabelle', kopf: ['Haustier', 'Wildform'], zeilen: [['Hund', 'Wolf'], ['Hausschwein', 'Wildschwein'], ['Hausrind', 'Auerochse (ausgestorben)'], ['Hauskatze', 'Falbkatze'], ['Haushuhn', 'Bankivahuhn']] },
    ] },
    { titel: 'Artgerecht halten', teile: [
      '**Artgerecht** heißt: Das Tier kann sich so verhalten, wie es für seine Art typisch ist. Meerschweinchen leben in Gruppen und brauchen deshalb Artgenossen. Schweine wühlen, Hühner scharren, picken und baden im Staub. **Verhaltensgerecht** ist eine Haltung, wenn dafür Platz und Material vorhanden sind.',
      { art: 'merke', text: 'Bevor du ein Tier hältst, frage: Wie viel Platz, Futter, Pflege, Zeit und Gesellschaft braucht es, und wie alt wird es?' },
    ] },
    { titel: 'Nutztiere', teile: [
      'Nutztiere liefern Fleisch, Milch, Eier, Wolle oder Leder. Bei Eiern verrät die erste Ziffer auf der Schale die Haltung:',
      { art: 'tabelle', kopf: ['Ziffer', 'Haltung'], zeilen: [['0', 'ökologische Haltung (Bio)'], ['1', 'Freilandhaltung'], ['2', 'Bodenhaltung'], ['3', 'Käfighaltung']] },
      'Wer weniger Fleisch isst, auf die Haltung achtet und nichts wegwirft, schont Tiere und Umwelt.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Ein Kaninchen allein ist glücklich, wenn ich viel mit ihm spiele.', richtig: 'Kaninchen leben in Gruppen. Ein Mensch ersetzt keinen Artgenossen.' },
      { art: 'irrtum', falsch: 'Der Dackel ist eine andere Tierart als der Schäferhund.', richtig: 'Beide gehören zur selben Art. Es sind verschiedene Rassen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Bevor du ein Tier hältst, frage: Wie viel Platz, Futter, Pflege, Zeit und Gesellschaft braucht es, und wie alt wird es?'] }] },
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
        { art: 'zuordnen', frage: 'Von welchem Wildtier stammt das Haustier ab?', paare: [['Hund', 'Wolf'], ['Hausschwein', 'Wildschwein'], ['Hauskatze', 'Falbkatze'], ['Haushuhn', 'Bankivahuhn']] },
        { frage: 'Auf einem Ei steht 0-DE-15… Wie wurde das Huhn gehalten?', richtig: 'ökologisch', falsch: ['im Käfig', 'in Bodenhaltung', 'das kann man nicht erkennen'], erkl: 'Die erste Ziffer steht für die Haltung, 0 bedeutet Bio. DE ist das Herkunftsland Deutschland.' },
        { frage: 'Was gehört zu einer artgerechten Haltung von Meerschweinchen?', richtig: ['mindestens ein Artgenosse', 'Verstecke', 'Heu als tägliches Futter'], falsch: ['ein Laufrad', 'tägliches Baden'] },
        { frage: 'Was bedeutet Züchtung?', richtig: 'gezielt Tiere mit gewünschten Eigenschaften vermehren', falsch: ['wild lebende Tiere einfangen und an Menschen gewöhnen', 'einem Tier durch tägliches Üben Kunststücke beibringen', 'ein Tier besonders gut füttern, damit es schnell wächst'], erkl: 'Beim Züchten wählt der Mensch aus, welche Tiere Nachkommen bekommen.' },
        { art: 'zuordnen', frage: 'Was liefert das Nutztier?', paare: [['Schaf', 'Wolle'], ['Huhn', 'Eier'], ['Rind', 'Milch und Leder'], ['Honigbiene', 'Honig und Wachs']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Eine Haltung, bei der sich ein Tier so verhalten kann wie es für seine Art typisch ist, heißt {artgerecht}. Die wilde Stammform des Hausrinds war der {Auerochse}.', dazu: ['züchterisch', 'Wolf'] },
        { frage: 'Wie groß ist der Anteil des Scharrens bei Hühnern mit Einstreu?', richtig: '35 %', falsch: ['5 %', '25 %', '55 %'], erkl: 'Die Säule für Scharren mit Einstreu reicht bis 35 %.', bild: M.huhn },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum gelten einstreulose Buchten ohne Beschäftigung für Schweine als nicht verhaltensgerecht?', richtig: 'Schweine wollen wühlen und ihre Umgebung erkunden.', falsch: ['Schweine brauchen dort zu viel Futter.', 'Schweine sind Einzelgänger.', 'Schweine müssen klettern können.'], erkl: 'Wühlen gehört zum angeborenen Verhalten. Ohne Material kommt es häufiger zu Störungen, etwa zum Beißen in Schwänze.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Alle Hunderassen gehören zu einer {Art}. Sie entstanden durch {Züchtung} aus dem {Wolf}.', dazu: [] },
        { art: 'zahl', frage: 'Ein Hund frisst täglich 400 g Futter. Ein Sack enthält 12 kg. Für wie viele Tage reicht er?', wert: 30, einheit: 'Tage', tol: 0.001, weg: ['12 kg = 12 000 g, und 12 000 : 400 = 30.'] },
        { frage: 'Du richtest ein Gehege für Kaninchen ein. Was passt zu ihrem natürlichen Verhalten?', richtig: ['Platz für Sprünge und Haken', 'Röhren und Häuschen als Verstecke'], falsch: ['ein kleiner Käfig für ein einzelnes Tier', 'ein glatter Boden ohne Möglichkeit zum Graben'], erkl: 'Kaninchen leben in Gruppen, graben gern, rennen und suchen bei Gefahr Verstecke.' },
        { art: 'reihenfolge', frage: 'Ein Bauer will Hühner züchten, die besonders viele Eier legen. Ordne die Schritte.', folge: ['die Eier jeder Henne über längere Zeit zählen', 'die besten Legehennen auswählen', 'ihre befruchteten Eier ausbrüten', 'unter den Töchtern wieder die besten auswählen'] },
        { art: 'zahl', frage: 'Ein Tierheim rechnet mit mindestens 0,5 Quadratmetern Fläche je Meerschweinchen. Wie viele Tiere passen nach dieser Regel in ein Gehege von 2 Metern Länge und 1,5 Metern Breite?', wert: 6, einheit: 'Tiere', tol: 0.001, weg: ['Fläche: 2 m mal 1,5 m sind 3 Quadratmeter', '3 : 0,5 = 6'] },
        { frage: 'Ein neuer Stall hat nur einen Boden aus Drahtgitter. Was erwartest du nach dem Diagramm?', richtig: 'wenig Scharren und viel Ruhen', falsch: ['viel Scharren und wenig Ruhen', 'häufiges Staubbaden und viel Scharren', 'gleich viel Scharren wie mit Einstreu'], erkl: 'Auf Gitter gibt es keine Einstreu, deshalb passen die Werte der Hühner ohne Einstreu.', bild: M.huhn },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Deine Freundin wünscht sich einen Hund. Beide Eltern arbeiten bis 17 Uhr. Nenne drei Punkte, die ihr vor dem Kauf klären solltet, und begründe sie.', muster: 'Mögliche Punkte: Wer kümmert sich tagsüber? Hunde sind Rudeltiere und leiden, wenn sie lange allein sind. Wer geht mehrmals täglich raus? Bewegung und Kontakt gehören zum Verhalten. Wer bezahlt Futter, Tierarzt, Steuer und Versicherung? Was passiert in den Ferien? Der Hund lebt oft über zehn Jahre bei der Familie.' },
        { art: 'offen', frage: 'Eier aus Bodenhaltung sind billiger als Bio-Eier. Schreibe je ein Argument für beide Seiten und entscheide dich begründet.', muster: 'Für Bodenhaltung spricht der niedrigere Preis. Für Bio sprechen mehr Platz, Auslauf im Freien und ökologisches Futter, die Hühner können besser scharren und staubbaden. Eine gute Entscheidung nennt beide Seiten und sagt, welches Kriterium dir am wichtigsten ist, zum Beispiel: lieber weniger Eier, dafür aus besserer Haltung.' },
        { frage: 'Lea will herausfinden, ob ihre Hühner lieber in Sand oder in Sägespänen staubbaden. Welcher Plan ist am besten?', richtig: 'zwei gleich große Wannen nebeneinander anbieten und Bäder zählen', falsch: ['erst eine Woche Sand anbieten und im Winter darauf nur Sägespäne', 'eine große Wanne mit Sand und eine winzige mit Spänen aufstellen', 'ein einziges Huhn einmal in jede Wanne setzen und dabei zusehen'], erkl: 'Nur wenn sich die Angebote allein im Material unterscheiden und oft beobachtet wird, ist die Wahl aussagekräftig.' },
        { frage: 'Ein Zoohändler sagt: „Ein Goldhamster braucht ein Laufrad, viele Streicheleinheiten am Vormittag und einen Partner.“ Der Hamster ist ein nachtaktiver Einzelgänger. Was davon solltest du ablehnen?', richtig: ['Streicheln am Vormittag, denn dann schläft er.', 'Einen Partner, denn Artgenossen lösen Streit aus.'], falsch: ['Das Laufrad, denn Hamster bewegen sich kaum.', 'Verstecke, denn er soll immer zu sehen sein.'], erkl: 'Artgerecht ist, was zum Verhalten der Art passt. Ein Hamster läuft nachts weite Strecken, lebt allein und braucht tagsüber Ruhe.' },
        { art: 'offen', frage: 'Manche Hunderassen wurden auf eine sehr kurze Schnauze gezüchtet und bekommen schlecht Luft. Bewerte diese Züchtung.', muster: 'Züchtung verändert Merkmale, weil immer wieder Tiere mit diesen Merkmalen vermehrt werden. Die kurze Schnauze gefällt manchen Menschen, schadet aber dem Hund beim Atmen und beim Abkühlen. Die Gesundheit des Tieres ist wichtiger als das Aussehen. Man sollte Tiere mit freier Atmung für die Zucht auswählen und solche Welpen nicht nachfragen.', punkte: ['Leiden des Tieres', 'Aussehen gegen Gesundheit abwägen', 'begründetes Urteil'] },
        { frage: 'Welche Schlüsse darfst du aus dem Diagramm ziehen?', richtig: ['Einstreu ermöglicht den Hühnern mehr Verhalten ihrer Art.', 'Ohne Einstreu ruhen die Hühner einen größeren Teil des Tages.'], falsch: ['Ohne Einstreu geht es den Hühnern besser, weil sie mehr ruhen.', 'Mit Einstreu legen die Hühner mehr und größere Eier.'], erkl: 'Viel Ruhen kann auch heißen, dass Beschäftigung fehlt. Über Eier sagt das Diagramm nichts.', bild: M.huhn },
        A.berichtige,
      ] },
  ],
};
