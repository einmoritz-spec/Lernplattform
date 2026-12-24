// Trainer: Ableiten – Regel für Regel (Summand für Summand, Produktregel)

import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, nichtNull, mischen, termGleich } from '../gemeinsam.js';

export const titel = 'Ableiten – Regel für Regel';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'potenz', titel: 'Potenz- und Summenregel' },
  { id: 'wurzelbruch', titel: 'Wurzeln und Brüche umschreiben' },
  { id: 'trigexp', titel: 'Sinus, Kosinus und e-Funktion' },
  { id: 'produkt', titel: 'Produktregel' },
  { id: 'kette', titel: 'Kettenregel' },
  { id: 'quotient', titel: 'Quotientenregel (Zusatz)' },
  { id: 'ln', titel: 'Natürlicher Logarithmus' },
];
// Jede Art hat je Stufe eigene Baupläne. Die Namen in den Listen sind Summanden;
// 'produkt', 'kette', 'quotient', 'lnkette' und 'lnprodukt' sind eigene Aufgabenformen.
const PLAENE = {
  potenz: {
    leicht: [['potenz', 'linear', 'konstante'], ['potenz', 'potenz'], ['potenz', 'konstante'], ['potenz', 'potenz', 'konstante']],
    mittel: [['potenz', 'potenz', 'linear', 'konstante'], ['potenz', 'potenz', 'potenz', 'linear'], ['potenz', 'potenz', 'potenz', 'konstante']],
    // mit festen Zahlen wie π: sie bleiben als Faktor stehen oder fallen weg
    schwer: [['param', 'potenz', 'pkonst'], ['param', 'param', 'pkonst'], ['potenz', 'param', 'pkonst'], ['param', 'potenz', 'potenz', 'pkonst']],
  },
  wurzelbruch: {
    leicht: [['wurzel', 'potenz'], ['bruch1', 'potenz'], ['wurzel', 'konstante'], ['bruch1', 'linear']],
    mittel: [['potenz', 'wurzel', 'konstante'], ['potenz', 'bruch', 'linear'], ['potenz', 'potenz', 'wurzel'], ['bruch', 'potenz', 'konstante'], ['wurzel', 'bruch']],
    schwer: [['wurzel3', 'kehrwurzel'], ['xwurzel', 'bruch'], ['kehrwurzel', 'potenz', 'xwurzel'], ['wurzel3', 'bruch', 'linear']],
  },
  trigexp: {
    leicht: [['sin', 'konstante'], ['cos', 'konstante'], ['exp', 'konstante'], ['sin', 'linear'], ['exp', 'potenz']],
    mittel: [['potenz', 'sin', 'konstante'], ['cos', 'potenz', 'linear'], ['exp', 'potenz', 'konstante'], ['sin', 'cos'], ['exp', 'sin', 'linear']],
    schwer: [['sin', 'cos', 'exp'], ['exp', 'cos', 'bruch'], ['sin', 'exp', 'wurzel'], ['cos', 'sin', 'potenz', 'konstante']],
  },
  produkt: { leicht: [['produkt']], mittel: [['produkt']], schwer: [['produkt']] },
  kette: { leicht: [['kette']], mittel: [['kette']], schwer: [['kette']] },
  quotient: { leicht: [['quotient']], mittel: [['quotient']], schwer: [['quotient']] },
  ln: {
    leicht: [['ln', 'potenz'], ['ln', 'linear', 'konstante'], ['ln', 'potenz', 'konstante']],
    mittel: [['lnkette']],
    schwer: [['lnprodukt']],
  },
};

const B = (z, n = 1) => new Bruch(z, n);
const koefTex = (c, rest) => (rest ? (c.eq(1) ? '' : c.eq(-1) ? '-' : c.tex()) : c.tex());
const koefA = (c) => `(${c.z}/${c.n})`;

