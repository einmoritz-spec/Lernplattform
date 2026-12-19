// „Wozu dieser Schritt?“ – erklärt beim Tippen auf „Erklären“, warum man den Schritt gerade jetzt macht
// (Zusammenhang mit dem Ziel der Aufgabe), ohne das Ergebnis zu verraten.
// Und: welche Schritte im Modus „Frei lösen“ als Ergebnis abgefragt werden.
//
// WOZU[trainer][schritt] = Text oder (ids) => Text; ids = alle Schritt-Ids dieser Aufgabe (zeigt die Aufgabenart).
// Schritt-Ids mit laufender Nummer (s0, s1 …, b0, b1 …) teilen sich den Eintrag „s#“ bzw. „b#“.

const hat = (ids, ...l) => l.some((x) => ids.includes(x));

const ABL_KURVE = 'Hoch-, Tief- und Wendepunkte erkennt man nicht direkt am Funktionsterm, sondern an der Steigung des Graphen: An einem Hoch- oder Tiefpunkt ist der Graph für einen Moment waagerecht. Die Steigung an jeder Stelle liefert die erste Ableitung \\(f\'\\). Die zweite Ableitung \\(f\'\'\\) beschreibt, ob der Graph eine Links- oder eine Rechtskurve macht. Deshalb brauchst du zuerst beide Ableitungen – alle weiteren Schritte bauen darauf auf.';
const HP = 'Am Hochpunkt ist der Graph oben kurz waagerecht – die Steigung ist dort 0. Deshalb kommen nur Stellen mit \\(f\'(x) = 0\\) in Frage. Das allein reicht aber nicht, denn auch ein Tiefpunkt hat die Steigung 0. Erst die zweite Ableitung entscheidet: Macht der Graph an der Stelle eine Rechtskurve (\\(f\'\' < 0\\)), ist es ein Hochpunkt. Zum vollständigen Punkt gehört noch der y-Wert.';
const TP = 'Die Stellen mit Steigung 0 hast du schon gesucht. Bei den übrigen prüfst du mit der zweiten Ableitung, ob dort eine Linkskurve vorliegt (\\(f\'\' > 0\\)) – dann liegt ein Tiefpunkt vor. Für den Punkt brauchst du wieder den y-Wert, also den Funktionswert an dieser Stelle.';

