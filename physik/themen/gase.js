import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const arbeit = `<svg viewBox="0 0 360 220" role="img" aria-label="Druck-Volumen-Diagramm bei konstantem Druck. Die Fläche unter der waagerechten Linie zwischen V1 und V2 ist die Volumenarbeit.">
<path d="M130 70H270V180H130z" fill="var(--z-gelb)" opacity=".55"/>
<g stroke="var(--text)" stroke-width="2" fill="none"><path d="M50 20V180H330"/><path d="M45 28l5-9 5 9M322 175l9 5-9 5"/></g>
<path d="M130 70H270" stroke="var(--z-rot)" stroke-width="4"/><path d="M270 70l-12-6v12z" fill="var(--z-rot)"/><circle cx="130" cy="70" r="5" fill="var(--z-rot)"/>
<path d="M50 70H130M130 70V180M270 70V180" stroke="var(--linie-stark)" stroke-dasharray="4 4"/>
<g font-size="15" font-family="sans-serif" fill="var(--text)" text-anchor="middle"><text x="36" y="75">p</text><text x="66" y="24">p</text><text x="340" y="198">V</text><text x="130" y="200">V₁</text><text x="270" y="200">V₂</text><text x="200" y="125">W = p · ΔV</text></g></svg>`;

export default {
  einstieg: 'Eine leere, zugeschraubte Plastikflasche wird im Kühlschrank eingedellt. Und wenn du bei einer Luftpumpe die Öffnung zuhältst, wird das Drücken immer schwerer.',
  abschnitte: [
    { titel: 'Gas als viele Teilchen', teile: [
      'Ein Gas besteht aus ungeheuer vielen Teilchen, die ungeordnet umherfliegen. Ein einzelnes kannst du nicht verfolgen. Alle zusammen, das **Vielteilchensystem**, beschreibt man mit wenigen **Zustandsgrößen**.',
      { art: 'tabelle', kopf: ['Zustandsgröße', 'Bedeutung im Teilchenbild'], zeilen: [['Druck $p$', 'Die Teilchen stoßen ständig gegen die Wände.'], ['Volumen $V$', 'Raum, den das Gas ausfüllt.'], ['Temperatur $T$', 'Je höher, desto schneller sind die Teilchen im Mittel.'], ['innere Energie $U$', 'gesamte Energie der Teilchen, beim selben Gas umso größer, je höher $T$ ist']] },
      'Gasgesetze rechnen immer mit der **absoluten Temperatur** in Kelvin. Bei $0\\,\\text{K}$ (etwa −273 °C) wäre die ungeordnete Bewegung so klein wie überhaupt möglich.',
      { art: 'formel', tex: 'T \\text{ in K} = \\vartheta \\text{ in °C} + 273', text: '$\\vartheta$ ist der griechische Buchstabe Theta und steht für die Celsius-Temperatur. Beispiel: 20 °C sind 293 K.' },
      'Auch beim Druck zählt der **absolute Druck**, gemessen gegen das Vakuum. Normaler Luftdruck ist etwa $100\\,\\text{kPa} = 1\\,\\text{bar}$. Zeigt ein Reifenmessgerät 2 bar Überdruck, herrschen im Reifen etwa 3 bar absolut.',
    ] },
    { titel: 'Drei Zustandsänderungen', teile: [
      'Man hält eine der drei Größen $p$, $V$, $T$ fest und untersucht, wie die beiden anderen zusammenhängen. Die Gasmenge bleibt dabei gleich.',
      { art: 'modul', laden: () => import('../module/gase-kolben.js'), titel: 'Gas im Zylinder', text: 'Wähle, was konstant bleibt, und verschiebe den Regler. Beobachte die Teilchen und den Punkt im Diagramm. Prüfe auch den letzten Messwert unter dem Bild.' },
      { art: 'tabelle', kopf: ['Konstant', 'Zusammenhang', 'Gesetz von'], zeilen: [['$T$ (isotherm)', '$p \\cdot V =$ konstant', 'Boyle und Mariotte'], ['$p$ (isobar)', '$\\dfrac{V}{T} =$ konstant', 'Gay-Lussac'], ['$V$ (isochor)', '$\\dfrac{p}{T} =$ konstant', 'Amontons']] },
      'Halbierst du das Volumen bei gleicher Temperatur, treffen die Teilchen doppelt so oft auf die Wände, der Druck verdoppelt sich. Erhöhst du bei festem Volumen die Temperatur, stoßen die Teilchen häufiger und heftiger.',
      { art: 'formel', tex: '\\frac{p_1 \\cdot V_1}{T_1} = \\frac{p_2 \\cdot V_2}{T_2}', text: 'Diese **Zustandsgleichung** fasst alle drei Gesetze zusammen. Sie gilt sehr gut für Gase, die nicht zu dicht und nicht kurz vor dem Kondensieren sind (**ideales Gas**).' },
      { art: 'beispiel', aufgabe: 'Ein Gas hat bei 100 kPa und 27 °C das Volumen 6 l. Es wird auf 2 l zusammengedrückt und hat danach 127 °C. Wie groß ist der Druck?', schritte: ['$T_1 = 300\\,\\text{K}$ und $T_2 = 400\\,\\text{K}$', '$p_2 = p_1 \\cdot \\dfrac{V_1}{V_2} \\cdot \\dfrac{T_2}{T_1} = 100\\,\\text{kPa} \\cdot 3 \\cdot \\dfrac{4}{3}$', '$p_2 = 400\\,\\text{kPa}$'] },
      { art: 'irrtum', falsch: 'Von 20 °C auf 40 °C verdoppelt sich die Temperatur, also auch der Druck.', richtig: 'In Kelvin steigt die Temperatur nur von 293 K auf 313 K. Der Druck steigt bei festem Volumen um etwa 7 %.' },
    ] },
    { titel: 'Volumenarbeit', teile: [
      'Dehnt sich ein Gas aus, schiebt es den Kolben und verrichtet Arbeit. Drückt man den Kolben hinein, wird Arbeit am Gas verrichtet. Diese Arbeit heißt **Volumenarbeit**.',
      { art: 'formel', tex: 'W = p \\cdot \\Delta V', groessen: [['W', 'Volumenarbeit', 'J'], ['p', 'Druck (hier konstant)', 'Pa'], ['\\Delta V', 'Volumenänderung', 'm³']], text: 'Praktisch: $1\\,\\text{kPa} \\cdot 1\\,\\text{l} = 1\\,\\text{J}$.' },
      { art: 'bild', svg: arbeit, alt: 'Volumenarbeit als Fläche im p-V-Diagramm', unterschrift: 'Die Fläche unter der Linie im p-V-Diagramm ist die Arbeit. Das gilt auch, wenn sich der Druck ändert.' },
      'Bei konstantem Volumen bewegt sich der Kolben nicht. Dann wird keine Volumenarbeit verrichtet.',
    ] },
    { titel: 'Der erste Hauptsatz der Thermodynamik', teile: [
      'Die innere Energie eines Gases kann man auf zwei Wegen ändern: durch Wärme $Q$ und durch Arbeit $W$. Das ist der Energieerhaltungssatz für Wärmevorgänge und heißt **erster Hauptsatz**.',
      { art: 'formel', tex: '\\Delta U = Q + W', groessen: [['\\Delta U', 'Änderung der inneren Energie', 'J'], ['Q', 'Wärme, positiv wenn sie dem Gas zugeführt wird', 'J'], ['W', 'Arbeit, positiv wenn sie am Gas verrichtet wird', 'J']], text: 'Verrichtet das Gas selbst Arbeit, ist $W$ negativ.' },
      { art: 'tabelle', kopf: ['Vorgang (ideales Gas)', 'Was folgt'], zeilen: [['$V$ konstant', '$W = 0$, die ganze Wärme erhöht $U$'], ['$T$ konstant', '$\\Delta U = 0$, zugeführte Wärme wird als Arbeit abgegeben'], ['$p$ konstant, Erwärmen', 'ein Teil der Wärme erhöht $U$, der Rest wird Arbeit'], ['sehr schnell zusammendrücken', '$Q \\approx 0$, die Arbeit erhöht $U$, das Gas wird heiß']] },
      { art: 'beispiel', aufgabe: 'Einem Gas werden 500 J Wärme zugeführt. Es dehnt sich aus und verrichtet 200 J Arbeit. Wie ändert sich die innere Energie?', schritte: ['$Q = +500\\,\\text{J}$. Das Gas gibt Arbeit ab, also $W = -200\\,\\text{J}$.', '$\\Delta U = 500\\,\\text{J} - 200\\,\\text{J} = 300\\,\\text{J}$. Das Gas wird wärmer.'] },
    ] },
  ],
  versuche: [
    { titel: 'Der Luftballon auf der Flasche', frage: 'Was macht Luft, wenn sie wärmer wird und sich ausdehnen darf?',
      material: ['leere Glasflasche', 'Luftballon', 'Schüssel mit heißem Leitungswasser', 'Schüssel mit kaltem Wasser'],
      sicherheit: 'Kein kochendes Wasser verwenden. Eine sehr kalte Glasflasche kann in heißem Wasser springen, darum beginne bei Zimmertemperatur.',
      schritte: ['Stülpe den Ballon über den Flaschenhals.', 'Stelle die Flasche in das warme Wasser und warte.', 'Stelle sie danach in das kalte Wasser.'],
      beobachtung: 'Im warmen Wasser richtet sich der Ballon auf und wölbt sich etwas. Im kalten Wasser fällt er zusammen oder wird sogar leicht in die Flasche gezogen. Er wird nicht prall.',
      auswertung: ['Die Luft dehnt sich beim Erwärmen aus. Von 20 °C auf 50 °C wächst das Volumen aber nur um etwa ein Zehntel.'] },
    { titel: 'Luft in der Spritze', frage: 'Wie hängen Druck und Volumen zusammen?',
      material: ['große Kunststoffspritze ohne Nadel (zum Beispiel aus der Apotheke)'],
      sicherheit: 'Nur ohne Nadel. Richte die Spritze nicht auf Gesichter.',
      schritte: ['Ziehe die Spritze halb voll Luft.', 'Halte die Öffnung fest mit dem Finger zu.', 'Drücke den Kolben hinein und lass ihn los.', 'Ziehe ihn heraus und lass ihn wieder los.'],
      beobachtung: 'Je weiter du hineindrückst, desto mehr Kraft brauchst du. Losgelassen federt der Kolben fast bis zum Anfang zurück, bei etwas Reibung nicht ganz.',
      auswertung: ['Kleineres Volumen bedeutet höheren Druck. Beim Herausziehen sinkt der Druck unter den Luftdruck, und die Außenluft schiebt den Kolben zurück.'] },
  ],
  merken: [
    { titel: 'Zustandsgrößen', text: 'Druck, Volumen, Temperatur und innere Energie beschreiben den Zustand eines Gases.' },
    { titel: 'Kelvin und absoluter Druck', text: '$T$ in K $= \\vartheta$ in °C $+ 273$. Alle Gasgesetze brauchen Kelvin und absoluten Druck.' },
    { titel: 'Gasgesetze', text: '$\\dfrac{p \\cdot V}{T}$ bleibt für eine feste Gasmenge gleich.' },
    { titel: 'Volumenarbeit', text: 'Bei konstantem Druck ist $W = p \\cdot \\Delta V$.' },
    { titel: 'Erster Hauptsatz', text: '$\\Delta U = Q + W$. Wärme und Arbeit ändern die innere Energie.' },
  ],
  uebungen: [
    { id: 'gesetze', titel: 'Gasgesetze anwenden', text: 'Kelvin, Druck, Volumen und Temperatur',
      leicht: [
        () => { const c = z.schritt(-20, 180, 5); return { art: 'zahl', frage: `Rechne ${de(c)} °C in Kelvin um. Verwende 273.`, wert: c + 273, einheit: 'K', tol: 0.001, st: 0, weg: [`$T = (${c} + 273)\\,\\text{K} = ${c + 273}\\,\\text{K}$`] }; },
        () => { const p = z.aus([100, 120, 150]), k = z.ganz(2, 4), v = z.ganz(2, 5) * k; return { art: 'zahl', frage: `Ein Gas hat ${v} l und ${p} kPa. Bei gleicher Temperatur wird es auf ${v / k} l zusammengedrückt. Wie groß ist der Druck?`, sym: 'p_2', wert: p * k, einheit: 'kPa', fallen: [{ wert: +(p / k).toFixed(2), hinweis: 'Wird das Volumen kleiner, muss der Druck größer werden.' }], weg: ['$p_1 V_1 = p_2 V_2$', `$p_2 = \\dfrac{${p} \\cdot ${v}}{${v / k}}\\,\\text{kPa} = ${p * k}\\,\\text{kPa}$`] }; },
        { frage: 'Ein Gas wird bei gleicher Temperatur zusammengedrückt. Was passiert mit dem Druck?', richtig: 'Er steigt.', falsch: ['Er sinkt.', 'Er bleibt gleich.'] },
        { art: 'zuordnen', frage: 'Ordne jedem Fall den Zusammenhang zu.', paare: [['Temperatur konstant', '$p \\cdot V$ bleibt gleich'], ['Druck konstant', '$V : T$ bleibt gleich'], ['Volumen konstant', '$p : T$ bleibt gleich']] },
        { frage: 'Welche Temperaturangabe brauchst du in den Gasgesetzen?', richtig: 'die absolute Temperatur in Kelvin', falsch: ['die Temperatur in °C', 'nur den Temperaturunterschied'] },
      ],
      mittel: [
        () => { const t1 = z.aus([7, 17, 27]), T1 = t1 + 273, k = z.aus([1.2, 1.4, 1.5]), T2 = Math.round(T1 * k), t2 = T2 - 273, v = z.aus([2, 3, 5, 10]), w = (v * T2) / T1; return { art: 'zahl', frage: `${v} l Gas werden bei konstantem Druck von ${t1} °C auf ${t2} °C erwärmt. Wie groß ist das Volumen danach?`, sym: 'V_2', wert: +w.toFixed(3), einheit: 'l', st: 2, tipp: 'Erst in Kelvin umrechnen.', fallen: [{ wert: +((v * t2) / t1).toFixed(3), hinweis: 'Du hast mit °C gerechnet. Gasgesetze brauchen Kelvin.' }], weg: [`$T_1 = ${T1}\\,\\text{K}$, $T_2 = ${T2}\\,\\text{K}$`, `$V_2 = V_1 \\cdot \\dfrac{T_2}{T_1} = ${v}\\,\\text{l} \\cdot \\dfrac{${T2}}{${T1}} \\approx ${tz(w, 2)}\\,\\text{l}$`] }; },
        () => { const p = z.aus([200, 250, 300]), t1 = z.aus([7, 17, 27]), T1 = t1 + 273, t2 = t1 + z.aus([30, 40, 50]), T2 = t2 + 273, p2 = (p * T2) / T1; return { art: 'zahl', frage: `In einem Reifen herrschen bei ${t1} °C absolut ${p} kPa. Nach der Fahrt hat die Luft ${t2} °C. Wie groß ist der absolute Druck, wenn das Volumen gleich bleibt?`, sym: 'p_2', wert: +p2.toFixed(2), einheit: 'kPa', st: 0, fallen: [{ wert: +((p * t2) / t1).toFixed(2), hinweis: 'Rechne mit Kelvin, nicht mit °C.' }], weg: [`$T_1 = ${T1}\\,\\text{K}$, $T_2 = ${T2}\\,\\text{K}$`, `$p_2 = p_1 \\cdot \\dfrac{T_2}{T_1} = ${p} \\cdot \\dfrac{${T2}}{${T1}}\\,\\text{kPa} \\approx ${tz(p2, 0)}\\,\\text{kPa}$`] }; },
      ],
      schwer: [
        () => { const v1 = z.aus([4, 6, 8]), k = z.aus([2, 4]), p1 = z.aus([100, 120]), T1 = 300, T2 = z.aus([360, 450, 600]), p2 = (p1 * k * T2) / T1; return { art: 'zahl', frage: `Ein Gas hat ${v1} l, ${p1} kPa und 27 °C. Es wird auf ${de(v1 / k)} l zusammengedrückt und ist danach ${T2 - 273} °C heiß. Wie groß ist der Druck?`, sym: 'p_2', wert: p2, einheit: 'kPa', fallen: [{ wert: p1 * k, hinweis: 'Die Temperatur hat sich auch geändert.' }, { wert: +((p1 * k * (T2 - 273)) / 27).toFixed(1), hinweis: 'Rechne mit Kelvin.' }], weg: [`$T_1 = 300\\,\\text{K}$, $T_2 = ${T2}\\,\\text{K}$`, `$p_2 = p_1 \\cdot \\dfrac{V_1}{V_2} \\cdot \\dfrac{T_2}{T_1} = ${p1} \\cdot ${k} \\cdot \\dfrac{${T2}}{300}\\,\\text{kPa} = ${tz(p2)}\\,\\text{kPa}$`] }; },
        () => { const ue = z.aus([200, 300, 400]), v = z.aus([2, 5, 10]), p = ue + 100, V = (v * p) / 100; return { art: 'zahl', frage: `Eine Druckflasche fasst ${v} l und zeigt ${ue} kPa Überdruck. Der Luftdruck ist 100 kPa. Welches Volumen hat die Luft, wenn man sie bei gleicher Temperatur auf Luftdruck entspannt?`, sym: 'V_2', wert: V, einheit: 'l', tipp: 'Zuerst den absoluten Druck bestimmen.', fallen: [{ wert: (v * ue) / 100, hinweis: 'Addiere zum Überdruck den Luftdruck.' }], weg: [`Absoluter Druck: $p_1 = ${ue} + 100 = ${p}\\,\\text{kPa}$`, `$V_2 = \\dfrac{p_1 V_1}{p_2} = \\dfrac{${p} \\cdot ${v}}{100}\\,\\text{l} = ${V}\\,\\text{l}$`, `Davon bleiben ${v} l in der Flasche.`] }; },
        { art: 'offen', frage: 'Warum darf eine Spraydose nicht in der prallen Sonne liegen? Argumentiere mit Teilchen.', muster: 'Das Volumen der Dose ist fest. Bei höherer Temperatur sind die Teilchen schneller, stoßen häufiger und heftiger gegen die Wand, der Druck steigt. Die Dose kann platzen.', punkte: ['Volumen bleibt gleich', 'Teilchen werden schneller', 'Druck steigt, Dose kann bersten'] },
        { art: 'offen', frage: 'Eine Luftblase steigt von einem tiefen Seegrund nach oben. Was passiert mit ihrem Volumen? Begründe.', muster: 'Sie wird größer. Nach oben nimmt der Druck ab, und bei etwa gleicher Temperatur ist p · V konstant.', punkte: ['Volumen wächst', 'Druck nimmt nach oben ab', 'p · V konstant'] },
      ] },
    { id: 'energie', titel: 'Arbeit und erster Hauptsatz', text: 'Volumenarbeit, Wärme und innere Energie',
      leicht: [
        { art: 'zuordnen', frage: 'Was bedeutet das Zeichen?', paare: [['$Q$', 'Wärme'], ['$W$', 'Arbeit'], ['$\\Delta U$', 'Änderung der inneren Energie']] },
        { frage: 'Wann verrichtet ein Gas Volumenarbeit?', richtig: 'wenn es sich ausdehnt und etwas wegschiebt', falsch: ['wenn es bei festem Volumen erwärmt wird', 'immer, wenn es warm ist'] },
        { frage: 'Du pumpst schnell mit einer Luftpumpe, deren Öffnung zu ist. Was passiert mit der Luft?', richtig: 'Sie wird wärmer.', falsch: ['Sie wird kälter.', 'Ihre Temperatur kann sich nicht ändern, weil niemand heizt.'], warum: { 'Ihre Temperatur kann sich nicht ändern, weil niemand heizt.': 'Auch Arbeit ändert die innere Energie.' } },
        { art: 'sortieren', frage: 'Was bleibt jeweils konstant?', gruppen: { Temperatur: ['isotherm'], Druck: ['isobar'], Volumen: ['isochor'] } },
        { frage: 'Ein Gas wird in einem starren Behälter erhitzt. Wie groß ist die Volumenarbeit?', richtig: 'null', falsch: ['so groß wie die Wärme', 'negativ'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Die innere Energie eines Gases kann man durch {Wärme} und durch {Arbeit} ändern. Bei höherer Temperatur sind die Teilchen {schneller}.', dazu: ['größer', 'Masse'] },
      ],
      mittel: [
        () => { const p = z.aus([100, 200, 300]), a = z.ganz(1, 4), b = a + z.ganz(1, 5); return { art: 'zahl', frage: `Ein Gas dehnt sich bei konstant ${p} kPa von ${a} l auf ${b} l aus. Welche Arbeit verrichtet es?`, sym: 'W', wert: p * (b - a), einheit: 'J', fallen: [{ wert: p * b, hinweis: 'Es zählt nur die Volumenänderung.' }], weg: [`$\\Delta V = ${b - a}\\,\\text{l}$`, `$W = p \\cdot \\Delta V = ${p}\\,\\text{kPa} \\cdot ${b - a}\\,\\text{l} = ${p * (b - a)}\\,\\text{J}$`] }; },
        () => { const q = z.schritt(400, 900, 50), w = z.schritt(100, 350, 50); return { art: 'zahl', frage: `Ein Gas erhält ${q} J Wärme und verrichtet dabei ${w} J Arbeit. Um wie viel ändert sich seine innere Energie?`, sym: '\\Delta U', wert: q - w, einheit: 'J', fallen: [{ wert: q + w, hinweis: 'Die Arbeit wird vom Gas abgegeben, sie zählt negativ.' }], weg: [`$Q = ${q}\\,\\text{J}$, $W = -${w}\\,\\text{J}$`, `$\\Delta U = Q + W = ${q - w}\\,\\text{J}$`] }; },
        { frage: 'Ein ideales Gas dehnt sich langsam bei konstanter Temperatur aus. Was gilt?', richtig: 'Die aufgenommene Wärme wird vollständig als Arbeit abgegeben.', falsch: ['Das Gas braucht dafür keine Wärme, weil seine Temperatur gleich bleibt.', 'Die innere Energie nimmt zu.'] },
      ],
      schwer: [
        () => { const p = z.aus([100, 200]), dv = z.ganz(2, 6), q = p * dv * z.aus([2.5, 3.5]); return { art: 'zahl', frage: `Einem Gas werden bei konstant ${p} kPa ${q} J Wärme zugeführt. Es dehnt sich um ${dv} l aus. Wie groß ist die Änderung der inneren Energie?`, sym: '\\Delta U', wert: q - p * dv, einheit: 'J', fallen: [{ wert: q + p * dv, hinweis: 'Die vom Gas verrichtete Arbeit wird abgezogen.' }, { wert: q, hinweis: 'Ein Teil der Wärme wird zu Arbeit.' }], weg: [`Arbeit des Gases: $${p}\\,\\text{kPa} \\cdot ${dv}\\,\\text{l} = ${p * dv}\\,\\text{J}$, also $W = -${p * dv}\\,\\text{J}$`, `$\\Delta U = ${q}\\,\\text{J} - ${p * dv}\\,\\text{J} = ${q - p * dv}\\,\\text{J}$`] }; },
        { art: 'offen', frage: 'Aus einer CO₂-Kartusche oder einer Spraydose strömt Gas aus, und die Dose wird kalt. Erkläre mit dem ersten Hauptsatz.', muster: 'Das Gas dehnt sich schnell aus und schiebt dabei die Umgebungsluft weg, es verrichtet Arbeit. In der kurzen Zeit fließt kaum Wärme nach, also nimmt die innere Energie ab und die Temperatur sinkt. Verdampft in der Dose Flüssigkeit, kühlt auch das.', punkte: ['Gas verrichtet Arbeit', 'kaum Wärmezufuhr', 'innere Energie und Temperatur sinken'] },
        { frage: 'Dieselbe Gasmenge wird einmal bei festem Volumen und einmal bei festem Druck um 10 K erwärmt. Wann braucht man mehr Wärme?', richtig: 'bei festem Druck', falsch: ['bei festem Volumen', 'in beiden Fällen gleich viel'], erkl: 'Die innere Energie steigt beide Male gleich. Bei festem Druck dehnt sich das Gas aus und braucht zusätzlich Energie für die Volumenarbeit.' },
      ] },
  ],
};
