// Trainer: Ableiten – Regel für Regel (Summand für Summand, Produktregel)

import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, nichtNull, mischen, termGleich } from '../gemeinsam.js';

export const titel = 'Ableiten – Regel für Regel';
export const stufen = ['leicht', 'mittel', 'schwer'];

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
        ],
      };
    }
    case 'linear': return {
      tex: `${koefTex(c, true)}x`, a: `${koefA(c)}*x`, abl: koefA(c), ablTex: c.tex(),
      regel: '\\((c \\cdot x)\' = c\\)',
      fehler: [{ a: '0', h: 'Nur Zahlen ohne \\(x\\) fallen weg. Hier steht ein \\(x\\).' }, { a: `${koefA(c)}*x`, h: '\\(x\\) abgeleitet ergibt 1.' }],
    };
    case 'konstante': return {
      tex: c.tex(), a: koefA(c), abl: '0', ablTex: '0', regel: 'Eine Zahl ohne \\(x\\) fällt beim Ableiten weg.',
      fehler: [{ a: koefA(c), h: 'Konstanten fallen weg: Ihre Ableitung ist 0.' }],
    };
    case 'wurzel': {
      const d = c.div(2);
      return {
        tex: `${koefTex(c, true)}\\sqrt{x}`, a: `${koefA(c)}*sqrt(x)`, abl: `${koefA(d)}/sqrt(x)`, ablTex: `\\frac{${d.ganz ? d.tex() : `${d.z}`}}{${d.ganz ? '' : d.n}\\sqrt{x}}`.replace('{}', '{1}'),
        regel: '\\(\\sqrt{x} = x^{\\frac{1}{2}}\\), also \\((\\sqrt{x})\' = \\frac{1}{2} x^{-\\frac{1}{2}} = \\frac{1}{2\\sqrt{x}}\\).',
        fehler: [{ a: `${koefA(c)}/(2*x)`, h: 'Schreibe \\(\\sqrt{x}\\) als \\(x^{\\frac{1}{2}}\\) und nutze die Potenzregel.' }, { a: `${koefA(d)}*sqrt(x)`, h: 'Der Exponent wird um 1 kleiner: \\(\\frac{1}{2} - 1 = -\\frac{1}{2}\\).' }],
      };
    }
    case 'bruch': {
      const n = zufall(1, 3);
      const d = c.mul(-n);
      return {
        tex: `\\frac{${c.ganz ? c.tex() : c.z}}{${c.ganz ? '' : c.n}x${n === 1 ? '' : `^{${n}}`}}`, a: `${koefA(c)}/x^${n}`,
        abl: `${koefA(d)}/x^${n + 1}`, ablTex: `${d.vz < 0 ? '-' : ''}\\frac{${d.abs().z}}{${d.abs().n === 1 ? '' : d.abs().n}x^{${n + 1}}}`,
        regel: `\\(\\frac{1}{x^{${n}}} = x^{-${n}}\\), Potenzregel: \\((x^{-${n}})' = -${n} x^{-${n + 1}}\\).`,
        fehler: [{ a: `${koefA(c.mul(-n))}/x^${n - 1}`, h: `Der Exponent wird kleiner: \\(-${n} - 1 = -${n + 1}\\).` }, { a: `${koefA(c.mul(n))}/x^${n + 1}`, h: 'Achte auf das Minus: Der Exponent ist negativ.' }],
      };
    }
    case 'sin': return {
      tex: `${koefTex(c, true)}\\sin(x)`, a: `${koefA(c)}*sin(x)`, abl: `${koefA(c)}*cos(x)`, ablTex: `${koefTex(c, true)}\\cos(x)`,
      regel: '\\(\\sin\'(x) = \\cos(x)\\)', fehler: [{ a: `-${koefA(c)}*cos(x)`, h: '\\(\\sin\'(x) = \\cos(x)\\) – ohne Minus.' }],
    };
    case 'cos': return {
      tex: `${koefTex(c, true)}\\cos(x)`, a: `${koefA(c)}*cos(x)`, abl: `-${koefA(c)}*sin(x)`, ablTex: `${koefTex(c.neg(), true)}\\sin(x)`,
      regel: '\\(\\cos\'(x) = -\\sin(x)\\)', fehler: [{ a: `${koefA(c)}*sin(x)`, h: '\\(\\cos\'(x) = -\\sin(x)\\) – mit Minus.' }],
    };
    case 'exp': return {
      tex: `${koefTex(c, true)}\\mathrm{e}^{x}`, a: `${koefA(c)}*e^x`, abl: `${koefA(c)}*e^x`, ablTex: `${koefTex(c, true)}\\mathrm{e}^{x}`,
      regel: '\\((\\mathrm{e}^x)\' = \\mathrm{e}^x\\)', fehler: [{ a: `${koefA(c)}*x*e^(x-1)`, h: 'Die Potenzregel gilt nur für \\(x^n\\). Die e-Funktion bleibt beim Ableiten gleich.' }],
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
  return { u, v, tex: `${u.tex} \\cdot ${v.tex}`, a: `${u.a}*${v.a}`, abl: `${u.abl}*${v.a}+${u.a}*(${v.abl})`, ablTex: `${u.ablTex} \\cdot ${v.tex} + ${u.tex} \\cdot ${v.ablTex.startsWith('-') ? `\\left(${v.ablTex}\\right)` : v.ablTex}` };
}

export function neueAufgabe(stufe) {
  const plan = wahl(ARTEN[stufe]);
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
          return { ok: false, hinweis: !u ? 'Prüfe \\(u\'\\) mit der Potenzregel.' : 'Prüfe \\(v\'\\).' };
        },
        tipps: ['Leite jeden Faktor einzeln ab.'],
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
          return { ok: false, hinweis: 'Setze \\(u, u\', v, v\'\\) in die Produktregel ein.' };
        },
        tipps: [`\\(${p.u.ablTex} \\cdot ${p.v.tex} + ${p.u.tex} \\cdot \\ldots\\)`],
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
    tipps: [t.regel],
    loesung: `\\(\\left(${t.tex}\\right)' = ${t.ablTex}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(\\left(${t.tex}\\right)' = ${t.ablTex}\\)`,
  }));
  schritte.push(() => ({
    id: 'f1', titel: 'Zusammensetzen',
    frage: 'Summenregel: Die Ableitungen der Summanden werden addiert.',
    eingabe: { art: 'felder', felder: [{ name: 't', label: "f'(x) =", breit: true }] },
    pruefe: (w) => (termGleich(w.t, abl) ? { ok: true } : { ok: false, hinweis: 'Addiere die abgeleiteten Summanden – Vorzeichen beachten.' }),
    tipps: ['Schreibe die Ergebnisse der einzelnen Schritte hintereinander.'],
    loesung: `\\(f'(x) = ${ablTex}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(f'(x) = ${ablTex}\\)`,
  }));

  return {
    text: 'Bilde die Ableitung – Summand für Summand.', tex: `f(x) = ${ftex}`, grafik: null, loesung: abl, f: fa, teile,
    naechster() { const s = schritte[fertig.length]; if (!s) return null; fertig.push(1); return s(); },
  };
}
