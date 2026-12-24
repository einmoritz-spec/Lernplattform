// Trainer: Kreis – Umfang, Fläche, Kreisausschnitt, Kreisring

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { teilAufgabe } from '../potenzen/gemeinsam.js';
import { teil, nt, nk } from '../koerper/teil.js';
import * as B from './bilder.js';

export const titel = 'Kreis';
export const stufen = ['leicht', 'mittel', 'schwer'];

const P = Math.PI;
const U = (o) => teil({ sym: 'u', einheit: 'cm', ...o });
const A = (o) => teil({ sym: 'A', einheit: 'cm^2', ...o });
const R = (o) => teil({ sym: 'r', einheit: 'cm', ...o });
const rBild = (r, e = 'cm') => B.kreisRadius({ r: `r = ${nk(r)} ${e}`, label: `Kreis mit Radius ${r} ${e}` });
const dBild = (d, e = 'cm') => B.kreisRadius({ d: `d = ${nk(d)} ${e}`, label: `Kreis mit Durchmesser ${d} ${e}` });
const nurDurchmesser = 'Achte auf den Radius: Er ist der halbe Durchmesser.';

const GRUND = {
  leicht: [
    () => { const r = zufall(2, 10); return U({ titel: 'Umfang', frage: `Ein Kreis hat den Radius ${r} cm. Wie lang ist sein Umfang?`, bild: rBild(r), soll: 2 * P * r, weg: `2\\pi \\cdot ${r}`, tipps: ['\\(u = 2\\pi r\\)'], falsch: [[P * r * r, 'Das ist die Fläche. Umfang: \\(2\\pi r\\).']] }); },
    () => { const r = zufall(2, 10); return A({ titel: 'Fläche', frage: `Ein Kreis hat den Radius ${r} cm. Wie groß ist sein Flächeninhalt?`, bild: rBild(r), soll: P * r * r, weg: `\\pi \\cdot ${r}^2`, tipps: ['\\(A = \\pi r^2\\)'], falsch: [[2 * P * r, 'Das ist der Umfang. Fläche: \\(\\pi r^2\\).']] }); },
    () => { const d = zufall(3, 20); return U({ titel: 'Umfang aus dem Durchmesser', frage: `Ein Kreis hat den Durchmesser ${d} cm. Wie lang ist sein Umfang?`, bild: dBild(d), soll: P * d, weg: `\\pi \\cdot ${d}`, tipps: ['\\(u = \\pi d\\)'], falsch: [[2 * P * d, '\\(u = 2\\pi r = \\pi d\\). Mit \\(d\\) brauchst du die 2 nicht.']] }); },
  ],
  mittel: [
    () => { const d = 2 * zufall(2, 12); return A({ titel: 'Fläche aus dem Durchmesser', frage: `Ein runder Tisch hat den Durchmesser ${d} dm. Wie groß ist die Tischplatte?`, bild: dBild(d, 'dm'), einheit: 'dm^2', soll: P * (d / 2) ** 2, weg: `\\pi \\cdot ${d / 2}^2`, tipps: ['Bestimme erst den Radius: \\(r = \\frac d2\\).', '\\(A = \\pi r^2\\)'], falsch: [[P * d * d, nurDurchmesser]] }); },
    () => { const u = zufall(20, 90); return R({ titel: 'Radius aus dem Umfang', frage: `Ein Kreis hat den Umfang ${u} cm. Wie groß ist sein Radius?`, soll: u / (2 * P), weg: `\\frac{${u}}{2\\pi}`, tipps: ['\\(u = 2\\pi r\\) nach \\(r\\) umstellen.'], falsch: [[u / P, 'Das ist der Durchmesser.']] }); },
    () => { const F = zufall(30, 300); return R({ titel: 'Radius aus der Fläche', frage: `Ein Kreis hat den Flächeninhalt ${F} cm². Wie groß ist sein Radius?`, soll: Math.sqrt(F / P), weg: `\\sqrt{\\frac{${F}}{\\pi}}`, tipps: ['\\(A = \\pi r^2\\) nach \\(r^2\\) umstellen.', 'Teile durch \\(\\pi\\) und ziehe dann die Wurzel.'], falsch: [[F / P, 'Das ist \\(r^2\\). Ziehe noch die Wurzel.']] }); },
  ],
  schwer: [
    () => { const u = zufall(25, 90), r = u / (2 * P); return A({ titel: 'Fläche aus dem Umfang', frage: `Ein kreisrundes Beet hat den Umfang ${u} m. Wie groß ist seine Fläche?`, einheit: 'm^2', soll: P * r * r, weg: `\\pi \\cdot \\left(\\frac{${u}}{2\\pi}\\right)^2`, tipps: ['Berechne zuerst den Radius aus dem Umfang.', '\\(r = \\frac{u}{2\\pi}\\), dann \\(A = \\pi r^2\\).'] }); },
    () => { const a = zufall(4, 15); return R({ titel: 'Flächengleich', frage: `Ein Kreis soll genauso groß sein wie ein Quadrat mit der Seitenlänge ${a} cm. Welchen Radius braucht er?`, soll: a / Math.sqrt(P), weg: `\\sqrt{\\frac{${a}^2}{\\pi}}`, tipps: ['Setze \\(\\pi r^2 = a^2\\).', 'Löse nach \\(r\\) auf.'], falsch: [[a / 2, 'Das ist der Inkreis. Er ist kleiner als das Quadrat.'], [(a * a) / P, 'Das ist \\(r^2\\). Ziehe noch die Wurzel.']] }); },
    () => { const a = 2 * zufall(5, 20), L = 4 * a, diff = (L * L) / (4 * P) - a * a; return A({ titel: 'Zaun', frage: `Mit ${L} m Zaun kann man ein Quadrat oder einen Kreis einzäunen. Um wie viel ist die Kreisfläche größer als die Quadratfläche?`, sym: '\\Delta A', einheit: 'm^2', soll: diff, weg: `\\pi \\cdot \\left(\\frac{${L}}{2\\pi}\\right)^2 - ${a}^2`, tipps: ['Das Quadrat hat die Seite \\(u : 4\\).', 'Der Kreis hat den Radius \\(\\frac{u}{2\\pi}\\).'] }); },
    () => { const k = wahl([2, 3, 4, 5]); return teil({ titel: 'Radius vervielfachen', frage: `Der Radius eines Kreises wird mit ${k} multipliziert. Mit welchem Faktor wächst die Fläche?`, sym: 'k', soll: k * k, weg: `${k}^2`, tipps: ['Probiere es mit \\(r = 1\\).', '\\(\\pi (kr)^2 = k^2 \\cdot \\pi r^2\\)'], falsch: [[k, 'Der Radius geht quadratisch in die Fläche ein.']] }); },
  ],
};

