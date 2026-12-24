// „Warum dieser Schritt?“ – die Strategie hinter jedem Schritt des Lösungswegs
// Ergänzt jeden Schritt um `warum` (Begründung, warum gerade jetzt) – aus Titel, Umformung (op) und Variable.

// Gegenrechnung aus der Umformung lesen: '- 2x' → { zeichen: '-', term: '2x' }
const opTeile = (op) => {
  const m = /^\s*([-+]|\\cdot|:)\s*(.*)$/.exec(op || '');
  return m ? { zeichen: m[1], term: m[2].trim() } : null;
};
const gegen = (z) => (z === '-' ? '+' : '-');
const ohneKl = (t) => t.replace(/^\\left\((.*)\\right\)$/, '$1');

const REGELN = [
  [/^Teilweise Wurzel ziehen/, () => 'Eine Wurzel ist erst vereinfacht, wenn unter ihr keine Quadratzahl mehr als Faktor steckt.'],
  [/^Nenner rational machen/, () => 'Ergebnisse schreibt man ohne Wurzel im Nenner – so lassen sie sich leichter vergleichen und weiterverrechnen.'],
  [/^(Potenzgesetze|Wurzelgesetze) anwenden|^Ausmultiplizieren, (Potenzgesetze|Wurzeln)/, () => 'Mit den Gesetzen wird jedes Glied für sich so einfach wie möglich – erst danach sieht man, was sich zusammenfassen lässt.'],
  [/^Gleiche Potenzen herstellen/, () => 'Zusammenfassen geht nur bei gleichen Potenzen – deshalb zuerst die Exponenten angleichen.'],
  [/^Gleichartige Glieder zusammenfassen/, () => 'Zum Schluss werden alle gleichartigen Glieder addiert.'],
  [/^Umformen/, () => 'Erst mit den Potenz- und Wurzelgesetzen vereinfachen – dann sieht man, welches Verfahren passt.'],
  [/^Mit dem Nenner multiplizieren/, () => 'Die Variable im Nenner stört. Mal Nenner fällt der Bruch weg.'],
  [/^Gleiche Basis herstellen/, () => 'Potenzen mit verschiedenen Basen lassen sich nicht vergleichen. Schreibt man alle als Potenz derselben Zahl, geht es weiter.'],
  [/^Potenzen zerlegen/, () => 'Die Potenzen haben verschiedene Exponenten und lassen sich so nicht zusammenfassen. Spaltet man die Zahl im Exponenten ab, steht überall dieselbe Potenz.'],
  [/^Ausklammern$/, () => 'Jetzt kommt überall dieselbe Potenz vor – sie lässt sich ausklammern bzw. zusammenfassen.'],
  [/^Exponenten vergleichen/, () => 'Gleiche Basis auf beiden Seiten: Die Potenzen sind nur gleich, wenn die Exponenten gleich sind.'],
  [/^Gleiche Basis$/, () => 'Lässt sich die Zahl als Potenz derselben Basis schreiben, braucht man keinen Logarithmus.'],
  [/^Logarithmieren/, () => 'Die Variable steht im Exponenten. Der Logarithmus ist die Gegenrechnung zum Potenzieren und holt sie dort herunter.'],
  [/^Potenz allein stellen/, () => 'Die Gegenrechnung wirkt nur auf eine allein stehende Potenz – deshalb erst alles andere wegschaffen.'],
  [/^(Eine )?Wurzel allein stellen/, () => 'Nur eine allein stehende Wurzel verschwindet beim Quadrieren ganz.'],
  [/^Quadrieren/, () => 'Quadrieren ist die Gegenrechnung zum Wurzelziehen – danach ist die Wurzel weg.'],
  [/^Beide Seiten hoch/, () => 'Potenzieren mit dem Kehrwert des Exponenten macht die Potenz bzw. Wurzel rückgängig.'],
  [/^Mit (?!dem ).+ multiplizieren$/, () => 'Negative Exponenten stören bei der Substitution. Nach dem Multiplizieren kommen nur noch positive Exponenten vor.'],
  [/^In der Klammer zusammenfassen/, () => 'Innen zuerst: Was in der Klammer schon zusammengefasst werden kann, erledigt man vor dem Auflösen – das spart Arbeit.'],
  [/^Klammern? auflösen|Minusklammer/, () => 'Solange Klammern stehen, lassen sich die Glieder nicht zusammenfassen. Deshalb kommen die Klammern zuerst weg.'],
  [/^Produkte ausrechnen/, () => 'Erst wenn jedes Produkt ausgerechnet ist, sieht man, welche Glieder gleichartig sind.'],
  [/^Ordnen/, () => 'Gleichartige Glieder nebeneinander – so übersieht man beim Zusammenfassen nichts.'],
  [/^Zusammenfassen/, () => 'Jede Seite so kurz wie möglich machen. Dann sieht man, was als Nächstes stört.'],
  [/Hauptnenner multiplizieren/, () => 'Mit Brüchen verrechnet man sich leicht. Mal Hauptnenner fallen alle Nenner auf einmal weg – danach rechnet man nur noch mit ganzen Zahlen.'],
  [/^Hauptnenner bestimmen/, () => 'Um alle Brüche auf einmal loszuwerden, braucht man eine Zahl (einen Term), durch die jeder Nenner teilbar ist.'],
  [/^Definitionsmenge/, () => 'Bevor man rechnet: Für welche Werte wäre ein Nenner 0? Diese Werte dürfen am Ende keine Lösung sein.'],
  [/Gleiche Potenzen abziehen/, () => 'Dasselbe Quadrat steht auf beiden Seiten und hebt sich weg. Übrig bleibt eine lineare Gleichung.'],
  [/^Seiten tauschen/, (s, v) => `Die Variable steht nur rechts. Seiten tauschen ändert die Lösung nicht – so steht \\(${v}\\) links.`],
  [/^Variable auf eine Seite/, (s, v) => {
    const o = opTeile(s.op);
    if (!o) return `\\(${v}\\) steht auf beiden Seiten. Ziel: eine Seite nur mit \\(${v}\\), die andere nur mit Zahlen.`;
    return `\\(${v}\\) steht noch auf beiden Seiten. Ziel ist: \\(${v}\\) nur links, Zahlen nur rechts. Rechts steht \\(${gegen(o.zeichen)}${o.term}\\) – die Gegenrechnung \\(${o.zeichen}${o.term}\\) macht daraus 0. Was man auf einer Seite rechnet, muss man auf der anderen genauso rechnen.`;
  }],
  [/^Zahl auf die andere Seite/, (s, v) => {
    const o = opTeile(s.op);
    if (!o) return `Neben dem \\(${v}\\)-Term stört links noch eine Zahl.`;
    return `Links stört neben dem \\(${v}\\)-Term noch die Zahl \\(${gegen(o.zeichen)}${o.term}\\). Die Gegenrechnung \\(${o.zeichen}${o.term}\\) macht sie zu 0 – dann steht links nur noch der Term mit \\(${v}\\).`;
  }],
  [/^Durch den Faktor/, (s, v) => {
    const o = opTeile(s.op);
    const f = o ? ohneKl(o.term) : 'die Zahl';
    const hoch = /Variablen/.test(s.titel) ? v : `${v}^2`;
    return `Vor \\(${hoch}\\) steht noch der Faktor \\(${f}\\), also „mal ${f}“. Die Gegenrechnung ist „geteilt durch ${f}“ – danach steht \\(${hoch}\\) allein.`;
  }],
  [/^Vorzeichen umdrehen/, (s, v) => `Links steht \\(-${v}\\), gesucht ist aber \\(${v}\\). Mal \\((-1)\\) dreht auf beiden Seiten das Vorzeichen um.`],
  [/^Die Variable fällt weg/, (s, v) => `Beim Umformen ist \\(${v}\\) ganz verschwunden. Jetzt entscheidet nur noch, ob die übrige Aussage stimmt.`],
  [/^Alles auf eine Seite/, (s, v) => `Wegen \\(${v}^2\\) kommt man mit Plus, Minus und Teilen nicht ans Ziel. Lösungsformel, Faktorisieren und Nullprodukt brauchen alle die Form „… = 0“.`],
  [/² allein stellen/, (s, v) => `Es gibt kein Glied mit \\(${v}\\) allein. Dann ist der schnellste Weg: \\(${v}^2\\) allein stellen und die Wurzel ziehen – keine Formel nötig.`],
  [/^Wurzel ziehen\?/, () => 'Die Gegenrechnung zum Quadrieren wäre die Wurzel – aber rechts steht eine negative Zahl.'],
  [/^Wurzel ziehen/, (s, v) => (/x_\{1,2\}/.test(s.tex || '') ? 'Jetzt nur noch die Wurzel ausrechnen und einmal mit Plus, einmal mit Minus weiterrechnen.' : `Die Gegenrechnung zum Quadrieren ist das Wurzelziehen. Weil auch eine negative Zahl quadriert positiv wird, gibt es zwei Lösungen: \\(+\\) und \\(-\\).`)],
  [/ausklammern$/, (s, v) => `Es gibt kein Glied ohne \\(${v}\\). Ausklammern macht aus der Summe ein Produkt – und „Produkt = 0“ löst man ohne Formel mit dem Satz vom Nullprodukt.`],
  [/^Satz vom Nullprodukt/, () => 'Auf einer Seite steht ein Produkt, auf der anderen 0. Dann reicht es, jeden Faktor einzeln gleich 0 zu setzen – ausmultiplizieren wäre ein Umweg.'],
  [/^(Erster|Zweiter|Dritter|Vierter|\d+\.) Faktor/, () => 'Jeder Faktor ist eine kleine eigene Gleichung.'],
  [/^Normalform/, (s, v) => `Die pq-Formel funktioniert nur, wenn vor \\(${v}^2\\) eine 1 steht.`],
  [/^p und q ablesen/, (s, v) => `Die Gleichung hat die Form \\(${v}^2 + p${v} + q = 0\\) – vor \\(${v}^2\\) steht 1 und rechts 0. Dann passt die pq-Formel. \\(p\\) ist die Zahl vor \\(${v}\\), \\(q\\) die Zahl ohne \\(${v}\\), beide mit Vorzeichen.`],
  [/^a, b und c ablesen/, (s, v) => `Die Gleichung steht in der Form \\(a${v}^2 + b${v} + c = 0\\). Die abc-Formel braucht keine Normalform – man liest die drei Zahlen mit Vorzeichen ab.`],
  [/^In die (pq|abc)-Formel einsetzen/, () => 'Negative Werte in Klammern einsetzen – so passieren keine Vorzeichenfehler.'],
  [/^Diskriminante/, () => 'Bevor man weiterrechnet: Der Wert unter der Wurzel entscheidet, ob es zwei, eine oder keine Lösung gibt.'],
  [/^Zwei passende Zahlen suchen/, () => 'Bei ganzzahligen Lösungen ist der Satz von Vieta schneller als jede Formel.'],
  [/^Faktorisieren/, () => 'Mit den beiden Zahlen lässt sich der Term als Produkt schreiben – dann hilft der Satz vom Nullprodukt.'],
  [/^Keine ganzen Zahlen/, () => 'Vieta klappt nur bei „schönen“ Lösungen. Sonst führt die Formel immer ans Ziel.'],
  [/^Konstante nach rechts/, () => 'Für die quadratische Ergänzung muss links nur stehen, was zum Binom gehört.'],
  [/^Quadratisch ergänzen/, () => 'So wird die linke Seite zu einem vollständigen Quadrat, aus dem man die Wurzel ziehen kann.'],
  [/^Substitution/, (s, v) => { const z = /Setze \\\((z = .+?)\\\)/.exec((s.zeilen || []).join(' ')); return z && !z[1].includes(`${v}^{2}`) ? `Mit \\(${z[1]}\\) wird daraus eine quadratische Gleichung in \\(z\\), die man schon lösen kann.` : null; }],
  [/^Rücksubstitution/, (s, v) => (/z = /.test(s.tex || '') || (s.tex || '').includes(`${v}^{2}`) ? null : `Gesucht ist \\(${v}\\), nicht \\(z\\) – deshalb jede Lösung für \\(z\\) zurück einsetzen.`)],
  [/^Substitution/, (s, v) => `Es kommen nur \\(${v}^4\\) und \\(${v}^2\\) vor. Mit \\(z = ${v}^2\\) wird daraus eine quadratische Gleichung, die man schon lösen kann.`],
  [/^Rücksubstitution/, (s, v) => `Gesucht ist \\(${v}\\), nicht \\(z\\) – deshalb zurück zu \\(${v}^2 = z\\).`],
  [/^Nullstelle raten/, () => 'Für Gleichungen dritten Grades gibt es in der Schule keine Formel. Eine erratene Lösung macht daraus eine quadratische Gleichung.'],
  [/^Polynomdivision/, () => 'Mit einer bekannten Lösung lässt sich ein Faktor abspalten. Übrig bleibt ein Term, dessen Grad um 1 kleiner ist.'],
  [/^Mit der Definitionsmenge vergleichen/, () => 'Durch das Multiplizieren mit dem Hauptnenner können Scheinlösungen entstehen. Deshalb jede Lösung gegen die Definitionsmenge prüfen.'],
  [/^Grundmenge prüfen/, () => 'Die Aufgabe erlaubt nur Zahlen aus einer bestimmten Menge.'],
];

export function warumVon(s, v = 'x') {
  for (const [re, f] of REGELN) if (re.test(s.titel || '')) { const w = f(s, v); if (w) return w; }
  return '';
}

export function mitWarum(schritte, v = 'x') {
  for (const s of schritte || []) if (!s.warum) { const w = warumVon(s, v); if (w) s.warum = w; }
  return schritte;
}
