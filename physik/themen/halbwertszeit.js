import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// Zerfallskurve zum Ablesen: N0 = 800, Halbwertszeit T, t-Achse bis 4 T
function kurve(T, einheit, name = 'N') {
  const X = (h) => 50 + h * 70, Y = (n) => 190 - n * 0.2;
  let p = '';
  for (let i = 0; i <= 80; i++) { const h = i / 20; p += `${i ? 'L' : 'M'}${X(h).toFixed(1)} ${Y(800 * 0.5 ** h).toFixed(1)}`; }
  let g = '';
  for (let i = 1; i <= 8; i++) g += `<path d="M${X(i / 2)} 30V190" stroke="var(--linie-stark)" stroke-width="0.8"/><text x="${X(i / 2)}" y="208" text-anchor="middle">${de((i * T) / 2)}</text>`;
  for (const n of [100, 200, 300, 400, 500, 600, 700, 800]) g += `<path d="M50 ${Y(n)}H330" stroke="var(--linie-stark)" stroke-width="0.8"/><text x="44" y="${Y(n) + 5}" text-anchor="end">${n}</text>`;
  return { svg: `<svg viewBox="0 0 360 232" xmlns="http://www.w3.org/2000/svg" font-family="system-ui" font-size="13" fill="var(--text)">${g}<path d="M50 20V190H340" stroke="var(--text)" stroke-width="1.5" fill="none"/><path d="${p}" stroke="var(--z-gruen)" stroke-width="3" fill="none"/><text x="56" y="18">${name}</text><text x="340" y="228" text-anchor="end">t in ${einheit}</text></svg>`, alt: `Fallende Zerfallskurve, Anfangswert 800, Zeitachse bis ${4 * T} ${einheit}.` };
}
const NUKLIDE = [['Iod-131', 8, 'd'], ['Technetium-99m', 6, 'h'], ['Caesium-137', 30, 'a'], ['Cobalt-60', 5.27, 'a'], ['Radon-222', 3.8, 'd'], ['Polonium-210', 138, 'd']];

