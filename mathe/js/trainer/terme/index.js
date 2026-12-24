// Trainer: Terme aufstellen, berechnen und umformen (zusammenfassen, ausmultiplizieren, ausklammern)

import { Polynom } from '../../core/polynom.js';
import { wahl, zufall, nichtNull, mischen, termGleich } from '../gemeinsam.js';
import { formTeil, zahlTeil } from '../potenzen/gemeinsam.js';
import { artAufgabe, ggt, zahl as z } from './helfer.js';

export const titel = 'Terme umformen';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Summe von Monomen: [[k, 'x'], [k, 'y'], [k, '']] → TeX und Text
export function summeTex(glieder) {
  const g = glieder.filter(([k]) => k !== 0);
  if (!g.length) return '0';
  return g.map(([k, v], i) => {
    const a = Math.abs(k), z = v && a === 1 ? '' : `${a}`;
    return `${i ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : ''}${z}${v.replace(/\^(\d)/g, '^{$1}')}`;
  }).join('');
}
export const summeText = (glieder) => glieder.filter(([k]) => k !== 0).map(([k, v]) => `${k < 0 ? '-' : '+'}${Math.abs(k)}${v ? `*${v}` : ''}`).join('').replace(/^\+/, '') || '0';
// Zahl mit Betrag mindestens 2 (vermeidet „1x“)
const ab2 = (a, b) => { let v; do v = nichtNull(a, b); while (Math.abs(v) < 2); return v; };
const kl = (k) => (k < 0 ? `(${k})` : `${k}`);
const lin = (a, b, v = 'x') => summeTex([[a, v], [b, '']]);
const summe = (glieder, v) => glieder.filter((g) => g[1] === v).reduce((s, g) => s + g[0], 0);