export const WOZU = {
  ableiten: {
    's#': 'Eine lange Summe auf einmal abzuleiten ist fehleranfällig. Die Summenregel erlaubt es, jeden Summanden für sich abzuleiten und am Ende alles zu addieren. So betrachtest du immer nur einen kleinen Teil.',
    uv: 'Ein Produkt darf man nicht Faktor für Faktor ableiten und die Ergebnisse multiplizieren – das ergibt etwas Falsches. Die Produktregel braucht vier Bausteine: die Faktoren \\(u\\) und \\(v\\) und ihre Ableitungen \\(u\'\\) und \\(v\'\\). Deshalb benennst du zuerst die Faktoren und leitest jeden einzeln ab.',
    f1: (ids) => (hat(ids, 'uv')
      ? 'Mit \\(u, v, u\'\\) und \\(v\'\\) hast du alle Bausteine. Die Produktregel sagt, wie man sie zur Ableitung des ganzen Produkts zusammensetzt.'
      : 'Alle Summanden sind einzeln abgeleitet. Die Ableitung der ganzen Funktion ist die Summe dieser Teile – hier setzt du sie wieder zu einem Term zusammen.'),
  },
  nullstellen: {
    methode: 'Nullstellen sind die Stellen, an denen der Graph die x-Achse trifft – dort ist \\(f(x) = 0\\). Je nachdem, wie der Term gebaut ist, führt ein anderes Verfahren am schnellsten zum Ziel. Bevor du rechnest, schaust du deshalb auf die Form: Ist der Term schon ein Produkt? Fehlt die Zahl ohne \\(x\\)? Kommen nur gerade Hochzahlen vor?',
    pq: 'Die p-q-Formel funktioniert nur, wenn vor dem \\(x^2\\) genau eine 1 steht. Deshalb bringst du die Gleichung zuerst in diese Normalform – erst dann kannst du \\(p\\) und \\(q\\) richtig ablesen.',
    klammer: 'Wenn in jedem Summanden ein \\(x\\) steckt, kannst du es ausklammern. Dann steht dort ein Produkt – und ein Produkt ist genau dann 0, wenn einer der Faktoren 0 ist. So zerfällt eine schwierige Gleichung in zwei einfache.',
    zl: 'Kommen nur \\(x^4\\) und \\(x^2\\) vor, ist die Gleichung eigentlich eine quadratische Gleichung in Verkleidung, denn \\(x^4 = (x^2)^2\\). Ersetzt du \\(x^2\\) durch \\(z\\), kannst du sie mit den bekannten Mitteln lösen. Am Ende musst du allerdings wieder zu \\(x\\) zurück.',
    raten: 'Für Gleichungen dritten Grades gibt es keine einfache Lösungsformel. Kennst du aber eine Nullstelle, kannst du den Term mit einer Polynomdivision um einen Grad verkleinern. Deshalb suchst du zuerst eine Lösung durch geschicktes Probieren.',
    div: 'Ist \\(x_0\\) eine Nullstelle, steckt der Faktor \\((x - x_0)\\) im Funktionsterm. Die Polynomdivision trennt diesen Faktor ab. Übrig bleibt ein quadratischer Term – und für den gibt es die p-q-Formel.',
    L: (ids) => (ids.length <= 2
      ? 'Jetzt bestimmst du die Nullstellen. Weil \\(f\\) schon als Produkt dasteht, musst du nichts ausmultiplizieren: Es genügt, jeden Faktor einzeln zu betrachten.'
      : 'Die Vorarbeit ist getan. Jetzt sammelst du alle Lösungen, die die einzelnen Teile geliefert haben – keine vergessen, keine doppelt.'),
  },
  kurvendiskussion: {
    sym: 'Eine Symmetrie hilft beim Zeichnen und spart später Rechenarbeit: Ist der Graph zum Beispiel achsensymmetrisch zur y-Achse, sieht die linke Hälfte genauso aus wie die rechte. Deshalb schaust du dir zu Beginn die Hochzahlen an.',
    unendlich: 'Das Verhalten für sehr große und sehr kleine \\(x\\) zeigt, wo der Graph „herkommt“ und wo er „hingeht“. Zusammen mit den besonderen Punkten ergibt sich daraus später die Form des ganzen Graphen.',
    y: 'Der Schnittpunkt mit der y-Achse ist der einfachste Punkt des Graphen – man setzt nur \\(x = 0\\) ein. Er ist ein sicherer Ankerpunkt für die Skizze.',
    ns: 'Die Nullstellen zeigen, wo der Graph die x-Achse schneidet oder berührt. Sie teilen den Graphen in Bereiche über und unter der x-Achse.',
    abl: (ids) => (hat(ids, 'mono') && !hat(ids, 'hp')
      ? 'Ob ein Graph steigt oder fällt, verrät seine Steigung – und die Steigung an jeder Stelle liefert die erste Ableitung \\(f\'\\). Deshalb bildest du zuerst die Ableitungen.'
      : ABL_KURVE),
    hp: HP,
    tp: TP,
    wp: 'Ein Wendepunkt ist die Stelle, an der der Graph von einer Links- in eine Rechtskurve wechselt oder umgekehrt. Die Krümmung beschreibt die zweite Ableitung \\(f\'\'\\). Also suchst du die Stellen, an denen \\(f\'\'\\) null wird und dabei das Vorzeichen wechselt.',
    mono: 'Zwischen zwei Extremstellen kann der Graph seine Richtung nicht ändern. Die Hoch- und Tiefpunkte teilen die x-Achse daher in Abschnitte, in denen der Graph nur steigt oder nur fällt. Welche Richtung es jeweils ist, verrät das Vorzeichen von \\(f\'\\).',
  },
  tangente: {
    y0: 'Eine Gerade ist durch einen Punkt und ihre Steigung festgelegt. Vom Punkt kennst du erst die x-Koordinate \\(x_0\\). Den y-Wert liefert der Funktionswert \\(f(x_0)\\), denn der Berührpunkt liegt auf dem Graphen.',
    abl: 'Die Tangente hat im Berührpunkt genau dieselbe Steigung wie der Graph. Die Steigung eines Graphen an einer Stelle berechnet man mit der Ableitung – deshalb brauchst du \\(f\'\\).',
    m: 'Die Ableitung liefert die Steigung an jeder beliebigen Stelle. Für die Tangente brauchst du sie nur an der einen Stelle \\(x_0\\).',
    n: 'Mit \\(m\\) kennst du, wie steil die Gerade ist, aber noch nicht, wie hoch sie liegt. Weil die Tangente durch den Berührpunkt gehen muss, setzt du ihn in \\(y = m \\cdot x + n\\) ein – so erhältst du \\(n\\).',
    t: 'Jetzt hast du beide Bausteine der Geradengleichung, \\(m\\) und \\(n\\). Zusammengesetzt ergeben sie die Tangente.',
    normale: 'Die Normale geht durch denselben Punkt, steht aber senkrecht auf der Tangente. Für zueinander senkrechte Geraden gilt: Das Produkt ihrer Steigungen ist \\(-1\\). Daraus bekommst du die neue Steigung, \\(n\\) dann wieder über den Punkt.',
    xs: 'Auf der x-Achse ist \\(y = 0\\). Setzt du das in die Tangentengleichung ein, erhältst du die Stelle, an der die Tangente die x-Achse schneidet.',
  },
  extremwert: {
    abl: (ids) => (hat(ids, 'kand')
      ? 'Der größte oder kleinste Wert kann im Inneren des Intervalls liegen. Dort ist der Graph waagerecht, die Steigung also 0. Um solche Stellen zu finden, brauchst du die Ableitung.'
      : hat(ids, 'ziel')
        ? 'Die Zielfunktion beschreibt die Größe, die möglichst groß werden soll. Ihr Maximum liegt dort, wo ihr Graph oben waagerecht ist – also wo die Ableitung 0 ist. Die zweite Ableitung brauchst du, um zu prüfen, ob es wirklich ein Maximum und kein Minimum ist.'
        : ABL_KURVE),
    hp: HP,
    tp: TP,
    kand: 'Hoch- oder Tiefpunkte im Inneren des Intervalls gibt es nur dort, wo die Steigung 0 ist. Lösungen außerhalb des Intervalls gehören nicht zur Aufgabe und fallen weg.',
    werte: 'Auf einem abgeschlossenen Intervall kann der größte oder kleinste Wert auch am Rand liegen – dort muss die Steigung nicht 0 sein. Deshalb vergleichst du die Funktionswerte an den Kandidaten und an beiden Rändern.',
    antwort: 'Aus den berechneten Werten liest du jetzt den größten und den kleinsten ab – das beantwortet die Frage.',
    neben: 'Die Größe, die optimal werden soll, hängt zunächst von zwei Unbekannten ab. Eine Funktion mit zwei Variablen kannst du aber nicht wie gewohnt ableiten. Die Nebenbedingung verbindet beide Unbekannten – damit kannst du eine durch die andere ausdrücken.',
    ziel: (ids) => (hat(ids, 'neben')
      ? 'Jetzt drückst du die Größe, die optimal werden soll, durch nur noch eine Variable aus. Das ist die Zielfunktion – erst sie kannst du ableiten und so das Optimum suchen.'
      : 'Gefragt ist der größte Gewinn. Dafür brauchst du eine Funktion, die den Gewinn für jede Menge \\(x\\) angibt – erst sie kannst du ableiten. Gewinn ist das, was vom Erlös nach Abzug der Kosten übrig bleibt.'),
    x: 'Das Optimum der Zielfunktion liegt dort, wo ihre Ableitung 0 ist. Oft gibt es mehrere Lösungen – brauchbar ist nur die, die im Sachzusammenhang Sinn ergibt (zum Beispiel keine negative Länge).',
    wert: 'Die Stelle \\(x\\) sagt nur, wo das Optimum liegt. Gefragt ist aber der beste Wert selbst – den bekommst du, wenn du \\(x\\) in die Zielfunktion einsetzt.',
  },
  grenzwerte: {
    leit: 'Für riesige \\(x\\)-Werte wird ein Summand so viel größer als alle anderen, dass die übrigen daneben keine Rolle mehr spielen. Wer diesen Summanden kennt, kennt das Verhalten der ganzen Funktion – deshalb suchst du ihn zuerst.',
    grad: 'Bei einem Bruch gibt es einen Wettlauf zwischen Zähler und Nenner: Wächst der Nenner schneller, wird der Bruch winzig; wächst der Zähler schneller, wird er riesig; wachsen beide gleich schnell, pendelt er sich bei einer Zahl ein. Wie schnell sie wachsen, verraten die höchsten Hochzahlen.',
    lim: (ids) => (hat(ids, 'grad')
      ? 'Mit dem Vergleich der Grade weißt du, wer den Wettlauf gewinnt. Daraus folgt, wohin der Bruch für sehr große \\(x\\) strebt.'
      : 'Jetzt bestimmst du, wohin die Funktionswerte für sehr große und sehr kleine \\(x\\) streben. Entscheidend sind das Vorzeichen und – bei Potenzen – ob die Hochzahl gerade oder ungerade ist.'),
    asym: 'Strebt die Funktion gegen eine feste Zahl, schmiegt sich der Graph immer mehr an eine waagerechte Gerade an – die Asymptote. Ihre Gleichung fasst das Ergebnis anschaulich zusammen.',
  },
  stetigkeit: {
    li: 'Stetig heißt anschaulich: Man kann den Graphen an der Nahtstelle zeichnen, ohne den Stift abzusetzen. Dafür müssen beide Teile am selben Punkt ankommen. Zuerst bestimmst du, wohin der linke Teil läuft.',
    re: 'Jetzt der zweite Teil: Welchen Wert hat \\(f\\) genau an der Nahtstelle? Stimmt er mit dem Grenzwert von links überein, passen die Teile ohne Sprung zusammen.',
    st: 'Du hast beide Werte – jetzt vergleichst du sie. Gleich bedeutet: kein Sprung.',
    wert: 'Damit die beiden Teile ohne Sprung aneinanderpassen, brauchen sie an der Nahtstelle denselben Wert. Den Teil ohne Parameter kannst du direkt ausrechnen – diesen Wert muss der andere Teil auch erreichen.',
    a: 'Jetzt setzt du den Teil mit dem Parameter gleich diesem Wert. So entsteht eine Gleichung, die du nach \\(a\\) auflöst.',
    dl: 'Ein Bruch ist dort nicht definiert, wo der Nenner 0 wird. Diese Stelle musst du kennen, bevor du untersuchen kannst, was dort mit dem Graphen passiert.',
    z: 'Ob an der Lücke ein Pol (der Graph schießt ins Unendliche) oder nur ein „Loch“ liegt, entscheidet der Zähler: Wird auch er dort 0, kann man kürzen.',
    art: 'Mit dem Wert des Zählers an der Lücke kannst du jetzt entscheiden, welche Art von Lücke vorliegt.',
    gw: 'Bei einer hebbaren Lücke fehlt im Graphen nur ein einzelner Punkt. Nach dem Kürzen kannst du ausrechnen, welcher Wert dort fehlt – mit ihm wird die Lücke „gestopft“.',
    m: '„Ohne Knick“ heißt: Beide Teile haben an der Nahtstelle dieselbe Steigung. Die Steigungen liefern die Ableitungen der beiden Teile.',
    n: 'Neben der gleichen Steigung brauchen beide Teile auch den gleichen Wert, sonst gäbe es einen Sprung. Mit dem bekannten \\(m\\) bekommst du daraus \\(n\\).',
  },
  aenderungsraten: {
    werte: 'Die mittlere Änderungsrate vergleicht, wie stark sich die Funktionswerte zwischen Anfang und Ende des Intervalls ändern. Dafür brauchst du zuerst die Funktionswerte an beiden Intervallgrenzen.',
    ms: 'Die mittlere Änderungsrate sagt, wie stark sich die Werte im Durchschnitt über das ganze Intervall ändern. Geometrisch ist das die Steigung der Geraden durch Anfangs- und Endpunkt (Sekante).',
    mt: 'Die lokale Änderungsrate beschreibt die Änderung genau an einer Stelle – die Steigung der Tangente dort. Man bekommt sie mit der Ableitung.',
    hoch: 'Am höchsten Punkt hört die Bewegung nach oben auf, danach geht es abwärts. Genau dort ist die Geschwindigkeit – die lokale Änderungsrate der Höhe – gleich 0.',
  },
  differentialquotient: {
    dq: 'Die Steigung einer Sekante kann man immer ausrechnen. Lässt man den zweiten Punkt immer näher an den ersten rücken (\\(h\\) wird klein), wird aus der Sekante die Tangente. Damit man am Ende \\(h = 0\\) einsetzen darf, muss der Quotient zuerst so vereinfacht werden, dass \\(h\\) nicht mehr im Nenner steht.',
    gw: 'Jetzt lässt du \\(h\\) gegen 0 gehen. Weil \\(h\\) nicht mehr im Nenner steht, darfst du einfach 0 einsetzen – übrig bleibt die Steigung im Punkt, also die Ableitung an dieser Stelle.',
    t: 'Mit der Ableitung an der Stelle kennst du die Steigung der Tangente. Zusammen mit dem Punkt auf dem Graphen ergibt sich ihre Gleichung.',
  },
  newton: {
    vz: 'Bevor man eine Nullstelle annähert, sollte feststehen, dass es überhaupt eine gibt. Wechselt \\(f\\) im Intervall das Vorzeichen, muss der Graph dazwischen die x-Achse kreuzen – er hat ja keine Sprünge.',
    f: 'Das Newton-Verfahren ersetzt den Graphen in der Nähe von \\(x_0\\) durch seine Tangente. Für diese Tangente brauchst du den Punkt, also \\(f(x_0)\\), und die Steigung \\(f\'(x_0)\\).',
    x1: 'Die Stelle, an der die Tangente die x-Achse schneidet, liegt meist viel näher an der gesuchten Nullstelle als der Startwert. Sie ist die neue, bessere Näherung \\(x_1\\).',
    x2: 'Ein Schritt bringt dich näher, aber noch nicht ganz ans Ziel. Wiederholst du dasselbe mit \\(x_1\\) als Start, wird die Näherung noch genauer.',
  },
  dgl: {
    l: 'Eine Differentialgleichung beschreibt, wie sich eine Größe verändert. Gesucht ist die Funktion, die genau dieses Änderungsverhalten hat und außerdem zum Anfangswert passt.',
    w: 'Mit der Lösungsfunktion kannst du den Wert zu jedem Zeitpunkt berechnen – du setzt die gefragte Zeit ein.',
    k: 'Ohne die Konstante \\(k\\) ist die Zerfallsfunktion unvollständig. Die Halbwertszeit sagt, wann nur noch die Hälfte übrig ist – genau daraus lässt sich \\(k\\) bestimmen.',
    m: 'Mit \\(k\\) kennst du die vollständige Zerfallsfunktion. Jetzt setzt du die gefragte Zeit ein.',
    a: 'Bei begrenztem Wachstum nähert sich die Größe einer Grenze \\(S\\). Grenze und Anfangswert stehen im Text – daraus ergeben sich \\(S\\) und \\(c\\).',
    t: 'Hier ist es umgekehrt: Der Wert ist gegeben, die Zeit gesucht. Du setzt die Funktion gleich diesem Wert und löst nach \\(t\\) auf – dafür brauchst du den Logarithmus.',
  },
  steckbrief: {
    grad: 'Gesucht ist eine Funktion, von der du nur Eigenschaften kennst. Zuerst legst du fest, welche Form sie hat – zum Beispiel Grad 3 mit den Unbekannten \\(a, b, c, d\\). Die Zahl der Unbekannten bestimmt, wie viele Bedingungen du brauchst.',
    abl: 'Einige Angaben betreffen die Steigung oder die Krümmung (Hochpunkt, Wendepunkt, „waagerecht“). Um sie in Gleichungen zu übersetzen, brauchst du die Ableitungen des Ansatzes.',
    'b#': 'Jede Angabe aus dem Text liefert eine Gleichung für die Unbekannten. Für jede Unbekannte brauchst du eine Gleichung – deshalb übersetzt du die Angaben nacheinander.',
    lgs: 'Die Bedingungen bilden zusammen ein Gleichungssystem. Seine Lösung liefert die Werte der Unbekannten.',
    term: 'Setzt du die gefundenen Werte in den Ansatz ein, erhältst du die gesuchte Funktion.',
  },
};

