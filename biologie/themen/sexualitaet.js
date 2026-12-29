import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  masse: linien({ titel: 'Körpermasse eines Kindes vor der Geburt', modell: true, x: 'Entwicklungswoche', y: 'Masse in g', reihen: [['Kind', [[8, 3], [14, 150], [20, 450], [26, 1100], [32, 2200], [38, 3400]]]] }),
};
const B = begriffe([
  ['Östrogen', 'Hormon des Eierstocks, lässt die Gebärmutterschleimhaut wachsen'],
  ['Progesteron', 'Hormon des Gelbkörpers, erhält die Gebärmutterschleimhaut'],
  ['Zygote', 'befruchtete Eizelle'],
  ['Embryo', 'Kind bis zum Ende der achten Entwicklungswoche'],
  ['Fetus', 'Kind ab der neunten Entwicklungswoche'],
  ['Plazenta', 'Organ für den Stoffaustausch zwischen Mutter und Kind'],
  ['Pearl-Index', 'Maß für die Sicherheit einer Verhütungsmethode'],
  ['Einnistung', 'Festsetzen des Keims in der Gebärmutterschleimhaut'],
]);
const A = aussagen([
  'Die Befruchtung findet im Eileiter statt.',
  'Kondome schützen auch vor sexuell übertragbaren Infektionen.',
  'Alkohol gelangt durch die Plazenta zum Kind.',
  'Ein kleiner Pearl-Index bedeutet eine sichere Methode.',
  'Spermien können mehrere Tage in der Frau überleben.',
], [
  ['Beim ersten Mal kann man nicht schwanger werden.', 'Eine Schwangerschaft ist bei jedem ungeschützten Geschlechtsverkehr möglich, auch beim ersten.'],
  ['Während der Regel ist man sicher unfruchtbar.', 'Spermien überleben bis zu fünf Tage, und der Eisprung kann früh kommen. Sicher ist das nicht.'],
  ['Mutter und Kind haben einen gemeinsamen Blutkreislauf.', 'Beide Kreisläufe sind getrennt, Stoffe wandern in der Plazenta durch dünne Wände.'],
  ['Die Pille schützt vor HIV.', 'Sie verhindert nur den Eisprung. Vor Infektionen schützt ein Kondom.'],
]);
export default {
  einstieg: 'Aus zwei Zellen wird in neun Monaten ein Kind. Ob und wann, können Menschen heute selbst mitbestimmen.',
  abschnitte: [
    { titel: 'Der Zyklus und seine Hormone', teile: [
      '**Hormone** sind Botenstoffe, die mit dem Blut zu bestimmten Zellen gelangen. Die **Hypophyse** im Gehirn steuert den Eierstock.',
      { art: 'modul', id: 'zyklus', titel: 'Der Zyklus', text: 'Verschiebe den Tag und beobachte Hormone, Eierstock und Schleimhaut.' },
      '**Östrogen** lässt die Gebärmutterschleimhaut wachsen. Um den **Eisprung** steigt LH stark an. Danach bildet der Gelbkörper **Progesteron**, das die Schleimhaut erhält. Ohne Befruchtung sinkt es ab, und die Menstruation beginnt.',
      bild('eierstock', 'Reifung im Eierstock'),
    ] },
    { titel: 'Verhütung', teile: [
      { art: 'tabelle', kopf: ['Methode', 'Wirkung', 'Pearl-Index', 'schützt vor Infektionen'], zeilen: [['Pille', 'unterdrückt den Eisprung', '0,1 bis 0,9', 'nein'], ['Hormon- oder Kupferspirale', 'stört Spermien, verhindert Einnistung oder Befruchtung', '0,2 bis 0,8', 'nein'], ['Kondom', 'hält Spermien zurück', '2 bis 12', 'ja'], ['Kalendermethode', 'fruchtbare Tage berechnen', '9', 'nein'], ['„Aufpassen“', 'unsicher', '4 bis 18', 'nein']] },
      'Der **Pearl-Index** gibt an, wie viele von 100 Frauen in einem Jahr trotz der Methode schwanger werden. Je kleiner, desto sicherer. Die Werte schwanken je nach Studie und Anwendung. Nach einer Panne hilft die **Pille danach**. Sie muss so früh wie möglich genommen werden, spätestens nach drei bis fünf Tagen.',
      { art: 'merke', text: 'Kondome schützen als einziges dieser Mittel auch vor sexuell übertragbaren Infektionen.' },
    ] },
    { titel: 'Schwangerschaft', teile: [
      'Im Eileiter verschmelzen Ei- und Spermienzelle. Die **Zygote** teilt sich, nach etwa einer Woche nistet sich der Keim in der Gebärmutter ein. Bis zum Ende der 8. Entwicklungswoche spricht man vom **Embryo**, danach vom **Fetus**.',
      bild('schwanger', 'Fetus kurz vor der Geburt'),
      'Über **Plazenta** und **Nabelschnur** bekommt das Kind Sauerstoff und Nährstoffe. Das Blut von Mutter und Kind vermischt sich dabei normalerweise nicht. **Alkohol**, Nikotin, manche Medikamente und Erreger gelangen aber hindurch und können schwer schaden. Eine sichere Menge Alkohol gibt es nicht.',
      'Die **Geburt** beginnt nach etwa 38 Wochen ab Befruchtung mit **Wehen**. Der Muttermund öffnet sich, das Kind wird geboren, danach löst sich die Plazenta.',
    ] },
    { titel: 'Selbst entscheiden', teile: [
      'Menschen lieben Menschen des anderen oder des eigenen Geschlechts oder beide. Nicht alle fühlen sich dem Geschlecht zugehörig, das bei der Geburt eingetragen wurde. All das ist Teil menschlicher Vielfalt. Für Sexualität gilt immer: Alle Beteiligten wollen es, und jeder darf jederzeit aufhören.',
      'Pornos zeigen gespielte Szenen, keine echten Beziehungen. Wer unter 18 ist, dem darf man sie nicht zugänglich machen.',
      'Ein **Schwangerschaftsabbruch** ist in Deutschland nach § 218 grundsätzlich rechtswidrig. Er bleibt aber straffrei, wenn er in den ersten zwölf Wochen nach der Empfängnis ärztlich erfolgt und mindestens drei Tage vorher eine anerkannte Beratung stattgefunden hat. Beratungsstellen helfen kostenlos und vertraulich.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Beim ersten Mal kann man nicht schwanger werden.', richtig: 'Eine Schwangerschaft ist bei jedem ungeschützten Geschlechtsverkehr möglich, auch beim ersten.' },
      { art: 'irrtum', falsch: 'Während der Regel ist man sicher unfruchtbar.', richtig: 'Spermien überleben bis zu fünf Tage, und der Eisprung kann früh kommen. Sicher ist das nicht.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Kondome schützen als einziges dieser Mittel auch vor sexuell übertragbaren Infektionen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('eierstock', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('eierstock'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('eierstock', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne vom Eisprung bis zur Geburt.', folge: ['Eisprung', 'Befruchtung im Eileiter', 'Einnistung in der Gebärmutter', 'Embryo', 'Fetus', 'Geburt'] },
        { frage: 'Welches Verhütungsmittel schützt auch vor Infektionen?', richtig: 'Kondom', falsch: ['Pille', 'Spirale', 'Kalendermethode'] },
        { art: 'zuordnen', frage: 'Welche Aufgabe hat der Stoff oder das Organ?', paare: [['Östrogen', 'Schleimhaut wächst'], ['Progesteron', 'Schleimhaut bleibt erhalten'], ['Plazenta', 'Stoffaustausch']] },
        { frage: 'Wo verschmelzen Ei- und Spermienzelle normalerweise?', richtig: 'im Eileiter', falsch: ['im Eierstock', 'in der Scheide', 'in der Gebärmutter'], erkl: 'Die Befruchtung findet im Eileiter statt.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die befruchtete Eizelle heißt {Zygote}. Bis zum Ende der 8. Woche spricht man vom {Embryo}, danach vom {Fetus}.', dazu: ['Plazenta', 'Follikel'] },
        { frage: 'Welche dieser Mittel verhüten eine Schwangerschaft, schützen aber nicht vor Infektionen?', richtig: ['Pille', 'Kupferspirale', 'Hormonspirale'], falsch: ['Kondom', 'Kondom für die Frau (Femidom)'], erkl: 'Kondom und Femidom bilden eine Barriere gegen Erreger, die anderen Mittel nicht.' },
        { frage: 'Wie schwer ist das Kind etwa in der 26. Entwicklungswoche?', richtig: '1100 g', falsch: ['450 g', '2200 g', '3400 g'], erkl: 'Der Punkt bei Woche 26 liegt bei 1100 g.', bild: M.masse },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Eine Methode hat den Pearl-Index 9. Wie viele von 200 Frauen werden im Durchschnitt in einem Jahr schwanger?', wert: 18, einheit: 'Frauen', tol: 0.001, weg: ['Pearl-Index 9 heißt 9 von 100 Frauen, bei 200 sind es 18.'] },
        { frage: 'Weshalb bleibt die Menstruation bei einer Schwangerschaft aus?', richtig: 'Progesteron erhält die Schleimhaut.', falsch: ['Es gibt kein Blut mehr.', 'Der Eisprung dauert neun Monate.', 'Die Gebärmutter ist verschlossen.'] },
        { frage: 'Was gelangt durch die Plazenta zum Kind?', richtig: ['Sauerstoff', 'Glucose', 'Alkohol'], falsch: ['mütterliche rote Blutkörperchen in großer Zahl'] },
        { art: 'zahl', frage: 'Der Pearl-Index einer Methode ist 4. Wie viele von 50 Frauen werden damit im Durchschnitt in einem Jahr schwanger?', wert: 2, einheit: 'Frauen', tol: 0.001, weg: ['4 von 100 Frauen', 'bei 50 Frauen sind das 2'] },
        { frage: 'Ein Paar will eine Schwangerschaft und Infektionen möglichst sicher verhindern. Was passt am besten?', richtig: 'Kondom und Pille zusammen verwenden', falsch: ['Kondom und Kalendermethode verwenden', 'Pille und Kalendermethode verwenden', 'Pille und „Aufpassen“ kombinieren'], erkl: 'Die Pille verhütet sehr sicher, das Kondom schützt zusätzlich vor Infektionen.' },
        { art: 'reihenfolge', frage: 'Ordne die Vorgänge in einem Zyklus ohne Befruchtung.', folge: ['Menstruation', 'Schleimhaut wird durch Östrogen aufgebaut', 'LH steigt stark an und der Eisprung folgt', 'Gelbkörper bildet Progesteron', 'Progesteron sinkt ab'] },
        { art: 'zahl', frage: 'Um wie viel Gramm nimmt das Kind zwischen Woche 32 und Woche 38 zu?', wert: 1200, einheit: 'g', tol: 0.0417, weg: ['3400 g − 2200 g = 1200 g'], bild: M.masse },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Eine Freundin hat die Pille einmal vergessen und fragt dich um Rat. Was sollte sie bedenken?', muster: 'Der Schutz kann verloren sein, es hängt vom Zeitpunkt im Zyklus und vom Präparat ab. Sie sollte die Packungsbeilage lesen, zusätzlich ein Kondom benutzen und in der Apotheke oder Arztpraxis nachfragen. Nach ungeschütztem Verkehr kann die Pille danach helfen, je früher, desto besser.' },
        { art: 'offen', frage: 'Die Pille enthält künstliche Hormone, die dem Progesteron und meist auch dem Östrogen ähneln. Erkläre, wie sie eine Schwangerschaft verhindert.', muster: 'Die künstlichen Hormone melden der Hypophyse, dass bereits genug Geschlechtshormone vorhanden sind. Sie schüttet deshalb weniger FSH und LH aus. Es reift keine Eizelle heran, der LH-Anstieg und damit der Eisprung bleiben aus. Außerdem wird der Schleim am Muttermund zäh.' },
        { frage: 'Eine Frau hat einen Zyklus, dessen Länge stark schwankt. Warum ist die Kalendermethode für sie besonders unsicher?', richtig: 'Der Tag des Eisprungs lässt sich kaum vorausberechnen.', falsch: ['Ohne festen Zyklus findet niemals ein Eisprung statt.', 'Spermien überleben dann mehrere Wochen in ihrem Körper.', 'Die Methode ersetzt dann die Hormone des Eierstocks.'], erkl: 'Die Berechnung setzt voraus, dass sich frühere Zyklen wiederholen.' },
        { frage: 'Die Eileiter einer Frau sind nach einer Entzündung verklebt. Warum kann sie schwer schwanger werden, obwohl Eisprünge stattfinden?', richtig: 'Ei- und Spermienzelle können sich kaum treffen.', falsch: ['Der Eierstock bildet dann keine Hormone mehr.', 'Die Gebärmutter kann keine Schleimhaut aufbauen.', 'Die Plazenta kann sich im Eierstock nicht lösen.'], erkl: 'Der Eileiter ist der Ort der Befruchtung und der Weg zur Gebärmutter.' },
        { art: 'offen', frage: 'In der Schwangerschaft sollte man keinen Alkohol trinken, auch nicht wenig. Begründe mit dem Stoffaustausch.', muster: 'Alkohol gelangt durch die Plazenta ins Blut des Kindes. Dessen Organe, vor allem das Gehirn, entwickeln sich gerade und sind sehr empfindlich. Weil keine sichere Menge bekannt ist, ist der völlige Verzicht richtig.', punkte: ['Alkohol passiert die Plazenta', 'Organe entwickeln sich', 'keine sichere Menge'] },
        { frage: 'Welcher Schluss passt zur Kurve und zu deinem Wissen über die Entwicklung?', richtig: 'Als Fetus nimmt das Kind vor allem an Masse zu.', falsch: ['Als Embryo nimmt das Kind am meisten Gramm zu.', 'Die Organe entstehen erst nach der 32. Woche.', 'Die Zunahme je Woche wird gegen Ende immer null.'], erkl: 'Nach der 8. Woche sind die Organe angelegt, danach wächst der Fetus stark.', bild: M.masse },
        A.berichtige,
      ] },
  ],
};