const TEILE = {
  leicht: [
    () => { const r = 2 * zufall(2, 8); return A({ titel: 'Halbkreis', frage: `Wie groß ist die Fläche eines Halbkreises mit Radius ${r} cm?`, bild: B.halbkreis({ tr: `r = ${r} cm`, label: `Halbkreis mit Radius ${r} cm` }), soll: (P * r * r) / 2, weg: `\\tfrac12 \\pi \\cdot ${r}^2`, tipps: ['Die Hälfte der Kreisfläche.'], falsch: [[P * r * r, 'Das ist der ganze Kreis.']] }); },
    () => { const r = 2 * zufall(2, 8), t = wahl([['Viertel', 90, 4], ['Sechstel', 60, 6], ['Drittel', 120, 3]]); return teil({ titel: `${t[0]}kreis: Bogen`, frage: `Wie lang ist der Bogen eines ${t[0]}kreises (Winkel ${t[1]}°) mit Radius ${r} cm?`, bild: B.sektor({ al: t[1], r: `r = ${r} cm`, w: `${t[1]}°`, b: 'b', label: `Kreisausschnitt mit Winkel ${t[1]} Grad und Radius ${r} cm` }), sym: 'b', einheit: 'cm', soll: (2 * P * r) / t[2], weg: `\\frac{2\\pi \\cdot ${r}}{${t[2]}}`, tipps: [`Der Bogen ist ein ${t[0]} des Umfangs.`], falsch: [[(P * r * r) / t[2], 'Das ist die Fläche des Ausschnitts.']] }); },
    () => { const ri = zufall(2, 6), ra = ri + zufall(1, 4); return A({ titel: 'Kreisring', frage: `Ein Kreisring hat den Außenradius ${ra} cm und den Innenradius ${ri} cm. Wie groß ist er?`, bild: B.ring({ ra, ri, ta: `${ra} cm`, ti: `${ri} cm`, label: `Kreisring mit Außenradius ${ra} cm und Innenradius ${ri} cm` }), soll: P * (ra * ra - ri * ri), weg: `\\pi \\cdot ${ra}^2 - \\pi \\cdot ${ri}^2`, tipps: ['Große Kreisfläche minus kleine Kreisfläche.'], falsch: [[P * (ra - ri) ** 2, 'Erst jeden Radius quadrieren, dann subtrahieren.']] }); },
  ],
  mittel: [
    () => { const r = zufall(3, 12), al = wahl([30, 45, 72, 100, 135, 150, 210]); return teil({ titel: 'Kreisbogen', frage: `Ein Kreisausschnitt hat den Radius ${r} cm und den Mittelpunktswinkel ${al}°. Wie lang ist der Bogen?`, bild: B.sektor({ al, r: `r = ${r} cm`, w: `${al}°`, b: 'b', label: `Kreisausschnitt mit Winkel ${al} Grad und Radius ${r} cm` }), sym: 'b', einheit: 'cm', soll: (al / 360) * 2 * P * r, weg: `\\frac{${al}}{360} \\cdot 2\\pi \\cdot ${r}`, tipps: ['Welcher Anteil des ganzen Kreises ist es?', '\\(b = \\frac{\\alpha}{360^\\circ} \\cdot 2\\pi r\\)'], falsch: [[(al / 360) * P * r * r, 'Das ist die Fläche. Gesucht ist der Bogen.']] }); },
    () => { const r = zufall(3, 12), al = wahl([30, 45, 72, 100, 135, 150, 240]); return A({ titel: 'Kreisausschnitt', frage: `Ein Tortenstück hat den Radius ${r} cm und den Winkel ${al}°. Wie groß ist seine Oberseite?`, bild: B.sektor({ al, r: `r = ${r} cm`, w: `${al}°`, label: `Tortenstück mit Winkel ${al} Grad und Radius ${r} cm` }), soll: (al / 360) * P * r * r, weg: `\\frac{${al}}{360} \\cdot \\pi \\cdot ${r}^2`, tipps: ['Anteil am ganzen Kreis bestimmen.', '\\(A = \\frac{\\alpha}{360^\\circ} \\cdot \\pi r^2\\)'] }); },
    () => { const ri = zufall(3, 8), w = zufall(1, 4), ra = ri + w; return A({ titel: 'Weg um ein Beet', frage: `Um ein rundes Beet mit Radius ${ri} m führt ein ${w} m breiter Weg. Wie groß ist die Fläche des Weges?`, bild: B.ring({ ra, ri, ti: `${ri} m`, tw: `${w} m`, label: `Rundes Beet mit Radius ${ri} m und ${w} m breitem Weg` }), einheit: 'm^2', soll: P * (ra * ra - ri * ri), weg: `\\pi \\cdot (${ra}^2 - ${ri}^2)`, tipps: ['Der Weg ist ein Kreisring.', 'Außenradius = Innenradius + Wegbreite.'], falsch: [[P * w * w, 'Der Weg ist kein Kreis mit seiner Breite als Radius.'], [P * ra * ra, 'Das Beet in der Mitte musst du abziehen.']] }); },
  ],
  schwer: [
    () => { const r = zufall(3, 10), b = zufall(4, 4 * r); const al = (b / (2 * P * r)) * 360; return teil({ titel: 'Winkel aus dem Bogen', frage: `Ein Kreisbogen ist ${b} cm lang, der Radius ist ${r} cm. Wie groß ist der Mittelpunktswinkel?`, bild: B.sektor({ al, r: `r = ${r} cm`, w: 'α', b: `b = ${b} cm`, label: `Kreisausschnitt mit Radius ${r} cm und Bogenlänge ${b} cm, Winkel gesucht` }), sym: '\\alpha', einheit: '°', soll: al, weg: `\\frac{${b}}{2\\pi \\cdot ${r}} \\cdot 360^\\circ`, tipps: ['Der Bogen ist derselbe Anteil vom Umfang wie \\(\\alpha\\) von \\(360^\\circ\\).', '\\(\\alpha = \\frac{b}{2\\pi r} \\cdot 360^\\circ\\)'] }); },
    () => { const ri = zufall(2, 8), F = zufall(20, 200), ra = Math.sqrt(F / P + ri * ri); return teil({ titel: 'Außenradius', frage: `Ein Kreisring hat den Innenradius ${ri} cm und den Flächeninhalt ${F} cm². Wie groß ist der Außenradius?`, bild: B.ring({ ra, ri, ta: 'rₐ = ?', ti: `${ri} cm`, label: `Kreisring mit Innenradius ${ri} cm, Außenradius gesucht` }), sym: 'r_a', einheit: 'cm', soll: ra, weg: `\\sqrt{\\frac{${F}}{\\pi} + ${ri}^2}`, tipps: ['\\(A = \\pi r_a^2 - \\pi r_i^2\\)', 'Teile durch \\(\\pi\\), addiere \\(r_i^2\\), ziehe die Wurzel.'], falsch: [[Math.sqrt(F / P) + ri, 'Du darfst die Wurzel nicht aus den Summanden einzeln ziehen.']] }); },
    () => { const r = 2 * zufall(2, 10); return A({ titel: 'Kreisabschnitt', frage: `In einem Viertelkreis mit Radius ${r} cm verbindet eine Sehne die Bogenenden. Wie groß ist die Fläche zwischen Sehne und Bogen?`, bild: B.viertelAbschnitt({ tr: `r = ${r} cm` }), soll: (P * r * r) / 4 - (r * r) / 2, weg: `\\tfrac14 \\pi \\cdot ${r}^2 - \\tfrac12 \\cdot ${r}^2`, tipps: ['Viertelkreis minus Dreieck.', 'Das Dreieck ist rechtwinklig mit zwei Katheten der Länge \\(r\\).'], falsch: [[(P * r * r) / 4, 'Das Dreieck musst du noch abziehen.']] }); },
  ],
};