// ---------- Zusammenfassen ----------
const sammel = (tex, soll, vars, tipps, falsch = []) => formTeil({ tex: summeTex(tex), soll: summeText(soll), vars, tipps, loesung: summeTex(soll), falsch });
const ZUS = {
  leicht: [
    () => { const g = [[nichtNull(2, 9), 'x'], [nichtNull(-9, 9), ''], [nichtNull(-9, 9), 'x'], [nichtNull(-9, 9), '']]; return sammel(g, [[summe(g, 'x'), 'x'], [summe(g, ''), '']], ['x'], ['Fasse die Terme mit \\(x\\) zusammen und die Zahlen für sich.']); },
    () => { const g = [[zufall(2, 9), 'a'], [zufall(2, 9), 'b'], [nichtNull(-6, 6), 'a'], [nichtNull(-6, 6), 'b']]; return sammel(g, [[summe(g, 'a'), 'a'], [summe(g, 'b'), 'b']], ['a', 'b'], ['Nur gleiche Variablen darfst du zusammenfassen.']); },
    () => { const a = zufall(2, 6), b = zufall(2, 9); return formTeil({ tex: `${a} \\cdot ${b}x`, soll: `${a * b}*x`, vars: ['x'], tipps: ['Multipliziere die Zahlen. Die Variable bleibt.'], loesung: `${a * b}x` }); },
  ],
  mittel: [
    () => { const g = mischen([[nichtNull(-9, 9), 'x'], [nichtNull(-9, 9), 'y'], [nichtNull(-9, 9), 'x'], [nichtNull(-9, 9), 'y'], [nichtNull(-9, 9), '']]); return sammel(g, [[summe(g, 'x'), 'x'], [summe(g, 'y'), 'y'], [summe(g, ''), '']], ['x', 'y'], ['Nimm jedes Rechenzeichen mit dem Term dahinter mit.', 'Sortiere: erst alle \\(x\\), dann alle \\(y\\), dann die Zahlen.']); },
    () => { const g = [[nichtNull(-6, 6), 'x^2'], [nichtNull(-6, 6), 'x'], [nichtNull(-5, 5), 'x^2'], [nichtNull(-6, 6), 'x']]; const soll = [[summe(g, 'x^2'), 'x^2'], [summe(g, 'x'), 'x']]; return sammel(g, soll, ['x'], ['\\(x^2\\) und \\(x\\) sind verschiedene Terme.'], [{ term: `(${soll[0][0] + soll[1][0]})*x^3`, hinweis: '\\(x^2\\) und \\(x\\) lassen sich nicht zusammenfassen.' }]); },
    () => { const a = ab2(-6, 6), b = nichtNull(2, 6); return formTeil({ tex: `${kl(a)}x \\cdot ${b}y`, soll: `${a * b}*x*y`, vars: ['x', 'y'], tipps: ['Zahlen multiplizieren, Variablen dahinter schreiben.'], loesung: `${a * b}xy` }); },
    () => { const a = nichtNull(2, 6), b = zufall(1, 3), c = zufall(2, 3); return formTeil({ tex: `${a}x^{${b}} \\cdot x^{${c}}`, soll: `${a}*x^${b + c}`, vars: ['x'], tipps: ['Gleiche Basis: Exponenten addieren.'], loesung: `${a}x^{${b + c}}` }); },
  ],
  schwer: [
    () => { const a = nichtNull(2, 9), b = nichtNull(-9, 9), c = nichtNull(-9, 9), d = nichtNull(-9, 9), e = nichtNull(-9, 9); return formTeil({ tex: `${a}x - (${lin(b, c)}) + (${lin(d, e)})`, soll: summeText([[a - b + d, 'x'], [e - c, '']]), tipps: ['Minus vor der Klammer: Alle Zeichen in der Klammer drehen sich.', 'Plus vor der Klammer: Die Zeichen bleiben.'], loesung: summeTex([[a - b + d, 'x'], [e - c, '']]), falsch: [{ term: summeText([[a - b + d, 'x'], [e + c, '']]), hinweis: 'Das Minus vor der Klammer gilt auch für den zweiten Summanden.' }] }); },
    () => { const a = nichtNull(2, 5), b = nichtNull(2, 5), c = nichtNull(2, 6), d = ab2(-9, 9); return formTeil({ tex: `${a}x \\cdot ${b}x ${d < 0 ? '-' : '+'} ${c}x \\cdot ${Math.abs(d)}x`, soll: `${a * b + c * d}*x^2`, vars: ['x'], tipps: ['Punkt vor Strich: erst beide Produkte.'], loesung: summeTex([[a * b + c * d, 'x^2']]) }); },
    () => { const k = zufall(2, 4), a = nichtNull(-4, 4), b = nichtNull(-6, 6); const p = new Polynom([k * b, k * a]); return formTeil({ tex: `\\frac{${p.tex()}}{${k}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`, soll: summeText([[a, 'x'], [2 * b, '']]), tipps: ['Teile jeden Summanden im Zähler durch den Nenner.'], loesung: summeTex([[a, 'x'], [2 * b, '']]) }); },
    () => { const a = zufall(2, 5), b = zufall(2, 5), c = ab2(-9, 9); return formTeil({ tex: `${a}ab - ${b}a \\cdot ${kl(c)}b + ba`, soll: `${a - b * c + 1}*a*b`, vars: ['a', 'b'], tipps: ['\\(ab\\) und \\(ba\\) sind dasselbe (Vertauschungsgesetz).'], loesung: summeTex([[a - b * c + 1, 'ab']]) }); },
  ],
};

