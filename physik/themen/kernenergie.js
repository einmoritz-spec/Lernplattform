import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const f = (frage, richtig, falsch, erkl) => ({ frage, richtig, falsch: falsch.map((x) => x[0]), warum: Object.fromEntries(falsch.filter((x) => x[1])), ...(erkl ? { erkl } : {}) });
const svg = (b, h, inhalt) => `<svg viewBox="0 0 ${b} ${h}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="var(--text)">${inhalt}</svg>`;
const t = (x, y, s, a = 'middle', extra = '') => `<text x="${x}" y="${y}" text-anchor="${a}" ${extra}>${s}</text>`;
// Bindungsenergie je Nukleon in MeV über der Massenzahl
const BE = [[2, 1.11], [3, 2.8], [4, 7.07], [6, 5.33], [7, 5.61], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [28, 8.45], [40, 8.55], [56, 8.79], [62, 8.79], [90, 8.71], [120, 8.5], [144, 8.27], [170, 8.1], [200, 7.91], [235, 7.59], [238, 7.57]];
const bx = (A) => 40 + (A / 250) * 305, by = (E) => 210 - (E / 10) * 190;
const kurve = svg(360, 250,
  [0, 2, 4, 6, 8, 10].map((E) => `<line x1="40" y1="${by(E)}" x2="345" y2="${by(E)}" stroke="var(--linie-stark)" stroke-width="0.6"/>${t(34, by(E) + 4, E, 'end')}`).join('') +
  [0, 50, 100, 150, 200, 250].map((A) => t(bx(A), 228, A)).join('') +
  `<polyline fill="none" stroke="var(--z-blau)" stroke-width="2.5" points="${BE.map(([A, E]) => `${bx(A).toFixed(1)},${by(E).toFixed(1)}`).join(' ')}"/>` +
  [[2, 1.11], [4, 7.07], [56, 8.79], [235, 7.59]].map(([A, E]) => `<circle cx="${bx(A)}" cy="${by(E)}" r="3.5" fill="var(--z-rot)"/>`).join('') +
  t(bx(2) + 8, by(1.11) + 4, 'H-2', 'start') + t(bx(4) + 9, by(7.07) + 12, 'He-4', 'start') + t(bx(56), by(8.79) - 9, 'Fe-56') + t(bx(235), by(7.59) + 20, 'U-235') +
  `<path d="M ${bx(12)} 130 h 60" stroke="var(--z-orange)" stroke-width="2.5"/><path d="M ${bx(12) + 66} 130 l -10 -5 v 10 z" fill="var(--z-orange)"/>` + t(bx(12) + 30, 148, 'Fusion') +
  `<path d="M ${bx(232)} 130 h -60" stroke="var(--z-orange)" stroke-width="2.5"/><path d="M ${bx(232) - 66} 130 l 10 -5 v 10 z" fill="var(--z-orange)"/>` + t(bx(232) - 33, 148, 'Spaltung') +
  t(8, 12, 'Bindungsenergie je Nukleon in MeV', 'start') + t(345, 244, 'Massenzahl A', 'end'));
