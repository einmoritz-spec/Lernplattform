import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// Stehende Welle auf einer Saite mit n Bäuchen
const bauch = (n, y, name) => { let a = '', b = ''; for (let i = 0; i <= 120; i++) { const x = 30 + (i / 120) * 240, v = 22 * Math.sin((i / 120) * n * Math.PI); a += `${x},${(y - v).toFixed(1)} `; b += `${x},${(y + v).toFixed(1)} `; } return `<polyline points="${a}" fill="none" stroke="var(--z-blau)" stroke-width="2.5"/><polyline points="${b}" fill="none" stroke="var(--z-blau)" stroke-width="2" stroke-dasharray="5 4"/><line x1="30" y1="${y - 26}" x2="30" y2="${y + 26}" stroke="var(--text)" stroke-width="3"/><line x1="270" y1="${y - 26}" x2="270" y2="${y + 26}" stroke="var(--text)" stroke-width="3"/><text x="285" y="${y + 5}">${name}</text>`; };
const saite = {
  svg: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="var(--text)">${bauch(1, 34, 'l = λ/2')}${bauch(2, 100, 'l = λ')}${bauch(3, 166, 'l = 3λ/2')}</svg>`,
  alt: 'Drei stehende Wellen auf einer beidseitig eingespannten Saite mit einem, zwei und drei Bäuchen. Die Saitenlänge ist eine halbe, eine ganze und anderthalb Wellenlängen.',
  unterschrift: 'Grundschwingung und erste zwei Oberschwingungen einer eingespannten Saite',
};

export default {
  einstieg: 'Zwei Lautsprecher spielen denselben Ton, und doch gibt es Plätze im Raum, an denen du ihn kaum hörst. Wellen können sich verstärken, aber auch auslöschen.',
  abschnitte: [
    { titel: 'Wellen überlagern sich', teile: [
      'Treffen zwei Wellen aufeinander, addieren sich an jeder Stelle ihre Elongationen mit Vorzeichen. Das heißt **Superposition** (Überlagerung). Danach laufen beide unverändert weiter.',
      'Die dauerhafte Verstärkung an manchen Orten und Abschwächung an anderen heißt **Interferenz**. Ein stabiles Muster entsteht nur, wenn die Wellen **kohärent** sind: Sie haben dieselbe Frequenz und eine feste Phasenbeziehung.',
      'Die **Phasendifferenz** $\\Delta\\varphi$ sagt, um welchen Teil einer Schwingung die eine Welle gegenüber der anderen verschoben ist. Schwingen zwei Erreger im Gleichtakt, entsteht sie nur durch den **Gangunterschied** $\\Delta s$, also den Unterschied der Wege bis zum betrachteten Ort.',
      { art: 'formel', tex: '\\frac{\\Delta s}{\\lambda} = \\frac{\\Delta \\varphi}{2\\pi}', groessen: [['\\Delta s', 'Gangunterschied', 'm'], ['\\lambda', 'Wellenlänge', 'm'], ['\\Delta \\varphi', 'Phasendifferenz (Bogenmaß)', '']] },
      { art: 'tabelle', kopf: ['Gangunterschied', 'Phasendifferenz', 'Ergebnis (Erreger im Gleichtakt)'], zeilen: [['$\\Delta s = k \\cdot \\lambda$', '$k \\cdot 2\\pi$', 'größte Verstärkung (**konstruktiv**)'], ['$\\Delta s = (k + \\frac12) \\cdot \\lambda$', '$(2k+1) \\cdot \\pi$', 'größte Abschwächung (**destruktiv**), bei gleichen Amplituden Auslöschung']] },
      'Dabei ist $k = 0, 1, 2, \\dots$',
      { art: 'modul', laden: () => import('../module/interferenz-quellen.js'), titel: 'Zwei Erreger', text: 'Ziehe den Punkt P an verschiedene Stellen. Suche Orte mit Δs = λ und mit Δs = λ/2 und vergleiche die Schwingung in P.' },
      { art: 'irrtum', falsch: 'Bei Auslöschung wird Energie vernichtet.', richtig: 'Die Energie wird nur anders verteilt. Was an den Auslöschungsstellen fehlt, findet sich an den Stellen der Verstärkung.' },
    ] },
    { titel: 'Stehende Wellen', teile: [
      'Läuft eine Welle auf ein Ende zu und wird reflektiert, überlagern sich hinlaufende und rücklaufende Welle. Beide haben gleiche Frequenz und Wellenlänge. Es entsteht eine **stehende Welle**: Das Muster wandert nicht mehr.',
      'In den **Schwingungsknoten** ruhen die Teilchen immer. In den **Schwingungsbäuchen** schwingen sie mit der größten Amplitude.',
      { art: 'merke', text: 'Benachbarte Knoten haben den Abstand $\\frac{\\lambda}{2}$, ebenso benachbarte Bäuche. Von einem Knoten zum nächsten Bauch sind es $\\frac{\\lambda}{4}$.' },
      { art: 'modul', laden: () => import('../module/interferenz-stehend.js'), titel: 'Hin, zurück, zusammen', text: 'Lass die Zeit laufen und beobachte, wo die blaue Summe immer null bleibt. Schalte dann das Ende um.' },
      { art: 'tabelle', titel: 'Fortschreitende und stehende Welle', kopf: ['', 'fortschreitend', 'stehend'], zeilen: [['Amplitude', 'überall gleich', 'vom Ort abhängig: null im Knoten, größte im Bauch'], ['Phase', 'ändert sich stetig von Ort zu Ort', 'zwischen zwei Knoten alle gleich, im Nachbarfeld entgegengesetzt'], ['Energie', 'wird weitertransportiert', 'bleibt gespeichert und pendelt zwischen Bewegungs- und Spannenergie']] },
    ] },
    { titel: 'Eigenschwingungen', teile: [
      'Auf einer begrenzten Saite mit zwei festen Enden entsteht nur dann eine kräftige stehende Welle, wenn an beiden Enden Knoten liegen. Dann passt eine ganze Zahl halber Wellenlängen auf die Länge $l$.',
      { art: 'bild', ...saite },
      { art: 'formel', tex: 'l = n \\cdot \\frac{\\lambda_n}{2} \\qquad f_n = n \\cdot \\frac{c}{2\\,l}', groessen: [['l', 'Länge', 'm'], ['n', 'Nummer der Eigenschwingung: 1, 2, 3, …', ''], ['c', 'Wellengeschwindigkeit auf dem Träger', 'm/s'], ['f_n', 'Eigenfrequenz', 'Hz']], text: '$f_1$ ist die Grundfrequenz. Alle höheren sind ganzzahlige Vielfache davon.' },
      'Ein Träger mit zwei losen Enden, etwa die Luft in einem beidseitig offenen Rohr, hat an den Enden Bäuche und dieselben Eigenfrequenzen. Ist ein Ende fest und eines lose (einseitig geschlossenes Rohr), passt ein ungerades Vielfaches von $\\frac{\\lambda}{4}$ hinein:',
      { art: 'formel', tex: 'l = (2n-1) \\cdot \\frac{\\lambda_n}{4} \\qquad f_n = (2n-1) \\cdot \\frac{c}{4\\,l}', groessen: [['l', 'Länge', 'm'], ['n', '1, 2, 3, …', '']] },
      'Regt man den Träger genau mit einer Eigenfrequenz an, kommt **Resonanz** zustande: Die Wellen verstärken sich bei jedem Hin und Her, die Amplitude wird groß. So klingen Saiten und Flöten.',
      { art: 'mehr', titel: 'Wellenlänge messen mit Reflexion', teile: [
        'Stelle vor einen Sender (Lautsprecher, Mikrowellensender) eine Wand. Davor entsteht eine stehende Welle. Fahre mit dem Empfänger entlang und miss den Abstand mehrerer aufeinanderfolgender Minima.',
        { art: 'beispiel', aufgabe: 'Zwischen dem 1. und dem 9. Minimum liegen 68 cm, der Ton hat 2,0 kHz. Bestimme Wellenlänge und Geschwindigkeit.', schritte: ['Vom 1. bis zum 9. Minimum sind es 8 Abstände: $\\frac{\\lambda}{2} = \\frac{68\\,\\text{cm}}{8} = 8{,}5\\,\\text{cm}$', '$\\lambda = 17\\,\\text{cm}$', '$c = \\lambda \\cdot f = 0{,}17\\,\\text{m} \\cdot 2000\\,\\text{Hz} = 340\\,\\frac{\\text{m}}{\\text{s}}$'] },
        'Mehrere Abstände zusammen zu messen verkleinert den Fehler, weil sich die Ableseunsicherheit auf viele Abstände verteilt. Die Minima gehen in der Praxis nicht ganz auf null, denn die reflektierte Welle ist etwas schwächer als die hinlaufende.',
      ] },
      { art: 'mehr', titel: 'Stehende Welle als Gleichung', teile: [
        'Für zwei gegenläufige Wellen gleicher Amplitude gilt mit dem Additionstheorem:',
        { art: 'formel', tex: 'y = 2\\,y_{max} \\cdot \\cos\\left(2\\pi\\frac{x}{\\lambda}\\right) \\cdot \\sin\\left(2\\pi\\frac{t}{T}\\right)', groessen: [['y_{max}', 'Amplitude jeder einzelnen Welle', 'm']], text: 'Ort und Zeit stehen in getrennten Faktoren. Deshalb wandert nichts. Hier liegt bei $x = 0$ ein Bauch.' },
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Stehende Welle auf dem Gummiseil', frage: 'Bei welchen Frequenzen bilden sich Bäuche und Knoten?',
      material: ['eine etwa 2 m lange Gummischnur oder ein weiches Seil', 'ein fester Haltepunkt (Türklinke, Stativ)', 'eine Stoppuhr', 'ein Maßband'],
      sicherheit: 'Spanne die Gummischnur nur mäßig und sichere den Haltepunkt, damit sie nicht zurückschnellt.',
      schritte: ['Befestige ein Ende, spanne die Schnur und miss die gespannte Länge.', 'Bewege das andere Ende wenig auf und ab und steigere langsam das Tempo, bis ein großer Bauch steht.', 'Suche das Tempo für zwei und für drei Bäuche, ohne die Spannung zu ändern.', 'Stoppe jeweils die Zeit für 20 Handbewegungen und berechne die Frequenz.'],
      beobachtung: 'Nur bei bestimmten Frequenzen entsteht ein ruhiges Muster mit großer Amplitude. Die Frequenz für zwei Bäuche ist etwa doppelt, für drei etwa dreimal so groß wie für einen Bauch. Die Werte streuen um einige Prozent, weil die Hand nicht ganz gleichmäßig schwingt.',
      auswertung: ['Mit $\\lambda_n = \\frac{2l}{n}$ ergibt $c = \\lambda_n \\cdot f_n$ für alle drei Muster ungefähr denselben Wert. Die bewegte Hand liegt fast in einem Knoten, weil ihr Ausschlag viel kleiner ist als der im Bauch.'] },
    { titel: 'Leise Stellen im Raum', frage: 'Hörst du Interferenz?',
      material: ['zwei Lautsprecher am selben Ausgang (oder eine Stereoanlage)', 'eine App als Tongenerator mit 1000 Hz', 'ein möglichst wenig möblierter Raum'],
      sicherheit: 'Stelle den Ton leise ein, ein Dauerton ist anstrengend.',
      schritte: ['Stelle die Lautsprecher etwa 1 m auseinander und spiele den Ton in Mono.', 'Halte dir ein Ohr zu und gehe in 2 m Abstand langsam quer vor den Lautsprechern entlang.', 'Schalte einen Lautsprecher aus und gehe denselben Weg noch einmal.'],
      beobachtung: 'Mit zwei Lautsprechern wechseln alle paar Dezimeter lautere und leisere Stellen. Mit einem Lautsprecher sind die Schwankungen viel schwächer. Ganz still wird es nirgends, weil Wände und Möbel zusätzlich reflektieren.',
      auswertung: ['An den leisen Stellen beträgt der Gangunterschied ungefähr ein ungerades Vielfaches von $\\frac{\\lambda}{2} \\approx 17\\,\\text{cm}$.'] },
  ],
  merken: [
    { titel: 'Superposition', text: 'Die Elongationen mehrerer Wellen addieren sich an jedem Ort mit Vorzeichen.' },
    { titel: 'Interferenz', text: 'Bei kohärenten Wellen im Gleichtakt: Verstärkung für $\\Delta s = k\\lambda$, Abschwächung für $\\Delta s = (k+\\frac12)\\lambda$.' },
    { titel: 'Kohärenz', text: 'Gleiche Frequenz und feste Phasenbeziehung. Ohne sie gibt es kein bleibendes Muster.' },
    { titel: 'Stehende Welle', text: 'Entsteht aus zwei gegenläufigen Wellen gleicher Frequenz. Knotenabstand $\\frac{\\lambda}{2}$, Energie bleibt gespeichert.' },
    { titel: 'Eigenfrequenzen', text: 'Zwei gleiche Enden: $f_n = \\frac{n\\,c}{2l}$. Verschiedene Enden: $f_n = \\frac{(2n-1)\\,c}{4l}$.' },
  ],
  uebungen: [
    { id: 'gang', titel: 'Gangunterschied', text: 'Verstärkung und Auslöschung vorhersagen',
      leicht: [
        () => { const l = z.aus([2, 4, 5, 8]), k = z.ganz(1, 6), halb = z.aus([0, 1]); const ds = +(l * (k + halb / 2)).toFixed(1); return { frage: `Zwei Erreger schwingen im Gleichtakt, $\\lambda = ${l}\\,\\text{cm}$. An einem Ort beträgt der Gangunterschied ${de(ds)} cm. Was geschieht dort?`, richtig: halb ? 'größte Abschwächung' : 'größte Verstärkung', falsch: [halb ? 'größte Verstärkung' : 'größte Abschwächung', 'weder noch, die Wellen stören sich nicht'], erkl: `$\\Delta s : \\lambda = ${tz(k + halb / 2)}$, also ${halb ? 'ein ungerades Vielfaches von $\\lambda/2$' : 'ein ganzes Vielfaches von $\\lambda$'}.` }; },
        { frage: 'Zwei Wellenberge gleicher Höhe treffen sich. Was entsteht in diesem Augenblick?', richtig: 'ein doppelt so hoher Berg', falsch: ['eine ebene Fläche', 'ein gleich hoher Berg', 'ein Tal gleicher Tiefe'] },
        { frage: 'Wann heißen zwei Wellen kohärent?', richtig: 'wenn sie gleiche Frequenz und feste Phasenbeziehung haben', falsch: ['wenn sie gleiche Amplitude und gleiche Laufrichtung haben', 'wenn sie in verschiedenen Stoffen gleich schnell laufen', 'wenn sie zur selben Zeit an einem Ort beginnen'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Verstärkung gibt es bei einem Gangunterschied von einem {ganzen} Vielfachen der Wellenlänge, Auslöschung bei einem ungeraden Vielfachen der {halben} Wellenlänge.', dazu: ['doppelten', 'viertel'] },
      ],
      mittel: [
        () => { const l = z.aus([40, 50, 60, 80]), a = z.schritt(200, 320, 10), k = z.ganz(1, 3); const b = a + k * l; return { art: 'zahl', frage: `Punkt P ist ${a} cm vom einen und ${b} cm vom anderen Lautsprecher entfernt. Beide senden im Gleichtakt. In P hört man zum ${k}. Mal neben der Mitte ein Maximum (k = ${k}). Wie groß ist die Wellenlänge?`, sym: '\\lambda', wert: l, einheit: 'cm', fallen: [{ wert: b - a === l ? 2 * l : b - a, hinweis: 'Der Gangunterschied ist das k-fache der Wellenlänge.' }], weg: [`$\\Delta s = ${b}\\,\\text{cm} - ${a}\\,\\text{cm} = ${b - a}\\,\\text{cm}$`, `$\\lambda = \\frac{\\Delta s}{k} = \\frac{${b - a}\\,\\text{cm}}{${k}} = ${l}\\,\\text{cm}$`] }; },
        { art: 'zahl', frage: 'Zwei Wellen mit 24 cm Wellenlänge haben an einem Ort 6 cm Gangunterschied. Wie groß ist die Phasendifferenz in Grad?', sym: '\\Delta\\varphi', wert: 90, einheit: '°', fallen: [{ wert: 4, hinweis: 'Du hast den Bruch umgedreht.' }, { wert: 45, hinweis: 'Eine ganze Wellenlänge entspricht 360°, nicht 180°.' }], weg: ['$\\frac{\\Delta s}{\\lambda} = \\frac{6}{24} = \\frac14$', '$\\Delta\\varphi = \\frac14 \\cdot 360° = 90°$'] },
        { frage: 'Zwei Erreger schwingen im Gegentakt. Was gilt auf der Mittelsenkrechten ihrer Verbindungslinie?', richtig: 'Dort löschen sich die Wellen aus.', falsch: ['Dort verstärken sie sich am stärksten.', 'Dort wechseln Berge und Knoten ständig.', 'Dort gibt es keine Wellen, weil sie abgelenkt werden.'], erkl: 'Der Gangunterschied ist null, die Phasendifferenz von π bleibt.' },
        { frage: 'Warum ergeben zwei verschiedene Glühlampen auf einem Schirm kein Interferenzmuster?', richtig: 'Ihr Licht ist nicht kohärent, die Phasen ändern sich ständig und unregelmäßig.', falsch: ['Licht ist keine Welle und kann deshalb nicht interferieren.', 'Glühlampen sind zu hell, um Muster zu erkennen.', 'Die Wellen des Lichts gehen aneinander vorbei, ohne sich zu überlagern.'] },
      ],
      schwer: [
        () => { const d = z.aus([1.5, 2.3, 3.1]), f = z.aus([425, 850, 1700]); const l = 340 / f; const n = Math.ceil(d / l) - 1; const A = 2 * n + 1; return { art: 'zahl', frage: `Zwei Lautsprecher stehen ${de(d)} m auseinander und senden im Gleichtakt ${f} Hz (c = 340 m/s). Wie viele Richtungen mit Maxima gibt es vor den Lautsprechern, die Mitte mitgezählt? Berücksichtige nur $|\\Delta s| < d$.`, wert: A, einheit: '', st: 0, tol: 0, fallen: [{ wert: n, hinweis: 'Zähle die Maxima auf beiden Seiten und die Mitte.' }], weg: [`$\\lambda = \\frac{c}{f} = ${tz(l)}\\,\\text{m}$`, `Der Gangunterschied ist kleiner als der Abstand: $k\\lambda < ${tz(d)}\\,\\text{m}$, also $k < ${tz(d / l, 2)}$. Größtes $k = ${n}$.`, `Anzahl $= 2 \\cdot ${n} + 1 = ${A}$`] }; },
        { art: 'offen', frage: 'Ein Kopfhörer mit aktiver Geräuschunterdrückung nimmt Lärm mit einem Mikrofon auf und gibt selbst etwas aus. Erkläre, wie das leiser machen kann und warum es bei tiefem, gleichmäßigem Brummen am besten klappt.', muster: 'Der Kopfhörer erzeugt eine Schallwelle gleicher Frequenz und Amplitude mit der Phasendifferenz π. Am Ohr addieren sich beide ungefähr zu null. Gleichmäßiges Brummen ist vorhersagbar, und bei großer Wellenlänge stören kleine Verzögerungen und Ortsunterschiede wenig.', punkte: ['Gegenschall mit Phasendifferenz π', 'Superposition ergibt fast null', 'große Periodendauer und Wellenlänge verzeihen kleine Fehler'] },
        { frage: 'Zwei Lautsprecher werden mit 500 Hz und 503 Hz betrieben. Was hörst du an einem festen Ort?', richtig: 'einen Ton, dessen Lautstärke dreimal je Sekunde an- und abschwillt', falsch: ['ein festes Muster mit leisen und lauten Stellen im Raum', 'einen gleichmäßig lauten Ton mit 1003 Hz', 'nichts, weil sich die beiden Töne dauerhaft auslöschen'], erkl: 'Die Phasendifferenz ändert sich ständig. Das heißt Schwebung.' },
      ] },
    { id: 'stehend', titel: 'Stehende Wellen', text: 'Knoten, Bäuche und Eigenfrequenzen',
      leicht: [
        () => { const l = z.aus([30, 40, 50, 66, 80]); return { art: 'zahl', frage: `Bei einer stehenden Welle haben zwei benachbarte Knoten ${l} cm Abstand. Wie groß ist die Wellenlänge?`, sym: '\\lambda', wert: 2 * l, einheit: 'cm', fallen: [{ wert: l, hinweis: 'Zwischen zwei Knoten liegt nur eine halbe Wellenlänge.' }, { wert: l / 2, hinweis: 'Die Wellenlänge ist doppelt so groß wie der Knotenabstand.' }], weg: [`$\\lambda = 2 \\cdot ${l}\\,\\text{cm} = ${2 * l}\\,\\text{cm}$`] }; },
        { frage: 'Was ist ein Schwingungsknoten?', richtig: 'eine Stelle, an der das Teilchen dauernd ruht', falsch: ['eine Stelle mit der größten Amplitude', 'eine Stelle, die nur kurz durch null geht', 'ein Teilchen, das mit der Welle mitwandert'] },
        { art: 'zuordnen', frage: 'Welcher Abstand gehört dazu?', paare: [['Knoten bis nächster Knoten', 'λ/2'], ['Knoten bis nächster Bauch', 'λ/4'], ['ein Berg bis nächster Berg der Welle', 'λ']], dazu: ['2λ'] },
        { frage: 'Eine Saite ist an beiden Enden eingespannt und schwingt in der Grundschwingung. Was liegt in der Mitte?', richtig: 'ein Bauch', falsch: ['ein Knoten', 'ein festes Ende', 'abwechselnd Knoten und Bauch'] },
      ],
      mittel: [
        () => { const l = z.aus([0.5, 0.6, 0.75, 1.2]), c = z.aus([240, 360, 480]), n = z.ganz(1, 4); const f = +((n * c) / (2 * l)).toFixed(2); return { art: 'zahl', frage: `Eine ${de(l)} m lange, beidseitig eingespannte Saite hat die Wellengeschwindigkeit ${c} m/s. Wie groß ist die ${n}. Eigenfrequenz?`, sym: `f_${n}`, wert: f, einheit: 'Hz', fallen: [{ wert: (n * c) / l, hinweis: 'Auf die Länge passen halbe Wellenlängen: Teile durch $2l$.' }, { wert: (n * c) / (4 * l), hinweis: 'Durch $4l$ teilst du nur bei verschiedenen Enden.' }], weg: [`$f_n = n \\cdot \\frac{c}{2l}$`, `$f_${n} = ${n} \\cdot \\frac{${c}\\,\\text{m/s}}{2 \\cdot ${tz(l)}\\,\\text{m}} = ${tz(f, 1)}\\,\\text{Hz}$`] }; },
        { art: 'zahl', frage: 'Ein einseitig geschlossenes Rohr ist 25 cm lang (c = 340 m/s). Wie groß ist seine Grundfrequenz? Die Korrektur an der Öffnung darfst du weglassen.', sym: 'f_1', wert: 340, einheit: 'Hz', fallen: [{ wert: 680, hinweis: 'Geschlossen und offen: Auf die Länge passt nur $\\lambda/4$.' }, { wert: 3.4, hinweis: 'Rechne cm in m um.' }], weg: ['$\\lambda_1 = 4l = 1{,}00\\,\\text{m}$', '$f_1 = \\frac{c}{\\lambda_1} = 340\\,\\text{Hz}$'] },
        { frage: 'Eine Saite hat die Grundfrequenz 220 Hz. Welche Frequenz kann sie nicht als Eigenschwingung haben?', richtig: '330 Hz', falsch: ['440 Hz', '660 Hz', '880 Hz'] },
        { frage: 'Du drückst eine Gitarrensaite in der Mitte fest und zupfst eine Hälfte. Wie ändert sich die Grundfrequenz bei gleicher Spannung?', richtig: 'Sie verdoppelt sich.', falsch: ['Sie halbiert sich.', 'Sie bleibt gleich.', 'Sie vervierfacht sich.'] },
      ],
      schwer: [
        () => { const f = z.aus([2000, 2500, 4000]), n = z.ganz(5, 10); const d = +((n * 34000) / (2 * f)).toFixed(2); return { art: 'zahl', frage: `Vor einer Wand misst ein Mikrofon bei einem Ton von ${de(f / 1000)} kHz: Vom 1. bis zum ${n + 1}. Minimum sind es ${de(d)} cm. Wie groß ist die Schallgeschwindigkeit?`, sym: 'c', wert: 340, einheit: 'm/s', fallen: [{ wert: 170, hinweis: 'Der Abstand zweier Minima ist nur $\\lambda/2$.' }, { wert: (340 * n) / (n + 1), hinweis: `Zwischen dem 1. und ${n + 1}. Minimum liegen ${n} Abstände.` }], weg: [`$\\frac{\\lambda}{2} = \\frac{${tz(d)}\\,\\text{cm}}{${n}} = ${tz(d / n)}\\,\\text{cm}$, also $\\lambda = ${tz((2 * d) / n)}\\,\\text{cm}$`, `$c = \\lambda f = ${tz((2 * d) / n / 100, 4)}\\,\\text{m} \\cdot ${f}\\,\\text{Hz} = 340\\,\\frac{\\text{m}}{\\text{s}}$`] }; },
        { art: 'zahl', frage: 'Über einem Rohr mit Wasser schwingt eine Stimmgabel mit 440 Hz. Beim Ablassen des Wassers klingt die Luftsäule zuerst bei 18,8 cm Länge laut, dann wieder bei 57,8 cm. Wie groß ist die Schallgeschwindigkeit?', sym: 'c', wert: 343.2, einheit: 'm/s', st: 1, tol: 0.01, fallen: [{ wert: 171.6, hinweis: 'Zwischen zwei Resonanzen liegt eine halbe Wellenlänge.' }, { wert: 330.9, hinweis: 'Aus der ersten Länge allein wird es ungenau, weil der Bauch etwas über der Öffnung liegt. Nimm die Differenz.' }], weg: ['$\\frac{\\lambda}{2} = 57{,}8\\,\\text{cm} - 18{,}8\\,\\text{cm} = 39{,}0\\,\\text{cm}$', '$\\lambda = 0{,}780\\,\\text{m}$', '$c = 0{,}780\\,\\text{m} \\cdot 440\\,\\text{Hz} = 343{,}2\\,\\frac{\\text{m}}{\\text{s}}$'] },
        { art: 'offen', frage: 'Eine Saite schwingt in einer stehenden Welle. Zu einem Zeitpunkt ist sie überall gerade. Wo ist dann die Energie?', muster: 'Alle Punkte außer den Knoten gehen gerade mit größter Geschwindigkeit durch die Ruhelage. Die Energie steckt vollständig als Bewegungsenergie in der Saite. Eine Viertelperiode später ruht sie kurz bei größter Auslenkung, dann ist sie Spannenergie.', punkte: ['Saite ist nicht in Ruhe', 'Energie als Bewegungsenergie', 'später Spannenergie, Energie bleibt gespeichert'] },
        { art: 'offen', frage: 'Begründe mit der Reflexion, warum an einem festen Ende immer ein Knoten liegt.', muster: 'Am festen Ende wird die Welle mit einem Phasensprung von π reflektiert. Hinlaufende und rücklaufende Welle sind dort stets entgegengesetzt gleich, ihre Summe ist zu jeder Zeit null.', punkte: ['Phasensprung um π', 'beide Elongationen entgegengesetzt', 'Summe immer null'] },
      ] },
  ],
};