// ---------- Ausmultiplizieren ----------
const aus = (tex, p, tipps, falsch = []) => formTeil({ tex, soll: p.toString(), tipps, loesung: p.tex(), falsch });
const P = (b, a) => new Polynom([b, a]);
const AUS = {
  leicht: [
    () => { const k = zufall(2, 9), a = nichtNull(1, 4), b = nichtNull(-9, 9); return aus(`${k}(${lin(a, b)})`, P(k * b, k * a), ['Multipliziere jeden Summanden in der Klammer mit dem Faktor davor.'], [{ term: P(b, k * a).toString(), hinweis: 'Auch die Zahl in der Klammer wird mit dem Faktor multipliziert.' }]); },
    () => { const k = zufall(2, 6), b = nichtNull(-9, 9); return aus(`x(x ${b < 0 ? '-' : '+'} ${Math.abs(b)}) \\cdot ${k}`, new Polynom([0, k * b, k]), ['\\(x \\cdot x = x^2\\)']); },
    () => { const k = zufall(2, 8), a = nichtNull(2, 5), b = nichtNull(1, 9); return aus(`(${lin(a, -b)}) \\cdot ${k}`, P(-b * k, a * k), ['Die Reihenfolge der Faktoren darfst du vertauschen.']); },
  ],
  mittel: [
    () => { const k = -zufall(2, 6), a = nichtNull(-5, 5), b = nichtNull(-8, 8); return aus(`${k}(${lin(a, b)})`, P(k * b, k * a), ['Der negative Faktor dreht beide Vorzeichen.']); },
    () => { const k = nichtNull(2, 6), a = nichtNull(-4, 5), b = nichtNull(-6, 6), m = nichtNull(2, 4), c = nichtNull(-3, 4), d = nichtNull(-6, 6); return aus(`${k}(${lin(a, b)}) - ${m}(${lin(c, d)})`, P(k * b - m * d, k * a - m * c), ['Löse beide Klammern einzeln auf.', 'Minus vor dem zweiten Produkt dreht dort alle Vorzeichen.'], [{ term: P(k * b + m * d, k * a - m * c).toString(), hinweis: 'Das Minus gilt auch für den zweiten Summanden der Klammer.' }]); },
    () => { const a = nichtNull(-7, 7), b = nichtNull(-7, 7); return aus(`(${lin(1, a)})(${lin(1, b)})`, P(a, 1).mal(P(b, 1)), ['Jeder Summand der ersten Klammer mal jeden der zweiten.', 'Danach die \\(x\\)-Terme zusammenfassen.'], [{ term: `x^2+(${a * b})`, hinweis: 'Die gemischten Glieder fehlen: jeder mit jedem.' }]); },
    () => { const k = nichtNull(2, 5), a = nichtNull(-5, 5); return aus(`${k}x(${lin(1, a)})`, new Polynom([0, k * a, k]), ['\\(x \\cdot x = x^2\\)']); },
  ],
  schwer: [
    () => { const a = nichtNull(2, 5), b = nichtNull(-6, 6), c = nichtNull(-4, 4), d = nichtNull(-6, 6); return aus(`(${lin(a, b)})(${lin(c, d)})`, P(b, a).mal(P(d, c)), ['Jeder mit jedem. Achte auf die Vorzeichen.']); },
    () => { const a = nichtNull(-6, 6), b = nichtNull(-6, 6), k = nichtNull(2, 4); return aus(`${k}(${lin(1, a)})(${lin(1, b)})`, P(a, 1).mal(P(b, 1)).mal(new Polynom([k])), ['Erst die beiden Klammern, dann alles mit dem Faktor davor.']); },
    () => { const a = nichtNull(-6, 6), b = nichtNull(-6, 6), c = nichtNull(-6, 6), d = nichtNull(-6, 6); return aus(`(${lin(1, a)})(${lin(1, b)}) - (${lin(1, c)})(${lin(1, d)})`, P(a, 1).mal(P(b, 1)).sub(P(c, 1).mal(P(d, 1))), ['Multipliziere beide Produkte aus. Setze das zweite in eine Klammer.', 'Dann erst die Klammer mit dem Minus auflösen.']); },
    () => { const p = zufall(2, 5), q = ab2(-5, 5), r = ab2(-6, 6); return formTeil({ tex: `(a ${q < 0 ? '-' : '+'} ${Math.abs(q)}b)(${p}a ${r < 0 ? '-' : '+'} ${Math.abs(r)}b)`, soll: summeText([[p, 'a^2'], [r + p * q, 'a*b'], [q * r, 'b^2']]), vars: ['a', 'b'], tipps: ['Jeder mit jedem, dann die \\(ab\\)-Terme zusammenfassen.'], loesung: summeTex([[p, 'a^2'], [r + p * q, 'ab'], [q * r, 'b^2']]) }); },
  ],
};

