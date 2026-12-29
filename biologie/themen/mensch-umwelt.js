import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
  ['Treibhauseffekt', 'Erwärmung, weil Gase Wärmestrahlung zurückhalten'],
  ['anthropogen', 'vom Menschen verursacht'],
  ['Eutrophierung', 'Überdüngung eines Gewässers mit Mineralstoffen'],
  ['endokriner Disruptor', 'Stoff, der wie ein Hormon wirkt oder Hormone stört'],
  ['Bioakkumulation', 'Anreicherung schwer abbaubarer Stoffe in Lebewesen'],
  ['Biodiversität', 'Vielfalt der Gene, Arten und Ökosysteme'],
  ['Nachhaltigkeit', 'Nutzung, die auch kommenden Generationen genug lässt'],
]);
const A = aussagen([
  'Ohne natürlichen Treibhauseffekt wäre die Erde im Mittel vereist.',
  'Methan wirkt je Kilogramm stärker als Kohlenstoffdioxid.',
  'Phosphat begrenzt in vielen Seen das Algenwachstum.',
  'Fettlösliche Gifte reichern sich in Endkonsumenten an.',
  'Moore speichern große Mengen Kohlenstoff.',
], [
  ['Das Ozonloch verursacht den Treibhauseffekt.', 'Das sind zwei Vorgänge. Das Ozonloch lässt mehr UV-Strahlung durch, der Treibhauseffekt hält Wärmestrahlung zurück.'],
  ['Der Treibhauseffekt ist grundsätzlich schlecht.', 'Der natürliche ermöglicht unser Leben. Problematisch ist die schnelle Verstärkung durch den Menschen.'],
  ['In einem überdüngten See sterben Fische, weil Algen giftigen Sauerstoff abgeben.', 'Sie ersticken, weil der Abbau der Algen Sauerstoff verbraucht.'],
  ['Schmelzendes Meereis lässt den Meeresspiegel stark steigen.', 'Es schwimmt bereits. Den Anstieg bewirken schmelzendes Landeis und die Ausdehnung wärmeren Wassers.'],
]);
export default {
  einstieg: 'In einer Tonne Luft stecken heute über 50 Prozent mehr Kohlenstoffdioxidteilchen als um 1750.',
  abschnitte: [
    { titel: 'Der Treibhauseffekt', teile: [
      { art: 'liste', nummern: true, punkte: ['Kurzwelliges Sonnenlicht gelangt durch die Atmosphäre und erwärmt den Boden.', 'Der Boden strahlt langwellige **Wärmestrahlung** ab.', '**Treibhausgase** (Wasserdampf, Kohlenstoffdioxid, Methan, Lachgas) absorbieren sie und strahlen einen Teil zurück.'] },
      'Der **natürliche** Effekt hebt die mittlere Temperatur von etwa −18 °C auf rund +15 °C. Der **anthropogene** kommt durch uns dazu.',
      { art: 'tabelle', kopf: ['Gas', 'Quellen durch Menschen', 'Wirkung je Kilogramm über 100 Jahre'], zeilen: [['Kohlenstoffdioxid', 'Kohle, Öl, Gas, Entwaldung', '1'], ['Methan', 'Rinder, Reisfelder, Erdgaslecks, Deponien', 'etwa 27 bis 30'], ['Lachgas', 'Stickstoffdünger', 'etwa 270']] },
      'Folgen für Lebewesen: Arten wandern nach Norden und in die Höhe, Blüte und Bestäuber passen zeitlich schlechter zusammen, Korallen bleichen aus.',
    ] },
    { titel: 'Eutrophierung (erhöhtes Niveau)', teile: [
      { art: 'liste', nummern: true, punkte: ['Phosphat und Nitrat gelangen aus Dünger und Abwasser in den See.', 'Algen vermehren sich stark, tiefere Pflanzen erhalten kein Licht.', 'Tote Algen sinken ab, Destruenten verbrauchen beim Abbau Sauerstoff.', 'In der Tiefe fehlt Sauerstoff, Fische sterben.', '**Faulgase** wie Schwefelwasserstoff und Methan entstehen, aus dem Schlamm löst sich weiteres Phosphat.'] },
      'Der See kann „umkippen“.',
    ] },
    { titel: 'Stoffe, die wie Hormone wirken (erhöhtes Niveau)', teile: [
      '**Endokrine Disruptoren** wie Bisphenol A oder der Wirkstoff der Antibabypille (Ethinylestradiol) im Abwasser binden an Hormonrezeptoren. Bei Fischen unterhalb von Kläranlagen fand man Männchen mit weiblichen Merkmalen. TBT aus Schiffsanstrichen vermännlichte Meeresschnecken und ist verboten.',
      '**Bioakkumulation:** Schwer abbaubare, fettlösliche Stoffe reichern sich entlang der Nahrungskette an.',
    ] },
    { titel: 'Warum Vielfalt zählt', teile: [
      'Biodiversität umfasst die Vielfalt der **Gene**, der **Arten** und der **Ökosysteme**. Sie sichert Bestäubung, sauberes Wasser, fruchtbare Böden und Medikamente.',
      { art: 'merke', text: 'Nachhaltig handelt, wer nur so viel nutzt, wie nachwächst oder sich erneuern kann.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Das Ozonloch verursacht den Treibhauseffekt.', richtig: 'Das sind zwei Vorgänge. Das Ozonloch lässt mehr UV-Strahlung durch, der Treibhauseffekt hält Wärmestrahlung zurück.' },
      { art: 'irrtum', falsch: 'Der Treibhauseffekt ist grundsätzlich schlecht.', richtig: 'Der natürliche ermöglicht unser Leben. Problematisch ist die schnelle Verstärkung durch den Menschen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Nachhaltig handelt, wer nur so viel nutzt, wie nachwächst oder sich erneuern kann.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne die Eutrophierung.', folge: ['Dünger gelangt in den See', 'Algen vermehren sich stark', 'Algen sterben ab', 'Destruenten verbrauchen Sauerstoff', 'Fische ersticken'] },
        { art: 'zuordnen', frage: 'Welche Quelle gehört zum Gas?', paare: [['Kohlenstoffdioxid', 'Kohle verbrennen'], ['Methan', 'Rinderhaltung'], ['Lachgas', 'Stickstoffdünger']] },
        { art: 'sortieren', frage: 'Welche Ebene der Biodiversität?', gruppen: { Gene: ['viele Apfelsorten'], Arten: ['60 Pflanzenarten auf einer Wiese'], 'Ökosysteme': ['Moor, Wald und Wiese in einer Region'] } },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Wasser enthält 0,00005 mg/kg eines Gifts. Bis zum Fischadler reichert es sich 500 000-fach an. Wie viel mg je kg enthält er?', wert: 25, einheit: 'mg/kg', tol: 0.004, weg: ['0,00005 · 500 000 = 25 mg/kg'] },
        { frage: 'Warum hilft es einem überdüngten See, Luft in die Tiefe zu pumpen?', richtig: 'Destruenten erhalten Sauerstoff, Phosphat bleibt eher im Schlamm.', falsch: ['Algen wachsen schneller.', 'Phosphat verdunstet dann.', 'Fische brauchen keinen Sauerstoff mehr.'] },
        { frage: 'Warum genügen winzige Mengen hormonartiger Stoffe für eine Wirkung?', richtig: 'Hormone wirken über Signalverstärkung schon in kleinsten Mengen.', falsch: ['Sie sind besonders schwer.', 'Sie enthalten viel Energie.', 'Sie verändern den genetischen Code.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein trockengelegtes Moor soll wieder vernässt werden, ein Landwirt ist dagegen. Wäge ab und nenne einen Ausgleich.', muster: 'Im trockenen Moor wird Torf unter Sauerstoff zersetzt, viel Kohlenstoffdioxid entweicht. Vernässung stoppt das, bietet seltenen Arten Raum und hält Wasser zurück. Dem Landwirt geht Acker- oder Weidefläche verloren. Möglich sind Entschädigung oder nasse Landwirtschaft, etwa mit Schilf oder Wasserbüffeln. Anfangs kann mehr Methan entstehen, langfristig überwiegt der Nutzen.', punkte: ['Klima', 'Artenschutz', 'wirtschaftliche Folgen', 'Ausgleich'] },
        { art: 'offen', frage: 'Auf einem Maisfeld steigt der Ertrag durch viel Gülle, im Nachbarsee sinkt der Sauerstoff. Stelle den Zusammenhang her und schlage zwei Maßnahmen vor.', muster: 'Nicht genutztes Nitrat und Phosphat werden ausgewaschen und gelangen in den See. Dort folgt Eutrophierung mit Sauerstoffmangel. Maßnahmen: Düngen nur nach Bedarf und zur passenden Zeit, bewachsene Uferstreifen, Zwischenfrüchte, begrenzte Tierzahl je Fläche.' },
        A.berichtige,
      ] },
  ],
};
