import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const G = 9.81, rad = (w) => (w * Math.PI) / 180;

export default {
  einstieg: 'In einer Achterbahn hängst du oben im Looping mit dem Kopf nach unten und fällst trotzdem nicht aus dem Sitz. Wie schnell der Wagen dafür sein muss, kannst du ausrechnen.',
  abschnitte: [
    { titel: 'Bewegungsgesetze mit der Infinitesimalrechnung', teile: [
      'Geschwindigkeit und Beschleunigung sind Ableitungen nach der Zeit. Die Umkehrung ist das Integrieren, die Integrationskonstanten legst du mit den Anfangsbedingungen fest.',
      { art: 'formel', tex: '\\begin{gathered}\\vec v(t) = \\dot{\\vec r}(t)\\\\[4pt] \\vec a(t) = \\dot{\\vec v}(t) = \\ddot{\\vec r}(t)\\end{gathered}', groessen: [['\\vec r', 'Ortsvektor', 'm']], text: 'Abgeleitet wird jede Koordinate für sich.' },
      { art: 'beispiel', aufgabe: 'Für eine Fahrt gilt $a(t) = 0{,}6\\,\\text{m/s}^3 \\cdot t$, beim Start ($t = 0$) ist $v_0 = 2\\,\\text{m/s}$ und $s_0 = 0$. Bestimme $v$ und $s$ nach 5 s.', schritte: ['$v(t) = \\int a\\,\\mathrm{d}t = 0{,}3\\,\\text{m/s}^3 \\cdot t^2 + 2\\,\\text{m/s}$', '$s(t) = \\int v\\,\\mathrm{d}t = 0{,}1\\,\\text{m/s}^3 \\cdot t^3 + 2\\,\\text{m/s} \\cdot t$', '$v(5\\,\\text{s}) = 9{,}5\\,\\text{m/s}$, $s(5\\,\\text{s}) = 22{,}5\\,\\text{m}$', 'Die Formeln für gleichmäßige Beschleunigung dürfen hier nicht benutzt werden.'] },
    ] },
    { titel: 'Geneigte Ebene und Reibung', teile: [
      'Auf einer Ebene mit dem Neigungswinkel $\\alpha$ zerlegst du die Gewichtskraft in zwei Anteile: die **Hangabtriebskraft** $F_H = m g \\sin\\alpha$ parallel zur Ebene und die Anpresskraft $m g \\cos\\alpha$ senkrecht dazu. Die Ebene drückt mit der **Normalkraft** $F_N = m g \\cos\\alpha$ dagegen.',
      { art: 'liste', punkte: ['**Haftreibung** passt sich an und hält den Körper fest, solange $F_H \\le \\mu_H F_N$. Er beginnt erst bei $\\tan\\alpha > \\mu_H$ zu rutschen.', '**Gleitreibung** $F_R = \\mu F_N$ wirkt gegen die Bewegung. Zählst du in Bewegungsrichtung positiv, ist beim Abwärtsgleiten $a = g (\\sin\\alpha - \\mu \\cos\\alpha)$, aufwärts wirken Hangabtrieb und Reibung gemeinsam: $a = -g (\\sin\\alpha + \\mu \\cos\\alpha)$.'] },
      { art: 'modul', laden: () => import('../module/kreisbewegung-ea-ebene.js'), titel: 'Kräfte an der schiefen Ebene', text: 'Vergrößere langsam den Winkel, bis der Klotz rutscht. Überlege mit dem angezeigten $\\tan\\alpha$, ob die Masse dabei eine Rolle spielt.' },
      'In der **Energiebilanz** erscheint die Reibung als Wärme: $m g h = \\frac{m}{2} v^2 + \\mu F_N s$.',
      'Luftreibung hängt von der Geschwindigkeit ab. Bei Körpern in Luft gilt meist $F_W = \\tfrac12 c_w \\rho A v^2$, bei sehr langsamen Bewegungen in zähen Flüssigkeiten $F_W = k v$. Beim Fallen wächst $F_W$, bis er so groß wie die Gewichtskraft ist. Dann ist $a = 0$ und der Körper hat seine **Endgeschwindigkeit** erreicht.',
      { art: 'mehr', titel: 'Fallen mit linearer Reibung', teile: [
        'Die Bilanz $m \\dot v = m g - k v$ ist eine Differentialgleichung. Lösung für den Start aus der Ruhe: $v(t) = \\frac{m g}{k} \\left(1 - e^{-\\frac{k}{m} t}\\right)$. Prüfe sie durch Ableiten. Für große $t$ geht $v$ gegen $\\frac{m g}{k}$.',
        'Ist die Kraft quadratisch in $v$, löst man die Bewegung am einfachsten Schritt für Schritt: $v_{neu} = v + a \\Delta t$ mit $a = g - \\frac{k}{m} v^2$. Das geht gut mit einer Tabellenkalkulation.',
      ] },
    ] },
    { titel: 'Kreisbewegung', teile: [
      'Bei der gleichförmigen Kreisbewegung sind **Umlaufzeit** $T$, **Frequenz** $f = \\frac1T$ und **Winkelgeschwindigkeit** $\\omega = \\frac{2\\pi}{T}$ konstant. Die Bahngeschwindigkeit ist $v = \\omega r$.',
      { art: 'formel', tex: '\\begin{gathered}a_r = \\frac{v^2}{r} = \\omega^2 r\\\\[4pt] F_r = m \\frac{v^2}{r}\\end{gathered}', groessen: [['a_r', 'Radialbeschleunigung, zur Mitte gerichtet', 'm/s²'], ['F_r', 'Radialkraft', 'N']] },
      { art: 'mehr', titel: 'Herleitung durch Ableiten', teile: [
        'Mit $\\vec r(t) = r (\\cos\\omega t;\\, \\sin\\omega t)$ folgt $\\vec v = \\dot{\\vec r} = \\omega r (-\\sin\\omega t;\\, \\cos\\omega t)$ und $\\vec a = \\ddot{\\vec r} = -\\omega^2 r (\\cos\\omega t;\\, \\sin\\omega t) = -\\omega^2 \\vec r$. Die Beschleunigung zeigt also vom Körper zur Mitte.',
      ] },
      'Die Radialkraft ist keine zusätzliche Kraft. Sie ist die Summe der wirklichen Kräfte in Richtung Mitte: Seilkraft, Haftreibung, Gewichtskraft oder die Kraft der Bahn.',
      { art: 'tabelle', kopf: ['Situation', 'Bedingung'], zeilen: [['ebene Kurve', 'Haftreibung liefert $F_r$: $v_{max} = \\sqrt{\\mu_H g r}$'], ['Steilkurve ohne Reibungsbedarf', '$\\tan\\alpha = \\frac{v^2}{g r}$'], ['oberster Punkt im Looping', '$v_{min} = \\sqrt{g r}$, dort drückt die Bahn gerade nicht mehr'], ['Looping aus der Ruhe, reibungsfrei gleitend', 'Starthöhe mindestens $2{,}5\\,r$ über dem tiefsten Punkt']] },
      { art: 'modul', laden: () => import('../module/kreisbewegung-ea-looping.js'), titel: 'Looping', text: 'Suche die kleinste Starthöhe, bei der der Körper durchkommt. Ändere dann den Radius und vergleiche.' },
      'Ein Inertialsystem am Boden braucht nur die wirklichen Kräfte. Im mitrotierenden, also beschleunigten System ruht der Fahrgast. Dort setzt man zusätzlich die **Zentrifugalkraft** $m \\omega^2 r$ nach außen an. Sie ist eine Trägheitskraft ohne Gegenkraft. Lässt das Seil eines Hammerwerfers los, fliegt die Kugel tangential weiter und nicht radial nach außen.',
    ] },
    { titel: 'Schiefer Wurf', teile: [
      'Beim Abwurf unter dem Winkel $\\alpha$ hat die Geschwindigkeit die Anteile $v_{0x} = v_0 \\cos\\alpha$ und $v_{0y} = v_0 \\sin\\alpha$. Waagerecht ist die Bewegung gleichförmig, senkrecht wie beim senkrechten Wurf.',
      { art: 'formel', tex: '\\begin{gathered}x = v_0 \\cos\\alpha \\cdot t\\\\[4pt] y = h + v_0 \\sin\\alpha \\cdot t - \\tfrac{g}{2} t^2\\end{gathered}', groessen: [['h', 'Abwurfhöhe', 'm'], ['\\alpha', 'Abwurfwinkel gegen die Waagerechte', '']] },
      'Für $h = 0$ folgen die Bahngleichung $y = x \\tan\\alpha - \\frac{g x^2}{2 v_0^2 \\cos^2\\alpha}$, die Wurfhöhe $H = \\frac{v_0^2 \\sin^2\\alpha}{2g}$ und die Wurfweite $w = \\frac{v_0^2 \\sin 2\\alpha}{g}$. Die Weite ist bei 45° am größten, Winkel wie 30° und 60° führen gleich weit.',
      { art: 'modul', laden: () => import('../module/kreisbewegung-ea-wurf.js'), titel: 'Wurfbahn mit und ohne Luft', text: 'Finde ohne Luftwiderstand den günstigsten Winkel für $h = 0$ und für $h > 0$. Schalte dann den Luftwiderstand ein und suche ihn erneut.' },
      { art: 'mehr', titel: 'Herleitung der Wurfweite', teile: [
        'Am Ziel ist $y = 0$: $0 = t \\left(v_0 \\sin\\alpha - \\tfrac{g}{2} t\\right)$, also $t = \\frac{2 v_0 \\sin\\alpha}{g}$. Einsetzen in $x$ ergibt $w = \\frac{2 v_0^2 \\sin\\alpha \\cos\\alpha}{g}$, und $2 \\sin\\alpha\\cos\\alpha = \\sin 2\\alpha$. Die Ableitung $\\frac{\\mathrm{d}w}{\\mathrm{d}\\alpha} = \\frac{2 v_0^2}{g} \\cos 2\\alpha$ ist bei $\\alpha = 45^\\circ$ null.',
      ] },
    ] },
    { titel: 'Drehbewegung starrer Körper', teile: [
      'Dreht sich ein ausgedehnter Körper, reicht die Punktmasse nicht mehr. An die Stelle von Weg, Masse und Kraft treten Drehwinkel $\\varphi$, **Trägheitsmoment** $J$ und **Drehmoment** $M$. Das Trägheitsmoment ist umso größer, je weiter außen die Masse sitzt. Das Drehmoment ist $M = F r$, wenn die Kraft senkrecht zum Hebelarm $r$ wirkt.',
      { art: 'tabelle', kopf: ['geradlinig', 'Drehung'], zeilen: [['$s$, $v$, $a$', '$\\varphi$, $\\omega = \\dot\\varphi$, $\\alpha = \\dot\\omega$'], ['$F = m a$', '$M = J \\alpha$'], ['$E = \\frac{m}{2} v^2$', '$E = \\frac{J}{2} \\omega^2$'], ['Impuls $p = m v$', 'Drehimpuls $L = J \\omega$']] },
      { art: 'tabelle', kopf: ['Körper (Masse $m$, Radius $r$)', 'Trägheitsmoment um die Symmetrieachse'], zeilen: [['dünner Ring', '$J = m r^2$'], ['Vollzylinder', '$J = \\frac12 m r^2$'], ['Vollkugel', '$J = \\frac25 m r^2$']] },
      'Rollt ein Körper ohne Gleiten eine Höhe $h$ hinab, teilt sich die Lageenergie auf Verschiebung und Drehung: $m g h = \\frac{m}{2} v^2 + \\frac{J}{2} \\omega^2$ mit $\\omega = \\frac{v}{r}$.',
      'Ohne äußeres Drehmoment bleibt der Drehimpuls erhalten. Zieht eine Eisläuferin die Arme an, sinkt $J$ und $\\omega$ wächst.',
    ] },
  ],
  versuche: [
    { titel: 'Rutschwinkel und Reibungszahl', frage: 'Wie bestimmt man Reibungszahlen nur mit einem Winkel?',
      material: ['glattes Brett', 'Holzklotz oder Radiergummi', 'Geodreieck oder Smartphone mit Neigungsanzeige', 'Smartphone für Zeitlupenvideo', 'Lineal'],
      schritte: ['Lege den Körper auf das Brett und hebe ein Ende langsam an.', 'Lies den Winkel ab, bei dem er zu rutschen beginnt. Wiederhole fünfmal und mittle.', 'Stelle einen etwas größeren Winkel ein und filme das Rutschen aus der Ruhe.', 'Bestimme aus Weg und Zeit $a = \\frac{2s}{t^2}$.'],
      beobachtung: 'Der Rutschwinkel streut von Versuch zu Versuch um einige Grad, weil die Oberfläche nicht überall gleich ist. Ein zweiter, gleicher Körper obenauf ändert den Winkel kaum.',
      auswertung: ['Es ist $\\mu_H = \\tan\\alpha_{max}$. Die Gleitreibungszahl folgt aus $\\mu = \\tan\\alpha - \\frac{a}{g \\cos\\alpha}$ und ist in der Regel kleiner als $\\mu_H$.'] },
    { titel: 'Fallende Papierförmchen', frage: 'Wie hängt die Endgeschwindigkeit von der Masse ab?',
      material: ['mehrere gleiche Muffinförmchen aus Papier', 'Maßband', 'Smartphone für Video'],
      schritte: ['Lass ein Förmchen aus 2,5 m Höhe fallen und filme.', 'Bestimme die Geschwindigkeit auf dem letzten Meter.', 'Stecke 2, 3 und 4 Förmchen ineinander und wiederhole.', 'Trage $v^2$ über der Anzahl auf.'],
      sicherheit: 'Steige nur auf eine standsichere Trittleiter.',
      beobachtung: 'Die Förmchen erreichen rasch ein gleichbleibendes Tempo. Vier Förmchen fallen etwa doppelt so schnell wie eines. Die Werte streuen, weil die Förmchen leicht taumeln.',
      auswertung: ['Aus $m g = \\tfrac12 c_w \\rho A v^2$ folgt $v^2$ proportional zu $m$. Die Punkte im Diagramm liegen nahe an einer Ursprungsgeraden.'] },
  ],
  merken: [
    { titel: 'Ableiten und Integrieren', text: '$v = \\dot s$, $a = \\dot v$. Integrieren führt zurück, die Konstanten kommen aus den Anfangsbedingungen.' },
    { titel: 'Geneigte Ebene', text: '$F_H = m g \\sin\\alpha$, $F_N = m g \\cos\\alpha$. Gleiten: $a = g(\\sin\\alpha - \\mu \\cos\\alpha)$.' },
    { titel: 'Luftreibung', text: 'Sie wächst mit der Geschwindigkeit. Beim Fallen stellt sich eine Endgeschwindigkeit ein.' },
    { titel: 'Kreisbewegung', text: '$F_r = m \\frac{v^2}{r} = m \\omega^2 r$, zur Mitte gerichtet. Sie ist die Summe der wirklichen Kräfte in diese Richtung.' },
    { titel: 'Looping', text: 'Oben mindestens $v = \\sqrt{g r}$, Start mindestens $2{,}5\\,r$ hoch (reibungsfrei gleitend).' },
    { titel: 'Schiefer Wurf', text: '$v_{0x} = v_0\\cos\\alpha$, $v_{0y} = v_0 \\sin\\alpha$. Aus Bodenhöhe: $w = \\frac{v_0^2 \\sin 2\\alpha}{g}$, $H = \\frac{v_0^2 \\sin^2\\alpha}{2g}$.' },
    { titel: 'Drehung', text: '$M = J\\alpha$, $E_{rot} = \\frac{J}{2}\\omega^2$. Ohne äußeres Drehmoment bleibt $L = J\\omega$ gleich.' },
  ],
  uebungen: [
    { id: 'ebene', titel: 'Ebene, Reibung und Integrieren', text: 'Bilanzen mit Reibung aufstellen',
      leicht: [
        () => { const m = z.ganz(2, 20), w = z.aus([10, 20, 30, 40]), F = m * G * Math.sin(rad(w)); return { art: 'zahl', frage: `Wie groß ist die Hangabtriebskraft auf einen Körper von ${m} kg bei ${w}° Neigung?`, sym: 'F_H', wert: F, einheit: 'N', st: 1, fallen: [{ wert: m * G * Math.cos(rad(w)), hinweis: 'Das ist die Normalkraft. Der Hangabtrieb gehört zum Sinus.' }], weg: [`$F_H = m g \\sin\\alpha = ${m} \\cdot 9{,}81 \\cdot \\sin ${w}^\\circ\\,\\text{N} = ${tz(F, 1)}\\,\\text{N}$`] }; },
        { frage: 'Wann beginnt ein Klotz auf einer Ebene zu rutschen?', richtig: '$\\tan\\alpha > \\mu_H$', falsch: ['$\\sin\\alpha > \\mu_H$', '$m g > \\mu_H$'] },
        { frage: 'Ein Körper fällt mit Endgeschwindigkeit. Wie groß ist seine Beschleunigung?', richtig: 'null', falsch: ['$g$', 'etwas kleiner als $g$'] },
        { frage: 'Es gilt $s(t) = 2\\,\\text{m/s}^2 \\cdot t^2$. Wie groß ist die Beschleunigung?', richtig: '$4\\,\\text{m/s}^2$', falsch: ['$2\\,\\text{m/s}^2$', '$4\\,\\text{m/s}^2 \\cdot t$'], weg: ['$v = \\dot s = 4\\,\\text{m/s}^2 \\cdot t$, $a = \\dot v = 4\\,\\text{m/s}^2$'] },
      ],
      mittel: [
        () => { const w = z.aus([25, 30, 35, 40]), mu = z.aus([0.1, 0.2, 0.3]), a = G * (Math.sin(rad(w)) - mu * Math.cos(rad(w))); return { art: 'zahl', frage: `Ein Schlitten gleitet einen Hang mit ${w}° Neigung hinab, $\\mu = ${tz(mu)}$. Wie groß ist die Beschleunigung?`, sym: 'a', wert: a, einheit: 'm/s²', st: 2, fallen: [{ wert: G * (Math.sin(rad(w)) + mu * Math.cos(rad(w))), hinweis: 'Beim Abwärtsgleiten wirkt die Reibung dem Hangabtrieb entgegen.' }, { wert: G * (Math.sin(rad(w)) - mu), hinweis: 'Die Normalkraft ist $m g \\cos\\alpha$.' }], weg: ['$m a = m g \\sin\\alpha - \\mu m g \\cos\\alpha$', `$a = 9{,}81 \\cdot (\\sin ${w}^\\circ - ${tz(mu)} \\cdot \\cos ${w}^\\circ)\\,\\text{m/s}^2 = ${tz(a, 2)}\\,\\text{m/s}^2$`] }; },
        () => { const k = z.aus([1, 2, 3]), t = z.ganz(2, 5), v0 = z.ganz(1, 6); return { art: 'zahl', frage: `Für eine Bewegung gilt $a(t) = ${2 * k}\\,\\text{m/s}^3 \\cdot t$ und $v(0) = ${v0}\\,\\text{m/s}$. Wie groß ist die Geschwindigkeit bei $t = ${t}\\,\\text{s}$?`, sym: 'v', wert: v0 + k * t * t, einheit: 'm/s', tol: 0.005, fallen: [{ wert: v0 + 2 * k * t * t, hinweis: 'Die Beschleunigung ist nicht konstant. Integriere.' }, { wert: k * t * t, hinweis: 'Die Anfangsgeschwindigkeit fehlt.' }], weg: [`$v(t) = ${k}\\,\\text{m/s}^3 \\cdot t^2 + ${v0}\\,\\text{m/s}$`, `$v(${t}\\,\\text{s}) = ${v0 + k * t * t}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Warum ist die Endgeschwindigkeit eines Fallschirmspringers mit offenem Schirm viel kleiner als mit geschlossenem?', muster: 'Die Endgeschwindigkeit ist erreicht, wenn der Luftwiderstand die Gewichtskraft ausgleicht. Mit offenem Schirm sind Fläche und Widerstandsbeiwert viel größer, deshalb ist der nötige Widerstand schon bei kleinem Tempo erreicht.', punkte: ['Gleichgewicht von Gewicht und Luftwiderstand', 'größere Fläche und c_w', 'kleineres v nötig'] },
      ],
      schwer: [
        () => { const w = z.aus([25, 30, 35]), mu = z.aus([0.1, 0.2]), v = z.aus([6, 8, 10]), s = (v * v) / (2 * G * (Math.sin(rad(w)) + mu * Math.cos(rad(w)))); return { art: 'zahl', frage: `Ein Körper wird mit ${v} m/s eine Rampe (${w}°, $\\mu = ${tz(mu)}$) hinaufgestoßen. Wie weit gleitet er entlang der Rampe?`, sym: 's', wert: s, einheit: 'm', st: 2, fallen: [{ wert: (v * v) / (2 * G * (Math.sin(rad(w)) - mu * Math.cos(rad(w)))), hinweis: 'Aufwärts bremsen Hangabtrieb und Reibung gemeinsam.' }], weg: ['$\\frac{m}{2} v^2 = m g s \\sin\\alpha + \\mu m g s \\cos\\alpha$', `$s = \\frac{v^2}{2 g (\\sin\\alpha + \\mu\\cos\\alpha)} = ${tz(s, 2)}\\,\\text{m}$`] }; },
        () => { const m = z.aus([0.01, 0.02, 0.05]), k = z.aus([0.1, 0.2, 0.5]), v = (m * G) / k; return { art: 'zahl', frage: `Eine Kugel (${de(m)} kg) sinkt in Öl, die Reibung ist $F = k v$ mit $k = ${tz(k)}\\,\\text{kg/s}$. Den Auftrieb kannst du vernachlässigen. Welche Endgeschwindigkeit erreicht sie?`, sym: 'v_E', wert: v, einheit: 'm/s', st: 2, fallen: [{ wert: m / k, hinweis: 'Gleichgewicht: $m g = k v$.' }], weg: ['$m g = k v_E$', `$v_E = \\frac{${tz(m)} \\cdot 9{,}81}{${tz(k)}}\\,\\text{m/s} = ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Ein Klotz gleitet eine raue Ebene hinauf, kehrt um und gleitet zurück. Begründe mit Kräften oder Energie, warum er unten langsamer ankommt, als er gestartet ist, und warum der Rückweg länger dauert.', muster: 'Auf beiden Wegen wird mechanische Energie durch Reibung zu Wärme, deshalb ist das Tempo unten kleiner. Aufwärts ist der Betrag der Beschleunigung g(sin α + μ cos α), abwärts nur g(sin α − μ cos α). Bei gleichem Weg dauert die Bewegung mit der kleineren Beschleunigung länger.', punkte: ['Energie geht in Wärme', 'verschiedene Beschleunigungsbeträge', 'gleicher Weg, längere Zeit abwärts'] },
      ] },
    { id: 'kreis', titel: 'Kreis- und Drehbewegung', text: 'Radialkraft, Kurven, Looping, Rotation',
      leicht: [
        () => { const m = z.ganz(1, 8), r = z.aus([2, 4, 5, 10]), v = z.ganz(2, 10); return { art: 'zahl', frage: `Ein Körper (${m} kg) läuft mit ${v} m/s auf einem Kreis mit Radius ${r} m. Wie groß ist die Radialkraft?`, sym: 'F_r', wert: (m * v * v) / r, einheit: 'N', st: 2, fallen: [{ wert: (m * v) / r, hinweis: 'Die Geschwindigkeit wird quadriert.' }], weg: [`$F_r = \\frac{m v^2}{r} = \\frac{${m} \\cdot ${v}^2}{${r}}\\,\\text{N} = ${tz((m * v * v) / r, 2)}\\,\\text{N}$`] }; },
        { frage: 'In welche Richtung zeigt die Radialkraft?', richtig: 'zum Kreismittelpunkt', falsch: ['tangential in Bewegungsrichtung', 'vom Mittelpunkt weg'] },
        { frage: 'Ein Hammerwerfer lässt los. Wie fliegt die Kugel unmittelbar danach (von oben gesehen)?', richtig: 'tangential zur bisherigen Kreisbahn', falsch: ['radial nach außen', 'auf der Kreisbahn weiter'], warum: { 'radial nach außen': 'Die Geschwindigkeit im Augenblick des Loslassens zeigt tangential, und in der waagerechten Ebene wirkt keine Kraft mehr.' } },
        { frage: 'Ein Ring und eine Vollscheibe haben gleiche Masse und gleichen Radius. Wer hat das größere Trägheitsmoment?', richtig: 'der Ring', falsch: ['die Scheibe', 'beide gleich'] },
      ],
      mittel: [
        () => { const mu = z.aus([0.4, 0.6, 0.8]), r = z.aus([30, 50, 80]), v = Math.sqrt(mu * G * r) * 3.6; return { art: 'zahl', frage: `Wie schnell (in km/h) darf ein Auto höchstens durch eine ebene Kurve mit ${r} m Radius fahren, wenn $\\mu_H = ${tz(mu)}$ ist?`, sym: 'v_{max}', wert: v, einheit: 'km/h', st: 0, fallen: [{ wert: v / 3.6, hinweis: 'Das ist der Wert in m/s.' }], weg: ['$\\frac{m v^2}{r} = \\mu_H m g \\Rightarrow v = \\sqrt{\\mu_H g r}$', `$v = \\sqrt{${tz(mu)} \\cdot 9{,}81 \\cdot ${r}}\\,\\text{m/s} = ${tz(v / 3.6, 2)}\\,\\text{m/s} \\approx ${tz(v, 0)}\\,\\text{km/h}$`] }; },
        () => { const r = z.aus([4, 5, 8, 10]), v = Math.sqrt(G * r); return { art: 'zahl', frage: `Ein Looping hat den Radius ${r} m. Wie schnell muss der Wagen im obersten Punkt mindestens sein?`, sym: 'v', wert: v, einheit: 'm/s', st: 2, fallen: [{ wert: Math.sqrt(5 * G * r), hinweis: 'Das ist das Mindesttempo unten.' }, { wert: G * r, hinweis: 'Die Wurzel fehlt.' }], weg: ['Grenzfall: nur die Gewichtskraft liefert die Radialkraft, $m g = \\frac{m v^2}{r}$', `$v = \\sqrt{g r} = ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        () => { const M = z.aus([2, 4, 6]), J = z.aus([0.5, 0.8, 2]), t = z.ganz(2, 6), w = (M / J) * t; return { art: 'zahl', frage: `Auf ein ruhendes Schwungrad ($J = ${tz(J)}\\,\\text{kg·m}^2$) wirkt ${t} s lang ein Drehmoment von ${M} N·m. Welche Winkelgeschwindigkeit erreicht es?`, sym: '\\omega', wert: w, einheit: '1/s', st: 2, fallen: [{ wert: M * J * t, hinweis: '$\\alpha = M / J$.' }], weg: [`$\\alpha = \\frac{M}{J} = ${tz(M / J)}\\,\\text{s}^{-2}$`, `$\\omega = \\alpha t = ${tz(w, 2)}\\,\\text{s}^{-1}$`] }; },
      ],
      schwer: [
        () => { const r = z.aus([120, 200, 300, 500]), kmh = z.aus([60, 80, 100]), v = kmh / 3.6, w = (Math.atan((v * v) / (G * r)) * 180) / Math.PI; return { art: 'zahl', frage: `Eine Kurve (Radius ${r} m) soll so geneigt werden, dass bei ${kmh} km/h keine Reibung quer zur Fahrtrichtung nötig ist. Wie groß ist der Neigungswinkel?`, sym: '\\alpha', wert: w, einheit: '°', st: 1, fallen: [{ wert: (Math.atan((kmh * kmh) / (G * r)) * 180) / Math.PI, hinweis: 'Rechne km/h in m/s um.' }], weg: [`$v = ${tz(v, 2)}\\,\\text{m/s}$`, '$\\tan\\alpha = \\frac{v^2}{g r}$', `$\\alpha = ${tz(w, 1)}^\\circ$`] }; },
        () => { const h = z.aus([0.3, 0.5, 1.2]), [name, k] = z.aus([['Vollzylinder', 0.5], ['dünner Ring', 1], ['Vollkugel', 0.4]]), v = Math.sqrt((2 * G * h) / (1 + k)); return { art: 'zahl', frage: `${name === "Vollkugel" ? "Eine Vollkugel" : "Ein " + name} rollt ohne Gleiten aus der Ruhe ${de(h)} m Höhe hinab. Wie schnell ist der Schwerpunkt unten?`, sym: 'v', wert: v, einheit: 'm/s', st: 2, fallen: [{ wert: Math.sqrt(2 * G * h), hinweis: 'Ein Teil der Energie steckt in der Drehung.' }], weg: [`$J = ${tz(k)}\\,m r^2$`, `$m g h = \\frac{m}{2} v^2 (1 + ${tz(k)})$`, `$v = \\sqrt{\\frac{2 g h}{${tz(1 + k)}}} = ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Leite her, dass ein reibungsfrei gleitender Körper mindestens aus der Höhe $2{,}5\\,r$ starten muss, um den Looping mit Radius $r$ zu durchlaufen.', muster: 'Oben (Höhe 2r) muss mindestens m g = m v²/r gelten, also v² = g r. Energie: m g h = m g 2r + m v²/2 = m g 2r + m g r/2. Also h = 2,5 r.', punkte: ['Bedingung im höchsten Punkt', 'Energieerhaltung', 'Ergebnis 2,5 r'] },
      ] },
    { id: 'wurf', titel: 'Schiefer Wurf', text: 'Ohne Luftwiderstand, $g = 9{,}81\\,\\text{m/s}^2$',
      leicht: [
        { frage: 'Welcher Abwurfwinkel ergibt aus Bodenhöhe die größte Weite?', richtig: '45°', falsch: ['30°', '60°', '90°'] },
        { frage: 'Welche Geschwindigkeit hat der Ball im höchsten Punkt der Bahn?', richtig: '$v_0 \\cos\\alpha$, waagerecht', falsch: ['null', '$v_0$'], warum: { null: 'Nur der senkrechte Anteil ist null.' } },
        { frage: 'Welcher zweite Winkel führt aus Bodenhöhe genauso weit wie 25°?', richtig: '65°', falsch: ['50°', '35°', '75°'] },
        () => { const v = z.aus([10, 20, 30]), w = z.aus([30, 40, 50, 60]), vx = v * Math.cos(rad(w)); return { art: 'zahl', frage: `Abwurf mit ${v} m/s unter ${w}°. Wie groß ist der waagerechte Anteil der Geschwindigkeit?`, sym: 'v_x', wert: vx, einheit: 'm/s', st: 2, fallen: [{ wert: v * Math.sin(rad(w)), hinweis: 'Das ist der senkrechte Anteil.' }], weg: [`$v_x = v_0 \\cos\\alpha = ${v} \\cdot \\cos ${w}^\\circ\\,\\text{m/s} = ${tz(vx, 2)}\\,\\text{m/s}$`] }; },
      ],
      mittel: [
        { frage: 'Ein Ball wird unter 40° vom Boden abgeschossen. Du verdoppelst die Abschussgeschwindigkeit. Wie ändert sich die Wurfweite ohne Luftwiderstand?', richtig: 'Sie wird viermal so groß.', falsch: ['Sie wird doppelt so groß.', 'Sie wird achtmal so groß.'], erkl: '$w$ ist proportional zu $v_0^2$.' },
        () => { const v = z.aus([12, 15, 20, 25]), w = z.aus([20, 30, 35, 55]), W = (v * v * Math.sin(rad(2 * w))) / G; return { art: 'zahl', frage: `Wie weit fliegt ein Ball, der vom Boden mit ${v} m/s unter ${w}° abgeschossen wird?`, sym: 'w', wert: W, einheit: 'm', st: 1, fallen: [{ wert: (v * v * Math.sin(rad(w))) / G, hinweis: 'In der Formel steht $\\sin 2\\alpha$.' }], weg: [`$w = \\frac{v_0^2 \\sin 2\\alpha}{g} = \\frac{${v}^2 \\cdot \\sin ${2 * w}^\\circ}{9{,}81}\\,\\text{m} = ${tz(W, 1)}\\,\\text{m}$`] }; },
        () => { const v = z.aus([10, 15, 20]), w = z.aus([30, 45, 60]), H = (v * Math.sin(rad(w))) ** 2 / (2 * G); return { art: 'zahl', frage: `Welche Höhe über dem Abwurfpunkt erreicht ein Ball mit $v_0 = ${v}\\,\\text{m/s}$ und $\\alpha = ${w}^\\circ$?`, sym: 'H', wert: H, einheit: 'm', st: 2, fallen: [{ wert: (v * v) / (2 * G), hinweis: 'Nur der senkrechte Anteil zählt.' }], weg: [`$H = \\frac{v_0^2 \\sin^2\\alpha}{2 g} = ${tz(H, 2)}\\,\\text{m}$`] }; },
      ],
      schwer: [
        () => { const v = z.aus([10, 12, 14]), h = z.aus([1.5, 2]), w = z.aus([35, 40, 45]), vx = v * Math.cos(rad(w)), vy = v * Math.sin(rad(w)), t = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G, W = vx * t; return { art: 'zahl', frage: `Kugelstoßen: Abwurf in ${de(h)} m Höhe mit ${v} m/s unter ${w}°. Welche Weite ergibt sich rechnerisch?`, sym: 'w', wert: W, einheit: 'm', st: 2, tol: 0.01, fallen: [{ wert: (v * v * Math.sin(rad(2 * w))) / G, hinweis: 'Die Formel gilt nur bei Abwurf in Bodenhöhe.' }], weg: [`$v_x = ${tz(vx, 2)}\\,\\text{m/s}$, $v_{0y} = ${tz(vy, 2)}\\,\\text{m/s}$`, `$0 = ${tz(h)} + ${tz(vy, 2)}\\,t - 4{,}905\\,t^2$ liefert $t = ${tz(t, 3)}\\,\\text{s}$`, `$w = v_x t = ${tz(W, 2)}\\,\\text{m}$`] }; },
        () => { const W = z.aus([20, 30, 40]), w = z.aus([30, 40, 50]), v = Math.sqrt((W * G) / Math.sin(rad(2 * w))); return { art: 'zahl', frage: `Ein Ball soll vom Boden unter ${w}° genau ${W} m weit fliegen. Welche Abschussgeschwindigkeit ist nötig?`, sym: 'v_0', wert: v, einheit: 'm/s', st: 2, fallen: [{ wert: (W * G) / Math.sin(rad(2 * w)), hinweis: 'Ziehe die Wurzel.' }], weg: ['$w = \\frac{v_0^2 \\sin 2\\alpha}{g}$', `$v_0 = \\sqrt{\\frac{${W} \\cdot 9{,}81}{\\sin ${2 * w}^\\circ}}\\,\\text{m/s} = ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Ein Federball fliegt ganz anders, als die Parabel vorhersagt. Beschreibe die wirkliche Bahn und erkläre sie.', muster: 'Die Bahn ist unsymmetrisch: Der Anstieg ist flacher und länger, der Abstieg viel steiler, Höhe und Weite sind kleiner. Der Luftwiderstand wirkt immer gegen die Geschwindigkeit, ist beim leichten Federball im Vergleich zur Gewichtskraft groß und zehrt vor allem den waagerechten Anteil auf.', punkte: ['unsymmetrisch, steiler Abstieg', 'kleinere Weite und Höhe', 'Luftwiderstand gegen die Geschwindigkeit, bei kleiner Masse stark'] },
      ] },
  ],
};
