// Trainer: Extremwertaufgaben (Optimierung mit Zielfunktion)

import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlWert, termGleich, dezTex, alsFn, T, pruefeMenge } from '../gemeinsam.js';
import { neueAufgabe as kurvenAufgabe } from '../kurvendiskussion/index.js';
import { gehege, karton, quader } from './skizze.js';

export const titel = 'Extremwertaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'extrempunkte', titel: 'Hoch- und Tiefpunkte berechnen' },
  { id: 'rand', titel: 'Größter und kleinster Wert im Intervall' },
  { id: 'flaeche', titel: 'Optimieren: Flächen' },
  { id: 'volumen', titel: 'Optimieren: Volumen' },
  { id: 'wirtschaft', titel: 'Optimieren: Gewinn' },
];

// ab 10 000 mit Tausenderabstand
const zahl = (v) => dezTex(v, 2).replace(/^-?\d{5,}/, (g) => g.replace(/\B(?=(\d{3})+$)/g, '\\,'));
const ABL_REGEL = 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), Faktoren bleiben stehen, eine Zahl ohne \\(x\\) fällt weg. Die zweite Ableitung ist die Ableitung der ersten.';
const glied = (b, e) => `${e > 0 && b.eq(1) ? '' : e > 0 && b.eq(-1) ? '-' : b.tex()}${e === 0 ? '' : e === 1 ? 'x' : `x^{${e}}`}`;
const alsSicher = (e) => { const f = alsFn(e); return (x) => { try { return f(x); } catch { return NaN; } }; };
const gleichFn = (e, term) => { const f = alsSicher(e), g = alsSicher(term); return [1, 2, 3.5].every((x) => Number.isFinite(f(x)) && Math.abs(f(x) - g(x)) < 1e-9); };

