// Prüfungsteil 1: kurze Aufgaben ohne Taschenrechner und Tafelwerk (8 BE, 20 Minuten).
// Zwölf Plätze wie in den Originalprüfungen; an jedem Platz wird eine von mehreren Aufgabenformen gezogen.
import { svg, zug, rechts, bogen, text as wort } from '../trainer/koerper-skizzen.js';
import { Z, A, wahl, zufall, nichtNull, z, t, ein, gz, koordinaten, tabelle, aufgabe } from './teile.js';

const pl = (b) => (b < 0 ? `- ${z(-b)}` : `+ ${z(b)}`);
const ggT = (a, b) => (b ? ggT(b, a % b) : a);
const br = (a, b) => { const g = ggT(Math.abs(a), b); return b / g === 1 ? String(a / g) : `${a < 0 ? '-' : ''}\\frac{${Math.abs(a) / g}}{${b / g}}`; };

const H = 0.5;
export const PLAETZE = [
  // 1 Dezimalzahlen
  [
    () => { const a = zufall(2, 9), b = zufall(2, 9); return Z(H, 1, 'dezimal', `Berechne: \\(0{,}${a} \\cdot 0{,}${b}\\)`, [['=', (a * b) / 100]], `\\(${z((a * b) / 100)}\\), zwei Nachkommastellen`, { tol: 1e-6 }); },
    () => { const b = zufall(3, 9), q = zufall(4, 12); return Z(H, 1, 'dezimal', `Berechne: \\(${z((b * q) / 10)} : 0{,}${b}\\)`, [['=', q]], `\\(${b * q} : ${b} = ${q}\\), beide Kommas um eine Stelle verschoben`, { tol: 1e-6 }); },
    () => { const a = zufall(31, 89) / 10, b = zufall(105, 295) / 100; return Z(H, 1, 'dezimal', `Berechne: \\(${z(a)} - ${z(b)}\\)`, [['=', a - b]], `\\(${z(a)}0 - ${z(b)} = ${z(a - b)}\\)`, { tol: 1e-6 }); },
    () => { const v = zufall(1200, 9800) + zufall(1, 9) / 10 + 0.05, s = wahl([['Zehntel', 1, 1], ['Zehner', -1, 0]]), soll = Math.round(+(v * 10 ** s[1]).toFixed(4)) / 10 ** s[1]; return Z(H, 1, 'stellenwert', `Runde \\(${z(v)}\\) auf ${s[0]}.`, [['\\approx', soll]], `\\(${z(soll)}\\)`, { tol: 1e-6 }); },
  ],
  // 2 Brüche
  [
    () => { const [a, b, c, d] = wahl([[3, 4, 1, 2], [5, 6, 1, 3], [7, 8, 1, 4], [2, 3, 1, 6], [4, 5, 3, 10], [1, 2, 1, 3], [3, 4, 2, 3]]), m = Math.random() < 0.5 ? 1 : -1, n = a * d + m * c * b; return Z(H, 1, 'bruchrechnen', `Berechne: \\(\\frac{${a}}{${b}} ${m > 0 ? '+' : '-'} \\frac{${c}}{${d}}\\)`, [['=', n / (b * d)]], `\\(${br(n, b * d)}\\)`, { tol: 1e-4 }); },
    () => { const [a, b, c, d] = wahl([[2, 3, 9, 10], [3, 5, 5, 6], [4, 7, 7, 8], [3, 8, 4, 9], [5, 6, 3, 10]]); return Z(H, 1, 'bruchrechnen', `Berechne: \\(\\frac{${a}}{${b}} \\cdot \\frac{${c}}{${d}}\\)`, [['=', (a * c) / (b * d)]], `\\(${br(a * c, b * d)}\\)`, { tol: 1e-4 }); },
    () => { const [a, b, c] = wahl([[3, 4, 2], [5, 6, 3], [2, 3, 4], [4, 5, 2], [6, 7, 3]]); return Z(H, 1, 'bruchrechnen', `Berechne: \\(\\frac{${a}}{${b}} : ${c}\\)`, [['=', a / (b * c)]], `\\(\\frac{${a}}{${b} \\cdot ${c}} = ${br(a, b * c)}\\)`, { tol: 1e-4 }); },
    () => { const [b, d] = wahl([['\\frac{3}{8}', 0.375], ['\\frac{7}{20}', 0.35], ['\\frac{9}{25}', 0.36], ['\\frac{5}{8}', 0.625], ['\\frac{3}{40}', 0.075]]); return Z(H, 1, 'bruchdezimal', `Schreibe \\(${b}\\) als Dezimalzahl.`, [['=', d]], `\\(${z(d, 3)}\\)`, { tol: 1e-6 }); },
  ],
  // 3 Vorrang, negative Zahlen, Potenzen
  [
    () => { const a = zufall(5, 20), b = zufall(2, 6), c = zufall(2, 6); return Z(H, 1, 'rationale', `Berechne: \\(${a} - ${b} \\cdot (-${c})\\)`, [['=', a + b * c]], `\\(${a} + ${b * c} = ${a + b * c}\\)`); },
    () => { const a = zufall(2, 9), b = zufall(11, 25), c = zufall(2, 5); return Z(H, 1, 'rationale', `Berechne: \\((${a} - ${b}) \\cdot ${c}\\)`, [['=', (a - b) * c]], `\\(${a - b} \\cdot ${c} = ${(a - b) * c}\\)`); },
    () => { const a = zufall(2, 6), b = zufall(6, 12); return Z(H, 1, 'wurzeln', `Berechne: \\((-${a})^2 + \\sqrt{${b * b}}\\)`, [['=', a * a + b]], `\\(${a * a} + ${b} = ${a * a + b}\\)`); },
    () => { const n = wahl([2, 3, 4]), a = zufall(2, 9) + zufall(1, 9) / 10; return Z(H, 1, 'expneg', `Schreibe ohne Zehnerpotenz: \\(${z(a)} \\cdot 10^{-${n}}\\)`, [['=', a / 10 ** n]], `\\(${z(a / 10 ** n, 6)}\\)`, { tol: 1e-7 }); },
  ],
  // 4 Anteil einer Größe
  [
    () => { const [a, b] = wahl([[3, 5], [2, 3], [3, 4], [5, 6], [3, 8], [4, 7]]), q = zufall(3, 12), e = wahl(['kg', 'm', '€', 'Liter']); return Z(H, 1, 'bruchteile', `Wie viel sind \\(\\frac{${a}}{${b}}\\) von ${b * q} ${e}?`, [['=', a * q, ein(e)]], `\\(${b * q} : ${b} \\cdot ${a} = ${a * q}\\) ${e}`); },
    () => { const [a, b] = wahl([[2, 5], [3, 4], [2, 3], [5, 6], [7, 12]]); return Z(H, 1, 'bruchteile', `Wie viele Minuten sind \\(\\frac{${a}}{${b}}\\) Stunden?`, [['=', (60 * a) / b, ein('min')]], `\\(60 : ${b} \\cdot ${a} = ${(60 * a) / b}\\) min`); },
  ],
  // 5 Einheiten
  [
    () => { const v = zufall(12, 95) / 10; return Z(H, 1, 'einheiten', `Rechne um: \\(${z(v)}\\,\\text{m}^3\\) in Liter`, [['=', v * 1000, ein('l')]], `\\(1\\,\\text{m}^3 = 1000\\) l, also \\(${gz(v * 1000)}\\) l`); },
    () => { const v = zufall(25, 950); return Z(H, 1, 'einheiten', `Rechne um: \\(${v}\\) g in Kilogramm`, [['=', v / 1000, ein('kg')]], `\\(${z(v / 1000, 3)}\\) kg`, { tol: 1e-6 }); },
    () => { const v = zufall(12, 85) / 10; return Z(H, 1, 'einheiten', `Rechne um: \\(${z(v)}\\,\\text{m}^2\\) in \\(\\text{dm}^2\\)`, [['=', v * 100, '\\text{ dm}^2']], `\\(1\\,\\text{m}^2 = 100\\,\\text{dm}^2\\), also \\(${z(v * 100)}\\,\\text{dm}^2\\)`); },
    () => { const v = zufall(12, 85) / 10; return Z(H, 1, 'einheiten', `Rechne um: \\(${z(v)}\\) t in Kilogramm`, [['=', v * 1000, ein('kg')]], `\\(1\\) t \\(= 1000\\) kg, also \\(${gz(v * 1000)}\\) kg`); },
  ],
  // 6 Prozent im Kopf (1 BE)
  [
    () => { const p = wahl([5, 10, 20, 25, 40]), g = wahl([60, 80, 120, 200, 240, 300]); return Z(1, 2, 'prozent', `${(p * g) / 100} Jugendliche sind ${p} % aller Mitglieder eines Vereins. Wie viele Mitglieder hat der Verein?`, [['G =', g]], `\\(${(p * g) / 100} : ${z(p / 100)} = ${g}\\)`); },
    () => { const p = wahl([15, 30, 35, 60, 75]), g = wahl([40, 80, 120, 200, 160]); return Z(1, 1, 'prozent', `Berechne ${p} % von ${g} €.`, [['=', (p * g) / 100, ein('€')]], `\\(${z(p / 100)} \\cdot ${g} = ${(p * g) / 100}\\) €`); },
    () => { const [w, g, p] = wahl([[12, 40, 30], [9, 60, 15], [18, 24, 75], [14, 35, 40], [27, 30, 90], [6, 48, 12.5]]); return Z(1, 2, 'prozent', `${w} von ${g} Schülerinnen und Schülern kommen mit dem Rad. Wie viel Prozent sind das?`, [['p =', p, '\\,\\%']], `\\(\\frac{${w}}{${g}} = ${z(p / 100, 3)} = ${z(p)}\\,\\%\\)`); },
    () => { const p = wahl([10, 20, 25]), a = wahl([40, 60, 80, 120]); return Z(1, 2, 'prozent', `Eine Jacke kostet ${a} €. Der Preis wird um ${p} % gesenkt. Wie viel kostet sie jetzt?`, [['=', a * (1 - p / 100), ein('€')]], `\\(${a} - ${(a * p) / 100} = ${a * (1 - p / 100)}\\) €`); },
  ],
  // 7 Terme und Gleichungen
  [
    () => { const a = zufall(2, 6), b = zufall(2, 5), c = zufall(2, 9); return A(H, 1, 'terme', `Multipliziere aus: \\(${a} \\cdot (${b}x - ${c})\\)`, [`\\(${a * b}x - ${a * c}\\)`, `\\(${a * b}x - ${c}\\)`, `\\(${a + b}x - ${a + c}\\)`, `\\(${a * b}x + ${a * c}\\)`]); },
    () => { const a = zufall(2, 9); return A(H, 1, 'binomisch', `Multipliziere aus: \\((x + ${a})^2\\)`, [`\\(x^2 + ${2 * a}x + ${a * a}\\)`, `\\(x^2 + ${a * a}\\)`, `\\(x^2 + ${a}x + ${a * a}\\)`, `\\(x^2 + ${2 * a}x + ${2 * a}\\)`]); },
    () => { const x = nichtNull(-6, 9), a = zufall(2, 6), b = zufall(3, 15); return Z(H, 1, 'gleichungen', `Löse die Gleichung: \\(${a}x + ${b} = ${a * x + b}\\)`, [['x =', x]], `\\(${a}x = ${a * x}\\), also \\(x = ${x}\\)`); },
    () => { const x = zufall(2, 6), a = zufall(2, 5), b = zufall(1, 9); return Z(H, 1, 'terme', `Welchen Wert hat der Term \\(x^2 - ${a}x + ${b}\\) für \\(x = -${x}\\)?`, [['=', x * x + a * x + b]], `\\(${x * x} + ${a * x} + ${b} = ${x * x + a * x + b}\\)`); },
  ],
  // 8 Term zum Text, Formel umstellen
  [
    () => A(H, 1, 'formeln', ...wahl([
      ['Stelle die Formel \\(A = \\frac{g \\cdot h}{2}\\) nach \\(h\\) um.', ['\\(h = \\frac{2A}{g}\\)', '\\(h = \\frac{A}{2g}\\)', '\\(h = 2A - g\\)', '\\(h = \\frac{A \\cdot g}{2}\\)']],
      ['Stelle die Formel \\(u = 2a + 2b\\) nach \\(b\\) um.', ['\\(b = \\frac{u - 2a}{2}\\)', '\\(b = u - 2a\\)', '\\(b = \\frac{u}{2} + a\\)', '\\(b = \\frac{2a - u}{2}\\)']],
      ['Stelle die Formel \\(V = a^2 \\cdot h\\) nach \\(h\\) um.', ['\\(h = \\frac{V}{a^2}\\)', '\\(h = V - a^2\\)', '\\(h = \\frac{a^2}{V}\\)', '\\(h = \\frac{V}{2a}\\)']],
      ['Stelle die Formel \\(v = \\frac{s}{t}\\) nach \\(t\\) um.', ['\\(t = \\frac{s}{v}\\)', '\\(t = \\frac{v}{s}\\)', '\\(t = v \\cdot s\\)', '\\(t = s - v\\)']],
    ])),
    () => { const n = zufall(3, 9); return A(H, 1, 'terme', `Welcher Term gehört zum Text „Vermindere das Doppelte einer Zahl um ${n}“?`, [`\\(2x - ${n}\\)`, `\\(2 \\cdot (x - ${n})\\)`, `\\(${n} - 2x\\)`, `\\(x^2 - ${n}\\)`]); },
    () => { const g = zufall(3, 9), k = zufall(2, 4); return A(H, 1, 'terme', `Eine Taxifahrt kostet ${g} € Grundpreis und ${k} € je Kilometer. Welcher Term gibt den Preis für \\(x\\) Kilometer an?`, [`\\(${k}x + ${g}\\)`, `\\(${g}x + ${k}\\)`, `\\(${g + k}x\\)`, `\\(${k} \\cdot (x + ${g})\\)`]); },
  ],
  // 9 Funktionen am Graphen (1 BE)
  [
    () => { const m = wahl([1, 2, -1, -2]), n = nichtNull(-3, 3); return Z(1, 2, 'steigung', `Die Gerade hat die Gleichung \\({y = mx + n}\\). Lies \\(m\\) und \\(n\\) ab.${koordinaten({ x0: -4, x1: 4, y0: -4, y1: 4, fns: [(x) => m * x + n], label: 'Gerade im Koordinatensystem' })}`, [['m =', m], ['n =', n]], `\\(n = ${n}\\), \\(m = ${m}\\)`); },
    () => { let x, y, a, b; do { x = nichtNull(-3, 3); y = nichtNull(-3, 3); a = wahl([1, 2, -1]); b = wahl([-1, -2, 1]); } while (a === b || Math.abs(y - a * x) > 4 || Math.abs(y - b * x) > 4); return Z(1, 1, 'einsetzungsverfahren', `In welchem Punkt schneiden sich die Geraden?${koordinaten({ x0: -4, x1: 4, y0: -4, y1: 4, fns: [(v) => a * (v - x) + y, (v) => b * (v - x) + y], label: 'Zwei Geraden, die sich schneiden' })}`, [['x =', x], ['y =', y]], `\\(S(${x} \\mid ${y})\\)`); },
    () => { const d = nichtNull(-2, 2), e = nichtNull(-3, 1); return Z(1, 1, 'normalparabeln', `Lies den Scheitelpunkt der Parabel ab.${koordinaten({ x0: -4, x1: 4, y0: -4, y1: 4, fns: [(x) => (x - d) ** 2 + e], label: 'Parabel im Koordinatensystem' })}`, [['x_S =', d], ['y_S =', e]], `\\(S(${d} \\mid ${e})\\)`); },
    () => { const m = wahl([2, 3, 4, -2]), x = nichtNull(-4, 4); return Z(1, 2, 'lineare-eigenschaften', `Berechne die Nullstelle der Funktion \\(y = ${m}x ${pl(-m * x)}\\).`, [['x =', x]], `\\(0 = ${m}x ${pl(-m * x)} \\Rightarrow x = ${x}\\)`); },
  ],
  // 10 Zuordnungen
  [
    () => { const a = wahl([2, 3, 4]), z1 = wahl([6, 8, 12]), k = wahl([2, 3]); return Z(H, 1, 'dreisatz', `Die Zuordnung ist umgekehrt proportional. Ergänze den fehlenden Wert.${tabelle([['Pumpen', a, a * k], ['Stunden', z1 * k, '?']])}`, [['? =', z1]], `\\(${a} \\cdot ${z1 * k} = ${a * z1 * k}\\), \\(${a * z1 * k} : ${a * k} = ${z1}\\)`); },
    () => { const p = wahl([1.5, 2.5, 0.8, 1.2, 3]), a = wahl([4, 5, 6]), b = wahl([7, 9, 10]); return Z(H, 1, 'dreisatz', `${a} Brötchen kosten ${t(p * a)} €. Wie viel kosten ${b} Brötchen?`.replace(/Brötchen/g, p > 2 ? 'Hefte' : 'Äpfel'), [['=', p * b, ein('€')]], `\\(${z(p * a)} : ${a} \\cdot ${b} = ${z(p * b)}\\) €`); },
    () => { const m = wahl([[25000, 4, 1], [50000, 6, 3], [100000, 3, 3], [20000, 5, 1], [50000, 4, 2]]); return Z(H, 1, 'massstab', `Auf einer Karte im Maßstab \\(1 : ${gz(m[0])}\\) ist eine Strecke ${m[1]} cm lang. Wie viele Kilometer sind das in Wirklichkeit?`, [['=', m[2], ein('km')]], `\\(${m[1]} \\cdot ${gz(m[0])}\\) cm \\(= ${m[2]}\\) km`); },
  ],
  // 11 Daten und Zufall (1 BE)
  [
    () => { const m = zufall(4, 12); let l; do l = Array.from({ length: 4 }, () => m + zufall(-4, 4)); while (l.reduce((a, b) => a + b) !== 4 * m || new Set(l).size < 3); return Z(1, 1, 'abweichung', `Berechne das arithmetische Mittel: \\(${l.join(';\\ ')}\\)`, [['\\bar{x} =', m]], `\\(${4 * m} : 4 = ${m}\\)`); },
    () => { const n = wahl([20, 25, 50]), k = wahl(n === 20 ? [4, 7, 9, 11] : n === 25 ? [4, 6, 8, 11] : [12, 17, 21, 24]); return Z(1, 1, 'haeufigkeiten', `Beim ${n}-maligen Werfen eines Würfels fiel ${k}-mal eine gerade Zahl. Gib die relative Häufigkeit in Prozent an.`, [['h =', (100 * k) / n, '\\,\\%']], `\\(\\frac{${k}}{${n}} = ${(100 * k) / n}\\,\\%\\)`); },
    () => { const r = zufall(2, 5), b = zufall(2, 6), g = zufall(2, 4), s = r + b + g; return Z(1, 1, 'laplace', `In einem Beutel sind ${r} rote, ${b} blaue und ${g} gelbe Kugeln. Wie wahrscheinlich ist es, dass eine gezogene Kugel nicht rot ist? Gib einen Bruch an.`, [['P =', (s - r) / s]], `\\(\\frac{${s - r}}{${s}}\\)`, { tol: 0.002 }); },
    () => { let l; do l = Array.from({ length: 5 }, () => zufall(3, 30)); while (new Set(l).size < 5); const s = [...l].sort((a, b) => a - b); return Z(1, 1, 'abweichung', `Bestimme Median und Spannweite: \\(${l.join(';\\ ')}\\)`, [['\\tilde{x} =', s[2]], ['w =', s[4] - s[0]]], `Geordnet \\(${s.join(';\\ ')}\\): Median \\(${s[2]}\\), Spannweite \\(${s[4] - s[0]}\\)`); },
  ],
  // 12 Geometrie (1 BE)
  [
    () => { const [a, b, c] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); const [A0, B0, C0] = [[0, 0], [b, 0], [b, a]]; const f = wahl(['sin', 'cos', 'tan']), v = { sin: [a, c], cos: [b, c], tan: [a, b] }[f];
      return Z(1, 2, 'trigonometrie', `Gib \\(\\${f} \\alpha\\) als Bruch an.${svg([zug([A0, B0, C0], { zu: true, fuell: '#dbeafe' }), rechts(B0, A0, C0), bogen(A0, B0, C0, 'α'), wort([b / 2, 0], `${b} cm`, { dy: 14 }), wort([b, a / 2], `${a} cm`, { dx: 7, anker: 'start' }), wort([b / 2, a / 2], `${c} cm`, { dx: -8, dy: -8, anker: 'end' })], { label: `Rechtwinkliges Dreieck mit den Katheten ${b} cm und ${a} cm und der Hypotenuse ${c} cm. Der Winkel α liegt gegenüber der Seite ${a} cm.`, breite: 230, hoehe: 150 })}`, [[`\\${f} \\alpha =`, v[0] / v[1]]], `\\(\\frac{${v[0]}}{${v[1]}}\\)`, { tol: 0.002 }); },
    () => { const w = zufall(35, 75); return Z(1, 1, 'winkelbeziehungen', `Ein gleichschenkliges Dreieck hat die Basiswinkel ${w}°. Wie groß ist der Winkel an der Spitze?`, [['\\gamma =', 180 - 2 * w, '^\\circ']], `\\(180^\\circ - 2 \\cdot ${w}^\\circ = ${180 - 2 * w}^\\circ\\)`); },
    () => { const a = zufall(3, 9), b = zufall(4, 12), h = zufall(2, 6); return Z(1, 1, 'koerper78', `Ein Quader ist ${a} cm lang, ${b} cm breit und ${h} cm hoch. Berechne das Volumen.`, [['V =', a * b * h, '\\text{ cm}^3']], `\\(${a} \\cdot ${b} \\cdot ${h} = ${a * b * h}\\,\\text{cm}^3\\)`); },
    () => { const a = zufall(3, 9), c = a + 2 * zufall(1, 3), h = zufall(2, 6); return Z(1, 2, 'vierecke', `Ein Trapez hat die parallelen Seiten ${c} cm und ${a} cm und die Höhe ${h} cm. Berechne den Flächeninhalt.`, [['A =', ((a + c) * h) / 2, '\\text{ cm}^2']], `\\(\\frac{${c} + ${a}}{2} \\cdot ${h} = ${((a + c) * h) / 2}\\,\\text{cm}^2\\)`); },
    () => A(1, 1, 'koerperdarstellung', ...wahl([
      ['Von einem Körper sieht man von vorn ein Dreieck und von oben einen Kreis mit Mittelpunkt. Welcher Körper ist es?', ['Kegel', 'Pyramide', 'Zylinder', 'Kugel']],
      ['Von einem Körper sieht man von vorn ein Rechteck und von oben einen Kreis. Welcher Körper ist es?', ['Zylinder', 'Kegel', 'Quader', 'Kugel']],
      ['Von einem Körper sieht man von vorn ein Dreieck und von oben ein Quadrat mit beiden Diagonalen. Welcher Körper ist es?', ['Pyramide', 'Kegel', 'Prisma', 'Würfel']],
    ])),
  ],
];

export const teil1 = () => aufgabe('Löse die Aufgaben ohne Taschenrechner und ohne Tafelwerk.', PLAETZE.map((p) => wahl(p)()));
