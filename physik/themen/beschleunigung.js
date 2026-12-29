import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// kleines v-t-Diagramm: Punkte [t in s, v in m/s]
const vt = (p, tMax, vMax) => {
  const X = (t) => 46 + (t / tMax) * 290, Y = (v) => 160 - (v / vMax) * 130;
  let g = '';
  for (let t = 0; t <= tMax; t += tMax / 5) g += `<path d="M${X(t)} 30V160" stroke="var(--linie-stark)" stroke-width="0.5"/><text x="${X(t)}" y="178" text-anchor="middle">${de(t)}</text>`;
  for (let v = vMax / 4; v <= vMax; v += vMax / 4) g += `<path d="M46 ${Y(v)}H336" stroke="var(--linie-stark)" stroke-width="0.5"/><text x="40" y="${Y(v) + 5}" text-anchor="end">${de(v)}</text>`;
  return { svg: `<svg viewBox="0 0 360 200" font-size="13" fill="var(--text)">${g}<path d="M46 20V160H348" stroke="var(--grau)" stroke-width="1.5" fill="none"/><path d="M${p.map(([t, v]) => `${X(t)} ${Y(v)}`).join('L')}" fill="none" stroke="var(--z-blau)" stroke-width="3"/><text x="8" y="14">v in m/s</text><text x="350" y="196" text-anchor="end">t in s</text></svg>`, alt: `Geschwindigkeit-Zeit-Diagramm mit den Punkten ${p.map(([t, v]) => `${de(t)} s und ${de(v)} m/s`).join(', ')}.`, breit: 420 };
};

