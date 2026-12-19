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
        tipp2: `Der neue Exponent ist \\(${n + 1}\\). Der Faktor \\(${a.tex()}\\) bleibt stehen, du teilst ihn durch \\(${n + 1}\\).`,
        falsch: [
          ...(n > 1 ? [{ f: `${koefTxt(a.div(n))}*x^${n + 1}`, hinweis: `Du musst durch den neuen Exponenten \\(${n + 1}\\) teilen, nicht durch den alten.` }] : []),
          { f: `${koefTxt(a.mul(n + 1))}*x^${n + 1}`, hinweis: 'Beim Aufleiten wird durch den neuen Exponenten geteilt, nicht mit ihm multipliziert (das wäre die Ableitungsregel).' },
          ...(!a.eq(1) ? [{ f: `${koefTxt(new Bruch(1, n + 1))}*x^${n + 1}`, hinweis: 'Der Faktor vor der Potenz bleibt erhalten – er darf nicht wegfallen.' }] : []),
          { f: `${koefTxt(a.div(n + 1))}*x^${n}`, hinweis: 'Der Exponent muss um 1 größer werden.' },
        ],
      };
    }
    case 'konstante': {
      const k = new Bruch(nichtNull(-9, 9));
      return { tex: k.tex(), term: koefTxt(k), F: `${koefTxt(k)}*x`, Ftex: koefTex(k, 'x'), abl: '0', tipp: 'Eine Zahl \\(k\\) hat die Stammfunktion \\(k \\cdot x\\).',
        tipp2: `Denke \\(${k.tex()} = ${k.tex()} \\cdot x^{0}\\) und wende die Potenzregel an.`,
        falsch: [
          { f: koefTxt(k), hinweis: 'Das x fehlt: Die Ableitung von \\(k\\) wäre 0. Die Stammfunktion einer Zahl ist \\(k \\cdot x\\).' },
          { f: `${koefTxt(k)}*x^2/2`, hinweis: 'Eine Zahl hat den Exponenten 0, nicht 1. Er wird nur auf 1 erhöht, nicht auf 2.' },
        ] };
    }
    case 'kehr': {
      const a = new Bruch(nichtNull(-3, 3));
      return { tex: `${a.wert < 0 ? '-' : ''}\\frac{${a.abs().eq(1) ? 1 : a.abs().tex()}}{x^{2}}`, term: `${koefTxt(a)}/x^2`, F: `-${koefTxt(a)}/x`, Ftex: `${a.wert < 0 ? '' : '-'}\\frac{${a.abs().eq(1) ? 1 : a.abs().tex()}}{x}`, abl: `-2*${koefTxt(a)}/x^3`, tipp: '\\(\\frac{1}{x^2} = x^{-2} \\to \\frac{x^{-1}}{-1} = -\\frac{1}{x}\\)',
        tipp2: `Schreibe den Term als \\(${a.tex()} \\cdot x^{-2}\\). Der neue Exponent ist \\(-1\\); du teilst durch \\(-1\\).`,
        falsch: [
          { f: `${koefTxt(a)}*ln(x)`, hinweis: '\\(\\ln(x)\\) ist die Stammfunktion von \\(\\frac{1}{x}\\), nicht von \\(\\frac{1}{x^2}\\). Hier gilt die Potenzregel mit Exponent \\(-2\\).' },
          { f: `${koefTxt(a)}/x^3`, hinweis: 'Der Exponent \\(-2\\) wird um 1 erhöht, das ergibt \\(-1\\) und nicht \\(-3\\).' },
          { f: `${koefTxt(a)}*x^3/3`, hinweis: '\\(\\frac{1}{x^2}\\) ist \\(x^{-2}\\), nicht \\(x^{2}\\): Der Exponent ist negativ.' },
        ] };
    }
    case 'wurzel': {
      const a = wahl([new Bruch(3), new Bruch(-3), new Bruch(6), new Bruch(3, 2)]);
      const A = a.mul(new Bruch(2, 3));
      return { tex: koefTex(a, '\\sqrt{x}'), term: `${koefTxt(a)}*sqrt(x)`, F: `${koefTxt(A)}*x^(3/2)`, Ftex: koefTex(A, 'x^{\\frac{3}{2}}'), abl: `${koefTxt(a)}/(2*sqrt(x))`, tipp: '\\(\\sqrt{x} = x^{\\frac{1}{2}} \\to \\frac{2}{3}x^{\\frac{3}{2}}\\)',
        tipp2: `Der neue Exponent ist \\(\\frac{1}{2} + 1 = \\frac{3}{2}\\). Durch \\(\\frac{3}{2}\\) teilen heißt: mit \\(\\frac{2}{3}\\) multiplizieren – mit dem Faktor \\(${a.tex()}\\) zusammenfassen.`,
        falsch: [
          { f: `${koefTxt(a)}*x^(3/2)`, hinweis: 'Du hast den Exponenten erhöht, aber noch nicht durch den neuen Exponenten \\(\\frac{3}{2}\\) geteilt.' },
          { f: `${koefTxt(a.mul(new Bruch(3, 2)))}*x^(3/2)`, hinweis: 'Durch \\(\\frac{3}{2}\\) teilen heißt mit dem Kehrwert \\(\\frac{2}{3}\\) multiplizieren, nicht mit \\(\\frac{3}{2}\\).' },
          { f: `${koefTxt(A)}*sqrt(x)`, hinweis: 'Der Exponent muss um 1 erhöht werden: aus \\(x^{\\frac{1}{2}}\\) wird \\(x^{\\frac{3}{2}}\\).' },
        ] };
    }
    case 'sin': {
      const a = new Bruch(nichtNull(-4, 4));
      return { tex: koefTex(a, '\\sin(x)'), term: `${koefTxt(a)}*sin(x)`, F: `-${koefTxt(a)}*cos(x)`, Ftex: koefTex(a.neg(), '\\cos(x)'), abl: `${koefTxt(a)}*cos(x)`, tipp: '\\(\\sin(x) \\to -\\cos(x)\\)',
        tipp2: `Die Stammfunktion von \\(\\sin(x)\\) ist \\(-\\cos(x)\\); der Faktor \\(${a.tex()}\\) bleibt als Faktor erhalten.`,
        falsch: [
          { f: `-${koefTxt(a)}*sin(x)`, hinweis: 'Das ist die Ableitung von \\(\\cos(x)\\). Gesucht ist die Funktion, deren Ableitung \\(\\sin(x)\\) ist.' },
          { f: `${koefTxt(a)}*sin(x)`, hinweis: 'Der Sinus ändert sich beim Aufleiten: \\(\\sin(x)\\) wird zu \\(-\\cos(x)\\).' },
        ] };
    }
    case 'cos': {
      const a = new Bruch(nichtNull(-4, 4));
      return { tex: koefTex(a, '\\cos(x)'), term: `${koefTxt(a)}*cos(x)`, F: `${koefTxt(a)}*sin(x)`, Ftex: koefTex(a, '\\sin(x)'), abl: `-${koefTxt(a)}*sin(x)`, tipp: '\\(\\cos(x) \\to \\sin(x)\\)',
        tipp2: `Die Ableitung von \\(\\sin(x)\\) ist \\(\\cos(x)\\) – ohne Minus. Der Faktor \\(${a.tex()}\\) bleibt erhalten.`,
        falsch: [
          { f: `-${koefTxt(a)}*cos(x)`, hinweis: 'Das Minus gehört zu \\(\\sin(x) \\to -\\cos(x)\\). Bei \\(\\cos(x)\\) gibt es kein Minus.' },
          { f: `${koefTxt(a)}*cos(x)`, hinweis: 'Beim Aufleiten wird aus \\(\\cos(x)\\) der Sinus.' },
        ] };
    }
    case 'exp': {
      const a = new Bruch(nichtNull(-4, 4));
      return { tex: koefTex(a, 'e^{x}'), term: `${koefTxt(a)}*e^x`, F: `${koefTxt(a)}*e^x`, Ftex: koefTex(a, 'e^{x}'), abl: null, tipp: '\\(e^x\\) ist seine eigene Stammfunktion.',
        tipp2: `Die Potenzregel gilt hier nicht, weil die Variable im Exponenten steht. Der Faktor \\(${a.tex()}\\) bleibt einfach stehen.`,
        falsch: [
          { f: `${koefTxt(a)}*e^(x+1)/(x+1)`, hinweis: 'Die Potenzregel gilt nur, wenn \\(x\\) in der Basis steht. Bei \\(e^x\\) steht \\(x\\) im Exponenten.' },
          { f: `${koefTxt(a)}*x*e^x`, hinweis: 'Ein zusätzliches \\(x\\) kommt nicht dazu: Die Ableitung von \\(x \\cdot e^x\\) wäre nicht \\(e^x\\).' },
          ...(!a.eq(1) ? [{ f: 'e^x', hinweis: 'Der Faktor vor \\(e^x\\) bleibt erhalten.' }] : []),
        ] };
    }
  }
}