// Ein Summand mit bekannter Ableitung
function summand(art, stufe) {
  const c = stufe === 'leicht' ? B(nichtNull(-6, 7)) : wahl([B(nichtNull(-6, 6)), B(nichtNull(-5, 5), wahl([2, 3, 4]))]);
  switch (art) {
    case 'potenz': {
      const n = zufall(2, stufe === 'leicht' ? 4 : 6);
      const d = c.mul(n);
      return {
        tex: `${koefTex(c, true)}x^{${n}}`, a: `${koefA(c)}*x^${n}`,
        abl: `${koefA(d)}*x^${n - 1}`, ablTex: `${koefTex(d, true)}x${n - 1 === 1 ? '' : `^{${n - 1}}`}`,
        regel: 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), der Faktor bleibt stehen.',
        fehler: [
          { a: `${koefA(c)}*x^${n - 1}`, h: `Der Exponent \\(${n}\\) kommt als Faktor nach vorne.` },
          { a: `${koefA(d)}*x^${n}`, h: 'Der Exponent wird um 1 kleiner.' },
          { a: `${n}*x^${n - 1}`, h: 'Der Faktor vor dem \\(x\\) bleibt stehen (Faktorregel).' },
          { a: `${koefA(c.mul(n - 1))}*x^${n - 1}`, h: `Der Faktor ist der alte Exponent \\(${n}\\), nicht \\(${n - 1}\\): erst mit \\(${n}\\) multiplizieren, dann den Exponenten verringern.` },
          n === 2 ? { a: koefA(d), h: 'Es bleibt ein \\(x\\) stehen: \\(x^2\\) wird zu \\(x^1 = x\\), nicht zu einer Zahl.' } : { a: `${koefA(d)}*x^${n - 2}`, h: 'Der Exponent sinkt nur um 1, nicht um 2.' },
          { a: `${koefA(c)}*x^${n}`, h: `Hier ist nichts passiert – leite wirklich ab: Exponent \\(${n}\\) nach vorne, dann um 1 verringern.` },
        ],
        tipp2: `Zwei Schritte: Faktor mal Exponent (\\(${c.tex()} \\cdot ${n}\\)), dann den Exponenten von \\(x\\) um 1 verringern.`,
      };
    }
    case 'linear': return {
      tex: `${koefTex(c, true)}x`, a: `${koefA(c)}*x`, abl: koefA(c), ablTex: c.tex(),
      regel: '\\((c \\cdot x)\' = c\\)',
      fehler: [{ a: '0', h: 'Nur Zahlen ohne \\(x\\) fallen weg. Hier steht ein \\(x\\).' }, { a: `${koefA(c)}*x`, h: '\\(x\\) abgeleitet ergibt 1.' }, { a: '1', h: 'Der Faktor vor dem \\(x\\) bleibt stehen: \\((c \\cdot x)\' = c \\cdot 1\\).' }, { a: 'x', h: 'Das \\(x\\) verschwindet beim Ableiten: \\(x = x^1\\) wird zu \\(x^0 = 1\\).' }],
      tipp2: `Schreibe \\(x = x^1\\): Exponent 1 nach vorne, \\(x^0 = 1\\). Der Faktor \\(${c.tex()}\\) bleibt.`,
    };
    case 'konstante': return {
      tex: c.tex(), a: koefA(c), abl: '0', ablTex: '0', regel: 'Eine Zahl ohne \\(x\\) fällt beim Ableiten weg.',
      fehler: [{ a: koefA(c), h: 'Konstanten fallen weg: Ihre Ableitung ist 0.' }, { a: '1', h: 'Eine Zahl ohne \\(x\\) ändert sich nicht – ihre Ableitung ist 0, nicht 1.' }, { a: `${koefA(c)}*x`, h: 'Beim Ableiten kommt kein \\(x\\) dazu: Die Steigung einer waagerechten Geraden ist 0.' }],
      tipp2: `\\(${c.tex()}\\) ist eine feste Zahl ohne \\(x\\): Wie stark ändert sich ein konstanter Wert, wenn \\(x\\) wächst?`,
    };
    case 'wurzel': {
      const d = c.div(2);
      return {
        tex: `${koefTex(c, true)}\\sqrt{x}`, a: `${koefA(c)}*sqrt(x)`, abl: `${koefA(d)}/sqrt(x)`, ablTex: `\\frac{${d.ganz ? d.tex() : `${d.z}`}}{${d.ganz ? '' : d.n}\\sqrt{x}}`.replace('{}', '{1}'),
        regel: '\\(\\sqrt{x} = x^{\\frac{1}{2}}\\), also \\((\\sqrt{x})\' = \\frac{1}{2} x^{-\\frac{1}{2}} = \\frac{1}{2\\sqrt{x}}\\).',
        fehler: [{ a: `${koefA(c)}/(2*x)`, h: 'Schreibe \\(\\sqrt{x}\\) als \\(x^{\\frac{1}{2}}\\) und nutze die Potenzregel.' }, { a: `${koefA(d)}*sqrt(x)`, h: 'Der Exponent wird um 1 kleiner: \\(\\frac{1}{2} - 1 = -\\frac{1}{2}\\).' }, { a: `${koefA(c)}/sqrt(x)`, h: 'Der Exponent \\(\\frac{1}{2}\\) kommt als Faktor nach vorne – das halbiert den Vorfaktor.' }, { a: `${koefA(c)}*sqrt(x)`, h: 'Hier ist nichts passiert – leite wirklich ab: \\(x^{\\frac{1}{2}}\\) wird zu \\(\\frac{1}{2} x^{-\\frac{1}{2}}\\).' }],
        tipp2: `Schreibe \\(${koefTex(c, true)}\\sqrt{x} = ${c.tex()} \\cdot x^{\\frac{1}{2}}\\), wende die Potenzregel an und schreibe das Ergebnis wieder mit Wurzel.`,
      };
    }
    case 'bruch': {
      const n = zufall(1, 3);
      const d = c.mul(-n);
      return {
        tex: `\\frac{${c.ganz ? c.tex() : c.z}}{${c.ganz ? '' : c.n}x${n === 1 ? '' : `^{${n}}`}}`, a: `${koefA(c)}/x^${n}`,
        abl: `${koefA(d)}/x^${n + 1}`, ablTex: `${d.vz < 0 ? '-' : ''}\\frac{${d.abs().z}}{${d.abs().n === 1 ? '' : d.abs().n}x^{${n + 1}}}`,
        regel: `\\(\\frac{1}{x${n === 1 ? '' : `^{${n}}`}} = x^{-${n}}\\), Potenzregel: \\((x^{-${n}})' = -${n === 1 ? '' : `${n} `}x^{-${n + 1}}\\).`,
        fehler: [{ a: `${koefA(c.mul(-n))}/x^${n - 1}`, h: `Der Exponent wird kleiner: \\(-${n} - 1 = -${n + 1}\\).` }, { a: `${koefA(c.mul(n))}/x^${n + 1}`, h: 'Achte auf das Minus: Der Exponent ist negativ.' }, { a: `${koefA(c)}*x^(-${n})`, h: `Das ist nur die Umformung \\(\\frac{1}{x^{${n}}} = x^{-${n}}\\). Jetzt noch nach der Potenzregel ableiten.` }, { a: '0', h: 'Nicht Zähler und Nenner einzeln ableiten (Zahl wird 0). Schreibe den Bruch als Potenz mit negativem Exponenten und leite diese ab.' }, { a: `${koefA(c)}/(${n}*x^${n - 1})`, h: 'Nicht nur den Nenner ableiten. Schreibe den Bruch als Potenz mit negativem Exponenten und wende die Potenzregel an.' }],
        tipp2: `Schreibe den Bruch mit negativem Exponenten: \\(${c.tex()} \\cdot x^{-${n}}\\). Leite diese Potenz ab: Exponent \\(-${n}\\) als Faktor nach vorne, Exponent um 1 verringern.`,
      };
    }
    case 'param': {
      // Vorfaktor ist eine feste Zahl wie π oder √2
      const [kt, ka] = wahl([['\\pi ', 'pi'], ['\\pi ', 'pi'], ['\\mathrm{e}\\,', 'e'], ['\\sqrt{2}\\,', 'sqrt(2)']]);
      const n = zufall(2, 6), k = nichtNull(-4, 5), d = k * n;
      const f = (z) => (z === 1 ? '' : z === -1 ? '-' : String(z));
      return {
        tex: `${f(k)}${kt}x^{${n}}`, a: `(${k})*${ka}*x^${n}`, abl: `(${d})*${ka}*x^${n - 1}`, ablTex: `${f(d)}${kt}x${n === 2 ? '' : `^{${n - 1}}`}`,
        regel: `\\(${kt.replace('\\,', '').trim()}\\) ist eine feste Zahl. Sie bleibt wie jeder Zahlfaktor stehen.`,
        fehler: [
          { a: `(${d})*x^${n - 1}`, h: `Der Faktor \\(${kt.replace('\\,', '').trim()}\\) fehlt. Er bleibt stehen.` },
          { a: `(${k})*x^${n}`, h: 'Die feste Zahl wird nicht abgeleitet und auch nicht weggelassen: Sie ist ein Faktor.' },
          { a: `(${k})*${ka}*x^${n - 1}`, h: `Der Exponent \\(${n}\\) kommt als Faktor nach vorne.` },
        ],
        tipp2: `Der Faktor \\(${f(k)}${kt.replace('\\,', '').trim()}\\) bleibt stehen, nur \\(x^{${n}}\\) wird mit der Potenzregel abgeleitet.`,
      };
    }
    case 'pkonst': {
      const [kt, ka] = wahl([['\\pi', 'pi'], ['\\mathrm{e}', 'e']]);
      const e = wahl([2, 3]), k = wahl([1, 1, 2, -1, -3]);
      const f = k === 1 ? '' : k === -1 ? '-' : String(k);
      return {
        tex: `${f}${kt}^{${e}}`, a: `(${k})*${ka}^${e}`, abl: '0', ablTex: '0',
        regel: `\\(${kt}^{${e}}\\) ist eine feste Zahl ohne \\(x\\) und fällt beim Ableiten weg.`,
        fehler: [{ a: `(${k * e})*${ka}^${e - 1}`, h: `\\(${kt}\\) ist keine Variable, sondern eine feste Zahl. Die Potenzregel gilt nur für die Variable \\(x\\).` }, { a: `(${k})*${ka}^${e}`, h: 'Der Summand enthält kein \\(x\\): Seine Ableitung ist 0.' }],
        tipp2: `Kommt in \\(${f}${kt}^{${e}}\\) ein \\(x\\) vor? Wenn nein, ändert sich der Wert nicht, wenn \\(x\\) wächst.`,
      };
    }
    case 'ln': {
      const f = koefTex(c, true);
      return {
        tex: `${f}\\ln(x)`, a: `${koefA(c)}*ln(x)`, abl: `${koefA(c)}/x`, ablTex: c.ganz ? `\\frac{${c.tex()}}{x}` : `${c.vz < 0 ? '-' : ''}\\frac{${c.abs().z}}{${c.n}x}`,
        regel: '\\((\\ln x)\' = \\frac{1}{x}\\), der Faktor bleibt stehen.',
        fehler: [{ a: `${koefA(c)}*ln(x)`, h: 'Hier ist nichts passiert: \\(\\ln(x)\\) wird beim Ableiten zu \\(\\frac{1}{x}\\).' }, { a: `${koefA(c)}*e^x`, h: '\\(\\mathrm{e}^x\\) bleibt beim Ableiten gleich, nicht \\(\\ln(x)\\). Es gilt \\((\\ln x)\' = \\frac{1}{x}\\).' }, { a: `${koefA(c)}*x`, h: 'Die Ableitung ist der Kehrwert: \\(\\frac{1}{x}\\), nicht \\(x\\).' }],
        tipp2: `Der Faktor \\(${c.tex()}\\) bleibt stehen, nur \\(\\ln(x)\\) wird abgeleitet.`,
      };
    }
    case 'bruch1': {
      const k = nichtNull(-6, 7);
      return {
        tex: `\\frac{${k}}{x}`, a: `(${k})/x`, abl: `(${-k})/x^2`, ablTex: `${k > 0 ? '-' : ''}\\frac{${Math.abs(k)}}{x^{2}}`,
        regel: '\\(\\frac{1}{x} = x^{-1}\\), Potenzregel: \\((x^{-1})\' = -x^{-2} = -\\frac{1}{x^2}\\).',
        fehler: [{ a: `(${k})/x^2`, h: 'Achte auf das Minus: Der Exponent \\(-1\\) kommt als Faktor nach vorne.' }, { a: '0', h: 'Nicht Zähler und Nenner einzeln ableiten. Schreibe den Bruch als \\(x^{-1}\\).' }, { a: `(${k})*ln(x)`, h: 'Das wäre der umgekehrte Weg: \\((\\ln x)\' = \\frac{1}{x}\\).' }],
        tipp2: `Schreibe \\(\\frac{${k}}{x} = ${k} \\cdot x^{-1}\\) und wende die Potenzregel an.`,
      };
    }
    case 'wurzel3': {
      const k = nichtNull(-6, 6), d = B(k, 3);
      const f = k === 1 ? '' : k === -1 ? '-' : String(k);
      return {
        tex: `${f}\\sqrt[3]{x}`, a: `(${k})*x^(1/3)`, abl: `(${k})/3*x^(-2/3)`, ablTex: `${k < 0 ? '-' : ''}\\frac{${d.abs().z}}{${d.n === 1 ? '' : d.n}\\sqrt[3]{x^{2}}}`,
        regel: '\\(\\sqrt[3]{x} = x^{\\frac{1}{3}}\\), also \\((x^{\\frac{1}{3}})\' = \\frac{1}{3}x^{-\\frac{2}{3}}\\).',
        fehler: [{ a: `(${k})/3*x^(2/3)`, h: 'Von \\(\\frac{1}{3}\\) wird 1 abgezogen: Der neue Exponent ist \\(-\\frac{2}{3}\\).' }, { a: `(${k})*x^(-2/3)`, h: 'Der Faktor \\(\\frac{1}{3}\\) vom Exponenten fehlt.' }],
        tipp2: `Schreibe \\(${f}\\sqrt[3]{x} = ${k} \\cdot x^{\\frac{1}{3}}\\). Als Eingabe geht auch die Potenzschreibweise, z. B. x^(-2/3).`,
      };
    }
    case 'xwurzel': {
      const k = nichtNull(-4, 6), d = B(3 * k, 2);
      const f = k === 1 ? '' : k === -1 ? '-' : String(k);
      return {
        tex: `${f}x\\sqrt{x}`, a: `(${k})*x*sqrt(x)`, abl: `(${3 * k})/2*sqrt(x)`, ablTex: d.ganz ? `${d.eq(1) ? '' : d.tex()}\\sqrt{x}` : `${d.tex()}\\sqrt{x}`,
        regel: '\\(x\\sqrt{x} = x^1 \\cdot x^{\\frac{1}{2}} = x^{\\frac{3}{2}}\\). Erst zu einer Potenz zusammenfassen, dann ableiten.',
        fehler: [{ a: `(${k})/(2*sqrt(x))`, h: 'Bei einem Produkt darf man nicht jeden Faktor einzeln ableiten. Fasse zuerst zu \\(x^{\\frac{3}{2}}\\) zusammen.' }, { a: `(${k})*sqrt(x)`, h: 'Der Exponent \\(\\frac{3}{2}\\) kommt als Faktor nach vorne.' }],
        tipp2: `\\(${f}x\\sqrt{x} = ${k} \\cdot x^{\\frac{3}{2}}\\). Potenzregel: Exponent nach vorne, dann um 1 verringern.`,
      };
    }
    case 'kehrwurzel': {
      const k = nichtNull(-6, 6), d = B(-k, 2);
      return {
        tex: `\\frac{${k}}{\\sqrt{x}}`, a: `(${k})/sqrt(x)`, abl: `(${-k})/2*x^(-3/2)`, ablTex: `${d.vz < 0 ? '-' : ''}\\frac{${d.abs().z}}{${d.n === 1 ? '' : d.n}x\\sqrt{x}}`,
        regel: '\\(\\frac{1}{\\sqrt{x}} = x^{-\\frac{1}{2}}\\). Potenzregel: \\((x^{-\\frac{1}{2}})\' = -\\frac{1}{2}x^{-\\frac{3}{2}}\\).',
        fehler: [{ a: `(${k})/2*x^(-3/2)`, h: 'Achte auf das Minus: Der Exponent \\(-\\frac{1}{2}\\) kommt als Faktor nach vorne.' }, { a: `(${-k})/2*x^(-1/2)`, h: 'Der Exponent wird um 1 kleiner: \\(-\\frac{1}{2} - 1 = -\\frac{3}{2}\\).' }],
        tipp2: `Schreibe \\(\\frac{${k}}{\\sqrt{x}} = ${k} \\cdot x^{-\\frac{1}{2}}\\) und wende die Potenzregel an.`,
      };
    }
    case 'sin': return {
      tex: `${koefTex(c, true)}\\sin(x)`, a: `${koefA(c)}*sin(x)`, abl: `${koefA(c)}*cos(x)`, ablTex: `${koefTex(c, true)}\\cos(x)`,
      regel: '\\(\\sin\'(x) = \\cos(x)\\)', fehler: [{ a: `-${koefA(c)}*cos(x)`, h: '\\(\\sin\'(x) = \\cos(x)\\) – ohne Minus.' }, { a: `${koefA(c)}*sin(x)`, h: 'Hier ist nichts passiert – \\(\\sin\\) wird beim Ableiten zu \\(\\cos\\).' }, { a: `-${koefA(c)}*sin(x)`, h: 'Das ist die Ableitung des Kosinus. Beim Sinus kommt \\(\\cos(x)\\) heraus.' }],
      tipp2: `Der Faktor \\(${c.tex()}\\) bleibt stehen, nur \\(\\sin(x)\\) wird abgeleitet.`,
    };
    case 'cos': return {
      tex: `${koefTex(c, true)}\\cos(x)`, a: `${koefA(c)}*cos(x)`, abl: `-${koefA(c)}*sin(x)`, ablTex: `${koefTex(c.neg(), true)}\\sin(x)`,
      regel: '\\(\\cos\'(x) = -\\sin(x)\\)', fehler: [{ a: `${koefA(c)}*sin(x)`, h: '\\(\\cos\'(x) = -\\sin(x)\\) – mit Minus.' }, { a: `${koefA(c)}*cos(x)`, h: 'Hier ist nichts passiert – \\(\\cos\\) wird beim Ableiten zu \\(-\\sin\\).' }, { a: `-${koefA(c)}*cos(x)`, h: 'Beim Ableiten wechselt \\(\\cos\\) zu \\(\\sin\\) (mit Minus), es bleibt nicht beim Kosinus.' }],
      tipp2: `Der Faktor \\(${c.tex()}\\) bleibt stehen, nur \\(\\cos(x)\\) wird abgeleitet – dabei kommt ein Minus ins Spiel. Achte auf das Vorzeichen des Faktors.`,
    };
    case 'exp': return {
      tex: `${koefTex(c, true)}\\mathrm{e}^{x}`, a: `${koefA(c)}*e^x`, abl: `${koefA(c)}*e^x`, ablTex: `${koefTex(c, true)}\\mathrm{e}^{x}`,
      regel: '\\((\\mathrm{e}^x)\' = \\mathrm{e}^x\\)', fehler: [{ a: `${koefA(c)}*x*e^(x-1)`, h: 'Die Potenzregel gilt nur für \\(x^n\\). Die e-Funktion bleibt beim Ableiten gleich.' }, { a: `${koefA(c)}*x*e^x`, h: 'Hier steht \\(x\\) im Exponenten, nicht in der Basis: Es kommt kein Faktor \\(x\\) dazu.' }, { a: '0', h: '\\(\\mathrm{e}^x\\) enthält \\(x\\) – es ist keine Konstante und fällt nicht weg.' }],
      tipp2: `Der Faktor \\(${c.tex()}\\) bleibt stehen. \\(\\mathrm{e}^{x}\\) hat die besondere Eigenschaft, dass seine Ableitung wieder \\(\\mathrm{e}^{x}\\) ist.`,
    };
  }
}

