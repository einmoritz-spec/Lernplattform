import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// y(x)-Diagramm einer Welle mit Amplitude und Wellenlänge
const sinus = (x0, x1, m, a, l) => { let p = ''; for (let x = x0; x <= x1; x += 4) p += `${x},${(m - a * Math.sin(((x - x0) / l) * 2 * Math.PI)).toFixed(1)} `; return p; };
const momentbild = {
  svg: `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="var(--text)">
  <line x1="30" y1="95" x2="345" y2="95" stroke="var(--grau)" stroke-width="1.5"/><line x1="30" y1="20" x2="30" y2="170" stroke="var(--grau)" stroke-width="1.5"/>
  <polyline points="${sinus(30, 338, 95, 50, 160)}" fill="none" stroke="var(--z-blau)" stroke-width="3"/>
  <line x1="70" y1="30" x2="230" y2="30" stroke="var(--text)" stroke-width="1.5"/><line x1="70" y1="25" x2="70" y2="45" stroke="var(--text)"/><line x1="230" y1="25" x2="230" y2="45" stroke="var(--text)"/><text x="150" y="22" text-anchor="middle">λ</text>
  <line x1="150" y1="95" x2="150" y2="145" stroke="var(--z-rot)" stroke-width="2.5"/><text x="158" y="128">Amplitude</text>
  <text x="36" y="20">y</text><text x="345" y="112" text-anchor="end">x</text></svg>`,
  alt: 'Momentbild einer Welle: Die Wellenlänge ist der Abstand zweier benachbarter Berge, die Amplitude die größte Auslenkung aus der Ruhelage.',
  unterschrift: 'y(x)-Diagramm: alle Teilchen zu einem einzigen Zeitpunkt',
};

