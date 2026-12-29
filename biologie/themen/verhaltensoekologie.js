import { aussagen, begriffe, bild } from '../helfer.js';
import { hamilton } from '../generatoren.js';
const B = begriffe([
  ['proximate Ursache', 'unmittelbarer Auslöser eines Verhaltens'],
  ['ultimate Ursache', 'Vorteil eines Verhaltens für die Fitness'],
  ['sexuelle Selektion', 'Auslese durch Konkurrenz um Partner und durch Partnerwahl'],
  ['direkte Fitness', 'Fortpflanzungserfolg durch eigene Nachkommen'],
  ['indirekte Fitness', 'zusätzlicher Erfolg von Verwandten durch eigene Hilfe'],
  ['Altruismus', 'Verhalten, das anderen nützt und den Handelnden etwas kostet'],
  ['evolutionsstabile Strategie', 'Strategie, die sich nicht durch eine andere verdrängen lässt'],
  ['Hamilton-Regel', 'Helfen lohnt sich, wenn r mal B größer als C ist'],
]);
const A = aussagen([
  'Vollgeschwister teilen im Mittel die Hälfte ihrer Allele durch Abstammung.',
  'Das Pfauenrad ist ein Ergebnis intersexueller Selektion.',
  'Die Gesamtfitness umfasst direkte und indirekte Fitness.',
  'Ultimate Erklärungen fragen nach dem Fitnessvorteil.',
  'Reviere zu verteidigen kostet Energie.',
], [
  ['Tiere handeln zum Wohl ihrer Art.', 'Selektion wirkt vor allem über den Fortpflanzungserfolg von Individuen und ihren Verwandten.'],
  ['Tiere berechnen, ob sich Helfen lohnt.', 'Sie rechnen nicht. Verhaltensweisen, die im Mittel mehr Allelkopien hinterlassen, wurden häufiger.'],
  ['„Der Hahn kräht, weil morgens sein Testosteronspiegel hoch ist“ ist eine ultimate Erklärung.', 'Das ist proximat. Ultimat wäre: Er verteidigt sein Revier und hat dadurch mehr Nachkommen.'],
  ['Sexuelle Selektion erhöht immer die Überlebenschance.', 'Auffällige Merkmale können das Überleben erschweren und bringen trotzdem mehr Nachkommen.'],
]);
export default {
  einstieg: 'Ein Pfau schleppt anderthalb Meter Federn mit sich herum. Warum hat die Evolution das zugelassen?',
  abschnitte: [
    { titel: 'Ultimat gefragt: Wozu dient ein Verhalten?', teile: [
      '**Proximate** Ursachen erklären, wie Verhalten ausgelöst wird (Hormone, Nerven, Lernen). **Ultimate** erklären, welchen Vorteil es für die Fitness hat.',
    ] },
    { titel: 'Sexuelle Selektion', teile: [
      bild('pfau'),
      { art: 'tabelle', kopf: ['Form', 'Wer entscheidet', 'Beispiel'], zeilen: [['**intrasexuell**', 'Kampf unter gleichem Geschlecht', 'Hirschgeweih, See-Elefant'], ['**intersexuell**', 'Wahl durch das andere Geschlecht', 'Pfauenrad, Vogelgesang']] },
      'Meist wählt das Geschlecht, das mehr in die Jungen investiert. Die **Handicap-Hypothese**: Ein aufwendiges Merkmal ist ein ehrliches Signal, weil nur gesunde Tiere es sich leisten können.',
    ] },
    { titel: 'Kosten und Nutzen', teile: [
      'Ein Verhalten setzt sich durch, wenn der Nutzen für die Fitness die Kosten übersteigt. Ein Revier lohnt sich nur bei mittlerer Futtermenge: Bei zu wenig deckt es die Kosten nicht, bei Überfluss ist Verteidigung unnötig.',
      'Eine **evolutionsstabile Strategie** (ESS) kann von keiner anderen verdrängt werden, wenn die meisten ihr folgen. Beispiel **Falke und Taube**: Falken kämpfen bis zur Verletzung, Tauben drohen nur. Stabil ist meist eine Mischung.',
    ] },
    { titel: 'Altruismus', teile: [
      '**Direkte Fitness:** eigene Nachkommen. **Indirekte Fitness:** Nachkommen von Verwandten, denen man geholfen hat. Beides zusammen ist die **Gesamtfitness**.',
      { art: 'formel', tex: 'r \\cdot B > C', text: 'Hamilton-Regel: Helfen lohnt sich, wenn Verwandtschaft r mal Nutzen B größer ist als die Kosten C.' },
      { art: 'tabelle', kopf: ['Verwandte', 'r'], zeilen: [['eineiige Zwillinge', '1'], ['Eltern und Kind, Vollgeschwister', '0,5'], ['Halbgeschwister, Großeltern und Enkel, Onkel und Neffe', '0,25'], ['Cousins', '0,125']] },
      '**Reziproker Altruismus:** Hilfe unter Nichtverwandten, wenn sie später erwidert wird, zum Beispiel bei Vampirfledermäusen.',
      { art: 'modul', id: 'verwandt', titel: 'Hilft es den Genen?', text: 'Stelle Verwandtschaft, Nutzen und Kosten ein.' },
      { art: 'merke', text: 'Selbstloses Verhalten kann sich durchsetzen, wenn es Kopien der eigenen Allele fördert.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Tiere handeln zum Wohl ihrer Art.', richtig: 'Selektion wirkt vor allem über den Fortpflanzungserfolg von Individuen und ihren Verwandten.' },
      { art: 'irrtum', falsch: 'Tiere berechnen, ob sich Helfen lohnt.', richtig: 'Sie rechnen nicht. Verhaltensweisen, die im Mittel mehr Allelkopien hinterlassen, wurden häufiger.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Selbstloses Verhalten kann sich durchsetzen, wenn es Kopien der eigenen Allele fördert.'] }] },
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
        { art: 'sortieren', frage: 'Proximat oder ultimat?', gruppen: { proximat: ['Hormone lösen Balz aus', 'Gesang wird vom Vater gelernt'], ultimat: ['Gesang bringt mehr Partnerinnen', 'Warnruf rettet Verwandte'] } },
        { art: 'zuordnen', frage: 'Wie groß ist r?', paare: [['eineiige Zwillinge', '1'], ['Vollgeschwister', '0,5'], ['Halbgeschwister', '0,25'], ['Cousins', '0,125']] },
        { art: 'sortieren', frage: 'Intra- oder intersexuell?', gruppen: { intrasexuell: ['Kämpfe der Hirsche', 'Größe der See-Elefantenbullen'], intersexuell: ['Pfauenrad', 'Laube des Laubenvogels'] } },
        A.eine,
      ],
      mittel: [
        hamilton(1),
        { frage: 'Drohnen (Bienenmännchen) sind haploid. Wie groß ist die Verwandtschaft zwischen Vollschwestern bei Bienen?', richtig: '0,75', falsch: ['0,5', '0,25', '1'] },
        { frage: 'Verdünnungseffekt: Welchen Vorteil hat ein Fisch im großen Schwarm?', richtig: 'Die Wahrscheinlichkeit, selbst gefressen zu werden, sinkt.', falsch: ['Er findet immer mehr Futter.', 'Er wächst schneller.', 'Er wird unsichtbar.'] },
        A.mehrere,
      ],
      schwer: [
        hamilton(2),
        { art: 'offen', frage: 'Männliche Löwen, die ein Rudel übernehmen, töten oft die Jungen ihrer Vorgänger. Erkläre ultimat und nenne eine Gegenstrategie der Weibchen.', muster: 'Die Jungen sind mit dem neuen Männchen nicht verwandt. Säugende Weibchen sind nicht empfängnisbereit. Ohne Junge werden sie bald wieder fruchtbar, das Männchen kann in seiner kurzen Zeit im Rudel eigene Nachkommen zeugen. Weibchen verteidigen Junge gemeinsam oder paaren sich mit mehreren Männchen, sodass die Vaterschaft unklar bleibt. Der Befund beschreibt, er rechtfertigt nichts.' },
        A.berichtige,
      ] },
  ],
};
