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
];
const PLAENE = {
  potenz: [['potenz', 'potenz', 'linear', 'konstante'], ['potenz', 'linear', 'konstante'], ['potenz', 'potenz', 'konstante'], ['potenz', 'potenz', 'potenz', 'linear']],
  wurzelbruch: [['potenz', 'wurzel', 'konstante'], ['potenz', 'bruch', 'linear'], ['potenz', 'potenz', 'wurzel'], ['bruch', 'potenz', 'konstante'], ['wurzel', 'bruch']],
  trigexp: [['potenz', 'sin', 'konstante'], ['cos', 'potenz', 'linear'], ['exp', 'potenz', 'konstante'], ['sin', 'cos'], ['exp', 'sin', 'linear']],
  produkt: [['produkt']],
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
        regel: `\\(\\frac{1}{x^{${n}}} = x^{-${n}}\\), Potenzregel: \\((x^{-${n}})' = -${n} x^{-${n + 1}}\\).`,
        fehler: [{ a: `${koefA(c.mul(-n))}/x^${n - 1}`, h: `Der Exponent wird kleiner: \\(-${n} - 1 = -${n + 1}\\).` }, { a: `${koefA(c.mul(n))}/x^${n + 1}`, h: 'Achte auf das Minus: Der Exponent ist negativ.' }, { a: `${koefA(c)}*x^(-${n})`, h: `Das ist nur die Umformung \\(\\frac{1}{x^{${n}}} = x^{-${n}}\\). Jetzt noch nach der Potenzregel ableiten.` }, { a: '0', h: 'Nicht Zähler und Nenner einzeln ableiten (Zahl wird 0). Schreibe den Bruch als Potenz mit negativem Exponenten und leite diese ab.' }, { a: `${koefA(c)}/(${n}*x^${n - 1})`, h: 'Nicht nur den Nenner ableiten. Schreibe den Bruch als Potenz mit negativem Exponenten und wende die Potenzregel an.' }],
        tipp2: `Schreibe den Bruch mit negativem Exponenten: \\(${c.tex()} \\cdot x^{-${n}}\\). Leite diese Potenz ab: Exponent \\(-${n}\\) als Faktor nach vorne, Exponent um 1 verringern.`,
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

const ARTEN = {
  leicht: [['potenz', 'potenz', 'linear', 'konstante'], ['potenz', 'linear', 'konstante'], ['potenz', 'potenz', 'konstante']],
  mittel: [['potenz', 'wurzel', 'konstante'], ['potenz', 'bruch', 'linear'], ['potenz', 'potenz', 'wurzel'], ['bruch', 'potenz', 'konstante']],
  schwer: [['potenz', 'sin', 'konstante'], ['cos', 'potenz', 'linear'], ['exp', 'potenz', 'wurzel'], ['produkt'], ['produkt'], ['sin', 'bruch']],
};

function produkt() {
  const n = zufall(1, 3);
  const g = wahl(['sin', 'cos', 'exp']);
  const u = { tex: n === 1 ? 'x' : `x^{${n}}`, a: `x^${n}`, abl: n === 1 ? '1' : `${n}*x^${n - 1}`, ablTex: n === 1 ? '1' : `${n === 1 ? '' : n}x${n - 1 === 1 ? '' : `^{${n - 1}}`}` };
  const v = { sin: { tex: '\\sin(x)', a: 'sin(x)', abl: 'cos(x)', ablTex: '\\cos(x)' }, cos: { tex: '\\cos(x)', a: 'cos(x)', abl: '-sin(x)', ablTex: '-\\sin(x)' }, exp: { tex: '\\mathrm{e}^{x}', a: 'e^x', abl: 'e^x', ablTex: '\\mathrm{e}^{x}' } }[g];
  return { n, g, u, v, tex: `${u.tex} \\cdot ${v.tex}`, a: `${u.a}*${v.a}`, abl: `${u.abl}*${v.a}+${u.a}*(${v.abl})`, ablTex: `${u.ablTex} \\cdot ${v.tex} + ${u.tex} \\cdot ${v.ablTex.startsWith('-') ? `\\left(${v.ablTex}\\right)` : v.ablTex}` };
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(PLAENE));
  const plan = wahl(PLAENE[art] || ARTEN[stufe]);
  const fertig = [];

  if (plan[0] === 'produkt') {
    const p = produkt();
    const S = [
      () => ({
        id: 'uv', titel: 'Produktregel: Faktoren ableiten',
        frage: `\\(f(x) = ${p.tex}\\). Setze \\(u = ${p.u.tex}\\) und \\(v = ${p.v.tex}\\). Wie lauten \\(u'\\) und \\(v'\\)?`,
        eingabe: { art: 'felder', felder: [{ name: 'u', label: "u' =", breit: true }, { name: 'v', label: "v' =", breit: true }] },
        pruefe: (w) => {
          const u = termGleich(w.u, p.u.abl), v = termGleich(w.v, p.v.abl);
          if (u && v) return { ok: true };
          if (!u) {
            if (termGleich(w.u, p.u.a)) return { ok: false, hinweis: `\\(u = ${p.u.tex}\\) ist nur abgeschrieben – leite es ab.` };
            if (p.n > 1 && termGleich(w.u, `x^${p.n - 1}`)) return { ok: false, hinweis: `Der Exponent \\(${p.n}\\) kommt als Faktor nach vorne: \\((x^n)\' = n \\cdot x^{n-1}\\).` };
            if (p.n > 1 && termGleich(w.u, `${p.n}*x^${p.n}`)) return { ok: false, hinweis: 'Der Exponent wird um 1 kleiner.' };
            if (p.n === 1 && termGleich(w.u, '0')) return { ok: false, hinweis: '\\(x\\) ist keine Konstante: \\((x)\' = 1\\).' };
            return { ok: false, hinweis: 'Prüfe \\(u\'\\) mit der Potenzregel.' };
          }
          if (termGleich(w.v, p.v.a)) return { ok: false, hinweis: `\\(v = ${p.v.tex}\\) ist nur abgeschrieben – leite es ab.` };
          if (p.g === 'cos' && termGleich(w.v, 'sin(x)')) return { ok: false, hinweis: '\\(\\cos\'(x) = -\\sin(x)\\) – das Minus nicht vergessen.' };
          if (p.g === 'sin' && termGleich(w.v, '-cos(x)')) return { ok: false, hinweis: '\\(\\sin\'(x) = \\cos(x)\\) – ohne Minus.' };
          if (p.g === 'exp' && termGleich(w.v, 'x*e^(x-1)')) return { ok: false, hinweis: 'Die e-Funktion bleibt beim Ableiten gleich. Die Potenzregel gilt nur für \\(x^n\\).' };
          return { ok: false, hinweis: 'Prüfe \\(v\'\\).' };
        },
        tipps: ['Leite jeden Faktor einzeln ab.', `\\(u = ${p.u.tex}\\) leitest du mit der Potenzregel ab, \\(v = ${p.v.tex}\\) kennst du aus der Ableitungstabelle.`],
        loesung: `\\(u' = ${p.u.ablTex},\\; v' = ${p.v.ablTex}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(u' = ${p.u.ablTex},\\; v' = ${p.v.ablTex}\\)`,
      }),
      () => ({
        id: 'f1', titel: 'Zusammensetzen',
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
  const rang = (t) => (t.art === 'konstante' ? -9 : t.art === 'potenz' ? 10 + t.n : t.art === 'linear' ? 1 : 0);
  // zwei Potenzen mit gleichem Exponenten (4x³ − 3x³) würde man im Buch zusammenfassen – neu würfeln
  const baue = () => mischen(plan).map((a) => ({ ...summand(a, stufe), art: a })).map((t) => ({ ...t, n: +((/x\^\{(\d)\}/.exec(t.tex) || [])[1] || 0) }));
  let teile = baue();
  for (let i = 0; i < 30 && new Set(teile.filter((t) => t.art === 'potenz').map((t) => t.n)).size < teile.filter((t) => t.art === 'potenz').length; i++) teile = baue();
  teile.sort((p, q) => rang(q) - rang(p));
  // Potenzen absteigend sortieren sieht schulüblicher aus
  const ftex = teile.map((t, i) => (i === 0 ? t.tex : t.tex.startsWith('-') ? `- ${t.tex.slice(1)}` : `+ ${t.tex}`)).join(' ');
  const fa = teile.map((t) => t.a).join('+');
  const abl = teile.map((t) => `(${t.abl})`).join('+');
  const ablTex = teile.filter((t) => t.ablTex !== '0').map((t, i) => (i === 0 ? t.ablTex : t.ablTex.startsWith('-') ? `- ${t.ablTex.slice(1)}` : `+ ${t.ablTex}`)).join(' ') || '0';

  const schritte = teile.map((t, i) => () => ({
    id: `s${i}`, titel: `Summand ${i + 1} ableiten`,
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
    id: 'f1', titel: 'Zusammensetzen',
    frage: 'Summenregel: Die Ableitungen der Summanden werden addiert.',
    eingabe: { art: 'felder', felder: [{ name: 't', label: "f'(x) =", breit: true }] },
    pruefe: (w) => {
      if (termGleich(w.t, abl)) return { ok: true };
      // jeder Summand einzeln durch seinen typischen Fehler ersetzt
      for (let i = 0; i < teile.length; i++) {
        const ohne = (ers) => teile.map((t, j) => `(${j === i ? ers : t.abl})`).join('+');
        if (termGleich(w.t, ohne(teile[i].a))) return { ok: false, hinweis: `Der Summand \\(${teile[i].tex}\\) ist noch nicht abgeleitet.` };
        for (const x of teile[i].fehler || []) if (termGleich(w.t, ohne(x.a))) return { ok: false, hinweis: `Bei \\(${teile[i].tex}\\): ${x.h}` };
        if (teile[i].art !== 'konstante' && termGleich(w.t, ohne('0'))) return { ok: false, hinweis: `Die Ableitung von \\(${teile[i].tex}\\) fehlt in deiner Summe.` };
      }
      return { ok: false, hinweis: 'Addiere die abgeleiteten Summanden – Vorzeichen beachten.' };
    },
    tipps: ['Schreibe die Ergebnisse der einzelnen Schritte hintereinander.', `Die ${teile.length} Summanden werden einzeln abgeleitet und mit ihrem Vorzeichen zusammengesetzt.${teile.some((t) => t.art === 'konstante') ? ' Die Zahl ohne \\(x\\) fällt weg.' : ''}`],
    loesung: `\\(f'(x) = ${ablTex}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(f'(x) = ${ablTex}\\)`,
  }));

  return {
    text: 'Bilde die Ableitung – Summand für Summand.', tex: `f(x) = ${ftex}`, grafik: null, loesung: abl, f: fa, teile,
    naechster() { const s = schritte[fertig.length]; if (!s) return null; fertig.push(1); return s(); },
  };
}