const kasten = (x, y, w, h, farbe) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${farbe}" stroke-width="2.5"/>`;
const pfeil = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)},${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text)" stroke-width="2"/><polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}"/>`; };
const kraftwerk = svg(360, 262,
  '<g font-size="12">' + [['Reaktor', 'Spaltung heizt', 'das Wasser', 10, 'var(--z-rot)'], ['Dampferzeuger', 'zweiter Kreis', 'verdampft', 132, 'var(--z-orange)'], ['Turbine', 'Dampf dreht', 'die Welle', 254, 'var(--z-blau)']].map(([n, a, b, x, fb]) => kasten(x, 20, 96, 78, fb) + t(x + 48, 40, n, 'middle', 'font-weight="700"') + t(x + 48, 64, a) + t(x + 48, 82, b)).join('') +
  [['Generator', 'liefert Strom', 254, 'var(--z-violett)'], ['Kondensator', 'Dampf wird Wasser', 120, 'var(--z-tuerkis)']].map(([n, a, x, fb]) => kasten(x, 140, x === 254 ? 96 : 120, 56, fb) + t(x + (x === 254 ? 48 : 60), 162, n, 'middle', 'font-weight="700"') + t(x + (x === 254 ? 48 : 60), 182, a)).join('') +
  pfeil(106, 59, 132, 59) + pfeil(228, 59, 254, 59) + pfeil(302, 98, 302, 140) + pfeil(262, 98, 215, 140) + pfeil(180, 140, 180, 98) +
  pfeil(180, 196, 180, 232) + t(180, 250, 'Kühlturm oder Fluss nimmt Abwärme auf') + '</g>');

export default {
  einstieg: 'Ein Fingerhut voll Uran kann so viel Energie liefern wie mehrere Tonnen Kohle. Woher kommt diese Energie, und was bleibt danach übrig?',
  abschnitte: [
    { titel: 'Kernspaltung und Kettenreaktion', teile: [
      'Trifft ein langsames Neutron auf einen Kern von Uran-235, nimmt der Kern es auf, gerät in Schwingung und zerreißt in zwei mittelschwere Kerne. Das heißt **Kernspaltung**. Dabei werden zwei oder drei neue Neutronen und viel Energie frei.',
      { art: 'formel', tex: '{}^{235}_{92}\\text{U} + {}^{1}_{0}\\text{n} \\rightarrow {}^{144}_{56}\\text{Ba} + {}^{89}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n}', groessen: [], text: 'Ein Beispiel von vielen möglichen Spaltungen. Die Summe der Massenzahlen und die Summe der Ladungszahlen sind links und rechts gleich.' },
      'Die neuen Neutronen können weitere Kerne spalten. So entsteht eine **Kettenreaktion**. Der **Vermehrungsfaktor** $k$ gibt an, wie viele Spaltungen auf eine Spaltung im Mittel folgen.',
      { art: 'tabelle', kopf: ['Faktor', 'Zustand', 'Beispiel'], zeilen: [['$k < 1$', 'Die Reaktion erlischt.', 'Abschalten des Reaktors'], ['$k = 1$', 'gleichbleibend viele Spaltungen', 'Reaktor im Betrieb'], ['$k > 1$', 'lawinenartiges Anwachsen', 'Atombombe']] },
      { art: 'modul', laden: () => import('../module/kernenergie-kette.js'), titel: 'Kettenreaktion steuern', text: 'Schiebe die Regelstäbe hinein und heraus. Bei welcher Stellung bleibt die Zahl der Spaltungen gleich?' },
      'Für eine Kettenreaktion braucht man genug spaltbares Material, die **kritische Masse**, sonst verlassen zu viele Neutronen den Brennstoff. Natururan enthält nur 0,7 % Uran-235, der Rest ist vor allem Uran-238, das durch langsame Neutronen kaum gespalten wird. Für Kraftwerke reichert man auf etwa 3 bis 5 % an.',
    ] },
    { titel: 'Energie aus Masse', teile: [
      'Wiegt man alle Bruchstücke nach der Spaltung, fehlt ein kleines Stück Masse. Dieser **Massendefekt** $\\Delta m$ wurde in Energie umgewandelt.',
      { art: 'formel', tex: 'E = \\Delta m \\cdot c^2', groessen: [['E', 'frei werdende Energie', 'J'], ['\\Delta m', 'Verringerung der Masse', 'kg'], ['c', 'Lichtgeschwindigkeit, 2,998 · 10⁸', 'm/s']], text: 'In der Kernphysik rechnet man oft mit der atomaren Masseneinheit: $1\\,\\text{u} = 1{,}6605 \\cdot 10^{-27}\\,\\text{kg}$ entspricht $931{,}5\\,\\text{MeV}$. Dabei ist $1\\,\\text{MeV} = 1{,}602 \\cdot 10^{-13}\\,\\text{J}$.' },
      'Bei einer Uranspaltung sind es rund 200 MeV. Bei der Verbrennung eines Kohlenstoffatoms werden nur etwa 4 eV frei, also 50 millionenmal weniger.',
      'Warum lohnt sich Spaltung bei schweren und Fusion bei leichten Kernen? Die **Bindungsenergie je Nukleon** sagt, wie fest ein Kernteilchen im Mittel gebunden ist. Sie ist bei Eisen und Nickel am größten. Energie wird frei, wenn Kerne entstehen, die fester gebunden sind als die Ausgangskerne.',
      { art: 'bild', svg: kurve, alt: 'Kurve der Bindungsenergie je Nukleon: steiler Anstieg bei leichten Kernen, Maximum bei Eisen, langsamer Abfall bis Uran.', unterschrift: 'Von beiden Enden her führt der Weg nach oben zu fester gebundenen Kernen.' },
    ] },
    { titel: 'Das Kernkraftwerk', teile: [
      'Im Reaktor liegt der Brennstoff in vielen dünnen Stäben. Drei Dinge halten die Reaktion in Gang und unter Kontrolle:',
      { art: 'liste', punkte: ['**Moderator** (meist Wasser): bremst die schnellen Neutronen durch Stöße, denn langsame spalten Uran-235 viel eher.', '**Regelstäbe** (zum Beispiel mit Bor oder Cadmium): fangen Neutronen ein. Tiefer hinein heißt weniger Spaltungen.', '**Kühlmittel** (meist dasselbe Wasser): führt die Wärme ab.'] },
      { art: 'bild', svg: kraftwerk, alt: 'Schema: Reaktor, Dampferzeuger, Turbine, Generator, Kondensator und Kühlung.', unterschrift: 'Schema eines Druckwasserreaktors. Der erste Wasserkreis bleibt vom Dampf der Turbine getrennt.' },
      'Ab der Turbine arbeitet ein Kernkraftwerk wie ein Kohlekraftwerk. Nur etwa ein Drittel der Wärme wird zu elektrischer Energie. Auch nach dem Abschalten heizen die zerfallenden Spaltprodukte weiter. Fällt dann die Kühlung aus, kann der Kern schmelzen, wie 2011 in Fukushima. 1986 geriet in Tschernobyl die Kettenreaktion selbst außer Kontrolle.',
      { art: 'bild', src: 'bilder/kernenergie.webp', breit: 310, alt: 'Reaktorkern tief unter Wasser, umgeben von intensivem blauem Leuchten.',
        unterschrift: 'Forschungsreaktor ATR in den USA: Das blaue Tscherenkow-Licht entsteht, weil geladene Teilchen im Wasser schneller sind als das Licht in Wasser.',
        quelle: { titel: 'Advanced Test Reactor', urheber: 'Argonne National Laboratory', lizenz: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Advanced_Test_Reactor.jpg', aenderung: 'verkleinert' } },
    ] },
    { titel: 'Endlagerung und Bewertung', teile: [
      'Die Spaltprodukte und das im Reaktor entstehende Plutonium strahlen noch sehr lange. Plutonium-239 hat eine Halbwertszeit von 24 000 Jahren. In Deutschland fallen rund 27 000 m³ **hochradioaktive Abfälle** an. Gesucht wird ein **Endlager** tief im Gestein (Granit, Ton oder Salz), das sie für eine Million Jahre sicher einschließt. Im Herbst 2026 waren noch weniger als 5 % der Landesfläche im Verfahren. Die Entscheidung für einen Standort wird erst gegen Mitte des Jahrhunderts erwartet.',
      { art: 'tabelle', titel: 'Argumente zur Kernenergie', kopf: ['spricht dafür', 'spricht dagegen'], zeilen: [['im Betrieb kein CO₂, über den ganzen Lebensweg sehr wenig', 'radioaktive Abfälle für sehr lange Zeit'], ['wenig Brennstoff, wetterunabhängig', 'seltene, aber sehr folgenschwere Unfälle'], ['wenig Fläche je erzeugte Energie', 'Neubauten teuer und langwierig'], ['', 'Uran ist begrenzt, Missbrauch für Waffen möglich']] },
      'In Deutschland gingen die letzten drei Kernkraftwerke im April 2023 vom Netz. Weltweit lieferte Kernenergie 2025 rund 9 % des Stroms.',
    ] },
    { titel: 'Kernfusion', teile: [
      'Bei der **Kernfusion** verschmelzen leichte Kerne zu einem schwereren. Die Sonne wandelt in mehreren Schritten Wasserstoff in Helium um und verliert dabei in jeder Sekunde gut 4 Millionen Tonnen Masse.',
      { art: 'formel', tex: '{}^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\rightarrow {}^{4}_{2}\\text{He} + {}^{1}_{0}\\text{n}', groessen: [], text: 'Deuterium und Tritium, die Reaktion für Fusionskraftwerke. Frei werden 17,6 MeV.' },
      'Die Kerne sind positiv geladen und stoßen sich ab. Erst bei sehr hoher Temperatur, in Anlagen über 100 Millionen Grad, sind sie schnell genug, um sich so nah zu kommen, dass die **Kernkraft** sie zusammenhält. Das heiße Gas, ein **Plasma**, wird mit starken Magnetfeldern von den Wänden ferngehalten. Ein Fusionskraftwerk, das Strom liefert, gibt es noch nicht.',
      'Fusion erzeugt keine langlebigen Spaltprodukte und kann nicht durchgehen. Tritium ist aber radioaktiv, und die Neutronen machen die Wände radioaktiv.',
    ] },
  ],
  versuche: [
    { titel: 'Kettenreaktion mit Dominosteinen', frage: 'Was unterscheidet eine gesteuerte von einer ungebremsten Kettenreaktion?',
      material: ['etwa 30 Dominosteine', 'ebener Tisch', 'Lineal', 'Stoppuhr oder Handy mit Zeitlupe'],
      schritte: ['Stelle die Steine in einer einzigen Reihe auf und stoße den ersten an.', 'Stelle sie neu so auf, dass jeder Stein zwei weitere umwirft: 1, 2, 4, 8 Steine in Reihen hintereinander.', 'Stoße wieder den ersten an und vergleiche.', 'Halte beim zweiten Aufbau nach der zweiten Reihe das Lineal so dazwischen, dass nur ein Teil weiterfallen kann.'],
      beobachtung: 'In der einfachen Reihe fällt ein Stein nach dem anderen. Im verzweigten Aufbau fallen immer mehr gleichzeitig. Mit dem Lineal fallen dahinter deutlich weniger Steine. Oft muss man den Aufbau mehrmals versuchen, weil nicht jeder Stein zwei Nachfolger trifft.',
      auswertung: ['Die einfache Reihe entspricht $k = 1$, der verzweigte Aufbau $k$ nahe 2. Das Lineal wirkt wie ein Regelstab: Es fängt einen Teil der Stöße ab. Anders als beim Uran muss man die Steine neu aufstellen, ein gespaltener Kern spaltet nicht noch einmal.'] },
  ],
  merken: [
    { titel: 'Spaltung', text: 'Ein Neutron spaltet einen schweren Kern in zwei mittelschwere. Es entstehen neue Neutronen und viel Energie.' },
    { titel: 'Kettenreaktion', text: 'Im Kraftwerk ist der Vermehrungsfaktor $k = 1$. Regelstäbe fangen Neutronen, der Moderator bremst sie.' },
    { titel: 'Masse und Energie', text: 'Die frei werdende Energie entspricht dem Massendefekt: $E = \\Delta m \\cdot c^2$.' },
    { titel: 'Fusion', text: 'Leichte Kerne verschmelzen bei extrem hoher Temperatur. So erzeugt die Sonne ihre Energie.' },
    { titel: 'Endlager', text: 'Hochradioaktive Abfälle müssen sehr lange sicher eingeschlossen werden. Ein Standort in Deutschland ist noch nicht gefunden.' },
  ],
  uebungen: [
    { id: 'reaktor', titel: 'Spaltung, Fusion, Kraftwerk', text: 'Vorgänge verstehen und bewerten',
      leicht: [
        f('Was passiert bei der Kernspaltung?', 'Ein schwerer Kern zerfällt in zwei mittlere', [['Zwei leichte Kerne verschmelzen zu einem', 'Das ist die Kernfusion.'], ['Ein Atom gibt seine Elektronen ab', 'Das ist Ionisation und betrifft nur die Hülle.'], ['Ein Kern verbrennt mit Sauerstoff', 'Verbrennung ist eine chemische Reaktion.']]),
        { art: 'zuordnen', frage: 'Welches Teil hat welche Aufgabe?', paare: [['Moderator', 'bremst Neutronen'], ['Regelstäbe', 'fangen Neutronen ein'], ['Kühlmittel', 'führt Wärme ab'], ['Turbine', 'wird vom Dampf gedreht']] },
        { art: 'reihenfolge', frage: 'Ordne die Vorgänge im Kraftwerk.', folge: ['Kerne werden gespalten.', 'Wasser wird heiß.', 'Dampf entsteht.', 'Die Turbine dreht sich.', 'Der Generator liefert Spannung.'] },
        { art: 'sortieren', frage: 'Spaltung oder Fusion?', gruppen: { Spaltung: ['Kernkraftwerk', 'Uran-235', 'Kettenreaktion durch Neutronen'], Fusion: ['Energiequelle der Sonne', 'Deuterium und Tritium', 'Temperaturen über 100 Millionen Grad'] } },
        f('Was bedeutet ein Vermehrungsfaktor k = 1?', 'Die Zahl der Spaltungen bleibt gleich', [['Es findet nur eine einzige Spaltung statt', 'k gibt an, wie viele Spaltungen auf eine folgen.'], ['Die Zahl der Spaltungen wächst stetig', 'Dafür muss k größer als 1 sein.'], ['Die Kettenreaktion kommt zum Erliegen', 'Dafür muss k kleiner als 1 sein.']]),
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Bei der Spaltung eines Urankerns werden {Neutronen} frei, die weitere Kerne spalten. Das ist eine {Kettenreaktion}. Die fehlende Masse heißt {Massendefekt}.', dazu: ['Elektronen', 'Halbwertszeit'] },
      ],
      mittel: [
        f('Warum braucht ein Reaktor mit Uran-235 einen Moderator?', 'Langsame Neutronen spalten viel häufiger', [['Er fängt die überzähligen Neutronen ein', 'Das ist die Aufgabe der Regelstäbe.'], ['Er macht die Neutronen schneller', 'Er bremst sie.'], ['Er hält die Strahlung im Reaktor fest', 'Dafür gibt es Abschirmungen.']]),
        f('Die Regelstäbe werden tiefer in den Reaktor geschoben. Was folgt?', 'Weniger Spaltungen je Sekunde', [['Mehr Spaltungen je Sekunde', 'Die Stäbe nehmen Neutronen weg.'], ['Schnellere Neutronen', 'Die Geschwindigkeit ändert der Moderator.'], ['Kürzere Halbwertszeiten', 'Halbwertszeiten lassen sich so nicht ändern.']]),
        f('Welche Gleichung beschreibt eine mögliche Spaltung? U-235 + n → …', 'Xe-140 + Sr-94 + 2 n', [['Xe-140 + Sr-94 + 3 n', 'Zähle die Massenzahlen: links 236.'], ['Xe-140 + Sr-96 + 2 n', 'Die Massenzahlen ergeben rechts 238.'], ['Xe-140 + Sr-94', 'Zwei Nukleonen fehlen.']], 'Massenzahlen: 140 + 94 + 2 = 236. Ladungszahlen: 54 + 38 = 92.'),
        f('Warum reichert man Uran für Kraftwerke an?', 'Natururan hat zu wenig Uran-235', [['Uran-238 ist zu stark radioaktiv', 'Uran-238 zerfällt sehr langsam.'], ['Angereichertes Uran ist leichter zu kühlen', 'Die Kühlung hängt davon nicht ab.'], ['Uran-235 liefert Neutronen ohne Spaltung', 'Entscheidend ist der Anteil spaltbarer Kerne.']]),
        f('Warum braucht die Fusion so hohe Temperaturen?', 'Die positiven Kerne stoßen sich ab', [['Die Kerne müssen zuerst schmelzen', 'Atomkerne haben keinen Schmelzpunkt in diesem Sinn.'], ['Die Neutronen müssen abgebremst werden', 'Hohe Temperatur bedeutet schnelle Teilchen.'], ['Die Elektronen halten die Kerne fest', 'Im Plasma sind die Elektronen längst abgetrennt.']]),
        f('Wann wird bei einer Kernumwandlung Energie frei?', 'wenn die Gesamtmasse dabei abnimmt', [['wenn die Gesamtmasse dabei zunimmt', 'Dann müsste man Energie zuführen.'], ['wenn die Zahl der Nukleonen abnimmt', 'Die Zahl der Nukleonen bleibt gleich.'], ['immer, wenn ein Kern sich teilt', 'Bei leichten Kernen kostet die Teilung Energie.']]),
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre mit der Kurve der Bindungsenergie, warum sowohl Spaltung als auch Fusion Energie liefern können.', muster: 'Die Bindungsenergie je Nukleon hat bei Eisen ein Maximum. Sehr schwere Kerne und sehr leichte Kerne sind weniger fest gebunden. Spaltet man schwere oder verschmilzt man leichte Kerne, entstehen fester gebundene Kerne. Die Gesamtmasse wird kleiner, der Unterschied wird als Energie frei.', punkte: ['Maximum bei Eisen', 'schwere und leichte Kerne schwächer gebunden', 'Produkte fester gebunden, Masse kleiner'] },
        { art: 'offen', frage: 'Warum kann ein abgeschalteter Reaktor noch überhitzen?', muster: 'Die Kettenreaktion ist beendet, aber die Spaltprodukte im Brennstoff sind radioaktiv und zerfallen weiter. Dabei wird Wärme frei. Ohne Kühlung steigt die Temperatur, bis Brennstäbe schmelzen können.', punkte: ['Kettenreaktion gestoppt', 'Spaltprodukte zerfallen weiter', 'Nachwärme braucht Kühlung'] },
        { art: 'offen', frage: 'Soll Deutschland neue Kernkraftwerke bauen? Nimm Stellung und wäge mindestens je zwei Argumente ab.', muster: 'Dafür: sehr wenig CO₂, wetterunabhängig, wenig Fläche. Dagegen: Abfälle ohne fertiges Endlager, Unfallrisiko, hohe Kosten und lange Bauzeit, begrenztes Uran. Ein begründetes Urteil gewichtet diese Punkte, beide Ergebnisse sind möglich.', punkte: ['zwei Argumente dafür', 'zwei Argumente dagegen', 'Gewichtung und eigenes Urteil'], zeilen: 6 },
        { art: 'offen', frage: 'Warum muss ein Endlager viel länger sicher sein als ein menschliches Leben oder ein Staat besteht? Nutze die Halbwertszeit von Plutonium-239.', muster: 'Plutonium-239 hat eine Halbwertszeit von 24 000 Jahren. Selbst nach 240 000 Jahren, zehn Halbwertszeiten, ist noch etwa ein Tausendstel vorhanden. Deshalb braucht man ein Gestein, das ohne Wartung über sehr lange Zeit dicht bleibt.', punkte: ['lange Halbwertszeit', 'viele Halbwertszeiten nötig', 'geologisch stabil, ohne Wartung'] },
        f('Ein Reaktorblock läuft gleichmäßig. Was weißt du über die 2 bis 3 Neutronen je Spaltung?', 'Im Mittel löst genau eines die nächste aus', [['Alle lösen neue Spaltungen aus', 'Dann würde die Leistung lawinenartig wachsen.'], ['Keines löst eine neue Spaltung aus', 'Dann würde die Reaktion erlöschen.'], ['Sie werden alle vom Moderator verschluckt', 'Der Moderator soll bremsen, nicht fangen.']], 'Die übrigen werden eingefangen oder verlassen den Reaktorkern.'),
        f('Wasser verdampft aus einem Reaktor mit Wassermoderator. Was passiert mit der Kettenreaktion?', 'Sie wird schwächer, weil das Bremsen fehlt', [['Sie wird stärker, weil nichts mehr bremst', 'Ohne Abbremsen spalten die Neutronen Uran-235 viel seltener.'], ['Sie bleibt gleich, nur die Kühlung fehlt', 'Das Wasser ist auch Moderator.'], ['Sie läuft dann mit Uran-238 gleich weiter', 'Dafür reicht es nicht.']], 'Die Nachwärme bleibt trotzdem und muss abgeführt werden.'),
      ] },
    { id: 'energie', titel: 'Massendefekt berechnen', text: 'Energie aus Masse und Spaltungen',
      leicht: [
        () => { const dm = z.schritt(0.01, 0.25, 0.001); return { art: 'zahl', frage: `Bei einer Kernreaktion nimmt die Masse um ${de(dm)} u ab. Wie viel Energie in MeV wird frei? (1 u entspricht 931,5 MeV)`, sym: 'E', wert: dm * 931.5, einheit: 'MeV', st: 1, fallen: [{ wert: dm / 931.5, hinweis: 'Mit 931,5 MeV wird multipliziert.' }], weg: [`$E = ${tz(dm)} \\cdot 931{,}5\\,\\text{MeV} = ${tz(dm * 931.5, 1)}\\,\\text{MeV}$`] }; },
        () => { const m = z.aus([1, 2, 3, 4, 5, 8]); return { art: 'zahl', frage: `Welche Energie in TJ (1 TJ = 10¹² J) entspricht einer Masse von ${m} g? Rechne mit c = 3·10⁸ m/s.`, gegeben: [['\\Delta m', `${m} g`], ['c', '3·10⁸ m/s']], sym: 'E', wert: 90 * m, einheit: 'TJ', fallen: [{ wert: 90000 * m, hinweis: 'Die Masse muss in kg eingesetzt werden.' }, { wert: 3e-7 * m, hinweis: 'c wird quadriert.' }], weg: [`$\\Delta m = ${tz(m / 1000)}\\,\\text{kg}$`, `$E = \\Delta m \\cdot c^2 = ${tz(m / 1000)}\\,\\text{kg} \\cdot 9 \\cdot 10^{16}\\,\\tfrac{\\text{m}^2}{\\text{s}^2} = ${90 * m} \\cdot 10^{12}\\,\\text{J}$`] }; },
      ],
      mittel: [
        () => { const E = z.aus([45, 90, 180, 270, 450]); return { art: 'zahl', frage: `Ein Vorgang setzt ${E} TJ frei (1 TJ = 10¹² J). Um wie viel Gramm nimmt die Masse ab? Rechne mit c = 3·10⁸ m/s.`, sym: '\\Delta m', wert: E / 90, einheit: 'g', fallen: [{ wert: E / 90000, hinweis: 'Das ist der Wert in kg. Gefragt ist g.' }], weg: [`$\\Delta m = \\frac{E}{c^2} = \\frac{${E} \\cdot 10^{12}\\,\\text{J}}{9 \\cdot 10^{16}\\,\\text{m}^2/\\text{s}^2} = ${tz(E / 90000, 4)}\\,\\text{kg} = ${tz(E / 90)}\\,\\text{g}$`] }; },
        { art: 'zahl', frage: 'Deuterium (2,0141 u) und Tritium (3,0160 u) verschmelzen zu Helium-4 (4,0026 u) und einem Neutron (1,0087 u). Wie groß ist der Massendefekt in u?', sym: '\\Delta m', wert: 0.0188, einheit: 'u', tol: 0.01, st: 4, weg: ['Vorher: $2{,}0141\\,\\text{u} + 3{,}0160\\,\\text{u} = 5{,}0301\\,\\text{u}$', 'Nachher: $4{,}0026\\,\\text{u} + 1{,}0087\\,\\text{u} = 5{,}0113\\,\\text{u}$', '$\\Delta m = 0{,}0188\\,\\text{u}$, das sind etwa 17,5 MeV.'] },
      ],
      schwer: [
        () => { const P = z.aus([800, 1000, 1200, 1400]); const Q = 3 * P * 86400 / 1e6, dm = Q * 1e12 / 9e16 * 1000; return { art: 'zahl', frage: `Ein Kraftwerksblock gibt ${P} MW elektrische Leistung ab, der Wirkungsgrad ist ein Drittel. Um wie viel Gramm nimmt die Masse des Brennstoffs an einem Tag ab? Rechne mit c = 3·10⁸ m/s.`, sym: '\\Delta m', wert: dm, einheit: 'g', st: 2, fallen: [{ wert: dm / 3, hinweis: 'Die Kernreaktionen müssen die dreifache elektrische Leistung als Wärme liefern.' }, { wert: dm / 1000, hinweis: 'Das ist der Wert in kg.' }], weg: [`Wärmeleistung: $3 \\cdot ${P}\\,\\text{MW} = ${3 * P}\\,\\text{MW}$`, `$E = P \\cdot t = ${3 * P} \\cdot 10^6\\,\\text{W} \\cdot 86\\,400\\,\\text{s} = ${tz(Q, 1)} \\cdot 10^{12}\\,\\text{J}$`, `$\\Delta m = \\frac{E}{c^2} = ${tz(dm / 1000, 6)}\\,\\text{kg} = ${tz(dm, 2)}\\,\\text{g}$`] }; },
        () => { const m = z.aus([1, 2, 5, 10]); const E = m / 235 * 6.022e23 * 200 * 1.602e-13 / 1e9; return { art: 'zahl', frage: `In ${m} g Uran-235 werden alle Kerne gespalten, je Spaltung 200 MeV. 235 g enthalten 6,022·10²³ Atome. Wie viel Energie wird frei, in GJ (1 GJ = 10⁹ J)? 1 MeV = 1,602·10⁻¹³ J.`, sym: 'E', wert: E, einheit: 'GJ', st: 0, tol: 0.02, fallen: [{ wert: E * 235, hinweis: 'Teile zuerst durch 235 g, um die Zahl der Atome zu bekommen.' }], weg: [`Atome: $N = \\frac{${m}}{235} \\cdot 6{,}022 \\cdot 10^{23} = ${tz(m / 235 * 6.022, 4)} \\cdot 10^{23}$`, `$E = N \\cdot 200\\,\\text{MeV} \\cdot 1{,}602 \\cdot 10^{-13}\\,\\tfrac{\\text{J}}{\\text{MeV}} \\approx ${tz(E, 0)}\\,\\text{GJ}$`] }; },
        { art: 'zahl', frage: '1 g Uran-235 liefert bei vollständiger Spaltung etwa 82 GJ, 1 kg Steinkohle beim Verbrennen etwa 30 MJ. Wie viele Tonnen Kohle entsprechen 1 g Uran-235?', sym: 'm', wert: 2.73, einheit: 't', tol: 0.02, st: 2, fallen: [{ wert: 2733, hinweis: 'Das sind Kilogramm. Gefragt sind Tonnen.' }], weg: ['$m = \\frac{82\\,000\\,\\text{MJ}}{30\\,\\text{MJ/kg}} \\approx 2730\\,\\text{kg} = 2{,}73\\,\\text{t}$'] },
      ] },
  ],
  quellen: [
    { titel: 'Bundesgesellschaft für Endlagerung', url: 'https://www.bge.de' },
    { titel: 'Zwischenstand der Endlagersuche, Oktober 2026 (evangelisch.de)', url: 'https://www.evangelisch.de/inhalte/260393/27-10-2026/atommuell-kommission-schliesst-weitere-flaechen-fuer-endlagerung-aus' },
    { titel: 'World Nuclear Association: Anteil am Strom', url: 'https://world-nuclear.org/information-library/charts/nuclear-share-of-electricity' },
  ],
};
