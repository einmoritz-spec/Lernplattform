// Trainer: Stammfunktionen bilden – Summand für Summand

import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, nichtNull, mischen, T, zahlGleich, termGleich, stammGleich, alsFn } from '../gemeinsam.js';

export const titel = 'Stammfunktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const koefTex = (k, rest) => (k.eq(1) ? rest : k.eq(-1) ? `-${rest}` : `${k.tex()}${rest}`);
const koefTxt = (k) => `(${k.text().replace(/−/g, '-')})`;

function summand(art) {
  switch (art) {
    case 'potenz': {
      const n = zufall(1, 4), a = new Bruch(nichtNull(-4, 4) * wahl([1, n + 1, n + 1]), 1);
      const A = a.div(n + 1);
      const pot = n === 1 ? 'x' : `x^{${n}}`;
      return {
        tex: koefTex(a, pot), term: `${koefTxt(a)}*x^${n}`, F: `${koefTxt(A)}*x^${n + 1}`, Ftex: koefTex(A, `x^{${n + 1}}`),
        abl: `${koefTxt(a.mul(n))}*x^${n - 1}`, ohneTeilen: `${koefTxt(a)}*x^${n + 1}`,
        tipp: `\\(x^${n} \\to \\frac{1}{${n + 1}}x^{${n + 1}}\\): Exponent um 1 erhöhen, durch den neuen Exponenten teilen.`,
      };
    }
    case 'konstante': {
      const k = new Bruch(nichtNull(-9, 9));
      return { tex: k.tex(), term: koefTxt(k), F: `${koefTxt(k)}*x`, Ftex: koefTex(k, 'x'), abl: '0', tipp: 'Eine Zahl \\(k\\) hat die Stammfunktion \\(k \\cdot x\\).' };
    }
    case 'kehr': {
      const a = new Bruch(nichtNull(-3, 3));
      return { tex: `${a.wert < 0 ? '-' : ''}\\frac{${a.abs().eq(1) ? 1 : a.abs().tex()}}{x^{2}}`, term: `${koefTxt(a)}/x^2`, F: `-${koefTxt(a)}/x`, Ftex: `${a.wert < 0 ? '' : '-'}\\frac{${a.abs().eq(1) ? 1 : a.abs().tex()}}{x}`, abl: `-2*${koefTxt(a)}/x^3`, tipp: '\\(\\frac{1}{x^2} = x^{-2} \\to \\frac{x^{-1}}{-1} = -\\frac{1}{x}\\)' };
    }
    case 'wurzel': {
      const a = wahl([new Bruch(3), new Bruch(-3), new Bruch(6), new Bruch(3, 2)]);
      const A = a.mul(new Bruch(2, 3));
      return { tex: koefTex(a, '\\sqrt{x}'), term: `${koefTxt(a)}*sqrt(x)`, F: `${koefTxt(A)}*x^(3/2)`, Ftex: koefTex(A, 'x^{\\frac{3}{2}}'), abl: `${koefTxt(a)}/(2*sqrt(x))`, tipp: '\\(\\sqrt{x} = x^{\\frac{1}{2}} \\to \\frac{2}{3}x^{\\frac{3}{2}}\\)' };
    }
    case 'sin': {
      const a = new Bruch(nichtNull(-4, 4));
      return { tex: koefTex(a, '\\sin(x)'), term: `${koefTxt(a)}*sin(x)`, F: `-${koefTxt(a)}*cos(x)`, Ftex: koefTex(a.neg(), '\\cos(x)'), abl: `${koefTxt(a)}*cos(x)`, tipp: '\\(\\sin(x) \\to -\\cos(x)\\)' };
    }
    case 'cos': {
      const a = new Bruch(nichtNull(-4, 4));
      return { tex: koefTex(a, '\\cos(x)'), term: `${koefTxt(a)}*cos(x)`, F: `${koefTxt(a)}*sin(x)`, Ftex: koefTex(a, '\\sin(x)'), abl: `-${koefTxt(a)}*sin(x)`, tipp: '\\(\\cos(x) \\to \\sin(x)\\)' };
    }
    case 'exp': {
      const a = new Bruch(nichtNull(-4, 4));
      return { tex: koefTex(a, 'e^{x}'), term: `${koefTxt(a)}*e^x`, F: `${koefTxt(a)}*e^x`, Ftex: koefTex(a, 'e^{x}'), abl: null, tipp: '\\(e^x\\) ist seine eigene Stammfunktion.' };
    }
  }
}