export const arten = [
  { id: 'potenz', titel: 'Potenzregel' },
  { id: 'wurzelbruch', titel: 'Wurzeln und Brüche' },
  { id: 'trigexp', titel: 'Sinus, Kosinus und e-Funktion' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['potenz', 'wurzelbruch', 'trigexp']);
  const plan = art === 'potenz' ? wahl([['potenz', 'potenz', 'konstante'], ['potenz', 'potenz', 'potenz', 'konstante'], ['potenz', 'konstante']])
    : art === 'wurzelbruch' ? wahl([['potenz', 'wurzel', 'konstante'], ['potenz', 'kehr', 'konstante'], ['wurzel', 'kehr'], ['potenz', 'wurzel', 'kehr']])
      : art === 'trigexp' ? [wahl(['potenz', 'konstante']), ...mischen(['sin', 'cos', 'exp']).slice(0, wahl([1, 2]))]
        : stufe === 'leicht' ? ['potenz', 'potenz', 'konstante']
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
        for (const fa of t.falsch || []) if (stammGleich(w.s, fa.f)) return { ok: false, hinweis: fa.hinweis };
        if (stammGleich(`-(${w.s})`, t.F)) return { ok: false, hinweis: 'Das Vorzeichen stimmt nicht.' };
        return { ok: false, hinweis: 'Leite deine Antwort zur Probe ab – es muss der Summand herauskommen.' };
      },
      tipps: [t.tipp, t.tipp2],
      loesung: `\\(${t.tex} \\;\\to\\; ${t.Ftex}\\)`, loesungWert: true, zusammenfassung: () => `\\(${t.tex} \\;\\to\\; ${t.Ftex}\\)`,
    });
  });
  S.F = () => ({
    id: 'F', titel: 'Stammfunktion',
    frage: 'Setze zusammen.',
    eingabe: { art: 'felder', felder: [{ name: 'F', label: 'F(x) =', breit: true }] },
    pruefe: (w) => {
      if (stammGleich(w.F, F)) return { ok: true };
      for (let i = 0; i < teile.length; i++) {
        const ohne = teile.filter((_, j) => j !== i).map((t) => `(${t.F})`).join('+');
        if (stammGleich(w.F, ohne)) return { ok: false, hinweis: `Es fehlt noch die Stammfunktion von \\(${teile[i].tex}\\).` };
        const roh = teile.map((t, j) => `(${j === i ? t.term : t.F})`).join('+');
        if (stammGleich(w.F, roh)) return { ok: false, hinweis: `Der Summand \\(${teile[i].tex}\\) wurde nicht aufgeleitet.` };
      }
      return { ok: false, hinweis: 'Prüfe: \\(F\'(x)\\) muss \\(f(x)\\) ergeben.' };
    },
    tipps: ['Die Stammfunktionen der Summanden addieren. \\(+\\,C\\) darfst du anhängen.', `Du hast ${teile.length} Summanden: Übernimm die Ergebnisse der Schritte oben mit ihren Vorzeichen und leite zur Probe wieder ab.`],
    loesung: `\\(F(x) = ${FTex} + C\\)`, loesungWert: true, zusammenfassung: () => `\\(F(x) = ${FTex} + C\\)`,
  });
  S.C = () => ({
    id: 'C', titel: 'Konstante bestimmen',
    frage: `Welche Stammfunktion geht durch \\(P\\left(${x0} \\mid ${y0}\\right)\\)?`,
    eingabe: { art: 'felder', felder: [{ name: 'C', label: 'C =' }] },
    pruefe: (w) => {
      if (zahlGleich(w.C, C, 1e-3)) return { ok: true };
      const F1 = Ff(x0);
      const fehler = [
        [F1 - y0, 'Vorzeichen: Es gilt \\(C = y_0 - F(1)\\), nicht \\(F(1) - y_0\\).'],
        [y0, `Du hast \\(F(${x0})\\) vergessen: \\(C\\) ist die Differenz zwischen \\(${y0}\\) und dem Wert \\(F(${x0})\\) ohne \\(C\\).`],
        [y0 + F1, 'Vorzeichen: \\(F(1)\\) muss abgezogen werden, nicht addiert.'],
      ];
      for (const [v, h] of fehler) if (Math.abs(v - C) > 1e-3 && zahlGleich(w.C, v, 1e-3)) return { ok: false, hinweis: h };
      return { ok: false, hinweis: `Setze \\(F(${x0}) + C = ${y0}\\) und löse nach \\(C\\).` };
    },
    tipps: [`\\(F(${x0}) + C = ${y0}\\)`, `Berechne zuerst \\(F(${x0})\\) ohne \\(C\\) (in jedem Summanden \\(x = ${x0}\\) einsetzen). Dann gilt \\(C = ${y0} - F(${x0})\\).`],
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
