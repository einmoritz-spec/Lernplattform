import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { tabelle } from '../diagramm.js';
const M = {
  laub: tabelle({ titel: 'Vier Funde aus der Laubstreu', modell: true, kopf: ['Tier', 'Beine', 'Fühlerpaare', 'Körper'], zeilen: [['A', '8', '0', '2 Teile'], ['B', '14', '2', 'viele Teile'], ['C', '6', '1', '3 Teile'], ['D', '0', '0', 'viele Ringe']] }),
};
const B = begriffe([
  ['Wirbellose', 'Tiere ohne Wirbelsäule'],
  ['Gliederfüßer', 'Tiere mit Außenskelett und gegliederten Beinen'],
  ['Ringelwürmer', 'Tiere mit langem Körper aus vielen gleichen Ringen'],
  ['Weichtiere', 'Tiere mit weichem Körper, oft mit Kalkschale'],
  ['Krebstiere', 'Gliederfüßer mit zwei Fühlerpaaren, meist mit Kiemen'],
  ['Spinnentiere', 'Gliederfüßer mit acht Beinen und ohne Fühler'],
  ['Raspelzunge', 'raue Zunge der Schnecken zum Abschaben von Nahrung'],
]);
const A = aussagen([
  'Spinnen haben acht Beine.',
  'Die Kellerassel gehört zu den Krebstieren.',
  'Tintenfische sind Weichtiere.',
  'Regenwürmer atmen durch die Haut.',
  'Insekten, Spinnen und Krebstiere haben ein Außenskelett.',
], [
  ['Aus einem zerschnittenen Regenwurm werden zwei Würmer.', 'Höchstens der vordere Teil kann überleben. Der hintere stirbt.'],
  ['Der Tintenfisch ist ein Fisch.', 'Er hat keine Wirbelsäule und gehört zu den Weichtieren.'],
  ['Zecken sind Insekten.', 'Erwachsene Zecken haben acht Beine und gehören zu den Spinnentieren.'],
  ['Schnecken haben ein Skelett aus Knochen im Gehäuse.', 'Ihr Körper ist weich, das Gehäuse besteht aus Kalk.'],
]);
export default {
  einstieg: 'Über 95 Prozent aller Tierarten haben keine Wirbelsäule. Wer die Merkmale kennt, kann sie ordnen.',
  abschnitte: [
    { titel: 'Der Überblick', teile: [
      { art: 'tabelle', kopf: ['Gruppe', 'Merkmale', 'Beispiele'], zeilen: [['Ringelwürmer', 'langer Körper aus vielen gleichen Ringen, keine Beine', 'Regenwurm, Wattwurm'], ['Insekten', 'Kopf, Brust, Hinterleib; 6 Beine; meist Flügel', 'Biene, Käfer'], ['Spinnentiere', 'Kopfbrust und Hinterleib; 8 Beine; keine Fühler', 'Kreuzspinne, Zecke'], ['Krebstiere', 'zwei Paar Fühler; meist 10 oder mehr Beine; Kiemen', 'Krabbe, Assel, Wasserfloh'], ['Weichtiere', 'weicher, ungegliederter Körper, oft Schale aus Kalk', 'Schnecke, Muschel, Tintenfisch']] },
      'Insekten, Spinnentiere und Krebstiere haben alle ein Außenskelett und gegliederte Beine. Zusammen heißen sie **Gliederfüßer**.',
    ] },
    { titel: 'Der Regenwurm', teile: [
      bild('regenwurm'),
      'Er zieht Laub in seine Röhren, frisst es mit Erde und scheidet nährstoffreichen Kot aus. So lockert, durchlüftet und düngt er den Boden. Er atmet durch die feuchte Haut. In der Sonne trocknet sie aus, dann erstickt er. Unter der Haut liegen **Ringmuskeln** und **Längsmuskeln**, mit ihnen kriecht er. Borsten geben Halt.',
    ] },
    { titel: 'Spinnen', teile: [
      bild('spinne', 'Webspinne'),
      'Viele Spinnen fangen Beute im Netz, lähmen sie mit Gift und lösen sie mit Verdauungssaft auf. Danach saugen sie den Brei auf. Weil sie viele Insekten fressen, sind sie wichtig für das Gleichgewicht in der Natur.',
    ] },
    { titel: 'Schnecken', teile: [
      bild('schnecke'),
      'Landschnecken gleiten auf einer Schleimspur. Mit der **Raspelzunge** schaben sie Pflanzenteile ab. Bei Trockenheit ziehen sie sich in ihr Gehäuse zurück.',
      { art: 'merke', text: 'Beine zählen hilft: 6 Beine Insekt, 8 Beine Spinnentier, 10 oder mehr Beine Krebstier.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Aus einem zerschnittenen Regenwurm werden zwei Würmer.', richtig: 'Höchstens der vordere Teil kann überleben. Der hintere stirbt.' },
      { art: 'irrtum', falsch: 'Der Tintenfisch ist ein Fisch.', richtig: 'Er hat keine Wirbelsäule und gehört zu den Weichtieren.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Beine zählen hilft: 6 Beine Insekt, 8 Beine Spinnentier, 10 oder mehr Beine Krebstier.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('spinne', 4),
        besch('schnecke', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('spinne'),
        besch('schnecke'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('spinne', 9, 3),
        besch('schnecke', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Zu welcher Gruppe gehört das Tier?', paare: [['Regenwurm', 'Ringelwürmer'], ['Kreuzspinne', 'Spinnentiere'], ['Strandkrabbe', 'Krebstiere'], ['Miesmuschel', 'Weichtiere'], ['Maikäfer', 'Insekten']] },
        { frage: 'Welches Tier hat acht Beine?', richtig: 'Zecke', falsch: ['Ameise', 'Assel', 'Marienkäfer'] },
        { art: 'sortieren', frage: 'Gliederfüßer oder nicht?', gruppen: { 'Gliederfüßer': ['Wespe', 'Wasserfloh', 'Kreuzspinne'], 'kein Gliederfüßer': ['Regenwurm', 'Weinbergschnecke', 'Miesmuschel'] } },
        { frage: 'Zu welcher Gruppe gehört die Weinbergschnecke?', richtig: 'zu den Weichtieren', falsch: ['zu den Ringelwürmern', 'zu den Krebstieren', 'zu den Spinnentieren'], erkl: 'Sie hat einen weichen, ungegliederten Körper und ein Gehäuse aus Kalk.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Spinnentiere haben {acht} Beine. Ihr Körper besteht aus {Kopfbrust} und Hinterleib. {Fühler} haben sie nicht.', dazu: ['sechs', 'Kiemen'] },
        { frage: 'Welche Tiere gehören zu den Gliederfüßern?', richtig: ['Hummel', 'Flusskrebs', 'Zecke'], falsch: ['Wattwurm', 'Tintenfisch'], erkl: 'Gliederfüßer haben ein Außenskelett und gegliederte Beine.' },
        { frage: 'Welches Tier in der Tabelle ist ein Insekt?', richtig: 'Tier C', falsch: ['Tier A', 'Tier B', 'Tier D'], erkl: 'Sechs Beine, ein Fühlerpaar und drei Körperteile kennzeichnen Insekten.', bild: M.laub },
        A.eine,
      ],
      mittel: [
        { frage: 'Du findest unter einem Stein ein graues Tier mit Panzer aus Platten und 14 Beinen. Zu welcher Gruppe gehört es?', richtig: 'Krebstiere', falsch: ['Insekten', 'Spinnentiere', 'Ringelwürmer'], erkl: 'Es ist eine Assel. Krebstiere haben mehr als acht Beine.' },
        { frage: 'Warum schätzen Gärtner Regenwürmer?', richtig: ['Sie lockern den Boden.', 'Ihr Kot düngt.', 'Ihre Gänge leiten Luft und Wasser.'], falsch: ['Sie fressen lebende Wurzeln und halten so den Boden frei.'] },
        { art: 'reihenfolge', frage: 'Wie fängt und frisst eine Kreuzspinne ihre Beute?', folge: ['Insekt verfängt sich im Netz', 'Spinne spürt die Schwingungen', 'Biss lähmt die Beute', 'Verdauungssaft löst das Innere auf', 'Spinne saugt den Brei auf'] },
        { frage: 'Ein Tier hat einen langen Körper aus vielen gleichen Ringen, Borsten und keine Beine. Wohin gehört es?', richtig: 'zu den Ringelwürmern', falsch: ['zu den Weichtieren', 'zu den Krebstieren', 'zu den Insekten'], erkl: 'Viele gleiche Ringe ohne Beine sind das Kennzeichen der Ringelwürmer.' },
        { art: 'zuordnen', frage: 'Welches Merkmal hilft welchem Tier?', paare: [['Regenwurm', 'Borsten geben Halt beim Kriechen'], ['Weinbergschnecke', 'Raspelzunge schabt Pflanzen ab'], ['Kreuzspinne', 'Netz hält die Beute fest'], ['Flusskrebs', 'Kiemen nehmen Sauerstoff auf']] },
        { frage: 'Eine Landschnecke überlebt einen trockenen Sommer. Welche Eigenschaften helfen ihr dabei?', richtig: ['Sie zieht sich in ihr Gehäuse zurück.', 'Sie ist vor allem in feuchten Nächten unterwegs.'], falsch: ['Sie hat acht Beine zum schnellen Laufen.', 'Sie atmet durch Tracheen wie ein Käfer.', 'Sie wirft beim Austrocknen ihr Gehäuse ab.'], erkl: 'Das Gehäuse und die Aktivität bei Feuchtigkeit verringern den Wasserverlust.' },
        { art: 'zuordnen', frage: 'Ordne jedem Fund die passende Art zu.', paare: [['Tier A', 'Wolfspinne'], ['Tier B', 'Kellerassel'], ['Tier C', 'Laufkäfer'], ['Tier D', 'Regenwurm']], bild: M.laub },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Nach starkem Regen liegen viele Regenwürmer auf dem Weg. Scheint dann die Sonne, sterben sie. Erkläre das Sterben.', muster: 'Der Regenwurm atmet durch seine feuchte Haut. In der Sonne trocknet sie aus und kann keinen Sauerstoff mehr aufnehmen. Außerdem schädigt ihn das UV-Licht. Auf hartem Pflaster kann er sich nicht eingraben.' },
        { art: 'offen', frage: 'Ordne das Tier begründet zu: weicher Körper, keine Beine, zwei Kalkschalen, lebt im Wasser und filtert Nahrung.', muster: 'Es ist ein Weichtier, genauer eine Muschel. Der weiche, ungegliederte Körper und die Schale aus Kalk sprechen dafür. Ringelwürmer hätten Ringe, Krebstiere Beine und ein Außenskelett.' },
        { frage: 'Ein Tier hat ein Außenskelett, zwei Paar Fühler und Kiemen, lebt aber an Land im feuchten Keller. Warum braucht es die Feuchtigkeit?', richtig: 'Seine Atmungsorgane müssen feucht bleiben.', falsch: ['Seine Tracheen müssen mit Wasser gefüllt sein.', 'Sein Außenskelett löst sich sonst vom Körper.', 'Seine Fühler nehmen sonst keine Nahrung auf.'], erkl: 'Es ist eine Assel, ein Krebstier. Kiemenartige Organe nehmen nur feucht Sauerstoff auf.' },
        { frage: 'Ein Forscher findet ein Fossil mit Außenskelett, gegliederten Beinen und acht Laufbeinen ohne Fühler. Welche Einordnung ist am besten begründet?', richtig: 'Spinnentier, denn Beinzahl und fehlende Fühler passen.', falsch: ['Krebstier, denn jedes Außenskelett zeigt einen Krebs.', 'Insekt, denn alle Gliederfüßer sind zugleich Insekten.', 'Ringelwurm, denn der Körper ist in Teile gegliedert.'], erkl: 'Das Außenskelett zeigt nur Gliederfüßer an, erst Beinzahl und Fühler trennen die Gruppen.' },
        { art: 'offen', frage: 'Tintenfische bewegen sich schnell und lernen gut, Miesmuscheln sitzen fest. Warum ordnet man beide trotzdem den Weichtieren zu?', muster: 'Für die Einteilung zählt der gemeinsame Bauplan, nicht die Lebensweise. Beide haben einen weichen, ungegliederten Körper ohne Wirbelsäule und gehen auf gemeinsame Vorfahren zurück. Verschiedene Lebensweisen haben zu verschiedenen Formen geführt.', punkte: ['Bauplan zählt, nicht Lebensweise', 'weicher ungegliederter Körper', 'Anpassung an verschiedene Lebensweisen'] },
        { frage: 'Welche Schlüsse sind durch die Tabelle gedeckt?', richtig: ['Die Tiere A, B und C sind vermutlich Gliederfüßer.', 'Die Beinzahl allein trennt die vier Funde voneinander.'], falsch: ['Tier B ist ein Insekt mit besonders vielen Beinen.', 'Tier D ist ein Weichtier, weil ihm Beine fehlen.', 'Tier A hat mindestens ein Paar Fühler.'], erkl: 'Ringe sprechen bei Tier D für einen Ringelwurm, und die vier Beinzahlen sind alle verschieden.', bild: M.laub },
        A.berichtige,
      ] },
  ],
};