export function neueAufgabe(stufe) {
  const plan = stufe === 'leicht' ? ['potenz', 'potenz', 'konstante']
    : stufe === 'mittel' ? ['potenz', wahl(['potenz', 'wurzel', 'kehr']), 'konstante']
      : ['potenz', wahl(['sin', 'cos', 'exp']), wahl(['wurzel', 'kehr', 'konstante'])];
  // gleiche Exponenten vermeiden
  let teile;
  do teile = plan.map(summand); while (new Set(teile.map((t) => t.term.replace(/^\([^)]*\)\*/, ''))).size < teile.length);
  teile = teile.sort((p, q) => (q.term.match(/\^(\d)/)?.[1] || 0) - (p.term.match(/\^(\d)/)?.[1] || 0));
  const f = teile.map((t) => `(${t.term})`).join('+');
  const F = teile.map((t) => `(${t.F})`).join('+');
  const fTex = teile.map((t, i) => (i && !t.tex.startsWith('-') ? '+ ' : '') + t.tex).join(' ');
  const FTex = teile.map((t, i) => (i && !t.Ftex.startsWith('-') ? '+ ' : '') + t.Ftex).join(' ');

  // schwer: Stammfunktion durch einen Punkt
  const x0 = 1, Ff = alsFn(F);
  const y0 = stufe === 'schwer' ? zufall(-4, 4) : 0;
  const C = y0 - Ff(x0);
  const fertig = [];

  const S = {};
  teile.forEach((t, i) => {
    S[`s${i}`] = () => ({
      id: `s${i}`, titel: `Summand ${i + 1}`,
      frage: `Stammfunktion von \\(${t.tex}\\)`,
      eingabe: { art: 'felder', felder: [{ name: 's', label: '', breit: true }] },
      pruefe: (w) => {
        if (stammGleich(w.s, t.F)) return { ok: true };
        if (t.abl && termGleich(w.s, t.abl)) return { ok: false, hinweis: 'Das ist die Ableitung – gesucht ist die Umkehrung.' };
        if (t.ohneTeilen && termGleich(w.s, t.ohneTeilen)) return { ok: false, hinweis: 'Exponent erhöht – jetzt noch durch den neuen Exponenten teilen.' };
        if (stammGleich(`-(${w.s})`, t.F)) return { ok: false, hinweis: 'Das Vorzeichen stimmt nicht.' };
        return { ok: false, hinweis: 'Leite deine Antwort zur Probe ab – es muss der Summand herauskommen.' };
      },
      tipps: [t.tipp],
      loesung: `\\(${t.tex} \\;\\to\\; ${t.Ftex}\\)`, loesungWert: true, zusammenfassung: () => `\\(${t.tex} \\;\\to\\; ${t.Ftex}\\)`,
    });
  });
  S.F = () => ({
    id: 'F', titel: 'Stammfunktion',
    frage: 'Setze zusammen.',
    eingabe: { art: 'felder', felder: [{ name: 'F', label: 'F(x) =', breit: true }] },
    pruefe: (w) => (stammGleich(w.F, F) ? { ok: true } : { ok: false, hinweis: 'Prüfe: \\(F\'(x)\\) muss \\(f(x)\\) ergeben.' }),
    tipps: ['Die Stammfunktionen der Summanden addieren. \\(+\\,C\\) darfst du anhängen.'],
    loesung: `\\(F(x) = ${FTex} + C\\)`, loesungWert: true, zusammenfassung: () => `\\(F(x) = ${FTex} + C\\)`,
  });
  S.C = () => ({
    id: 'C', titel: 'Konstante bestimmen',
    frage: `Welche Stammfunktion geht durch \\(P\\left(${x0} \\mid ${y0}\\right)\\)?`,
    eingabe: { art: 'felder', felder: [{ name: 'C', label: 'C =' }] },
    pruefe: (w) => (zahlGleich(w.C, C, 1e-3) ? { ok: true } : { ok: false, hinweis: `Setze \\(F(${x0}) + C = ${y0}\\) und löse nach \\(C\\).` }),
    tipps: [`\\(F(${x0}) + C = ${y0}\\)`],
    loesung: `\\(C = ${Number.isInteger(+C.toFixed(9)) ? Math.round(C) : String(+C.toFixed(4)).replace('.', '{,}')}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(C = ${String(+C.toFixed(4)).replace('.', '{,}')}\\)`,
  });

  const reihe = [...teile.map((_, i) => `s${i}`), 'F', ...(stufe === 'schwer' ? ['C'] : [])];
  return {
    text: 'Bilde eine Stammfunktion.', tex: `f(x) = ${fTex}`, grafik: null, werte: { teile, F, C },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
