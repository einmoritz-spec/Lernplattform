import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// [Name, Dichte in g/cm³]
const FEST = [['Aluminium', 2.7], ['Eisen', 7.9], ['Kupfer', 8.9], ['Blei', 11.3], ['Gold', 19.3], ['Glas', 2.5], ['Fichtenholz', 0.5]];
const TAB = 'Dichten: Fichtenholz 0,5; Aluminium 2,7; Eisen 7,9; Kupfer 8,9; Blei 11,3; Gold 19,3 (in g/cm³).';

export default {
  einstieg: 'Ein Kilogramm Federn und ein Kilogramm Eisen haben dieselbe Masse, aber der Federsack ist riesig und der Eisenklotz passt in eine Hand. Die Größe, die diesen Unterschied beschreibt, heißt Dichte.',
  abschnitte: [
    { titel: 'Volumen und Masse', teile: [
      'Jeder Körper nimmt Raum ein. Wie viel, gibt das **Volumen** $V$ an. Die **Masse** $m$ ist das, was eine Waage bestimmt, angegeben in Gramm oder Kilogramm. Im Alltag sagt man dazu oft „Gewicht“.',
      { art: 'liste', punkte: ['$1\\,\\text{cm}^3 = 1\\,\\text{ml}$ (ein Würfel mit 1 cm Kantenlänge)', '$1\\,\\text{dm}^3 = 1\\,\\text{l} = 1000\\,\\text{cm}^3$', '$1\\,\\text{m}^3 = 1000\\,\\text{dm}^3$', '$1\\,\\text{kg} = 1000\\,\\text{g}$, $1\\,\\text{t} = 1000\\,\\text{kg}$'] },
      'Das Volumen eines **Quaders** berechnest du aus Länge mal Breite mal Höhe. Flüssigkeiten füllst du in einen Messzylinder. Für einen unregelmäßigen Körper wie einen Stein nimmst du die **Verdrängung**: Er schiebt beim Eintauchen so viel Wasser zur Seite, wie er selbst Platz braucht.',
      { art: 'modul', laden: () => import('../module/dichte-messzylinder.js'), titel: 'Volumen durch Eintauchen', text: 'Tauche einen Körper ein und bestimme sein Volumen aus den beiden Wasserständen. Berechne die Dichte selbst, bevor du die Rechnung einblendest.' },
      { art: 'mehr', titel: 'Große Körper: die Überlaufmethode', teile: ['Passt der Körper nicht in den Messzylinder, stellst du ein randvolles Gefäß in eine Schüssel. Beim Eintauchen läuft genau so viel Wasser über, wie der Körper Platz braucht. Dieses Wasser misst du im Messzylinder.'] },
    ] },
    { titel: 'Masse und Volumen gehören zusammen', teile: [
      'Untersuchst du verschieden große Körper aus **demselben** Stoff, findest du: Doppeltes Volumen, doppelte Masse. Dreifaches Volumen, dreifache Masse. Masse und Volumen sind **proportional**.',
      { art: 'modul', laden: () => import('../module/dichte-waage.js'), titel: 'Würfel wiegen', text: 'Vergrößere den Würfel und beobachte den Quotienten aus Masse und Volumen. Wechsle dann den Stoff und vergleiche, wie weit die m-Achse jeweils reicht.' },
    ] },
    { titel: 'Die Dichte', teile: [
      'Teilt man die Masse durch das Volumen, kommt für einen Stoff immer derselbe Wert heraus. Er heißt **Dichte** $\\rho$ (Rho). Die Dichte ist eine Stoffeigenschaft.',
      { art: 'formel', tex: '\\rho = \\dfrac{m}{V}', groessen: [['\\rho', 'Dichte', 'g/cm³ oder kg/m³'], ['m', 'Masse', 'g oder kg'], ['V', 'Volumen', 'cm³ oder m³']], text: 'Aluminium hat $2{,}7\\,\\frac{\\text{g}}{\\text{cm}^3}$. Das heißt: Jeder Kubikzentimeter hat eine Masse von 2,7 g.' },
      '$1\\,\\frac{\\text{g}}{\\text{cm}^3}$ ist dasselbe wie $1000\\,\\frac{\\text{kg}}{\\text{m}^3}$ oder $1\\,\\frac{\\text{kg}}{\\text{l}}$.',
      { art: 'tabelle', titel: 'Ungefähre Werte bei Zimmertemperatur (Eis bei 0 °C)', kopf: ['Stoff', 'Dichte in g/cm³'], zeilen: [['Luft', '0,0012'], ['Fichtenholz (trocken)', 'etwa 0,5'], ['Speiseöl', 'etwa 0,9'], ['Eis', '0,92'], ['Wasser', '1,0'], ['Glas', 'etwa 2,5'], ['Aluminium', '2,7'], ['Eisen', '7,9'], ['Kupfer', '8,9'], ['Blei', '11,3'], ['Gold', '19,3']] },
      { art: 'beispiel', aufgabe: 'Ein Metallstück hat die Masse 54 g und das Volumen 20 cm³. Woraus kann es sein?', schritte: ['$\\rho = \\dfrac{m}{V} = \\dfrac{54\\,\\text{g}}{20\\,\\text{cm}^3} = 2{,}7\\,\\frac{\\text{g}}{\\text{cm}^3}$', 'Die Tabelle zeigt: Das passt zu Aluminium.'] },
      { art: 'beispiel', aufgabe: 'Wie viel Masse haben 10 cm³ Eisen?', schritte: ['1 cm³ Eisen hat 7,9 g.', '10 cm³ haben zehnmal so viel: $10 \\cdot 7{,}9\\,\\text{g} = 79\\,\\text{g}$'] },
      { art: 'irrtum', falsch: 'Ein großes Stück Holz hat eine größere Dichte als ein kleines.', richtig: 'Das große Stück hat mehr Masse, aber auch mehr Volumen. Der Quotient bleibt gleich.' },
    ] },
    { titel: 'Schwimmen oder sinken', teile: [
      'Ein Körper aus einem einzigen Stoff **schwimmt** in einer Flüssigkeit, wenn seine Dichte kleiner ist als die der Flüssigkeit. Ist sie größer, **sinkt** er. Holz und Eis schwimmen auf Wasser, Eisen und Glas sinken.',
      { art: 'bild', src: 'bilder/dichte.webp', breit: 160, alt: 'Reagenzglas mit mehreren übereinander liegenden farbigen Schichten.',
        unterschrift: 'Dichtesäule, von oben nach unten: Babyöl, Alkohol (rot), Pflanzenöl, Wachs, Wasser (blau), Aluminium. Je weiter unten, desto größer die Dichte.',
        quelle: { titel: 'Density column', urheber: 'PRHaney', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Density_column.JPG', aenderung: 'verkleinert' } },
      'Ein Schiff aus Stahl schwimmt trotzdem, weil in seinem Rumpf viel Luft ist. Die mittlere Dichte von Stahl und Luft zusammen ist kleiner als die von Wasser.',
    ] },
  ],
  versuche: [
    { titel: 'Dichte eines festen Körpers', frage: 'Aus welchem Stoff ist der Körper?',
      material: ['Küchenwaage (Anzeige in Gramm)', 'Messbecher mit feiner Teilung', 'ein Stein oder eine große Schraube', 'Faden', 'Wasser'],
      schritte: ['Wiege den trockenen Körper.', 'Fülle so viel Wasser in den Becher, dass er später ganz bedeckt ist, und lies den Stand ab.', 'Senke den Körper am Faden hinein, er darf den Rand nicht berühren.', 'Lies den neuen Stand ab und berechne Volumen und Dichte.'],
      beobachtung: 'Der Wasserspiegel steigt. Bei kleinen Körpern ist der Unterschied schwer abzulesen, die berechnete Dichte kann dann deutlich danebenliegen.',
      auswertung: ['Das Volumen ist der neue minus der alte Stand. Die Dichte ist Masse geteilt durch Volumen. Ein Stein liegt meist zwischen 2 und 3 g/cm³, eine Stahlschraube nahe 8 g/cm³.'] },
    { titel: 'Dichte von Flüssigkeiten', frage: 'Ist Salzwasser dichter als Leitungswasser?',
      material: ['Küchenwaage', 'Messbecher', 'Wasser', 'Speiseöl', 'Salz'],
      schritte: ['Stelle den leeren Becher auf die Waage und stelle sie auf null.', 'Fülle genau 200 ml Wasser ein und lies die Masse ab.', 'Wiederhole das mit 200 ml Öl.', 'Löse 3 Esslöffel Salz in Wasser und miss auch 200 ml davon.'],
      beobachtung: 'Das Wasser zeigt etwa 200 g, das Öl etwas weniger, etwa 180 g, das Salzwasser mehr als 200 g.',
      auswertung: ['Geteilt durch 200 cm³ ergeben sich etwa 1,0 g/cm³ für Wasser, 0,9 g/cm³ für Öl und mehr als 1,0 g/cm³ für Salzwasser.'] },
    { titel: 'Das Ei, das hochkommt', frage: 'Wann schwimmt ein Ei?',
      material: ['ein rohes, frisches Ei', 'hohes Glas', 'Wasser', 'Salz', 'Löffel'],
      sicherheit: 'Wasche dir nach dem Anfassen eines rohen Eis die Hände.',
      schritte: ['Lege das Ei in das halb mit Wasser gefüllte Glas.', 'Nimm es heraus, rühre nach und nach Salz ein und lege es wieder hinein.'],
      beobachtung: 'Ein frisches Ei sinkt im Leitungswasser. Ab einer genügend großen Salzmenge steigt es und schwimmt.',
      auswertung: ['Salzwasser hat eine größere Dichte. Sobald sie größer ist als die mittlere Dichte des Eis, schwimmt es.'] },
  ],
  merken: [
    { titel: 'Volumen', text: 'Formelzeichen $V$. Quader: Länge mal Breite mal Höhe. Unregelmäßige Körper: durch Verdrängung. $1\\,\\text{cm}^3 = 1\\,\\text{ml}$.' },
    { titel: 'Masse', text: 'Formelzeichen $m$, Einheit kg, gemessen mit der Waage.' },
    { titel: 'Proportionalität', text: 'Bei gleichem Stoff gehört zum doppelten Volumen die doppelte Masse.' },
    { titel: 'Dichte', text: '$\\rho = \\dfrac{m}{V}$. Sie ist eine Stoffeigenschaft. $1\\,\\frac{\\text{g}}{\\text{cm}^3} = 1000\\,\\frac{\\text{kg}}{\\text{m}^3}$.' },
    { titel: 'Schwimmen', text: 'Kleinere Dichte als die Flüssigkeit: schwimmt. Größere Dichte: sinkt.' },
  ],
  uebungen: [
    { id: 'berechnen', titel: 'Dichte berechnen', text: 'Masse, Volumen und Dichte',
      leicht: [
        () => { const [, r] = z.aus(FEST), V = z.aus([2, 5, 10, 20]), m = +(r * V).toFixed(1); return { art: 'zahl', frage: 'Berechne die Dichte des Körpers.', gegeben: [['m', `${de(m)} g`], ['V', `${V} cm³`]], sym: '\\rho', wert: r, einheit: 'g/cm³', tol: 0.005, fallen: [{ wert: V / m, hinweis: 'Masse geteilt durch Volumen, nicht umgekehrt.' }, { wert: m * V, hinweis: 'Hier wird geteilt, nicht malgenommen.' }], weg: ['$\\rho = \\dfrac{m}{V}$', `$\\rho = \\dfrac{${tz(m)}\\,\\text{g}}{${V}\\,\\text{cm}^3} = ${tz(r)}\\,\\frac{\\text{g}}{\\text{cm}^3}$`] }; },
      ],
      mittel: [
        () => { const [n, r] = z.aus(FEST), V = z.aus([10, 20, 50, 100]), m = +(r * V).toFixed(1); return { art: 'zahl', frage: `Wie groß ist die Masse von ${V} cm³ ${n}?`, gegeben: [['\\rho', `${de(r)} g/cm³`], ['V', `${V} cm³`]], sym: 'm', wert: m, einheit: 'g', tol: 0.005, tipp: 'Wie viel Gramm hat ein Kubikzentimeter?', fallen: [{ wert: V / r, hinweis: 'Jeder Kubikzentimeter bringt dieselbe Masse mit, also malnehmen.' }], weg: [`1 cm³ hat ${de(r)} g.`, `$${V} \\cdot ${tz(r)}\\,\\text{g} = ${tz(m)}\\,\\text{g}$`] }; },
        () => { const [n, r] = z.aus(FEST), V = z.aus([10, 20, 50]), m = +(r * V).toFixed(1); return { art: 'zahl', frage: `Ein Körper aus ${n} hat ${de(m)} g Masse. Wie groß ist sein Volumen?`, gegeben: [['\\rho', `${de(r)} g/cm³`], ['m', `${de(m)} g`]], sym: 'V', wert: V, einheit: 'cm³', tol: 0.005, tipp: `Wie oft passen ${de(r)} g in ${de(m)} g?`, fallen: [{ wert: m * r, hinweis: 'Jeweils ein Kubikzentimeter hat die Masse, die die Dichte angibt. Teile die Masse durch diesen Wert.' }], weg: [`Jeder Kubikzentimeter hat ${de(r)} g.`, `$${tz(m)} : ${tz(r)} = ${V}$, also ${V} cm³`] }; },
        () => { const r = z.aus([0.8, 0.9, 1.1, 1.2]), V = z.aus([0.5, 1.5, 2]), m = Math.round(r * V * 1000); return { art: 'zahl', frage: `${de(V)} l einer Flüssigkeit haben ${de(m)} g Masse. Berechne die Dichte in g/cm³.`, sym: '\\rho', wert: r, einheit: 'g/cm³', tol: 0.005, fallen: [{ wert: m / V, hinweis: 'Rechne zuerst die Liter in cm³ um: 1 l = 1000 cm³.' }], weg: [`$${tz(V)}\\,\\text{l} = ${tz(V * 1000)}\\,\\text{cm}^3$`, `$\\rho = \\dfrac{${tz(m)}\\,\\text{g}}{${tz(V * 1000)}\\,\\text{cm}^3} = ${tz(r)}\\,\\frac{\\text{g}}{\\text{cm}^3}$`] }; },
      ],
      schwer: [
        () => { const a = z.ganz(4, 10), b = z.ganz(2, 5), h = z.aus([2, 5]), [n, r] = z.aus(FEST), V = a * b * h, m = +(r * V).toFixed(1); return { art: 'zahl', frage: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${h} cm hoch. Er hat ${de(m)} g Masse. Berechne seine Dichte.`, sym: '\\rho', wert: r, einheit: 'g/cm³', tol: 0.005, fallen: [{ wert: m / (a + b + h), hinweis: 'Das Volumen ist Länge mal Breite mal Höhe, nicht die Summe.' }, { wert: m / (a * b), hinweis: 'Zum Volumen gehört auch die Höhe.' }], weg: [`$V = ${a}\\,\\text{cm} \\cdot ${b}\\,\\text{cm} \\cdot ${h}\\,\\text{cm} = ${V}\\,\\text{cm}^3$`, `$\\rho = \\dfrac{${tz(m)}\\,\\text{g}}{${V}\\,\\text{cm}^3} = ${tz(r)}\\,\\frac{\\text{g}}{\\text{cm}^3}$`, `Das passt zu ${n}.`] }; },
        () => { const [n, r] = z.aus(FEST.slice(0, 4)), v0 = z.aus([40, 50, 60]), V = z.aus([10, 20, 30]), m = +(r * V).toFixed(1); return { art: 'zahl', frage: `Ein Körper aus unbekanntem Stoff hat ${de(m)} g Masse. Im Messzylinder steigt das Wasser durch ihn von ${v0} ml auf ${v0 + V} ml. Berechne die Dichte.`, sym: '\\rho', wert: r, einheit: 'g/cm³', tol: 0.005, fallen: [{ wert: m / (v0 + V), hinweis: 'Das ist Wasser und Körper zusammen. Ziehe den alten Stand ab.' }], weg: [`$V = ${v0 + V}\\,\\text{ml} - ${v0}\\,\\text{ml} = ${V}\\,\\text{ml} = ${V}\\,\\text{cm}^3$`, `$\\rho = \\dfrac{${tz(m)}\\,\\text{g}}{${V}\\,\\text{cm}^3} = ${tz(r)}\\,\\frac{\\text{g}}{\\text{cm}^3}$`, `Das passt zu ${n}.`] }; },
        () => { const mb = z.aus([80, 100, 120]), r = z.aus([0.8, 0.9, 1.2]), V = z.aus([100, 200]), mv = Math.round(mb + r * V); return { art: 'zahl', frage: `Ein leerer Messzylinder hat ${mb} g Masse. Mit ${V} ml einer Flüssigkeit sind es ${mv} g. Berechne die Dichte der Flüssigkeit.`, sym: '\\rho', wert: r, einheit: 'g/cm³', tol: 0.005, fallen: [{ wert: mv / V, hinweis: 'Die Masse des Gefäßes gehört nicht zur Flüssigkeit.' }], weg: [`$m = ${mv}\\,\\text{g} - ${mb}\\,\\text{g} = ${mv - mb}\\,\\text{g}$`, `$\\rho = \\dfrac{${mv - mb}\\,\\text{g}}{${V}\\,\\text{cm}^3} = ${tz(r)}\\,\\frac{\\text{g}}{\\text{cm}^3}$`] }; },
      ] },
    { id: 'verstehen', titel: 'Dichte verstehen', text: 'Vergleichen und begründen',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne Zeichen und Größe zu.', paare: [['$m$', 'Masse'], ['$V$', 'Volumen'], ['$\\rho$', 'Dichte']], erkl: 'Die Dichte bekommt den griechischen Buchstaben Rho.' },
        { frage: 'Was gibt die Dichte an?', richtig: 'wie viel Masse jeder Kubikzentimeter eines Stoffes hat', falsch: ['wie groß ein Körper ist', 'wie hart ein Stoff ist'], warum: { 'wie groß ein Körper ist': 'Die Größe eines Körpers ist sein Volumen.', 'wie hart ein Stoff ist': 'Wie hart ein Stoff ist, sagt nichts darüber, wie viel Masse in einem Kubikzentimeter steckt.' }, erkl: 'Sie ist eine Stoffeigenschaft: Masse geteilt durch Volumen ist bei einem Stoff immer gleich.' },
        { art: 'sortieren', frage: 'Was schwimmt in Wasser, was sinkt?', gruppen: { schwimmt: ['Kork', 'Eiswürfel', 'Fichtenholz'], sinkt: ['Eisennagel', 'Glasmurmel', 'Goldmünze'] }, erkl: 'Es schwimmt, was eine kleinere Dichte als Wasser hat, also unter 1 g/cm³.' },
        { art: 'sortieren', frage: 'Was ist eine Einheit wofür?', gruppen: { Volumen: ['ml', 'dm³'], Masse: ['kg', 'mg'], Dichte: ['g/cm³', 'kg/m³'] }, erkl: 'Die Dichte erkennst du daran, dass eine Masse durch ein Volumen geteilt wird.' },
        { frage: 'Womit misst du das Volumen eines kleinen Steins?', richtig: 'mit Messzylinder und Wasser', falsch: ['mit der Waage', 'mit dem Thermometer'], warum: { 'mit der Waage': 'Die Waage bestimmt die Masse, nicht das Volumen.', 'mit dem Thermometer': 'Das Thermometer misst die Temperatur.' }, erkl: 'Der Stein verdrängt so viel Wasser, wie er selbst Raum einnimmt. Du liest den Anstieg ab.' },
        { frage: 'Wie viele cm³ sind 1 Liter?', richtig: '1000', falsch: ['100', '10'], warum: { '100': '100 cm³ sind nur ein Zehntelliter.', '10': '10 cm ist die Kantenlänge des Literwürfels, nicht sein Volumen.' }, erkl: 'Ein Liter ist ein Würfel mit 10 cm Kantenlänge, und $10 \\cdot 10 \\cdot 10 = 1000$.' },
      ],
      mittel: [
        { frage: 'Zwei Würfel sind gleich groß, einer aus Aluminium, einer aus Blei. Welcher hat mehr Masse?', richtig: 'der aus Blei', falsch: ['der aus Aluminium', 'beide gleich viel'], erkl: TAB, warum: { 'der aus Aluminium': 'Aluminium hat eine viel kleinere Dichte als Blei.', 'beide gleich viel': 'Gleiches Volumen heißt nicht gleiche Masse. Das hängt vom Stoff ab.' } },
        { frage: 'Ein Kilogramm Aluminium und ein Kilogramm Eisen: Welches Stück ist größer?', richtig: 'das Aluminiumstück', falsch: ['das Eisenstück', 'beide sind gleich groß'], warum: { 'beide sind gleich groß': 'Gleiche Masse heißt nicht gleiches Volumen.' }, erkl: 'Aluminium hat die kleinere Dichte, für 1 kg braucht es mehr Platz.' },
        { frage: 'Du zerbrichst eine Tafel Kreide in zwei Hälften. Was gilt für eine Hälfte?', richtig: 'halbe Masse, halbes Volumen, gleiche Dichte', falsch: ['halbe Masse, gleiches Volumen, halbe Dichte', 'halbe Masse, halbes Volumen, halbe Dichte'], warum: { 'halbe Masse, gleiches Volumen, halbe Dichte': 'Jede Hälfte nimmt auch nur noch halb so viel Raum ein.', 'halbe Masse, halbes Volumen, halbe Dichte': 'Die Dichte gehört zum Stoff Kreide und ändert sich beim Zerbrechen nicht.' }, erkl: 'Masse und Volumen halbieren sich gemeinsam, ihr Verhältnis bleibt. Deshalb ist die Dichte eine Stoffeigenschaft.' },
        { frage: 'Ein Körper hat die Dichte 0,7 g/cm³. Was passiert in Wasser?', richtig: 'Er schwimmt.', falsch: ['Er sinkt.'], warum: { 'Er sinkt.': 'Sinken würde er nur mit einer Dichte über 1 g/cm³.' }, erkl: 'Seine Dichte ist kleiner als die von Wasser mit 1 g/cm³.' },
        { art: 'reihenfolge', frage: 'Ordne nach der Dichte, kleinste zuerst.', folge: ['Luft', 'Fichtenholz', 'Wasser', 'Aluminium', 'Eisen', 'Gold'], erkl: 'Gase sind viel leichter als gleich große Mengen fester oder flüssiger Stoffe. Metalle liegen weit über Wasser.' },
        { art: 'offen', frage: 'Beschreibe, wie du die Dichte von Speiseöl bestimmst.', muster: 'Ich wiege den leeren Messzylinder, fülle zum Beispiel 100 ml Öl ein und wiege wieder. Der Unterschied ist die Masse des Öls. Dann teile ich die Masse durch das Volumen.', punkte: ['leeres Gefäß wiegen', 'Volumen ablesen', 'Masse der Flüssigkeit als Unterschied', 'm durch V teilen'], erkl: 'Die Dichte braucht zwei Werte, Masse und Volumen. Das Gefäß darf nicht mitgezählt werden.' },
      ],
      schwer: [
        { art: 'offen', frage: 'Eine angeblich goldene Münze hat 45 g Masse und 5 cm³ Volumen. Ist sie aus reinem Gold? Begründe.', muster: 'Ihre Dichte ist 45 g : 5 cm³ = 9 g/cm³. Gold hat 19,3 g/cm³. Die Münze ist nicht aus reinem Gold.', punkte: ['Dichte 9 g/cm³ berechnet', 'mit 19,3 g/cm³ verglichen', 'nicht aus reinem Gold'], erkl: 'Jeder Reinstoff hat seine Dichte. Passt sie nicht, ist es nicht dieser Stoff.' },
        { frage: 'Warum schwimmt ein Stahlschiff?', richtig: 'Stahl und eingeschlossene Luft haben zusammen eine kleinere mittlere Dichte als Wasser.', falsch: ['Stahl hat eine kleinere Dichte als Wasser.', 'Große Körper schwimmen immer.'], warum: { 'Stahl hat eine kleinere Dichte als Wasser.': 'Stahl hat etwa 8 g/cm³ und geht als massiver Klotz unter.', 'Große Körper schwimmen immer.': 'Ein großer Stahlklotz sinkt trotzdem. Es kommt auf die mittlere Dichte an.' }, erkl: 'Zum Schiff zählt auch die Luft im Rumpf. Alles zusammen hat im Mittel weniger Masse pro Volumen als Wasser.' },
        { frage: 'Öl und Wasser werden zusammengegossen. Was ist zu sehen und warum?', richtig: 'Das Öl schwimmt oben, weil seine Dichte kleiner ist.', falsch: ['Das Wasser schwimmt oben, weil es dünnflüssiger ist.', 'Beides mischt sich und hat dann keine Dichte mehr.'], warum: { 'Das Wasser schwimmt oben, weil es dünnflüssiger ist.': 'Wie dünnflüssig ein Stoff ist, entscheidet nicht darüber, was oben schwimmt.', 'Beides mischt sich und hat dann keine Dichte mehr.': 'Öl mischt sich nicht mit Wasser, und jeder Stoff behält seine Dichte.' }, erkl: 'Die beiden mischen sich nicht. Der Stoff mit der kleineren Dichte sammelt sich oben.' },
        { art: 'zahl', frage: 'Ein Zimmer ist 5 m lang, 4 m breit und 2,5 m hoch. Die Luft darin hat die Dichte 1,2 kg/m³. Welche Masse hat die Luft?', sym: 'm', wert: 60, einheit: 'kg', fallen: [{ wert: 50, hinweis: 'Das ist das Volumen in m³. Jeder Kubikmeter hat 1,2 kg.' }], weg: ['$V = 5\\,\\text{m} \\cdot 4\\,\\text{m} \\cdot 2{,}5\\,\\text{m} = 50\\,\\text{m}^3$', '$m = 50 \\cdot 1{,}2\\,\\text{kg} = 60\\,\\text{kg}$'] },
        { art: 'zahl', frage: 'Gib die Dichte von Aluminium, 2,7 g/cm³, in kg/m³ an.', wert: 2700, einheit: 'kg/m³', tol: 0, fallen: [{ wert: 2.7, hinweis: 'Ein Kubikmeter hat eine Million Kubikzentimeter. Die Zahl muss sich ändern.' }, { wert: 27, hinweis: 'Der Faktor ist 1000.' }], weg: ['$1\\,\\frac{\\text{g}}{\\text{cm}^3} = 1000\\,\\frac{\\text{kg}}{\\text{m}^3}$', '$2{,}7 \\cdot 1000 = 2700$'] },
        { frage: 'Ein Eisberg schwimmt. Was folgt daraus?', richtig: 'Eis hat eine kleinere Dichte als Meerwasser.', falsch: ['Eis hat keine Masse.', 'Der Eisberg steht immer auf dem Meeresboden.'], warum: { 'Eis hat keine Masse.': 'Ein Eisberg hat eine riesige Masse. Er nimmt aber im Verhältnis noch mehr Raum ein.', 'Der Eisberg steht immer auf dem Meeresboden.': 'Wer schwimmt, steht nicht auf dem Boden, sondern wird vom Wasser getragen.' }, erkl: 'Ein Körper schwimmt, wenn seine Dichte kleiner ist als die der Flüssigkeit. Deshalb ragt ein kleiner Teil des Eisbergs heraus.' },
      ] },
  ],
};
