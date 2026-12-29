import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
// v(t)-Diagramm mit Anfangsgeschwindigkeit: Fläche = Rechteck + Dreieck
const vt = `<svg viewBox="0 0 360 230"><path d="M45 190 V130 H315 Z" fill="var(--z-gruen)" opacity="0.3"/><rect x="45" y="130" width="270" height="60" fill="var(--z-blau)" opacity="0.25"/><path d="M45 130 H315" stroke="var(--grau)" stroke-dasharray="5 5" fill="none"/>
<path d="M45 190 H340 M45 190 V20" stroke="var(--text)" stroke-width="2" fill="none"/><path d="M45 130 L315 40" stroke="var(--z-blau)" stroke-width="4" fill="none"/><path d="M315 40 V190" stroke="var(--grau)" stroke-dasharray="5 5" fill="none"/>
<g font-size="15" fill="var(--text)"><text x="52" y="30">v</text><text x="336" y="212" text-anchor="end">t</text><text x="37" y="135" text-anchor="end">v₀</text><text x="180" y="166" text-anchor="middle">v₀ · t</text><text x="270" y="112" text-anchor="middle">½ a t²</text></g></svg>`;
export default {
  einstieg: 'Du schwimmst quer über einen Fluss und kommst ein ganzes Stück weiter unten an. Zwei Bewegungen laufen gleichzeitig ab, und jede tut so, als gäbe es die andere nicht.',
  abschnitte: [
    { titel: 'Zwei Bewegungen gleichzeitig', teile: [
      'Ein Körper kann mehrere Bewegungen zugleich ausführen. Sie stören sich nicht. Dieses **Superpositionsprinzip** (Prinzip der ungestörten Überlagerung) erlaubt, jede Teilbewegung einzeln zu berechnen und die Ergebnisse dann zusammenzusetzen.',
      'Geschwindigkeiten und Wege haben eine Richtung. Du addierst sie wie Kraftpfeile.',
      { art: 'tabelle', kopf: ['Richtungen', 'Betrag der Gesamtgeschwindigkeit', 'Beispiel'], zeilen: [['gleich', '$v = v_1 + v_2$', 'Gehen auf dem Laufband in Laufrichtung'], ['entgegengesetzt', '$v = v_1 - v_2$', 'Gehen gegen die Laufrichtung'], ['senkrecht', '$v = \\sqrt{v_1^2 + v_2^2}$', 'Boot quer zur Strömung']] },
      { art: 'irrtum', falsch: '3 m/s und 4 m/s ergeben immer 7 m/s.', richtig: 'Nur bei gleicher Richtung. Stehen die Geschwindigkeiten senkrecht aufeinander, sind es 5 m/s.' },
    ] },
    { titel: 'Den Fluss überqueren', teile: [
      'Ein Boot hat eine eigene Geschwindigkeit $v_B$ gegenüber dem Wasser. Das Wasser strömt mit $v_F$ gegenüber dem Ufer. Vom Ufer aus siehst du die Summe aus beiden.',
      'Hält das Boot quer zum Ufer, hängt die Fahrzeit nur von der Flussbreite $b$ und von $v_B$ ab: $t = \\frac{b}{v_B}$. In dieser Zeit treibt es um $s = v_F \\cdot t$ flussabwärts.',
      { art: 'modul', laden: () => import('../module/wurf-fluss.js'), titel: 'Boot im Strom', text: 'Ändere nur die Strömung und vergleiche die Fahrzeit. Drehe dann den Bug flussaufwärts, bis das Boot genau gegenüber ankommt.' },
      'Um genau gegenüber anzukommen, muss man schräg gegen die Strömung steuern. Ein Teil der Bootsgeschwindigkeit hebt die Strömung auf, für die Überquerung bleibt weniger übrig. Die Fahrt dauert länger. Ist die Strömung schneller als das Boot, gelingt es gar nicht.',
    ] },
    { titel: 'Bewegungen mit Anfangsbedingungen', teile: [
      'Oft ist ein Körper zu Beginn der Beobachtung schon in Bewegung oder nicht am Nullpunkt. Anfangsort $s_0$ und Anfangsgeschwindigkeit $v_0$ heißen **Anfangsbedingungen**.',
      { art: 'formel', tex: '\\begin{gathered} v = v_0 + a \\cdot t \\\\ s = s_0 + v_0 \\cdot t + \\frac{a}{2} t^2 \\end{gathered}', groessen: [['s_0', 'Anfangsort', 'm'], ['v_0', 'Anfangsgeschwindigkeit', 'm/s'], ['a', 'gleichbleibende Beschleunigung', 'm/s²'], ['t', 'Zeit', 's']], text: 'Beim Bremsen ist $a$ negativ, wenn $v_0$ positiv gezählt wird.' },
      'Im $v(t)$-Diagramm ist die Fläche unter dem Graphen der zurückgelegte Weg. Hier besteht sie aus einem Rechteck und einem Dreieck.',
      { art: 'bild', svg: vt, alt: 'Geschwindigkeit-Zeit-Diagramm: Gerade beginnt bei v null. Die Fläche darunter teilt sich in ein Rechteck v null mal t und ein Dreieck ein halb a t Quadrat.', breit: 420, quelle: null },
      'Ein Beispiel für Überlagerung auf einer Linie ist der **senkrechte Wurf** nach oben: eine gleichförmige Bewegung nach oben mit $v_0$ und gleichzeitig der freie Fall nach unten.',
      { art: 'formel', tex: '\\begin{gathered} v = v_0 - g \\cdot t \\\\ h = v_0 \\cdot t - \\frac{g}{2} t^2 \\end{gathered}', groessen: [['h', 'Höhe über dem Abwurfort', 'm'], ['g', 'Fallbeschleunigung', '9,81 m/s²']], text: 'Im höchsten Punkt ist $v = 0$. Daraus folgen die Steigzeit $t_s = \\frac{v_0}{g}$ und die Wurfhöhe $h_{max} = \\frac{v_0^2}{2g}$. Der Luftwiderstand ist vernachlässigt.' },
    ] },
    { titel: 'Der waagerechte Wurf', teile: [
      'Rollt eine Kugel vom Tisch, bewegt sie sich waagerecht gleichförmig weiter und fällt gleichzeitig frei nach unten. Ihre Bahn ist eine **Wurfparabel**.',
      { art: 'bild', src: 'bilder/wurf.webp', breit: 270, alt: 'Viele beleuchtete Wasserstrahlen bilden nebeneinander Bögen.',
        unterschrift: 'Springbrunnen im Olympiapark von Sydney: Jeder Wassertropfen ist ein geworfener Körper, deshalb bilden die Strahlen Parabeln.',
        quelle: { titel: '141100 - Olympic Boulevard Olympic Park view - 3b - 2000 Sydney venue photo', urheber: 'Sport the library', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:141100_-_Olympic_Boulevard_Olympic_Park_view_-_3b_-_2000_Sydney_venue_photo.jpg', aenderung: 'verkleinert' } },
      { art: 'tabelle', kopf: ['', 'waagerecht', 'senkrecht (nach unten)'], zeilen: [['Art', 'gleichförmig', 'freier Fall'], ['Geschwindigkeit', '$v_x = v_0$', '$v_y = g \\cdot t$'], ['Weg', '$x = v_0 \\cdot t$', '$y = \\frac{g}{2} t^2$']] },
      { art: 'modul', laden: () => import('../module/wurf-waagerecht.js'), titel: 'Werfen und fallen lassen', text: 'Starte beide Kugeln und vergleiche ihre Höhen. Ändere danach die Abwurfgeschwindigkeit. Was ändert sich, was nicht?' },
      { art: 'merke', text: 'Die Fallzeit hängt beim waagerechten Wurf nur von der Höhe ab: $t = \\sqrt{\\frac{2h}{g}}$. Die Wurfweite ist $w = v_0 \\cdot t$.' },
      { art: 'mehr', titel: 'Die Bahngleichung', teile: ['Aus $x = v_0 t$ folgt $t = \\frac{x}{v_0}$. Eingesetzt in die Fallgleichung:', '$y = \\frac{g}{2 v_0^2} \\cdot x^2$', 'Das ist die Gleichung einer Parabel.', 'Die Bahngeschwindigkeit ist $v = \\sqrt{v_x^2 + v_y^2}$.'] },
    ] },
  ],
  versuche: [
    { titel: 'Zwei Münzen, ein Schnipp', frage: 'Welche Münze ist eher unten: die weggeschnippte oder die fallende?',
      material: ['ein Lineal', 'zwei gleiche Münzen', 'ein Tisch'],
      sicherheit: 'Schnippe nicht in Richtung anderer Personen.',
      schritte: ['Lege eine Münze an die Tischkante und die zweite auf das Ende des Lineals, das seitlich ein Stück über die Kante ragt.', 'Halte das Lineal in der Mitte fest und schlage es seitlich an. Eine Münze wird weggeschoben, die andere fällt fast senkrecht.', 'Höre auf den Aufschlag.', 'Schlage einmal schwach und einmal kräftig an.'],
      beobachtung: 'Du hörst meist nur einen Aufschlag oder zwei ganz dicht hintereinander, auch wenn die eine Münze viel weiter fliegt. Liegt das Lineal schief, klappt es schlechter.',
      auswertung: ['Die waagerechte Bewegung ändert nichts an der senkrechten. Beide Münzen fallen aus gleicher Höhe und brauchen gleich lange.'] },
    { titel: 'Wo landet die Kugel?', frage: 'Kannst du den Auftreffpunkt einer rollenden Kugel vorhersagen?',
      material: ['eine Stahlkugel oder große Murmel', 'eine kurze Rinne oder ein Buch als schräge Bahn', 'Maßband', 'Stoppuhr oder Smartphone', 'ein Blatt Papier mit etwas Mehl oder Kohlepapier'],
      sicherheit: 'Lege ein Tuch oder eine Schachtel hinter das Ziel, damit die Kugel nicht durch den Raum rollt.',
      schritte: ['Lass die Kugel von einer festen Marke die Rinne hinunter und dann waagerecht über den Tisch rollen.', 'Miss für eine Tischstrecke die Zeit (am besten mit Zeitlupe) und berechne $v_0$. Fange die Kugel dabei ab.', 'Miss die Tischhöhe und berechne Fallzeit und Wurfweite.', 'Markiere die vorhergesagte Stelle und lass die Kugel von derselben Marke starten.'],
      beobachtung: 'Die Kugel trifft in der Nähe der Marke auf, meist mit einigen Zentimetern Abweichung. Wiederholte Würfe liegen dicht beieinander.',
      auswertung: ['Die Vorhersage mit zwei getrennten Bewegungen funktioniert. Abweichungen kommen vor allem von der Zeitmessung.'] },
  ],
  merken: [
    { titel: 'Überlagerung', text: 'Teilbewegungen stören sich nicht. Wege und Geschwindigkeiten werden mit Richtung addiert.' },
    { titel: 'Flussüberquerung', text: 'Die Fahrzeit hängt von der Geschwindigkeitskomponente quer zum Ufer ab.' },
    { titel: 'Anfangsbedingungen', text: '$v = v_0 + at$ und $s = s_0 + v_0 t + \\frac{a}{2}t^2$' },
    { titel: 'Senkrechter Wurf', text: '$t_s = \\frac{v_0}{g}$ und $h_{max} = \\frac{v_0^2}{2g}$ ohne Luftwiderstand.' },
    { titel: 'Waagerechter Wurf', text: 'Waagerecht gleichförmig, senkrecht freier Fall. Die Bahn ist eine Parabel.' },
  ],
  uebungen: [
    { id: 'ueberlagern', titel: 'Geschwindigkeiten zusammensetzen', text: 'Laufband, Fluss und Wind',
      leicht: [
        () => { const a = z.ganz(5, 8), mit = z.aus([true, false]), b = mit ? z.ganz(1, 2) : 1; return { art: 'zahl', frage: `Auf einem Rollsteig, der mit ${b} m/s läuft, gehst du mit ${a} km/h ${mit ? 'in' : 'gegen die'} Laufrichtung. Wie schnell bist du gegenüber der Halle, in m/s?`, tipp: 'Rechne zuerst in m/s um.', sym: 'v', wert: r2(a / 3.6 + (mit ? b : -b)), einheit: 'm/s', tol: 0.02, st: 2, fallen: [{ wert: mit ? a + b : a - b, hinweis: 'Die Einheiten passen nicht zusammen, rechne km/h in m/s um.' }], weg: [`$${a}\\,\\text{km/h} \\approx ${tz(a / 3.6, 2)}\\,\\text{m/s}$`, `$v \\approx ${tz(a / 3.6, 2)}\\,\\text{m/s} ${mit ? '+' : '-'} ${b}\\,\\text{m/s} = ${tz(r2(a / 3.6 + (mit ? b : -b)), 2)}\\,\\text{m/s}$`] }; },
        { frage: 'Ein Boot hält quer zum Ufer. Die Strömung wird stärker. Was passiert mit der Fahrzeit bis zum anderen Ufer?', richtig: 'Sie bleibt gleich.', falsch: ['Sie wird länger.', 'Sie wird kürzer.'], warum: { 'Sie wird länger.': 'Der Weg wird länger, aber auch das Tempo gegenüber dem Ufer. Quer zum Fluss ändert sich nichts.' } },
        { frage: 'Was bedeutet das Superpositionsprinzip?', richtig: 'Teilbewegungen überlagern sich, ohne sich gegenseitig zu stören.', falsch: ['Die schnellere Bewegung setzt sich durch und unterdrückt die langsamere.', 'Die Teilbewegungen laufen nacheinander ab, zuerst die schnellere.'] },
        { art: 'sortieren', frage: 'Wie setzen sich die Geschwindigkeiten zusammen?', gruppen: { 'addieren sich': ['Flugzeug mit Rückenwind', 'Boot flussabwärts'], 'ziehen sich ab': ['Flugzeug mit Gegenwind', 'Boot flussaufwärts'] } },
      ],
      mittel: [
        () => { const k = z.aus([[3, 4, 5], [6, 8, 10], [1.2, 0.9, 1.5], [2.4, 1, 2.6]]); return { art: 'zahl', frage: `Ein Boot fährt mit ${de(k[0])} m/s quer zum Ufer, die Strömung hat ${de(k[1])} m/s. Wie groß ist die Geschwindigkeit gegenüber dem Ufer?`, sym: 'v', wert: k[2], einheit: 'm/s', fallen: [{ wert: k[0] + k[1], hinweis: 'Die Geschwindigkeiten stehen senkrecht. Nimm den Satz des Pythagoras.' }, { wert: k[0] ** 2 + k[1] ** 2, hinweis: 'Zieh noch die Wurzel.' }], weg: [`$v = \\sqrt{v_B^2 + v_F^2} = \\sqrt{${tz(k[0])}^2 + ${tz(k[1])}^2}\\,\\text{m/s} = ${tz(k[2])}\\,\\text{m/s}$`] }; },
        () => { const b = z.ganz(3, 12) * 10, vb = z.aus([2, 4, 5]), vf = z.aus([0.5, 1.5]); return { art: 'zahl', frage: `Ein Fluss ist ${b} m breit und strömt mit ${de(vf)} m/s. Ein Boot fährt mit ${vb} m/s quer zum Ufer. Wie weit wird es abgetrieben?`, sym: 's', wert: (vf * b) / vb, einheit: 'm', fallen: [{ wert: b / vb, hinweis: 'Das ist die Fahrzeit in Sekunden. Multipliziere sie mit der Strömung.' }, { wert: (vb * b) / vf, hinweis: 'Die Fahrzeit folgt aus der Bootsgeschwindigkeit.' }], weg: [`$t = \\frac{b}{v_B} = \\frac{${b}\\,\\text{m}}{${vb}\\,\\text{m/s}} = ${tz(b / vb)}\\,\\text{s}$`, `$s = v_F \\cdot t = ${tz(vf)}\\,\\text{m/s} \\cdot ${tz(b / vb)}\\,\\text{s} = ${tz((vf * b) / vb)}\\,\\text{m}$`] }; },
        { frage: 'Ein Flugzeug soll genau nach Norden fliegen, der Wind kommt von Westen. Wohin muss die Flugzeugnase zeigen?', richtig: 'etwas nach Nordwesten', falsch: ['etwas nach Nordosten', 'genau nach Norden'], erkl: 'Der Wind aus Westen treibt nach Osten. Man steuert ihm entgegen.' },
      ],
      schwer: [
        () => { const k = z.aus([[5, 3, 4], [5, 4, 3], [2.5, 1.5, 2], [2.6, 1, 2.4]]), b = k[2] * z.aus([20, 30, 50]); return { art: 'zahl', frage: `Ein Boot (${de(k[0])} m/s gegenüber dem Wasser) soll einen ${de(b)} m breiten Fluss genau gegenüber erreichen. Die Strömung hat ${de(k[1])} m/s. Wie lange dauert die Fahrt?`, tipp: 'Zeichne die drei Geschwindigkeiten. Die Bootsgeschwindigkeit ist die längste Seite.', sym: 't', wert: b / k[2], einheit: 's', fallen: [{ wert: b / k[0], hinweis: 'Ein Teil der Bootsgeschwindigkeit geht für die Strömung drauf.' }], weg: [`Quer zum Ufer bleibt $v = \\sqrt{v_B^2 - v_F^2} = \\sqrt{${tz(k[0])}^2 - ${tz(k[1])}^2}\\,\\text{m/s} = ${tz(k[2])}\\,\\text{m/s}$`, `$t = \\frac{b}{v} = \\frac{${tz(b)}\\,\\text{m}}{${tz(k[2])}\\,\\text{m/s}} = ${tz(b / k[2])}\\,\\text{s}$`] }; },
        { art: 'offen', frage: 'Zwei gleich schnelle Schwimmerinnen wollen ans andere Ufer. Ana schwimmt quer zum Ufer, Ben schräg gegen die Strömung, sodass er genau gegenüber ankommt. Wer ist zuerst am anderen Ufer? Begründe.', muster: 'Ana ist zuerst da. Für die Fahrzeit zählt nur die Geschwindigkeit quer zum Ufer. Ana setzt ihr ganzes Tempo dafür ein, Ben nur einen Teil, weil der andere die Strömung ausgleicht.', punkte: ['Ana zuerst', 'nur die Komponente quer zählt', 'Ben verwendet einen Teil gegen die Strömung'] },
        { frage: 'Ein Zug fährt mit 30 m/s. Ein Kind wirft darin einen Ball senkrecht nach oben. Wo landet er, wenn der Zug gleichmäßig weiterfährt?', richtig: 'wieder in der Hand', falsch: ['hinter dem Kind', 'vor dem Kind'], warum: { 'hinter dem Kind': 'Der Ball behält die waagerechte Geschwindigkeit des Zuges.' } },
      ] },
    { id: 'wurf', titel: 'Würfe berechnen', text: 'Anfangsbedingungen, senkrechter und waagerechter Wurf',
      leicht: [
        () => { const v0 = z.ganz(2, 12), a = z.ganz(1, 4), t = z.ganz(2, 8); return { art: 'zahl', frage: `Ein Roller fährt schon ${v0} m/s und beschleunigt ${t} s lang mit ${a} m/s². Wie schnell ist er danach?`, gegeben: [['v_0', `${v0} m/s`], ['a', `${a} m/s²`], ['t', `${t} s`]], sym: 'v', wert: v0 + a * t, einheit: 'm/s', fallen: [{ wert: a * t, hinweis: 'Die Anfangsgeschwindigkeit fehlt.' }], weg: [`$v = v_0 + a t = ${v0}\\,\\text{m/s} + ${a}\\,\\text{m/s}^2 \\cdot ${t}\\,\\text{s} = ${v0 + a * t}\\,\\text{m/s}$`] }; },
        { frage: 'Eine Kugel wird waagerecht abgeworfen, eine zweite gleichzeitig aus derselben Höhe fallen gelassen. Welche ist zuerst unten (ohne Luftwiderstand)?', richtig: 'beide gleichzeitig', falsch: ['die fallen gelassene', 'die geworfene'], warum: { 'die fallen gelassene': 'Die geworfene legt zwar einen längeren Weg zurück, senkrecht bewegen sich aber beide gleich.' } },
        { frage: 'Welche Form hat die Bahn beim waagerechten Wurf ohne Luftwiderstand?', richtig: 'eine Parabel', falsch: ['ein Viertelkreis', 'eine gerade, schräge Linie'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Beim waagerechten Wurf ist die Bewegung waagerecht {gleichförmig} und senkrecht {beschleunigt}.', dazu: ['verzögert', 'in Ruhe'] },
      ],
      mittel: [
        () => { const v0 = z.aus([5, 8, 10, 12, 15, 20]), h = r2((v0 * v0) / 19.62); return { art: 'zahl', frage: `Ein Ball wird mit ${v0} m/s senkrecht nach oben geworfen. Welche Höhe über dem Abwurfpunkt erreicht er? ($g = 9{,}81\\,\\text{m/s}^2$, ohne Luftwiderstand)`, sym: 'h_{max}', wert: h, einheit: 'm', tol: 0.01, st: 2, fallen: [{ wert: r2(v0 / 9.81), hinweis: 'Das ist die Steigzeit.' }, { wert: r2((v0 * v0) / 9.81), hinweis: 'Im Nenner steht 2g.' }], weg: [`$h_{max} = \\frac{v_0^2}{2g} = \\frac{(${v0}\\,\\text{m/s})^2}{2 \\cdot 9{,}81\\,\\text{m/s}^2} \\approx ${tz(h, 2)}\\,\\text{m}$`] }; },
        () => { const s0 = z.ganz(2, 10) * 10, v0 = z.ganz(3, 12), t = z.ganz(3, 8), a = z.aus([1, 2]), s = s0 + v0 * t + (a * t * t) / 2; return { art: 'zahl', frage: `Eine Radfahrerin ist zu Beginn ${s0} m vom Ortsschild entfernt, fährt mit ${v0} m/s von ihm weg und beschleunigt ${t} s lang mit ${a} m/s². Wie weit ist sie danach vom Schild entfernt?`, sym: 's', wert: s, einheit: 'm', fallen: [{ wert: s - s0, hinweis: 'Der Anfangsabstand fehlt.' }, { wert: s0 + v0 * t + a * t * t, hinweis: 'Beim Anteil der Beschleunigung steht der Faktor ½.' }], weg: [`$s = s_0 + v_0 t + \\frac{a}{2} t^2$`, `$s = ${s0}\\,\\text{m} + ${v0 * t}\\,\\text{m} + ${tz((a * t * t) / 2)}\\,\\text{m} = ${tz(s)}\\,\\text{m}$`] }; },
        () => { const h = z.aus([0.8, 1.25, 2, 10, 20]), t = r2(Math.sqrt((2 * h) / 9.81)); return { art: 'zahl', frage: `Eine Kugel rollt waagerecht von einer ${de(h)} m hohen Kante. Wie lange fällt sie? ($g = 9{,}81\\,\\text{m/s}^2$)`, sym: 't', wert: t, einheit: 's', tol: 0.02, st: 2, fallen: [{ wert: r2((2 * h) / 9.81), hinweis: 'Die Wurzel fehlt.' }], weg: [`$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot ${tz(h)}\\,\\text{m}}{9{,}81\\,\\text{m/s}^2}} \\approx ${tz(t, 2)}\\,\\text{s}$`] }; },
      ],
      schwer: [
        () => { const h = z.aus([0.8, 1.25, 2, 20]), v = z.aus([3, 4, 6, 8, 12]), t = Math.sqrt((2 * h) / 9.81), w = r2(v * t); return { art: 'zahl', frage: `Ein Ball wird aus ${de(h)} m Höhe waagerecht mit ${v} m/s abgeworfen. Wie weit entfernt (waagerecht gemessen) trifft er auf? ($g = 9{,}81\\,\\text{m/s}^2$)`, sym: 'w', wert: w, einheit: 'm', tol: 0.02, st: 2, fallen: [{ wert: r2((v * 2 * h) / 9.81), hinweis: 'Bei der Fallzeit fehlt die Wurzel.' }], weg: [`$t = \\sqrt{\\frac{2h}{g}} \\approx ${tz(t, 3)}\\,\\text{s}$`, `$w = v_0 \\cdot t \\approx ${tz(w, 2)}\\,\\text{m}$`] }; },
        () => { const h = z.aus([0.8, 1.25]), w = z.aus([0.6, 0.9, 1.2, 1.5]), t = Math.sqrt((2 * h) / 9.81), v = r2(w / t); return { art: 'zahl', frage: `Eine Kugel rollt von einem ${de(h)} m hohen Tisch und landet ${de(w)} m von der Tischkante entfernt (waagerecht). Mit welcher Geschwindigkeit hat sie den Tisch verlassen? ($g = 9{,}81\\,\\text{m/s}^2$)`, sym: 'v_0', wert: v, einheit: 'm/s', tol: 0.02, st: 2, fallen: [{ wert: r2(w / h), hinweis: 'Teile durch die Fallzeit, nicht durch die Höhe.' }], weg: [`$t = \\sqrt{\\frac{2h}{g}} \\approx ${tz(t, 3)}\\,\\text{s}$`, `$v_0 = \\frac{w}{t} \\approx ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Ein Hilfsflugzeug fliegt waagerecht und soll ein Paket auf ein Ziel abwerfen. Warum muss es vor dem Ziel loslassen? Was sieht der Pilot, wenn man den Luftwiderstand vernachlässigt?', muster: 'Das Paket behält die waagerechte Geschwindigkeit des Flugzeugs und fällt gleichzeitig. Während der Fallzeit legt es waagerecht noch die Strecke v0 mal t zurück. Vom Flugzeug aus gesehen fällt es senkrecht nach unten und bleibt immer unter ihm.', punkte: ['Paket behält waagerechte Geschwindigkeit', 'Weg während der Fallzeit', 'vom Flugzeug aus senkrecht unter ihm'] },
      ] },
  ],
};
