// Trainer: Bestimmtes Integral und Hauptsatz

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { wahl, zufall, nichtNull, termGleich, stammGleich, alsFn } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Bestimmtes Integral und Hauptsatz';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = (z, n = 1) => new Bruch(z, n);
const stamm = (p) => new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);
const komma = (v, n = 2) => String(+(+v).toFixed(n)).replace('.', '{,}');
const wt = (b) => (b.n === 1 ? b.tex() : `${b.tex()} \\approx ${komma(b.wert)}`);
const kl = (v) => (v < 0 ? `(${v})` : `${v}`);
const vz = (v) => (v < 0 ? `- ${komma(-v)}` : `+ ${komma(v)}`);
const INT = (a, b, f) => `\\displaystyle\\int_{${a}}^{${b}} ${f}\\,dx`;

// Zahlschritt: exakte Brüche, Rundung auf zwei Stellen zählt. falsch = [[wert, hinweis]]
function zahl({ id, titel: t, frage, label, soll, falsch = [], tipps, loesung }) {
  const s = typeof soll === 'number' ? soll : soll.wert;
  const glatt = Math.abs(s * 100 - Math.round(s * 100)) < 1e-9;
  return zahlSchritt({
    id, titel: t, frage: frage + (glatt ? '' : ' (Bruch oder zwei Nachkommastellen)'), felder: [{ label, soll: s }], tipps, loesung, tol: glatt ? 0.001 : 0.006,
    falsch: falsch.filter(([v]) => Number.isFinite(v) && Math.abs(v - s) > 0.02).map(([v, hinweis]) => ({ werte: [v], hinweis })),
  });
}

