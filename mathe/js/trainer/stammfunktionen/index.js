// Trainer: Stammfunktionen bilden – Summand für Summand

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { wahl, zufall, nichtNull, mischen, termGleich, stammGleich, alsFn } from '../gemeinsam.js';
import { einlesen, auswerten } from '../../core/ausdruck.js';
import { zahlSchritt, folge } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Stammfunktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const koefTex = (k, rest) => (k.eq(1) ? rest : k.eq(-1) ? `-${rest}` : `${k.tex()}${rest}`);
const koefTxt = (k) => `(${k.text().replace(/−/g, '-')})`;

function summand(art, opt = {}) {
  switch (art) {
    case 'potenz':
    case 'glatt':
    case 'bruch': {
      const n = opt.n || zufall(1, 4);
      const a = art === 'glatt' ? new Bruch(nichtNull(-3, 3) * (n + 1)) : art === 'bruch' ? new Bruch(wahl([-1, 1]) * wahl([1, 2, 3, 3, 4]), wahl([2, 3, 4, 5]))
        : new Bruch(nichtNull(-6, 6));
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
    case 'ln': {
      const a = new Bruch(nichtNull(-6, 6));
      const z = a.abs().tex(), vor = a.wert < 0 ? '-' : '';
      return { tex: `${vor}\\frac{${z}}{x}`, term: `${koefTxt(a)}/x`, F: `${koefTxt(a)}*ln(abs(x))`, Ftex: koefTex(a, '\\ln|x|'), abl: `-${koefTxt(a)}/x^2`,
        tipp: 'Die Potenzregel versagt bei \\(x^{-1}\\): Man müsste durch 0 teilen. Welche Funktion hat die Ableitung \\(\\frac{1}{x}\\)?',
        tipp2: `\\(\\left(\\ln|x|\\right)' = \\frac{1}{x}\\) für \\(x \\neq 0\\). Der Faktor \\(${a.tex()}\\) bleibt stehen.`,
        falsch: [
          { f: `-${koefTxt(a)}/x^2`, hinweis: 'Das ist die Ableitung. Gesucht ist die Funktion, deren Ableitung so aussieht.' },
          { f: `${koefTxt(a)}*x*ln(x)`, hinweis: 'Ein zusätzliches \\(x\\) kommt nicht dazu. Leite zur Probe ab.' },
          ...(!a.eq(1) ? [{ f: 'ln(abs(x))', hinweis: 'Der Faktor vor dem Bruch bleibt erhalten.' }] : []),
        ] };
    }
    case 'kehr3': {
      const a = new Bruch(wahl([-6, -4, -2, 2, 4, 6]));
      const A = a.div(-2);
      return { tex: `${a.wert < 0 ? '-' : ''}\\frac{${a.abs().tex()}}{x^{3}}`, term: `${koefTxt(a)}/x^3`, F: `${koefTxt(A)}/x^2`, Ftex: `${A.wert < 0 ? '-' : ''}\\frac{${A.abs().tex()}}{x^{2}}`, abl: `-3*${koefTxt(a)}/x^4`,
        tipp: 'Schreibe den Bruch als Potenz: \\(\\frac{1}{x^3} = x^{-3}\\).', tipp2: `Der neue Exponent ist \\(-3 + 1 = -2\\). Teile \\(${a.tex()}\\) durch \\(-2\\).`,
        falsch: [
          { f: `${koefTxt(a.div(-4))}/x^4`, hinweis: 'Aus dem Exponenten \\(-3\\) wird \\(-2\\), nicht \\(-4\\).' },
          { f: `${koefTxt(a)}*ln(abs(x^3))`, hinweis: 'Der Logarithmus gehört nur zu \\(\\frac{1}{x}\\). Hier gilt die Potenzregel mit Exponent \\(-3\\).' },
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

const verbinde = (l) => l.map((t, i) => (i && !t.startsWith('-') ? '+ ' : '') + t).join(' ');
const tz = (v) => String(+(+v).toFixed(2)).replace('.', '{,}');
const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const summe = (l) => l.map((t) => `(${t})`).join('+');

// Schritt mit einem Term als Antwort. passt(eingabe) entscheidet, falsch = [{ f, hinweis }]
function termS({ id, titel, frage, label = '', muster, passt, tipps, loesung, falsch = [], vorab, sonst, hinweisOk }) {
  return {
    id, titel, frage, _antwort: { [id === 'F' ? 'F' : 's']: muster },
    eingabe: { art: 'felder', felder: [{ name: id === 'F' ? 'F' : 's', label, breit: true }] },
    pruefe: (w) => {
      const e = String((id === 'F' ? w.F : w.s) ?? '');
      const vor = vorab?.(e);
      if (vor) return { ok: false, hinweis: vor };
      if (passt(e)) return { ok: true, hinweis: hinweisOk?.(e) || null };
      for (const fa of falsch) if (stammGleich(e, fa.f)) return { ok: false, hinweis: fa.hinweis };
      return { ok: false, hinweis: sonst || 'Leite deine Antwort zur Probe ab.' };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

const lnHinweis = (e) => (/ln\s*\(?\s*x/.test(e.replace(/\s/g, '')) && !/\||abs/.test(e) ? 'Richtig für x > 0. Für alle x ≠ 0 schreibt man ln|x|.' : null);

// Summanden einzeln aufleiten, dann zusammensetzen
function ausSummanden(teile) {
  const f = summe(teile.map((t) => t.term));
  const F = summe(teile.map((t) => t.F));
  const fTex = verbinde(teile.map((t) => t.tex));
  const FTex = verbinde(teile.map((t) => t.Ftex));
  const schritte = teile.map((t, i) => {
    const s = termS({
      id: `s${i}`, titel: `Summand ${i + 1}`, frage: `Stammfunktion von \\(${t.tex}\\)`, muster: t.F,
      passt: (e) => stammGleich(e, t.F), tipps: [t.tipp, t.tipp2], loesung: `\\(${t.tex} \\;\\to\\; ${t.Ftex}\\)`,
      hinweisOk: t.F.includes('ln(') ? lnHinweis : null,
    });
    s.pruefe = (w) => {
      const e = String(w.s ?? '');
      if (stammGleich(e, t.F)) return { ok: true, hinweis: t.F.includes('ln(') ? lnHinweis(e) : null };
      if (t.abl && t.abl !== '0' && termGleich(e, t.abl)) return { ok: false, hinweis: 'Das ist die Ableitung. Gesucht ist die Umkehrung.' };
      if (t.ohneTeilen && termGleich(e, t.ohneTeilen)) return { ok: false, hinweis: 'Exponent erhöht. Jetzt noch durch den neuen Exponenten teilen.' };
      for (const fa of t.falsch || []) if (stammGleich(e, fa.f)) return { ok: false, hinweis: fa.hinweis };
      if (stammGleich(`-(${e})`, t.F)) return { ok: false, hinweis: 'Das Vorzeichen stimmt nicht.' };
      return { ok: false, hinweis: 'Leite deine Antwort zur Probe ab. Es muss der Summand herauskommen.' };
    };
    return s;
  });
  const ges = termS({
    id: 'F', titel: 'Stammfunktion', frage: 'Setze alles zu einer Stammfunktion zusammen.', label: 'F(x) =', muster: `${F}+C`,
    passt: (e) => stammGleich(e, F),
    tipps: ['Die Stammfunktionen der Summanden addieren. \\(+\\,C\\) darfst du anhängen.', `Du hast ${teile.length} Summanden: Übernimm die Ergebnisse der Schritte oben mit ihren Vorzeichen.`],
    loesung: `\\(F(x) = ${FTex} + C\\)`, hinweisOk: F.includes('ln(') ? lnHinweis : null, sonst: 'Prüfe: \\(F\'(x)\\) muss \\(f(x)\\) ergeben.',
    falsch: teile.flatMap((t, i) => [
      { f: summe(teile.filter((_, j) => j !== i).map((u) => u.F)), hinweis: `Es fehlt noch die Stammfunktion von \\(${t.tex}\\).` },
      { f: summe(teile.map((u, j) => (j === i ? u.term : u.F))), hinweis: `Der Summand \\(${t.tex}\\) wurde nicht aufgeleitet.` },
    ]),
  });
  return { text: 'Bilde eine Stammfunktion.', tex: `f(x) = ${fTex}`, f, F, teile, schritte: [...schritte, ges] };
}

const verschieden = (bau) => {
  let l;
  do l = bau(); while (new Set(l.map((t) => t.term.replace(/^\([^)]*\)\*?/, ''))).size < l.length);
  return l;
};
const sortiert = (l) => l.sort((p, q) => (+(q.term.match(/\^(\d)/)?.[1] || 0)) - (+(p.term.match(/\^(\d)/)?.[1] || 0)));

// Klammer, in der eine Summe mit x steht: noch nicht umgeformt
const SUMME_IN_KLAMMER = /\((?=[^()]*x)[^()]*[^()\s^*/(][ ]*[+−-][^()]*\)/;

// Erst umformen (ausmultiplizieren, Bruch zerlegen, als Potenz schreiben), dann aufleiten
function umformen({ tex, term, um, umTex, F, Ftex, was, tipps, falschF = [], tippsF, keinProdukt = false, verbot }) {
  return {
    text: 'Bilde eine Stammfunktion. Forme den Funktionsterm vorher um.', tex: `f(x) = ${tex}`, f: term, F, teile: [],
    schritte: [
      termS({
        id: 's0', titel: 'Umformen', frage: `${was} Schreibe \\(f(x)\\) als Summe von Potenzen.`, label: 'f(x) =', muster: um,
        vorab: (e) => (SUMME_IN_KLAMMER.test(e) || (keinProdukt && /\(.*x|x.*\(/.test(e)) || verbot?.test(e) ? 'Noch nicht umgeformt: Schreibe den Term als Summe einzelner Potenzen.' : null),
        passt: (e) => termGleich(e, term), tipps, loesung: `\\(f(x) = ${umTex}\\)`, sonst: 'Dein Term hat andere Werte als \\(f(x)\\). Prüfe jeden Summanden.',
      }),
      termS({
        id: 'F', titel: 'Stammfunktion', frage: 'Leite jetzt Summand für Summand auf.', label: 'F(x) =', muster: `${F}+C`,
        passt: (e) => stammGleich(e, F), hinweisOk: F.includes('ln(') ? lnHinweis : null, tipps: tippsF, loesung: `\\(F(x) = ${Ftex} + C\\)`, falsch: falschF, sonst: 'Prüfe: \\(F\'(x)\\) muss \\(f(x)\\) ergeben.',
      }),
    ],
  };
}

function potenzAufgabe(stufe) {
  if (stufe === 'leicht') return ausSummanden(sortiert(verschieden(() => [summand('glatt'), wahl([summand('konstante'), summand('glatt')])])));
  if (stufe === 'mittel') return ausSummanden(sortiert(verschieden(() => [summand('potenz', { n: zufall(3, 4) }), summand('bruch', { n: zufall(1, 2) }), summand('konstante')])));
  const xq = (q) => `x ${vz(q)}`;
  const P = (k) => new Polynom(k);
  const variante = wahl(['produkt', 'binom', 'ausx', 'durchx']);
  let p, tex, was, tipp;
  if (variante === 'produkt') {
    let a, b; do { a = nichtNull(-5, 5); b = nichtNull(-5, 5); } while (a === -b);
    p = P([a * b, a + b, 1]); tex = `(${xq(a)}) \\cdot (${xq(b)})`; was = 'Multipliziere zuerst aus.'; tipp = 'Jeder Summand der ersten Klammer mal jeden der zweiten.';
  } else if (variante === 'binom') {
    const m = wahl([2, 3]), b = nichtNull(-4, 4);
    p = P([b * b, 2 * m * b, m * m]); tex = `(${m}x ${vz(b)})^{2}`; was = 'Wende zuerst die binomische Formel an.'; tipp = '\\((u \\pm v)^2 = u^2 \\pm 2uv + v^2\\)';
  } else if (variante === 'ausx') {
    const b = nichtNull(-6, 6), n = wahl([2, 3]), m = wahl([2, 3, 4]);
    p = P([0, 0, 0, 0, 0]); p = P(Array.from({ length: n + 2 }, (_, i) => (i === n + 1 ? m : i === n ? b : 0)));
    tex = `x^{${n}} \\cdot (${m}x ${vz(b)})`; was = 'Multipliziere zuerst aus.'; tipp = `\\(x^{${n}} \\cdot x = x^{${n + 1}}\\)`;
  } else {
    const a = wahl([2, 3, 4, 6]), b = nichtNull(-8, 8), c = nichtNull(-5, 5);
    p = P([c, b, a]); const gl = (k, pot) => `${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${pot}`;
    tex = `\\frac{${a}x^{3} ${gl(b, 'x^{2}')} ${gl(c, 'x')}}{x},\\quad x \\neq 0`; was = 'Kürze zuerst durch \\(x\\).'; tipp = 'Teile jeden Summanden im Zähler einzeln durch \\(x\\).';
  }
  const F = new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);
  return umformen({
    tex, term: p.toString(), um: p.toString(), umTex: p.tex(), F: F.toString(), Ftex: F.tex(), was, keinProdukt: true,
    tipps: ['Eine Produktregel „rückwärts“ gibt es beim Aufleiten nicht. Forme den Term zuerst um.', tipp],
    tippsF: ['\\(x^n \\to \\frac{1}{n+1}x^{n+1}\\), eine Zahl \\(c \\to cx\\).', `Der höchste Summand ist \\(${new Polynom([...Array(p.grad).fill(0), p.leit]).tex()}\\). Teile den Faktor durch den neuen Exponenten \\(${p.grad + 1}\\).`],
    falschF: [{ f: new Polynom([0, ...p.k]).toString(), hinweis: 'Du hast die Exponenten erhöht, aber nicht durch die neuen Exponenten geteilt.' }],
  });
}

function wurzelbruchAufgabe(stufe) {
  if (stufe === 'leicht') return ausSummanden([summand(wahl(['wurzel', 'kehr', 'ln'])), summand(wahl(['glatt', 'konstante']))]);
  if (stufe === 'mittel') return ausSummanden([...verschieden(() => [summand('potenz', { n: zufall(1, 3) }), summand(wahl(['wurzel', 'kehr', 'kehr3']))]), summand('ln')]);
  const v = wahl(['durchx2', 'durchx', 'xwurzel', 'durchwurzel']);
  if (v === 'durchx2') {
    const b = wahl([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
    return umformen({ tex: `\\frac{x^{3} ${vz(b)}}{x^{2}},\\quad x \\neq 0`, term: `x + (${b})/x^2`, um: `x + (${b})*x^(-2)`, umTex: `x ${vz(b)}x^{-2}`, F: `x^2/2 - (${b})/x`, Ftex: `\\frac{1}{2}x^{2} ${b < 0 ? '+' : '-'} \\frac{${Math.abs(b)}}{x}`,
      was: 'Teile zuerst jeden Summanden des Zählers durch den Nenner.',
      tipps: ['Ein Bruch mit einer Summe im Zähler lässt sich in zwei Brüche zerlegen.', `\\(\\frac{x^{3}}{x^{2}} = x\\). Der zweite Bruch ist \\(\\frac{${b}}{x^{2}}\\).`],
      tippsF: ['\\(x^{-2} \\to -x^{-1}\\)', 'Beim zweiten Summanden ist der neue Exponent \\(-1\\). Du teilst durch \\(-1\\), das dreht das Vorzeichen.'],
      falschF: [{ f: `x^2/2 + (${b})/x`, hinweis: 'Vorzeichen: Durch den neuen Exponenten \\(-1\\) zu teilen dreht das Vorzeichen.' }, { f: `x^2/2 + (${b})*ln(abs(x^2))`, hinweis: 'Der Logarithmus gehört nur zu \\(\\frac{1}{x}\\), nicht zu \\(\\frac{1}{x^2}\\).' }] });
  }
  if (v === 'durchx') {
    const a = wahl([2, 4, 6, -2, -4]), b = wahl([-6, -5, -3, 3, 5, 7]);
    return umformen({ tex: `\\frac{${a}x^{2} ${vz(b)}}{x},\\quad x \\neq 0`, term: `(${a})*x + (${b})/x`, um: `(${a})*x + (${b})/x`, umTex: `${a}x ${b < 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{x}`, F: `(${a / 2})*x^2 + (${b})*ln(abs(x))`, Ftex: `${a / 2 === 1 ? '' : a / 2 === -1 ? '-' : a / 2}x^{2} ${vz(b)}\\ln|x|`,
      was: 'Zerlege zuerst den Bruch.',
      tipps: ['Teile jeden Summanden des Zählers einzeln durch \\(x\\).', `\\(\\frac{${a}x^{2}}{x} = ${a}x\\). Der zweite Bruch bleibt ein Bruch mit \\(x\\) im Nenner.`],
      tippsF: ['Für \\(\\frac{1}{x}\\) gilt die Potenzregel nicht.', 'Die Stammfunktion von \\(\\frac{1}{x}\\) ist \\(\\ln|x|\\).'],
      falschF: [{ f: `(${a})*x^2 + (${b})*ln(abs(x))`, hinweis: 'Beim ersten Summanden musst du noch durch 2 teilen.' }] });
  }
  if (v === 'xwurzel') {
    const a = wahl([5, 10, 15, -5, 1]);
    const k = new Bruch(2 * a, 5);
    return umformen({ tex: `${a === 1 ? '' : a === -1 ? '-' : a}x \\cdot \\sqrt{x}`, term: `(${a})*x*sqrt(x)`, um: `(${a})*x^(3/2)`, umTex: `${a === 1 ? '' : a}x^{\\frac{3}{2}}`, F: `${koefTxt(k)}*x^(5/2)`, Ftex: koefTex(k, 'x^{\\frac{5}{2}}'),
      was: 'Fasse zuerst zu einer einzigen Potenz zusammen.', verbot: /sqrt|√|x\s*\*\s*x|x\s*·\s*x/,
      tipps: ['\\(\\sqrt{x} = x^{\\frac{1}{2}}\\)', '\\(x^{1} \\cdot x^{\\frac{1}{2}} = x^{1 + \\frac{1}{2}}\\)'],
      tippsF: ['Die Potenzregel gilt auch für gebrochene Exponenten.', 'Neuer Exponent \\(\\frac{5}{2}\\). Durch \\(\\frac{5}{2}\\) teilen heißt mit \\(\\frac{2}{5}\\) multiplizieren.'],
      falschF: [{ f: `(${a})*x^2/2*(2/3)*x^(3/2)`, hinweis: 'Ein Produkt darfst du nicht Faktor für Faktor aufleiten.' }, { f: `(${a})*x^(5/2)`, hinweis: 'Jetzt noch durch den neuen Exponenten \\(\\frac{5}{2}\\) teilen.' }] });
  }
  const a = wahl([1, 2, 3, 5, -3, -1]);
  return umformen({ tex: `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{\\sqrt{x}},\\quad x > 0`, term: `(${a})/sqrt(x)`, um: `(${a})*x^(-1/2)`, umTex: `${a === 1 ? '' : a === -1 ? '-' : a}x^{-\\frac{1}{2}}`, F: `${2 * a}*sqrt(x)`, Ftex: `${2 * a}\\sqrt{x}`,
    was: 'Schreibe die Wurzel zuerst als Potenz.', verbot: /sqrt|√/,
    tipps: ['\\(\\sqrt{x} = x^{\\frac{1}{2}}\\)', 'Steht eine Potenz im Nenner, bekommt ihr Exponent ein Minus: \\(\\frac{1}{x^{r}} = x^{-r}\\).'],
    tippsF: ['Erhöhe den Exponenten \\(-\\frac{1}{2}\\) um 1.', 'Neuer Exponent \\(\\frac{1}{2}\\). Durch \\(\\frac{1}{2}\\) teilen heißt verdoppeln.'],
    falschF: [{ f: `${a}*sqrt(x)`, hinweis: 'Durch \\(\\frac{1}{2}\\) zu teilen verdoppelt den Faktor.' }, { f: `(${a})*ln(abs(sqrt(x)))`, hinweis: 'Der Logarithmus gehört nur zu \\(\\frac{1}{x}\\). Hier gilt die Potenzregel.' }] });
}

// zweimal aufleiten: H mit H'' = f
function zweimalPasst(eingabe, soll) {
  try {
    const A = einlesen(eingabe.replace(/\+\s*[cCdD]\s*(x\s*)?(?=$|\+)/g, '')), B = einlesen(soll);
    const d = (x) => auswerten(A, { x }) - auswerten(B, { x });
    let n = 0;
    for (let x = 0.3; x < 3.5; x += 0.45) {
      const v = d(x + 0.25) - 2 * d(x) + d(x - 0.25);
      if (!Number.isFinite(v)) continue;
      if (Math.abs(v) > 1e-7) return false;
      n++;
    }
    return n >= 5;
  } catch { return false; }
}

function trigexpAufgabe(stufe) {
  if (stufe === 'leicht') return ausSummanden([summand(wahl(['sin', 'cos', 'exp'])), summand(wahl(['glatt', 'konstante']))]);
  if (stufe === 'mittel') return ausSummanden([summand(wahl(['glatt', 'bruch'])), ...mischen(['sin', 'cos', 'exp']).slice(0, 2).map((a) => summand(a))]);
  const a = nichtNull(-4, 4), b = nichtNull(-4, 4), c = wahl([2, 4, 6, -2, -4]);
  const trig = wahl(['sin', 'cos']);
  const tr = trig === 'sin' ? { f: `(${a})*sin(x)`, G: `-(${a})*cos(x)`, H: `-(${a})*sin(x)`, tf: koefTex(new Bruch(a), '\\sin(x)'), tG: koefTex(new Bruch(-a), '\\cos(x)'), tH: koefTex(new Bruch(-a), '\\sin(x)') }
    : { f: `(${a})*cos(x)`, G: `(${a})*sin(x)`, H: `-(${a})*cos(x)`, tf: koefTex(new Bruch(a), '\\cos(x)'), tG: koefTex(new Bruch(a), '\\sin(x)'), tH: koefTex(new Bruch(-a), '\\cos(x)') };
  const exp = koefTex(new Bruch(b), 'e^{x}');
  const f = `${tr.f} + (${b})*e^x + (${c})`;
  const G = `${tr.G} + (${b})*e^x + (${c})*x`;
  const H = `${tr.H} + (${b})*e^x + (${c / 2})*x^2`;
  const fTex = verbinde([tr.tf, exp, String(c)]), GTex = verbinde([tr.tG, exp, `${c}x`]), HTex = verbinde([tr.tH, exp, koefTex(new Bruch(c, 2), 'x^{2}')]);
  return {
    text: 'Gesucht ist eine Funktion \\(H\\), deren zweite Ableitung \\(f\\) ist: \\(H\'\'(x) = f(x)\\).', tex: `f(x) = ${fTex}`, f, F: G, teile: [],
    schritte: [
      termS({ id: 's0', titel: 'Einmal aufleiten', frage: 'Bilde zuerst eine Stammfunktion \\(F\\) von \\(f\\).', label: 'F(x) =', muster: G,
        passt: (e) => stammGleich(e, G), tipps: ['Leite jeden Summanden einzeln auf.', '\\(\\sin x \\to -\\cos x\\), \\(\\cos x \\to \\sin x\\), \\(e^x \\to e^x\\).'], loesung: `\\(F(x) = ${GTex}\\)` }),
      termS({ id: 'F', titel: 'Noch einmal aufleiten', frage: 'Bilde nun eine Stammfunktion \\(H\\) von \\(F\\).', label: 'H(x) =', muster: H,
        passt: (e) => zweimalPasst(e, H), tipps: ['Wende dieselben Regeln auf \\(F\\) an.', 'Achte beim trigonometrischen Summanden auf das Vorzeichen und bei der Zahl vor \\(x\\) auf das Teilen durch 2.'],
        loesung: `\\(H(x) = ${HTex}\\)`, sonst: 'Prüfe durch zweimaliges Ableiten: Es muss \\(f(x)\\) herauskommen.' }),
    ],
  };
}

// lineare Substitution f(ax + b)
function linearAufgabe(stufe) {
  const inner = (a, b) => (b ? `${a === 1 ? '' : a === -1 ? '-' : a}x ${vz(b)}` : `${a === 1 ? '' : a === -1 ? '-' : a}x`);
  const inT = (a, b) => `((${a})*x + (${b}))`;
  let a, b, c = 1, art;
  if (stufe === 'leicht') { art = wahl(['exp', 'sin', 'cos', 'potenz']); a = wahl([2, 3, 4, 5]); b = art === 'potenz' ? nichtNull(-5, 5) : 0; }
  else if (stufe === 'mittel') { art = wahl(['exp', 'sin', 'cos', 'potenz', 'potenz']); a = wahl([2, 3, 4, 5]); b = nichtNull(-5, 5); c = a * wahl([-3, -2, -1, 1, 2, 3]); if (art === 'potenz') c = wahl([1, 2, 3, -1, 4, 6]); }
  else {
    art = wahl(['kehr', 'kehr2', 'wurzel', 'potenzneg', 'expneg']);
    a = art === 'wurzel' ? wahl([2, 4, 5]) : art === 'potenzneg' ? wahl([-2, -3]) : art === 'expneg' ? wahl([-1, -2, -3]) : wahl([2, 3, 4, -2]);
    b = art === 'expneg' ? nichtNull(-3, 3) : a < 0 ? -a * 4 + wahl([1, 3, 5]) : wahl([1, 3, 5, 7]);
    c = wahl([1, 2, 3, 4, 6, -1, -2]);
  }
  const u = inner(a, b), U = inT(a, b);
  const n = stufe === 'leicht' ? wahl([3, 4, 5]) : wahl([2, 3, 4]);
  const co = (k) => new Bruch(k);
  const mal = (k, rest) => koefTex(k, rest);
  const bruchTex = (k, nenner) => `${k.z < 0 ? '-' : ''}\\frac{${Math.abs(k.z)}}{${k.n === 1 ? nenner : `${k.n}${/^[(\\]/.test(nenner) ? '' : ' \\cdot '}${nenner}`}}`;
  // aussen(u) → Stammfunktion G(u); ergebnis = c/a · G(ax+b)
  const q = new Bruch(c, a);
  const A0 = {
    exp: () => ({ tex: mal(co(c), `e^{${u}}`), f: `(${c})*e^${U}`, F: `${koefTxt(q)}*e^${U}`, Ftex: mal(q, `e^{${u}}`), aussen: '\\(e^u \\to e^u\\)', ohne: `(${c})*e^${U}`, malA: `(${c * a})*e^${U}` }),
    sin: () => ({ tex: mal(co(c), `\\sin(${u})`), f: `(${c})*sin${U}`, F: `-${koefTxt(q)}*cos${U}`, Ftex: mal(q.neg(), `\\cos(${u})`), aussen: '\\(\\sin u \\to -\\cos u\\)', ohne: `-(${c})*cos${U}`, malA: `-(${c * a})*cos${U}` }),
    cos: () => ({ tex: mal(co(c), `\\cos(${u})`), f: `(${c})*cos${U}`, F: `${koefTxt(q)}*sin${U}`, Ftex: mal(q, `\\sin(${u})`), aussen: '\\(\\cos u \\to \\sin u\\)', ohne: `(${c})*sin${U}`, malA: `(${c * a})*sin${U}` }),
    potenz: () => ({ tex: mal(co(c), `(${u})^{${n}}`), f: `(${c})*${U}^${n}`, F: `${koefTxt(q.div(n + 1))}*${U}^${n + 1}`, Ftex: mal(q.div(n + 1), `(${u})^{${n + 1}}`), aussen: `\\(u^{${n}} \\to \\frac{1}{${n + 1}}u^{${n + 1}}\\)`, ohne: `${koefTxt(new Bruch(c, n + 1))}*${U}^${n + 1}`, malA: `${koefTxt(new Bruch(c * a, n + 1))}*${U}^${n + 1}` }),
    kehr: () => ({ tex: bruchTex(co(c), u), f: `(${c})/${U}`, F: `${koefTxt(q)}*ln(abs${U})`, Ftex: mal(q, `\\ln|${u}|`), aussen: '\\(\\frac{1}{u} \\to \\ln|u|\\)', ohne: `(${c})*ln(abs${U})`, malA: `(${c * a})*ln(abs${U})` }),
    kehr2: () => ({ tex: bruchTex(co(c), `(${u})^{2}`), f: `(${c})/${U}^2`, F: `-${koefTxt(q)}/${U}`, Ftex: bruchTex(q.neg(), `(${u})`).replace(/\{\((.*)\)\}$/, '{$1}'), aussen: '\\(u^{-2} \\to -u^{-1}\\)', ohne: `-(${c})/${U}`, malA: `-(${c * a})/${U}` }),
    wurzel: () => ({ tex: mal(co(c), `\\sqrt{${u}}`), f: `(${c})*sqrt${U}`, F: `${koefTxt(q.mul(new Bruch(2, 3)))}*${U}^(3/2)`, Ftex: mal(q.mul(new Bruch(2, 3)), `(${u})^{\\frac{3}{2}}`), aussen: '\\(u^{\\frac{1}{2}} \\to \\frac{2}{3}u^{\\frac{3}{2}}\\)', ohne: `${koefTxt(new Bruch(2 * c, 3))}*${U}^(3/2)`, malA: `${koefTxt(new Bruch(2 * c * a, 3))}*${U}^(3/2)` }),
  };
  const A = A0[{ expneg: 'exp', potenzneg: 'potenz' }[art] || art]();
  return {
    text: art === 'kehr' || art === 'kehr2' ? 'Bilde eine Stammfunktion. Die Funktion ist dort betrachtet, wo der Nenner nicht 0 ist.' : 'Bilde eine Stammfunktion.',
    tex: `f(x) = ${A.tex}`, f: A.f, F: A.F, teile: [],
    schritte: [
      zahlSchritt({ id: 's0', titel: 'Innere Ableitung', frage: `Im Inneren steht \\(u = ${u}\\). Wie groß ist \\(u'\\)?`, felder: [{ label: "u' =", soll: a }], tol: 0.001,
        tipps: ['Leite nur den inneren Term ab.', 'Bei \\(mx + n\\) ist die Ableitung die Zahl vor dem \\(x\\), mit Vorzeichen.'], loesung: `\\(u' = ${a}\\)`,
        falsch: b && b !== a ? [{ werte: [b], hinweis: 'Die Zahl ohne \\(x\\) fällt beim Ableiten weg. Gesucht ist der Faktor vor dem \\(x\\).' }] : [] }),
      termS({ id: 'F', titel: 'Stammfunktion', frage: 'Leite die äußere Funktion auf und teile durch \\(u\'\\).', label: 'F(x) =', muster: `${A.F}+C`,
        passt: (e) => stammGleich(e, A.F), sonst: 'Leite deine Antwort mit der Kettenregel ab. Es muss \\(f(x)\\) herauskommen.',
        hinweisOk: art === 'kehr' ? (e) => (/ln/.test(e) && !/\||abs/.test(e) ? 'Richtig, wo der Nenner positiv ist. Allgemein schreibt man Betragsstriche.' : null) : null,
        falsch: [
          { f: A.ohne, hinweis: 'Du hast die äußere Funktion richtig aufgeleitet. Teile noch durch die innere Ableitung \\(u\'\\).' },
          { f: A.malA, hinweis: 'Beim Ableiten multipliziert man mit \\(u\'\\). Beim Aufleiten teilt man durch \\(u\'\\).' },
        ],
        tipps: [`Äußere Funktion: ${A.aussen}.`, `\\(F(x) = \\frac{1}{u'} \\cdot G(u)\\) mit \\(u = ${u}\\). Das geht nur, weil \\(u\\) linear ist.`], loesung: `\\(F(x) = ${A.Ftex} + C\\)` }),
    ],
  };
}

// Stammfunktion durch einen Punkt
function punktAufgabe(stufe) {
  let f, F, fTex, FTex, x0 = 0, x1 = null, F0;
  if (stufe === 'leicht') {
    const m = wahl([2, 4, 6, -2, -4]), n = nichtNull(-6, 6), quad = Math.random() < 0.5;
    const p = quad ? new Polynom([n, 0, wahl([3, 6, -3])]) : new Polynom([n, m]);
    const P = new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);
    f = p.toString(); fTex = p.tex(); F = P.toString(); FTex = P.tex(); F0 = 0;
  } else if (stufe === 'mittel') {
    const p = new Polynom([nichtNull(-5, 5), wahl([-4, -2, 2, 4, 6]), wahl([-3, 3, 6])]);
    const P = new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);
    x0 = wahl([1, 2, -1, -2, 3]);
    f = p.toString(); fTex = p.tex(); F = P.toString(); FTex = P.tex(); F0 = P.wert(x0);
  } else {
    const v = wahl(['exp', 'trig', 'ln', 'kehr']);
    const a = wahl([2, 3, 4, -2, -3]), b = wahl([2, 4, 6, -2, -4]);
    const bx = koefTex(new Bruch(b), 'x'), h = koefTex(new Bruch(b, 2), 'x^{2}');
    if (v === 'exp') { f = `(${a})*e^x + (${b})*x`; fTex = verbinde([koefTex(new Bruch(a), 'e^{x}'), bx]); F = `(${a})*e^x + (${b / 2})*x^2`; FTex = verbinde([koefTex(new Bruch(a), 'e^{x}'), h]); F0 = a; x1 = 2; }
    else if (v === 'trig') { f = `(${a})*sin(x) + (${b})*x`; fTex = verbinde([koefTex(new Bruch(a), '\\sin(x)'), bx]); F = `-(${a})*cos(x) + (${b / 2})*x^2`; FTex = verbinde([koefTex(new Bruch(-a), '\\cos(x)'), h]); F0 = -a; x1 = 2; }
    else if (v === 'ln') { x0 = 1; f = `(${a})/x + (${b})*x`; fTex = verbinde([`${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}`, bx]); F = `(${a})*ln(abs(x)) + (${b / 2})*x^2`; FTex = verbinde([koefTex(new Bruch(a), '\\ln|x|'), h]); F0 = b / 2; x1 = 3; }
    else { x0 = 1; f = `(${a})/x^2 + (${b})*x`; fTex = verbinde([`${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x^{2}}`, bx]); F = `-(${a})/x + (${b / 2})*x^2`; FTex = verbinde([`${a < 0 ? '' : '-'}\\frac{${Math.abs(a)}}{x}`, h]); F0 = -a + b / 2; x1 = 2; }
  }
  const y0 = nichtNull(-6, 8), C = Math.round((y0 - F0) * 1000) / 1000;
  const C_ = `${FTex} ${C === 0 ? '' : vz(C)}`;
  const Fx1 = x1 === null ? null : alsFn(F)(x1) + C;
  const glatt = x1 !== null && Math.abs(Fx1 * 100 - Math.round(Fx1 * 100)) < 1e-7, gleich = glatt ? '=' : '\\approx';
  const fehler = [[F0 - y0, 'Vorzeichen: \\(C = y_0 - F(x_0)\\), nicht \\(F(x_0) - y_0\\).'], [y0, `Du hast \\(F(${x0})\\) vergessen. Setze \\(x = ${x0}\\) wirklich ein, auch \\(e^0 = 1\\) und \\(\\cos(0) = 1\\) sind nicht 0.`], [y0 + F0, 'Vorzeichen: \\(F(x_0)\\) wird abgezogen.']]
    .filter(([v]) => Math.abs(v - C) > 0.01).map(([v, hinweis]) => ({ werte: [v], hinweis }));
  return {
    text: `Gesucht ist die Stammfunktion \\(F\\) von \\(f\\), deren Graph durch den Punkt \\(P(${x0} \\mid ${y0})\\) geht.`, tex: `f(x) = ${fTex}`, f, F, C, teile: [],
    schritte: [
      termS({ id: 'F', titel: 'Stammfunktion', frage: 'Bilde zuerst irgendeine Stammfunktion.', label: 'F(x) =', muster: `${F}+C`, passt: (e) => stammGleich(e, F), hinweisOk: F.includes('ln(') ? lnHinweis : null,
        tipps: ['Leite jeden Summanden einzeln auf.', 'Die Konstante \\(C\\) bestimmst du erst im nächsten Schritt.'], loesung: `\\(F(x) = ${FTex} + C\\)` }),
      zahlSchritt({ id: 'C', titel: 'Konstante bestimmen', frage: `Nimm die Stammfunktion \\(F(x) = ${FTex} + C\\). Für welches \\(C\\) gilt \\(F(${x0}) = ${y0}\\)?`, felder: [{ label: 'C =', soll: C }], tol: 0.001, falsch: fehler,
        tipps: [`Setze \\(x = ${x0}\\) in \\(F\\) ein und setze das Ergebnis gleich \\(${y0}\\).`, `Berechne zuerst \\(F(${x0})\\) ohne \\(C\\). Dann gilt \\(C = ${y0} - F(${x0})\\).`], loesung: `\\(C = ${y0} - ${F0 < 0 ? `(${tz(F0)})` : tz(F0)} = ${tz(C)}\\)` }),
      ...(x1 === null ? [] : [zahlSchritt({ id: 'W', titel: 'Weiterer Funktionswert', frage: `Wie groß ist \\(F(${x1})\\) für diese Stammfunktion?${glatt ? '' : ' Runde auf zwei Nachkommastellen.'}`, felder: [{ label: `F(${x1}) ${gleich}`, soll: +Fx1.toFixed(2) }],
        tipps: [`Setze \\(x = ${x1}\\) in \\(F(x) = ${C_}\\) ein.`, 'Rechne mit dem Taschenrechner. Winkel stehen im Bogenmaß.'], loesung: `\\(F(${x1}) ${gleich} ${tz(Fx1)}\\)`,
        falsch: Math.abs(C) > 0.05 ? [{ werte: [Fx1 - C], hinweis: 'Die Konstante \\(C\\) fehlt noch.' }] : [] })]),
    ],
  };
}

export const arten = [
  { id: 'potenz', titel: 'Potenzregel' },
  { id: 'wurzelbruch', titel: 'Wurzeln und Brüche' },
  { id: 'trigexp', titel: 'Sinus, Kosinus und e-Funktion' },
  { id: 'linear', titel: 'Lineare Verkettung f(ax + b)' },
  { id: 'punkt', titel: 'Stammfunktion durch einen Punkt' },
];
const BAU = { potenz: potenzAufgabe, wurzelbruch: wurzelbruchAufgabe, trigexp: trigexpAufgabe, linear: linearAufgabe, punkt: punktAufgabe };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!BAU[art]) art = wahl(stufe === 'leicht' ? ['potenz', 'potenz', 'wurzelbruch', 'trigexp'] : arten.map((x) => x.id));
  const v = BAU[art](stufe);
  const a = folge({ text: v.text, tex: v.tex, schritte: v.schritte });
  Object.assign(a.werte, { f: v.f, F: v.F, C: v.C, teile: v.teile });
  return a;
}