// ---------- Ausklammern und faktorisieren ----------
const teilerfremd = () => { let a, b; do { a = nichtNull(-7, 7); b = nichtNull(-7, 7); } while (ggt(a, b) !== 1); return [a, b]; };
const FAK = {
  leicht: [
    () => { const g = zufall(2, 7), a = zufall(2, 6), b = nichtNull(-9, 9); if (ggt(a, b) !== 1) return FAK.leicht[0](); return formTeil({ tex: summeTex([[g * a, 'x'], [g * b, '']]), soll: `${g}*(${a}*x+(${b}))`, form: 'produkt', tipps: ['Welche Zahl steckt in beiden Summanden?', `Klammere \\(${g}\\) aus.`], loesung: `${g}(${lin(a, b)})` }); },
    () => { const b = nichtNull(-9, 9); return formTeil({ tex: summeTex([[1, 'x^2'], [b, 'x']]), soll: `x*(x+(${b}))`, form: 'produkt', tipps: ['Beide Summanden enthalten \\(x\\).'], loesung: `x(${lin(1, b)})` }); },
  ],
  mittel: [
    () => { const g = zufall(2, 6), [a, b] = teilerfremd(); return formTeil({ tex: summeTex([[g * a, 'x^2'], [g * b, 'x']]), soll: `${g}*x*(${a}*x+(${b}))`, form: 'produkt', tipps: ['Gesucht ist der größte gemeinsame Faktor: Zahl und Variable.', `Klammere \\(${g}x\\) aus.`], loesung: `${g}x(${lin(a, b)})` }); },
    () => { const g = zufall(2, 6), a = nichtNull(2, 5), b = nichtNull(-7, 7); if (ggt(a, b) !== 1) return FAK.mittel[1](); return formTeil({ tex: summeTex([[g * a, 'ab'], [g * b, 'b']]), soll: `${g}*b*(${a}*a+(${b}))`, vars: ['a', 'b'], form: 'produkt', tipps: [`Gemeinsamer Faktor: \\(${g}b\\).`], loesung: `${g}b(${summeTex([[a, 'a'], [b, '']])})` }); },
    () => { const g = zufall(2, 9), [a, b] = teilerfremd(); return formTeil({ tex: summeTex([[-g * Math.abs(a), 'x'], [g * b, 'y']]), soll: `-${g}*(${Math.abs(a)}*x-(${b})*y)`, vars: ['x', 'y'], form: 'produkt', tipps: [`Klammere \\(-${g}\\) aus. Dann drehen sich die Vorzeichen in der Klammer.`], loesung: `-${g}(${summeTex([[Math.abs(a), 'x'], [-b, 'y']])})` }); },
  ],
  schwer: [
    () => { const a = nichtNull(-9, 9), b = nichtNull(-9, 9); if (a === -b) return FAK.schwer[0](); const p = P(-a, 1).mal(P(-b, 1)); return formTeil({ tex: p.tex(), soll: `(x-(${a}))*(x-(${b}))`, form: 'produkt', tipps: [`Gesucht sind zwei Zahlen mit dem Produkt \\(${p.koef(0).wert}\\) und der Summe \\(${p.koef(1).wert}\\).`, 'Dann gilt \\((x + m)(x + n)\\).'], loesung: `(${lin(1, -a)})(${lin(1, -b)})` }); },
    () => { const a = nichtNull(-6, 6), k = nichtNull(2, 6), m = nichtNull(-6, 6); return formTeil({ tex: `x(${lin(1, a)}) ${m < 0 ? '-' : '+'} ${Math.abs(m)}(${lin(1, a)})`, soll: `(x+(${a}))*(x+(${m}))`, form: 'produkt', tipps: ['Beide Summanden enthalten dieselbe Klammer.', 'Klammere die ganze Klammer aus.'], loesung: `(${lin(1, a)})(${lin(1, m)})` }); },
    () => { const g = zufall(2, 6), [a, b] = teilerfremd(); return formTeil({ tex: summeTex([[g * a, 'x^3'], [g * b, 'x^2']]), soll: `${g}*x^2*(${a}*x+(${b}))`, form: 'produkt', tipps: [`Klammere die höchste gemeinsame Potenz aus.`], loesung: a < 0 ? `-${g}x^{2}(${lin(-a, -b)})` : `${g}x^{2}(${lin(a, b)})` }); },
  ],
};