export function wozuVon(trainer, sid, ids = []) {
  const t = WOZU[trainer];
  if (!t || !sid) return '';
  const e = t[sid] ?? t[sid.replace(/\d+$/, '#')];
  return typeof e === 'function' ? e(ids) : e || '';
}

// „Frei lösen“: Diese Schritte sind Ergebnisse (alle anderen sind Zwischenschritte).
// fragen: kürzere Aufgabenstellung für den freien Modus, damit kein Rechenweg vorgegeben wird.
export const FREI = {
  ableiten: { ids: ['f1'], fragen: { f1: { titel: 'Ableitung', frage: '' } } },
  nullstellen: { ids: ['L'] },
  kurvendiskussion: {
    ids: ['sym', 'unendlich', 'y', 'ns', 'hp', 'tp', 'wp', 'mono'],
    fragen: { ns: { frage: 'Gib alle Nullstellen an.' }, hp: { frage: 'Gib alle Hochpunkte an.' }, tp: { frage: 'Gib alle Tiefpunkte an.' }, wp: { frage: 'Gib alle Wendepunkte an.' }, y: { frage: '' } },
  },
  tangente: { ids: ['t', 'normale', 'xs'], fragen: { normale: { frage: 'Gib die Gleichung der Normalen an.' } } },
  extremwert: {
    ids: ['hp', 'tp', 'antwort', 'x', 'wert'],
    fragen: { hp: { frage: 'Gib alle Hochpunkte an.' }, tp: { frage: 'Gib alle Tiefpunkte an.' }, x: { titel: 'Optimale Stelle', frage: 'Für welches \\(x\\) wird der Wert optimal?' } },
  },
  grenzwerte: { ids: ['lim', 'asym'] },
  stetigkeit: { ids: ['st', 'a', 'art', 'gw', 'm', 'n'], fragen: { m: { frage: 'Bestimme \\(m\\).' }, n: { frage: 'Bestimme \\(n\\).' } } },
  aenderungsraten: { ids: ['ms', 'mt', 'hoch'] },
  differentialquotient: { ids: ['gw', 't'], fragen: { gw: { titel: 'Ableitung an der Stelle', frage: '' } } },
  newton: { ids: ['x1', 'x2'] },
  dgl: { ids: ['w', 'm', 't'] },
  steckbrief: { ids: ['term'] },
  'text-differential': { ids: '*' },
};