// Stammfunktion bzw. Term
function term({ id, titel: t, frage, label, plain, stammfkt = false, falsch = [], tipps, loesung }) {
  const passt = (e, soll) => (stammfkt ? stammGleich(e, soll) : termGleich(e, soll));
  return {
    id, titel: t, frage, _f: alsFn(plain), _plain: stammfkt ? `${plain}+C` : plain,
    eingabe: { art: 'felder', felder: [{ name: 't', label, breit: true }] },
    pruefe: (w) => {
      const e = String(w.t ?? '');
      if (passt(e, plain)) return { ok: true };
      for (const [f, hinweis] of falsch) if (passt(e, f)) return { ok: false, hinweis };
      return { ok: false, hinweis: stammfkt ? 'Leite deine Antwort zur Probe ab.' : tipps[0] };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

// ---------- Berechnen mit dem Hauptsatz ----------

function mitHauptsatz({ fTex, fPlain, F, FTex, a, b, wert, exakt, aTex = a, bTex = b, falschF = [] }) {
  const Fx = alsFn(F), Fa = Fx(a), Fb = Fx(b), fx = alsFn(fPlain);
  return {
    text: `Berechne mit dem Hauptsatz: \\(${INT(aTex, bTex, fTex)}\\)`,
    schritte: [
      term({ id: 'F', titel: 'Stammfunktion', frage: 'Gib eine Stammfunktion des Integranden an.', label: 'F(x) =', plain: F, stammfkt: true, falsch: [[fPlain, 'Das ist der Integrand selbst. Gesucht ist eine Funktion, deren Ableitung so aussieht.'], ...falschF],
        tipps: ['Leite Summand für Summand auf.', 'Die Ableitung deiner Funktion muss wieder der Integrand sein.'], loesung: `\\(F(x) = ${FTex}\\)` }),
      zahl({ id: 'I', titel: 'Grenzen einsetzen', frage: 'Berechne das Integral als \\(F(b) - F(a)\\).', label: 'I =', soll: wert,
        falsch: [[Fa - Fb, 'Reihenfolge vertauscht: obere Grenze minus untere Grenze.'], [Fb, 'Die untere Grenze fehlt: Ziehe \\(F(a)\\) ab.'], [Fb + Fa, 'Die beiden Werte werden subtrahiert, nicht addiert.'], [fx(b) - fx(a), 'Setze die Grenzen in die Stammfunktion ein, nicht in den Integranden.']],
        tipps: ['\\(\\int_a^b f(x)\\,dx = F(b) - F(a)\\)', `Berechne \\(F(${bTex})\\) und \\(F(${aTex})\\) einzeln und ziehe dann ab. Setze negative Werte in Klammern.`], loesung: `\\(F(${bTex}) - F(${aTex}) ${exakt ? `= ${exakt}` : `\\approx ${komma(wert)}`}\\)` }),
    ],
  };
}

function polyIntegral(p, a, b) {
  const F = stamm(p), I = F.wertExakt(b).sub(F.wertExakt(a));
  return mitHauptsatz({ fTex: p.grad > 0 && p.k.filter((c) => !c.null).length > 1 ? `\\big(${p.tex()}\\big)` : p.tex(), fPlain: p.toString(), F: F.toString(), FTex: F.tex(), a, b, wert: I.wert, exakt: wt(I) });
}

function hauptsatz(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([1, 2, 3]), k = (n + 1) * wahl([1, 2]), c = wahl([0, 0, 1, 2, 4]);
    const p = new Polynom(Array.from({ length: n + 1 }, (_, i) => (i === n ? k : i === 0 ? c : 0)));
    const a = wahl([0, 1]), b = a + wahl([1, 2]);
    return polyIntegral(p, a, b);
  }
  if (stufe === 'mittel') {
    const art = wahl(['poly', 'poly', 'exp', 'kehr', 'sin']);
    if (art === 'poly') { const a = zufall(-3, -1), b = zufall(1, 3); return polyIntegral(new Polynom([nichtNull(-5, 5), nichtNull(-4, 4), wahl([-3, -1, 1, 3, 2])]), a, b); }
    const k = wahl([2, 3, 4, 5]);
    if (art === 'exp') { const b = wahl([1, 2, 3]); return mitHauptsatz({ fTex: `${k}e^{x}`, fPlain: `${k}*e^x`, F: `${k}*e^x`, FTex: `${k}e^{x}`, a: 0, b, wert: k * (Math.exp(b) - 1) }); }
    if (art === 'kehr') { const b = wahl([2, 3, 4, 5]); return mitHauptsatz({ fTex: `\\frac{${k}}{x}`, fPlain: `${k}/x`, F: `${k}*ln(abs(x))`, FTex: `${k}\\ln|x|`, a: 1, b, wert: k * Math.log(b), exakt: `${k}\\ln ${b} \\approx ${komma(k * Math.log(b))}` }); }
    const halb = Math.random() < 0.5;
    return mitHauptsatz({ fTex: `${k}\\sin(x)`, fPlain: `${k}*sin(x)`, F: `-${k}*cos(x)`, FTex: `-${k}\\cos(x)`, a: 0, b: halb ? Math.PI / 2 : Math.PI, aTex: '0', bTex: halb ? '\\pi/2' : '\\pi', wert: halb ? k : 2 * k, exakt: `${halb ? k : 2 * k}`, falschF: [[`${k}*cos(x)`, 'Vorzeichen: Die Stammfunktion von \\(\\sin x\\) ist \\(-\\cos x\\).']] });
  }
  // Integralfunktion: Hauptsatz in der anderen Richtung
  const a = wahl([0, 1, 2]), m = wahl([2, 4, 6, -2]), n = nichtNull(-6, 6);
  const p = new Polynom([n, m]), F = stamm(p), I = F.add(new Polynom([F.wertExakt(a).neg()]));
  const zweite = -n * 2 / m - a; // zweite Nullstelle von I
  const x1 = a + zufall(2, 4);
  return {
    text: `Gegeben ist die Integralfunktion \\(I(x) = \\displaystyle\\int_{${a}}^{x} \\big(${new Polynom([n, m], 't').tex()}\\big)\\,dt\\).`,
    schritte: [
      term({ id: 'I', titel: 'Integralfunktion', frage: 'Gib \\(I(x)\\) ohne Integralzeichen an.', label: 'I(x) =', plain: I.toString(),
        falsch: [[F.toString(), a ? `Die untere Grenze fehlt: Ziehe den Wert bei \\(t = ${a}\\) ab.` : '']].filter((x) => x[1]),
        tipps: ['\\(I(x) = F(x) - F(a)\\)', `Bilde eine Stammfunktion von \\(${p.tex()}\\) und ziehe ihren Wert an der Stelle \\(${a}\\) ab.`], loesung: `\\(I(x) = ${I.tex()}\\)` }),
      term({ id: 'A', titel: 'Ableitung', frage: 'Wie lautet \\(I\'(x)\\)?', label: "I'(x) =", plain: p.toString(),
        falsch: [[I.toString(), 'Das ist \\(I\\) selbst. Gefragt ist die Ableitung.']], tipps: ['Hauptsatz: Die Integralfunktion ist eine Stammfunktion des Integranden.', 'Die Ableitung der Integralfunktion ist der Integrand, mit \\(x\\) statt \\(t\\).'], loesung: `\\(I'(x) = ${p.tex()}\\)` }),
      zahl({ id: 'W', titel: 'Funktionswert', frage: `Berechne \\(I(${x1})\\).`, label: `I(${x1}) =`, soll: I.wertExakt(x1), falsch: [[F.wert(x1), 'Die untere Grenze wird abgezogen.'], [p.wert(x1), 'Das ist der Wert des Integranden. Setze in \\(I\\) ein.']],
        tipps: ['Setze in deinen Term aus a) ein.', `Setze \\(x = ${x1}\\) ein.`], loesung: `\\(I(${x1}) = ${I.wertExakt(x1).tex()}\\)` }),
      ...(Number.isFinite(zweite) && Math.abs(zweite - a) > 1e-9 ? [zahl({ id: 'N', titel: 'Weitere Nullstelle', frage: `Eine Nullstelle von \\(I\\) ist \\(x = ${a}\\). Wie heißt die andere?`, label: 'x =', soll: zweite, falsch: [[a, 'Diese Nullstelle ist schon bekannt.'], [-n / m, 'Das ist die Nullstelle des Integranden. Dort hat \\(I\\) ein Extremum.']],
        tipps: ['Löse \\(I(x) = 0\\).', 'Nutze die pq-Formel oder die Symmetrie der Parabel um die Nullstelle von \\(I\'\\).'], loesung: `\\(I(x) = 0 \\Rightarrow x = ${komma(zweite)}\\)` })] : []),
    ],
  };
}

// ---------- Rechenregeln ----------

function regeln(stufe) {
  const a = wahl([-2, -1, 0, 1]), b = a + zufall(2, 3), c = b + zufall(2, 3);
  const A = nichtNull(-8, 9), C = nichtNull(-8, 9), G = nichtNull(-6, 7), k = wahl([2, 3, 4, -2]);
  const f = 'f(x)', g = 'g(x)';
  const gegeben = (l) => `\\(f\\) und \\(g\\) sind stetig. Bekannt ist: ${l.join(', ')}.`;
  const Iab = `\\(${INT(a, b, f)} = ${A}\\)`, Ibc = `\\(${INT(b, c, f)} = ${C}\\)`, Iac = `\\(${INT(a, c, f)} = ${A + C}\\)`, Jab = `\\(${INT(a, b, g)} = ${G}\\)`;
  const s = (id, titel_, aufg, soll, falsch, tipps, rechnung) => zahl({ id, titel: titel_, frage: `Berechne \\(${aufg}\\).`, label: 'I =', soll, falsch, tipps, loesung: `\\(${rechnung} = ${soll}\\)` });
  const tauschen = (id) => s(id, 'Grenzen vertauschen', INT(b, a, f), -A, [[A, 'Beim Vertauschen der Grenzen wechselt das Vorzeichen.']], ['Was passiert, wenn man die Grenzen vertauscht?', '\\(\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx\\)'], `-(${A})`);
  const faktor = (id) => s(id, 'Faktor', INT(a, b, `${k} \\cdot ${f}`), k * A, [[k + A, 'Ein Faktor wird multipliziert, nicht addiert.'], [A, 'Der Faktor fehlt.']], ['Ein konstanter Faktor darf vor das Integral.', '\\(\\int k \\cdot f = k \\cdot \\int f\\)'], `${k} \\cdot ${kl(A)}`);
  const summe = (id) => s(id, 'Intervalle zusammensetzen', INT(a, c, f), A + C, [[A - C, 'Aneinandergrenzende Integrale werden addiert.'], [A * C, 'Die Werte werden addiert, nicht multipliziert.']], ['Die beiden Intervalle grenzen aneinander.', `\\(\\int_{${a}}^{${c}} = \\int_{${a}}^{${b}} + \\int_{${b}}^{${c}}\\)`], `${A} + ${kl(C)}`);
  if (stufe === 'leicht') {
    const art = wahl(['ts', 'fs', 'tf']);
    return { text: gegeben([Iab, Ibc]), schritte: art === 'ts' ? [tauschen('r0'), summe('r1')] : art === 'fs' ? [faktor('r0'), summe('r1')] : [tauschen('r0'), faktor('r1')] };
  }
  const rest = (id) => s(id, 'Teilintervall', INT(b, c, f), C, [[A + C + A, 'Ziehe das Teilstück ab, statt es zu addieren.'], [A - (A + C), 'Reihenfolge: ganzes Intervall minus erstes Teilstück.']], ['Das gesuchte Intervall ist der Rest.', `\\(\\int_{${b}}^{${c}} = \\int_{${a}}^{${c}} - \\int_{${a}}^{${b}}\\)`], `${A + C} - ${kl(A)}`);
  if (stufe === 'mittel') {
    return { text: gegeben([Iab, Iac, Jab]), schritte: [rest('r0'), s('r1', 'Summenregel', INT(a, b, `\\big(${f} + ${g}\\big)`), A + G, [[A - G, 'Die Integrale werden addiert.']], ['Eine Summe darf man gliedweise integrieren.', '\\(\\int (f + g) = \\int f + \\int g\\)'], `${A} + ${kl(G)}`),
      s('r2', 'Kombinieren', INT(c, b, f), -C, [[C, 'Achte auf die Reihenfolge der Grenzen.']], ['Nutze dein Ergebnis aus a).', 'Die Grenzen sind gegenüber a) vertauscht.'], `-\\big(${C}\\big)`)] };
  }
  const m = wahl([2, 3]), q = nichtNull(-4, 4), L = b - a;
  return { text: gegeben([Iab, Jab, Iac]), schritte: [
    s('r0', 'Konstante im Integranden', INT(a, b, `\\big(${f} ${vz(q)}\\big)`), A + q * L, [[A + q, `Die Konstante wird auch integriert: \\(\\int_{${a}}^{${b}} ${q}\\,dx = ${q} \\cdot ${L}\\).`], [A, 'Die Konstante fehlt.']], ['Zerlege in zwei Integrale.', `Das Integral über die Konstante ist ein Rechteck der Breite \\(${L}\\).`], `${A} + ${q === 1 ? L : `${kl(q)} \\cdot ${L}`}`),
    s('r1', 'Linearkombination', INT(b, a, `\\big(${m} \\cdot ${f} - ${g}\\big)`), -(m * A - G), [[m * A - G, 'Die Grenzen sind vertauscht: Das Vorzeichen wechselt.'], [-(m * A + G), 'Das Integral über \\(g\\) wird abgezogen.']], ['Erst die Grenzen ordnen, dann gliedweise integrieren.', `\\(-\\left(${m}\\int_{${a}}^{${b}} f - \\int_{${a}}^{${b}} g\\right)\\)`], `-(${m} \\cdot ${kl(A)} - ${kl(G)})`),
    s('r2', 'Teilstück mit Faktor', INT(b, c, `${k} \\cdot ${f}`), k * C, [[C, 'Der Faktor fehlt.'], [k * (A + C), 'Gefragt ist nur das Intervall ab der mittleren Stelle.']], [`Berechne zuerst das Integral über \\([${b}; ${c}]\\) ohne Faktor.`, `\\(\\int_{${b}}^{${c}} f = \\int_{${a}}^{${c}} f - \\int_{${a}}^{${b}} f\\)`], `${k} \\cdot \\big(${A + C} - ${kl(A)}\\big)`),
  ] };
}

// ---------- Orientierter Flächeninhalt am Graphen ----------

const zeichen = (v) => String(v).replace('-', '−').replace('.', ',');
function raster({ x0, x1, y0, y1, pfad, linien = [], label }) {
  const u = Math.min(34, 300 / (x1 - x0)), uy = Math.min(30, 230 / (y1 - y0)), W = (x1 - x0) * u + 40, H = (y1 - y0) * uy + 36;
  const X = (x) => +(20 + (x - x0) * u).toFixed(1), Y = (y) => +(18 + (y1 - y) * uy).toFixed(1);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:${Math.round(W * 1.15)}px;margin:8px 0" font-family="inherit" font-size="11">`;
  const sx = x1 - x0 > 12 ? 2 : 1, sy = y1 - y0 > 10 ? 2 : 1;
  for (let x = Math.ceil(x0); x <= x1; x++) s += `<line x1="${X(x)}" y1="${Y(y1)}" x2="${X(x)}" y2="${Y(y0)}" stroke="currentColor" stroke-opacity=".15"/>`;
  for (let y = Math.ceil(y0); y <= y1; y++) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="currentColor" stroke-opacity=".15"/>`;
  s += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1) + 12}" y2="${Y(0)}" stroke="currentColor" stroke-width="1.4"/><line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1) - 10}" stroke="currentColor" stroke-width="1.4"/>`;
  s += `<path d="M${X(x1) + 17} ${Y(0)}l-7 -3.5v7z M${X(0)} ${Y(y1) - 15}l-3.5 7h7z" fill="currentColor"/><text x="${X(x1) + 10}" y="${Y(0) - 7}" fill="currentColor">x</text><text x="${X(0) + 7}" y="${Y(y1) - 7}" fill="currentColor">y</text>`;
  for (let x = Math.ceil(x0); x <= x1; x += 1) if (x !== 0 && x % sx === 0) s += `<text x="${X(x)}" y="${Y(0) + 13}" text-anchor="middle" fill="currentColor">${zeichen(x)}</text>`;
  for (let y = Math.ceil(y0); y <= y1; y++) if (y !== 0 && y % sy === 0) s += `<text x="${X(0) - 5}" y="${Y(y) + 4}" text-anchor="end" fill="currentColor">${zeichen(y)}</text>`;
  for (const [ax, ay, bx, by] of linien) s += `<line x1="${X(ax)}" y1="${Y(ay)}" x2="${X(bx)}" y2="${Y(by)}" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>`;
  s += `<polyline points="${pfad.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/>`;
  return `${s}</svg>`;
}

// Streckenzug mit Ecken an ganzen Stellen; Vorzeichenwechsel nur an Ecken oder genau in Streckenmitte
function streckenzug() {
  for (;;) {
    const pts = [[0, wahl([1, 2, 3])]];
    const form = wahl([[2, 2, 2, 2], [2, 2, 2, 2], [1, 2, 2, 3], [2, 1, 2, 2]]);
    for (const [i, w] of form.entries()) {
      const [x, y] = pts[pts.length - 1];
      const ny = i < 1 ? wahl([y, y, 0]) : i === 1 ? wahl([-2, -3, -1]) : i === 2 ? wahl([-2, -3, -1]) : wahl([0, 1, 2, 3]);
      pts.push([x + w, i === 1 && y === 0 ? nichtNull(-3, -1) : ny]);
    }
    // Schnittstellen mit der x-Achse müssen gut ablesbar sein (halbe oder ganze Zahlen)
    const gut = pts.slice(1).every(([x, y], i) => { const [u, v] = pts[i]; if (v * y >= 0) return true; const n = u + (x - u) * v / (v - y); return Math.abs(2 * n - Math.round(2 * n)) < 1e-9; });
    if (gut) return pts;
  }
}
const wertAn = (pts, x) => { const i = pts.findIndex(([u], k) => k < pts.length - 1 && x >= u - 1e-9 && x <= pts[k + 1][0] + 1e-9); const [a, ya] = pts[i], [b, yb] = pts[i + 1]; return ya + ((yb - ya) * (x - a)) / (b - a); };
// Stücke mit festem Vorzeichen zwischen a und b
function stuecke(pts, a, b) {
  const xs = [a, ...pts.map(([x]) => x).filter((x) => x > a && x < b), b];
  pts.slice(1).forEach(([x, y], i) => { const [u, v] = pts[i]; if (v * y < 0) { const n = u + (x - u) * v / (v - y); if (n > a && n < b) xs.push(n); } });
  xs.sort((p, q) => p - q);
  return xs.slice(1).map((r, i) => { const l = xs[i]; return { l, r, I: ((wertAn(pts, l) + wertAn(pts, r)) / 2) * (r - l) }; });
}
const integralZug = (pts, a, b) => +stuecke(pts, a, b).reduce((s, t) => s + t.I, 0).toFixed(6);
const flaecheZug = (pts, a, b) => +stuecke(pts, a, b).reduce((s, t) => s + Math.abs(t.I), 0).toFixed(6);
// Summe der Teilflächen samt Ergebnis (bei nur einem Teil ohne doppelte Zahl)
const rechnung = (pts, a, b, betrag) => {
  const l = stuecke(pts, a, b).filter((t) => t.I).map((t) => komma(betrag ? Math.abs(t.I) : t.I));
  const summe = komma(betrag ? flaecheZug(pts, a, b) : integralZug(pts, a, b));
  return l.length < 2 ? summe : `${l.map((v, i) => (i && !v.startsWith('-') ? `+ ${v}` : v)).join(' ')} = ${summe}`;
};

function graph(stufe) {
  const pts = streckenzug(), E = pts[pts.length - 1][0];
  const bild = raster({ x0: -0.5, x1: E + 0.5, y0: -4, y1: 4, pfad: pts, label: `Graph von f aus Geradenstücken mit den Eckpunkten ${pts.map(([x, y]) => `(${x} | ${y})`).join(', ')}` });
  const schritt = (id, a, b, frage) => zahl({ id, titel: 'Integral ablesen', frage: frage || `Bestimme \\(${INT(a, b, 'f(x)')}\\).`, label: 'I =', soll: integralZug(pts, a, b),
    falsch: [[flaecheZug(pts, a, b), 'Flächen unter der x-Achse zählen beim Integral negativ.'], [-integralZug(pts, a, b), 'Prüfe die Vorzeichen: Über der x-Achse positiv, darunter negativ.']],
    tipps: ['Zerlege die Fläche in Rechtecke, Dreiecke und Trapeze.', 'Über der x-Achse zählt der Inhalt positiv, darunter negativ. Addiere mit Vorzeichen.'], loesung: `\\(I = ${rechnung(pts, a, b)}\\)` });
  const flaeche = (id, a, b) => zahl({ id, titel: 'Flächeninhalt', frage: `Wie groß ist die Fläche zwischen Graph und x-Achse über \\([${a};\\ ${b}]\\)?`, label: 'A =', soll: flaecheZug(pts, a, b),
    falsch: [[integralZug(pts, a, b), 'Das ist das Integral. Beim Flächeninhalt zählen alle Teile positiv.'], [Math.abs(integralZug(pts, a, b)), 'Addiere die Beträge der einzelnen Teile, nicht den Betrag der Summe.']],
    tipps: ['Flächeninhalte sind nie negativ.', 'Berechne jedes Teilstück einzeln und addiere die Beträge.'], loesung: `\\(A = ${rechnung(pts, a, b, true)}\\)` });
  const k = pts.map(([x]) => x);
  if (stufe === 'leicht') return { text: `Abgebildet ist der Graph von \\(f\\).${bild}`, schritte: [schritt('g0', 0, k[1]), schritt('g1', k[2], k[3])] };
  if (stufe === 'mittel') return { text: `Abgebildet ist der Graph von \\(f\\).${bild}`, schritte: [schritt('g0', 0, k[2]), schritt('g1', 0, E), flaeche('g2', 0, E)] };
  // Integralfunktion I(x) = ∫0^x f
  const kand = [0, ...pts.slice(1).flatMap(([x, y], i) => { const [u, v] = pts[i]; return v * y < 0 ? [u + (x - u) * v / (v - y), x] : [x]; })];
  const xmax = kand.reduce((m, x) => (integralZug(pts, 0, x || 1e-9) > integralZug(pts, 0, m || 1e-9) + 1e-6 ? x : m), 0);
  const Ix = (x) => (x ? integralZug(pts, 0, x) : 0);
  // Größtwert muss eindeutig sein
  const eindeutig = Array.from({ length: E * 4 + 1 }, (_, i) => i / 4).every((x) => Math.abs(x - xmax) < 1e-9 || Ix(x) < Ix(xmax) - 1e-6);
  const min = Math.min(...Array.from({ length: E * 4 + 1 }, (_, i) => Ix(i / 4)));
  return {
    text: `Abgebildet ist der Graph von \\(f\\). Es ist \\(I(x) = \\displaystyle\\int_0^{x} f(t)\\,dt\\).${bild}`,
    schritte: [
      zahl({ id: 'g0', titel: 'Wert der Integralfunktion', frage: `Bestimme \\(I(${E})\\).`, label: `I(${E}) =`, soll: Ix(E), falsch: [[flaecheZug(pts, 0, E), 'Flächen unter der x-Achse zählen negativ.'], [wertAn(pts, E), 'Das ist der Funktionswert von \\(f\\). Gefragt ist die orientierte Fläche von 0 bis dort.']],
        tipps: ['\\(I(x)\\) ist die orientierte Fläche von 0 bis \\(x\\).', 'Addiere alle Teilflächen mit Vorzeichen.'], loesung: `\\(I(${E}) = ${rechnung(pts, 0, E)}\\)` }),
      ...(eindeutig ? [zahl({ id: 'g1', titel: 'Größter Wert', frage: `An welcher Stelle in \\([0;\\ ${E}]\\) ist \\(I(x)\\) am größten?`, label: 'x =', soll: xmax, falsch: [[0, 'Bei 0 ist \\(I = 0\\). Solange \\(f\\) positiv ist, wächst \\(I\\).']],
        tipps: ['\\(I\'(x) = f(x)\\)', '\\(I\\) wächst, solange der Graph von \\(f\\) über der x-Achse liegt. Vergleiche auch das Ende des Intervalls.'], loesung: `\\(x = ${komma(xmax)}\\)` })] : []),
      zahl({ id: 'g2', titel: 'Kleinster Wert', frage: `Welches ist der kleinste Wert von \\(I\\) auf \\([0;\\ ${E}]\\)?`, label: 'I_{\\min} =', soll: min, falsch: [[Math.min(...pts.map((p) => p[1])), 'Gesucht ist der kleinste Wert von \\(I\\), nicht von \\(f\\).']],
        tipps: ['\\(I\\) fällt, wo \\(f\\) negativ ist.', 'Kandidaten sind der Anfang, das Ende und die Stellen, an denen \\(f\\) von negativ zu positiv wechselt.'], loesung: `\\(I_{\\min} = ${komma(min)}\\)` }),
    ],
  };
}

// ---------- Mittelwert ----------

function mittelwert(stufe) {
  const mw = (p, a, b) => { const F = stamm(p); return F.wertExakt(b).sub(F.wertExakt(a)).div(b - a); };
  if (stufe !== 'schwer') {
    let p, a, b;
    if (stufe === 'leicht') { a = wahl([0, 1, 2]); b = a + wahl([2, 4]); p = new Polynom([zufall(1, 6), wahl([1, 2, 3, 4])]); }
    else { a = wahl([-2, -1, 0]); b = a + wahl([2, 3, 4]); p = new Polynom([nichtNull(-4, 6), wahl([0, -2, 2, 4]), wahl([1, 3, -1, -3])]); }
    const M = mw(p, a, b), I = M.mul(b - a);
    return { text: `Gesucht ist der Mittelwert von \\(f(x) = ${p.tex()}\\) auf dem Intervall \\([${a};\\ ${b}]\\).`, schritte: [
      zahl({ id: 'I', titel: 'Integral', frage: `Berechne \\(${INT(a, b, 'f(x)')}\\).`, label: 'I =', soll: I, falsch: [[-I.wert, 'Obere Grenze minus untere Grenze.'], [stamm(p).wert(b), 'Die untere Grenze fehlt.']], tipps: ['Stammfunktion bilden und Grenzen einsetzen.', `\\(F(x) = ${stamm(p).tex()}\\)`], loesung: `\\(I = ${wt(I)}\\)` }),
      zahl({ id: 'M', titel: 'Mittelwert', frage: 'Wie groß ist der Mittelwert?', label: '\\bar f =', soll: M, falsch: [[I.wert, 'Teile noch durch die Länge des Intervalls.'], [I.wert / b, `Die Länge des Intervalls ist \\(${b} - ${kl(a)}\\).`], [(p.wert(a) + p.wert(b)) / 2, stufe === 'leicht' ? '' : 'Der Durchschnitt der Randwerte reicht nur bei Geraden.']].filter((x) => x[1]),
        tipps: ['\\(\\bar f = \\frac{1}{b - a}\\int_a^b f(x)\\,dx\\)', `Teile das Integral durch \\(${b - a}\\).`], loesung: `\\(\\bar f = \\frac{1}{${b - a}} \\cdot ${I.n === 1 && I.z < 0 ? `(${I.tex()})` : I.tex()} = ${wt(M)}\\)` }),
    ] };
  }
  if (Math.random() < 0.5) {
    const b = wahl([3, 6]), k = wahl([1, 2, 3, 4]), M = (k * b * b) / 3;
    return { text: `Die Funktion \\(f_k(x) = k x^{2}\\) soll auf \\([0;\\ ${b}]\\) den Mittelwert \\(${M}\\) haben. Bestimme \\(k\\) und die Stelle, an der dieser Wert angenommen wird.`, schritte: [
      zahl({ id: 'k', titel: 'Parameter', frage: 'Für welches \\(k\\) stimmt der Mittelwert?', label: 'k =', soll: k, falsch: [[M / (b * b), 'Du hast den Randwert genommen. Gefragt ist der Mittelwert.']], tipps: ['Drücke den Mittelwert durch \\(k\\) aus.', `\\(\\frac{1}{${b}}\\int_0^{${b}} k x^2\\,dx = ${M}\\)`], loesung: `\\(\\frac{k \\cdot ${b}^2}{3} = ${M} \\Rightarrow k = ${k}\\)` }),
      zahl({ id: 'x', titel: 'Stelle', frage: `An welcher Stelle \\(x\\) in \\([0;\\ ${b}]\\) gilt \\(f(x) = ${M}\\)?`, label: 'x \\approx', soll: b / Math.sqrt(3), falsch: [[b / 2, 'In der Mitte wird der Mittelwert nicht angenommen, weil \\(f\\) keine Gerade ist.']], tipps: [`Setze \\(f(x) = ${M}\\).`, 'Ziehe die Wurzel. Nur die Lösung im Intervall zählt.'], loesung: `\\(x = \\frac{${b}}{\\sqrt{3}} \\approx ${komma(b / Math.sqrt(3))}\\)` }),
    ] };
  }
  const n = wahl([1, 2, 3, 4]), M = wahl([3, 4, 5, 6]) + n;
  const b = M - n; // f = 2x + n auf [0; b]: Mittelwert b + n
  return { text: `Für welches \\(b > 0\\) hat \\(f(x) = 2x + ${n}\\) auf \\([0;\\ b]\\) den Mittelwert \\(${M}\\)?`, schritte: [
    term({ id: 'T', titel: 'Mittelwert mit b', frage: 'Gib den Mittelwert in Abhängigkeit von \\(b\\) an (schreibe \\(x\\) für \\(b\\)).', label: '\\bar f =', plain: `x+${n}`, falsch: [[`x^2+${n}*x`, 'Das ist das Integral. Teile noch durch \\(b\\).']], tipps: ['\\(\\bar f = \\frac{1}{b}\\int_0^b f(x)\\,dx\\)', `Das Integral ist \\(b^2 + ${n}b\\).`], loesung: `\\(\\bar f = b + ${n}\\)` }),
    zahl({ id: 'b', titel: 'b bestimmen', frage: 'Wie groß ist \\(b\\)?', label: 'b =', soll: b, falsch: [[(M - n) / 2, 'So wäre \\(f(b) = \\bar f\\). Gefragt ist der Mittelwert über das ganze Intervall.']], tipps: [`Setze den Mittelwert gleich \\(${M}\\).`, 'Löse die lineare Gleichung.'], loesung: `\\(b + ${n} = ${M} \\Rightarrow b = ${b}\\)` }),
  ] };
}

// ---------- Unter- und Obersumme ----------

function summen(stufe) {
  let f, fTex, a = 0, b, dx;
  if (stufe === 'leicht') {
    const v = wahl(['x', 'x2', 'xc', 'fall']); b = wahl([2, 3, 4]); dx = 1;
    const c = zufall(1, 3);
    if (v === 'x') { f = (x) => x + c; fTex = `x + ${c}`; }
    else if (v === 'x2') { b = wahl([2, 3]); f = (x) => x * x; fTex = 'x^{2}'; }
    else if (v === 'xc') { b = 2; f = (x) => x * x + c; fTex = `x^{2} + ${c}`; }
    else { f = (x) => b + c - x; fTex = `${b + c} - x`; }
  } else {
    b = wahl([2, 3]); dx = 0.5;
    const v = wahl(['q', 'c', 'fall']), c = zufall(1, 5);
    if (v === 'q') { f = (x) => (x * x) / 2; fTex = '\\tfrac{1}{2}x^{2}'; if (stufe === 'mittel') b = 2; }
    else if (v === 'c') { f = (x) => (x * x) / 4 + c; fTex = `\\tfrac{1}{4}x^{2} + ${c}`; }
    else { b = 2; f = (x) => c + 4 - x * x; fTex = `${c + 4} - x^{2}`; }
  }
  const n = Math.round((b - a) / dx);
  const l = Array.from({ length: n }, (_, i) => f(a + i * dx)), r = Array.from({ length: n }, (_, i) => f(a + (i + 1) * dx));
  const steigt = f(b) > f(a);
  const U = dx * (steigt ? l : r).reduce((s, v) => s + v, 0), O = dx * (steigt ? r : l).reduce((s, v) => s + v, 0);
  const oben = Math.max(f(a), f(b));
  const pfad = Array.from({ length: 41 }, (_, i) => [a + ((b - a) * i) / 40, f(a + ((b - a) * i) / 40)]);
  const bild = raster({ x0: -0.3, x1: b + 0.4, y0: -0.6, y1: Math.ceil(oben) + 0.4, pfad, linien: Array.from({ length: n + 1 }, (_, i) => [a + i * dx, 0, a + i * dx, f(a + i * dx)]).slice(1), label: `Graph von f über dem Intervall von ${a} bis ${b}, geteilt in ${n} gleich breite Streifen` });
  const rech = (w) => (dx === 1 ? w.map((v) => komma(v, 4)).join(' + ') : `${komma(dx)} \\cdot (${w.map((v) => komma(v, 4)).join(' + ')})`);
  const tipp = ['Jeder Streifen wird durch ein Rechteck ersetzt: Breite mal Höhe.', `Die Breite ist \\(\\Delta x = ${komma(dx)}\\).`];
  const su = (id, name, soll, andere, werte, was) => zahl({ id, titel: name, frage: `Berechne die ${name} mit ${n} Streifen.`, label: `${id} =`, soll: +soll.toFixed(4),
    falsch: [[andere, `Das ist die ${name === 'Untersumme' ? 'Obersumme' : 'Untersumme'}.`], [soll / dx, 'Du hast die Höhen addiert, aber nicht mit der Breite multipliziert.']], tipps: [tipp[0], `${tipp[1]} Als Höhe nimmst du in jedem Streifen den ${was} Funktionswert.`], loesung: `\\(${id} = ${rech(werte)} = ${komma(soll, 4)}\\)` });
  const teile = [su('U', 'Untersumme', U, O, steigt ? l : r, 'kleinsten'), su('O', 'Obersumme', O, U, steigt ? r : l, 'größten')];
  if (stufe === 'mittel') {
    const M = (U + O) / 2;
    teile.push(zahl({ id: 'M', titel: 'Näherung', frage: 'Schätze das Integral durch den Mittelwert aus Unter- und Obersumme.', label: 'M =', soll: +M.toFixed(4), falsch: [[O - U, 'Das ist der Abstand. Gefragt ist der Mittelwert.']], tipps: ['Addiere beide Summen.', 'Teile durch 2.'], loesung: `\\(M = \\frac{${komma(U, 4)} + ${komma(O, 4)}}{2} = ${komma(M, 4)}\\)` }));
  } else if (stufe === 'schwer') {
    const diff = Math.abs(f(b) - f(a)), eps = wahl([0.1, 0.05, 0.02]), N = Math.floor((diff * (b - a)) / eps + 1e-9) + 1;
    teile.push(zahl({ id: 'n', titel: 'Genauigkeit', frage: `Wie viele gleich breite Streifen braucht man mindestens, damit \\(O - U < ${komma(eps)}\\) ist?`, label: 'n =', soll: N,
      falsch: [[N - 1, 'Dann ist \\(O - U\\) noch nicht kleiner als die Schranke. Es muss „kleiner“ gelten.']],
      tipps: ['Bei einer monotonen Funktion gilt \\(O - U = |f(b) - f(a)| \\cdot \\Delta x\\).', `Setze \\(\\Delta x = \\frac{${b - a}}{n}\\) ein und löse die Ungleichung nach \\(n\\) auf.`], loesung: `\\(${komma(diff, 4)} \\cdot \\frac{${b - a}}{n} < ${komma(eps)} \\Rightarrow n > ${komma((diff * (b - a)) / eps, 4)},\\ n = ${N}\\)` }));
  }
  return { text: `Gegeben ist \\(f(x) = ${fTex}\\) auf \\([${a};\\ ${b}]\\).${bild}`, schritte: teile };
}

export const arten = [
  { id: 'hauptsatz', titel: 'Mit dem Hauptsatz berechnen' },
  { id: 'regeln', titel: 'Rechenregeln für Integrale' },
  { id: 'graph', titel: 'Orientierter Flächeninhalt am Graphen' },
  { id: 'mittelwert', titel: 'Mittelwert einer Funktion' },
  { id: 'summen', titel: 'Unter- und Obersumme' },
];
const BAU = { hauptsatz, regeln, graph, mittelwert, summen };
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(arten).id;
  const v = BAU[art](stufe);
  return folge({ text: v.text, schritte: v.schritte });
}