// bisherige Situationen: je Stufe eine Figur
function basis(stufe, nur) {
  if (stufe === 'leicht') {
    if (nur === 'zaun') {
      const ort = wahl([['ein rechteckiges Gehege', 'Mit', 'Zaun', 'langen Mauer', 4, 25], ['eine rechteckige Weide', 'Mit', 'Weidezaun', 'langen Mauer', 10, 20], ['ein rechteckiges Beet', 'Mit', 'Rasenkante', 'Hauswand', 2, 9], ['eine rechteckige Pferdekoppel', 'Mit', 'Weidezaun', 'langen Hecke', 8, 30], ['ein rechteckiger Hundeplatz', 'Mit', 'Zaun', 'langen Hecke', 4, 20], ['ein rechteckiger Auslauf für Hühner', 'Mit', 'Maschendraht', 'Scheunenwand', 3, 10]]);
      const L = zufall(ort[4], ort[5]) * 10;
      return {
        text: `${ort[1]} ${L} m ${ort[2]} soll an einer ${ort[3]} ${ort[0]} abgegrenzt werden. Die ${ort[3].replace('langen ', '')} bildet eine Seite. Wie groß wird die Fläche höchstens?${gehege(1, ort[3].replace('langen ', ''), 'Fläche A')}`,
        neben: { frage: `Die beiden Seiten senkrecht zur ${ort[3].replace('langen ', '')} sind \\(x\\) lang. Wie lang ist die Seite \\(y\\) parallel dazu?`, label: 'y =', term: `${L}-2x`, tipp: `\\(2x + y = ${L}\\)` },
        ziel: new Polynom([0, L, -2]), name: 'A', einheit: 'm²', xEinheit: 'm', zielText: 'Fläche \\(A = x \\cdot y\\)',
        grenzen: [0, L / 2],
        nebenFalsch: [[
          [`${L}-x`, 'Es gibt zwei Seiten der Länge \\(x\\): Vom Zaun gehen \\(2x\\) ab, nicht nur \\(x\\).'],
          [`(${L}-x)/2`, 'Die Mauer ersetzt nur eine Seite: Der Zaun besteht aus \\(2x + y\\), nicht aus dem ganzen Umfang.'],
          [`${L}/2-x`, 'Die Mauer ersetzt nur eine Seite: Der Zaun besteht aus \\(2x + y\\), nicht aus dem ganzen Umfang \\(2x + 2y\\).'],
        ]],
        zielFalsch: [
          [`x*(${L}-x)`, `Für \\(y\\) gilt \\(y = ${L} - 2x\\) – zwei Seiten der Länge \\(x\\).`],
          [`${L}-2x`, 'Das ist nur die Seite \\(y\\). Die Fläche ist \\(x \\cdot y\\).'],
          [`2*x*(${L}-2x)`, 'Die Fläche eines Rechtecks ist \\(x \\cdot y\\) – ohne Faktor 2.'],
        ],
        ansatz: `A(x) = x \\cdot (${L} - 2x)`,
      };
    }
    const c = zufall(3, 15), m = wahl([1, 2, 3, 4]), mt = m === 1 ? '' : m;
    return {
      text: `Unter der Geraden \\(g(x) = -${mt}x + ${c}\\) liegt im 1. Quadranten ein Rechteck mit einer Ecke im Ursprung und der gegenüberliegenden Ecke auf \\(g\\). Wie groß ist sein Flächeninhalt höchstens?`,
      neben: { frage: 'Die Ecke auf der Geraden hat die x-Koordinate \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: `${c}-${mt}x`, tipp: 'Die Höhe ist \\(g(x)\\).' },
      ziel: new Polynom([0, c, -m]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Fläche \\(A = x \\cdot h\\)',
      grenzen: [0, c / m], gerade: (x) => c - m * x,
      nebenFalsch: [[
        [`${c}-x`, 'Die Höhe ist \\(g(x)\\): Der Faktor vor \\(x\\) in \\(g\\) gehört dazu.'],
        [`${c}+${m}x`, 'Vorzeichen: \\(g\\) fällt, die Höhe nimmt mit wachsendem \\(x\\) ab.'],
        [`${m}x-${c}`, `Vorzeichen: Die Höhe ist \\(g(x) = -${mt}x + ${c}\\).`],
      ]],
      zielFalsch: [
        [`${c}-${m}x`, 'Das ist nur die Höhe \\(h\\). Die Fläche ist Breite mal Höhe: \\(x \\cdot h\\).'],
        [`x*(${c}-x)`, 'Die Höhe ist \\(g(x)\\) – der Faktor vor \\(x\\) in \\(g\\) gehört dazu.'],
        [`x*(${c}+${m}x)`, `Vorzeichen: \\(g\\) fällt, die Höhe ist \\(${c} - ${mt}x\\).`],
      ],
      ansatz: `A(x) = x \\cdot (${c} - ${mt}x)`,
    };
  }
  if (stufe === 'mittel') {
    const k = zufall(3, 16), a = wahl([1, 1, 2, 3]), at = a === 1 ? '' : a, sym = wahl([true, false]);
    const fx = `-${at}x^2 + ${k}`, hx = `${k}-${at}x^2`;
    const nebenFalsch = [
      [`${k}-${a}x`, `In \\(f(x) = ${fx}\\) wird \\(x\\) quadriert.`],
      [`x^2-${k}`, `Vorzeichen: Die Höhe ist \\(f(x) = ${fx}\\), nicht \\(${at}x^2 - ${k}\\).`],
      [`${k}+${at}x^2`.replace('+x^2', '+1x^2'), 'Vorzeichen: Vor \\(x^2\\) in \\(f\\) steht ein Minus.'],
      ...(a !== 1 ? [[`${k}-x^2`, `Der Faktor \\(${a}\\) vor \\(x^2\\) in \\(f\\) gehört dazu.`]] : []),
    ];
    if (sym) {
      return {
        text: `Unter dem Graphen von \\(f(x) = ${fx}\\) liegt ein Rechteck, das symmetrisch zur y-Achse ist und mit einer Seite auf der x-Achse steht. Wie groß ist seine Fläche höchstens?`,
        neben: { frage: 'Die rechte obere Ecke liegt bei \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: hx, tipp: 'Die Höhe ist \\(f(x)\\).' },
        ziel: new Polynom([0, 2 * k, 0, -2 * a]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Breite \\(2x\\), Fläche \\(A = 2x \\cdot h\\)',
        grenzen: [0, Math.sqrt(k / a)], parabel: { a, k, sym: true },
        nebenFalsch: [nebenFalsch],
        zielFalsch: [
          [`x*(${hx})`, 'Das Rechteck ist symmetrisch zur \\(y\\)-Achse: Die Breite ist \\(2x\\), nicht \\(x\\).'],
          [`2*(${hx})`, 'Die Breite ist \\(2x\\) und nicht die Zahl 2: Fläche \\(= 2x \\cdot h\\).'],
          [`2*x*(${k}-${a}x)`, `Die Höhe ist \\(f(x) = ${hx}\\) – \\(x\\) wird quadriert.`],
          [hx, 'Das ist nur die Höhe. Fläche \\(= 2x \\cdot h\\).'],
        ],
        ansatz: `A(x) = 2x \\cdot (${k} - ${at}x^2)`,
      };
    }
    return {
      text: `Unter dem Graphen von \\(f(x) = ${fx}\\) liegt im 1. Quadranten ein Rechteck mit einer Ecke im Ursprung und der gegenüberliegenden Ecke auf dem Graphen. Wie groß ist seine Fläche höchstens?`,
      neben: { frage: 'Die Ecke auf dem Graphen hat die x-Koordinate \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: hx, tipp: 'Die Höhe ist \\(f(x)\\).' },
      ziel: new Polynom([0, k, 0, -a]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Breite \\(x\\), Fläche \\(A = x \\cdot h\\)',
      grenzen: [0, Math.sqrt(k / a)], parabel: { a, k, sym: false },
      nebenFalsch: [nebenFalsch],
      zielFalsch: [
        [`2*x*(${hx})`, 'Das Rechteck reicht nur von der \\(y\\)-Achse bis zu \\(x\\): Die Breite ist \\(x\\), nicht \\(2x\\).'],
        [`x*(${k}-${a}x)`, `Die Höhe ist \\(f(x) = ${hx}\\) – \\(x\\) wird quadriert.`],
        [hx, 'Das ist nur die Höhe. Fläche \\(= x \\cdot h\\).'],
        [`${k}*x`, 'Die Höhe ist nicht konstant, sondern \\(f(x)\\).'],
      ],
      ansatz: `A(x) = x \\cdot (${k} - ${at}x^2)`,
    };
  }
  const a = zufall(10, 25) * 2, b = zufall(6, a / 2) * 2;
  const [stoff, form, verb] = wahl([['Karton', 'Schachtel', 'gefaltet'], ['Stück Pappe', 'Schachtel', 'gefaltet'], ['Blech', 'Wanne', 'gebogen'], ['Blechstück', 'Kiste', 'gebogen']]);
  return {
    text: `Aus einem rechteckigen ${stoff} (${a} cm × ${b} cm) wird eine oben offene ${form} ${verb}. Dazu schneidet man an den Ecken Quadrate mit der Seitenlänge \\(x\\) aus. Wie groß wird das Volumen höchstens?${karton(a, b)}`,
    neben: { frage: `Wie lang und breit ist der Boden der ${form}?`, felder: [['l =', `${a}-2x`], ['b =', `${b}-2x`]], tipp: 'Von jeder Seite gehen zwei Quadrate ab.' },
    ziel: new Polynom([0, a * b, -2 * (a + b), 4]), name: 'V', einheit: 'cm³', xEinheit: 'cm', zielText: 'Volumen \\(V = l \\cdot b \\cdot x\\)',
    grenzen: [0, Math.min(a, b) / 2],
    nebenFalsch: [a, b].map((A) => [
      [`${A}-x`, 'Von jeder Seite gehen zwei Quadrate ab: Es sind \\(2x\\), nicht nur \\(x\\).'],
      [`${A}+2x`, 'Vorzeichen: Die Quadrate werden herausgeschnitten, der Boden wird kürzer.'],
      [`${A}-4x`, 'Jede Kantenlänge verliert nur zwei Quadrate (an beiden Enden): \\(2x\\), nicht \\(4x\\).'],
    ]),
    zielFalsch: [
      [`(${a}-2x)*(${b}-2x)`, 'Das ist nur die Grundfläche. Das Volumen ist Grundfläche mal Höhe, und die Höhe ist \\(x\\).'],
      [`(${a}-x)*(${b}-x)*x`, `Von jeder Seite gehen zwei Quadrate ab: \\(l = ${a} - 2x\\) und \\(b = ${b} - 2x\\).`],
      [`${a}*${b}*x`, 'Der Boden ist kleiner als der Karton – die Ecken fehlen.'],
    ],
    ansatz: `V(x) = (${a} - 2x)(${b} - 2x) \\cdot x`,
  };
}

function umfang() {
  const U = zufall(6, 50) * 4;
  const [was, mit] = wahl([['Ein rechteckiger Bilderrahmen', 'Holzleiste'], ['Ein rechteckiges Blumenbeet', 'Einfassung'], ['Ein rechteckiges Fenster', 'Dichtungsband']]);
  return {
    text: `${was} soll mit ${U} ${was.includes('Beet') ? 'm' : 'cm'} ${mit} rundherum eingefasst werden. Die eine Seite ist \\(x\\) lang. Wie groß kann die Fläche höchstens sein?`,
    neben: { frage: 'Wie lang ist die andere Seite \\(y\\)?', label: 'y =', term: `${U / 2}-x`, tipp: `\\(2x + 2y = ${U}\\)` },
    ziel: new Polynom([0, U / 2, -1]), name: 'A', einheit: was.includes('Beet') ? 'm²' : 'cm²', xEinheit: was.includes('Beet') ? 'm' : 'cm', zielText: 'Fläche \\(A = x \\cdot y\\)',
    grenzen: [0, U / 2],
    nebenFalsch: [[[`${U}-x`, 'Der Umfang enthält beide Seiten doppelt: \\(2x + 2y\\).'], [`${U}-2x`, 'Nach \\(2y = \\ldots\\) musst du noch durch 2 teilen.']]],
    zielFalsch: [[`${U / 2}-x`, 'Das ist nur die zweite Seite. Die Fläche ist \\(x \\cdot y\\).'], [`x*(${U}-x)`, 'Für die zweite Seite gilt \\(y = ' + U / 2 + ' - x\\).']],
    ansatz: `A(x) = x \\cdot (${U / 2} - x)`,
  };
}

function summanden() {
  const S = zufall(5, 40) * 2;
  return {
    text: `Zerlege die Zahl ${S} so in zwei positive Summanden, dass ihr Produkt möglichst groß ist. Ein Summand heißt \\(x\\).`,
    neben: { frage: 'Wie heißt der zweite Summand?', label: 'y =', term: `${S}-x`, tipp: `\\(x + y = ${S}\\)` },
    ziel: new Polynom([0, S, -1]), name: 'P', einheit: '', xEinheit: '', zielText: 'Produkt \\(P = x \\cdot y\\)', groesse: 'das Produkt',
    grenzen: [0, S],
    nebenFalsch: [[[`x-${S}`, 'Die Summe ist \\(x + y\\): Stelle nach \\(y\\) um.'], [`${S}*x`, 'Die Summe der beiden Zahlen ist gegeben, nicht das Produkt.']]],
    zielFalsch: [[`${S}-x`, 'Das ist nur der zweite Summand. Das Produkt ist \\(x \\cdot y\\).'], [`x+(${S}-x)`, 'Gesucht ist das Produkt, nicht die Summe.']],
    ansatz: `P(x) = x \\cdot (${S} - x)`,
  };
}

// mehrere Abteile an einer Mauer
function staelle() {
  const n = wahl([2, 3]), L = zufall(3, 16) * (n + 1) * 2;
  const [wer, wand] = wahl([['Ein Tierheim baut', 'Mauer'], ['Eine Reitschule baut', 'Hauswand'], ['Ein Bauernhof baut', 'Scheunenwand']]);
  return {
    text: `${wer} ${n === 2 ? 'zwei' : 'drei'} gleich große rechteckige Gehege nebeneinander an eine ${wand}. An der ${wand} braucht man keinen Zaun. Insgesamt stehen ${L} m Zaun zur Verfügung. Wie groß kann die gesamte Fläche höchstens werden?${gehege(n, wand, '')}`,
    neben: { frage: `Die Zaunstücke senkrecht zur ${wand} sind \\(x\\) lang. Wie lang ist die Seite \\(y\\) parallel zur ${wand}?`, label: 'y =', term: `${L}-${n + 1}x`, tipp: `Zähle in der Skizze, wie viele Zaunstücke der Länge \\(x\\) es gibt.` },
    ziel: new Polynom([0, L, -(n + 1)]), name: 'A', einheit: 'm²', xEinheit: 'm', zielText: 'Gesamtfläche \\(A = x \\cdot y\\)',
    grenzen: [0, L / (n + 1)],
    nebenFalsch: [[[`${L}-2x`, 'Auch die Trennzäune zählen: Sieh dir die Skizze an.'], [`${L}-${n}x`, `Es gibt ${n + 1} Zaunstücke der Länge \\(x\\): beide Außenseiten und die Trennzäune.`]]],
    zielFalsch: [[`x*(${L}-2x)`, 'Die Trennzäune verbrauchen auch Zaun.'], [`${L}-${n + 1}x`, 'Das ist nur die Seite \\(y\\).']],
    ansatz: `A(x) = x \\cdot (${L} - ${n + 1}x)`,
  };
}

// Rechteck zwischen zwei Parabeln
function zweiParabeln() {
  const k = zufall(3, 14), m = zufall(1, 9), h = k + m;
  return {
    text: `Die Graphen von \\(f(x) = ${k} - x^2\\) und \\(g(x) = x^2 - ${m}\\) schließen eine Fläche ein. Darin liegt ein Rechteck, das symmetrisch zur y-Achse ist: Seine oberen Ecken liegen auf \\(f\\), seine unteren auf \\(g\\). Die rechten Ecken liegen bei \\(x\\). Wie groß ist seine Fläche höchstens?`,
    neben: { frage: 'Wie hoch ist das Rechteck?', label: 'h =', term: `${h}-2x^2`, tipp: 'Höhe = oberer Wert minus unterer Wert: \\(f(x) - g(x)\\).' },
    ziel: new Polynom([0, 2 * h, 0, -4]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Breite \\(2x\\), Fläche \\(A = 2x \\cdot h\\)',
    grenzen: [0, Math.sqrt(h / 2)],
    nebenFalsch: [[[`${k}-x^2`, 'Das reicht nur bis zur \\(x\\)-Achse. Unten endet das Rechteck auf \\(g\\).'], [`${k - m}`, 'Die Höhe ist \\(f(x) - g(x)\\): Beim Abziehen ändern sich beide Vorzeichen in \\(g\\).'], [`${k - m}-2x^2`, 'Beim Abziehen von \\(g\\) wird aus \\(-' + m + '\\) ein \\(+' + m + '\\).']]],
    zielFalsch: [[`x*(${h}-2x^2)`, 'Die Breite ist \\(2x\\).'], [`${h}-2x^2`, 'Das ist nur die Höhe.']],
    ansatz: `A(x) = 2x \\cdot \\big((${k} - x^2) - (x^2 - ${m})\\big)`,
  };
}

// rechtwinkliges Dreieck unter einer Parabel
function dreieck() {
  const a = wahl([1, 2, 3]), k = zufall(3, 24), at = a === 1 ? '' : a;
  return {
    text: `Der Punkt \\(P(x \\mid f(x))\\) liegt im 1. Quadranten auf dem Graphen von \\(f(x) = ${k} - ${at}x^2\\). Er bildet mit dem Ursprung und dem Punkt \\(Q(x \\mid 0)\\) ein rechtwinkliges Dreieck. Wie groß ist dessen Fläche höchstens?`,
    neben: { frage: 'Wie hoch ist das Dreieck?', label: 'h =', term: `${k}-${at}x^2`, tipp: 'Die Höhe ist der y-Wert von \\(P\\).' },
    ziel: new Polynom([0, k / 2, 0, -a / 2]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Fläche des Dreiecks \\(A = \\frac{1}{2} \\cdot x \\cdot h\\)',
    grenzen: [0, Math.sqrt(k / a)],
    nebenFalsch: [[[`${k}-${a}x`, '\\(x\\) wird in \\(f\\) quadriert.']]],
    zielFalsch: [[`x*(${k}-${at}x^2)`, 'Ein rechtwinkliges Dreieck ist halb so groß wie das Rechteck: Faktor \\(\\frac{1}{2}\\).'], [`${k}-${at}x^2`, 'Das ist nur die Höhe.']],
    ansatz: `A(x) = \\frac{1}{2} \\cdot x \\cdot (${k} - ${at}x^2)`,
  };
}

// Paket mit quadratischem Querschnitt
function paket() {
  const M = wahl([120, 150, 180, 240, 300, 360]);
  return {
    text: `Ein Paketdienst verlangt: Länge \\(l\\) plus Umfang des quadratischen Querschnitts (Seite \\(x\\)) darf höchstens ${M} cm sein. Welches Volumen kann ein solches Paket höchstens haben?${quader('l', 'x', 'x')}`,
    neben: { frage: 'Wie lang ist das Paket, wenn die Grenze ganz ausgenutzt wird?', label: 'l =', term: `${M}-4x`, tipp: 'Der Umfang eines Quadrats ist \\(4x\\).' },
    ziel: new Polynom([0, 0, M, -4]), name: 'V', einheit: 'cm³', xEinheit: 'cm', zielText: 'Volumen \\(V = x^2 \\cdot l\\)',
    grenzen: [0, M / 4],
    nebenFalsch: [[[`${M}-2x`, 'Der Umfang des quadratischen Querschnitts hat vier Seiten.'], [`${M}-x`, 'Zum Umfang gehören vier Seiten der Länge \\(x\\).']]],
    zielFalsch: [[`x*(${M}-4x)`, 'Der Querschnitt ist ein Quadrat: Seine Fläche ist \\(x^2\\).'], [`${M}-4x`, 'Das ist nur die Länge.']],
    ansatz: `V(x) = x^2 \\cdot (${M} - 4x)`,
  };
}

// Kantenmodell aus Draht
function kanten() {
  const K = zufall(3, 20) * 24;
  return {
    text: `Aus ${K} cm Draht wird das Kantenmodell eines Quaders mit quadratischer Grundfläche (Seite \\(x\\)) gebaut. Wie groß kann das Volumen höchstens sein?${quader('x', 'x', 'h')}`,
    neben: { frage: 'Wie hoch ist der Quader?', label: 'h =', term: `${K / 4}-2x`, tipp: 'Ein Quader hat 12 Kanten: 8 gehören hier zu den beiden Quadraten, 4 sind Höhen.' },
    ziel: new Polynom([0, 0, K / 4, -2]), name: 'V', einheit: 'cm³', xEinheit: 'cm', zielText: 'Volumen \\(V = x^2 \\cdot h\\)',
    grenzen: [0, K / 8],
    nebenFalsch: [[[`${K}-8x`, 'Die 4 senkrechten Kanten teilen sich den Rest: noch durch 4 teilen.'], [`${K / 4}-x`, 'Es gibt 8 Kanten der Länge \\(x\\): \\(8x + 4h = ' + K + '\\).']]],
    zielFalsch: [[`x*(${K / 4}-2x)`, 'Die Grundfläche ist \\(x^2\\).']],
    ansatz: `V(x) = x^2 \\cdot (${K / 4} - 2x)`,
  };
}

// offene Kiste mit vorgegebener Oberfläche: erst nach h auflösen
function oberflaeche() {
  const n = zufall(4, 12), S = 3 * n * n;
  const [was, stoff] = wahl([['Eine oben offene Kiste', 'Holz'], ['Ein oben offener Pflanzkübel', 'Blech'], ['Eine oben offene Box', 'Pappe']]);
  return {
    text: `${was} mit quadratischem Boden (Seite \\(x\\) in dm) soll aus genau ${S} dm² ${stoff} bestehen. Wie groß kann das Volumen höchstens werden?${quader('x', 'x', 'h', true)}`,
    neben: { frage: 'Drücke die Höhe \\(h\\) durch \\(x\\) aus.', label: 'h =', term: `(${S}-x^2)/(4x)`, tex: `\\frac{${S} - x^2}{4x}`, tipp: `Boden und vier Seitenwände: \\(x^2 + 4xh = ${S}\\).` },
    ziel: new Polynom([0, S / 4, 0, -0.25]), name: 'V', einheit: 'dm³', xEinheit: 'dm', zielText: 'Volumen \\(V = x^2 \\cdot h\\)',
    grenzen: [0, Math.sqrt(S)],
    nebenFalsch: [[[`(${S}-2x^2)/(4x)`, 'Die Kiste ist oben offen: nur ein Quadrat.'], [`(${S}-x^2)/4`, 'Jede Seitenwand hat die Fläche \\(x \\cdot h\\): durch \\(4x\\) teilen.'], [`${S}-x^2`, 'Das ist die Fläche aller vier Seitenwände zusammen. Teile durch \\(4x\\).']]],
    zielFalsch: [[`(${S}-x^2)/(4x)`, 'Das ist nur die Höhe. Volumen: \\(x^2 \\cdot h\\).']],
    ansatz: `V(x) = x^2 \\cdot \\frac{${S} - x^2}{4x}`,
  };
}

const SITUATIONEN = {
  flaeche: {
    leicht: [() => basis('leicht', 'zaun'), () => basis('leicht', 'gerade'), umfang, summanden],
    mittel: [() => basis('mittel'), () => basis('mittel'), staelle, staelle],
    schwer: [zweiParabeln, dreieck],
  },
  volumen: { leicht: [paket, kanten], mittel: [() => basis('schwer')], schwer: [oberflaeche] },
};

// Ticketpreis senken: Einnahmen optimieren
function tickets() {
  const k = wahl([10, 20, 25]), xm = zufall(1, 5), p = zufall(2 * xm + 3, 2 * xm + 10);
  const N = k * (p - 2 * xm);
  const [wer, was] = wahl([['Ein Kino', 'Eintrittskarten'], ['Ein Freibad', 'Tageskarten'], ['Ein Schultheater', 'Karten']]);
  return {
    text: `${wer} verkauft ${N} ${was} zum Preis von ${p} €. Eine Umfrage zeigt: Jede Preissenkung um 1 € bringt ${k} zusätzliche Käufer. Um wie viel Euro \\(x\\) sollte der Preis gesenkt werden, damit die Einnahmen am größten sind?`,
    neben: { frage: 'Wie viele Karten werden bei einer Senkung um \\(x\\) Euro verkauft?', label: 'n =', term: `${N}+${k}x`, tipp: `Pro Euro kommen ${k} dazu.` },
    ziel: new Polynom([p * N, p * k - N, -k]), name: 'E', einheit: '€', xEinheit: '€', zielText: `Einnahmen = neuer Preis \\((${p} - x)\\) mal Anzahl`, groesse: 'die Einnahme',
    grenzen: [0, p], bereichText: 'Der Preis darf nicht negativ werden.',
    nebenFalsch: [[[`${N}-${k}x`, 'Bei einer Preissenkung kommen Käufer dazu.'], [`${N}+x`, `Pro Euro sind es ${k} zusätzliche Käufer.`]]],
    zielFalsch: [[`(${p}+x)*(${N}+${k}x)`, 'Der Preis wird gesenkt.'], [`x*(${N}+${k}x)`, `\\(x\\) ist nur die Preissenkung. Der neue Preis ist \\(${p} - x\\).`]],
    ansatz: `E(x) = (${p} - x)(${N} + ${k}x)`,
  };
}

// Preis hängt von der Menge ab
function preisfunktion() {
  let c, m, xm, k1, P;
  do {
    c = wahl([2, 3, 4]); m = wahl([6, 9]); xm = zufall(4, 9); k1 = wahl([30, 40, 50]);
    P = k1 + 3 * xm * xm + 2 * (c - m) * xm;
  } while (P - c * 2 * xm <= 0);
  const G0 = new Polynom([0, P - k1, m - c, -1]);
  const kf = Math.max(5, Math.floor(G0.wert(xm) / 40) * 10);
  const K = new Polynom([kf, k1, -m, 1]);
  const kt = K.tex();
  return {
    text: `Ein Hersteller hat die Kosten \\(K(x) = ${kt}\\) (in GE) für \\(x\\) ME. Damit er alle \\(x\\) ME verkauft, muss der Preis je ME \\(p(x) = ${P} - ${c}x\\) betragen. Bei welcher Menge ist der Gewinn am größten?`,
    ziel: new Polynom([-kf, P - k1, m - c, -1]), name: 'G', einheit: 'GE', xEinheit: 'ME', groesse: 'der Gewinn',
    zielText: 'Gewinn = Erlös − Kosten, der Erlös ist \\(E(x) = x \\cdot p(x)\\)', zielName: 'Gewinnfunktion',
    grenzen: [0, 2 * xm], bereichText: 'Die Menge muss positiv sein.',
    zielFalsch: [
      [`${P}-${c}x-(${K.toString()})`, 'Der Erlös ist Preis mal Menge: \\(x \\cdot p(x)\\).'],
      [`x*(${P}-${c}x)`, 'Das ist nur der Erlös. Davon gehen die Kosten ab.'],
    ],
    ansatz: `G(x) = x \\cdot (${P} - ${c}x) - (${kt})`,
  };
}

function wirtschaft(stufe) {
  if (stufe === 'schwer') return preisfunktion();
  if (stufe === 'leicht' && Math.random() < 0.5) return tickets();
  if (stufe === 'leicht') {
    const a = wahl([0.5, 1, 2]), xm = zufall(5, 20), b = zufall(2, 10), p = b + 2 * a * xm;
    let kf = zufall(2, 9) * 10;
    if (a * xm * xm - kf <= 0) kf = Math.floor(a * xm * xm / 20) * 10 || 5;
    const K = new Polynom([kf, b, a]);
    const kt = K.tex();
    return {
      text: `Ein Betrieb verkauft ein Produkt für ${p} € pro Stück. Die Kosten für \\(x\\) Stück betragen \\(K(x) = ${kt}\\) (in €). Bei welcher Stückzahl ist der Gewinn am größten – und wie groß ist er?`,
      ziel: new Polynom([-kf, p - b, -a]), name: 'G', einheit: '€', xEinheit: 'Stück', groesse: 'der Gewinn',
      zielText: `Gewinn = Erlös − Kosten, der Erlös ist \\(E(x) = ${p}x\\)`, zielName: 'Gewinnfunktion',
      grenzen: [0, 2 * xm], bereichText: 'Die Stückzahl muss positiv sein.',
      zielFalsch: [
        [`${K.toString()}-${p}*x`, 'Umgekehrt: Gewinn = Erlös − Kosten, nicht Kosten − Erlös.'],
        [`${p}*x`, 'Das ist nur der Erlös. Davon gehen noch die Kosten ab.'],
        [`${p}*x-(${new Polynom([0, b, a]).toString()})`, 'Die Fixkosten gehören auch zu den Kosten.'],
        [`${p}*x-${new Polynom([kf, b, a]).toString()}`, `Klammer: Alle Kosten werden abgezogen, \\(G(x) = ${p}x - (${kt})\\).`],
      ],
      ansatz: `G(x) = ${p}x - (${kt})`,
    };
  }
  const k3 = wahl([1, 2]), c = 3 * k3, xm = zufall(4, 10);
  let a = zufall(1, xm - 2);
  if ((c * (xm - a)) % 2) a = a > 1 ? a - 1 : a + 1;
  const k2 = (c * (xm - a)) / 2, k1 = zufall(4, 20), p = k1 + c * a * xm;
  const G0 = new Polynom([0, c * a * xm, k2, -k3]);
  let kf = zufall(2, 9) * 10;
  if (G0.wert(xm) - kf <= 0) kf = Math.max(5, Math.floor(G0.wert(xm) / 20) * 10);
  const K = new Polynom([kf, k1, -k2, k3]);
  const kt = K.tex();
  return {
    text: `Ein Unternehmen stellt ein Produkt her. Die Kosten für \\(x\\) Mengeneinheiten (ME) betragen \\(K(x) = ${kt}\\) Geldeinheiten (GE). Verkauft wird zu ${p} GE je ME. Bei welcher Menge ist der Gewinn am größten, und wie groß ist der höchste Gewinn?`,
    ziel: new Polynom([-kf, c * a * xm, k2, -k3]), name: 'G', einheit: 'GE', xEinheit: 'ME', groesse: 'der Gewinn',
    zielText: `Gewinn = Erlös − Kosten, der Erlös ist \\(E(x) = ${p}x\\)`, zielName: 'Gewinnfunktion',
    grenzen: [0, 3 * xm], bereichText: 'Die Menge muss positiv sein.',
    zielFalsch: [
      [`${K.toString()}-${p}*x`, 'Umgekehrt: Gewinn = Erlös − Kosten, nicht Kosten − Erlös.'],
      [`${p}*x`, 'Das ist nur der Erlös. Davon gehen noch die Kosten ab.'],
      [`${p}*x-${K.toString().replace(/^/, '')}`.replace(/-(?=[^-]*$)/, '-'), `Klammer: Alle Kosten werden abgezogen, \\(G(x) = ${p}x - (${kt})\\).`],
      [`${p}*x-(${new Polynom([0, k1, -k2, k3]).toString()})`, 'Die Fixkosten gehören auch zu den Kosten.'],
    ],
    ansatz: `G(x) = ${p}x - (${kt})`,
  };
}

const vorlage = (art, stufe) => wahl(SITUATIONEN[art][stufe] || SITUATIONEN[art].mittel)();
function vorlageArt(art, stufe) {
  if (art === 'wirtschaft') return wirtschaft(stufe);
  return vorlage(art, stufe);
}
// ohne gewählte Art: Flächen auf leicht und mittel, Volumen auf schwer
const ohneArt = (stufe) => (stufe === 'schwer' ? vorlage('volumen', wahl(['mittel', 'schwer'])) : vorlage('flaeche', stufe || 'mittel'));

// Hoch- und Tiefpunkte: wie in der Kurvendiskussion, nur dieser Teil
function extrempunkte(stufe) {
  const a = kurvenAufgabe(stufe, 'extrema');
  return { ...a, text: 'Bestimme alle Hoch- und Tiefpunkte des Graphen von \\(f\\) (notwendige und hinreichende Bedingung).' };
}

// Größter und kleinster Wert auf einem abgeschlossenen Intervall (Randwerte beachten)
function randwerte(stufe) {
  let f, krit;
  if (stufe === 'leicht') {
    const a = wahl([1, -1, 2, -2]), s = zufall(-3, 3), d = zufall(-5, 5);
    f = new Polynom([a * s * s + d, -2 * a * s, a]); krit = [s];
  } else {
    const a = wahl([1, -1]), c1 = zufall(-3, 1);
    const c2 = c1 + wahl([2, 4]);
    f = new Polynom([zufall(-6, 6), 3 * a * c1 * c2, (-3 * a * (c1 + c2)) / 2, a]); krit = [c1, c2];
  }
  const lo = Math.min(...krit), hi = Math.max(...krit);
  let u = lo - zufall(1, 2), o = hi + zufall(1, 2);
  if (stufe === 'schwer' && krit.length === 2) {
    // eine kritische Stelle liegt außerhalb: dann zählt sie nicht
    if (wahl([0, 1])) u = lo + 1; else o = hi - 1;
    if (u >= o) o = u + 2;
  }
  const d1 = f.ableitung();
  const drin = krit.filter((x) => x > u && x < o);
  const stellen = [u, ...drin, o];
  const werte = stellen.map((x) => f.wert(x));
  const max = Math.max(...werte), min = Math.min(...werte);
  const xMax = stellen[werte.indexOf(max)], xMin = stellen[werte.indexOf(min)];
  const iv = `\\left[${T(u)};\\ ${T(o)}\\right]`;
  const fertig = [];
  const gezeigt = new Set();
  const S = {
    abl: () => ({
      id: 'abl', titel: 'Ableitung',
      frage: 'Bilde die erste Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a1', label: "f'(x) =", breit: true }] },
      pruefe: (w) => (termGleich(w.a1, d1.toString()) ? { ok: true } : termGleich(w.a1, f.toString()) ? { ok: false, hinweis: 'Das ist noch \\(f(x)\\) selbst. Leite jeden Summanden ab.' } : { ok: false, hinweis: ABL_REGEL }),
      tipps: [ABL_REGEL],
      loesung: `\\(f'(x) = ${d1.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(f'(x) = ${d1.tex()}\\)`,
    }),
    kand: () => ({
      id: 'kand', titel: 'Kandidaten im Intervall',
      frage: `Löse \\(f'(x) = 0\\). Welche Lösungen liegen im Inneren des Intervalls \\(${iv}\\)?`,
      eingabe: { art: 'menge', v: 'x' },
      pruefe: (w) => pruefeMenge(w, drin.map((x) => ({ wert: x, tex: T(x) })), (ws) => {
        const v = ws.map(zahlWert).filter(Number.isFinite);
        const aussen = v.find((x) => krit.includes(x) && !drin.includes(x));
        if (aussen !== undefined) return `\\(x = ${T(aussen)}\\) löst zwar \\(f'(x) = 0\\), liegt aber nicht im Intervall \\(${iv}\\) – diese Stelle zählt nicht.`;
        if (v.some((x) => x === u || x === o)) return 'Die Ränder sind keine Lösungen von \\(f\'(x) = 0\\). Sie kommen im nächsten Schritt dazu.';
        return null;
      }),
      tipps: [`\\(f'(x) = ${d1.tex()} = 0\\)${krit.length === 2 ? ' – quadratische Gleichung: durch den Faktor vor \\(x^2\\) teilen, dann pq-Formel.' : ''}`, `Die Lösungen sind \\(${krit.map(T).join(';\\ ')}\\). Prüfe, ob sie zwischen \\(${T(u)}\\) und \\(${T(o)}\\) liegen.`],
      loesung: drin.length ? `\\(x \\in \\{${drin.map(T).join(';\\ ')}\\}\\)` : 'keine Stelle im Intervall', loesungWert: true,
      zusammenfassung: () => (drin.length ? `\\(x \\in \\{${drin.map(T).join(';\\ ')}\\}\\)` : 'keine Stelle im Intervall'),
    }),
    werte: () => ({
      id: 'werte', titel: 'Funktionswerte vergleichen',
      frage: 'Berechne die Funktionswerte an den Kandidaten und an den beiden Rändern.',
      eingabe: { art: 'felder', felder: stellen.map((x, i) => ({ name: `w${i}`, label: `f(${T(x)}) =` })) },
      pruefe: (w) => {
        const i = stellen.findIndex((x, k) => Math.abs(zahlWert(w[`w${k}`]) - werte[k]) > 1e-6);
        if (i < 0) return { ok: true };
        const v = zahlWert(w[`w${i}`]);
        if (Math.abs(v - d1.wert(stellen[i])) < 1e-9) return { ok: false, hinweis: `Bei \\(f(${T(stellen[i])})\\) setzt du in \\(f\\) ein, nicht in \\(f'\\).` };
        return { ok: false, hinweis: `Prüfe \\(f(${T(stellen[i])})\\): Setze \\(x = ${T(stellen[i])}\\) in \\(f(x) = ${f.tex()}\\) ein.` };
      },
      tipps: ['Der größte oder kleinste Wert kann auch am Rand liegen – deshalb gehören die Ränder dazu.', `Zum Beispiel \\(f(${T(u)}) = ${T(werte[0])}\\).`],
      loesung: `\\(${stellen.map((x, k) => `f(${T(x)}) = ${T(werte[k])}`).join(',\\quad ')}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${stellen.map((x, k) => `f(${T(x)}) = ${T(werte[k])}`).join(',\\quad ')}\\)`,
    }),
    antwort: () => ({
      id: 'antwort', titel: 'Antwort',
      frage: `Wie groß ist der größte und der kleinste Funktionswert auf \\(${iv}\\)?`,
      eingabe: { art: 'felder', felder: [{ name: 'max', label: 'größter Wert' }, { name: 'min', label: 'kleinster Wert' }] },
      pruefe: (w) => {
        const a = zahlWert(w.max), b = zahlWert(w.min);
        if (Math.abs(a - max) < 1e-6 && Math.abs(b - min) < 1e-6) return { ok: true };
        if (Math.abs(a - min) < 1e-6 && Math.abs(b - max) < 1e-6) return { ok: false, hinweis: 'Vertauscht: Der größte Wert steht oben.' };
        const lokal = drin.map((x) => f.wert(x));
        if (lokal.some((y) => Math.abs(a - y) < 1e-6) && Math.abs(a - max) > 1e-6) return { ok: false, hinweis: `Der Hochpunkt ist nur ein lokales Maximum. Am Rand \\(x = ${T(xMax)}\\) ist der Wert noch größer.` };
        if (lokal.some((y) => Math.abs(b - y) < 1e-6) && Math.abs(b - min) > 1e-6) return { ok: false, hinweis: `Der Tiefpunkt ist nur ein lokales Minimum. Am Rand \\(x = ${T(xMin)}\\) ist der Wert noch kleiner.` };
        return { ok: false, hinweis: 'Vergleiche alle berechneten Funktionswerte: der größte und der kleinste davon.' };
      },
      tipps: ['Vergleiche alle Werte aus dem letzten Schritt.'],
      loesung: `größter Wert \\(${T(max)}\\) bei \\(x = ${T(xMax)}\\), kleinster Wert \\(${T(min)}\\) bei \\(x = ${T(xMin)}\\)`, loesungWert: true,
      zusammenfassung: () => `Maximum \\(${T(max)}\\) bei \\(x = ${T(xMax)}\\), Minimum \\(${T(min)}\\) bei \\(x = ${T(xMin)}\\)`,
    }),
  };
  const reihe = ['abl', 'kand', 'werte', 'antwort'];
  const ys = werte;
  const bild = () => ({
    funktionen: gezeigt.has('werte') ? [{ f: (x) => (x >= u - 1e-9 && x <= o + 1e-9 ? f.wert(x) : NaN), farbe: FARBEN[0] }] : [],
    punkte: gezeigt.has('werte') ? stellen.map((x, k) => ({ x, y: werte[k], farbe: x === xMax || x === xMin ? FARBEN[1] : FARBEN[5] })) : [],
  });
  return {
    text: `Bestimme den größten und den kleinsten Funktionswert von \\(f\\) auf dem Intervall \\(${iv}\\).`, tex: `f(x) = ${f.tex()}`,
    rand: { f, d1, drin, stellen, werte, max, min },
    grafik: { ...bild(), mitte: { x: (u + o) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2 }, einheiten: { x: (o - u) * 1.6, y: Math.max(6, (Math.max(...ys) - Math.min(...ys)) * 1.5) } },
    nachSchritt: (sid) => { gezeigt.add(sid); return bild(); },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['extrempunkte', 'rand', 'flaeche', 'flaeche', 'volumen', 'wirtschaft']);
  if (art === 'extrempunkte') return extrempunkte(stufe);
  if (art === 'rand') return randwerte(stufe);
  return optimierung(art ? vorlageArt(art, stufe) : ohneArt(stufe));
}

function optimierung(V) {
  const { ziel, name } = V;
  const abl = ziel.ableitung(), abl2 = abl.ableitung();
  // Extremstelle im Definitionsbereich
  const kand = [];
  const [u, o] = V.grenzen;
  for (let i = 0; i < 4000; i++) {
    const x = u + ((o - u) * (i + 0.5)) / 4000, y = u + ((o - u) * (i + 1.5)) / 4000;
    if (Math.sign(abl.wert(x)) !== Math.sign(abl.wert(y))) {
      let lo = x, hi = y;
      for (let j = 0; j < 80; j++) { const m = (lo + hi) / 2; if (Math.sign(abl.wert(m)) === Math.sign(abl.wert(lo))) lo = m; else hi = m; }
      kand.push((lo + hi) / 2);
    }
  }
  const xE = kand.find((x) => abl2.wert(x) < 0);
  const wert = ziel.wert(xE);
  const fertig = [];

  const S = {
    neben: () => {
      const NEBEN_REGEL = 'Die Nebenbedingung verbindet die Größen der Figur. Drücke die gesuchte Größe nur mit \\(x\\) aus.';
      return {
      id: 'neben', titel: 'Nebenbedingung',
      frage: V.neben.frage,
      eingabe: { art: 'felder', felder: (V.neben.felder || [[V.neben.label, V.neben.term]]).map(([label], i) => ({ name: `n${i}`, label, breit: true })) },
      pruefe: (w) => {
        const soll = V.neben.felder || [[V.neben.label, V.neben.term]];
        const falsch = soll.filter(([, t], i) => !termGleich(w[`n${i}`] || '', t));
        if (!falsch.length) return { ok: true };
        for (let i = 0; i < soll.length; i++) {
          if (termGleich(w[`n${i}`] || '', soll[i][1])) continue;
          const t = (V.nebenFalsch?.[i] || []).find(([f]) => gleichFn(w[`n${i}`] || '', f));
          if (t) return { ok: false, hinweis: t[1] };
        }
        return { ok: false, hinweis: NEBEN_REGEL };
      },
      tipps: [NEBEN_REGEL, V.neben.tipp],
      loesung: `\\(${(V.neben.felder || [[V.neben.label, V.neben.term]]).map(([l, t]) => `${l.replace('=', '')} = ${V.neben.tex || t}`).join(',\\quad ')}\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(${(V.neben.felder || [[V.neben.label, V.neben.term]]).map(([l, t]) => `${l.replace('=', '')} = ${V.neben.tex || t}`).join(',\\quad ')}\\)`,
      };
    },
    ziel: () => {
      const ZIEL_REGEL = 'Setze die Nebenbedingung in die Formel für die Zielgröße ein, dann hängt alles nur noch von \\(x\\) ab. Danach ausmultiplizieren.';
      return {
      id: 'ziel', titel: 'Zielfunktion',
      frage: `${V.zielText}. Stelle die ${V.zielName || 'Zielfunktion'} auf.`,
      eingabe: { art: 'felder', felder: [{ name: 'z', label: `${name}(x) =`, breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.z, ziel.toString())) return { ok: true };
        const t = (V.zielFalsch || []).find(([f]) => !termGleich(f, ziel.toString()) && gleichFn(w.z, f));
        if (t) return { ok: false, hinweis: t[1] };
        return { ok: false, hinweis: ZIEL_REGEL };
      },
      tipps: [ZIEL_REGEL, `Ansatz: \\(${V.ansatz}\\). Multipliziere aus und ordne nach Potenzen von \\(x\\).`],
      loesung: `\\(${name}(x) = ${ziel.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(${name}(x) = ${ziel.tex()}\\)`,
      };
    },
    abl: () => ({
      id: 'abl', titel: 'Ableitungen',
      frage: 'Bilde die erste und zweite Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a1', label: `${name}'(x) =`, breit: true }, { name: 'a2', label: `${name}''(x) =`, breit: true }] },
      pruefe: (w) => {
        if (!termGleich(w.a1, abl.toString())) {
          if (termGleich(w.a1, ziel.toString())) return { ok: false, hinweis: `Das ist noch \\(${name}(x)\\) selbst. Leite jeden Summanden ab.` };
          if (termGleich(w.a1, abl2.toString())) return { ok: false, hinweis: `Das ist schon \\(${name}''\\). Für \\(${name}'\\) wird nur einmal abgeleitet.` };
          return { ok: false, hinweis: ABL_REGEL };
        }
        if (!termGleich(w.a2, abl2.toString())) {
          if (termGleich(w.a2, abl.toString())) return { ok: false, hinweis: `Das ist noch \\(${name}'\\). \\(${name}''\\) ist die Ableitung von \\(${name}'\\).` };
          return { ok: false, hinweis: ABL_REGEL };
        }
        return { ok: true };
      },
      tipps: [ABL_REGEL, `Zum Beispiel wird das höchste Glied \\(${glied(ziel.leit, ziel.grad)}\\) zu \\(${glied(abl.leit, abl.grad)}\\).`],
      loesung: `\\(${name}'(x) = ${abl.tex()},\\quad ${name}''(x) = ${abl2.tex()}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}'(x) = ${abl.tex()},\\quad ${name}''(x) = ${abl2.tex()}\\)`,
    }),
    x: () => {
      const X_REGEL = `Setze \\(${name}'(x) = 0\\) und löse nach \\(x\\) auf – ${abl.grad === 1 ? 'eine lineare Gleichung' : abl.k[0].null ? 'ohne Zahl ohne \\(x\\): \\(x\\) ausklammern' : abl.k[1].null ? 'nach \\(x^2\\) auflösen und die Wurzel ziehen' : 'quadratische Gleichung: pq-Formel'}.`;
      return {
      id: 'x', titel: 'Extremstelle',
      frage: `Löse \\(${name}'(x) = 0\\). Welche Lösung ist sinnvoll? Krumme Werte auf zwei Nachkommastellen.`,
      eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =' }] },
      pruefe: (w) => {
        const v = zahlWert(w.x);
        if (Math.abs(v - xE) <= 0.011) return { ok: true };
        if (kand.some((k) => Math.abs(v - k) <= 0.011)) return { ok: false, hinweis: `Dort ist \\(${name}''(x) > 0\\) – ein Minimum.` };
        if (Math.abs(abl.wert(v)) < 1e-6) return { ok: false, hinweis: `Diese Lösung liegt nicht im sinnvollen Bereich: ${V.bereichText || `Länge und Breite der Figur müssen positiv sein (\\(0 < x < ${zahl(o)}\\))`}.`.replace('..', '.') };
        if (Math.abs(abl.wert(-v)) < 1e-6) return { ok: false, hinweis: 'Das Vorzeichen stimmt nicht – und negative Längen gibt es nicht. Nur die positive Lösung ist sinnvoll.' };
        if (Math.abs(v - wert) <= Math.max(0.011, wert * 1e-4)) return { ok: false, hinweis: `Das ist schon der größte Wert von \\(${name}\\). Hier suchst du die Stelle \\(x\\), an der er angenommen wird.` };
        if (Math.abs(v - o) < 0.011) return { ok: false, hinweis: 'Das ist der Rand des Bereichs (dort ist die Fläche bzw. das Volumen 0), nicht das Maximum.' };
        return { ok: false, hinweis: X_REGEL };
      },
      tipps: [X_REGEL, `\\(${name}'(x) = ${abl.tex()} = 0\\)`, `Probe mit \\(${name}''\\): negativ heißt Maximum. Außerdem muss \\(x\\) zwischen \\(0\\) und \\(${zahl(o)}\\) liegen.`],
      loesung: `\\(x ${Number.isInteger(+xE.toFixed(9)) ? '=' : '\\approx'} ${zahl(xE)}\\ \\text{${V.xEinheit}}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(x ${Number.isInteger(+xE.toFixed(9)) ? '=' : '\\approx'} ${zahl(xE)},\\ ${name}''(${zahl(xE)}) ${abl2.wert(xE) < 0 ? '<' : '>'} 0\\)`,
      };
    },
    wert: () => {
      const WERT_REGEL = `Setze die Extremstelle in die Zielfunktion \\(${name}\\) ein (nicht in \\(${name}'\\) und nicht in die Nebenbedingung).`;
      return {
      id: 'wert', titel: 'Antwort',
      frage: `Wie groß ist ${V.groesse || (name === 'V' ? 'das Volumen' : 'die Fläche')} höchstens${V.einheit ? ` (in ${V.einheit})` : ''}? Krumme Werte auf zwei Nachkommastellen.`,
      eingabe: { art: 'felder', felder: [{ name: 'w', label: `${name}_{\\max} =` }] },
      pruefe: (w) => {
        const v = zahlWert(w.w);
        if (Math.abs(v - wert) <= Math.max(0.011, wert * 1e-4)) return { ok: true };
        if (Math.abs(v - xE) < 0.02) return { ok: false, hinweis: `Das ist \\(x\\). Setze es in \\(${name}(x)\\) ein.` };
        const mini = kand.find((k) => Math.abs(abl2.wert(k)) > 0 && abl2.wert(k) > 0);
        if (mini !== undefined && Math.abs(v - ziel.wert(mini)) <= Math.max(0.011, Math.abs(ziel.wert(mini)) * 1e-4)) return { ok: false, hinweis: 'Das ist der Wert beim Minimum. Gesucht ist der Wert an der Stelle mit \\(' + name + '\'\'(x) < 0\\).' };
        if (Math.abs(v - abl.wert(xE)) < 0.011 && Math.abs(wert) > 0.011) return { ok: false, hinweis: `Das ist \\(${name}'(x) = 0\\) an der Extremstelle. Setze \\(x\\) in \\(${name}\\) ein, nicht in die Ableitung.` };
        return { ok: false, hinweis: WERT_REGEL };
      },
      tipps: [WERT_REGEL, `\\(${name}(x) = ${ziel.tex()}\\): Setze \\(x ${Number.isInteger(+xE.toFixed(9)) ? '=' : '\\approx'} ${zahl(xE)}\\) ein und rechne Potenzen vor Punkt vor Strich.`],
      loesung: `\\(${name}_{\\max} ${Math.abs(wert - +wert.toFixed(2)) < 1e-9 ? '=' : '\\approx'} ${zahl(wert)}\\ \\text{${V.einheit}}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}_{\\max} ${Math.abs(wert - +wert.toFixed(2)) < 1e-9 ? '=' : '\\approx'} ${zahl(wert)}\\ \\text{${V.einheit}}\\)`,
      };
    },
  };

  const reihe = V.neben ? ['neben', 'ziel', 'abl', 'x', 'wert'] : ['ziel', 'abl', 'x', 'wert'];
  const gezeigt = new Set();
  // Grafik: Zielfunktion im sinnvollen Bereich, bei geometrischen Aufgaben die Figur
  // Grafik nur bei Aufgaben im Koordinatensystem: Kurve und Rechteck (erst Beispiel, dann Optimum)
  const geo = V.parabel || V.gerade;
  const h = (x) => (V.parabel ? V.parabel.k - V.parabel.a * x * x : V.gerade(x));
  const bild = () => {
    const x = gezeigt.has('x') ? xE : o * 0.3;
    return {
      funktionen: [{ f: h, farbe: FARBEN[0] }],
      flaechen: [{ f: () => h(x), a: V.parabel?.sym ? -x : 0, b: x, farbe: gezeigt.has('x') ? FARBEN[1] : FARBEN[5] }],
      punkte: [{ x, y: h(x), farbe: gezeigt.has('x') ? FARBEN[1] : FARBEN[5] }],
    };
  };
  const hoehe = geo ? h(0) : 0;

  return {
    text: V.text, tex: null,
    werte: { V, ziel, abl, abl2, xE, wert },
    grafik: geo ? { ...bild(), mitte: { x: V.parabel?.sym ? 0 : o / 2, y: hoehe / 2 }, einheiten: { x: (V.parabel?.sym ? 2 * o : o) * 1.5, y: hoehe * 1.35 } } : null,
    nachSchritt: (sid) => { gezeigt.add(sid); return geo ? bild() : null; },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