// Aufgaben ohne gewählte Art (Klassenarbeit, gemischtes Üben)
const ARTEN = {
  leicht: [['potenz', 'potenz', 'linear', 'konstante'], ['potenz', 'linear', 'konstante'], ['potenz', 'potenz', 'konstante']],
  mittel: [['potenz', 'wurzel', 'konstante'], ['potenz', 'bruch', 'linear'], ['potenz', 'potenz', 'wurzel'], ['bruch', 'potenz', 'konstante'], ['kette']],
  schwer: [['potenz', 'sin', 'konstante'], ['cos', 'potenz', 'linear'], ['exp', 'potenz', 'wurzel'], ['produkt'], ['produkt'], ['sin', 'bruch'], ['kette'], ['kette'], ['lnprodukt'], ['quotient']],
};

const fk = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k));
const pm = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const G = {
  sin: { tex: '\\sin(x)', a: 'sin(x)', abl: 'cos(x)', ablTex: '\\cos(x)' },
  cos: { tex: '\\cos(x)', a: 'cos(x)', abl: '-sin(x)', ablTex: '-\\sin(x)' },
  exp: { tex: '\\mathrm{e}^{x}', a: 'e^x', abl: 'e^x', ablTex: '\\mathrm{e}^{x}' },
  ln: { tex: '\\ln(x)', a: 'ln(x)', abl: '1/x', ablTex: '\\frac{1}{x}' },
};

