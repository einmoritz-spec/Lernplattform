import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const HC = 1239.8; // eV·nm, das ist zugleich pm·keV
const EL = [['Eisen', 26], ['Kupfer', 29], ['Molybdän', 42], ['Silber', 47]];
const sin = (g) => Math.sin((g * Math.PI) / 180), asin = (x) => (Math.asin(x) * 180) / Math.PI;

const roehre = '<svg viewBox="0 0 360 210"><defs><marker id="rq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs><rect x="30" y="40" width="300" height="90" rx="40" fill="none" stroke="var(--linie-stark)" stroke-width="3"/><path d="M75 62l12 8-12 8 12 8-12 8 12 8" fill="none" stroke="var(--z-orange)" stroke-width="3"/><path d="M250 56L280 56V114H270Z" fill="var(--z-metall)" stroke="var(--text)" stroke-width="2"/><path d="M100 86H245" stroke="var(--z-blau)" stroke-width="3" marker-end="url(#rq)"/><path d="M258 98L230 158" stroke="var(--z-violett)" stroke-width="2.5" marker-end="url(#rq)"/><path d="M262 100L252 162" stroke="var(--z-violett)" stroke-width="2.5" marker-end="url(#rq)"/><path d="M255 95L208 150" stroke="var(--z-violett)" stroke-width="2.5" marker-end="url(#rq)"/><path d="M75 62H50V185H150M210 185H305V85H280M75 110H50" fill="none" stroke="var(--text)" stroke-width="2"/><rect x="150" y="170" width="60" height="30" rx="5" fill="none" stroke="var(--z-violett)" stroke-width="2"/><g font-size="14" fill="var(--text)"><text x="180" y="190" text-anchor="middle">U</text><text x="136" y="178" text-anchor="end">−</text><text x="224" y="178">+</text><text x="60" y="30">Glühkathode</text><text x="300" y="30" text-anchor="end">Anode</text><text x="160" y="74" text-anchor="middle">Elektronen</text><text x="80" y="156">Röntgenstrahlung</text></g></svg>';