export default {
  einstieg: 'Im Stadion läuft eine Welle einmal um den ganzen Rang, doch niemand verlässt seinen Platz. Auch bei Wasserwellen, Erdbeben und Schall wandert etwas weiter, ohne dass der Stoff mitwandert.',
  abschnitte: [
    { titel: 'Was ist eine Welle?', teile: [
      'Stell dir viele gleiche Pendel in einer Reihe vor, die durch Federn verbunden sind. Lenkst du das erste aus, zieht es das zweite mit, dieses das dritte und so weiter. Jedes schwingt kurz nach seinem Vorgänger.',
      'Eine **Welle** ist die Ausbreitung einer Schwingung im Raum. Sie überträgt **Energie**, aber keinen Stoff. Jedes Teilchen schwingt nur um seine eigene Ruhelage.',
      { art: 'bild', src: 'bilder/wellen.webp', breit: 560, alt: 'Ein Wassertropfen springt aus der Mitte konzentrischer Wellenringe.',
        unterschrift: 'Ein Tropfen fällt ins Wasser: Die Störung läuft in Ringen nach außen, das Wasser selbst wandert dabei nicht mit.',
        quelle: { titel: 'Gota4', urheber: 'Luis nunes alberto', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Gota4.JPG', aenderung: 'verkleinert' } },
      { art: 'merke', titel: 'Voraussetzungen für eine mechanische Welle', text: 'Es braucht schwingungsfähige Teilchen (Oszillatoren), eine Kopplung zwischen ihnen und eine Erregung. Ohne **Wellenträger**, also ohne Stoff, gibt es keine mechanische Welle.' },
      'Bei einer **transversalen Welle** (Querwelle) schwingen die Teilchen quer zur Ausbreitungsrichtung: Seilwelle, La-Ola. Bei einer **longitudinalen Welle** (Längswelle) schwingen sie längs dazu, es entstehen Verdichtungen und Verdünnungen: Schall in Luft, Stoß in einer Schraubenfeder.',
      { art: 'modul', laden: () => import('../module/wellen-ausbreitung.js'), titel: 'Teilchen und Welle', text: 'Starte die Welle und verfolge das rote Teilchen. Schalte zwischen quer und längs um und ändere die Frequenz: Was passiert mit der Wellenlänge?' },
      { art: 'irrtum', falsch: 'Eine Wasserwelle trägt das Wasser zum Ufer.', richtig: 'Ein Korken auf offenem, tiefem Wasser tanzt auf der Stelle. Er bewegt sich auf einer kleinen Kreisbahn und kommt fast wieder am selben Ort an. Weitergegeben wird die Energie. Erst in der Brandung wird Wasser wirklich verschoben.' },
      { art: 'mehr', titel: 'Welche Kopplung trägt welche Welle?', teile: [
        'Querwellen brauchen eine Kraft, die ein seitlich verschobenes Teilchen zurückzieht. Die gibt es in Festkörpern und in gespannten Seilen. Im Inneren von Gasen und Flüssigkeiten fehlt sie, dort laufen nur Längswellen. Wellen an einer Wasseroberfläche sind eine Mischform.',
        'Bei Erdbeben kommen deshalb zuerst die schnellen longitudinalen P-Wellen an, danach die transversalen S-Wellen. S-Wellen durchqueren den flüssigen äußeren Erdkern nicht.',
      ] },
    ] },
    { titel: 'Größen und Diagramme', teile: [
      'Die **Elongation** $y$ ist die momentane Auslenkung eines Teilchens, die **Amplitude** $y_{max}$ die größte. Die **Periodendauer** $T$ ist die Zeit für eine volle Schwingung, die **Frequenz** $f = \\frac{1}{T}$ die Zahl der Schwingungen je Sekunde (Einheit Hertz).',
      'Die **Wellenlänge** $\\lambda$ ist der kürzeste Abstand zweier Teilchen, die im gleichen Takt schwingen, zum Beispiel von Berg zu Berg. In der Zeit $T$ rückt die Welle genau um $\\lambda$ weiter.',
      { art: 'formel', tex: 'c = \\frac{\\lambda}{T} = \\lambda \\cdot f', groessen: [['c', 'Ausbreitungsgeschwindigkeit', 'm/s'], ['\\lambda', 'Wellenlänge', 'm'], ['f', 'Frequenz', 'Hz = 1/s']], text: 'Die Frequenz bestimmt der Erreger, die Geschwindigkeit der Wellenträger. Daraus folgt die Wellenlänge.' },
      { art: 'bild', ...momentbild },
      { art: 'tabelle', kopf: ['Diagramm', 'Was ist fest?', 'Was liest du ab?'], zeilen: [['$y(t)$', 'ein Ort: du beobachtest ein Teilchen', 'Amplitude und Periodendauer'], ['$y(x)$, auch $y(s)$', 'ein Zeitpunkt: du fotografierst die ganze Welle', 'Amplitude und Wellenlänge']] },
      { art: 'beispiel', aufgabe: 'Ein Erreger schwingt mit 4 Hz, die Wellenberge haben 30 cm Abstand. Wie schnell ist die Welle und wie lange braucht sie für 6 m?', schritte: ['$c = \\lambda \\cdot f = 0{,}30\\,\\text{m} \\cdot 4\\,\\text{Hz} = 1{,}2\\,\\frac{\\text{m}}{\\text{s}}$', '$t = \\frac{s}{c} = \\frac{6\\,\\text{m}}{1{,}2\\,\\text{m/s}} = 5\\,\\text{s}$'] },
      { art: 'mehr', titel: 'Nur eA: Die Wellengleichung', teile: [
        'Der Erreger bei $x = 0$ schwingt mit $y(t) = y_{max} \\sin\\left(2\\pi \\frac{t}{T}\\right)$. Ein Teilchen bei $x$ macht dasselbe, nur um die Laufzeit $\\frac{x}{c}$ später. Du ersetzt also $t$ durch $t - \\frac{x}{c}$ und nutzt $c \\cdot T = \\lambda$.',
        { art: 'formel', tex: 'y(t, x) = y_{max} \\cdot \\sin\\left(2\\pi \\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right)', groessen: [['y', 'Elongation am Ort $x$ zur Zeit $t$', 'm'], ['y_{max}', 'Amplitude', 'm'], ['T', 'Periodendauer', 's'], ['\\lambda', 'Wellenlänge', 'm']], text: 'Gilt für eine Welle in positive x-Richtung mit Anfangsphase null, und nur dort, wo die Welle schon angekommen ist: $x \\le c \\cdot t$. Für eine Welle in Gegenrichtung steht ein Plus in der Klammer.' },
        { art: 'beispiel', aufgabe: 'Eine Welle hat $y_{max} = 5\\,\\text{cm}$, $T = 0{,}4\\,\\text{s}$ und $\\lambda = 2\\,\\text{m}$. Wie groß ist die Elongation bei $x = 0{,}5\\,\\text{m}$ zur Zeit $t = 0{,}6\\,\\text{s}$?', schritte: ['$\\frac{t}{T} - \\frac{x}{\\lambda} = \\frac{0{,}6}{0{,}4} - \\frac{0{,}5}{2} = 1{,}5 - 0{,}25 = 1{,}25$', '$y = 5\\,\\text{cm} \\cdot \\sin(2\\pi \\cdot 1{,}25) = 5\\,\\text{cm} \\cdot 1 = 5\\,\\text{cm}$', 'Prüfe: Die Welle ist in 0,6 s schon $c \\cdot t = 5\\,\\frac{\\text{m}}{\\text{s}} \\cdot 0{,}6\\,\\text{s} = 3\\,\\text{m}$ weit und hat den Ort erreicht.'] },
      ] },
    ] },
    { titel: 'Huygenssches Prinzip', teile: [
      'Eine **Wellenfront** verbindet benachbarte Punkte, die im gleichen Takt schwingen, etwa einen Wellenberg auf dem Wasser. Sie steht senkrecht auf der Ausbreitungsrichtung.',
      { art: 'merke', titel: 'Huygenssches Prinzip', text: 'Jeder Punkt einer Wellenfront ist Ausgangspunkt einer kreisförmigen (im Raum kugelförmigen) **Elementarwelle**. Die neue Wellenfront ist die gemeinsame Einhüllende dieser Elementarwellen.' },
      'Damit lassen sich drei Erscheinungen deuten:',
      { art: 'liste', punkte: ['**Reflexion:** Die Welle wird an einem Hindernis zurückgeworfen. Der Einfallswinkel ist so groß wie der Reflexionswinkel, beide vom Lot aus gemessen.', '**Brechung:** Im neuen Stoff (oder in flacherem Wasser) ist die Welle anders schnell. Die Elementarwellen kommen unterschiedlich weit, die Front knickt. Die Frequenz bleibt gleich, die Wellenlänge ändert sich. In langsamerem Stoff knickt die Welle zum Lot hin.', '**Beugung:** Hinter einer Öffnung oder Kante läuft die Welle auch in den Schattenbereich. Das ist gut zu sehen, wenn die Öffnung nicht viel größer als die Wellenlänge ist.'] },
      { art: 'modul', laden: () => import('../module/wellen-huygens.js'), titel: 'Welle am Spalt', text: 'Mach den Spalt schmal und dann breit, ohne die Wellenlänge zu ändern. Wann breitet sich die Welle hinter der Wand fast kreisförmig aus?' },
      { art: 'mehr', titel: 'Das Brechungsgesetz aus den Elementarwellen', teile: [
        'Eine gerade Front trifft schräg auf die Grenze. Ein Ende erreicht sie zuerst und sendet dort schon eine Elementarwelle in den zweiten Stoff, während das andere Ende noch die Zeit $\\Delta t$ lang die Strecke $c_1 \\Delta t$ läuft. In dieser Zeit wächst die Elementarwelle auf den Radius $c_2 \\Delta t$.',
        'Beide Strecken liegen in rechtwinkligen Dreiecken über demselben Stück $l$ der Grenze: $\\sin\\alpha = \\frac{c_1 \\Delta t}{l}$ und $\\sin\\beta = \\frac{c_2 \\Delta t}{l}$.',
        { art: 'formel', tex: '\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2} = \\frac{\\lambda_1}{\\lambda_2}', groessen: [['\\alpha', 'Einfallswinkel zum Lot', '°'], ['\\beta', 'Brechungswinkel zum Lot', '°']] },
      ] },
    ] },
    { titel: 'Reflexion am Ende und Polarisation', teile: [
      'Schickst du eine kurze Störung (einen **Puls**) über ein Seil, kommt sie vom Ende zurück. Wie sie zurückkommt, hängt vom Ende ab.',
      { art: 'tabelle', kopf: ['Ende', 'Zurück kommt', 'Fachsprache'], zeilen: [['fest (angebunden)', 'aus einem Berg wird ein Tal', 'Reflexion mit **Phasensprung** um $\\pi$, das ist eine halbe Wellenlänge'], ['lose (frei beweglich)', 'ein Berg bleibt ein Berg', 'Reflexion ohne Phasensprung']] },
      { art: 'modul', laden: () => import('../module/wellen-reflexion.js'), titel: 'Puls am Seilende', text: 'Starte den Puls und vergleiche festes und loses Ende.' },
      'Eine Querwelle kann in verschiedenen Richtungen quer zum Weg schwingen. Wechselt die Richtung unregelmäßig, ist die Welle **unpolarisiert**. Schwingt sie nur in einer Ebene, ist sie **linear polarisiert**. Ein Spalt, durch den das Seil läuft, lässt nur die Schwingung längs des Spalts durch: Er ist ein **Polarisator**.',
      { art: 'merke', text: 'Nur transversale Wellen lassen sich polarisieren. Bei Längswellen gibt es nur die eine Schwingungsrichtung längs des Weges, ein Spalt kann daran nichts aussortieren. Die Polarisation ist deshalb der Test, ob eine Welle transversal ist.' },
    ] },
  ],
  versuche: [
    { titel: 'Wellen auf der Schraubenfeder', frage: 'Wie laufen Quer- und Längswellen, und was passiert am Ende?',
      material: ['eine lange weiche Schraubenfeder (Spielzeugspirale oder Feder aus der Sammlung)', 'ein buntes Klebeband', 'ein etwa 1 m langer Faden', 'eine zweite Person', 'glatter Boden'],
      sicherheit: 'Lass die gespannte Feder nicht plötzlich los, sie kann ins Gesicht schnellen.',
      schritte: ['Spannt die Feder auf dem Boden etwa 3 m weit und markiert eine Windung in der Mitte.', 'Rucke ein Ende kurz seitlich und zurück, während die andere Person festhält.', 'Schiebe das Ende kurz in Richtung der Feder und zurück.', 'Verlängert ein Ende mit dem Faden, haltet am Faden und schickt wieder einen seitlichen Puls.'],
      beobachtung: 'Der seitliche Puls läuft als Querwelle, das Klebeband rückt quer aus und kehrt zurück. Der Stoß läuft als Verdichtung, das Band ruckt vor und zurück. Am festgehaltenen Ende kommt der Puls auf der anderen Seite zurück, am Faden auf derselben Seite. Die Pulse werden durch die Reibung am Boden kleiner.',
      auswertung: ['Die markierte Windung wandert nicht mit der Welle. Das festgehaltene Ende wirkt als festes Ende mit Phasensprung. Der dünne Faden lässt das Federende fast frei, es wirkt näherungsweise als loses Ende.'] },
    { titel: 'Wellen in der Auflaufform', frage: 'Wie verhalten sich Wasserwellen an Wand und Spalt?',
      material: ['eine große flache Schale mit hellem Boden', 'Wasser, etwa 1 cm hoch', 'ein Lineal', 'zwei kleine Holzklötze', 'eine Lampe von oben'],
      sicherheit: 'Verwende eine Taschenlampe oder halte Lampe und Kabel weit vom Wasser entfernt.',
      schritte: ['Tippe mit dem Lineal flach ins Wasser und beobachte die gerade Welle.', 'Stelle einen Klotz schräg in den Weg und beobachte die Reflexion.', 'Baue aus beiden Klötzen eine Wand mit etwa 5 cm breiter Lücke, dann mit 1 cm breiter Lücke.'],
      beobachtung: 'Die helle und dunkle Linie der Welle ist auf dem Boden gut zu sehen. An der schrägen Wand läuft sie in eine neue Richtung. Hinter der breiten Lücke bleibt die Front in der Mitte gerade und ist nur an den Rändern gebogen, hinter der schmalen breitet sie sich fast halbkreisförmig aus. Die Wellen klingen schnell ab, und Reflexionen am Schalenrand stören nach kurzer Zeit.',
      auswertung: ['Die schmale Lücke wirkt wie ein einzelner Ausgangspunkt einer Elementarwelle. Das zeigt die Beugung und passt zum huygensschen Prinzip.'] },
  ],
  merken: [
    { titel: 'Welle', text: 'Eine Schwingung breitet sich aus. Energie wird übertragen, Stoff nicht. Mechanische Wellen brauchen gekoppelte Teilchen.' },
    { titel: 'Zwei Arten', text: 'Transversal: Schwingung quer zur Ausbreitung. Longitudinal: Schwingung längs, mit Verdichtungen und Verdünnungen.' },
    { titel: 'Grundgleichung', text: '$c = \\lambda \\cdot f$. Die Frequenz gibt der Erreger vor, die Geschwindigkeit der Träger.' },
    { titel: 'Zwei Diagramme', text: '$y(t)$ zeigt ein Teilchen über die Zeit, $y(x)$ alle Teilchen zu einem Zeitpunkt.' },
    { titel: 'Huygens', text: 'Jeder Punkt einer Wellenfront sendet eine Elementarwelle aus. Daraus folgen Reflexion, Brechung und Beugung.' },
    { titel: 'Reflexion am Ende', text: 'Festes Ende: Phasensprung, Berg wird Tal. Loses Ende: kein Phasensprung.' },
    { titel: 'Polarisation', text: 'Nur Querwellen lassen sich linear polarisieren.' },
  ],
  uebungen: [
    { id: 'groessen', titel: 'Rechnen mit Wellen', text: 'Wellenlänge, Frequenz, Geschwindigkeit',
      leicht: [
        () => { const l = z.aus([0.2, 0.4, 0.5, 0.8, 1.5, 2]), f = z.aus([2, 3, 5, 8, 10]); const c = +(l * f).toFixed(3); return { art: 'zahl', frage: 'Wie schnell breitet sich die Welle aus?', gegeben: [['\\lambda', `${de(l)} m`], ['f', `${f} Hz`]], sym: 'c', wert: c, einheit: 'm/s', fallen: [{ wert: l / f, hinweis: 'Wellenlänge und Frequenz werden multipliziert.' }, { wert: f / l, hinweis: 'Es ist $c = \\lambda \\cdot f$, nicht $f : \\lambda$.' }], weg: ['$c = \\lambda \\cdot f$', `$c = ${tz(l)}\\,\\text{m} \\cdot ${f}\\,\\text{Hz} = ${tz(c)}\\,\\frac{\\text{m}}{\\text{s}}$`] }; },
        { frage: 'Was überträgt eine mechanische Welle von einem Ort zum anderen?', richtig: 'Energie, aber keinen Stoff', falsch: ['Stoff, aber keine Energie', 'Stoff und Energie zugleich', 'weder Stoff noch Energie'], warum: { 'Stoff und Energie zugleich': 'Denk an den Korken, der auf der Stelle tanzt.' } },
        { art: 'sortieren', frage: 'Quer- oder Längswelle?', gruppen: { transversal: ['La-Ola im Stadion', 'seitlich geschwenktes Seil', 'S-Welle beim Erdbeben'], longitudinal: ['Schall in Luft', 'Stoß entlang einer Schraubenfeder', 'P-Welle beim Erdbeben'] } },
        { art: 'zuordnen', frage: 'Ordne Größe und Bedeutung zu.', paare: [['Amplitude', 'größte Auslenkung'], ['Periodendauer', 'Zeit für eine volle Schwingung'], ['Frequenz', 'Schwingungen je Sekunde'], ['Wellenlänge', 'Abstand zweier benachbarter Berge']], dazu: ['Abstand von Berg zu Tal'] },
      ],
      mittel: [
        () => { const c = z.aus([330, 340, 1500]), f = z.aus([200, 250, 500, 1000, 2000]); const l = +(c / f).toFixed(4); return { art: 'zahl', frage: `Eine Welle läuft mit ${de(c)} m/s. Die Frequenz beträgt ${de(f / 1000)} kHz. Wie groß ist die Wellenlänge?`, sym: '\\lambda', wert: l, einheit: 'm', st: 4, fallen: [{ wert: c / (f / 1000), hinweis: 'Rechne kHz zuerst in Hz um.' }, { wert: c * f, hinweis: 'Stelle $c = \\lambda \\cdot f$ nach $\\lambda$ um.' }], weg: [`$f = ${tz(f / 1000)}\\,\\text{kHz} = ${tz(f)}\\,\\text{Hz}$`, `$\\lambda = \\frac{c}{f} = \\frac{${tz(c)}\\,\\text{m/s}}{${tz(f)}\\,\\text{Hz}} = ${tz(l, 4)}\\,\\text{m}$`] }; },
        () => { const l = z.aus([20, 30, 50, 60, 80]), T = z.aus([0.2, 0.25, 0.4, 0.5]); const c = +(l / 100 / T).toFixed(4); return { art: 'zahl', frage: `Auf einem Seil haben benachbarte Wellenberge ${l} cm Abstand. Ein Punkt des Seils braucht für eine volle Schwingung ${de(T)} s. Wie schnell läuft die Welle?`, sym: 'c', wert: c, einheit: 'm/s', st: 3, fallen: [{ wert: l / T, hinweis: 'Rechne cm in m um.' }, { wert: (l / 100) * T, hinweis: 'Durch die Periodendauer wird geteilt.' }], weg: [`$c = \\frac{\\lambda}{T}$ mit $\\lambda = ${tz(l / 100)}\\,\\text{m}$`, `$c = \\frac{${tz(l / 100)}\\,\\text{m}}{${tz(T)}\\,\\text{s}} = ${tz(c)}\\,\\frac{\\text{m}}{\\text{s}}$`] }; },
        { frage: 'Ein Erreger verdoppelt seine Frequenz, der Wellenträger bleibt derselbe. Was passiert?', richtig: 'Die Wellenlänge halbiert sich.', falsch: ['Die Geschwindigkeit verdoppelt sich.', 'Die Wellenlänge verdoppelt sich.', 'Die Amplitude halbiert sich.'], warum: { 'Die Geschwindigkeit verdoppelt sich.': 'Die Geschwindigkeit hängt vom Träger ab, nicht vom Erreger.' } },
        { frage: 'Eine Wasserwelle läuft in flacheres Wasser und wird dort langsamer. Was gilt?', richtig: 'Die Frequenz bleibt, die Wellenlänge wird kleiner.', falsch: ['Die Wellenlänge bleibt, die Frequenz wird kleiner.', 'Frequenz und Wellenlänge werden beide kleiner.', 'Die Frequenz bleibt, die Wellenlänge wird größer.'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Im $y(t)$-Diagramm beobachtet man einen festen {Ort} und liest die {Periodendauer} ab. Im $y(x)$-Diagramm betrachtet man einen festen {Zeitpunkt} und liest die {Wellenlänge} ab.', dazu: ['Frequenz', 'Geschwindigkeit'] },
      ],
      schwer: [
        () => { const f = z.aus([2, 4, 5]), l = z.aus([0.4, 0.6, 1.2]), s = z.aus([6, 12, 18]); const t = +(s / (l * f)).toFixed(4); return { art: 'zahl', frage: `Ein Erreger mit ${f} Hz erzeugt Wellen mit ${de(l)} m Wellenlänge. Nach welcher Zeit erreicht der Anfang der Welle einen ${s} m entfernten Punkt?`, sym: 't', wert: t, einheit: 's', st: 3, fallen: [{ wert: s / l, hinweis: 'Das ist die Zahl der Wellenlängen auf der Strecke, keine Zeit.' }, { wert: l * f, hinweis: 'Das ist erst die Geschwindigkeit.' }], weg: [`$c = \\lambda \\cdot f = ${tz(l)}\\,\\text{m} \\cdot ${f}\\,\\text{Hz} = ${tz(l * f)}\\,\\frac{\\text{m}}{\\text{s}}$`, `$t = \\frac{s}{c} = \\frac{${s}\\,\\text{m}}{${tz(l * f)}\\,\\text{m/s}} = ${tz(t)}\\,\\text{s}$`] }; },
        () => { const A = z.aus([4, 6, 8, 10]), T = z.aus([0.2, 0.4, 0.8]), l = z.aus([2, 4]), n = z.aus([3, 5]), m = z.aus([1, 2]); const t = +(n * T / 4 + m * T / 2).toFixed(4), x = +(m * l / 2).toFixed(3); const ph = n / 4; const y = Math.round(A * Math.sin(2 * Math.PI * ph)); return { art: 'zahl', frage: `Nur eA: Eine Welle mit $y_{max} = ${A}\\,\\text{cm}$, $T = ${tz(T)}\\,\\text{s}$ und $\\lambda = ${l}\\,\\text{m}$ läuft in positive x-Richtung (Anfangsphase null). Wie groß ist die Elongation bei $x = ${tz(x)}\\,\\text{m}$ zur Zeit $t = ${tz(t, 4)}\\,\\text{s}$?`, sym: 'y', wert: y, einheit: 'cm', fallen: [{ wert: -y, hinweis: 'Achte auf das Vorzeichen: $\\frac{t}{T} - \\frac{x}{\\lambda}$.' }], weg: [`$\\frac{t}{T} - \\frac{x}{\\lambda} = ${tz(t / T)} - ${tz(x / l)} = ${tz(ph)}$`, `$y = ${A}\\,\\text{cm} \\cdot \\sin(2\\pi \\cdot ${tz(ph)}) = ${tz(y)}\\,\\text{cm}$`, `Die Welle ist schon weiter als $x$: $c \\cdot t = ${tz((l / T) * t)}\\,\\text{m}$.`] }; },
        { art: 'zahl', frage: 'Eine Welle läuft in tiefem Wasser mit 1,2 m/s und 30 cm Wellenlänge und dann in flaches Wasser, wo sie 0,8 m/s schnell ist. Wie groß ist die Wellenlänge dort?', sym: '\\lambda_2', wert: 20, einheit: 'cm', fallen: [{ wert: 45, hinweis: 'Langsamer bedeutet bei gleicher Frequenz kürzere Wellen.' }, { wert: 30, hinweis: 'Die Wellenlänge ändert sich, die Frequenz bleibt.' }], weg: ['$f = \\frac{c_1}{\\lambda_1} = \\frac{1{,}2\\,\\text{m/s}}{0{,}30\\,\\text{m}} = 4\\,\\text{Hz}$', '$\\lambda_2 = \\frac{c_2}{f} = \\frac{0{,}8\\,\\text{m/s}}{4\\,\\text{Hz}} = 0{,}20\\,\\text{m} = 20\\,\\text{cm}$'] },
        { art: 'offen', frage: 'Bei einem Erdbeben kommt an einer Messstation zuerst die P-Welle (6 km/s), 40 s später die S-Welle (3,5 km/s) an. Wie weit ist der Herd ungefähr entfernt? Rechne mit gleich langen Wegen.', muster: 'Für beide gilt $t = s : c$. Der Unterschied ist $\\frac{s}{3{,}5} - \\frac{s}{6} = 40\\,\\text{s}$ (s in km). Daraus folgt $s \\cdot (0{,}2857 - 0{,}1667) = 40$, also $s \\approx 340\\,\\text{km}$.', punkte: ['Laufzeiten $s : c$ für beide Wellen', 'Differenz gleich 40 s setzen', 'Ergebnis etwa 340 km'] },
      ] },
    { id: 'eigenschaften', titel: 'Eigenschaften der Wellen', text: 'Huygens, Reflexion, Brechung, Beugung, Polarisation',
      leicht: [
        { frage: 'Ein Wellenberg läuft auf einem Seil zu einem fest angebundenen Ende. Was kommt zurück?', richtig: 'ein Wellental', falsch: ['ein Wellenberg', 'gar nichts', 'ein doppelt so hoher Berg'] },
        { frage: 'Ein Wellenberg erreicht ein loses Seilende. Was kommt zurück?', richtig: 'ein Wellenberg', falsch: ['ein Wellental', 'gar nichts', 'erst ein Tal, dann ein Berg'] },
        { art: 'zuordnen', frage: 'Welche Erscheinung ist das?', paare: [['Die Welle prallt an einer Wand zurück.', 'Reflexion'], ['Die Welle ändert beim Übergang in einen anderen Stoff ihre Richtung.', 'Brechung'], ['Die Welle läuft hinter eine Kante.', 'Beugung']], dazu: ['Polarisation'] },
        { frage: 'Welche Wellen lassen sich linear polarisieren?', richtig: 'nur Querwellen', falsch: ['nur Längswellen', 'alle Wellen', 'nur Wasserwellen und Schall'] },
        { art: 'luecken', frage: 'Huygenssches Prinzip: Setze ein.', text: 'Jeder Punkt einer {Wellenfront} ist Ausgangspunkt einer {Elementarwelle}. Die neue Front ist ihre gemeinsame {Einhüllende}.', dazu: ['Amplitude', 'Mittellinie'] },
      ],
      mittel: [
        { frage: 'Hinter welcher Öffnung breitet sich eine Welle mit 2 cm Wellenlänge am ehesten fast halbkreisförmig aus?', richtig: '1 cm breit', falsch: ['10 cm breit', '20 cm breit', '50 cm breit'] },
        { frage: 'Eine gerade Wellenfront trifft schräg auf ein Gebiet, in dem die Welle langsamer ist. Wie ändert sich die Richtung?', richtig: 'Sie knickt zum Lot hin.', falsch: ['Sie knickt vom Lot weg.', 'Sie bleibt unverändert.', 'Sie kehrt vollständig um.'] },
        { frage: 'Ein Seil läuft durch einen senkrechten Spalt. Du schwingst das Seilende waagerecht. Was kommt hinter dem Spalt an?', richtig: 'praktisch keine Welle', falsch: ['eine waagerechte Welle', 'eine senkrechte Welle', 'eine Längswelle'] },
        { frage: 'Du hörst jemanden um die Hausecke, siehst ihn aber nicht. Welche Erklärung passt?', richtig: 'Schallwellen sind viel länger als Lichtwellen und werden an der Ecke stark gebeugt.', falsch: ['Licht kann nicht reflektiert werden, Schall dagegen an jeder Wand sehr gut.', 'Schall ist viel schneller als Licht und erreicht dich deshalb auch auf Umwegen.', 'Die Hausecke ist für Schall durchsichtig, weil Schall eine Querwelle ist.'] },
        { art: 'reihenfolge', frage: 'Ordne die Schritte der huygensschen Konstruktion.', folge: ['Wellenfront zum Zeitpunkt t zeichnen', 'Punkte auf der Front als Erreger wählen', 'um jeden Punkt einen Kreis mit Radius c · Δt zeichnen', 'die Einhüllende der Kreise als neue Front zeichnen'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Begründe, warum es im luftleeren Weltraum keinen Schall gibt, obwohl Licht hindurchkommt.', muster: 'Schall ist eine mechanische Welle: Teilchen müssen schwingen und ihre Schwingung durch Kopplung an Nachbarn weitergeben. Im Vakuum gibt es keine Teilchen. Licht ist eine elektromagnetische Welle und braucht keinen Träger.', punkte: ['mechanische Welle braucht Teilchen', 'Kopplung gibt die Schwingung weiter', 'Licht braucht keinen Träger'] },
        { art: 'offen', frage: 'Von einer unbekannten Welle weißt du nur, dass sie sich reflektieren, beugen und linear polarisieren lässt. Was kannst du daraus schließen?', muster: 'Reflexion und Beugung zeigen alle Wellen, sie sagen nichts über die Art. Dass sie sich polarisieren lässt, zeigt: Es ist eine Querwelle. Ob sie mechanisch oder elektromagnetisch ist, folgt daraus nicht.', punkte: ['Reflexion und Beugung bei allen Wellen', 'Polarisation nur bei Querwellen', 'über den Träger folgt nichts'] },
        { art: 'zahl', frage: 'Eine Wasserwelle trifft unter 40° zum Lot auf flacheres Wasser. Ihre Geschwindigkeit sinkt von 30 cm/s auf 20 cm/s. Wie groß ist der Brechungswinkel?', sym: '\\beta', wert: 25.37, einheit: '°', tol: 0.02, st: 1, fallen: [{ wert: 26.67, hinweis: 'Im Verhältnis der Geschwindigkeiten stehen die Sinuswerte, nicht die Winkel.' }, { wert: 74.6, hinweis: 'Du hast das Verhältnis umgedreht.' }], weg: ['$\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2}$', '$\\sin\\beta = \\sin 40° \\cdot \\frac{20}{30} \\approx 0{,}4285$', '$\\beta \\approx 25{,}4°$'] },
        { frage: 'Ein Puls wird am festen Ende reflektiert. Warum kehrt er sich um?', richtig: 'Die Befestigung übt auf das Seil eine Gegenkraft aus, die das Ende in Ruhe hält.', falsch: ['Am Ende verliert der Puls Energie und kann nur noch nach unten schwingen.', 'Die Frequenz des Pulses ändert beim Aufprall ihr Vorzeichen.', 'Das Seil hat am Ende eine größere Geschwindigkeit als in der Mitte.'] },
      ] },
  ],
};
