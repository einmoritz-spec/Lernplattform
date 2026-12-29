import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  see: linien({ titel: 'Sauerstoffgehalt zweier Seen im Spätsommer', modell: true, x: 'Wassertiefe in m', y: 'Sauerstoff in mg/l', reihen: [['See A', [[0, 9], [4, 9], [8, 8], [12, 8], [16, 7]]], ['See B', [[0, 12], [4, 8], [8, 2], [12, 0.5], [16, 0]]]] }),
  gift: tabelle({ titel: 'Schadstoffgehalt in einer Nahrungskette', modell: true, kopf: ['Glied', 'mg je kg', 'Fettanteil'], zeilen: [['Wasser', '0,000002', 'keiner'], ['Plankton', '0,002', 'gering'], ['Kleinfische', '0,02', 'mittel'], ['Raubfische', '0,2', 'mittel'], ['Seevögel', '4', 'hoch']] }),
};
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
      { art: 'bild', ...S.treibhaus, unterschrift: 'Warum sich die Erde erwärmt' },
      { art: 'liste', nummern: true, punkte: ['Kurzwelliges Sonnenlicht gelangt durch die Atmosphäre und erwärmt den Boden.', 'Der Boden strahlt langwellige **Wärmestrahlung** ab.', '**Treibhausgase** (Wasserdampf, Kohlenstoffdioxid, Methan, Lachgas) absorbieren sie und strahlen einen Teil zurück.'] },
      'Der **natürliche** Effekt hebt die mittlere Temperatur von etwa −18 °C auf rund +15 °C. Der **anthropogene** kommt durch uns dazu.',
      { art: 'tabelle', kopf: ['Gas', 'Quellen durch Menschen', 'Wirkung je Kilogramm über 100 Jahre'], zeilen: [['Kohlenstoffdioxid', 'Kohle, Öl, Gas, Entwaldung', '1'], ['Methan', 'Rinder, Reisfelder, Erdgaslecks, Deponien', 'etwa 27 bis 30'], ['Lachgas', 'Stickstoffdünger', 'etwa 270']] },
      'Folgen für Lebewesen: Arten wandern nach Norden und in die Höhe, Blüte und Bestäuber passen zeitlich schlechter zusammen, Korallen bleichen aus.',
    ] },
    { titel: 'Eutrophierung (erhöhtes Niveau)', teile: [
      { art: 'bild', ...S.eutrophierung, unterschrift: 'Vom Nährstoffeintrag zum Sauerstoffmangel' },
      bild('algen', 'Dichter grüner Bewuchs auf einem nährstoffreichen Gewässer'),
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
        { frage: 'Welches Gas entsteht vor allem im Magen von Rindern und ist ein Treibhausgas?', richtig: 'Methan', falsch: ['Lachgas', 'Sauerstoff', 'Stickstoff'], erkl: 'Mikroorganismen im Pansen bilden beim Abbau der Nahrung Methan.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Reichert sich ein fettlöslicher Stoff entlang der Nahrungskette an, spricht man von {Bioakkumulation}. Die Überdüngung eines Gewässers heißt {Eutrophierung}.', dazu: ['Nitrifikation', 'Sukzession'] },
        { frage: 'Was ist nachhaltiges Handeln?', richtig: ['Nur so viel Holz schlagen, wie nachwächst.', 'Fischbestände so nutzen, dass sie sich erholen können.', 'Nährstoffe aus Abwasser zurückgewinnen.'], falsch: ['Ein Moor abtorfen, bis der Torf verbraucht ist.', 'Grundwasser schneller fördern, als es neu entsteht.'], erkl: 'Nachhaltig ist eine Nutzung, die sich dauerhaft fortsetzen lässt und kommenden Generationen genug lässt.' },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Wasser enthält 0,00005 mg/kg eines Gifts. Bis zum Fischadler reichert es sich 500 000-fach an. Wie viel mg je kg enthält er?', wert: 25, einheit: 'mg/kg', tol: 0.004, weg: ['0,00005 · 500 000 = 25 mg/kg'] },
        { frage: 'Warum hilft es einem überdüngten See, Luft in die Tiefe zu pumpen?', richtig: 'Destruenten erhalten Sauerstoff, Phosphat bleibt eher im Schlamm.', falsch: ['Algen wachsen schneller.', 'Phosphat verdunstet dann.', 'Fische brauchen keinen Sauerstoff mehr.'] },
        { frage: 'Warum genügen winzige Mengen hormonartiger Stoffe für eine Wirkung?', richtig: 'Hormone wirken über Signalverstärkung schon in kleinsten Mengen.', falsch: ['Sie sind besonders schwer.', 'Sie enthalten viel Energie.', 'Sie verändern den genetischen Code.'] },
        { frage: 'Ein Bach unterhalb einer Kläranlage enthält wenig Phosphat, aber Spuren eines Hormonwirkstoffs. Welche Folge ist am ehesten zu erwarten?', richtig: 'männliche Fische mit weiblichen Merkmalen', falsch: ['starke Algenblüte mit Sauerstoffmangel', 'Bildung von Faulgasen im ganzen Bach', 'Verschwinden aller Wasserpflanzen'], erkl: 'Endokrine Disruptoren wirken auf Hormonrezeptoren. Eine Algenblüte entsteht durch Nährstoffüberschuss.' },
        { art: 'zahl', frage: 'Die CO₂-Konzentration stieg von 280 auf 420 ppm. Um wie viel Prozent hat sie zugenommen?', wert: 50, einheit: '%', tol: 0.01, weg: ['Zunahme: 420 − 280 = 140 ppm', '140 : 280 = 0,5, also 50 %'] },
        { art: 'sortieren', frage: 'Ordne die Folgen dem Vorgang zu.', gruppen: { Klimawandel: ['Arten wandern in höhere Lagen', 'Korallen bleichen aus', 'der Meeresspiegel steigt'], Eutrophierung: ['Algenblüte im Dorfteich', 'Sauerstoffmangel am Seegrund'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein trockengelegtes Moor soll wieder vernässt werden, ein Landwirt ist dagegen. Wäge ab und nenne einen Ausgleich.', muster: 'Im trockenen Moor wird Torf unter Sauerstoff zersetzt, viel Kohlenstoffdioxid entweicht. Vernässung stoppt das, bietet seltenen Arten Raum und hält Wasser zurück. Dem Landwirt geht Acker- oder Weidefläche verloren. Möglich sind Entschädigung oder nasse Landwirtschaft, etwa mit Schilf oder Wasserbüffeln. Anfangs kann mehr Methan entstehen, langfristig überwiegt der Nutzen.', punkte: ['Klima', 'Artenschutz', 'wirtschaftliche Folgen', 'Ausgleich'] },
        { art: 'offen', frage: 'Auf einem Maisfeld steigt der Ertrag durch viel Gülle, im Nachbarsee sinkt der Sauerstoff. Stelle den Zusammenhang her und schlage zwei Maßnahmen vor.', muster: 'Nicht genutztes Nitrat und Phosphat werden ausgewaschen und gelangen in den See. Dort folgt Eutrophierung mit Sauerstoffmangel. Maßnahmen: Düngen nur nach Bedarf und zur passenden Zeit, bewachsene Uferstreifen, Zwischenfrüchte, begrenzte Tierzahl je Fläche.' },
        { frage: 'Eine Gemeinde setzt in einen trüben See viele Raubfische ein. Welche Kette erklärt eine mögliche Klärung?', richtig: 'Weniger Friedfische, mehr Wasserflöhe, weniger Algen.', falsch: ['Mehr Friedfische, weniger Wasserflöhe, weniger Algen.', 'Weniger Friedfische, weniger Wasserflöhe, mehr Algen.', 'Mehr Friedfische, mehr Wasserflöhe, mehr Phosphat.'], erkl: 'Raubfische fressen Friedfische, die sonst Wasserflöhe jagen. Mehr Wasserflöhe filtern mehr Algen aus dem Wasser.' },
        { frage: 'Forschende finden in Gewässern mit mehr Pestiziden weniger Frösche. Was braucht es, um eine Ursache zu belegen?', richtig: 'Versuche, bei denen sich nur die Pestizidmenge unterscheidet.', falsch: ['Zählungen in einem einzigen Gewässer an einem einzigen Tag.', 'Eine Befragung, ob Anwohner Pestizide für schädlich halten.', 'Versuche, bei denen Pestizid und Temperatur zugleich steigen.'], erkl: 'Ein gemeinsames Auftreten kann andere Ursachen haben. Kontrollierte Ansätze prüfen den Einfluss eines Faktors.' },
        { art: 'offen', frage: 'Die Erwärmung lässt Bäume früher austreiben. Raupen schlüpfen entsprechend früher, ein Zugvogel kommt aber fast unverändert zurück, weil sein Zug von der Tageslänge gesteuert wird. Erkläre mögliche Folgen.', muster: 'Das Angebot an Raupen erreicht seinen Höhepunkt, bevor die Jungvögel am meisten Futter brauchen. Die zeitliche Passung zwischen den Trophiestufen geht verloren, weniger Junge werden flügge und der Bestand kann sinken. Vögel, die aufgrund erblicher Unterschiede früher ankommen, haben dann mehr Nachkommen, sodass Selektion den Zugtermin verschieben kann. Ob das schnell genug geschieht, ist offen.', punkte: ['zeitliche Entkopplung', 'weniger Bruterfolg', 'Steuerung durch Tageslänge', 'Selektion bei erblicher Variabilität'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welcher See hat in 12 m Tiefe fast keinen Sauerstoff?', richtig: 'See B', falsch: ['See A', 'beide Seen', 'keiner der Seen'], erkl: 'See B liegt in 12 m Tiefe nur noch bei 0,5 mg je Liter.', bild: M.see },
        { art: 'zahl', frage: 'Wie viel mg Sauerstoff je Liter hat See B an der Oberfläche?', wert: 12, einheit: 'mg/l', tol: 0.001, weg: ['Bei 0 m Tiefe zeigt die Kurve von See B den Wert 12.'], bild: M.see },
        { frage: 'Welches Glied der Kette hat den höchsten Gehalt je kg?', richtig: 'Seevögel', falsch: ['Raubfische', 'Plankton', 'Kleinfische'], erkl: 'Mit 4 mg je kg liegt der höchste Wert bei den Seevögeln am Ende der Kette.', bild: M.gift },
      ],
      mittel: [
        { frage: 'Welcher See ist vermutlich eutroph?', richtig: 'See B, mit viel Sauerstoff oben und Mangel in der Tiefe.', falsch: ['See A, weil der Sauerstoff bis zum Grund fast gleich bleibt.', 'See A, weil an der Oberfläche weniger Sauerstoff vorliegt.', 'See B, weil Phosphat oben den Sauerstoff unten ersetzt.'], erkl: 'Viele Algen bilden oben viel Sauerstoff. In der Tiefe verbraucht ihn der Abbau der toten Algen.', bild: M.see },
        { art: 'zahl', frage: 'Auf das Wievielfache ist der Gehalt vom Plankton bis zu den Seevögeln gestiegen?', wert: 2000, einheit: '-fach', tol: 0.001, weg: ['4 : 0,002 = 2000'], bild: M.gift },
        { frage: 'Welche Eigenschaften des Stoffs erklären die Werte?', richtig: ['Er wird in Lebewesen nur sehr langsam abgebaut.', 'Er löst sich gut in Fett.', 'Er wird kaum ausgeschieden.'], falsch: ['Er ist sehr gut wasserlöslich.', 'Er zerfällt im Magen vollständig.'], erkl: 'Nur wenn ein Stoff im Körper bleibt, sammelt er sich mit jeder Nahrungsportion weiter an.', bild: M.gift },
      ],
      schwer: [
        { frage: 'Eine Untersuchung prüft nur das Wasser und findet fast nichts. Warum reicht das für eine Entwarnung nicht aus?', richtig: 'Der Stoff kann sich in Endkonsumenten stark angereichert haben.', falsch: ['Der Stoff wird im Wasser stärker angereichert als in Fischen.', 'Der Stoff verschwindet aus der Kette, sobald er unmessbar ist.', 'Der Stoff wirkt nur auf Plankton und nie auf höhere Stufen.'], erkl: 'Vom Wasser bis zum Seevogel steigt der Gehalt hier auf das Zweimillionenfache.', bild: M.gift },
        { frage: 'Man will beurteilen, ob Phosphatfällung in einer Kläranlage See B geholfen hat. Welcher Vergleich ist am aussagekräftigsten?', richtig: 'Profile über mehrere Jahre vor und nach der Maßnahme im Spätsommer', falsch: ['je ein Profil im Spätsommer vor und im Winter nach der Maßnahme', 'ein Messwert von der Oberfläche am Tag nach der Maßnahme', 'ein Vergleich mit See A an einem beliebigen Tag im Frühjahr'], erkl: 'Jahreszeit und Wetter beeinflussen den Sauerstoffgehalt. Vergleichbar sind nur Messungen unter ähnlichen Bedingungen über längere Zeit.', bild: M.see },
        { art: 'offen', frage: 'Erkläre den Verlauf der Kurve von See B von der Oberfläche bis zum Grund.', muster: 'Oben ist es hell, viele Algen betreiben Fotosynthese und geben Sauerstoff ab, außerdem gelangt er aus der Luft ins Wasser. Die dichten Algen beschatten tiefere Schichten, dort überwiegt die Atmung. Abgestorbene Algen sinken ab und werden von Destruenten unter Sauerstoffverbrauch zersetzt. Im Spätsommer verhindert die stabile Schichtung den Austausch mit dem Oberflächenwasser.', punkte: ['Fotosynthese oben', 'Beschattung', 'Abbau durch Destruenten', 'Schichtung im Sommer'], bild: M.see },
      ] },
  ],
};
