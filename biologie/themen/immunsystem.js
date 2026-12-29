import { aussagen, begriffe, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die spezifische Abwehr beim ersten Kontakt.', folge: ['Fresszelle nimmt den Erreger auf', 'sie zeigt seine Antigene einer Helferzelle', 'Helferzelle aktiviert passende Lymphozyten', 'Plasmazellen bilden Antikörper', 'Antikörper verklumpen die Erreger', 'Gedächtniszellen bleiben zurück'] },
        { frage: 'Jemand verletzt sich an einem rostigen Nagel und weiß nicht, ob er gegen Tetanus geimpft ist. Warum bekommt er beide Impfungen?', richtig: 'Die passive schützt sofort, die aktive langfristig.', falsch: ['Doppelt wirkt immer besser.', 'Die passive tötet Bakterien, die aktive Viren.', 'Die aktive wirkt sofort.'] },
        { frage: 'Warum muss man sich jedes Jahr neu gegen Grippe impfen lassen?', richtig: 'Die Antigene der Grippeviren verändern sich schnell.', falsch: ['Die Antikörper werden im Winter kalt.', 'Grippe wird von Bakterien verursacht.', 'Man wird sonst resistent.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Kind hatte Windpocken und steckt sich nicht wieder an. Bei Schnupfen passiert das ständig. Erkläre.', muster: 'Nach den Windpocken bleiben Gedächtniszellen für genau dieses Virus, das sich kaum verändert. Schnupfen wird von über hundert verschiedenen Viren mit unterschiedlichen Antigenen ausgelöst. Die Gedächtniszellen gegen eines passen nicht zum nächsten.' },
        { art: 'offen', frage: 'Ein Freund meint: „Wenn alle anderen geimpft sind, brauche ich das nicht.“ Nimm Stellung.', muster: 'Kurzfristig wäre er durch die Herdenimmunität teilweise geschützt. Denken viele so, sinkt die Impfquote, und der Erreger breitet sich wieder aus. Menschen, die nicht geimpft werden können, sind dann gefährdet. Außerdem fehlt ihm selbst der Schutz, etwa auf Reisen. Gegen Tetanus hilft Herdenimmunität gar nicht, weil der Erreger aus dem Boden kommt.' },
        A.berichtige,
      ] },
  ],
};