export default {
  einstieg: 'Ein Kern von Iod-131 kann in der nächsten Sekunde zerfallen oder erst in einem Monat. Von einer Milliarde solcher Kerne ist trotzdem ziemlich genau nach acht Tagen die Hälfte übrig.',
  abschnitte: [
    { titel: 'Zufall mit Regel', teile: [
      'Wann ein bestimmter Kern zerfällt, lässt sich nicht vorhersagen. Jeder noch vorhandene Kern hat in jeder Sekunde dieselbe Wahrscheinlichkeit zu zerfallen, gleich wie alt er ist. Der Zerfall ist ein **stochastischer**, also zufälliger Prozess.',
      'Bei sehr vielen Kernen mitteln sich die Zufälle weitgehend heraus, und es gilt eine klare Regel: In immer gleichen Zeitabständen halbiert sich die Zahl der noch nicht zerfallenen Kerne. Dieser Zeitabstand heißt **Halbwertszeit** $T_{1/2}$.',
      { art: 'modul', laden: () => import('../module/halbwertszeit-wuerfel.js'), titel: 'Kerne zerfallen lassen', text: 'Starte mit 25 Kernen und dann mit 1600. Vergleiche jeweils die grüne Messkurve mit der gestrichelten Kurve des Zerfallsgesetzes.' },
      { art: 'irrtum', falsch: 'Nach zwei Halbwertszeiten ist alles zerfallen.', richtig: 'Nach jeder Halbwertszeit zerfällt im Mittel die Hälfte dessen, was noch da ist. Nach zwei Halbwertszeiten ist ein Viertel übrig, nach zehn etwa ein Tausendstel.' },
    ] },
    { titel: 'Zerfallsgesetz und Zerfallskurve', teile: [
      { art: 'formel', tex: 'N(t) = N_0 \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{t}{T_{1/2}}}', groessen: [['N(t)', 'Zahl der nach der Zeit t noch nicht zerfallenen Kerne', ''], ['N_0', 'Zahl am Anfang', ''], ['t', 'vergangene Zeit', 's'], ['T_{1/2}', 'Halbwertszeit', 's']], text: 'Zeit und Halbwertszeit in derselben Einheit einsetzen.' },
      'Die zugehörige **Zerfallskurve** fällt erst steil und dann immer flacher. Die Halbwertszeit liest du ab, indem du einen beliebigen Wert wählst und schaust, nach welcher Zeit er halb so groß ist.',
      { art: 'mehr', titel: 'Mit der e-Funktion und nach t umstellen', teile: ['Oft schreibt man $N(t) = N_0 \\cdot e^{-\\lambda t}$ mit der **Zerfallskonstante** $\\lambda = \\frac{\\ln 2}{T_{1/2}}$. Beide Formen beschreiben dieselbe Kurve.', 'Gesuchte Zeit: $t = T_{1/2} \\cdot \\dfrac{\\ln(N_0 / N)}{\\ln 2}$. Beispiel: Auf 10 % ist eine Probe nach $t = T_{1/2} \\cdot \\frac{\\ln 10}{\\ln 2} \\approx 3{,}32\\, T_{1/2}$ abgeklungen.'] },
      { art: 'tabelle', kopf: ['Nuklid', 'Halbwertszeit'], zeilen: [['Technetium-99m', '6,0 Stunden'], ['Radon-222', '3,8 Tage'], ['Iod-131', '8,0 Tage'], ['Cobalt-60', '5,3 Jahre'], ['Caesium-137', '30 Jahre'], ['Kohlenstoff-14', '5730 Jahre'], ['Uran-238', '4,5 Milliarden Jahre']] },
      'In der Medizin wählt man für Untersuchungen Nuklide wie Technetium-99m: Die Halbwertszeit reicht für die Messung, danach klingt die Aktivität schnell ab.',
    ] },
    { titel: 'Aktivität', teile: [
      'Die **Aktivität** $A$ gibt an, wie viele Kerne je Sekunde zerfallen. Ihre Einheit ist das **Becquerel**: $1\\,\\text{Bq} = 1\\,\\frac{1}{\\text{s}}$. Ein erwachsener Mensch enthält natürliche Radionuklide mit einigen tausend Becquerel.',
      { art: 'formel', tex: 'A = \\frac{\\Delta N}{\\Delta t}', groessen: [['A', 'Aktivität', 'Bq'], ['\\Delta N', 'Zahl der Zerfälle', ''], ['\\Delta t', 'Zeitspanne (klein gegen die Halbwertszeit)', 's']], text: 'Weil A proportional zu N ist, gilt auch $A(t) = A_0 \\cdot (1/2)^{t/T_{1/2}}$.' },
      'Ein Zählrohr erfasst nur einen Teil der Zerfälle, denn die Strahlung geht in alle Richtungen. Seine **Zählrate** abzüglich Nullrate ist bei festem Aufbau proportional zur Aktivität und klingt mit derselben Halbwertszeit ab.',
      'Misst du mehrmals, streuen die Werte. Gib deshalb den **Mittelwert** und die Streuung an. Als Faustregel schwankt eine Impulszahl $N$ um etwa $\\sqrt{N}$: bei 100 Impulsen um rund 10 %, bei 10 000 nur um 1 %. Langes Messen lohnt sich.',
      'Mit einer Tabellenkalkulation trägst du die Zählraten ohne Nullrate über der Zeit auf und lässt eine exponentielle Ausgleichskurve berechnen. Aus ihr folgt die Halbwertszeit.',
    ] },
    { titel: 'Altersbestimmung mit C-14', teile: [
      'In der oberen Atmosphäre entsteht durch die Höhenstrahlung ständig radioaktiver Kohlenstoff-14. Über das Kohlenstoffdioxid gelangt er in Pflanzen und über die Nahrung in Tiere und Menschen. Solange ein Lebewesen lebt, bleibt sein Anteil an C-14 etwa so groß wie in der Luft. Nach dem Tod kommt nichts Neues hinzu, und der Anteil halbiert sich alle 5730 Jahre.',
      { art: 'modul', laden: () => import('../module/halbwertszeit-c14.js'), titel: 'Alter bestimmen', text: 'Stelle verschiedene gemessene Anteile ein. Bei welchen Proben wirkt sich dieselbe Messunsicherheit besonders stark auf das Alter aus?' },
      'Wie genau ist das? Dafür musst du die Voraussetzungen prüfen:',
      { art: 'liste', punkte: ['Der C-14-Anteil der Luft war nicht immer gleich. Man korrigiert das mit **Kalibrierkurven**, zum Beispiel aus Jahresringen von Bäumen.', 'Verunreinigung mit jüngerem oder älterem Kohlenstoff verfälscht das Alter.', 'Nach etwa 50 000 Jahren ist so wenig C-14 übrig, dass es sich kaum noch vom Untergrund unterscheiden lässt.', 'Die Methode geht nur für Material, das einmal Teil eines Lebewesens war: Holz, Knochen, Stoff, Samen. Steine lassen sich so nicht datieren.'] },
      'Für Gesteine nutzt man Nuklide mit viel längerer Halbwertszeit, etwa Uran-238 oder Kalium-40.',
    ] },
  ],
  versuche: [
    { titel: 'Würfelzerfall', frage: 'Entsteht aus reinem Zufall eine Zerfallskurve?',
      material: ['mindestens 60 Spielwürfel (oder mit der Klasse zusammenlegen)', 'eine große Schachtel', 'Tabelle und Millimeterpapier oder Tabellenkalkulation'],
      schritte: ['Zähle die Würfel und schüttle sie in der Schachtel.', 'Entferne alle Sechsen. Sie gelten als zerfallen.', 'Notiere die Zahl der übrigen Würfel.', 'Wiederhole das, bis weniger als fünf übrig sind.', 'Zeichne die Zahl der Würfel über der Nummer des Wurfs.'],
      beobachtung: 'Die Kurve fällt erst schnell, dann langsamer. Nach drei bis vier Würfen ist ungefähr die Hälfte übrig. Die Punkte liegen nicht genau auf einer glatten Kurve, besonders bei wenigen Würfeln.',
      auswertung: ['Jeder Würfel zerfällt je Wurf mit der Wahrscheinlichkeit $\\frac{1}{6}$. Rechnerisch halbiert sich die Zahl nach etwa 3,8 Würfen. Anders als beim echten Zerfall läuft die Zeit hier in Schritten.'] },
    { titel: 'Radon vom Luftballon (Lehrerversuch)', frage: 'Lässt sich eine Halbwertszeit im Klassenraum messen?',
      material: ['Luftballon', 'Wolltuch', 'Geiger-Müller-Zählrohr', 'Stoppuhr', 'ein wenig gelüfteter Raum, etwa im Keller'],
      sicherheit: 'Es wird nur gesammelt, was ohnehin in der Raumluft ist. Allergie gegen Latex beachten.',
      schritte: ['Miss zuerst die Nullrate.', 'Reibe den aufgeblasenen Ballon und lass ihn etwa 30 Minuten frei im Raum hängen.', 'Lass die Luft ab und lege die zusammengefaltete Hülle an das Zählrohr.', 'Zähle 40 Minuten lang jeweils über 5 Minuten.', 'Ziehe die Nullrate ab und zeichne die Zählrate über der Zeit.'],
      beobachtung: 'Direkt nach dem Hängen liegt die Zählrate meist deutlich über der Nullrate und sinkt dann. Nach etwa 30 bis 60 Minuten ist sie ungefähr halbiert. Wie deutlich der Effekt ist, hängt stark vom Radongehalt des Raums ab.',
      auswertung: ['Der geladene Ballon zieht Folgeprodukte des Radons an, die an Staub hängen. Es ist ein Gemisch aus mehreren Nukliden, deshalb liefert die Messung nur eine ungefähre, gemeinsame Abklingzeit.'] },
  ],
  merken: [
    { titel: 'Zufall', text: 'Der Zerfall eines einzelnen Kerns ist nicht vorhersagbar, das Verhalten sehr vieler Kerne schon.' },
    { titel: 'Halbwertszeit', text: 'Die Zeit, in der sich die Zahl der noch nicht zerfallenen Kerne halbiert. Sie ist für jedes Nuklid fest.' },
    { titel: 'Zerfallsgesetz', text: '$N(t) = N_0 \\cdot (1/2)^{t/T_{1/2}}$' },
    { titel: 'Aktivität', text: 'Zerfälle je Sekunde, Einheit Becquerel. Sie klingt mit derselben Halbwertszeit ab.' },
    { titel: 'C-14-Methode', text: 'Aus dem restlichen C-14-Anteil folgt, wann ein Lebewesen starb. Grenzen: Kalibrierung, Verunreinigung, höchstens etwa 50 000 Jahre.' },
  ],
  uebungen: [
    { id: 'kurve', titel: 'Halbwertszeit und Zerfallskurve', text: 'Halbieren, ablesen, das Zerfallsgesetz anwenden',
      leicht: [
        () => { const [name, T, e] = z.aus(NUKLIDE), k = z.ganz(1, 4), N = z.aus([80, 160, 240, 400, 800]) * 2; return { art: 'zahl', frage: `${name} hat die Halbwertszeit ${de(T, 2)} ${e}. Eine Probe enthält ${N} Millionen Kerne. Wie viele Millionen sind nach ${de(T * k, 2)} ${e} noch nicht zerfallen?`, wert: N / 2 ** k, einheit: 'Millionen', tol: 0.001, st: 0, fallen: k === 1 ? [] : [{ wert: N - (k * N) / 2, hinweis: 'Es wird jedes Mal die Hälfte vom Rest abgezogen, nicht immer die Hälfte vom Anfang.' }, { wert: N / (2 * k), hinweis: 'Nach k Halbwertszeiten teilt man durch 2 hoch k.' }].filter((x) => x.wert !== N / 2 ** k && x.wert > 0), weg: [`$\\frac{${tz(T * k, 2)}}{${tz(T, 2)}} = ${k}$ Halbwertszeiten`, `$N = ${N} : 2^{${k}} = ${tz(N / 2 ** k)}$ Millionen`] }; },
        () => { const T = z.aus([2, 4, 5, 8, 10, 20]), e = z.aus(['s', 'min', 'h', 'd']); return { art: 'zahl', bild: kurve(T, e), frage: 'Lies aus der Zerfallskurve die Halbwertszeit ab.', sym: 'T_{1/2}', wert: T, einheit: e, tol: 0.04, fallen: [{ wert: 2 * T, hinweis: 'Suche die Zeit, bei der nur die Hälfte übrig ist, also 400.' }, { wert: 4 * T, hinweis: 'Das ist das Ende der Achse.' }], weg: ['Anfangswert 800, die Hälfte ist 400.', `400 wird bei $t = ${T}\\,\\text{${e}}$ erreicht.`] }; },
        { frage: 'Was gibt die Halbwertszeit an?', richtig: 'die Zeit, in der sich die Zahl der noch nicht zerfallenen Kerne halbiert', falsch: ['die halbe Zeit, bis alle Kerne zerfallen sind', 'die Zeit, die ein Kern höchstens existiert'] },
        { frage: 'Die Einheit der Aktivität ist …', richtig: 'Becquerel', falsch: ['Sievert', 'Hertz je Kilogramm'] },
      ],
      mittel: [
        () => { const [name, T, e] = z.aus(NUKLIDE), k = z.ganz(2, 5); return { art: 'zahl', frage: `Die Aktivität einer Probe ${name} ($T_{1/2} = ${tz(T, 2)}\\,\\text{${e}}$) ist auf ein ${2 ** k === 4 ? 'Viertel' : 2 ** k === 8 ? 'Achtel' : 2 ** k === 16 ? 'Sechzehntel' : 'Zweiunddreißigstel'} gesunken. Wie viel Zeit ist vergangen?`, sym: 't', wert: T * k, einheit: e, st: 2, tol: 0.005, fallen: k === 2 ? [] : [{ wert: T * 2 ** k, hinweis: 'Überlege, wie oft halbiert werden muss.' }], weg: [`$\\frac{1}{${2 ** k}} = \\left(\\frac12\\right)^{${k}}$`, `$t = ${k} \\cdot ${tz(T, 2)}\\,\\text{${e}} = ${tz(T * k, 2)}\\,\\text{${e}}$`] }; },
        () => { const A0 = z.aus([200, 400, 500, 800]), T = z.aus([6, 8, 5]), t = z.aus([3, 10, 15, 20]), e = T === 6 ? 'h' : T === 8 ? 'd' : 'a', w = A0 * 0.5 ** (t / T); return { art: 'zahl', frage: `Eine Probe hat die Aktivität ${A0} kBq und die Halbwertszeit ${T} ${e}. Wie groß ist die Aktivität nach ${t} ${e}?`, sym: 'A', wert: w, einheit: 'kBq', tol: 0.01, st: 1, fallen: [{ wert: A0 * (1 - t / (2 * T)), hinweis: 'Der Zerfall verläuft nicht geradlinig. Nutze das Zerfallsgesetz.' }], weg: ['$A(t) = A_0 \\cdot \\left(\\frac12\\right)^{t/T_{1/2}}$', `$A = ${A0}\\,\\text{kBq} \\cdot 0{,}5^{${tz(t / T, 3)}} \\approx ${tz(w, 1)}\\,\\text{kBq}$`] }; },
        () => { const A = z.schritt(20, 80, 5), t = z.aus([2, 5, 10]); return { art: 'zahl', frage: `In ${t} Minuten zerfallen in einer Probe ${de(A * t * 60)} Kerne. Wie groß ist die Aktivität?`, sym: 'A', wert: A, einheit: 'Bq', tol: 0.001, fallen: [{ wert: A * 60, hinweis: 'Becquerel heißt Zerfälle je Sekunde. Rechne die Minuten um.' }], weg: [`$\\Delta t = ${t * 60}\\,\\text{s}$`, `$A = \\frac{\\Delta N}{\\Delta t} = \\frac{${tz(A * t * 60)}}{${t * 60}\\,\\text{s}} = ${A}\\,\\text{Bq}$`] }; },
        { frage: 'Von zwei Kernen desselben Nuklids ist einer seit 1000 Jahren vorhanden, der andere gerade erst entstanden. Welcher zerfällt eher?', richtig: 'Beide haben dieselbe Wahrscheinlichkeit.', falsch: ['der ältere', 'der neuere'], erkl: 'Kerne altern nicht.' },
      ],
      schwer: [
        () => { const [name, T, e] = z.aus(NUKLIDE), p = z.aus([10, 5, 1]), w = T * Math.log2(100 / p); return { art: 'zahl', frage: `Nach welcher Zeit ist die Aktivität von ${name} ($T_{1/2} = ${tz(T, 2)}\\,\\text{${e}}$) auf ${p} % gesunken?`, sym: 't', wert: w, einheit: e, tol: 0.01, st: 1, fallen: [{ wert: T * (100 / p), hinweis: 'Die Abnahme ist exponentiell. Du brauchst den Logarithmus.' }], weg: [`$${tz(p / 100)} = 0{,}5^{t/T_{1/2}}$`, `$t = T_{1/2} \\cdot \\frac{\\ln ${100 / p}}{\\ln 2} = ${tz(T, 2)}\\,\\text{${e}} \\cdot ${tz(Math.log2(100 / p), 3)} \\approx ${tz(w, 1)}\\,\\text{${e}}$`] }; },
        () => { const nul = z.aus([20, 24, 30]), r = z.aus([320, 480, 640]), T = z.aus([3, 4, 6]); return { art: 'zahl', frage: `Nullrate: ${nul} je Minute. Am Anfang zählst du ${r + nul} je Minute, ${2 * T} Minuten später ${r / 4 + nul} je Minute. Bestimme die Halbwertszeit.`, sym: 'T_{1/2}', wert: T, einheit: 'min', tol: 0.005, fallen: [{ wert: (2 * T) / Math.log2((r + nul) / (r / 4 + nul)), hinweis: 'Zuerst von beiden Werten die Nullrate abziehen.' }, { wert: 2 * T, hinweis: 'In dieser Zeit sank die Rate auf ein Viertel, das sind zwei Halbwertszeiten.' }], weg: [`Ohne Nullrate: $${r}$ und $${r / 4}$ je Minute.`, `$\\frac{${r / 4}}{${r}} = \\frac14$, also zwei Halbwertszeiten.`, `$T_{1/2} = ${2 * T}\\,\\text{min} : 2 = ${T}\\,\\text{min}$`] }; },
        { art: 'offen', frage: 'Erkläre, warum man den Zerfall eines einzelnen Kerns nicht vorhersagen kann und trotzdem eine genaue Halbwertszeit angeben kann.', muster: 'Jeder Kern zerfällt zufällig mit einer festen Wahrscheinlichkeit je Zeit. Bei sehr vielen Kernen ist der Anteil, der in einer Zeit zerfällt, fast genau gleich dieser Wahrscheinlichkeit, weil sich die Abweichungen ausgleichen. Deshalb ist die Zeit bis zur Halbierung sehr genau bestimmt.', punkte: ['einzelner Zerfall zufällig', 'feste Wahrscheinlichkeit', 'bei großer Zahl mitteln sich Schwankungen heraus'] },
        { frage: 'Ein Präparat enthält gleich viele Kerne von X ($T_{1/2} = 1\\,\\text{d}$) und Y ($T_{1/2} = 10\\,\\text{d}$). Welches hat am Anfang die größere Aktivität?', richtig: 'X, weil dort je Sekunde mehr Kerne zerfallen', falsch: ['Y, weil es länger strahlt', 'beide die gleiche, weil es gleich viele Kerne sind'] },
      ] },
    { id: 'alter', titel: 'Aktivität und Altersbestimmung', text: 'C-14-Methode, Messwerte, Genauigkeit',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Weg des Kohlenstoff-14.', folge: ['C-14 entsteht in der oberen Atmosphäre', 'Pflanzen nehmen Kohlenstoffdioxid auf', 'Tiere fressen die Pflanzen', 'Das Tier stirbt, es kommt kein C-14 mehr hinzu', 'Der C-14-Anteil nimmt ab'] },
        { frage: 'Was lässt sich mit der C-14-Methode datieren?', richtig: ['ein Holzbalken', 'ein Knochen', 'ein Leinentuch'], falsch: ['ein Granitblock', 'eine Bronzemünze'], erkl: 'Das Material muss aus einem Lebewesen stammen.' },
        () => { const k = z.ganz(1, 4); return { art: 'zahl', frage: `Ein Fundstück hat noch ${de(100 / 2 ** k, 2)} % des C-14-Anteils eines lebenden Organismus. Wie alt ist es ungefähr ($T_{1/2} = 5730\\,\\text{a}$)?`, sym: 't', wert: 5730 * k, einheit: 'a', tol: 0.005, st: 0, fallen: k === 1 ? [] : [{ wert: 5730 * 2 ** k, hinweis: 'Zähle, wie oft halbiert wurde.' }], weg: [`$${tz(100 / 2 ** k, 2)}\\,\\% = \\left(\\frac12\\right)^{${k}}$`, `$t = ${k} \\cdot 5730\\,\\text{a} = ${tz(5730 * k)}\\,\\text{a}$`] }; },
      ],
      mittel: [
        () => { const p = z.aus([80, 70, 60, 40, 30, 20, 10]), w = 5730 * Math.log2(100 / p); return { art: 'zahl', frage: `Eine Holzprobe hat noch ${p} % des ursprünglichen C-14-Anteils. Wie alt ist sie ($T_{1/2} = 5730\\,\\text{a}$)?`, sym: 't', wert: w, einheit: 'a', tol: 0.01, st: 0, fallen: [{ wert: 5730 * (1 - p / 100) * 2, hinweis: 'Die Abnahme ist nicht geradlinig. Rechne mit dem Logarithmus.' }], weg: [`$t = T_{1/2} \\cdot \\frac{\\ln(100/${p})}{\\ln 2}$`, `$t \\approx 5730\\,\\text{a} \\cdot ${tz(Math.log2(100 / p), 3)} \\approx ${tz(w, 0)}\\,\\text{a}$`] }; },
        () => { const m = z.aus([48, 52, 60, 75]), d = z.aus([[-4, 1, 3, -2, 2], [2, -5, 1, 4, -2], [-1, -3, 5, 0, -1]]); return { art: 'zahl', frage: `Fünf Messungen über je 60 s ergeben ${d.map((x) => m + x).join(', ')} Impulse. Die Nullrate ist 20 je 60 s. Wie groß ist die mittlere Zählrate des Präparats je 60 s?`, wert: m - 20, einheit: 'Impulse', tol: 0.001, st: 0, fallen: [{ wert: m, hinweis: 'Die Nullrate fehlt noch.' }], weg: [`Mittelwert: $\\frac{${m * 5}}{5} = ${m}$`, `Ohne Nullrate: $${m} - 20 = ${m - 20}$`] }; },
        { frage: 'Wodurch wird die Zählung genauer?', richtig: 'durch längere Messzeit', falsch: ['durch kürzere Messzeit', 'durch Weglassen der Nullrate'] },
        { frage: 'Warum braucht man bei der C-14-Methode Kalibrierkurven?', richtig: 'Der C-14-Anteil der Luft war nicht zu allen Zeiten gleich.', falsch: ['Die Halbwertszeit ändert sich mit dem Alter der Probe.', 'Zählrohre zeigen bei alten Proben zu viel an.'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Erläutere das Prinzip der C-14-Methode.', muster: 'C-14 entsteht ständig in der Atmosphäre und gelangt über CO₂ und Nahrung in Lebewesen. Solange sie leben, ist der Anteil etwa konstant. Nach dem Tod zerfällt C-14 mit 5730 Jahren Halbwertszeit, ohne ersetzt zu werden. Aus dem Vergleich des restlichen Anteils mit dem eines lebenden Organismus folgt das Alter.', punkte: ['Entstehung und Aufnahme', 'konstanter Anteil bis zum Tod', 'Zerfall mit bekannter Halbwertszeit', 'Vergleich ergibt das Alter'] },
        { art: 'offen', frage: 'Diskutiere, warum sich ein Dinosaurierknochen nicht mit C-14 datieren lässt und warum ein 200 Jahre altes Stück nur ungenau.', muster: 'Dinosaurier starben vor über 60 Millionen Jahren, das sind über 10 000 Halbwertszeiten, vom ursprünglichen C-14 ist nichts mehr da. Nach 200 Jahren sind erst rund 2 % zerfallen, ein Unterschied in der Größe von Messunsicherheit und Schwankungen des C-14-Anteils in der Luft.', punkte: ['viel zu viele Halbwertszeiten', 'bei jungen Proben kaum Änderung', 'Messunsicherheit und Kalibrierung'] },
        { frage: 'Eine Probe wurde mit modernem Kohlenstoff verunreinigt. Wie ändert sich das bestimmte Alter?', richtig: 'Sie erscheint jünger, als sie ist.', falsch: ['Sie erscheint älter, als sie ist.', 'Das Alter bleibt richtig.'] },
        { frage: 'Zwei Proben sollen auf 0,5 Prozentpunkte genau gemessen sein. Bei welcher ist die Unsicherheit des Alters in Jahren größer?', richtig: 'bei der mit 2 % C-14-Anteil', falsch: ['bei der mit 50 % C-14-Anteil', 'bei beiden gleich'], erkl: 'Am flachen Ende der Kurve gehört zu derselben Unsicherheit ein viel größerer Zeitbereich.' },
        () => { const p = z.aus([50, 25, 12.5, 6.25]), k = Math.log2(100 / p); return { art: 'zahl', frage: `1 g Kohlenstoff aus frischem Holz hat eine Aktivität von etwa 0,23 Bq. 1 g Kohlenstoff aus einem alten Balken hat ${de((0.23 * p) / 100, 4)} Bq. Wie alt ist der Balken ungefähr ($T_{1/2} = 5730\\,\\text{a}$)?`, sym: 't', wert: 5730 * k, einheit: 'a', tol: 0.02, st: 0, weg: [`Anteil: $\\frac{${tz((0.23 * p) / 100, 4)}}{0{,}23} = ${tz(p / 100)}$`, `Das sind ${k} Halbwertszeiten: $t = ${tz(5730 * k)}\\,\\text{a}$`] }; },
      ] },
  ],
};