export default {
  einstieg: 'Beim Zahnarzt entsteht in Bruchteilen einer Sekunde ein Bild vom Inneren eines Zahns. Die Strahlung dafür wird erst erzeugt, wenn sehr schnelle Elektronen in einem Metall abgebremst werden.',
  abschnitte: [
    { titel: 'Die Röntgenröhre', teile: [
      'Wilhelm Conrad Röntgen entdeckte 1895 eine unsichtbare Strahlung, die Papier und Haut durchdringt. **Röntgenstrahlung** ist elektromagnetische Strahlung mit Wellenlängen von etwa 1 pm bis 10 nm, also weit kürzer als sichtbares Licht.',
      { art: 'bild', svg: roehre, alt: 'Schema einer Röntgenröhre: Elektronen fliegen von der Glühkathode zur Anode, dort entsteht Röntgenstrahlung.' },
      'In einer luftleeren Röhre treten Elektronen aus der geheizten Kathode aus. Eine Hochspannung von einigen zehn bis über hundert Kilovolt beschleunigt sie zur Anode. Jedes hat dort die Energie $E = e \\cdot U$. Weniger als etwa 1 % davon wird zu Röntgenstrahlung, der Rest heizt die Anode. In der Medizin dreht sich die Anode deshalb oft, damit sie nicht schmilzt.',
      { art: 'merke', text: 'Die Anodenspannung bestimmt, wie energiereich die Photonen höchstens sind. Der Heizstrom bestimmt, wie viele Elektronen und damit wie viele Photonen je Sekunde entstehen.' },
    ] },
    { titel: 'Bremsstrahlung und Grenzwellenlänge', teile: [
      'Ein schnelles Elektron, das nahe an einem Atomkern vorbeifliegt, wird abgelenkt und gebremst. Dabei kann es einen Teil seiner Energie als Photon abgeben, mal viel, mal wenig. So entsteht ein **kontinuierliches** Spektrum, die **Bremsstrahlung**.',
      'Mehr als seine ganze Energie kann das Elektron nicht abgeben. Darum gibt es eine kürzeste Wellenlänge, die **Grenzwellenlänge**. Es ist gewissermaßen der umgekehrte Photoeffekt.',
      { art: 'formel', tex: '\\lambda_{min} = \\frac{h c}{e U}', groessen: [['U', 'Anodenspannung', 'V'], ['\\lambda_{min}', 'Grenzwellenlänge', 'm'], ['h', '$6{,}626 \\cdot 10^{-34}$', 'J·s'], ['c', '$2{,}998 \\cdot 10^{8}$', 'm/s']], text: 'Das folgt aus $e U = h f_{max}$. Praktisch: $\\lambda_{min} = \\frac{1240\\,\\text{pm·kV}}{U}$. Misst man $\\lambda_{min}$ und $U$, kann man $h$ bestimmen.' },
    ] },
    { titel: 'Charakteristische Strahlung', teile: [
      'Über dem Bremsspektrum liegen scharfe Linien. Ihre Lage hängt nur vom Material der Anode ab, deshalb heißen sie **charakteristische Strahlung**. Sie entstehen in zwei Schritten: Ein schnelles Elektron schlägt ein Elektron aus der innersten Schale (K-Schale) eines Anodenatoms. Ein Elektron aus einer höheren Schale füllt die Lücke und gibt die Energiedifferenz als Photon ab.',
      'Kommt es aus der L-Schale, heißt die Linie **$K_\\alpha$**, aus der M-Schale **$K_\\beta$**. Die Linien erscheinen erst, wenn $eU$ größer als die Bindungsenergie in der K-Schale ist. Bei Kupfer sind dafür knapp 9 kV nötig, bei Molybdän 20 kV.',
      { art: 'modul', laden: () => import('../module/roentgen-spektrum.js'), titel: 'Spektrum einer Röntgenröhre', text: 'Erhöhe die Spannung: Was verschiebt sich, was bleibt stehen? Wechsle dann das Anodenmaterial. Die Höhen sind ein vereinfachtes Modell, die Wellenlängen stimmen.' },
      { art: 'tabelle', titel: 'K-Linien einiger Anoden', kopf: ['Element', '$Z$', '$K_\\alpha$ in keV', '$K_\\beta$ in keV'], zeilen: [['Eisen', '26', '6,40', '7,06'], ['Kupfer', '29', '8,05', '8,91'], ['Molybdän', '42', '17,48', '19,61'], ['Silber', '47', '22,16', '24,94']], quelle: 'X-Ray Emission Line Energies Chart, CAMD, Louisiana State University (Werte für Kα1 und Kβ1).' },
      'Henry Moseley fand 1913, wie die Frequenz der $K_\\alpha$-Linie von der Ordnungszahl $Z$ abhängt:',
      { art: 'formel', tex: 'f_{K_\\alpha} = R\\, c \\,(Z - 1)^2 \\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right)', groessen: [['R', 'Rydberg-Konstante, $1{,}097 \\cdot 10^{7}$', '1/m'], ['Z', 'Ordnungszahl des Anodenmaterials', ''], ['c', 'Lichtgeschwindigkeit', 'm/s']], text: 'In Energien: $E_{K_\\alpha} \\approx 13{,}6\\,\\text{eV} \\cdot (Z - 1)^2 \\cdot \\frac34 = 10{,}2\\,\\text{eV} \\cdot (Z - 1)^2$.' },
      'Die Formel sieht aus wie beim Wasserstoff, nur mit der Kernladung $Z - 1$: Das zweite, noch vorhandene K-Elektron schirmt eine Elementarladung des Kerns ab. Die Werte sind eine gute Näherung, mit kleinen Abweichungen bei schweren Elementen. Moseley konnte damit die Elemente im Periodensystem richtig ordnen und Lücken erkennen.',
      { art: 'beispiel', aufgabe: 'Eine Anode sendet $K_\\alpha$-Strahlung mit 8,05 keV aus. Welches Element ist es?', schritte: ['$(Z-1)^2 = \\frac{8050\\,\\text{eV}}{10{,}2\\,\\text{eV}} = 789$', '$Z - 1 = 28{,}1$, also $Z = 29$.', 'Das ist Kupfer.'] },
    ] },
    { titel: 'Bragg-Reflexion an Kristallen', teile: [
      'Die Wellenlängen sind so klein wie die Abstände der Atome im Kristall. Ein Kristall wirkt deshalb wie ein Gitter. Man stellt sich parallele **Netzebenen** vor, an denen ein kleiner Teil der Strahlung gespiegelt wird. Der Strahl von der tieferen Ebene hat einen Umweg von $2 d \\sin\\vartheta$. Verstärkung gibt es, wenn er ein ganzes Vielfaches der Wellenlänge ist:',
      { art: 'formel', tex: 'n \\cdot \\lambda = 2 d \\cdot \\sin\\vartheta', groessen: [['n', 'Ordnung 1, 2, 3, …', ''], ['d', 'Abstand der Netzebenen', 'pm'], ['\\vartheta', '**Glanzwinkel** zwischen Strahl und Netzebene, nicht zum Lot', '°']] },
      { art: 'modul', laden: () => import('../module/roentgen-bragg.js'), titel: 'Drehkristall', text: 'Drehe den Glanzwinkel und suche die Maxima. Prüfe am Gangunterschied, warum sie genau dort liegen. Wechsle den Kristall.' },
      'Dreht man den Kristall und misst die Intensität, erhält man das Spektrum der Röhre. Bei bekannter Gitterkonstante folgt die Wellenlänge. Umgekehrt bestimmt man mit bekannter Wellenlänge den Bau von Kristallen und Molekülen. So wurde auch die Form der DNA aufgeklärt.',
    ] },
    { titel: 'Durchgang durch Materie und Nutzung', teile: [
      'Beim Durchgang durch einen Stoff wird Röntgenstrahlung geschwächt: durch den Photoeffekt, bei dem ein Atom das Photon ganz aufnimmt, und durch Streuung wie beim Compton-Effekt. Stoffe mit hoher Ordnungszahl und großer Dichte schwächen stärker. Knochen enthalten Calcium und erscheinen deshalb auf dem Bild hell, Weichteile dunkler. Zum Abschirmen dient Blei.',
      'Genutzt wird die Strahlung beim Röntgenbild, in der Computertomografie, bei der Gepäckkontrolle, zum Prüfen von Schweißnähten und in der Materialanalyse. Sie ist **ionisierend** und kann Zellen schädigen. Deshalb gilt: nur wenn nötig, so kurz wie möglich, mit Abstand und Abschirmung.',
      { art: 'bild', src: 'bilder/roentgen.webp', breit: 290, alt: 'Röntgenaufnahme einer Hand mit allen Knochen.',
        unterschrift: 'Röntgenbild einer gesunden Hand: Knochen schwächen die Strahlung stärker als Muskeln und Haut und erscheinen deshalb hell.',
        quelle: { titel: 'X-ray of normal hand by dorsoplantar projection', urheber: 'Mikael Häggström, M.D.', lizenz: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:X-ray_of_normal_hand_by_dorsoplantar_projection.jpg', aenderung: 'verkleinert' } },
    ] },
  ],
  versuche: [
    { titel: 'Spektrum mit dem Schulröntgengerät (Lehrerversuch)', frage: 'Wie sieht das Spektrum der Röhre aus, und wie groß ist h?',
      material: ['Schulröntgengerät als Vollschutzgerät mit Molybdän- oder Kupferanode', 'Lithiumfluorid- oder Kochsalzkristall auf dem Drehtisch', 'Zählrohr', 'Messwerterfassung mit Computer'],
      sicherheit: 'Nur bauartzugelassene Geräte, bedient von der Lehrkraft mit Fachkunde. Die Schutzhaube darf nie überbrückt werden.',
      schritte: ['Stelle 35 kV ein und lass Kristall und Zählrohr im Winkelverhältnis 1 zu 2 drehen.', 'Zeichne die Zählrate über dem Glanzwinkel auf.', 'Lies die Winkel der Linien ab und berechne die Wellenlängen.', 'Wiederhole mit 25 kV und bestimme jeweils den kleinsten Winkel, ab dem Strahlung gemessen wird.'],
      beobachtung: 'Man sieht einen breiten Untergrund mit paarweisen Spitzen, die sich in höherer Ordnung schwächer wiederholen. Bei kleinerer Spannung beginnt das Spektrum erst bei größeren Winkeln, die Linien bleiben, wo sie waren. Die Einsatzkante ist verrauscht und lässt sich nur durch eine Gerade an den Anstieg gut bestimmen.',
      auswertung: ['Aus $\\lambda_{min} = 2 d \\sin\\vartheta_{min}$ und $h = \\frac{e U \\lambda_{min}}{c}$ folgt ein Näherungswert für $h$.'] },
    { titel: 'Modellversuch: Bragg mit Mikrowellen', frage: 'Gilt die Bragg-Bedingung auch für Zentimeterwellen?',
      material: ['Mikrowellensender und Empfänger aus der Schulsammlung (λ etwa 3 cm)', 'Modellkristall aus Metallkugeln oder -stäben in Schaumstoff', 'Drehtisch mit Winkelskala', 'Lineal'],
      sicherheit: 'Schulsender bestimmungsgemäß betreiben und nicht aus nächster Nähe ins Auge richten.',
      schritte: ['Miss den Abstand der Ebenen im Modell.', 'Berechne den erwarteten Glanzwinkel erster Ordnung.', 'Drehe das Modell und den Empfänger (doppelter Winkel) und suche das Maximum.'],
      beobachtung: 'In der Nähe des berechneten Winkels steigt das Signal deutlich. Das Maximum ist breit, weil es nur wenige Ebenen sind, und Reflexionen im Raum stören.',
      auswertung: ['Die Bedingung $n\\lambda = 2 d \\sin\\vartheta$ hängt nur vom Verhältnis von Wellenlänge und Abstand ab. Der Kristall ist die verkleinerte Fassung des Modells.'] },
  ],
  merken: [
    { titel: 'Erzeugung', text: 'Schnelle Elektronen treffen auf eine Anode. Ihre Energie ist $eU$.' },
    { titel: 'Bremsspektrum', text: 'Abgebremste Elektronen geben ein kontinuierliches Spektrum ab, mit $\\lambda_{min} = \\frac{hc}{eU}$.' },
    { titel: 'Charakteristische Linien', text: 'Lücken in inneren Schalen werden aufgefüllt. Die Linien hängen vom Anodenmaterial ab.' },
    { titel: 'Moseley', text: '$f_{K_\\alpha} = \\frac34 R c (Z-1)^2$.' },
    { titel: 'Bragg', text: '$n \\lambda = 2 d \\sin\\vartheta$, der Winkel wird zur Netzebene gemessen.' },
  ],
  uebungen: [
    { id: 'spektrum', titel: 'Spektrum der Röhre', text: 'Grenzwellenlänge und Linien',
      leicht: [
        () => { const U = z.aus([20, 30, 40, 62, 100]), l = HC / U; return { art: 'zahl', frage: `Eine Röntgenröhre wird mit ${U} kV betrieben. Wie groß ist die Grenzwellenlänge?`, sym: '\\lambda_{min}', wert: l, einheit: 'pm', st: 1, fallen: [{ wert: l * 1000, hinweis: 'Kilovolt beachten: Es ergibt sich ein Wert in Pikometern.' }], weg: [`$\\lambda_{min} = \\frac{hc}{eU} = \\frac{1240\\,\\text{pm·kV}}{${U}\\,\\text{kV}} = ${tz(l, 1)}\\,\\text{pm}$`] }; },
        { frage: 'Die Spannung wird erhöht. Was passiert mit der Grenzwellenlänge?', richtig: 'Sie wird kleiner.', falsch: ['Sie wird größer.', 'Sie bleibt gleich.'] },
        { frage: 'Wovon hängt die Lage der charakteristischen Linien ab?', richtig: 'vom Material der Anode', falsch: ['von der Anodenspannung', 'vom Heizstrom', 'von der Temperatur der Anode'] },
        { art: 'sortieren', frage: 'Ordne zu.', gruppen: { Bremsstrahlung: ['kontinuierliches Spektrum', 'entsteht beim Abbremsen am Kern', 'hat eine spannungsabhängige Grenze'], 'charakteristische Strahlung': ['scharfe Linien', 'Lücke in einer inneren Schale wird gefüllt', 'Fingerabdruck des Elements'] } },
        { art: 'reihenfolge', frage: 'So entsteht eine Kα-Linie.', folge: ['Ein Elektron wird in der Röhre beschleunigt.', 'Es schlägt ein Elektron aus der K-Schale.', 'Ein L-Elektron füllt die Lücke.', 'Das Atom sendet ein Photon aus.'] },
        { frage: 'Was bewirkt ein größerer Heizstrom bei gleicher Spannung?', richtig: 'mehr Photonen je Sekunde', falsch: ['energiereichere Photonen', 'eine kleinere Grenzwellenlänge'] },
      ],
      mittel: [
        () => { const l = z.aus([15, 25, 31, 50]), U = HC / l; return { art: 'zahl', frage: `Die Grenzwellenlänge einer Röhre ist ${l} pm. Mit welcher Spannung läuft sie?`, sym: 'U', wert: U, einheit: 'kV', st: 1, fallen: [{ wert: l / HC, hinweis: '$U = \\frac{hc}{e \\lambda_{min}}$.' }], weg: [`$U = \\frac{1240\\,\\text{pm·kV}}{${l}\\,\\text{pm}} = ${tz(U, 1)}\\,\\text{kV}$`] }; },
        () => { const [n, Z] = z.aus(EL), e = (10.2 * (Z - 1) ** 2) / 1000; return { art: 'zahl', frage: `Schätze mit dem Gesetz von Moseley die Energie der $K_\\alpha$-Linie von ${n} ($Z = ${Z}$) in keV.`, sym: 'E', wert: e, einheit: 'keV', st: 2, fallen: [{ wert: (10.2 * Z * Z) / 1000, hinweis: 'Wegen der Abschirmung steht $Z - 1$ in der Formel.' }, { wert: (13.6 * (Z - 1) ** 2) / 1000, hinweis: 'Der Faktor $\\frac34$ fehlt.' }], weg: [`$E = 10{,}2\\,\\text{eV} \\cdot (${Z} - 1)^2 = ${tz(e * 1000, 0)}\\,\\text{eV} = ${tz(e, 2)}\\,\\text{keV}$`] }; },
        { frage: 'Eine Kupferanode (K-Kante 9,0 keV) wird mit 8 kV betrieben. Was enthält das Spektrum?', richtig: 'nur Bremsstrahlung', falsch: ['nur die Kα-Linie', 'Bremsstrahlung und K-Linien', 'gar keine Strahlung'] },
        { frage: 'Warum liegt Kβ bei kleinerer Wellenlänge als Kα?', richtig: 'Das Elektron fällt aus der höheren M-Schale, die Energiedifferenz ist größer.', falsch: ['Kβ entsteht durch schnellere Elektronen aus der Kathode.', 'Kβ ist die stärkere Linie, und stärkere Linien haben immer kürzere Wellen.'] },
      ],
      schwer: [
        () => { const [n, Z] = z.aus(EL), E = 10.2 * (Z - 1) ** 2, l = (HC / E) * 1000; return { art: 'zahl', frage: `Eine $K_\\alpha$-Linie hat die Wellenlänge ${de(l, 1)} pm. Bestimme die Ordnungszahl des Anodenmaterials.`, sym: 'Z', wert: Z, einheit: '', tol: 0.01, st: 0, fallen: [{ wert: Z - 1, hinweis: 'Das ist $Z - 1$. Addiere noch 1.' }], weg: [`$E = \\frac{1240\\,\\text{keV·pm}}{${tz(l, 1)}\\,\\text{pm}} = ${tz(HC / l, 2)}\\,\\text{keV}$`, `$(Z-1)^2 = \\frac{E}{10{,}2\\,\\text{eV}} \\approx ${tz(E / 10.2, 0)}$`, `$Z - 1 = ${Z - 1}$, also $Z = ${Z}$ (${n})`] }; },
        () => { const U = z.aus([20, 25, 30, 35]), th = asin(HC / U / (2 * 201)); return { art: 'zahl', frage: `Mit einem Lithiumfluoridkristall ($d = 201$ pm) beginnt das Spektrum bei ${U} kV in erster Ordnung bei welchem Glanzwinkel?`, sym: '\\vartheta_{min}', wert: th, einheit: '°', st: 2, fallen: [{ wert: asin(HC / U / 201), hinweis: 'Die Bragg-Bedingung enthält $2d$.' }], weg: [`$\\lambda_{min} = \\frac{1240}{${U}}\\,\\text{pm} = ${tz(HC / U, 1)}\\,\\text{pm}$`, `$\\sin\\vartheta = \\frac{\\lambda_{min}}{2d} = ${tz(HC / U / 402, 4)}$`, `$\\vartheta_{min} = ${tz(th, 2)}^\\circ$`] }; },
        { art: 'offen', frage: 'Erkläre, warum das Bremsspektrum bei einer bestimmten Wellenlänge abbricht und wie man daraus h bestimmen kann.', muster: 'Ein Elektron hat die Energie eU und kann höchstens alles an ein Photon abgeben: $eU = hc/\\lambda_{min}$. Misst man $\\lambda_{min}$ über den kleinsten Glanzwinkel und kennt $U$, folgt $h = eU\\lambda_{min}/c$.', punkte: ['höchstens ganze Energie an ein Photon', '$eU = hc/\\lambda_{min}$', 'h aus U und $\\lambda_{min}$'] },
        { frage: 'Zwei Röhren mit Molybdänanode laufen mit 25 kV und 35 kV. Was ist gleich?', richtig: 'die Wellenlängen der K-Linien', falsch: ['die Grenzwellenlänge', 'die Intensität', 'die größte Photonenenergie'] },
        { art: 'offen', frage: 'Erkläre das Zustandekommen des Faktors (Z − 1) im Gesetz von Moseley.', muster: 'Nach dem Herausschlagen eines K-Elektrons bleibt noch eines in der K-Schale. Das Elektron aus der L-Schale spürt deshalb nicht die ganze Kernladung Z, sondern ungefähr Z − 1, weil das verbliebene Elektron eine Ladung abschirmt.', punkte: ['ein Elektron bleibt in der K-Schale', 'es schirmt eine Ladung ab', 'wirksame Kernladung Z − 1'] },
      ] },
    { id: 'bragg', titel: 'Bragg-Reflexion', text: 'Netzebenen, Winkel und Wellenlängen',
      leicht: [
        () => { const th = z.aus([6, 8, 10, 12, 15]), [n, d] = z.aus([['Kochsalz', 282], ['Lithiumfluorid', 201]]), l = 2 * d * sin(th); return { art: 'zahl', frage: `An ${n} ($d = ${d}$ pm) tritt das erste Maximum bei $\\vartheta = ${th}^\\circ$ auf. Welche Wellenlänge hat die Strahlung?`, sym: '\\lambda', wert: l, einheit: 'pm', st: 1, fallen: [{ wert: l / 2, hinweis: 'Die Bedingung lautet $\\lambda = 2 d \\sin\\vartheta$.' }], weg: [`$\\lambda = 2 d \\sin\\vartheta = 2 \\cdot ${d}\\,\\text{pm} \\cdot \\sin ${th}^\\circ = ${tz(l, 1)}\\,\\text{pm}$`] }; },
        { frage: 'Wogegen wird der Glanzwinkel gemessen?', richtig: 'gegen die Netzebene', falsch: ['gegen das Lot auf der Ebene', 'gegen die Anode'] },
        { frage: 'Welchen Umweg nimmt der Strahl, der an der zweiten Netzebene reflektiert wird?', richtig: '$2 d \\sin\\vartheta$', falsch: ['$d \\sin\\vartheta$', '$2d$', '$2 d \\cos\\vartheta$'] },
        { frage: 'Warum eignen sich Kristalle als Gitter für Röntgenstrahlung?', richtig: 'Die Atomabstände sind ähnlich groß wie die Wellenlänge.', falsch: ['Kristalle sind durchsichtig.', 'Kristalle leiten den Strom und bremsen die Strahlung dadurch gleichmäßig.'] },
      ],
      mittel: [
        () => { const d = z.aus([201, 282]), l = z.aus([71.1, 154]), th = asin(l / (2 * d)); return { art: 'zahl', frage: `Strahlung mit ${de(l)} pm trifft auf einen Kristall mit $d = ${d}$ pm. Unter welchem Glanzwinkel liegt das Maximum erster Ordnung?`, sym: '\\vartheta', wert: th, einheit: '°', st: 2, fallen: [{ wert: asin(l / d), hinweis: 'Die 2 vor $d$ fehlt.' }], weg: [`$\\sin\\vartheta = \\frac{\\lambda}{2d} = \\frac{${tz(l)}}{${2 * d}} = ${tz(l / 2 / d, 4)}$`, `$\\vartheta = ${tz(th, 2)}^\\circ$`] }; },
        () => { const th = z.aus([7.2, 10.2, 14]), l = z.aus([71.1, 63.2]), d = l / (2 * sin(th)); return { art: 'zahl', frage: `Die Linie mit ${de(l)} pm erscheint in erster Ordnung bei ${de(th)}°. Wie groß ist der Netzebenenabstand?`, sym: 'd', wert: d, einheit: 'pm', st: 0, fallen: [{ wert: 2 * d, hinweis: '$d = \\frac{\\lambda}{2 \\sin\\vartheta}$.' }], weg: [`$d = \\frac{\\lambda}{2 \\sin\\vartheta} = \\frac{${tz(l)}\\,\\text{pm}}{2 \\cdot \\sin ${tz(th)}^\\circ} = ${tz(d, 0)}\\,\\text{pm}$`] }; },
        { frage: 'Bei $\\vartheta = 7^\\circ$ liegt das Maximum erster Ordnung. Wo liegt das zweiter Ordnung?', richtig: 'etwas über 14°', falsch: ['genau 14°', 'bei 3,5°', 'bei 49°'], erkl: 'Nicht der Winkel, sondern sein Sinus verdoppelt sich.' },
      ],
      schwer: [
        () => { const d = z.aus([201, 282]), l = z.aus([63.2, 71.1, 154]), n = Math.floor((2 * d) / l); return { art: 'zahl', frage: `Wie viele Ordnungen der Reflexion sind bei $\\lambda = ${tz(l)}$ pm und $d = ${d}$ pm höchstens möglich?`, sym: 'n_{max}', wert: n, einheit: '', tol: 0.01, st: 0, fallen: [{ wert: Math.floor(d / l), hinweis: 'Der größtmögliche Wert ist $\\sin\\vartheta = 1$, also $n \\lambda \\leq 2d$.' }], weg: ['$\\sin\\vartheta = \\frac{n \\lambda}{2d} \\leq 1$', `$n \\leq \\frac{2 \\cdot ${d}}{${tz(l)}} = ${tz((2 * d) / l, 2)}$, also $n_{max} = ${n}$`] }; },
        () => { const th = z.schritt(9, 11, 0.5), d = 201; const s = +(2 * d * sin(th)).toFixed(1); return { art: 'zahl', frage: `Eine Linie erscheint an Lithiumfluorid ($d = 201$ pm) in erster Ordnung bei ${de(th)}°. Welche Photonenenergie in keV hat sie?`, sym: 'E', wert: HC / s, einheit: 'keV', st: 2, fallen: [{ wert: HC / (s / 2), hinweis: 'Die Wellenlänge ist $2 d \\sin\\vartheta$.' }], weg: [`$\\lambda = 2 d \\sin\\vartheta = ${tz(s, 1)}\\,\\text{pm}$`, `$E = \\frac{1240\\,\\text{keV·pm}}{${tz(s, 1)}\\,\\text{pm}} = ${tz(HC / s, 2)}\\,\\text{keV}$`] }; },
        { art: 'offen', frage: 'Leite die Bragg-Bedingung her.', muster: 'Der an der unteren Ebene reflektierte Strahl läuft zusätzlich zweimal die Strecke d·sin ϑ, je einmal vor und nach der Reflexion. Der Gangunterschied ist 2 d sin ϑ. Konstruktive Interferenz gibt es, wenn er n·λ ist.', punkte: ['zwei Teilstrecken d sin ϑ', 'Gangunterschied 2 d sin ϑ', 'Bedingung für Verstärkung nλ'] },
        { frage: 'Eine Messung zeigt Maxima bei 7,2°, 8,1°, 14,6° und 16,4°. Wie deutest du das?', richtig: 'zwei Linien, jeweils in erster und zweiter Ordnung', falsch: ['vier verschiedene Linien', 'eine Linie in vier Ordnungen'], erkl: 'Die Sinuswerte von 14,6° und 16,4° sind etwa doppelt so groß wie die von 7,2° und 8,1°.' },
        { frage: 'Die Spannung sinkt so weit, dass $\\lambda_{min}$ größer als $2d$ wird. Was zeigt das Drehkristallverfahren?', richtig: 'gar keine Reflexion', falsch: ['nur die erste Ordnung', 'alle Ordnungen bei kleineren Winkeln'] },
      ] },
  ],
  quellen: [{ titel: 'CAMD (LSU): Energien der Röntgenlinien', url: 'https://ccell.lsu.edu/camd/files/X-Ray_Emission_Line_Energies_Chart_ByElement.pdf' }],
};
