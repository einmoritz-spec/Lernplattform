import { aussagen, begriffe, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  akoerper: linien({ titel: 'Antikörper nach erstem und zweitem Kontakt', modell: true, x: 'Zeit in Tagen', y: 'Antikörpermenge (Einheiten)', reihen: [['gegen Erreger A', [[0, 0], [5, 1], [10, 10], [15, 15], [25, 8], [40, 4], [45, 60], [50, 100], [60, 80]]], ['gegen Erreger B', [[40, 0], [45, 1], [50, 10], [55, 15], [60, 12]]]] }),
};
const B = begriffe([
  ['Antigen', 'Merkmal auf der Oberfläche eines Erregers, das die Abwehr erkennt'],
  ['Antikörper', 'Protein, das genau zu einem Antigen passt und Erreger verklumpt'],
  ['Fresszellen', 'Abwehrzellen, die Fremdes aufnehmen und verdauen'],
  ['Gedächtniszellen', 'langlebige Abwehrzellen, die sich an einen Erreger erinnern'],
  ['Helferzellen', 'Abwehrzellen, die andere Abwehrzellen aktivieren'],
  ['Plasmazellen', 'Abwehrzellen, die Antikörper bilden'],
  ['Inkubationszeit', 'Zeit zwischen Ansteckung und ersten Beschwerden'],
  ['aktive Immunisierung', 'Impfung, nach der der Körper selbst Antikörper bildet'],
  ['passive Immunisierung', 'Gabe fertiger Antikörper'],
]);
const A = aussagen([
  'Viren brauchen Wirtszellen, um sich zu vermehren.',
  'Gedächtniszellen sorgen für eine schnelle zweite Abwehr.',
  'Antikörper wirken nur gegen ein bestimmtes Antigen.',
  'Eine aktive Impfung schützt erst nach einiger Zeit.',
  'HIV befällt Helferzellen.',
], [
  ['Fieber ist immer schädlich.', 'Mäßiges Fieber unterstützt die Abwehr. Gefährlich wird es, wenn es sehr hoch ist oder lange anhält.'],
  ['Bei der Impfung bekommt man ein Medikament gegen die Krankheit.', 'Bei der aktiven Impfung trainiert der Körper seine Abwehr, bevor er krank wird.'],
  ['Wer sich mit HIV ansteckt, hat sofort Aids.', 'Zwischen Infektion und Aids liegen ohne Behandlung meist Jahre. Mit Medikamenten kommt es nicht dazu.'],
  ['Küssen oder Händeschütteln überträgt HIV.', 'HIV wird über Blut, Sperma, Scheidenflüssigkeit und Muttermilch übertragen, nicht im Alltag.'],
]);
export default {
  einstieg: 'Jeden Tag versuchen Millionen Keime, in deinen Körper zu gelangen. Meist merkst du nichts davon.',
  abschnitte: [
    { titel: 'Erreger und Krankheit', teile: [
      { art: 'tabelle', kopf: ['Erreger', 'Bau', 'Beispiele'], zeilen: [['Viren', 'Erbgut in einer Hülle, keine Zelle, vermehren sich nur in Wirtszellen', 'Grippe, Masern, Corona, HIV'], ['Bakterien', 'Zellen ohne Zellkern', 'Scharlach, Wundstarrkrampf, Borreliose'], ['Pilze', 'Zellen mit Zellkern', 'Fußpilz']] },
      'Eine **Infektionskrankheit** verläuft in Abschnitten: **Ansteckung**, **Inkubationszeit** (noch keine Beschwerden), Ausbruch, meist Genesung.',
    ] },
    { titel: 'Drei Linien der Abwehr', teile: [
      { art: 'liste', nummern: true, punkte: ['**Barrieren:** Haut, Schleimhäute, Magensäure halten Keime fern.', '**Unspezifische Abwehr:** **Fresszellen** nehmen alles Fremde auf und verdauen es. Sie ist angeboren und sofort bereit.', '**Spezifische Abwehr:** **Lymphozyten** erkennen einen ganz bestimmten Erreger an seiner Oberfläche, den **Antigenen**. Beim ersten Kontakt dauert das mehrere Tage.'] },
      bild('antikoerper'),
      '**Helferzellen** schlagen Alarm. **Plasmazellen** bilden **Antikörper**, die genau zu einem Antigen passen und die Erreger verklumpen. **Killerzellen** zerstören befallene Körperzellen. **Gedächtniszellen** bleiben und reagieren beim nächsten Mal so schnell, dass man meist nicht krank wird. Man ist **immun**.',
      { art: 'merke', text: 'Antikörper passen zu ihrem Antigen wie ein Schlüssel zum Schloss. Gedächtniszellen machen immun.' },
    ] },
    { titel: 'Impfen', teile: [
      { art: 'modul', id: 'immunantwort', titel: 'Erster und zweiter Kontakt', text: 'Vergleiche den Verlauf mit und ohne Impfung.' },
      { art: 'tabelle', kopf: ['Impfung', 'Was gegeben wird', 'Schutz'], zeilen: [['aktive Immunisierung', 'abgeschwächte oder tote Erreger, Teile davon oder deren Bauanleitung', 'Körper bildet selbst Antikörper und Gedächtniszellen, wirkt nach ein bis zwei Wochen, hält lange'], ['passive Immunisierung', 'fertige Antikörper', 'wirkt sofort, aber nur Wochen bis wenige Monate']] },
      'Sind sehr viele geimpft, kann sich ein Erreger kaum ausbreiten. Diese **Herdenimmunität** schützt auch Menschen, die nicht geimpft werden können, zum Beispiel Neugeborene.',
    ] },
    { titel: 'Sexuell übertragbare Infektionen', teile: [
      '**HIV** befällt Helferzellen und schwächt die Abwehr, unbehandelt folgt **Aids**. Mit Medikamenten kann man heute lange leben und steckt bei wirksamer Behandlung niemanden an. **HPV** kann Krebs auslösen, dagegen gibt es eine Impfung für Mädchen und Jungen ab 9 Jahren. **Chlamydien** bleiben oft unbemerkt und können unfruchtbar machen. Kondome senken das Risiko stark.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Fieber ist immer schädlich.', richtig: 'Mäßiges Fieber unterstützt die Abwehr. Gefährlich wird es, wenn es sehr hoch ist oder lange anhält.' },
      { art: 'irrtum', falsch: 'Bei der Impfung bekommt man ein Medikament gegen die Krankheit.', richtig: 'Bei der aktiven Impfung trainiert der Körper seine Abwehr, bevor er krank wird.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Antikörper passen zu ihrem Antigen wie ein Schlüssel zum Schloss. Gedächtniszellen machen immun.'] }] },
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
        { art: 'zuordnen', frage: 'Welche Aufgabe hat die Abwehrzelle?', paare: [['Fresszelle', 'nimmt Erreger auf'], ['Plasmazelle', 'bildet Antikörper'], ['Killerzelle', 'zerstört befallene Zellen'], ['Gedächtniszelle', 'erinnert sich an den Erreger']] },
        { art: 'sortieren', frage: 'Aktive oder passive Immunisierung?', gruppen: { aktiv: ['Körper bildet selbst Antikörper', 'hält lange', 'vorbeugend'], passiv: ['fertige Antikörper', 'wirkt sofort', 'hält nur kurz'] } },
        { frage: 'Welche Krankheit wird von Viren verursacht?', richtig: 'Masern', falsch: ['Scharlach', 'Fußpilz', 'Wundstarrkrampf'] },
        { frage: 'Welche Zellen bilden Antikörper?', richtig: 'Plasmazellen', falsch: ['Fresszellen', 'Killerzellen', 'rote Blutkörperchen'], erkl: 'Plasmazellen geben passende Antikörper ab.' },
        { art: 'sortieren', frage: 'Zu welcher Abwehrlinie gehört es?', gruppen: { Barriere: ['Haut', 'Magensäure', 'Schleimhaut'], 'unspezifische Abwehr': ['Fresszelle'], 'spezifische Abwehr': ['Antikörper', 'Gedächtniszelle'] } },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Zeit zwischen Ansteckung und ersten Beschwerden heißt {Inkubationszeit}. Merkmale eines Erregers, die die Abwehr erkennt, heißen {Antigene}.', dazu: ['Antikörper', 'Herdenimmunität'] },
        { frage: 'Am Tag 0 und am Tag 40 gelangt Erreger A in den Körper. Wann entstehen mehr Antikörper gegen ihn?', richtig: 'nach dem zweiten Kontakt', falsch: ['nach dem ersten Kontakt', 'nach beiden gleich viele', 'nach keinem der beiden'], erkl: 'Die Kurve steigt nach Tag 40 bis 100 Einheiten, zuvor nur bis 15.', bild: M.akoerper },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die spezifische Abwehr beim ersten Kontakt.', folge: ['Fresszelle nimmt den Erreger auf', 'sie zeigt seine Antigene einer Helferzelle', 'Helferzelle aktiviert passende Lymphozyten', 'Plasmazellen bilden Antikörper', 'Antikörper verklumpen die Erreger', 'Gedächtniszellen bleiben zurück'] },
        { frage: 'Jemand verletzt sich an einem rostigen Nagel und weiß nicht, ob er gegen Tetanus geimpft ist. Warum bekommt er beide Impfungen?', richtig: 'Die passive schützt sofort, die aktive langfristig.', falsch: ['Doppelt wirkt immer besser.', 'Die passive tötet Bakterien, die aktive Viren.', 'Die aktive wirkt sofort.'] },
        { frage: 'Warum muss man sich jedes Jahr neu gegen Grippe impfen lassen?', richtig: 'Die Antigene der Grippeviren verändern sich schnell.', falsch: ['Die Antikörper werden im Winter kalt.', 'Grippe wird von Bakterien verursacht.', 'Man wird sonst resistent.'] },
        { frage: 'Ein Säugling bekommt mit der Muttermilch fertige Antikörper. Um welche Art von Schutz handelt es sich?', richtig: 'um einen passiven Schutz für kurze Zeit', falsch: ['um einen aktiven Schutz für viele Jahre', 'um einen passiven Schutz fürs ganze Leben', 'um einen aktiven Schutz für wenige Tage'], erkl: 'Das Kind bildet diese Antikörper nicht selbst, sie werden nach und nach abgebaut.' },
        { frage: 'Welche Maßnahmen verringern die Ansteckung mit Grippeviren?', richtig: ['gründliches Händewaschen', 'in die Armbeuge husten', 'sich impfen lassen'], falsch: ['ein Antibiotikum vorbeugend nehmen', 'Taschentücher mehrmals gemeinsam benutzen'], erkl: 'Antibiotika wirken nicht gegen Viren.' },
        { art: 'zuordnen', frage: 'Ordne jedem Beispiel den Begriff zu.', paare: [['Gabe fertiger Antikörper nach Schlangenbiss', 'passive Immunisierung'], ['Masernimpfung mit abgeschwächten Viren', 'aktive Immunisierung'], ['viele Geimpfte schützen ein Neugeborenes', 'Herdenimmunität']] },
        { frage: 'Erreger B kommt am Tag 40 zum ersten Mal. Warum steigt seine Kurve so schwach wie anfangs die von A?', richtig: 'Für B gibt es noch keine Gedächtniszellen.', falsch: ['Für B reichen die Antikörper gegen A aus.', 'Die Abwehr ist nach Erreger A verbraucht.', 'Erreger B hat gar keine Antigene an sich.'], erkl: 'Gedächtniszellen gegen A helfen nur gegen A.', bild: M.akoerper },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Kind hatte Windpocken und steckt sich nicht wieder an. Bei Schnupfen passiert das ständig. Erkläre.', muster: 'Nach den Windpocken bleiben Gedächtniszellen für genau dieses Virus, das sich kaum verändert. Schnupfen wird von über hundert verschiedenen Viren mit unterschiedlichen Antigenen ausgelöst. Die Gedächtniszellen gegen eines passen nicht zum nächsten.' },
        { art: 'offen', frage: 'Ein Freund meint: „Wenn alle anderen geimpft sind, brauche ich das nicht.“ Nimm Stellung.', muster: 'Kurzfristig wäre er durch die Herdenimmunität teilweise geschützt. Denken viele so, sinkt die Impfquote, und der Erreger breitet sich wieder aus. Menschen, die nicht geimpft werden können, sind dann gefährdet. Außerdem fehlt ihm selbst der Schutz, etwa auf Reisen. Gegen Tetanus hilft Herdenimmunität gar nicht, weil der Erreger aus dem Boden kommt.' },
        { frage: 'Bei einer HIV-Infektion ohne Behandlung sinkt die Zahl der Helferzellen. Warum werden auch harmlose Keime gefährlich?', richtig: 'Die anderen Abwehrzellen werden kaum noch aktiviert.', falsch: ['Die roten Blutkörperchen transportieren kein HIV mehr.', 'Die Haut verliert dadurch sofort jede Schutzwirkung.', 'Die harmlosen Keime verwandeln sich dadurch in Viren.'], erkl: 'Helferzellen geben das Signal für Plasmazellen und Killerzellen.' },
        { frage: 'Ein geimpftes Kind hat Kontakt mit dem echten Erreger. Warum bemerkt es davon meist nichts?', richtig: 'Gedächtniszellen starten sehr schnell die Abwehr.', falsch: ['Die Impfstoffe töten den Erreger noch nach Jahren.', 'Der Erreger kann in geimpfte Körper nicht eindringen.', 'Die Fresszellen sind nach der Impfung verschwunden.'], erkl: 'Die Impfung verhindert nicht das Eindringen, sie beschleunigt die Abwehr.' },
        { art: 'offen', frage: 'Eine Impfung wirkt erst nach ein bis zwei Wochen. Jemand steckt sich drei Tage danach an und wird krank. Hat die Impfung versagt?', muster: 'Nicht unbedingt. In drei Tagen hat der Körper noch nicht genug Antikörper und Gedächtniszellen gebildet. Die Ansteckung traf also vor dem Aufbau des Schutzes ein. Ein Urteil über die Wirkung ist erst später möglich.', punkte: ['Aufbau des Schutzes braucht Zeit', 'Ansteckung zu früh', 'kein Beweis für Versagen'] },
        { frage: 'Welche Aussagen werden durch die Kurven gestützt?', richtig: ['Die zweite Abwehr gegen A ist schneller und stärker.', 'Die Abwehr unterscheidet zwischen A und B.'], falsch: ['Nach Tag 15 bleibt die Antikörpermenge gleich hoch.', 'Die erste Abwehr wirkt schon am ersten Tag voll.', 'Antikörper gegen A schützen auch gegen B.'], erkl: 'Die Menge sinkt nach dem ersten Kontakt wieder, die Gedächtniszellen bleiben aber erhalten.', bild: M.akoerper },
        A.berichtige,
      ] },
  ],
};
