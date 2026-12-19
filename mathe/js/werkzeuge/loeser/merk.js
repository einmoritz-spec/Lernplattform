// Merkkästen: kurze Erklärung je Methode mit Beispiel

export const MERK = {
  potenzterm: {
    titel: 'Potenzgesetze',
    punkte: [
      'Gleiche Basis: \\(a^m \\cdot a^n = a^{m+n}\\) und \\(\\frac{a^m}{a^n} = a^{m-n}\\).',
      'Gleicher Exponent: \\(a^n \\cdot b^n = (a \\cdot b)^n\\) und \\(\\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n\\).',
      'Potenz einer Potenz: \\(\\left(a^m\\right)^n = a^{m \\cdot n}\\).',
      'Sonderfälle: \\(a^0 = 1\\), \\(a^{-n} = \\frac{1}{a^n}\\), \\(a^{\\frac{p}{q}} = \\sqrt[q]{a^p}\\).',
      'Addieren lassen sich nur gleiche Potenzen: \\(3x^2 + 5x^2 = 8x^2\\), aber \\(x^2 + x^3\\) bleibt stehen.',
    ],
    beispiel: '\\frac{a^5 \\cdot a^{-2}}{a^2} = a^{5-2-2} = a',
  },
  wurzelterm: {
    titel: 'Wurzelgesetze',
    punkte: [
      '\\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\) und \\(\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}\\) (für \\(a, b \\ge 0\\)).',
      'Teilweise Wurzel ziehen: Quadratzahl abspalten, \\(\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}\\).',
      'Nur gleiche Wurzeln lassen sich addieren: \\(3\\sqrt{2} + 5\\sqrt{2} = 8\\sqrt{2}\\), aber \\(\\sqrt{2} + \\sqrt{3}\\) bleibt stehen.',
      'Nenner rational machen: mit der Wurzel erweitern, \\(\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}\\); bei \\(a + \\sqrt{b}\\) im Nenner mit \\(a - \\sqrt{b}\\) erweitern (3. binomische Formel).',
      'Eine Wurzel ist eine Potenz: \\(\\sqrt[n]{a} = a^{\\frac{1}{n}}\\) – damit gelten alle Potenzgesetze.',
    ],
    beispiel: '\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}',
  },
  vereinfachen: {
    titel: 'Terme vereinfachen',
    punkte: [
      'Innere Klammern zuerst auflösen, dann die äußeren.',
      'Distributivgesetz: \\(a(b+c) = ab + ac\\). Vor einer Minusklammer drehen sich alle Vorzeichen um.',
      'Binomische Formeln: \\((a+b)^2 = a^2+2ab+b^2\\), \\((a-b)^2 = a^2-2ab+b^2\\), \\((a+b)(a-b) = a^2-b^2\\).',
      'Nur gleichartige Glieder lassen sich zusammenfassen (gleiche Variablen mit gleichen Exponenten).',
    ],
    beispiel: '3(x-2) - (x+4) = 3x - 6 - x - 4 = 2x - 10',
  },
  linear: {
    titel: 'Lineare Gleichungen',
    punkte: [
      'Erst beide Seiten vereinfachen (Klammern auflösen, zusammenfassen).',
      'Brüche entfernen: beide Seiten mit dem Hauptnenner multiplizieren.',
      'Alle Terme mit der Variablen auf eine Seite, alle Zahlen auf die andere.',
      'Zum Schluss durch die Zahl vor der Variablen teilen. Mit der Probe kontrollieren.',
      'Was man auf einer Seite tut, muss man auf der anderen auch tun (Äquivalenzumformung).',
    ],
    beispiel: '3x + 4 = x + 10 \\;\\mid -x \\;\\Rightarrow\\; 2x + 4 = 10 \\;\\mid -4 \\;\\Rightarrow\\; 2x = 6 \\;\\mid :2 \\;\\Rightarrow\\; x = 3',
  },
  pq: {
    titel: 'pq-Formel',
    punkte: [
      'Gleichung auf die Form \\(x^2 + px + q = 0\\) bringen (notfalls durch den Faktor vor \\(x^2\\) teilen).',
      '\\(x_{1,2} = -\\tfrac{p}{2} \\pm \\sqrt{\\left(\\tfrac{p}{2}\\right)^2 - q}\\)',
      'Die Diskriminante \\(D = \\left(\\tfrac{p}{2}\\right)^2 - q\\) entscheidet: \\(D>0\\) zwei, \\(D=0\\) eine, \\(D<0\\) keine Lösung.',
    ],
    beispiel: 'x^2 - 5x + 6 = 0:\\quad x_{1,2} = \\tfrac{5}{2} \\pm \\tfrac{1}{2}',
  },
  abc: {
    titel: 'abc-Formel (Mitternachtsformel)',
    punkte: [
      'Gleichung auf die Form \\(ax^2 + bx + c = 0\\) bringen.',
      '\\(x_{1,2} = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\)',
      'Die Diskriminante \\(D = b^2 - 4ac\\) entscheidet über die Anzahl der Lösungen.',
    ],
    beispiel: '2x^2 - 8x + 6 = 0:\\quad x_{1,2} = \\tfrac{8 \\pm 4}{4}',
  },
  qe: {
    titel: 'Quadratische Ergänzung',
    punkte: [
      'Auf die Form \\(x^2 + px = -q\\) bringen.',
      'Auf beiden Seiten \\(\\left(\\tfrac{p}{2}\\right)^2\\) addieren, links entsteht ein Binom.',
      'Wurzel ziehen – dabei beide Vorzeichen beachten.',
    ],
    beispiel: 'x^2 - 6x = -5 \\;\\Rightarrow\\; (x-3)^2 = 4 \\;\\Rightarrow\\; x - 3 = \\pm 2',
  },
  hoeher: {
    titel: 'Gleichungen höheren Grades',
    punkte: [
      'Fehlt die Zahl ohne \\(x\\): \\(x\\) ausklammern und den Satz vom Nullprodukt nutzen.',
      'Nur \\(x^4\\), \\(x^2\\) und Zahl: Substitution \\(z = x^2\\).',
      'Sonst eine ganzzahlige Nullstelle raten (Teiler der Zahl ohne \\(x\\)) und mit Polynomdivision abspalten.',
    ],
    beispiel: 'x^3 - 4x = 0 \\;\\Rightarrow\\; x(x^2-4) = 0',
  },
  faktorisieren: {
    titel: 'Faktorisieren',
    punkte: [
      'Gemeinsame Faktoren ausklammern.',
      'Binomische Formeln rückwärts anwenden.',
      'Nullstellen bestimmen: Zu jeder Nullstelle \\(x_0\\) gehört ein Faktor \\((x - x_0)\\).',
    ],
    beispiel: 'x^3 - 4x = x(x+2)(x-2)',
  },
  division: {
    titel: 'Polynomdivision',
    punkte: [
      'Führenden Term des Dividenden durch den führenden Term des Divisors teilen.',
      'Ergebnis mit dem Divisor multiplizieren und abziehen.',
      'Mit dem Rest wiederholen, bis sein Grad kleiner als der des Divisors ist.',
    ],
    beispiel: '(x^2 - 1) : (x - 1) = x + 1',
  },
  horner: {
    titel: 'Horner-Schema',
    punkte: [
      'Oben die Koeffizienten (fehlende Potenzen als 0) eintragen.',
      'Ersten Koeffizienten herunterholen, mit \\(x_0\\) multiplizieren, zur nächsten Spalte addieren, wiederholen.',
      'Der letzte Wert ist \\(f(x_0)\\). Ist er 0, ist \\(x_0\\) eine Nullstelle.',
    ],
    beispiel: 'f(x) = x^3 - 6x^2 + 11x - 6,\\; x_0 = 2:\\; f(2) = 0',
  },
  wurzel: {
    titel: 'Reinquadratische Gleichungen',
    punkte: [
      'Es kommt nur \\(x^2\\) und eine Zahl vor, kein Glied mit \\(x\\).',
      '\\(x^2\\) allein auf eine Seite bringen, dann die Wurzel ziehen.',
      'Beim Wurzelziehen gibt es zwei Lösungen: \\(x = \\pm\\sqrt{\\ldots}\\). Ist die rechte Seite negativ, gibt es keine Lösung.',
    ],
    beispiel: '2x^2 = 18 \\;\\mid :2 \\;\\Rightarrow\\; x^2 = 9 \\;\\Rightarrow\\; x = \\pm 3',
  },
  ausklammern: {
    titel: 'Ausklammern und Nullprodukt',
    punkte: [
      'Fehlt die Zahl ohne \\(x\\), lässt sich \\(x\\) ausklammern.',
      'Satz vom Nullprodukt: Ein Produkt ist 0, wenn ein Faktor 0 ist.',
      'Eine Lösung ist deshalb immer \\(x = 0\\).',
    ],
    beispiel: 'x^2 + 3x = 0 \\;\\Rightarrow\\; x(x+3) = 0 \\;\\Rightarrow\\; x = 0 \\text{ oder } x = -3',
  },
  faktor: {
    titel: 'Faktorisieren mit dem Satz von Vieta',
    punkte: [
      'Normalform \\(x^2 + px + q = 0\\) herstellen.',
      'Zwei Zahlen \\(x_1, x_2\\) suchen mit \\(x_1 \\cdot x_2 = q\\) und \\(x_1 + x_2 = -p\\).',
      'Dann gilt \\((x - x_1)(x - x_2) = 0\\) – die Lösungen kann man direkt ablesen.',
    ],
    beispiel: 'x^2 - 5x + 6 = (x-2)(x-3)',
  },
  nullprodukt: {
    titel: 'Satz vom Nullprodukt',
    punkte: [
      'Ein Produkt ist genau dann 0, wenn mindestens einer der Faktoren 0 ist.',
      'Jeden Faktor einzeln gleich 0 setzen und lösen – nicht ausmultiplizieren!',
      'Das gilt nur, wenn auf der anderen Seite 0 steht.',
    ],
    beispiel: '(x-2)(x+3) = 0 \\;\\Rightarrow\\; x = 2 \\text{ oder } x = -3',
  },
  bruchgleichung: {
    titel: 'Bruchgleichungen',
    punkte: [
      'Zuerst die Definitionsmenge bestimmen: Kein Nenner darf 0 werden.',
      'Nenner faktorisieren und den Hauptnenner bilden.',
      'Beide Seiten mit dem Hauptnenner multiplizieren – die Brüche verschwinden.',
      'Die entstandene Gleichung lösen und prüfen, ob die Lösungen in der Definitionsmenge liegen.',
    ],
    beispiel: '\\frac{3}{x} = 6 \\;\\mid \\cdot x \\;\\Rightarrow\\; 3 = 6x \\;\\Rightarrow\\; x = \\tfrac{1}{2}',
  },
  bruchterm: {
    titel: 'Bruchterme',
    punkte: [
      'Definitionsmenge: alle Zahlen, für die kein Nenner 0 wird.',
      'Kürzen: Zähler und Nenner faktorisieren, gleiche Faktoren streichen – nie einzelne Summanden.',
      'Addieren: Hauptnenner bilden, jeden Bruch erweitern, Zähler zusammenfassen.',
      'Multiplizieren: Zähler mal Zähler, Nenner mal Nenner. Dividieren: mit dem Kehrwert multiplizieren.',
    ],
    beispiel: '\\frac{x^2-1}{x+1} = \\frac{(x+1)(x-1)}{x+1} = x - 1',
  },
  formel: {
    titel: 'Formeln umstellen',
    punkte: [
      'Die gesuchte Größe wie die Variable einer Gleichung behandeln, alle anderen Buchstaben wie Zahlen.',
      'Brüche durch Multiplizieren beseitigen.',
      'Alle Glieder mit der gesuchten Größe auf eine Seite, alles andere auf die andere; ggf. ausklammern.',
      'Durch den Faktor teilen, bei Quadraten zum Schluss die Wurzel ziehen.',
    ],
    beispiel: 'A = \\pi r^2 \\;\\mid :\\pi \\;\\Rightarrow\\; r = \\sqrt{\\tfrac{A}{\\pi}}',
  },
  wurzelgl: {
    titel: 'Wurzelgleichungen',
    punkte: [
      'Die Wurzel allein auf eine Seite bringen.',
      'Beide Seiten quadrieren – die Wurzel verschwindet. Steht noch eine Wurzel da, das Ganze wiederholen.',
      'Quadrieren ist keine Äquivalenzumformung: Es können Scheinlösungen entstehen. Die Probe ist Pflicht!',
    ],
    beispiel: '\\sqrt{x+5} = x - 1 \\;\\Rightarrow\\; x + 5 = (x-1)^2 \\;\\Rightarrow\\; x = 4 \\text{ (}x = -1\\text{ fällt bei der Probe weg)}',
  },
  potenzgl: {
    titel: 'Potenzgleichungen',
    punkte: [
      'Die Potenz allein auf eine Seite bringen: \\(A^{\\frac{p}{q}} = c\\).',
      'Mit dem Kehrwert des Exponenten potenzieren: \\(A = c^{\\frac{q}{p}}\\). Bei \\(\\sqrt[n]{A} = c\\) beide Seiten hoch \\(n\\).',
      'Potenzen mit gebrochenem Exponenten und Wurzeln sind nur für Basen \\(\\ge 0\\) erklärt und nie negativ – ist \\(c < 0\\), gibt es keine Lösung.',
      'Zum Schluss die Probe machen.',
    ],
    beispiel: 'x^{\\frac{3}{2}} = 8 \\;\\Rightarrow\\; x = 8^{\\frac{2}{3}} = 4',
  },
  betrag: {
    titel: 'Betragsgleichungen',
    punkte: [
      'Den Betrag allein auf eine Seite bringen. Steht rechts eine negative Zahl, gibt es keine Lösung.',
      'Fallunterscheidung: Inhalt ≥ 0 (Betrag weglassen) und Inhalt < 0 (Vorzeichen umdrehen).',
      'Jede Lösung muss die Bedingung ihres Falls erfüllen.',
    ],
    beispiel: '|x - 3| = 5 \\;\\Rightarrow\\; x - 3 = 5 \\text{ oder } -(x-3) = 5 \\;\\Rightarrow\\; x = 8 \\text{ oder } x = -2',
  },
  exponential: {
    titel: 'Exponentialgleichungen',
    punkte: [
      'Die Potenz allein stellen: \\(b^{\\ldots} = r\\). Ist \\(r \\le 0\\), gibt es keine Lösung.',
      'Lässt sich \\(r\\) als Potenz von \\(b\\) schreiben, die Exponenten vergleichen.',
      'Sonst logarithmieren: \\(b^x = r \\Leftrightarrow x = \\log_b(r) = \\frac{\\ln(r)}{\\ln(b)}\\).',
      'Verschiedene Basen wie \\(4^x\\) und \\(2^x\\): auf eine gemeinsame Basis bringen, \\(4^x = 2^{2x}\\).',
      'Bei \\(b^{x+1}\\) und \\(b^x\\) zusammen: zerlegen, \\(b^{x+1} = b \\cdot b^x\\), dann \\(b^x\\) ausklammern.',
      'Bei \\(b^{2x}\\) und \\(b^x\\) zusammen hilft die Substitution \\(z = b^x\\).',
      '\\(\\mathrm{e}^{\\ldots}\\) ist nie 0 – bei einem Produkt gleich 0 zählt nur der andere Faktor.',
    ],
    beispiel: '3 \\cdot 2^{x+1} = 48 \\;\\Rightarrow\\; 2^{x+1} = 16 = 2^4 \\;\\Rightarrow\\; x = 3',
  },
  logarithmus: {
    titel: 'Logarithmusgleichungen',
    punkte: [
      'Definitionsmenge: Alle Argumente müssen größer als 0 sein.',
      'Mit den Logarithmengesetzen zu einem einzigen Logarithmus zusammenfassen.',
      'Entlogarithmieren: \\(\\log_b(a) = c \\Leftrightarrow a = b^c\\), bei \\(\\ln\\) ist die Basis \\(\\mathrm{e}\\).',
      'Am Ende prüfen, ob die Lösungen in der Definitionsmenge liegen.',
    ],
    beispiel: '\\log_2(x - 1) = 3 \\;\\Rightarrow\\; x - 1 = 2^3 = 8 \\;\\Rightarrow\\; x = 9',
  },
  naeherung: {
    titel: 'Näherungsverfahren',
    punkte: [
      'Manche Gleichungen lassen sich nicht nach der Variablen auflösen, z. B. \\(2^x = x + 2\\).',
      'Halbierungsverfahren: Ein Intervall, in dem die Differenz beider Seiten das Vorzeichen wechselt, wird immer wieder halbiert.',
      'Zur Kontrolle hilft ein Blick auf die Graphen beider Seiten: Die Lösungen sind die Schnittstellen.',
    ],
    beispiel: '2^x = x + 2:\\quad x_1 \\approx -1{,}69,\\; x_2 = 2',
  },
  trig: {
    titel: 'Trigonometrische Gleichungen',
    punkte: [
      'Die Winkelfunktion allein stellen, z. B. \\(\\sin(x) = \\tfrac12\\). Sinus und Kosinus liegen immer zwischen \\(-1\\) und \\(1\\).',
      'Grundwinkel mit der Umkehrfunktion oder den Standardwerten am Einheitskreis bestimmen.',
      'Zweiter Winkel: beim Sinus \\(\\pi - x_1\\), beim Kosinus \\(2\\pi - x_1\\). Der Tangens hat die Periode \\(\\pi\\).',
      'Periode addieren (\\(+\\,k \\cdot 2\\pi\\)) und alle Lösungen im gesuchten Intervall heraussuchen.',
    ],
    beispiel: '2\\sin(x) - 1 = 0 \\;\\Rightarrow\\; \\sin(x) = \\tfrac12 \\;\\Rightarrow\\; x = \\tfrac{\\pi}{6} \\text{ oder } x = \\tfrac{5\\pi}{6}',
  },
  ungleichung: {
    titel: 'Ungleichungen',
    punkte: [
      'Umformen wie bei Gleichungen – aber beim Multiplizieren oder Teilen mit einer negativen Zahl dreht sich das Zeichen um.',
      'Bei quadratischen und anderen Ungleichungen: zuerst die zugehörige Gleichung lösen.',
      'Die Lösungen teilen die Zahlengerade in Bereiche. In jedem Bereich einen Testwert einsetzen.',
      'Die Lösungsmenge als Intervall angeben: eckige Klammer nach außen = Grenze gehört nicht dazu.',
    ],
    beispiel: 'x^2 - 4 < 0 \\;\\Rightarrow\\; \\text{Nullstellen } \\pm 2 \\;\\Rightarrow\\; \\mathbb{L} = \\left]-2;\\,2\\right[',
  },
  parameter: {
    titel: 'Gleichungen mit Parameter',
    punkte: [
      'Der Parameter wird wie eine feste Zahl behandelt.',
      'Bei quadratischen Gleichungen entscheidet die Diskriminante \\(D = b^2 - 4ac\\) über die Anzahl der Lösungen.',
      'Fallunterscheidung: \\(D > 0\\) zwei, \\(D = 0\\) eine, \\(D < 0\\) keine Lösung – dafür \\(D = 0\\) nach dem Parameter lösen.',
      'Steht der Parameter vor \\(x^2\\), muss der Fall „Faktor = 0“ extra betrachtet werden.',
    ],
    beispiel: 'x^2 + 2x + a = 0:\\; D = 4 - 4a \\;\\Rightarrow\\; a < 1: \\text{zwei Lösungen}',
  },
};