// erster Faktor u je Stufe: Potenz, lineare Klammer, quadratische Klammer
function faktorU(stufe) {
  if (stufe === 'leicht') {
    const n = zufall(1, 3), k = wahl([1, 1, 2, 3, 4, 5, -1, -2]);
    const d = k * n;
    return {
      tex: `${fk(k)}${n === 1 ? 'x' : `x^{${n}}`}`, a: `(${k})*x^${n}`, abl: `(${d})*x^${n - 1}`,
      ablTex: n === 1 ? String(k) : `${fk(d)}x${n === 2 ? '' : `^{${n - 1}}`}`, summe: false,
    };
  }
  const b = nichtNull(-6, 6);
  if (stufe === 'mittel' || wahl([0, 1])) {
    const k = stufe === 'mittel' ? nichtNull(-4, 5) : 1;
    if (stufe === 'mittel') return { tex: `(${fk(k)}x ${pm(b)})`, a: `((${k})*x+(${b}))`, abl: String(k), ablTex: String(k), summe: false };
    const q = nichtNull(-5, 5);
    return { tex: `(x^{2} ${pm(q)}x + ${Math.abs(b)})`.replace(' 1x', ' x'), a: `(x^2+(${q})*x+${Math.abs(b)})`, abl: `2*x+(${q})`, ablTex: `(2x ${pm(q)})`, summe: true };
  }
  const k = wahl([2, 3, -2, -3]);
  return { tex: `(${fk(k)}x^{2} ${pm(b)})`, a: `((${k})*x^2+(${b}))`, abl: `(${2 * k})*x`, ablTex: `${2 * k}x`, summe: false };
}

