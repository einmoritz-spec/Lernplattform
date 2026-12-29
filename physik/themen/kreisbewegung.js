import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
export default {
  einstieg: 'Im Kettenkarussell hängen die Sitze schräg nach außen, und in einer engen Kurve rutscht die Tasche auf dem Rücksitz zur Seite. Wer im Kreis fährt, braucht eine Kraft, die ihn auf der Bahn hält.',
  abschnitte: [
    { titel: 'Im Kreis mit gleichem Tempo', teile: [
      'Bewegungen unterscheidet man nach der **Bahnform** (geradlinig, kreisförmig, krummlinig) und nach der **Bewegungsart** (gleichförmig, beschleunigt, verzögert). Bei der **gleichförmigen Kreisbewegung** läuft ein Körper auf einem Kreis, und der Betrag seiner Geschwindigkeit bleibt gleich.',
      'Die Zeit für eine volle Runde heißt **Umlaufzeit** $T$. Sie ist für jede Runde gleich. Die **Frequenz** $f$ gibt an, wie viele Runden in einer Sekunde durchlaufen werden.',
      { art: 'formel', tex: '\\begin{gathered} f = \\frac{1}{T} \\\\ v = \\frac{2\\pi r}{T} \\end{gathered}', groessen: [['f', 'Frequenz (Drehzahl)', '1/s = Hz'], ['T', 'Umlaufzeit', 's'], ['r', 'Radius der Kreisbahn', 'm'], ['v', 'Bahngeschwindigkeit', 'm/s']], text: 'In einer Runde legt der Körper den Kreisumfang $2\\pi r$ zurück.' },
      'Auf einer Drehscheibe haben alle Punkte dieselbe Umlaufzeit. Weiter außen ist der Kreis länger, also ist dort die Bahngeschwindigkeit größer.',
      { art: 'mehr', titel: 'Winkelgeschwindigkeit', teile: ['Die **Winkelgeschwindigkeit** $\\omega$ gibt an, welchen Winkel im Bogenmaß der Körper je Sekunde überstreicht. Eine volle Runde entspricht $2\\pi$.', '$\\omega = \\frac{2\\pi}{T}$ und damit $v = \\omega \\cdot r$'] },
    ] },
    { titel: 'Warum die Bewegung beschleunigt ist', teile: [
      'Die Geschwindigkeit hat einen Betrag und eine Richtung. Auf der Kreisbahn zeigt sie immer tangential, also in die Richtung der Berührgeraden an den Kreis. Die Richtung ändert sich ständig. Deshalb ist auch die gleichförmige Kreisbewegung eine **beschleunigte Bewegung**.',
      'Die Beschleunigung zeigt immer zum Mittelpunkt des Kreises. Sie heißt **Radialbeschleunigung**.',
      { art: 'formel', tex: 'a_r = \\frac{v^2}{r}', groessen: [['a_r', 'Radialbeschleunigung', 'm/s²'], ['v', 'Bahngeschwindigkeit', 'm/s'], ['r', 'Radius', 'm']] },
      { art: 'irrtum', falsch: 'Bei gleichbleibendem Tempo gibt es keine Beschleunigung.', richtig: 'Beschleunigt ist jede Bewegung, bei der sich der Betrag oder die Richtung der Geschwindigkeit ändert.' },
    ] },
    { titel: 'Die Radialkraft', teile: [
      'Nach dem Grundgesetz gehört zu jeder Beschleunigung eine resultierende Kraft. Bei der Kreisbewegung zeigt sie zum Mittelpunkt und heißt **Radialkraft** oder Zentripetalkraft.',
      { art: 'formel', tex: 'F_r = m \\cdot a_r = \\frac{m \\cdot v^2}{r}', groessen: [['F_r', 'Radialkraft', 'N'], ['m', 'Masse', 'kg'], ['v', 'Bahngeschwindigkeit', 'm/s'], ['r', 'Radius', 'm']] },
      'Die Radialkraft ist keine zusätzliche Kraftart. Irgendeine vorhandene Kraft übernimmt diese Aufgabe.',
      { art: 'tabelle', kopf: ['Bewegung', 'Was wirkt als Radialkraft?'], zeilen: [['Ball an der Schnur', 'Zugkraft der Schnur'], ['Auto in der ebenen Kurve', 'Haftreibung zwischen Reifen und Straße'], ['Mond um die Erde', 'Anziehungskraft der Erde'], ['Wäsche in der Schleuder', 'Kraft der Trommelwand']] },
      { art: 'modul', laden: () => import('../module/kreisbewegung-schnur.js'), titel: 'Kugel an der Schnur', text: 'Ändere Masse, Radius und Umlaufzeit und beobachte die Radialkraft. Lass dann die Schnur reißen. In welche Richtung fliegt die Kugel?' },
      'Reißt die Schnur, fehlt die Radialkraft. Die Kugel fliegt wegen ihrer Trägheit tangential geradeaus weiter, nicht vom Mittelpunkt weg.',
      { art: 'mehr', titel: 'Und die Fliehkraft?', teile: [
        'Sitzt du im Karussell oder im Auto, beschreibst du die Bewegung oft vom Fahrzeug aus. Dieses Bezugssystem dreht sich und ist kein Inertialsystem. Darin scheint dich eine **Fliehkraft** nach außen zu drücken. Sie heißt Scheinkraft, weil kein Körper sie ausübt.',
        'Von der Straße aus gesehen willst du geradeaus weiter. Die Autotür oder der Sitz drückt dich nach innen auf die Kreisbahn.',
      ] },
    ] },
    { titel: 'Sicher durch die Kurve', teile: [
      'Auf ebener Straße liefert die Haftreibung die Radialkraft. Sie ist höchstens $\\mu_H \\cdot m \\cdot g$. Aus $\\frac{m v^2}{r} \\le \\mu_H \\cdot m \\cdot g$ folgt die höchste mögliche Geschwindigkeit:',
      { art: 'formel', tex: 'v_{max} = \\sqrt{\\mu_H \\cdot g \\cdot r}', groessen: [['v_{max}', 'höchste Geschwindigkeit in der Kurve', 'm/s'], ['\\mu_H', 'Haftreibungszahl', ''], ['g', 'Ortsfaktor', '9,81 m/s²'], ['r', 'Kurvenradius', 'm']], text: 'Die Masse kürzt sich.' },
      { art: 'modul', laden: () => import('../module/kreisbewegung-kurve.js'), titel: 'Auto in der Kurve', text: 'Finde für nasse Straße und Eis das höchste Tempo, bei dem das Auto in der Spur bleibt.' },
      'Weil $v$ quadratisch eingeht, braucht doppeltes Tempo die vierfache Radialkraft. In **Steilkurven** auf Radbahnen ist die Fahrbahn nach innen geneigt. Dann liefert auch die Kraft der Bahn auf das Rad einen Anteil zum Mittelpunkt.',
    ] },
  ],
  versuche: [
    { titel: 'Die Murmel im Ring', frage: 'Wohin rollt eine Murmel, wenn ihre Führung plötzlich endet?',
      material: ['ein Teller mit hohem Rand oder ein Reifen aus Pappe, aus dem ein Viertel herausgeschnitten ist', 'eine Murmel', 'ein glatter Tisch'],
      schritte: ['Lege den aufgeschnittenen Ring flach auf den Tisch.', 'Zeichne deine Vermutung für den Weg nach der Öffnung auf.', 'Stoße die Murmel innen am Ring entlang an.', 'Beobachte sie an der Öffnung, am besten mit einem Video von oben.'],
      beobachtung: 'Die Murmel läuft am Rand entlang im Bogen und rollt an der Öffnung geradeaus weiter, in Richtung der Tangente. Sie fliegt nicht vom Mittelpunkt weg und setzt den Kreis nicht fort. Auf unebenem Tisch kann sie leicht abweichen.',
      auswertung: ['Solange der Rand sie nach innen drückt, ändert sich die Richtung. Ohne diese Kraft bewegt sie sich wegen der Trägheit geradlinig.'] },
    { titel: 'Münzen auf der Drehscheibe', frage: 'Welche Münze rutscht zuerst herunter, die innere oder die äußere?',
      material: ['ein Drehteller oder ein Drehstuhl mit flacher Unterlage aus Pappe', 'zwei gleiche Münzen'],
      sicherheit: 'Drehe nur langsam und setze dich nicht selbst auf den drehenden Stuhl.',
      schritte: ['Lege eine Münze nahe an die Mitte und eine an den Rand.', 'Drehe die Scheibe aus der Ruhe langsam immer schneller.', 'Beobachte, welche Münze zuerst rutscht.'],
      beobachtung: 'Die äußere Münze rutscht zuerst, die innere bleibt länger liegen. Die Drehung von Hand ist etwas ruckartig, deshalb gelingt der Versuch nicht jedes Mal gleich sauber.',
      auswertung: ['Beide haben dieselbe Umlaufzeit. Außen ist die nötige Radialkraft $m \\cdot \\frac{4\\pi^2 r}{T^2}$ größer. Die höchste Haftreibung ist für beide gleich, außen wird sie zuerst überschritten.'] },
  ],
  merken: [
    { titel: 'Umlaufzeit und Tempo', text: '$f = \\frac{1}{T}$ und $v = \\frac{2\\pi r}{T}$' },
    { titel: 'Beschleunigt', text: 'Die Richtung der Geschwindigkeit ändert sich ständig. $a_r = \\frac{v^2}{r}$, gerichtet zum Mittelpunkt.' },
    { titel: 'Radialkraft', text: '$F_r = \\frac{m v^2}{r}$ zeigt zum Mittelpunkt. Sie wird von Schnur, Reibung, Gravitation oder einer Wand aufgebracht.' },
    { titel: 'Ohne Radialkraft', text: 'Der Körper bewegt sich tangential geradeaus weiter.' },
    { titel: 'Kurve', text: '$v_{max} = \\sqrt{\\mu_H g r}$. Nässe und Eis senken das sichere Tempo.' },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Kreisbahn verstehen', text: 'Richtungen und Zusammenhänge erkennen',
      leicht: [
        { frage: 'In welche Richtung zeigt die Geschwindigkeit bei einer Kreisbewegung?', richtig: 'entlang der Tangente', falsch: ['zum Mittelpunkt', 'vom Mittelpunkt weg'], warum: { 'zum Mittelpunkt': 'Dorthin zeigen Beschleunigung und Radialkraft.' } },
        { frage: 'In welche Richtung zeigt die Radialkraft?', richtig: 'zum Mittelpunkt', falsch: ['nach außen', 'in Bewegungsrichtung'], warum: { 'nach außen': 'Eine Kraft nach außen würde den Körper nicht auf den Kreis lenken.', 'in Bewegungsrichtung': 'Dann würde der Körper schneller.' } },
        { art: 'zuordnen', frage: 'Was wirkt als Radialkraft?', paare: [['Erde um die Sonne', 'Gravitationskraft'], ['Fahrrad in der ebenen Kurve', 'Haftreibung'], ['Hammer beim Hammerwurf vor dem Loslassen', 'Zugkraft des Drahtes']] },
        { art: 'sortieren', frage: 'Ist die Bewegung beschleunigt?', gruppen: { ja: ['Karussell dreht sich gleichmäßig', 'Auto bremst auf gerader Straße', 'Auto fährt mit 30 km/h durch eine Kurve'], nein: ['Zug fährt geradeaus mit 100 km/h', 'Buch liegt auf dem Tisch'] } },
        { frage: 'Ein Rad dreht sich 5-mal je Sekunde. Wie groß ist die Umlaufzeit?', richtig: '0,2 s', falsch: ['5 s', '0,5 s'], warum: { '5 s': 'T ist der Kehrwert der Frequenz.' } },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Bei der gleichförmigen Kreisbewegung bleibt der {Betrag} der Geschwindigkeit gleich, ihre {Richtung} ändert sich ständig.', dazu: ['Masse', 'Einheit'] },
      ],
      mittel: [
        { frage: 'Du verdoppelst bei gleichem Radius das Tempo. Wie ändert sich die nötige Radialkraft?', richtig: 'Sie wird viermal so groß.', falsch: ['Sie wird doppelt so groß.', 'Sie bleibt gleich.'], warum: { 'Sie wird doppelt so groß.': 'v steht im Quadrat.' } },
        { frage: 'Zwei Kinder sitzen auf einem Karussell, eines 1 m, eines 2 m von der Mitte entfernt. Was gilt für das äußere Kind?', richtig: 'gleiche Umlaufzeit, doppelte Bahngeschwindigkeit', falsch: ['doppelte Umlaufzeit, gleiche Bahngeschwindigkeit', 'gleiche Umlaufzeit, gleiche Bahngeschwindigkeit'] },
        { frage: 'Ein Hammerwerfer lässt den Hammer los. Wie bewegt sich der Hammer unmittelbar danach, von oben gesehen?', richtig: 'geradlinig in Richtung der Tangente', falsch: ['geradlinig vom Mittelpunkt weg', 'weiter auf einer Kreisbahn'], warum: { 'geradlinig vom Mittelpunkt weg': 'Beim Loslassen zeigt die Geschwindigkeit tangential.' } },
        { frage: 'Bei gleichem Tempo wird der Kurvenradius halb so groß. Die nötige Radialkraft wird …', richtig: 'doppelt so groß', falsch: ['halb so groß', 'viermal so groß'] },
        { frage: 'Ein leerer und ein voll beladener Wagen fahren auf derselben Straße durch dieselbe Kurve. Wer darf schneller fahren, wenn nur die Haftreibung zählt?', richtig: 'beide gleich schnell', falsch: ['der leere', 'der beladene'], erkl: 'Die Masse steht auf beiden Seiten und kürzt sich. In Wirklichkeit kann ein hoch beladener Wagen zusätzlich kippen.' },
        { frage: 'Von welchem Bezugssystem aus spricht man von einer Fliehkraft?', richtig: 'vom mitdrehenden', falsch: ['von der ruhenden Straße', 'von jedem Inertialsystem'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre, wie eine Wäscheschleuder das Wasser aus der Wäsche holt, ohne von einer Fliehkraft zu sprechen.', muster: 'Die Trommelwand drückt die Wäsche zur Mitte und zwingt sie auf die Kreisbahn. Durch die Löcher kann die Wand auf das Wasser dort keine Kraft ausüben. Das Wasser bewegt sich wegen seiner Trägheit tangential weiter und verlässt die Trommel.', punkte: ['Wand liefert Radialkraft für die Wäsche', 'an den Löchern fehlt die Kraft auf das Wasser', 'Wasser fliegt tangential weiter'] },
        { art: 'offen', frage: 'Warum ist die Beschilderung „bei Nässe 80“ vor Kurven sinnvoll?', muster: 'In der Kurve muss die Haftreibung die Radialkraft m·v²/r liefern. Bei Nässe ist die Haftreibungszahl kleiner und damit die höchste Haftreibung. Die höchste sichere Geschwindigkeit ist kleiner. Weil v quadratisch eingeht, hilft schon etwas weniger Tempo viel.', punkte: ['Haftreibung liefert Radialkraft', 'bei Nässe ist sie kleiner', 'v geht quadratisch ein'] },
        { frage: 'Ein Körper läuft an einer Schnur im Kreis. Masse und Tempo werden verdoppelt, der Radius auch. Wie ändert sich die Radialkraft?', richtig: 'auf das Vierfache', falsch: ['auf das Doppelte', 'auf das Achtfache', 'gar nicht'], weg: ['$F = \\frac{2m \\cdot (2v)^2}{2r} = 4 \\cdot \\frac{m v^2}{r}$'] },
      ] },
    { id: 'rechnen', titel: 'Kreisbewegung berechnen', text: 'Umlaufzeit, Tempo und Radialkraft',
      leicht: [
        () => { const n = z.aus([10, 20, 25, 40]), T = z.aus([1.5, 2, 3, 4]); return { art: 'zahl', frage: `Ein Karussell braucht für ${n} Runden ${de(n * T)} s. Wie groß ist die Umlaufzeit?`, sym: 'T', wert: T, einheit: 's', st: 1, fallen: [{ wert: n * T * n, hinweis: 'Teile die Zeit durch die Zahl der Runden.' }, { wert: 1 / T, hinweis: 'Das ist die Frequenz.' }], weg: [`$T = \\frac{${tz(n * T)}\\,\\text{s}}{${n}} = ${tz(T)}\\,\\text{s}$`] }; },
        () => { const T = z.aus([0.2, 0.25, 0.5, 2, 4, 5]); return { art: 'zahl', frage: `Die Umlaufzeit beträgt ${de(T)} s. Wie groß ist die Frequenz?`, sym: 'f', wert: 1 / T, einheit: 'Hz', st: 2, fallen: [{ wert: T, hinweis: 'Die Frequenz ist der Kehrwert.' }], weg: [`$f = \\frac{1}{T} = \\frac{1}{${tz(T)}\\,\\text{s}} = ${tz(1 / T)}\\,\\text{Hz}$`] }; },
        () => { const m = z.ganz(1, 6), v = z.ganz(2, 8), r = z.aus([2, 4, 5]), F = (m * v * v) / r; return { art: 'zahl', frage: `Ein Körper mit ${m} kg bewegt sich mit ${v} m/s auf einem Kreis mit ${r} m Radius. Wie groß ist die Radialkraft?`, gegeben: [['m', `${m} kg`], ['v', `${v} m/s`], ['r', `${r} m`]], sym: 'F_r', wert: F, einheit: 'N', fallen: [{ wert: (m * v) / r, hinweis: 'Die Geschwindigkeit wird quadriert.' }, { wert: m * v * v * r, hinweis: 'Durch den Radius wird geteilt.' }], weg: [`$F_r = \\frac{m v^2}{r} = \\frac{${m}\\,\\text{kg} \\cdot (${v}\\,\\text{m/s})^2}{${r}\\,\\text{m}} = ${tz(F, 2)}\\,\\text{N}$`] }; },
      ],
      mittel: [
        () => { const r = z.ganz(2, 8), T = z.aus([4, 5, 6, 8, 10]), v = r2((2 * Math.PI * r) / T); return { art: 'zahl', frage: `Eine Gondel fährt auf einem Kreis mit ${r} m Radius. Eine Runde dauert ${T} s. Wie groß ist die Bahngeschwindigkeit?`, sym: 'v', wert: v, einheit: 'm/s', tol: 0.01, st: 2, fallen: [{ wert: r2(r / T), hinweis: 'Der Weg einer Runde ist der Umfang 2πr.' }, { wert: r2((Math.PI * r) / T), hinweis: 'Der Umfang ist 2πr, nicht πr.' }], weg: [`$v = \\frac{2\\pi r}{T} = \\frac{2\\pi \\cdot ${r}\\,\\text{m}}{${T}\\,\\text{s}} \\approx ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        () => { const m = z.schritt(800, 1600, 200), k = z.aus([36, 54, 72]), v = k / 3.6, r = z.aus([50, 75, 100]), F = Math.round((m * v * v) / r); return { art: 'zahl', frage: `Ein Auto (${m} kg) fährt mit ${k} km/h durch eine Kurve mit ${r} m Radius. Welche Radialkraft ist nötig?`, sym: 'F_r', wert: F, einheit: 'N', tol: 0.01, fallen: [{ wert: Math.round((m * k * k) / r), hinweis: 'Rechne km/h zuerst in m/s um.' }, { wert: Math.round((m * v) / r), hinweis: 'v muss quadriert werden.' }], weg: [`$v = ${k} : 3{,}6\\,\\text{m/s} = ${v}\\,\\text{m/s}$`, `$F_r = \\frac{m v^2}{r} = \\frac{${m} \\cdot ${v}^2}{${r}}\\,\\text{N} \\approx ${tz(F, 0)}\\,\\text{N}$`] }; },
        () => { const m = z.aus([0.1, 0.2, 0.5]), r = z.aus([0.5, 0.8, 1]), v = z.aus([3, 4, 5, 6]), F = r2((m * v * v) / r); return { art: 'zahl', frage: `Eine Schnur hält eine Kugel (${m * 1000} g) auf einem Kreis mit ${de(r)} m Radius. Die Zugkraft ist ${de(F)} N, die Gewichtskraft bleibt unbeachtet. Wie schnell ist die Kugel?`, sym: 'v', wert: v, einheit: 'm/s', tol: 0.01, st: 1, fallen: [{ wert: v * v, hinweis: 'Am Ende fehlt die Wurzel.' }], weg: ['$v = \\sqrt{\\frac{F_r \\cdot r}{m}}$', `$v = \\sqrt{\\frac{${tz(F)}\\,\\text{N} \\cdot ${tz(r)}\\,\\text{m}}{${tz(m)}\\,\\text{kg}}} \\approx ${v}\\,\\text{m/s}$`] }; },
      ],
      schwer: [
        () => { const mu = z.aus([0.1, 0.4, 0.5, 0.8]), r = z.aus([30, 50, 80, 120]), v = Math.sqrt(mu * 9.81 * r), k = r1(v * 3.6); return { art: 'zahl', frage: `Wie schnell darf ein Auto höchstens durch eine ebene Kurve mit ${r} m Radius fahren, wenn $\\mu_H = ${tz(mu)}$ ist? Gib das Ergebnis in km/h an. ($g = 9{,}81\\,\\text{m/s}^2$)`, sym: 'v_{max}', wert: k, einheit: 'km/h', tol: 0.01, st: 1, fallen: [{ wert: r1(v), hinweis: 'Das ist der Wert in m/s. Multipliziere mit 3,6.' }, { wert: r1(mu * 9.81 * r * 3.6), hinweis: 'Die Wurzel fehlt.' }], weg: ['$\\frac{m v^2}{r} = \\mu_H m g$, also $v = \\sqrt{\\mu_H g r}$', `$v = \\sqrt{${tz(mu)} \\cdot 9{,}81\\,\\text{m/s}^2 \\cdot ${r}\\,\\text{m}} \\approx ${tz(v, 2)}\\,\\text{m/s} \\approx ${tz(k, 1)}\\,\\text{km/h}$`] }; },
        () => { const r = z.aus([3, 4, 5, 6]), T = z.aus([4, 5, 6]), v = (2 * Math.PI * r) / T, a = r2((v * v) / r); return { art: 'zahl', frage: `Ein Kind sitzt ${r} m von der Mitte eines Karussells, das in ${T} s eine Runde dreht. Wie groß ist seine Radialbeschleunigung?`, sym: 'a_r', wert: a, einheit: 'm/s²', tol: 0.01, st: 2, fallen: [{ wert: r2(v), hinweis: 'Das ist erst die Bahngeschwindigkeit.' }, { wert: r2(v / r), hinweis: 'v muss quadriert werden.' }], weg: [`$v = \\frac{2\\pi r}{T} \\approx ${tz(v, 2)}\\,\\text{m/s}$`, `$a_r = \\frac{v^2}{r} \\approx ${tz(a, 2)}\\,\\text{m/s}^2$`] }; },
        () => { const d = z.aus([50, 56, 60]), n = z.aus([600, 900, 1200, 1400]), f = n / 60, v = 2 * Math.PI * (d / 200) * f, w = r1(v); return { art: 'zahl', frage: `Die Trommel einer Waschmaschine hat ${d} cm Durchmesser und dreht sich beim Schleudern ${n}-mal je Minute. Wie schnell bewegt sich ein Punkt der Trommelwand?`, sym: 'v', wert: w, einheit: 'm/s', tol: 0.01, st: 1, fallen: [{ wert: r1(v * 60), hinweis: 'Rechne die Drehzahl auf eine Sekunde um.' }, { wert: r1(2 * v), hinweis: 'Der Radius ist der halbe Durchmesser.' }], weg: [`$r = ${tz(d / 200)}\\,\\text{m}$, $f = \\frac{${n}}{60\\,\\text{s}} = ${tz(f, 2)}\\,\\text{Hz}$`, `$v = 2\\pi r f \\approx ${tz(w, 1)}\\,\\text{m/s}$`] }; },
      ] },
  ],
};
