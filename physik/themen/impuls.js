import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const kl = (v) => (v < 0 ? `(${tz(v)})` : tz(v));

export default {
  einstieg: 'Auf einem Rollbrett wirfst du einen schweren Ball nach vorn und rollst dabei nach hinten, obwohl dich niemand schiebt. Eine Größe erklärt das, ohne dass du die Kräfte beim Werfen kennen musst.',
  abschnitte: [
    { titel: 'Der Impuls', teile: [
      'Ein schneller oder schwerer Körper ist schwer anzuhalten. Dafür gibt es die Größe **Impuls**:',
      { art: 'formel', tex: '\\vec p = m \\cdot \\vec v', groessen: [['p', 'Impuls', 'kg·m/s = N·s'], ['m', 'Masse', 'kg'], ['v', 'Geschwindigkeit', 'm/s']] },
      'Der Impuls ist ein **Vektor** mit der Richtung der Geschwindigkeit. Auf einer Geraden legst du eine positive Richtung fest, Bewegungen in die Gegenrichtung bekommen ein Minuszeichen. Er ist eine **Zustandsgröße**: Er beschreibt den Körper in einem Augenblick.',
      'Newton hat sein Grundgesetz mit dem Impuls formuliert: Die resultierende Kraft ist gleich der Änderung des Impulses je Zeit, $\\vec F = \\frac{\\Delta \\vec p}{\\Delta t}$. Bei gleichbleibender Masse ist das dasselbe wie $\\vec F = m \\vec a$.',
      'Für dieselbe Impulsänderung genügt eine kleine Kraft, wenn sie lange wirkt. Deshalb haben Autos eine **Knautschzone**, Gurte geben etwas nach, und beim Landen gehst du in die Knie.',
      { art: 'modul', laden: () => import('../module/impuls-kraftstoss.js'), titel: 'Aufprall kurz oder lang', text: 'Halte das Tempo fest und verlängere die Dauer des Abbremsens. Vergleiche Kraft und Fläche.' },
      { art: 'mehr', titel: 'Nur eA: Kraftstoß', teile: [
        'Das Produkt aus Kraft und Wirkungsdauer heißt **Kraftstoß** $\\vec F \\cdot \\Delta t = \\Delta \\vec p$. Er ist eine **Prozessgröße**. Ändert sich die Kraft während des Stoßes, ist er die Fläche unter dem $F(t)$-Diagramm, mathematisch $\\int F(t)\\,\\mathrm{d}t$.',
      ] },
    ] },
    { titel: 'Impulserhaltung', teile: [
      'Zwei Wagen stoßen zusammen. Nach dem Wechselwirkungsgesetz sind die Kräfte aufeinander gleich groß und entgegengesetzt, und sie wirken gleich lange. Was der eine an Impuls gewinnt, verliert der andere.',
      { art: 'merke', titel: 'Impulserhaltungssatz', text: 'In einem abgeschlossenen System, auf das von außen keine resultierende Kraft wirkt, bleibt die Vektorsumme aller Impulse gleich: $\\vec p_{vorher} = \\vec p_{nachher}$.' },
      'Ob ein System so abgeschlossen ist, hängt von seiner Grenze ab. Für einen fallenden Stein allein gilt der Satz nicht, denn die Erde zieht von außen. Bei einem kurzen Stoß auf waagerechter Bahn sind die äußeren Einflüsse meist vernachlässigbar.',
      'Der Satz gilt auch, wenn Energie in Wärme oder Verformung geht. Darin ist er allgemeiner anwendbar als die Erhaltung der mechanischen Energie.',
      '**Rückstoß:** Sind zwei Körper zuerst in Ruhe und stoßen sich dann ab, ist die Summe der Impulse weiterhin null: $m_1 v_1 + m_2 v_2 = 0$. So bewegen sich Tintenfische, Raketen und Düsenflugzeuge: Sie stoßen Wasser oder Gas nach hinten aus und erhalten Impuls nach vorn. Eine Rakete braucht dafür keine Luft zum Abstützen.',
      { art: 'irrtum', falsch: 'Eine Rakete stößt sich am Startplatz oder an der Luft ab.', richtig: 'Sie stößt sich an ihrem eigenen Treibgas ab. Deshalb arbeitet sie auch im leeren Weltraum.' },
    ] },
    { titel: 'Stöße', teile: [
      'Bei einem **zentralen** Stoß bewegen sich beide Körper auf der Geraden durch ihre Mittelpunkte. Man unterscheidet zwei Grenzfälle:',
      { art: 'bild', src: 'bilder/impuls.webp', breit: 390, alt: 'Fünf Stahlkugeln hängen nebeneinander an Fäden in einem Metallgestell.',
        unterschrift: 'Kugelstoßpendel: Lässt du links eine Kugel anstoßen, fliegt rechts genau eine weg. So bleiben Impuls und Bewegungsenergie zugleich erhalten.',
        quelle: { titel: 'Kugelstoßpendel, Dekoration', urheber: 'GeoTrinity', lizenz: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Kugelsto%C3%9Fpendel%2C_Dekoration.jpg', aenderung: 'verkleinert' } },
      { art: 'tabelle', kopf: ['Stoß', 'Danach', 'Bewegungsenergie'], zeilen: [['vollkommen elastisch', 'Die Körper trennen sich wieder, nichts bleibt verformt.', 'bleibt erhalten'], ['vollkommen unelastisch', 'Beide bewegen sich gemeinsam mit derselben Geschwindigkeit.', 'nimmt ab, ein Teil wird zu Wärme und Verformung']] },
      'Für den vollkommen unelastischen Stoß folgt aus der Impulserhaltung direkt die gemeinsame Geschwindigkeit:',
      { art: 'formel', tex: 'u = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}', groessen: [['u', 'gemeinsame Geschwindigkeit danach', 'm/s'], ['v_1, v_2', 'Geschwindigkeiten vorher, mit Vorzeichen', 'm/s']] },
      { art: 'modul', laden: () => import('../module/impuls-stoss.js'), titel: 'Zwei Wagen stoßen', text: 'Vergleiche elastisch und unelastisch bei gleichen Startwerten. Stelle auch gleiche Massen ein und lass einen Wagen ruhen.' },
      { art: 'mehr', titel: 'Nur eA: Geschwindigkeiten nach dem elastischen Stoß', teile: [
        'Zwei Gleichungen für zwei Unbekannte: $m_1 v_1 + m_2 v_2 = m_1 u_1 + m_2 u_2$ und $\\frac{m_1}{2} v_1^2 + \\frac{m_2}{2} v_2^2 = \\frac{m_1}{2} u_1^2 + \\frac{m_2}{2} u_2^2$.',
        'Sortiere nach den Körpern: $m_1 (v_1 - u_1) = m_2 (u_2 - v_2)$ und $m_1 (v_1^2 - u_1^2) = m_2 (u_2^2 - v_2^2)$. Teilst du die zweite durch die erste, folgt $v_1 + u_1 = v_2 + u_2$. Damit erhältst du:',
        { art: 'formel', tex: '\\begin{gathered}u_1 = \\frac{(m_1 - m_2) v_1 + 2 m_2 v_2}{m_1 + m_2}\\\\[4pt] u_2 = \\frac{(m_2 - m_1) v_2 + 2 m_1 v_1}{m_1 + m_2}\\end{gathered}', groessen: [['u_1, u_2', 'Geschwindigkeiten nach dem Stoß', 'm/s']] },
        'Sonderfälle: Bei gleichen Massen tauschen die Körper ihre Geschwindigkeiten. Trifft ein leichter Körper auf eine viel schwerere ruhende Wand, kehrt sich seine Geschwindigkeit nahezu um, sein Impuls ändert sich um fast $2 m v$.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Rückstoß mit dem Luftballon', frage: 'Was treibt den Ballon an?',
      material: ['Luftballon', 'Trinkhalm', '5 m dünne Schnur', 'Klebeband'],
      schritte: ['Fädle die Schnur durch den Halm und spanne sie waagerecht.', 'Puste den Ballon auf, halte ihn zu und klebe ihn an den Halm.', 'Lass los. Wiederhole mit mehr und mit weniger Luft.'],
      beobachtung: 'Der Ballon saust entgegen der Ausströmrichtung an der Schnur entlang. Mit mehr Luft kommt er weiter. Er wird nach dem Ende des Ausströmens durch Reibung schnell langsamer.',
      auswertung: ['Die ausströmende Luft erhält Impuls nach hinten, der Ballon gleich viel nach vorn. Schnur und Luftwiderstand sind äußere Kräfte, deshalb gilt die Erhaltung nur näherungsweise.'] },
    { titel: 'Münzen stoßen', frage: 'Was passiert mit Impuls und Geschwindigkeit beim Stoß gleicher und ungleicher Massen?',
      material: ['glatte Tischplatte', 'zwei gleiche Münzen und eine deutlich schwerere', 'Lineal als Führung'],
      schritte: ['Lege eine Münze ruhend an das Lineal.', 'Schnippe eine gleiche Münze mittig dagegen.', 'Wiederhole mit der schweren gegen die leichte und mit der leichten gegen die schwere.'],
      beobachtung: 'Bei gleichen Münzen bleibt die stoßende fast liegen und die getroffene läuft weiter. Die schwere Münze läuft der getroffenen hinterher. Die leichte prallt an der schweren zurück. Weil man selten genau mittig trifft, weichen die Münzen oft etwas seitlich ab.',
      auswertung: ['Das Verhalten passt zum nahezu elastischen Stoß: gleiche Massen tauschen die Geschwindigkeit. Die Reibung auf dem Tisch bremst erst nach dem Stoß merklich.'] },
  ],
  merken: [
    { titel: 'Impuls', text: '$\\vec p = m \\vec v$, ein Vektor in Richtung der Geschwindigkeit. Einheit kg·m/s oder N·s.' },
    { titel: 'Kraft und Impuls', text: '$\\vec F = \\frac{\\Delta \\vec p}{\\Delta t}$. Längere Bremsdauer bedeutet kleinere Kraft.' },
    { titel: 'Impulserhaltung', text: 'Ohne resultierende äußere Kraft bleibt der Gesamtimpuls eines Systems gleich, auch bei Verformung und Reibung zwischen den Teilen.' },
    { titel: 'Rückstoß', text: 'Aus der Ruhe: $m_1 v_1 = -m_2 v_2$. Der leichtere Teil wird schneller.' },
    { titel: 'Unelastischer Stoß', text: 'Gemeinsame Geschwindigkeit $u = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$, Bewegungsenergie nimmt ab.' },
    { titel: 'Elastischer Stoß', text: 'Impuls und Bewegungsenergie bleiben erhalten. Gleiche Massen tauschen ihre Geschwindigkeiten.' },
  ],
  uebungen: [
    { id: 'impuls', titel: 'Impuls und Kraft', text: 'Impuls berechnen und Änderungen deuten',
      leicht: [
        () => { const m = z.ganz(2, 9) * 100, v = z.ganz(5, 30); return { art: 'zahl', frage: `Welchen Impuls hat ein Kleinwagen von ${m + 500} kg bei ${v} m/s?`, sym: 'p', wert: (m + 500) * v, einheit: 'kg·m/s', fallen: [{ wert: ((m + 500) * v * v) / 2, hinweis: 'Das ist die Bewegungsenergie.' }], weg: [`$p = m v = ${m + 500} \\cdot ${v}\\,\\text{kg·m/s} = ${tz((m + 500) * v)}\\,\\text{kg·m/s}$`] }; },
        { frage: 'Welche Richtung hat der Impuls eines Körpers?', richtig: 'die Richtung seiner Geschwindigkeit', falsch: ['die Richtung der Kraft auf ihn', 'gar keine, er ist eine Zahl'] },
        { frage: 'Ein Lkw steht, ein Fahrrad rollt langsam. Wer hat den größeren Impulsbetrag?', richtig: 'das Fahrrad', falsch: ['der Lkw', 'beide gleich'], warum: { 'der Lkw': 'Seine Geschwindigkeit ist null, also auch sein Impuls.' } },
        { frage: 'Welche Einheit passt zum Impuls?', richtig: 'N·s', falsch: ['N/s', 'J', 'N·m'] },
        { frage: 'Warum gibt es Knautschzonen?', richtig: 'Sie verlängern die Dauer des Abbremsens und verkleinern so die Kraft.', falsch: ['Sie verkleinern die Impulsänderung und damit auch die Kraft beim Aufprall.', 'Sie machen den Stoß elastisch, sodass das Auto sanft zurückprallt.'], warum: { 'Sie verkleinern die Impulsänderung und damit auch die Kraft beim Aufprall.': 'Vom Anfangstempo bis zum Stillstand ändert sich der Impuls immer gleich viel.' } },
      ],
      mittel: [
        () => { const m = z.aus([60, 70, 80]), v = z.aus([10, 15, 20]), t = z.aus([0.1, 0.2, 0.4]); return { art: 'zahl', frage: `Ein Fahrer (${m} kg) wird aus ${v} m/s in ${de(t)} s zum Stillstand gebracht. Wie groß ist die mittlere Kraft auf ihn?`, sym: 'F', wert: (m * v) / t, einheit: 'N', st: 0, fallen: [{ wert: m * v * t, hinweis: 'Durch die Zeit wird geteilt.' }, { wert: m * v, hinweis: 'Das ist die Impulsänderung, noch nicht die Kraft.' }], weg: [`$\\Delta p = m v = ${m * v}\\,\\text{kg·m/s}$`, `$F = \\frac{\\Delta p}{\\Delta t} = \\frac{${m * v}}{${tz(t)}}\\,\\text{N} = ${tz((m * v) / t, 0)}\\,\\text{N}$`] }; },
        () => { const F = z.aus([200, 300, 500]), ms = z.aus([8, 10, 20]), g = z.aus([50, 100]), v = (F * ms) / g; return { art: 'zahl', frage: `Beim Abschlag wirkt ${ms} ms lang eine mittlere Kraft von ${F} N auf einen ruhenden Ball von ${g} g. Wie schnell ist er danach?`, sym: 'v', wert: v, einheit: 'm/s', fallen: [{ wert: (F * ms * 1000) / g, hinweis: 'Millisekunden in Sekunden umrechnen.' }, { wert: v / 1000, hinweis: 'Gramm in Kilogramm umrechnen.' }], weg: [`$F \\Delta t = m v$`, `$v = \\frac{${F}\\,\\text{N} \\cdot ${tz(ms / 1000)}\\,\\text{s}}{${tz(g / 1000)}\\,\\text{kg}} = ${tz(v)}\\,\\text{m/s}$`] }; },
        { frage: 'Ein Ball trifft mit 10 m/s senkrecht auf eine Wand und kommt mit 10 m/s zurück. Er wiegt 0,5 kg. Wie groß ist der Betrag seiner Impulsänderung?', richtig: '10 kg·m/s', falsch: ['0 kg·m/s', '5 kg·m/s', '20 kg·m/s'], warum: { '0 kg·m/s': 'Der Impuls ist ein Vektor. Aus +5 wird −5.', '5 kg·m/s': 'Das wäre der Fall, wenn der Ball liegen bliebe.' } },
      ],
      schwer: [
        () => { const m = z.aus([0.4, 0.5]), v1 = z.aus([20, 24]), v2 = z.aus([12, 16]), ms = z.aus([20, 40]); const F = (m * (v1 + v2) * 1000) / ms; return { art: 'zahl', frage: `Ein Ball (${de(m)} kg) kommt mit ${v1} m/s angeflogen und wird mit ${v2} m/s in die Gegenrichtung zurückgeschossen. Der Kontakt dauert ${ms} ms. Wie groß ist die mittlere Kraft?`, sym: 'F', wert: F, einheit: 'N', st: 0, fallen: [{ wert: (m * (v1 - v2) * 1000) / ms, hinweis: 'Die Richtung kehrt sich um, die Beträge addieren sich.' }, { wert: F / 1000, hinweis: 'Millisekunden in Sekunden umrechnen.' }], weg: [`Richtung nach dem Schuss positiv: $\\Delta v = ${v2} - (-${v1}) = ${v1 + v2}\\,\\text{m/s}$`, `$F = \\frac{m \\Delta v}{\\Delta t} = \\frac{${tz(m)} \\cdot ${v1 + v2}}{${tz(ms / 1000)}}\\,\\text{N} = ${tz(F, 0)}\\,\\text{N}$`] }; },
        { art: 'offen', frage: 'Ein Ei fällt aus 1 m Höhe auf Fliesen oder auf ein dickes Kissen. Erkläre mit dem Impuls, warum es nur auf den Fliesen zerbricht.', muster: 'In beiden Fällen kommt das Ei mit derselben Geschwindigkeit an und endet in Ruhe, die Impulsänderung ist gleich. Das Kissen gibt nach, das Abbremsen dauert viel länger, deshalb ist die Kraft F = Δp/Δt viel kleiner.', punkte: ['gleiche Impulsänderung', 'längere Dauer auf dem Kissen', 'kleinere Kraft'] },
        { frage: 'Ein Gummiball und eine gleich schwere Knetkugel treffen mit gleichem Tempo auf eine Tür. Welcher überträgt mehr Impuls auf die Tür?', richtig: 'der Gummiball, weil er zurückprallt', falsch: ['die Knetkugel, weil sie kleben bleibt', 'beide gleich viel'], erkl: 'Beim Zurückprallen ändert sich der Impuls des Balls um fast $2mv$.' },
      ] },
    { id: 'erhaltung', titel: 'Impulserhaltung', text: 'Rückstoß und unelastischer Stoß',
      leicht: [
        { frage: 'Worauf beruht der Antrieb eines Düsenflugzeugs?', richtig: 'Es stößt Gas nach hinten aus und erhält Impuls nach vorn.', falsch: ['Die Abgase drücken sich an der ruhenden Luft ab.', 'Die Hitze der Abgase hebt das Flugzeug.'] },
        { frage: 'Zwei Skater stehen und stoßen sich voneinander ab. Wie groß ist danach der Gesamtimpuls?', richtig: 'null', falsch: ['so groß wie der Impuls des schnelleren', 'die Summe beider Beträge'] },
        { frage: 'Ein schwerer und ein leichter Skater stoßen sich aus der Ruhe ab. Wer ist danach schneller?', richtig: 'der leichte', falsch: ['der schwere', 'beide gleich schnell'] },
        { frage: 'Bei welchem Stoß bleibt der Gesamtimpuls erhalten, wenn keine äußeren Kräfte wirken?', richtig: ['beim elastischen', 'beim unelastischen'], falsch: ['bei keinem'] },
        { frage: 'Zwei gleiche Wagen: Einer rollt mit 2 m/s auf den ruhenden, sie kuppeln zusammen. Wie schnell sind sie danach?', richtig: '1 m/s', falsch: ['2 m/s', '4 m/s', '0 m/s'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Der Gesamtimpuls bleibt gleich, wenn von {außen} keine resultierende Kraft wirkt. Kräfte zwischen den Körpern des Systems ändern ihn {nicht}.', dazu: ['innen', 'stark'] },
      ],
      mittel: [
        () => { const m1 = z.ganz(2, 6), m2 = z.ganz(1, 4), v1 = z.ganz(3, 9), u = (m1 * v1) / (m1 + m2); return { art: 'zahl', frage: `Ein Wagen (${m1} t) rollt mit ${v1} m/s auf einen ruhenden Wagen (${m2} t) und koppelt an. Wie schnell sind beide danach?`, sym: 'u', wert: u, einheit: 'm/s', st: 2, fallen: [{ wert: (m1 * v1) / m2, hinweis: 'Nach dem Ankoppeln bewegen sich beide Massen.' }], weg: ['$m_1 v_1 = (m_1 + m_2) u$', `$u = \\frac{${m1} \\cdot ${v1}}{${m1 + m2}}\\,\\text{m/s} = ${tz(u, 2)}\\,\\text{m/s}$`] }; },
        () => { const M = z.aus([50, 60, 80]), m = z.aus([2, 3, 5]), v = z.aus([4, 6, 8]), u = (m * v) / M; return { art: 'zahl', frage: `Du stehst auf einem Rollbrett (zusammen ${M} kg) und wirfst einen Ball von ${m} kg mit ${v} m/s nach vorn. Wie schnell rollst du zurück?`, sym: 'u', wert: u, einheit: 'm/s', st: 3, fallen: [{ wert: (M * v) / m, hinweis: 'Der schwerere Teil wird langsamer, nicht schneller.' }], weg: [`$0 = ${m} \\cdot ${v} - ${M} \\cdot u$ (in kg·m/s)`, `$u = \\frac{${m} \\cdot ${v}}{${M}}\\,\\text{m/s} = ${tz(u, 2)}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Warum ruckt ein Gewehr beim Schuss nach hinten? Warum ist seine Geschwindigkeit viel kleiner als die des Geschosses?', muster: 'Vorher ist der Gesamtimpuls null. Das Geschoss und die Treibgase erhalten Impuls nach vorn, also das Gewehr gleich viel nach hinten. Weil das Gewehr viel mehr Masse hat, ist bei gleichem Impulsbetrag seine Geschwindigkeit viel kleiner.', punkte: ['Gesamtimpuls bleibt null', 'gleiche Beträge, entgegengesetzt', 'große Masse, kleine Geschwindigkeit'] },
      ],
      schwer: [
        () => { const m1 = z.aus([1000, 1200, 1500]), m2 = z.aus([800, 1000]), v1 = z.aus([15, 20]), v2 = z.aus([-10, -15]), u = (m1 * v1 + m2 * v2) / (m1 + m2); return { art: 'zahl', frage: `Unfallanalyse: Ein Auto (${m1} kg, ${v1} m/s nach Osten) und ein Auto (${m2} kg, ${-v2} m/s nach Westen) stoßen frontal zusammen und bleiben verhakt. Wie groß ist die gemeinsame Geschwindigkeit unmittelbar danach? Osten zählt positiv.`, sym: 'u', wert: u, einheit: 'm/s', st: 2, tol: 0.01, fallen: [{ wert: (m1 * v1 - m2 * v2) / (m1 + m2), hinweis: 'Die Geschwindigkeit nach Westen ist negativ.' }], weg: [`$u = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$`, `$u = \\frac{${m1} \\cdot ${v1} + ${m2} \\cdot ${kl(v2)}}{${m1 + m2}}\\,\\text{m/s} = ${tz(u, 2)}\\,\\text{m/s}$`] }; },
        () => { const mg = z.aus([10, 20]), M = z.aus([0.99, 1.98]), h = z.aus([0.05, 0.2]), m = mg / 1000, u = Math.sqrt(19.62 * h), v = ((m + M) / m) * u; return { art: 'zahl', frage: `Ein Geschoss (${mg} g) bleibt in einem pendelnd aufgehängten Holzklotz (${de(M)} kg) stecken. Der Klotz schwingt danach ${de(h * 100)} cm hoch. Wie schnell war das Geschoss?`, sym: 'v', wert: v, einheit: 'm/s', st: 0, fallen: [{ wert: u, hinweis: 'Das ist die Geschwindigkeit des Klotzes nach dem Stoß.' }, { wert: Math.sqrt(((m + M) / m) * 19.62 * h), hinweis: 'Beim Stoß bleibt der Impuls erhalten, nicht die Bewegungsenergie.' }], weg: [`Nach dem Stoß (Energie): $u = \\sqrt{2 g h} = ${tz(u, 3)}\\,\\text{m/s}$`, `Beim Stoß (Impuls): $m v = (m + M) u$`, `$v = \\frac{${tz(m + M)}}{${tz(m)}} \\cdot ${tz(u, 3)}\\,\\text{m/s} \\approx ${tz(v, 0)}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Beim Geschosspendel darf man den Energieerhaltungssatz der Mechanik nicht auf den ganzen Vorgang anwenden. Begründe und nenne, welcher Satz in welcher Phase gilt.', muster: 'Beim Eindringen ist der Stoß unelastisch: ein großer Teil der Bewegungsenergie wird zu Wärme und Verformung. In dieser kurzen Phase gilt nur die Impulserhaltung. Beim Hochschwingen wirken äußere Kräfte (Gewicht, Faden), der Impuls ändert sich, aber die mechanische Energie bleibt nahezu erhalten.', punkte: ['Stoß: Impulserhaltung', 'Schwingen: Energieerhaltung', 'Begründung mit Wärme und äußeren Kräften'] },
      ] },
    { id: 'elastisch', titel: 'Nur eA: Elastische Stöße', text: 'Impuls und Energie gemeinsam',
      leicht: [
        { frage: 'Zwei gleich schwere Wagen stoßen elastisch: A hat +2 m/s, B hat −1 m/s. Welche Geschwindigkeiten haben sie danach?', richtig: 'A: −1 m/s, B: +2 m/s', falsch: ['A: −2 m/s, B: +1 m/s', 'beide +0,5 m/s', 'A: +2 m/s, B: −1 m/s'], warum: { 'beide +0,5 m/s': 'Das wäre der vollkommen unelastische Stoß.' } },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Beim elastischen Stoß bleiben {Impuls} und {Bewegungsenergie} des Systems erhalten.', dazu: ['Geschwindigkeit', 'Kraftstoß'] },
        { frage: 'Was bleibt beim vollkommen elastischen Stoß zweier Körper erhalten?', richtig: ['der Gesamtimpuls', 'die gesamte Bewegungsenergie'], falsch: ['jede einzelne Geschwindigkeit'] },
        { frage: 'Eine Kugel stößt zentral und elastisch auf eine gleich schwere ruhende. Was passiert?', richtig: 'Die erste bleibt stehen, die zweite läuft mit deren Geschwindigkeit weiter.', falsch: ['Beide laufen danach nebeneinander mit jeweils der halben Geschwindigkeit weiter.', 'Die erste prallt mit vollem Tempo zurück, die zweite bleibt am selben Ort liegen.'], warum: { 'Beide laufen danach nebeneinander mit jeweils der halben Geschwindigkeit weiter.': 'Dann wäre der Impuls erhalten, aber die halbe Bewegungsenergie weg.' } },
        { frage: 'Ein kleiner Ball trifft elastisch auf eine ruhende, sehr schwere Wand. Wie kommt er zurück?', richtig: 'mit fast demselben Tempo', falsch: ['mit dem doppelten Tempo', 'er bleibt liegen'] },
        { art: 'sortieren', frage: 'Eher elastisch oder eher unelastisch?', gruppen: { 'fast elastisch': ['Stahlkugeln im Kugelstoßpendel', 'Billardkugeln'], unelastisch: ['Knetkugel trifft Boden', 'Eisenbahnwagen kuppeln ein', 'Autos verhaken sich'] } },
      ],
      mittel: [
        () => { const [m1, m2] = z.aus([[1, 3], [3, 1], [2, 1], [1, 2]]), v1 = z.aus([3, 6, 9]), u2 = (2 * m1 * v1) / (m1 + m2); return { art: 'zahl', frage: `Eine Kugel (${m1} kg, ${v1} m/s) stößt zentral und elastisch auf eine ruhende Kugel (${m2} kg). Wie schnell ist die gestoßene Kugel danach?`, sym: 'u_2', wert: u2, einheit: 'm/s', st: 2, fallen: [{ wert: (m1 * v1) / (m1 + m2), hinweis: 'Das gilt für den unelastischen Stoß.' }], weg: ['$u_2 = \\frac{2 m_1 v_1}{m_1 + m_2}$ (Kugel 2 ruht vorher)', `$u_2 = \\frac{2 \\cdot ${m1} \\cdot ${v1}}{${m1 + m2}}\\,\\text{m/s} = ${tz(u2, 2)}\\,\\text{m/s}$`] }; },
        () => { const [m1, m2] = z.aus([[1, 3], [3, 1], [1, 2], [1, 5]]), v1 = z.aus([6, 12]), u1 = ((m1 - m2) * v1) / (m1 + m2); return { art: 'zahl', frage: `Eine Kugel (${m1} kg, ${v1} m/s) stößt elastisch auf eine ruhende Kugel (${m2} kg). Welche Geschwindigkeit hat die erste Kugel danach? Gib die Richtung durch das Vorzeichen an.`, sym: 'u_1', wert: u1, einheit: 'm/s', st: 2, fallen: [{ wert: -u1, hinweis: 'Prüfe das Vorzeichen: Ist die erste Kugel leichter, prallt sie zurück.' }], weg: ['$u_1 = \\frac{m_1 - m_2}{m_1 + m_2} v_1$', `$u_1 = \\frac{${m1} - ${m2}}{${m1 + m2}} \\cdot ${v1}\\,\\text{m/s} = ${tz(u1, 2)}\\,\\text{m/s}$`] }; },
        { frage: 'Ein Stoß: Wagen A (1 kg, 4 m/s) trifft den ruhenden Wagen B (1 kg). Danach hat A 1 m/s und B 3 m/s. Was für ein Stoß war das?', richtig: 'teilweise unelastisch', falsch: ['vollkommen elastisch', 'vollkommen unelastisch', 'unmöglich, weil der Impuls nicht stimmt'], weg: ['Impuls: vorher 4, nachher 4 kg·m/s.', 'Energie: vorher 8 J, nachher 5 J.'] },
      ],
      schwer: [
        () => { const m = z.aus([1, 2]), M = z.aus([3, 4, 5]), v = z.aus([3, 4, 6]), u = (m * v) / (m + M), dE = (m * v * v) / 2 - ((m + M) * u * u) / 2; return { art: 'zahl', frage: `Ein Wagen (${m} kg, ${v} m/s) stößt vollkommen unelastisch auf einen ruhenden Wagen (${M} kg). Wie viel Bewegungsenergie wird umgewandelt?`, sym: '\\Delta E', wert: dE, einheit: 'J', st: 2, fallen: [{ wert: (m * v * v) / 2 - dE, hinweis: 'Das ist die verbleibende Bewegungsenergie.' }], weg: [`$u = \\frac{${m} \\cdot ${v}}{${m + M}}\\,\\text{m/s} = ${tz(u)}\\,\\text{m/s}$`, `Vorher: $\\frac{${m}}{2} \\cdot ${v}^2\\,\\text{J} = ${tz((m * v * v) / 2)}\\,\\text{J}$`, `Nachher: $\\frac{${m + M}}{2} \\cdot ${tz(u)}^2\\,\\text{J} = ${tz(((m + M) * u * u) / 2, 2)}\\,\\text{J}$`, `$\\Delta E = ${tz(dE, 2)}\\,\\text{J}$`] }; },
        { art: 'offen', frage: 'Leite her: Stoßen zwei gleiche Massen elastisch und zentral, tauschen sie ihre Geschwindigkeiten.', muster: 'Impuls: v1 + v2 = u1 + u2. Energie: v1² + v2² = u1² + u2². Umstellen: v1 − u1 = u2 − v2 und (v1 − u1)(v1 + u1) = (u2 − v2)(u2 + v2). Für v1 ≠ u1 folgt v1 + u1 = u2 + v2. Zusammen mit der Impulsgleichung: u1 = v2 und u2 = v1.', punkte: ['beide Erhaltungssätze', 'dritte binomische Formel', 'Ergebnis u1 = v2, u2 = v1'] },
        { frage: 'Beim Kugelstoßpendel lässt du zwei Kugeln von links fallen. Warum fliegt rechts nicht eine Kugel mit doppeltem Tempo weg?', richtig: 'Dann wäre der Impuls erhalten, aber die Bewegungsenergie doppelt so groß wie vorher.', falsch: ['Dann wäre die Energie erhalten, aber nicht der Impuls, denn er wäre null.', 'Eine Kugel kann nicht schneller sein als die stoßenden.'], erkl: 'Zwei Kugeln mit $v$: $p = 2mv$, $E = mv^2$. Eine Kugel mit $2v$: $p = 2mv$, aber $E = 2mv^2$.' },
      ] },
  ],
};