function produkt(stufe, mitLn = false) {
  const g = mitLn ? 'ln' : wahl(['sin', 'cos', 'exp']);
  const u = faktorU(mitLn && stufe === 'schwer' ? wahl(['leicht', 'leicht', 'mittel']) : stufe);
  const v = G[g];
  const klammer = (t) => (t.startsWith('-') ? `\\left(${t}\\right)` : t);
  const s1 = u.ablTex === '1' ? v.tex : u.ablTex === '-1' ? `-${v.tex}` : `${u.ablTex} \\cdot ${v.tex}`;
  return { g, u, v, tex: `${u.tex} \\cdot ${v.tex}`, a: `${u.a}*${v.a}`, abl: `(${u.abl})*${v.a}+${u.a}*(${v.abl})`, ablTex: `${s1} + ${klammer(u.tex)} \\cdot ${klammer(v.ablTex)}` };
}

// Schritt mit einem oder mehreren Termen; faelle = [{ a: Vergleichsterm, h: Hinweis }] für das erste Feld
function termFeld({ id, titel, frage, label, soll, solltex, tipps, faelle = [], regel }) {
  return {
    id, titel, frage, _term: soll,
    eingabe: { art: 'felder', felder: [{ name: 't', label, breit: true }] },
    pruefe: (w) => {
      if (termGleich(w.t, soll)) return { ok: true };
      const f = faelle.find((x) => termGleich(w.t, x.a));
      return { ok: false, hinweis: f ? f.h : regel };
    },
    tipps, loesung: solltex, loesungWert: true, zusammenfassung: () => solltex,
  };
}

function ausSchritten(text, tex, f, abl, schritte, teile) {
  const fertig = [];
  return {
    text, tex, grafik: null, loesung: abl, f, ...(teile ? { teile } : {}),
    naechster() { const s = schritte[fertig.length]; if (!s) return null; fertig.push(1); return s; },
  };
}

const KETTE_REGEL = 'Kettenregel: äußere Ableitung (innere Funktion unverändert stehen lassen) mal innere Ableitung.';