// ---------- Terme aufstellen ----------
// Term-Antwort: jede gleichwertige Form zählt
function aufstell({ titel: t, frage, name, soll, ltex, vars = ['x'], tipps, falsch = [] }) {
  return {
    art: 'term', tex: name, titel: t, frage, _soll: soll,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${name} =`, breit: true }] },
    pruefe: (w) => {
      if (termGleich(w.v, soll, vars)) return { ok: true };
      for (const f of falsch) if (termGleich(w.v, f.term, vars)) return { ok: false, hinweis: f.hinweis };
      return { ok: false, hinweis: tipps[0] };
    },
    tipps, loesung: `\\(${name} = ${ltex}\\)`,
  };
}
const svg = (w, h, inhalt, label) => `<svg viewBox="0 0 ${w} ${h}" width="100%" style="display:block;max-width:${w}px;margin:8px 0;font-family:Inter,system-ui,sans-serif" role="img" aria-label="${label}">${inhalt}</svg>`;
const txt = (x, y, s, anker = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anker}" font-size="16" font-weight="600" fill="#334155">${s}</text>`;
const flaeche = (punkte) => `<polygon points="${punkte}" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>`;
const rechteckBild = (b, h) => svg(260, 130, flaeche('40,15 200,15 200,95 40,95') + txt(120, 118, b) + txt(208, 61, h, 'start'), 'Rechteck mit beschrifteten Seiten');
const dreieckBild = (a, s) => svg(260, 160, flaeche('40,120 200,120 120,20') + txt(120, 145, a) + txt(68, 66, s, 'end') + txt(172, 66, s, 'start'), 'Gleichschenkliges Dreieck mit beschrifteten Seiten');
const lBild = (a, b, c) => svg(280, 190, flaeche('40,20 110,20 110,90 210,90 210,150 40,150') + txt(75, 14, c) + txt(32, 90, a, 'end') + txt(125, 175, b) + txt(218, 124, c, 'start'), 'L-förmige Figur mit beschrifteten Seiten');
// Streichholz-Quadrate: n Quadrate in einer Reihe
const hoelzer = (art) => {
  let g = '';
  const s = (x1, y1, x2, y2) => { g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>`; };
  let x = 12;
  for (let n = 1; n <= 3; n++) {
    const x0 = x, a = 30;
    if (art === 'quadrat') { for (let i = 0; i < n; i++) { s(x0 + i * a, 20, x0 + (i + 1) * a, 20); s(x0 + i * a, 50, x0 + (i + 1) * a, 50); } for (let i = 0; i <= n; i++) s(x0 + i * a, 20, x0 + i * a, 50); x += n * a; }
    else { for (let i = 0; i < n; i++) s(x0 + i * a, 50, x0 + (i + 1) * a, 50); for (let i = 0; i < n; i++) { s(x0 + i * a, 50, x0 + i * a + a / 2, 24); s(x0 + i * a + a / 2, 24, x0 + (i + 1) * a, 50); } for (let i = 0; i < n - 1; i++) s(x0 + i * a + a / 2, 24, x0 + (i + 1) * a + a / 2, 24); x += n * a; }
    g += txt((x0 + x) / 2, 74, `n = ${n}`);
    x += 36;
  }
  return svg(300, 82, g, art === 'quadrat' ? 'Figurenfolge aus Streichholzquadraten für n gleich 1, 2 und 3' : 'Figurenfolge aus Streichholzdreiecken für n gleich 1, 2 und 3');
};
const AUF = {
  leicht: [
    () => { const k = zufall(2, 9), d = zufall(1, 12), plus = wahl([true, false]); return aufstell({ titel: 'Term zum Text', frage: `Schreibe als Term: das ${k}-Fache einer Zahl \\(x\\), ${plus ? 'vermehrt' : 'vermindert'} um ${d}.`, name: 'T', soll: `${k}*x${plus ? '+' : '-'}${d}`, ltex: `${k}x ${plus ? '+' : '-'} ${d}`, tipps: ['„Das … -Fache“ heißt mal.', `„${plus ? 'vermehrt' : 'vermindert'} um“ heißt ${plus ? 'plus' : 'minus'}.`], falsch: [{ term: `${k}*(x${plus ? '+' : '-'}${d})`, hinweis: 'Erst wird vervielfacht, dann geändert. Keine Klammer.' }] }); },
    () => { const p = zufall(2, 8), g = zufall(3, 12); return aufstell({ titel: 'Term aus dem Alltag', frage: `Ein Ausflug kostet ${g} € für den Bus und ${p} € je Person. Stelle einen Term für die Kosten bei \\(x\\) Personen auf.`, name: 'K', soll: `${p}*x+${g}`, ltex: `${p}x + ${g}`, tipps: ['Was fällt einmal an, was für jede Person?'], falsch: [{ term: `${g}*x+${p}`, hinweis: 'Der Buspreis fällt nur einmal an.' }] }); },
    () => { const s = zufall(2, 9); return aufstell({ titel: 'Umfang', frage: `Stelle einen Term für den Umfang des Rechtecks auf.${rechteckBild('x', `${s} cm`)}`, name: 'U', soll: `2*x+${2 * s}`, ltex: `2x + ${2 * s}`, tipps: ['Der Umfang ist die Summe aller vier Seiten.'], falsch: [{ term: `x+${s}`, hinweis: 'Jede Seitenlänge kommt zweimal vor.' }, { term: `${s}*x`, hinweis: 'Das ist der Flächeninhalt.' }] }); },
  ],
  mittel: [
    () => { const d = zufall(1, 8); return aufstell({ titel: 'Umfang', frage: `Stelle einen Term für den Umfang der Figur auf.${dreieckBild('x', `x + ${d}`)}`, name: 'U', soll: `3*x+${2 * d}`, ltex: `3x + ${2 * d}`, tipps: ['Addiere alle drei Seiten.', `\\(x + 2(x + ${d})\\), denn die beiden Schenkel sind gleich lang.`], falsch: [{ term: `2*x+${d}`, hinweis: 'Das Dreieck hat drei Seiten.' }] }); },
    () => { const d = zufall(2, 8); return aufstell({ titel: 'Flächeninhalt', frage: `Stelle einen Term für den Flächeninhalt auf.${rechteckBild(`x + ${d}`, 'x')}`, name: 'A', soll: `x*(x+${d})`, ltex: `x(x + ${d})`, tipps: ['Flächeninhalt = Länge mal Breite.'], falsch: [{ term: `4*x+${2 * d}`, hinweis: 'Das ist der Umfang.' }, { term: `x^2+${d}`, hinweis: 'Die ganze Länge wird mit \\(x\\) multipliziert: Klammer.' }] }); },
    () => { const art = wahl(['quadrat', 'dreieck']); const soll = art === 'quadrat' ? '3*n+1' : '4*n-1'; return aufstell({ titel: 'Figurenfolge', frage: `Wie viele Hölzer braucht die \\(n\\)-te Figur? Stelle einen Term auf.${hoelzer(art)}`, name: 'H', soll, ltex: art === 'quadrat' ? '3n + 1' : '4n - 1', vars: ['n'], tipps: ['Zähle die Hölzer für \\(n = 1, 2, 3\\).', 'Um wie viele Hölzer wächst die Figur von Schritt zu Schritt?'], falsch: [{ term: art === 'quadrat' ? '4*n' : '3*n', hinweis: 'Benachbarte Figuren teilen sich Hölzer.' }] }); },
    () => { const k = zufall(2, 6), d = zufall(1, 9); return aufstell({ titel: 'Term zum Text', frage: `Schreibe als Term: das ${k}-Fache der Summe aus einer Zahl \\(x\\) und ${d}.`, name: 'T', soll: `${k}*(x+${d})`, ltex: `${k}(x + ${d})`, tipps: ['Die Summe wird als Ganzes vervielfacht: Klammer.'], falsch: [{ term: `${k}*x+${d}`, hinweis: 'Vervielfacht wird die ganze Summe.' }] }); },
  ],
  schwer: [
    () => { const c = zufall(1, 4), a = c + zufall(2, 5), b = c + zufall(2, 6); return aufstell({ titel: 'Zusammengesetzte Figur', frage: `Alle Ecken sind rechte Winkel. Stelle einen Term für den Flächeninhalt auf.${lBild(`${a}x`, `${b}x`, `${c}x`)}`, name: 'A', soll: `${c * a + (b - c) * c}*x^2`, ltex: `${c * a + (b - c) * c}x^{2}`, tipps: ['Zerlege die Figur in zwei Rechtecke.', `Das untere rechte Rechteck ist \\(${b}x - ${c}x\\) breit und \\(${c}x\\) hoch.`], falsch: [{ term: `${c * a + b * c}*x^2`, hinweis: 'Ein Stück wurde doppelt gezählt.' }] }); },
    () => { const d = zufall(2, 6), e = zufall(1, 5); return aufstell({ titel: 'Term zum Text', frage: `Ein Rechteck ist \\(x\\) cm breit und ${d} cm länger als breit. Beide Seiten werden um ${e} cm verlängert. Stelle einen Term für den Zuwachs des Flächeninhalts auf.`, name: 'Z', soll: `(x+${e})*(x+${d + e})-x*(x+${d})`, ltex: `${2 * e}x + ${e * (d + e)}`, tipps: ['Zuwachs = neue Fläche minus alte Fläche.', `Die neuen Seiten sind \\(x + ${e}\\) und \\(x + ${d + e}\\).`], falsch: [{ term: `${e * e}`, hinweis: 'Es kommen auch Streifen an den Seiten dazu.' }] }); },
    () => { const m = zufall(3, 9), d = zufall(2, 9); return aufstell({ titel: 'Sammelkarten', frage: `Lea hat \\(x\\) Sammelkarten. Noah hat ${m === 3 ? 'dreimal' : `${m}-mal`} so viele, wie Lea hätte, wenn sie ${d} Karten dazubekäme. Davon verschenkt er ${d}. Stelle einen Term für die Anzahl von Noahs Karten auf.`, name: 'N', soll: `${m}*(x+${d})-${d}`, ltex: `${m}x + ${m * d - d}`, tipps: [`Wie viele Karten hätte Lea mit ${d} Karten mehr?`, 'Diese ganze Anzahl wird vervielfacht. Danach wird abgezogen.'], falsch: [{ term: `${m}*x+${d}-${d}`, hinweis: 'Vervielfacht wird die ganze Summe: Klammer.' }] }); },
  ],
};

// ---------- Termwerte ----------
const wert = (termTex, x, soll, tipps, weg) => zahlTeil({ tex: 'T', frage: `Berechne den Termwert von \\(${termTex}\\) für ${x}.`, soll, tipps, loesung: `T = ${weg} = ${soll}` });
const WERT = {
  leicht: [
    () => { const a = zufall(2, 9), b = nichtNull(-9, 9), x = zufall(1, 9); return wert(lin(a, b), `\\(x = ${x}\\)`, a * x + b, ['Ersetze \\(x\\) durch die Zahl. Zwischen Zahl und Variable steht ein Malpunkt.'], `${a} \\cdot ${x} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`); },
    () => { const a = zufall(2, 9), x = zufall(2, 9); return wert(`${a}(x - 1)`, `\\(x = ${x}\\)`, a * (x - 1), ['Erst die Klammer.'], `${a} \\cdot (${x} - 1)`); },
  ],
  mittel: [
    () => { const a = ab2(-6, 6), b = nichtNull(-6, 6), x = -zufall(1, 6); return wert(summeTex([[1, 'x^2'], [a, 'x'], [b, '']]), `\\(x = ${x}\\)`, x * x + a * x + b, ['Setze negative Zahlen immer in Klammern ein.'], `(${x})^2 ${a < 0 ? '-' : '+'} ${Math.abs(a)} \\cdot (${x}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}`); },
    () => { const a = nichtNull(2, 6), b = nichtNull(2, 6), x = nichtNull(-6, 6), y = nichtNull(-6, 6); return wert(`${a}x - ${b}y`, `\\(x = ${x}\\) und \\(y = ${y}\\)`, a * x - b * y, ['Setze beide Werte ein. Achte auf das Minus vor negativen Zahlen.'], `${a} \\cdot ${kl(x)} - ${b} \\cdot ${kl(y)}`); },
    () => { const x = -zufall(2, 6), a = zufall(2, 5); return wert(`-x^2 + ${a}x`, `\\(x = ${x}\\)`, -x * x + a * x, ['\\(-x^2\\): erst quadrieren, dann das Minus.'], `-(${x})^2 + ${a} \\cdot (${x})`); },
  ],
  schwer: [
    () => { const x = wahl([0.5, -0.5, 1.5, -1.5, 2.5]), a = wahl([2, 4, 6, 8]), b = ab2(-9, 9); const s = a * x * x + b * x; return zahlTeil({ tex: 'T', frage: `Berechne den Termwert von \\(${summeTex([[a, 'x^2'], [b, 'x']])}\\) für \\(x = ${z(x)}\\).`, soll: s, tipps: ['Erst quadrieren, dann multiplizieren.'], loesung: `T = ${a} \\cdot (${z(x)})^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)} \\cdot (${z(x)}) = ${z(s)}` }); },
    () => { const x = zufall(3, 9), a = nichtNull(1, 6); const k = nichtNull(2, 9); const s = k * x + a; return zahlTeil({ tex: 'x', frage: `Für welches \\(x\\) hat der Term \\(${lin(k, a)}\\) den Wert ${s}?`, soll: x, tipps: ['Rechne rückwärts.'], loesung: `x = (${s} - ${a}) : ${k} = ${x}` }); },
    () => { const a = nichtNull(-5, 5), b = nichtNull(-5, 5), x = nichtNull(-4, 4); const s = (x + a) * (x + b) - x * x; return wert(`(${lin(1, a)})(${lin(1, b)}) - x^2`, `\\(x = ${x}\\)`, s, ['Du kannst einsetzen oder zuerst vereinfachen.'], `(${x + a}) \\cdot (${x + b}) - ${x * x}`); },
  ],
};

const POOLS = { zusammenfassen: ZUS, ausmultiplizieren: AUS, faktorisieren: FAK, aufstellen: AUF, termwerte: WERT };
const TEXTE = {
  zusammenfassen: 'Fasse so weit wie möglich zusammen.', ausmultiplizieren: 'Multipliziere aus und fasse zusammen.', faktorisieren: 'Schreibe als Produkt (ausklammern).',
  aufstellen: 'Stelle passende Terme auf.', termwerte: 'Berechne Termwerte.', alle: 'Bearbeite die Aufgaben zu Termen.',
};

export const arten = [
  { id: 'zusammenfassen', titel: 'Zusammenfassen' },
  { id: 'ausmultiplizieren', titel: 'Ausmultiplizieren' },
  { id: 'faktorisieren', titel: 'Ausklammern und faktorisieren' },
  { id: 'aufstellen', titel: 'Terme zu Texten und Figuren' },
  { id: 'termwerte', titel: 'Termwerte berechnen' },
];
export const neueAufgabe = (stufe, art) => artAufgabe(POOLS, TEXTE, stufe, art);