const ANWENDUNG = {
  leicht: [
    () => { const d = 10 * zufall(8, 15); return U({ titel: 'Tischdecke', frage: `Um den Rand eines runden Tisches (Durchmesser ${d} cm) soll eine Borte genäht werden. Wie viel Borte braucht man?`, bild: dBild(d), soll: P * d, weg: `\\pi \\cdot ${d}`, tipps: ['Gesucht ist der Umfang.'] }); },
    () => { const d = 2 * zufall(12, 20); return A({ titel: 'Pizza', frage: `Eine Pizza hat den Durchmesser ${d} cm. Wie viel Fläche kann man belegen, wenn man den Rand mitbelegt?`, bild: dBild(d), soll: P * (d / 2) ** 2, weg: `\\pi \\cdot ${d / 2}^2`, tipps: ['Gesucht ist die Kreisfläche.'], falsch: [[P * d * d, nurDurchmesser]] }); },
    () => { const r = zufall(8, 20); return teil({ titel: 'Uhrzeiger', frage: `Der Minutenzeiger einer Wanduhr ist ${r} cm lang. Welchen Weg legt seine Spitze in einer Stunde zurück?`, bild: B.uhr({ al: 359.9, tr: `${r} cm`, label: `Uhr mit ${r} cm langem Zeiger` }), sym: 's', einheit: 'cm', soll: 2 * P * r, weg: `2\\pi \\cdot ${r}`, tipps: ['In einer Stunde läuft der Minutenzeiger einmal ganz herum.'] }); },
  ],
  mittel: [
    () => { const r = zufall(28, 36), n = 100000 / (2 * P * r); return teil({ titel: 'Fahrradreifen', frage: `Ein Fahrradreifen hat den Radius ${r} cm. Wie viele Umdrehungen macht er auf 1 km?`, bild: rBild(r), sym: 'n', soll: n, weg: `\\frac{100\\,000}{2\\pi \\cdot ${r}}`, tipps: ['Eine Umdrehung ist ein Umfang weit.', '1 km = 100 000 cm. Teile die Strecke durch den Umfang.'], falsch: [[1000 / (2 * P * r), 'Rechne Kilometer und Zentimeter in dieselbe Einheit um.']] }); },
    () => { const r = zufall(8, 20), t = wahl([10, 15, 20, 25, 35, 40, 50]), al = 6 * t; return teil({ titel: 'Zeigerspitze', frage: `Der Minutenzeiger ist ${r} cm lang. Welchen Weg legt seine Spitze in ${t} Minuten zurück?`, bild: B.uhr({ al, tr: `${r} cm`, label: `Uhr, Zeiger ${r} cm lang, nach ${t} Minuten` }), sym: 's', einheit: 'cm', soll: (t / 60) * 2 * P * r, weg: `\\frac{${t}}{60} \\cdot 2\\pi \\cdot ${r}`, tipps: ['Welcher Anteil einer ganzen Runde sind die Minuten?', 'Der Weg ist ein Kreisbogen.'] }); },
    () => { const a = 2 * zufall(3, 12); return A({ titel: 'Verschnitt', frage: `Aus einem quadratischen Blech mit der Seitenlänge ${a} cm wird der größtmögliche Kreis ausgeschnitten. Wie viel Blech bleibt übrig?`, bild: B.quadratKreis({ ta: `${a} cm` }), soll: a * a - P * (a / 2) ** 2, weg: `${a}^2 - \\pi \\cdot ${a / 2}^2`, tipps: ['Quadratfläche minus Kreisfläche.', 'Der Kreis hat den Durchmesser \\(a\\).'], falsch: [[a * a - P * a * a, 'Der Radius ist nur halb so lang wie die Quadratseite.']] }); },
  ],
  schwer: [
    () => { const d = 10 * zufall(5, 7), a = 5 * zufall(12, 20); return teil({ titel: 'Laufbahn', frage: `Ein Sportplatz ist ein Rechteck (${a} m lang, ${d} m breit) mit zwei Halbkreisen an den Schmalseiten. Wie lang ist eine Runde am Rand?`, bild: B.stadion({ a, d, ta: `${a} m`, td: `${d} m` }), sym: 'u', einheit: 'm', soll: 2 * a + P * d, weg: `2 \\cdot ${a} + \\pi \\cdot ${d}`, tipps: ['Zwei gerade Stücke und zwei Halbkreise.', 'Zwei Halbkreise ergeben zusammen einen ganzen Kreis.'], falsch: [[2 * a + 2 * d + P * d, 'Die Schmalseiten des Rechtecks liegen innen. Sie gehören nicht zum Rand.'], [2 * a + 2 * P * d, nurDurchmesser]] }); },
    () => { const d = 10 * zufall(3, 6), a = 5 * zufall(10, 18); return A({ titel: 'Rasenfläche', frage: `Ein Platz ist ein Rechteck (${a} m lang, ${d} m breit) mit zwei Halbkreisen an den Schmalseiten. Wie viel Rasen wird gebraucht?`, bild: B.stadion({ a, d, ta: `${a} m`, td: `${d} m` }), einheit: 'm^2', soll: a * d + P * (d / 2) ** 2, weg: `${a} \\cdot ${d} + \\pi \\cdot ${d / 2}^2`, tipps: ['Zerlege in Rechteck und zwei Halbkreise.', 'Die zwei Halbkreise sind zusammen ein Kreis mit Durchmesser \\(' + d + '\\) m.'] }); },
    () => { const r = zufall(28, 35), n = 10 * zufall(20, 40), v = (2 * P * r * n * 60) / 100000; return teil({ titel: 'Tempo', frage: `Ein Rad mit Radius ${r} cm dreht sich ${n}-mal pro Minute. Wie schnell fährt das Fahrrad in km/h?`, bild: rBild(r), sym: 'v', soll: v, weg: `\\frac{2\\pi \\cdot ${r} \\cdot ${n} \\cdot 60}{100\\,000}`, tipps: ['Berechne den Weg pro Minute: Umfang mal Umdrehungen.', 'Dann mal 60 für eine Stunde und von cm in km umrechnen.'] }); },
    () => { const b = wahl([1, 1.22, 1.25]); return teil({ titel: 'Kurvenvorgabe', frage: `Beim Lauf sind die Bahnen ${nk(b)} m breit. Wie viel länger ist eine Runde auf der zweiten Bahn als auf der ersten? (Beide Runden haben gleich lange Geraden, die Kurven sind zusammen ein Kreis.)`, sym: '\\Delta u', einheit: 'm', soll: 2 * P * b, weg: `2\\pi \\cdot (r + ${nt(b)}) - 2\\pi r = 2\\pi \\cdot ${nt(b)}`, tipps: ['Nur die Kurven sind verschieden lang.', 'Schreibe beide Umfänge mit \\(r\\) auf und subtrahiere.'], falsch: [[P * b, 'Beide Kurven zusammen: der ganze Kreis, also \\(2\\pi\\).']] }); },
  ],
};

const TAB = { grundlagen: GRUND, teile: TEILE, anwendung: ANWENDUNG };
export const arten = [
  { id: 'grundlagen', titel: 'Umfang und Fläche' },
  { id: 'teile', titel: 'Kreisring, Ausschnitt, Bogen' },
  { id: 'anwendung', titel: 'Anwendungen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const s = stufen.includes(stufe) ? stufe : 'mittel';
  // ohne Art: wie bisher leicht = Grundlagen, mittel = Kreisteile, schwer = Anwendungen
  const t = TAB[art] || { leicht: GRUND, mittel: TEILE, schwer: ANWENDUNG }[s];
  return teilAufgabe('Berechne.', mischen(t[s]).slice(0, 3).map((g) => g()));
}