export default {
  einstieg: 'Beim Anfahren wirst du in den Sitz gedrückt, beim Bremsen in den Gurt. Wie schnell ein Auto zum Stehen kommt, entscheidet im Verkehr oft über einen Unfall.',
  abschnitte: [
    { titel: 'Was Beschleunigung ist', teile: [
      'Ändert sich die Geschwindigkeit eines Körpers, ist er **beschleunigt**. Die **Beschleunigung** gibt an, wie stark sich die Geschwindigkeit in jeder Sekunde ändert.',
      { art: 'formel', tex: 'a = \\frac{\\Delta v}{\\Delta t}', groessen: [['a', 'Beschleunigung', 'm/s²'], ['\\Delta v', 'Änderung der Geschwindigkeit', 'm/s'], ['\\Delta t', 'benötigte Zeit', 's']] },
      '$a = 2\\,\\text{m/s}^2$ bedeutet: Die Geschwindigkeit wächst in jeder Sekunde um 2 m/s. Ist $a$ bei positiver Geschwindigkeit negativ, wird der Körper langsamer. Man sagt dann auch, er **verzögert**.',
      { art: 'beispiel', aufgabe: 'Ein Auto beschleunigt in 9 s aus dem Stand auf 100 km/h. Wie groß ist die mittlere Beschleunigung?', schritte: ['Umrechnen: $100\\,\\text{km/h} = 100 : 3{,}6\\,\\text{m/s} \\approx 27{,}8\\,\\text{m/s}$', '$a = \\frac{27{,}8\\,\\text{m/s}}{9\\,\\text{s}} \\approx 3{,}1\\,\\text{m/s}^2$'] },
      { art: 'irrtum', falsch: 'Wer schnell ist, hat eine große Beschleunigung.', richtig: 'Ein Flugzeug im Reiseflug ist sehr schnell, seine Beschleunigung ist aber null. Es kommt auf die Änderung an.' },
    ] },
    { titel: 'Gleichmäßig beschleunigt aus der Ruhe', teile: [
      'Bei **gleichmäßig beschleunigter** Bewegung ist $a$ konstant. Startet der Körper aus der Ruhe, wächst die Geschwindigkeit proportional zur Zeit. Die mittlere Geschwindigkeit ist halb so groß wie die erreichte, deshalb steht beim Weg der Faktor $\\frac12$.',
      { art: 'formel', tex: '\\begin{gathered} v = a \\cdot t \\\\[4pt] s = \\frac{a}{2} \\cdot t^2 \\\\[4pt] v^2 = 2 \\cdot a \\cdot s \\end{gathered}', groessen: [['v', 'erreichte Geschwindigkeit', 'm/s'], ['s', 'zurückgelegter Weg', 'm'], ['t', 'Zeit seit dem Start', 's']] },
      { art: 'tabelle', kopf: ['Diagramm', 'Form des Graphen', 'Was man ablesen kann'], zeilen: [['$s$-$t$', 'Parabel', 'Steigung der Kurve an einer Stelle: Momentangeschwindigkeit'], ['$v$-$t$', 'ansteigende Gerade', 'Steigung: $a$, Fläche darunter: Weg $s$'], ['$a$-$t$', 'waagerechte Linie', 'Fläche darunter: Geschwindigkeitsänderung']] },
      { art: 'modul', laden: () => import('../module/beschleunigung-diagramme.js'), titel: 'Fahrt und Diagramme', text: 'Stelle zuerst die Anfangsgeschwindigkeit auf null und verändere die Beschleunigung. Probiere dann eine Anfangsgeschwindigkeit mit negativer Beschleunigung.' },
      { art: 'merke', text: 'Aus der Ruhe gilt: In der doppelten Zeit wird der Körper doppelt so schnell und kommt viermal so weit.' },
    ] },
    { titel: 'Mit Anfangsgeschwindigkeit', teile: [
      'Hat der Körper zu Beginn schon die Geschwindigkeit $v_0$, kommt sie zur Änderung dazu:',
      { art: 'formel', tex: '\\begin{gathered} v = v_0 + a \\cdot t \\\\[4pt] s = v_0 \\cdot t + \\frac{a}{2} \\cdot t^2 \\end{gathered}', groessen: [['v_0', 'Anfangsgeschwindigkeit', 'm/s'], ['a', 'Beschleunigung, beim Bremsen negativ', 'm/s²']] },
      'Im $v$-$t$-Diagramm beginnt die Gerade jetzt bei $v_0$. Die Fläche darunter besteht aus einem Rechteck ($v_0 \\cdot t$) und einem Dreieck ($\\frac{a}{2} t^2$).',
    ] },
    { titel: 'Bremsen im Straßenverkehr', teile: [
      'Bevor ein Auto bremst, vergeht die **Reaktionszeit**, oft etwa 1 s. In dieser Zeit fährt es ungebremst weiter. Erst danach folgt der **Bremsweg**.',
      { art: 'formel', tex: '\\begin{gathered} s_R = v_0 \\cdot t_R \\\\[4pt] s_B = \\frac{v_0^2}{2 a_B} \\\\[4pt] s_A = s_R + s_B \\end{gathered}', groessen: [['s_R', 'Reaktionsweg', 'm'], ['s_B', 'Bremsweg', 'm'], ['s_A', 'Anhalteweg', 'm'], ['a_B', 'Betrag der Bremsverzögerung', 'm/s²']] },
      { art: 'modul', laden: () => import('../module/beschleunigung-anhalteweg.js'), titel: 'Reicht der Weg?', text: 'Ein Hindernis taucht 50 m vor dem Auto auf. Finde für jede Fahrbahn die höchste Geschwindigkeit, mit der das Auto noch rechtzeitig hält.' },
      { art: 'merke', text: 'Doppelte Geschwindigkeit bedeutet doppelten Reaktionsweg und vierfachen Bremsweg.' },
      { art: 'mehr', titel: 'Faustformeln aus der Fahrschule', teile: [
        'Reaktionsweg in Metern: Tempo in km/h durch 10, mal 3. Bremsweg in Metern bei normalem Bremsen: Tempo durch 10, zum Quadrat. Bei einer Gefahrbremsung etwa die Hälfte davon.',
        'Bei 50 km/h: Reaktionsweg 15 m, Bremsweg 25 m, also 40 m Anhalteweg.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Kugel auf schiefer Rinne', frage: 'Wie wächst der Weg mit der Zeit, wenn eine Kugel bergab rollt?',
      material: ['eine gerade Rinne oder Schiene von 2 m Länge (z. B. Kabelkanal)', 'eine Stahl- oder Glaskugel', 'Bücher zum Unterlegen', 'Maßband und Klebestreifen', 'Stoppuhr'],
      schritte: ['Lege ein Ende der Rinne etwa 5 cm höher als das andere.', 'Markiere 25 cm, 50 cm, 100 cm und 200 cm vom oberen Start aus.', 'Lass die Kugel ohne Stoß los und stoppe die Zeit bis zu jeder Marke.', 'Miss jede Zeit dreimal und bilde den Mittelwert.', 'Berechne $\\frac{s}{t^2}$ für jede Marke.'],
      beobachtung: 'Die Zeiten wachsen viel langsamer als die Wege. Für den vierfachen Weg braucht die Kugel ungefähr die doppelte Zeit. Die Quotienten $\\frac{s}{t^2}$ sind ähnlich, streuen aber, vor allem bei den kurzen Zeiten.',
      auswertung: ['$s$ ist proportional zu $t^2$, die Bewegung ist gleichmäßig beschleunigt. Die Beschleunigung ist $a = \\frac{2s}{t^2}$. Die kurzen Strecken streuen stärker, weil die Reaktionszeit beim Stoppen dort mehr ausmacht.'] },
    { titel: 'Bremsweg mit dem Fahrrad', frage: 'Wie ändert sich der Bremsweg mit dem Tempo?',
      material: ['Fahrrad mit guten Bremsen', 'Helm', 'Kreide', 'Maßband'],
      sicherheit: 'Nur mit Helm auf einem freien Platz ohne Verkehr. Bremse mit beiden Bremsen und nicht ruckartig vorn allein.',
      schritte: ['Zeichne eine Bremslinie auf den Boden.', 'Fahre langsam an die Linie heran, bremse genau dort und miss den Weg bis zum Stillstand.', 'Wiederhole das mit etwa doppeltem Tempo (Tacho).'],
      beobachtung: 'Bei doppeltem Tempo ist der Bremsweg deutlich mehr als doppelt so lang, oft ungefähr drei- bis fünfmal. Die Werte streuen, weil man nicht immer gleich stark bremst.',
      auswertung: ['Bei gleicher Verzögerung wäre der Bremsweg viermal so lang, denn $v_0$ geht quadratisch ein.'] },
  ],
  merken: [
    { titel: 'Beschleunigung', text: '$a = \\frac{\\Delta v}{\\Delta t}$, Einheit m/s².' },
    { titel: 'Aus der Ruhe', text: '$v = a t$, $s = \\frac a2 t^2$, $v^2 = 2 a s$' },
    { titel: 'Mit Anfangsgeschwindigkeit', text: '$v = v_0 + a t$, $s = v_0 t + \\frac a2 t^2$' },
    { titel: 'Diagramme', text: 'Steigung im $v$-$t$-Diagramm: Beschleunigung. Fläche darunter: Weg.' },
    { titel: 'Anhalteweg', text: 'Reaktionsweg plus Bremsweg: $s_A = v_0 t_R + \\frac{v_0^2}{2 a_B}$' },
  ],
  uebungen: [
    { id: 'beschleunigung', titel: 'Beschleunigung und Tempo', text: 'Änderung der Geschwindigkeit berechnen',
      leicht: [
        () => { const a = z.aus([1.5, 2, 2.5, 3]), t = z.aus([4, 6, 8, 10]); return { art: 'zahl', frage: `Ein Fahrzeug erhöht sein Tempo gleichmäßig in ${t} s um ${de(a * t)} m/s. Wie groß ist die Beschleunigung?`, gegeben: [['\\Delta v', `${de(a * t)} m/s`], ['\\Delta t', `${t} s`]], sym: 'a', wert: a, einheit: 'm/s²', st: 2, fallen: [{ wert: a * t * t, hinweis: 'Teile die Änderung durch die Zeit.' }], weg: [`$a = \\frac{\\Delta v}{\\Delta t} = \\frac{${tz(a * t)}\\,\\text{m/s}}{${t}\\,\\text{s}} = ${tz(a)}\\,\\text{m/s}^2$`] }; },
        { frage: 'In welcher Einheit gibt man die Beschleunigung an?', richtig: 'm/s²', falsch: ['m/s', 'm²/s'], warum: { 'm/s': 'm/s ist die Einheit der Geschwindigkeit.', 'm²/s': 'm²/s entsteht nicht beim Teilen einer Geschwindigkeit durch eine Zeit.' }, erkl: 'Sie sagt, um wie viel m/s sich die Geschwindigkeit je Sekunde ändert, also m/s je s.' },
        { frage: 'Ein Auto fährt mit gleichbleibend 130 km/h geradeaus. Wie groß ist seine Beschleunigung?', richtig: '0 m/s²', falsch: ['130 m/s²', '36 m/s²'], warum: { '130 m/s²': '130 ist das Tempo in km/h, nicht seine Änderung.', '36 m/s²': '36 m/s wäre ungefähr das Tempo in m/s, nicht die Beschleunigung.' }, erkl: 'Beschleunigung ist die Änderung der Geschwindigkeit, und hier ändert sich nichts.' },
        { art: 'sortieren', frage: 'Wird der Körper schneller, langsamer oder bleibt sein Tempo gleich? Er bewegt sich in positiver Richtung.', gruppen: { schneller: ['a = 2 m/s²', 'a = 0,5 m/s²'], langsamer: ['a = −3 m/s²', 'a = −0,2 m/s²'], gleich: ['a = 0 m/s²'] }, erkl: 'In positiver Richtung heißt positives a schneller und negatives a langsamer.' },
      ],
      mittel: [
        () => { const v = z.aus([36, 54, 72, 90, 108]), t = z.aus([4, 5, 8, 10]); return { art: 'zahl', frage: `Ein Auto beschleunigt gleichmäßig aus dem Stand in ${t} s auf ${v} km/h. Wie groß ist die Beschleunigung?`, gegeben: [['v', `${v} km/h`], ['t', `${t} s`]], sym: 'a', wert: v / 3.6 / t, einheit: 'm/s²', st: 2, fallen: [{ wert: v / t, hinweis: 'Rechne km/h zuerst in m/s um.' }], weg: [`$v = ${v} : 3{,}6\\,\\text{m/s} = ${tz(v / 3.6)}\\,\\text{m/s}$`, `$a = \\frac{v}{t} = \\frac{${tz(v / 3.6)}\\,\\text{m/s}}{${t}\\,\\text{s}} = ${tz(v / 3.6 / t)}\\,\\text{m/s}^2$`] }; },
        () => { const a = z.aus([0.5, 0.8, 1.2, 2]), v = z.aus([12, 24]); return { art: 'zahl', frage: `Eine Straßenbahn fährt mit ${de(a)} m/s² an. Nach welcher Zeit erreicht sie ${v} m/s?`, gegeben: [['a', `${de(a)} m/s²`], ['v', `${v} m/s`]], sym: 't', wert: v / a, einheit: 's', st: 1, fallen: [{ wert: v * a, hinweis: 'Stelle v = a · t nach t um.' }], weg: [`$t = \\frac{v}{a} = \\frac{${v}\\,\\text{m/s}}{${tz(a)}\\,\\text{m/s}^2} = ${tz(v / a, 1)}\\,\\text{s}$`] }; },
        { frage: 'Was bedeutet a = 3 m/s² bei einem anfahrenden Motorrad?', richtig: 'Sein Tempo wächst in jeder Sekunde um 3 m/s.', falsch: ['Es fährt in jeder Sekunde 3 m weit.', 'Es ist nach 3 s am schnellsten.'], warum: { 'Es fährt in jeder Sekunde 3 m weit.': 'Ein Weg je Sekunde wäre die Geschwindigkeit.', 'Es ist nach 3 s am schnellsten.': 'Ohne Angabe, wie lange beschleunigt wird, sagt a nichts über den schnellsten Zeitpunkt.' }, erkl: 'Beschleunigung beschreibt, wie schnell sich die Geschwindigkeit ändert.' },
      ],
      schwer: [
        () => { const v0 = z.aus([10, 15, 20]), a = z.aus([1.5, 2, 3]), t = z.aus([3, 4, 6]); return { art: 'zahl', frage: `Ein Auto fährt ${v0 * 3.6} km/h und beschleunigt ${t} s lang mit ${de(a)} m/s². Wie schnell ist es danach? Gib km/h an.`, sym: 'v', wert: (v0 + a * t) * 3.6, einheit: 'km/h', st: 1, fallen: [{ wert: a * t * 3.6, hinweis: 'Die Anfangsgeschwindigkeit fehlt.' }, { wert: v0 * 3.6 + a * t, hinweis: 'a · t ergibt m/s. Rechne vor dem Addieren in dieselbe Einheit um.' }], weg: [`$v_0 = ${v0}\\,\\text{m/s}$`, `$v = v_0 + a t = ${v0}\\,\\text{m/s} + ${tz(a)}\\,\\text{m/s}^2 \\cdot ${t}\\,\\text{s} = ${tz(v0 + a * t)}\\,\\text{m/s}$`, `$v = ${tz((v0 + a * t) * 3.6, 1)}\\,\\text{km/h}$`] }; },
        { frage: 'Ein Ball trifft mit 8 m/s nach rechts auf eine Wand und fliegt nach 0,1 s mit 8 m/s nach links zurück. Wie groß ist der Betrag der mittleren Beschleunigung?', richtig: '160 m/s²', falsch: ['0 m/s²', '80 m/s²'], warum: { '0 m/s²': 'Der Betrag des Tempos ist gleich, die Richtung aber nicht. Die Änderung beträgt 16 m/s.' }, erkl: 'Von +8 m/s zu −8 m/s sind es 16 m/s Änderung in 0,1 s.' },
        { art: 'offen', frage: 'Kann ein Körper in einem Augenblick die Geschwindigkeit null haben und trotzdem beschleunigt sein? Begründe mit einem Beispiel.', muster: 'Ja. Ein senkrecht hochgeworfener Ball hat am höchsten Punkt kurz die Geschwindigkeit null, seine Geschwindigkeit ändert sich aber weiter. Die Beschleunigung ist die ganze Zeit nach unten gerichtet.', punkte: ['ja', 'passendes Beispiel', 'Beschleunigung ist Änderung, nicht Wert der Geschwindigkeit'], erkl: 'Beschleunigung hängt an der Änderung der Geschwindigkeit, nicht an ihrem momentanen Wert.' },
      ] },
    { id: 'weg', titel: 'Wege und Diagramme', text: 'Bewegungsgesetze anwenden, Graphen lesen',
      leicht: [
        { frage: 'Wie bewegt sich der Körper?', bild: vt([[0, 0], [10, 20]], 10, 20), richtig: 'gleichmäßig beschleunigt', falsch: ['gleichförmig', 'er ruht'], warum: { 'gleichförmig': 'Gleichförmig wäre eine waagerechte Linie.', 'er ruht': 'In Ruhe läge die Linie bei 0 m/s.' }, erkl: 'Die Geschwindigkeit wächst in gleichen Zeiten um gleiche Beträge.' },
        { frage: 'Wie groß ist die Beschleunigung?', bild: vt([[0, 0], [10, 20]], 10, 20), richtig: '2 m/s²', falsch: ['20 m/s²', '0,5 m/s²'], warum: { '20 m/s²': '20 ist die Endgeschwindigkeit, noch nicht durch die Zeit geteilt.', '0,5 m/s²': '0,5 entsteht, wenn du Zeit durch Geschwindigkeit teilst.' }, erkl: 'Die Geschwindigkeit wächst um 20 m/s in 10 s.' },
        { frage: 'Welcher Graph gehört im s-t-Diagramm zur gleichmäßigen Beschleunigung aus der Ruhe?', richtig: 'eine Parabel', falsch: ['eine Ursprungsgerade', 'eine waagerechte Gerade'], warum: { 'eine Ursprungsgerade': 'Eine Ursprungsgerade im $s$-$t$-Diagramm heißt gleichbleibendes Tempo.', 'eine waagerechte Gerade': 'Waagerecht heißt, der Körper ruht.' }, erkl: 'Der Weg wächst mit dem Quadrat der Zeit.' },
        () => { const a = z.aus([2, 3, 4]), t = z.aus([2, 3, 5, 10]); return { art: 'zahl', frage: `Ein Schlitten startet aus der Ruhe mit ${a} m/s². Welchen Weg legt er in ${t} s zurück?`, gegeben: [['a', `${a} m/s²`], ['t', `${t} s`]], sym: 's', wert: (a * t * t) / 2, einheit: 'm', st: 1, fallen: [{ wert: a * t * t, hinweis: 'Der Faktor ein halb fehlt.' }, { wert: (a * t) / 2, hinweis: 'Die Zeit wird quadriert.' }], weg: [`$s = \\frac a2 t^2 = \\frac{${a}\\,\\text{m/s}^2}{2} \\cdot (${t}\\,\\text{s})^2 = ${tz((a * t * t) / 2)}\\,\\text{m}$`] }; },
      ],
      mittel: [
        () => { const v = z.aus([8, 12, 16, 20]), T = z.aus([5, 10]); return { art: 'zahl', frage: 'Bestimme aus dem Diagramm den Weg, der bis zum Ende zurückgelegt wird.', bild: vt([[0, 0], [T, v]], T, v), sym: 's', wert: (v * T) / 2, einheit: 'm', fallen: [{ wert: v * T, hinweis: 'Die Fläche unter dem Graphen ist ein Dreieck.' }], weg: [`Fläche des Dreiecks: $s = \\frac12 \\cdot ${T}\\,\\text{s} \\cdot ${v}\\,\\text{m/s} = ${(v * T) / 2}\\,\\text{m}$`] }; },
        () => { const a = z.aus([2, 4, 5]), t = z.aus([4, 6, 10]); const s = (a * t * t) / 2; return { art: 'zahl', frage: `Aus der Ruhe mit ${a} m/s²: Nach welcher Zeit sind ${de(s)} m zurückgelegt?`, gegeben: [['a', `${a} m/s²`], ['s', `${de(s)} m`]], sym: 't', wert: t, einheit: 's', st: 1, fallen: [{ wert: t * t, hinweis: 'Zieh noch die Wurzel.' }, { wert: s / a, hinweis: 'Aus s = a/2 · t² folgt t = √(2s/a).' }], weg: [`$t = \\sqrt{\\frac{2s}{a}} = \\sqrt{\\frac{2 \\cdot ${tz(s)}\\,\\text{m}}{${a}\\,\\text{m/s}^2}} = ${t}\\,\\text{s}$`] }; },
        { frage: 'Ein Körper startet aus der Ruhe und ist gleichmäßig beschleunigt. In 2 s kommt er 6 m weit. Wie weit ist er nach 4 s?', richtig: '24 m', falsch: ['12 m', '36 m'], warum: { '12 m': 'Der Weg wächst mit dem Quadrat der Zeit.' }, erkl: 'Bei doppelter Zeit ist der Weg viermal so groß, weil $s = \\frac{a}{2} t^2$.' },
      ],
      schwer: [
        () => { const v = z.aus([10, 20]), t1 = z.aus([4, 6]); const s = (v * t1) / 2 + v * (10 - t1); return { art: 'zahl', frage: 'Ein Zug fährt an und fährt dann gleichmäßig weiter. Wie weit kommt er in den gezeigten 10 s?', bild: vt([[0, 0], [t1, v], [10, v]], 10, 20), sym: 's', wert: s, einheit: 'm', fallen: [{ wert: v * 10, hinweis: 'Am Anfang ist er noch langsamer. Die Fläche dort ist ein Dreieck.' }, { wert: (v * 10) / 2, hinweis: 'Nur der erste Teil ist ein Dreieck.' }], weg: [`Dreieck: $\\frac12 \\cdot ${t1}\\,\\text{s} \\cdot ${v}\\,\\text{m/s} = ${(v * t1) / 2}\\,\\text{m}$`, `Rechteck: $${10 - t1}\\,\\text{s} \\cdot ${v}\\,\\text{m/s} = ${v * (10 - t1)}\\,\\text{m}$`, `Zusammen: $s = ${s}\\,\\text{m}$`] }; },
        () => { const v0 = z.aus([10, 15, 20]), a = z.aus([1, 2]), t = z.aus([4, 6, 8]); const s = v0 * t + (a * t * t) / 2; return { art: 'zahl', frage: `Ein Motorrad fährt mit ${v0} m/s und beschleunigt dann ${t} s lang mit ${a} m/s². Welchen Weg legt es in dieser Zeit zurück?`, sym: 's', wert: s, einheit: 'm', fallen: [{ wert: (a * t * t) / 2, hinweis: 'Es fährt schon zu Beginn. Der Anteil v₀ · t fehlt.' }], weg: [`$s = v_0 t + \\frac a2 t^2$`, `$s = ${v0}\\,\\text{m/s} \\cdot ${t}\\,\\text{s} + \\frac{${a}\\,\\text{m/s}^2}{2} \\cdot (${t}\\,\\text{s})^2 = ${tz(s)}\\,\\text{m}$`] }; },
        { frage: 'Wie lautet die Beschleunigung im Abschnitt von 4 s bis 10 s?', bild: vt([[0, 16], [4, 16], [10, 4]], 10, 20), richtig: '−2 m/s²', falsch: ['−1,2 m/s²', '−12 m/s²'], erkl: 'In 6 s sinkt das Tempo von 16 m/s auf 4 m/s.', warum: { '−1,2 m/s²': 'Du hast durch 10 s geteilt. Der Abschnitt dauert nur von 4 s bis 10 s, also 6 s.', '−12 m/s²': '−12 ist die Änderung der Geschwindigkeit in m/s, noch nicht durch die Zeit geteilt.' } },
      ] },
    { id: 'bremsen', titel: 'Anhalten im Verkehr', text: 'Reaktionsweg, Bremsweg, Anhalteweg',
      leicht: [
        () => { const v = z.aus([10, 14, 20, 25, 30]), t = z.aus([0.8, 1, 1.5]); return { art: 'zahl', frage: `Ein Auto fährt mit ${v} m/s. Die Reaktionszeit beträgt ${de(t)} s. Wie lang ist der Reaktionsweg?`, gegeben: [['v_0', `${v} m/s`], ['t_R', `${de(t)} s`]], sym: 's_R', wert: v * t, einheit: 'm', st: 1, fallen: [{ wert: v / t, hinweis: 'Während der Reaktion fährt das Auto gleichförmig: s = v · t.' }], weg: [`$s_R = v_0 \\cdot t_R = ${v}\\,\\text{m/s} \\cdot ${tz(t)}\\,\\text{s} = ${tz(v * t)}\\,\\text{m}$`] }; },
        { frage: 'Was gehört zum Anhalteweg?', richtig: ['Reaktionsweg', 'Bremsweg'], falsch: ['Sicherheitsabstand nach dem Halt', 'Überholweg'], warum: { 'Sicherheitsabstand nach dem Halt': 'Der Abstand nach dem Halt gehört nicht zum Anhalten selbst.', 'Überholweg': 'Der Überholweg hat mit dem Anhalten nichts zu tun.' }, erkl: 'Zuerst reagierst du, dann bremst das Fahrzeug.' },
        { frage: 'Was verlängert den Reaktionsweg?', richtig: 'ein Blick aufs Handy', falsch: ['eine nasse Fahrbahn', 'abgefahrene Reifen'], erkl: 'Nässe und schlechte Reifen verlängern den Bremsweg.', warum: { 'eine nasse Fahrbahn': 'Nässe verlängert den Bremsweg, deine Reaktionszeit bleibt davon unberührt.', 'abgefahrene Reifen': 'Abgefahrene Reifen haften schlechter, das betrifft den Bremsweg.' } },
        { frage: 'Wie ändert sich der Bremsweg bei doppeltem Tempo und gleicher Verzögerung?', richtig: 'Er wird viermal so lang.', falsch: ['Er wird doppelt so lang.', 'Er bleibt gleich lang.'], warum: { 'Er wird doppelt so lang.': 'Doppelt so schnell braucht man doppelt so lange und fährt dabei im Mittel doppelt so schnell.', 'Er bleibt gleich lang.': 'Mehr Tempo muss mehr Bewegungsenergie abgebaut werden.' }, erkl: 'Der Bremsweg wächst mit dem Quadrat der Geschwindigkeit.' },
      ],
      mittel: [
        () => { const v = z.aus([36, 54, 72, 108]), a = z.aus([4, 5, 8]); const u = v / 3.6, s = (u * u) / (2 * a); return { art: 'zahl', frage: `Ein Auto bremst aus ${v} km/h mit einer Verzögerung von ${a} m/s². Wie lang ist der Bremsweg?`, gegeben: [['v_0', `${v} km/h`], ['a_B', `${a} m/s²`]], sym: 's_B', wert: s, einheit: 'm', st: 1, fallen: [{ wert: (v * v) / (2 * a), hinweis: 'Rechne km/h in m/s um.' }, { wert: u / (2 * a), hinweis: 'Die Geschwindigkeit wird quadriert.' }], weg: [`$v_0 = ${u}\\,\\text{m/s}$`, `$s_B = \\frac{v_0^2}{2 a_B} = \\frac{(${u}\\,\\text{m/s})^2}{2 \\cdot ${a}\\,\\text{m/s}^2} = ${tz(s, 1)}\\,\\text{m}$`] }; },
        () => { const v = z.aus([15, 20, 30]), t = z.aus([3, 4, 5]); return { art: 'zahl', frage: `Ein Auto kommt aus ${v} m/s in ${t} s gleichmäßig zum Stehen. Wie groß ist der Bremsweg?`, sym: 's_B', wert: (v * t) / 2, einheit: 'm', st: 1, fallen: [{ wert: v * t, hinweis: 'Die mittlere Geschwindigkeit ist nur halb so groß wie die Anfangsgeschwindigkeit.' }], weg: [`Mittlere Geschwindigkeit: $\\frac{${v}\\,\\text{m/s}}{2} = ${tz(v / 2)}\\,\\text{m/s}$`, `$s_B = ${tz(v / 2)}\\,\\text{m/s} \\cdot ${t}\\,\\text{s} = ${tz((v * t) / 2)}\\,\\text{m}$`] }; },
        { frage: 'Nach der Faustformel beträgt der Reaktionsweg bei 70 km/h etwa …', richtig: '21 m', falsch: ['49 m', '70 m'], warum: { '49 m': '49 ergibt die Bremswegformel $(v/10)^2$.', '70 m': '70 ist das Tempo, nicht der Weg in Metern.' }, erkl: 'Faustformel: Tempo durch 10, mal 3.' },
      ],
      schwer: [
        () => { const v = z.aus([54, 72, 90]), a = z.aus([3, 5, 8]), tr = 1, d = z.aus([45, 60, 80]); const u = v / 3.6, s = u * tr + (u * u) / (2 * a); return { art: 'zahl', frage: `Du fährst ${v} km/h, Reaktionszeit 1 s, Verzögerung ${a} m/s². Wie lang ist der Anhalteweg? Prüfe auch: Reicht es vor einem Hindernis in ${d} m?`, gegeben: [['v_0', `${v} km/h`], ['t_R', '1 s'], ['a_B', `${a} m/s²`]], sym: 's_A', wert: s, einheit: 'm', st: 1, fallen: [{ wert: (u * u) / (2 * a), hinweis: 'Der Reaktionsweg fehlt.' }], weg: [`$v_0 = ${u}\\,\\text{m/s}$, $s_R = ${u}\\,\\text{m}$`, `$s_B = \\frac{(${u})^2}{2 \\cdot ${a}}\\,\\text{m} = ${tz((u * u) / (2 * a), 1)}\\,\\text{m}$`, `$s_A = ${tz(s, 1)}\\,\\text{m}$. Das Hindernis in ${d} m wird ${s <= d ? 'nicht erreicht' : 'getroffen'}.`] }; },
        { frage: 'Ein Auto hält aus 30 km/h nach 4 m Bremsweg. Wie lang ist der Bremsweg aus 90 km/h bei gleicher Verzögerung?', richtig: '36 m', falsch: ['12 m', '24 m'], warum: { '12 m': 'Dreifaches Tempo, aber der Bremsweg wächst quadratisch.' }, erkl: 'Dreifaches Tempo ergibt neunfachen Bremsweg.' },
        { art: 'offen', frage: 'Begründe mit Rechnung oder Argumenten, warum vor Schulen oft Tempo 30 statt 50 gilt.', muster: 'Bei 30 km/h sind es etwa 8 m in der Reaktionssekunde, bei 50 km/h etwa 14 m. Der Bremsweg ist bei 50 km/h fast dreimal so lang. An der Stelle, an der ein Auto mit 30 schon steht, ist eines mit 50 noch schnell.', punkte: ['kürzerer Reaktionsweg', 'Bremsweg wächst quadratisch', 'Folge für Kinder auf der Straße'], erkl: 'In der Reaktionszeit und beim Bremsen wächst der Weg mit dem Tempo, beim Bremsen sogar quadratisch.' },
      ] },
  ],
};
