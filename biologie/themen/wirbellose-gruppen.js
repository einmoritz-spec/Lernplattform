import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Du findest unter einem Stein ein graues Tier mit Panzer aus Platten und 14 Beinen. Zu welcher Gruppe gehört es?', richtig: 'Krebstiere', falsch: ['Insekten', 'Spinnentiere', 'Ringelwürmer'], erkl: 'Es ist eine Assel. Krebstiere haben mehr als acht Beine.' },
        { frage: 'Warum schätzen Gärtner Regenwürmer?', richtig: ['Sie lockern den Boden.', 'Ihr Kot düngt.', 'Ihre Gänge leiten Luft und Wasser.'], falsch: ['Sie fressen lebende Wurzeln und halten so den Boden frei.'] },
        { art: 'reihenfolge', frage: 'Wie fängt und frisst eine Kreuzspinne ihre Beute?', folge: ['Insekt verfängt sich im Netz', 'Spinne spürt die Schwingungen', 'Biss lähmt die Beute', 'Verdauungssaft löst das Innere auf', 'Spinne saugt den Brei auf'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Nach starkem Regen liegen viele Regenwürmer auf dem Weg. Scheint dann die Sonne, sterben sie. Erkläre das Sterben.', muster: 'Der Regenwurm atmet durch seine feuchte Haut. In der Sonne trocknet sie aus und kann keinen Sauerstoff mehr aufnehmen. Außerdem schädigt ihn das UV-Licht. Auf hartem Pflaster kann er sich nicht eingraben.' },
        { art: 'offen', frage: 'Ordne das Tier begründet zu: weicher Körper, keine Beine, zwei Kalkschalen, lebt im Wasser und filtert Nahrung.', muster: 'Es ist ein Weichtier, genauer eine Muschel. Der weiche, ungegliederte Körper und die Schale aus Kalk sprechen dafür. Ringelwürmer hätten Ringe, Krebstiere Beine und ein Außenskelett.' },
        A.berichtige,
      ] },
  ],
};