// Kettenregel: f(x) = k · g(v(x))
function kette(stufe, nurLn = false) {
  let inner, aussen;
  const lin = () => { const m = wahl([2, 3, 4, 5, -2, -3, -1]), b = nichtNull(-7, 7); return { tex: `${fk(m)}x ${pm(b)}`, a: `((${m})*x+(${b}))`, abl: `${m}`, ablTex: `${m}` }; };
  const linPos = () => { const m = wahl([2, 3, 4, 5]), b = zufall(1, 9); return { tex: `${m}x + ${b}`, a: `(${m}*x+(${b}))`, abl: `${m}`, ablTex: `${m}` }; };
  const quad = () => { const b = nichtNull(-6, 6), q = stufe === 'schwer' ? wahl([1, 2, 3, -1]) : 1; return { tex: `${fk(q)}x^{2} ${pm(b)}`, a: `((${q})*x^2+(${b}))`, abl: `(${2 * q})*x`, ablTex: `${2 * q}x` }; };
  if (nurLn) {
    inner = wahl([0, 1]) ? linPos() : (() => { const b = zufall(1, 9); return { tex: `x^{2} + ${b}`, a: `(x^2+${b})`, abl: '2*x', ablTex: '2x' }; })();
    aussen = 'ln';
  } else if (stufe === 'leicht') { inner = lin(); aussen = 'potenz'; }
  else if (stufe === 'mittel') {
    aussen = wahl(['exp', 'sin', 'cos', 'potenz', 'wurzel']);
    if (aussen === 'potenz') inner = quad();
    else if (aussen === 'wurzel') inner = linPos();
    else {
      const m = wahl([2, 3, 4, 5, -2, -3]), b = aussen === 'exp' ? zufall(-4, 4) : wahl([0, 0, 1, -2, 3]);
      inner = { tex: `${fk(m)}x${b ? ` ${pm(b)}` : ''}`, a: `((${m})*x+(${b}))`, abl: `${m}`, ablTex: `${m}` };
    }
  } else {
    aussen = wahl(['exp', 'cos', 'sin', 'kehr', 'potenz', 'wurzel']);
    if (aussen === 'kehr') inner = lin();
    else if (aussen === 'potenz') { const b = nichtNull(-6, 6); inner = { tex: `x^{3} ${pm(b)}x`, a: `(x^3+(${b})*x)`, abl: `3*x^2+(${b})`, ablTex: `3x^{2} ${pm(b)}` }; if (Math.abs(b) === 1) inner.tex = `x^{3} ${b < 0 ? '-' : '+'} x`; }
    else if (aussen === 'wurzel') { const b = zufall(1, 9); inner = { tex: `x^{2} + ${b}`, a: `(x^2+${b})`, abl: '2*x', ablTex: '2x' }; }
    else inner = quad();
  }
  const k = nurLn ? wahl([1, 1, 2, 3, -2, 5]) : stufe === 'leicht' ? 1 : wahl([1, 2, 3, -1, -2, 4]);
  const n = aussen === 'potenz' ? zufall(stufe === 'leicht' ? 2 : 3, stufe === 'schwer' ? 4 : 6) : aussen === 'kehr' ? zufall(1, 3) : 0;
  const u = inner.a, klam = `(${inner.tex})`;
  const v = inner.ablTex.startsWith('-') ? `\\left(${inner.ablTex}\\right)` : inner.ablTex;
  const zahl = (z) => fk(z);
  let tex, a, aussenAbl, ablTex, ohneInnen, regelAussen;
  if (aussen === 'potenz') {
    tex = `${fk(k)}\\left(${inner.tex}\\right)^{${n}}`; a = `(${k})*${u}^${n}`; aussenAbl = `(${k * n})*${u}^${n - 1}`;
    ablTex = `${k * n}\\left(${inner.tex}\\right)${n === 2 ? '' : `^{${n - 1}}`} \\cdot ${v}`; regelAussen = `Außen steht „hoch ${n}“: \\((\\square^{${n}})' = ${n}\\,\\square^{${n - 1}}\\).`;
  } else if (aussen === 'kehr') {
    tex = `\\frac{${k}}{${klam}^{${n}}}`.replace(`${klam}^{1}`, inner.tex); a = `(${k})/${u}^${n}`; aussenAbl = `(${-k * n})/${u}^${n + 1}`;
    ablTex = `\\frac{${-k * n}}{\\left(${inner.tex}\\right)^{${n + 1}}} \\cdot ${v}`; regelAussen = `Schreibe den Bruch als \\(${k} \\cdot (\\ldots)^{-${n}}\\). Außen steht dann „hoch \\(-${n}\\)“.`;
  } else if (aussen === 'exp') {
    tex = `${fk(k)}\\mathrm{e}^{${inner.tex}}`; a = `(${k})*e^${u}`; aussenAbl = a;
    ablTex = `${zahl(k)}\\mathrm{e}^{${inner.tex}} \\cdot ${v}`; regelAussen = 'Außen steht die e-Funktion: \\((\\mathrm{e}^{\\square})\' = \\mathrm{e}^{\\square}\\).';
  } else if (aussen === 'sin' || aussen === 'cos') {
    tex = `${fk(k)}\\${aussen}\\left(${inner.tex}\\right)`; a = `(${k})*${aussen}${u}`; aussenAbl = aussen === 'sin' ? `(${k})*cos${u}` : `(${-k})*sin${u}`;
    ablTex = aussen === 'sin' ? `${zahl(k)}\\cos\\left(${inner.tex}\\right) \\cdot ${v}` : `${zahl(-k)}\\sin\\left(${inner.tex}\\right) \\cdot ${v}`;
    regelAussen = aussen === 'sin' ? 'Außen steht der Sinus: \\((\\sin \\square)\' = \\cos \\square\\).' : 'Außen steht der Kosinus: \\((\\cos \\square)\' = -\\sin \\square\\).';
  } else if (aussen === 'wurzel') {
    tex = `${fk(k)}\\sqrt{${inner.tex}}`; a = `(${k})*sqrt${u}`; aussenAbl = `(${k})/(2*sqrt${u})`;
    ablTex = `\\frac{${k}}{2\\sqrt{${inner.tex}}} \\cdot ${v}`; regelAussen = 'Außen steht die Wurzel: \\((\\sqrt{\\square})\' = \\frac{1}{2\\sqrt{\\square}}\\).';
  } else {
    tex = `${fk(k)}\\ln\\left(${inner.tex}\\right)`; a = `(${k})*ln${u}`; aussenAbl = `(${k})/${u}`;
    ablTex = `\\frac{${k}}{${inner.tex}} \\cdot ${v}`; regelAussen = 'Außen steht der natürliche Logarithmus: \\((\\ln \\square)\' = \\frac{1}{\\square}\\).';
  }
  const abl = `${aussenAbl}*(${inner.abl})`;
  const schritte = [
    termFeld({ id: 's00', titel: 'Innere Funktion ableiten', frage: `\\(f(x) = ${tex}\\) ist verkettet. Die innere Funktion ist \\(v(x) = ${inner.tex}\\). Bestimme \\(v'(x)\\).`, label: "v'(x) =", soll: inner.abl,
      solltex: `\\(v'(x) = ${inner.ablTex}\\)`, faelle: [{ a: u, h: 'Das ist die innere Funktion selbst. Leite sie ab.' }], regel: 'Leite nur die innere Funktion ab: Potenzregel, eine Zahl ohne \\(x\\) fällt weg.',
      tipps: ['Die innere Funktion ist das, was „in der Klammer“ bzw. im Exponenten oder unter der Wurzel steht.', `Leite \\(${inner.tex}\\) Summand für Summand ab.`] }),
    termFeld({ id: 'f1', titel: 'Kettenregel anwenden', frage: "Kettenregel: äußere Ableitung mal innere Ableitung. Wie lautet \\(f'(x)\\)?", label: "f'(x) =", soll: abl,
      solltex: `\\(f'(x) = ${ablTex}\\)`, regel: KETTE_REGEL,
      faelle: [
        { a: aussenAbl, h: `Die innere Ableitung fehlt: Du musst noch mit \\(v'(x) = ${inner.ablTex}\\) multiplizieren.` },
        { a: inner.abl, h: 'Das ist nur die innere Ableitung. Sie wird mit der äußeren Ableitung multipliziert.' },
        { a: `${a}*(${inner.abl})`, h: 'Du hast die äußere Funktion noch nicht abgeleitet.' },
        { a, h: 'Das ist die Funktion selbst. Leite sie ab.' },
      ],
      tipps: [KETTE_REGEL, `${regelAussen} Danach noch mal \\(v'(x)\\).`] }),
  ];
  return ausSchritten('Bilde die Ableitung.', `f(x) = ${tex}`, a, abl, schritte, [{ a: u, abl: inner.abl }]);
}

// Quotientenregel: f = u / v
function quotient(stufe) {
  let u, v;
  const t = (tex, a, abl, ablTex) => ({ tex, a, abl, ablTex });
  const linear = (m, b) => t(`${fk(m)}x${b ? ` ${pm(b)}` : ''}`, `((${m})*x+(${b}))`, `${m}`, `${m}`);
  if (stufe === 'leicht') {
    const m = nichtNull(-4, 5), c = nichtNull(-6, 6);
    let b; do b = zufall(-6, 6); while (b === m * c);
    u = linear(m, b); v = linear(1, c);
  } else if (stufe === 'mittel') {
    if (wahl([0, 1])) { const c = nichtNull(-6, 6), k = wahl([1, 2, 3]); u = t(`${fk(k)}x^{2}`, `(${k})*x^2`, `(${2 * k})*x`, `${2 * k}x`); v = linear(1, c); }
    else { const c = zufall(1, 9); u = linear(nichtNull(-4, 4), zufall(-5, 5)); v = t(`x^{2} + ${c}`, `(x^2+${c})`, '2*x', '2x'); }
  } else {
    const art = wahl(['exp', 'sin', 'cos', 'quad']), c = nichtNull(-4, 4);
    if (art === 'exp') { u = t('\\mathrm{e}^{x}', 'e^x', 'e^x', '\\mathrm{e}^{x}'); v = linear(1, c); }
    else if (art === 'quad') { const k = zufall(1, 9); let d; do d = nichtNull(-4, 4); while (d * d + k === 0); u = t(`x^{2} + ${k}`, `(x^2+${k})`, '2*x', '2x'); v = linear(1, -d); }
    else { u = t(G[art].tex, G[art].a, G[art].abl, G[art].ablTex); v = wahl([0, 1]) ? linear(1, 0) : t('x^{2}', 'x^2', '2*x', '2x'); }
  }
  const a = `${u.a}/${v.a}`, abl = `((${u.abl})*${v.a}-${u.a}*(${v.abl}))/${v.a}^2`;
  const kl = (x) => (/[+-]/.test(x.replace(/^-/, '')) || x.startsWith('-') ? `\\left(${x}\\right)` : x);
  const ablTex = `\\frac{${u.ablTex === '1' ? '' : `${u.ablTex.startsWith('-') ? `(${u.ablTex})` : u.ablTex} \\cdot `}${kl(v.tex)} - ${kl(u.tex)}${v.ablTex === '1' ? '' : ` \\cdot ${kl(v.ablTex)}`}}{\\left(${v.tex}\\right)^{2}}`;
  const tex = `f(x) = \\frac{${u.tex}}{${v.tex}}`;
  const RQ = "Quotientenregel: \\(f' = \\frac{u' \\cdot v - u \\cdot v'}{v^2}\\).";
  const einzel = (id, name, o, andere) => termFeld({ id, titel: `${name} ableiten`, frage: `\\(${tex}\\). Zähler \\(u = ${u.tex}\\), Nenner \\(v = ${v.tex}\\). Bestimme \\(${name === 'Zähler' ? "u'" : "v'"}\\).`,
    label: name === 'Zähler' ? "u' =" : "v' =", soll: o.abl, solltex: `\\(${name === 'Zähler' ? "u'" : "v'"} = ${o.ablTex}\\)`, regel: `Leite nur den ${name} \\(${o.tex}\\) ab.`,
    faelle: [{ a: o.a, h: `Das ist der ${name} selbst. Leite ihn ab.` }, { a: andere.abl, h: `Das ist die Ableitung des anderen Teils. Gefragt ist der ${name}.` }],
    tipps: [`Leite \\(${o.tex}\\) einzeln ab, ohne den Bruch zu beachten.`, 'Nutze die Ableitungstabelle und die Potenzregel. Eine Zahl ohne \\(x\\) fällt weg.'] });
  const schritte = [
    einzel('s000', 'Zähler', u, v), einzel('s001', 'Nenner', v, u),
    termFeld({ id: 'f1', titel: 'Quotientenregel anwenden', frage: "Setze in die Quotientenregel ein. Wie lautet \\(f'(x)\\)? Du musst nicht vereinfachen.", label: "f'(x) =", soll: abl, solltex: `\\(f'(x) = ${ablTex}\\)`, regel: RQ,
      faelle: [
        { a: `(${u.a}*(${v.abl})-(${u.abl})*${v.a})/${v.a}^2`, h: 'Die Reihenfolge im Zähler ist vertauscht: zuerst \\(u\' \\cdot v\\), dann minus \\(u \\cdot v\'\\).' },
        { a: `((${u.abl})*${v.a}+${u.a}*(${v.abl}))/${v.a}^2`, h: 'Im Zähler steht ein Minus. Das Plus gehört zur Produktregel.' },
        { a: `((${u.abl})*${v.a}-${u.a}*(${v.abl}))/${v.a}`, h: 'Der Nenner wird quadriert: \\(v^2\\).' },
        { a: `(${u.abl})/(${v.abl})`, h: 'Zähler und Nenner darf man nicht einzeln ableiten. Nutze die Quotientenregel.' },
      ],
      tipps: [RQ, 'Setze Klammern: Zähler der Ableitung in eine Klammer, dann durch \\((v)^2\\) teilen.'] }),
  ];
  return ausSchritten('Bilde die Ableitung mit der Quotientenregel.', tex, a, abl, schritte, [{ a: u.a, abl: u.abl }, { a: v.a, abl: v.abl }]);
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(PLAENE));
  const plan = wahl(PLAENE[art]?.[stufe] || ARTEN[stufe] || ARTEN.mittel);
  const fertig = [];

  if (plan[0] === 'kette') return kette(stufe);
  if (plan[0] === 'lnkette') return kette(stufe, true);
  if (plan[0] === 'quotient') return quotient(stufe);
  if (plan[0] === 'produkt' || plan[0] === 'lnprodukt') {
    const p = produkt(stufe, plan[0] === 'lnprodukt');
    const S = [
      () => ({
        id: 'uv', titel: 'Produktregel: Faktoren ableiten',
        frage: `\\(f(x) = ${p.tex}\\). Setze \\(u = ${p.u.tex}\\) und \\(v = ${p.v.tex}\\). Wie lauten \\(u'\\) und \\(v'\\)?`,
        eingabe: { art: 'felder', felder: [{ name: 'u', label: "u' =", breit: true }, { name: 'v', label: "v' =", breit: true }] },
        _antwort: { u: p.u.abl, v: p.v.abl },
        pruefe: (w) => {
          const u = termGleich(w.u, p.u.abl), v = termGleich(w.v, p.v.abl);
          if (u && v) return { ok: true };
          if (!u) {
            if (termGleich(w.u, p.u.a)) return { ok: false, hinweis: `\\(u = ${p.u.tex}\\) ist nur abgeschrieben – leite es ab.` };
            if (termGleich(w.u, '0')) return { ok: false, hinweis: '\\(u\\) enthält \\(x\\) und ist keine Konstante.' };
            return { ok: false, hinweis: 'Prüfe \\(u\'\\) mit der Potenzregel: Exponent als Faktor nach vorne, dann um 1 verringern.' };
          }
          if (termGleich(w.v, p.v.a)) return { ok: false, hinweis: `\\(v = ${p.v.tex}\\) ist nur abgeschrieben – leite es ab.` };
          if (p.g === 'cos' && termGleich(w.v, 'sin(x)')) return { ok: false, hinweis: '\\(\\cos\'(x) = -\\sin(x)\\) – das Minus nicht vergessen.' };
          if (p.g === 'sin' && termGleich(w.v, '-cos(x)')) return { ok: false, hinweis: '\\(\\sin\'(x) = \\cos(x)\\) – ohne Minus.' };
          if (p.g === 'ln' && termGleich(w.v, 'e^x')) return { ok: false, hinweis: '\\((\\ln x)\' = \\frac{1}{x}\\). Die e-Funktion ist die Umkehrfunktion, nicht die Ableitung.' };
          if (p.g === 'exp' && termGleich(w.v, 'x*e^(x-1)')) return { ok: false, hinweis: 'Die e-Funktion bleibt beim Ableiten gleich. Die Potenzregel gilt nur für \\(x^n\\).' };
          return { ok: false, hinweis: 'Prüfe \\(v\'\\).' };
        },
        tipps: ['Leite jeden Faktor einzeln ab.', `\\(u = ${p.u.tex}\\) leitest du mit der Potenzregel ab, \\(v = ${p.v.tex}\\) kennst du aus der Ableitungstabelle.`],
        loesung: `\\(u' = ${p.u.ablTex},\\; v' = ${p.v.ablTex}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(u' = ${p.u.ablTex},\\; v' = ${p.v.ablTex}\\)`,
      }),
      () => ({
        id: 'f1', titel: 'Zusammensetzen', _term: p.abl,
        frage: "Produktregel: \\(f'(x) = u' \\cdot v + u \\cdot v'\\)",
        eingabe: { art: 'felder', felder: [{ name: 't', label: "f'(x) =", breit: true }] },
        pruefe: (w) => {
          if (termGleich(w.t, p.abl)) return { ok: true };
          if (termGleich(w.t, `(${p.u.abl})*(${p.v.abl})`)) return { ok: false, hinweis: 'Bei Produkten reicht es nicht, beide Faktoren abzuleiten: \\(u\'v + uv\'\\).' };
          if (termGleich(w.t, `(${p.u.abl})*(${p.v.a})`)) return { ok: false, hinweis: 'Es fehlt der zweite Summand \\(u \\cdot v\'\\).' };
          if (termGleich(w.t, `(${p.u.a})*(${p.v.abl})`)) return { ok: false, hinweis: 'Es fehlt der erste Summand \\(u\' \\cdot v\\).' };
          if (termGleich(w.t, `(${p.u.abl})*(${p.v.a})-(${p.u.a})*(${p.v.abl})`)) return { ok: false, hinweis: 'Die Produktregel hat ein Plus: \\(u\'v + uv\'\\). Das Minus gehört zur Quotientenregel.' };
          if (termGleich(w.t, `(${p.u.a})*(${p.v.a})`)) return { ok: false, hinweis: 'Das ist die Funktion selbst. Leite sie mit der Produktregel ab.' };
          return { ok: false, hinweis: 'Setze \\(u, u\', v, v\'\\) in die Produktregel ein.' };
        },
        tipps: ['Produktregel: \\((u \\cdot v)\' = u\' \\cdot v + u \\cdot v\'\\). Setze \\(u, u\', v, v\'\\) aus Schritt 1 ein.', `\\(${p.u.ablTex} \\cdot ${p.v.tex} + ${p.u.tex} \\cdot \\ldots\\)`],
        loesung: `\\(f'(x) = ${p.ablTex}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(f'(x) = ${p.ablTex}\\)`,
      }),
    ];
    return {
      text: 'Bilde die Ableitung.', tex: `f(x) = ${p.tex}`, grafik: null, loesung: p.abl, f: p.a,
      naechster() { const s = S[fertig.length]; if (!s) return null; fertig.push(1); return s(); },
    };
  }

  // schulübliche Reihenfolge: höchste Potenz zuerst, Zahl am Ende
  const rang = (t) => (t.art === 'konstante' || t.art === 'pkonst' ? -9 : t.art === 'potenz' || t.art === 'param' ? 10 + t.n : t.art === 'linear' ? 1 : 0);
  // zwei Potenzen mit gleichem Exponenten (4x³ − 3x³) würde man im Buch zusammenfassen – neu würfeln
  const baue = () => mischen(plan).map((a) => ({ ...summand(a, stufe), art: a })).map((t) => ({ ...t, n: +((/x\^\{(\d)\}/.exec(t.tex) || [])[1] || 0) }));
  let teile = baue();
  const hoch = () => teile.filter((t) => t.art === 'potenz' || t.art === 'param');
  for (let i = 0; i < 30 && (new Set(hoch().map((t) => t.n)).size < hoch().length || teile.filter((t) => t.art === 'pkonst').length > 1); i++) teile = baue();
  teile.sort((p, q) => rang(q) - rang(p));
  // Potenzen absteigend sortieren sieht schulüblicher aus
  const ftex = teile.map((t, i) => (i === 0 ? t.tex : t.tex.startsWith('-') ? `- ${t.tex.slice(1)}` : `+ ${t.tex}`)).join(' ');
  const fa = teile.map((t) => t.a).join('+');
  const abl = teile.map((t) => `(${t.abl})`).join('+');
  const ablTex = teile.filter((t) => t.ablTex !== '0').map((t, i) => (i === 0 ? t.ablTex : t.ablTex.startsWith('-') ? `- ${t.ablTex.slice(1)}` : `+ ${t.ablTex}`)).join(' ') || '0';

  const schritte = teile.map((t, i) => () => ({
    id: `s${i}`, titel: `Summand ${i + 1} ableiten`, _term: t.abl,
    frage: `Leite \\(${t.tex}\\) ab.`,
    eingabe: { art: 'felder', felder: [{ name: 't', label: '\\left(' + t.tex + "\\right)' =", breit: true }] },
    pruefe: (w) => {
      if (termGleich(w.t, t.abl)) return { ok: true };
      const f = t.fehler?.find((x) => termGleich(w.t, x.a));
      return { ok: false, hinweis: f ? f.h : t.regel };
    },
    tipps: [t.regel, t.tipp2],
    loesung: `\\(\\left(${t.tex}\\right)' = ${t.ablTex}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(\\left(${t.tex}\\right)' = ${t.ablTex}\\)`,
  }));
  schritte.push(() => ({
    id: 'f1', titel: 'Zusammensetzen', _term: abl,
    frage: 'Summenregel: Die Ableitungen der Summanden werden addiert.',
    eingabe: { art: 'felder', felder: [{ name: 't', label: "f'(x) =", breit: true }] },
    pruefe: (w) => {
      if (termGleich(w.t, abl)) return { ok: true };
      // jeder Summand einzeln durch seinen typischen Fehler ersetzt
      for (let i = 0; i < teile.length; i++) {
        const ohne = (ers) => teile.map((t, j) => `(${j === i ? ers : t.abl})`).join('+');
        if (termGleich(w.t, ohne(teile[i].a))) return { ok: false, hinweis: `Der Summand \\(${teile[i].tex}\\) ist noch nicht abgeleitet.` };
        for (const x of teile[i].fehler || []) if (termGleich(w.t, ohne(x.a))) return { ok: false, hinweis: `Bei \\(${teile[i].tex}\\): ${x.h}` };
        if (teile[i].ablTex !== '0' && termGleich(w.t, ohne('0'))) return { ok: false, hinweis: `Die Ableitung von \\(${teile[i].tex}\\) fehlt in deiner Summe.` };
      }
      return { ok: false, hinweis: 'Addiere die abgeleiteten Summanden – Vorzeichen beachten.' };
    },
    tipps: ['Schreibe die Ergebnisse der einzelnen Schritte hintereinander.', `Die ${teile.length} Summanden werden einzeln abgeleitet und mit ihrem Vorzeichen zusammengesetzt.${teile.some((t) => t.art === 'konstante' || t.art === 'pkonst') ? ' Summanden ohne \\(x\\) fallen weg.' : ''}`],
    loesung: `\\(f'(x) = ${ablTex}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(f'(x) = ${ablTex}\\)`,
  }));

  return {
    text: 'Bilde die Ableitung – Summand für Summand.', tex: `f(x) = ${ftex}`, grafik: null, loesung: abl, f: fa, teile,
    naechster() { const s = schritte[fertig.length]; if (!s) return null; fertig.push(1); return s(); },
  };
}
