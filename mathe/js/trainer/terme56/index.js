// Trainer: Terme und Variablen (Klasse 5/6) – aufstellen, einsetzen, Muster fortsetzen, Tabellen
import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Terme und Variablen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const XS = stellen(1, 13);
const zs = (id, titelS, frage, soll, tipps, loesung, label = '=', nach = '') => zahlSchritt({ id, titel: titelS, frage, felder: [{ label, soll, nach }], tipps, loesung });
const term = (id, titelS, frage, f, plain, tipps, loesung, falsch = [], v = 'x') => termSchritt({ id, titel: titelS, frage, label: '\\text{Term} =', f, xs: XS, plain, v, tipps, loesung, falsch });
const NAMEN = ['Mia', 'Emre', 'Jule', 'Noah', 'Lina', 'Finn'];

// ---------- Skizzen ----------
const svg = (b, h, inhalt, label, max = 420) => `<svg viewBox="0 0 ${b} ${h}" style="display:block;width:100%;max-width:${max}px;margin:10px 0 0" role="img" aria-label="${label}">${inhalt}</svg>`;
const linie = (x1, y1, x2, y2, f = 'currentColor', w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const schrift = (x, y, t, anker = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anker}" font-size="15" fill="currentColor">${t}</text>`;

// Strecke aus Stücken: 'x' oder Zahl
function streckenBild(teile) {
  const laenge = teile.map((t) => (t === 'x' ? 80 : 46));
  const ges = laenge.reduce((a, b) => a + b, 0);
  let x = 10, s = '';
  teile.forEach((t, i) => {
    s += linie(x, 34, x + laenge[i], 34, t === 'x' ? '#2563eb' : '#e11d48', 4) + linie(x, 26, x, 42) + schrift(x + laenge[i] / 2, 22, t);
    x += laenge[i];
  });
  s += linie(x, 26, x, 42);
  return svg(ges + 20, 50, s, `Eine Strecke aus ${teile.length} Stücken mit den Längen ${teile.join(', ')}.`, (ges + 20) * 1.4);
}
function rechteckBild(breit, hoch) {
  const s = `<rect x="14" y="10" width="170" height="90" fill="none" stroke="currentColor" stroke-width="2"/>${schrift(99, 120, breit)}${schrift(194, 60, hoch, 'start')}`;
  return svg(260, 128, s, `Rechteck mit der Länge ${breit} und der Breite ${hoch}.`, 340);
}

// Streichholzmuster: Kanten einer Figur mit n Bausteinen (Einheit 1, y nach oben), ohne Doppelte
const R3 = Math.sqrt(3);
const vieleck = (p) => p.map((a, i) => [a, p[(i + 1) % p.length]]);
const quadrat = (i, j = 0) => vieleck([[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]);
export const MUSTER = {
  quadrate: { name: 'Quadrate', einheit: 'Quadrate', a: 3, b: 1, hoehe: 1, breite: (n) => n, kanten: (n) => [...Array(n)].flatMap((_, i) => quadrat(i)) },
  dreiecke: { name: 'Dreiecke', einheit: 'Dreiecke', a: 2, b: 1, hoehe: R3 / 2, breite: (n) => (n + 1) / 2, kanten: (n) => [...Array(n)].flatMap((_, i) => vieleck([0, 1, 2].map((k) => [(i + k) / 2, ((i + k) % 2) * (R3 / 2)]))) },
  haeuser: { name: 'Häuser', einheit: 'Häuser', a: 5, b: 1, hoehe: 1.6, breite: (n) => n, kanten: (n) => [...Array(n)].flatMap((_, i) => [...quadrat(i), [[i, 1], [i + 0.5, 1.6]], [[i + 0.5, 1.6], [i + 1, 1]]]) },
  leiter: { name: 'Doppelreihen', einheit: 'Spalten aus je zwei Quadraten', a: 5, b: 2, hoehe: 2, breite: (n) => n, kanten: (n) => [...Array(n)].flatMap((_, i) => [...quadrat(i, 0), ...quadrat(i, 1)]) },
  waben: { name: 'Sechsecke', einheit: 'Sechsecke', a: 5, b: 1, hoehe: 2, breite: (n) => n * R3, kanten: (n) => [...Array(n)].flatMap((_, i) => vieleck([[0, 0.5], [0, 1.5], [R3 / 2, 2], [R3, 1.5], [R3, 0.5], [R3 / 2, 0]].map(([x, y]) => [x + i * R3, y]))) },
};
export function eindeutigeKanten(kanten) {
  const k = ([x, y]) => `${x.toFixed(3)},${y.toFixed(3)}`;
  const m = new Map();
  for (const [p, q] of kanten) m.set([k(p), k(q)].sort().join(';'), [p, q]);
  return [...m.values()];
}
function musterBild(typ) {
  const M = MUSTER[typ];
  const luecke = 24, gesamt = [1, 2, 3].reduce((s, n) => s + M.breite(n), 0);
  const L = Math.min(34, (340 - 2 * luecke) / gesamt), H = M.hoehe * L;
  let x0 = 10, s = '';
  for (const n of [1, 2, 3]) {
    for (const [[x1, y1], [x2, y2]] of eindeutigeKanten(M.kanten(n))) {
      const p = (t) => [x0 + L * (x1 + (x2 - x1) * t), 8 + H - L * (y1 + (y2 - y1) * t)];
      const [a, b] = p(0.08), [c, d] = p(0.92);
      s += linie(a.toFixed(1), b.toFixed(1), c.toFixed(1), d.toFixed(1), '#b45309', 2.6) + `<circle cx="${c.toFixed(1)}" cy="${d.toFixed(1)}" r="2.4" fill="#dc2626"/>`;
    }
    s += schrift(x0 + (M.breite(n) * L) / 2, H + 28, `Figur ${n}`);
    x0 += M.breite(n) * L + luecke;
  }
  return svg(Math.ceil(x0 - luecke + 10), Math.ceil(H + 36), s, `Streichholzmuster: Figur 1, 2 und 3 aus ${M.einheit}. Figur n besteht aus n davon.`, Math.min(560, Math.round((x0 - luecke + 10) * 1.3)));
}

// ---------- Aufstellen ----------
const WORT = [
  () => { const a = zufall(2, 9); return { t: `die Summe aus \\(x\\) und \\(${a}\\)`, f: (x) => x + a, p: `x+${a}`, tex: `x + ${a}`, tipp: 'Summe heißt: addieren.' }; },
  () => { const a = zufall(2, 9); return { t: `das ${a}-Fache von \\(x\\)`, f: (x) => a * x, p: `${a}*x`, tex: `${a} \\cdot x`, tipp: `Das ${a}-Fache heißt: ${a}-mal so viel.` }; },
  () => { const a = zufall(2, 9); return { t: `\\(x\\) vermindert um \\(${a}\\)`, f: (x) => x - a, p: `x-${a}`, tex: `x - ${a}`, tipp: 'Vermindern heißt: subtrahieren.' }; },
  () => { const a = zufall(2, 6); return { t: `den ${['', '', 'halben Wert', 'dritten Teil', 'vierten Teil', 'fünften Teil', 'sechsten Teil'][a]} von \\(x\\)`, f: (x) => x / a, p: `x/${a}`, tex: `x : ${a}`, tipp: `Teile \\(x\\) durch \\(${a}\\).` }; },
];
const wortSchritt = (id, titelS, w) => term(id, titelS, `Schreibe als Term: <b>${w.t}</b>.`, w.f, w.p, [w.tipp], `\\(${w.tex}\\)`, w.falsch || []);
const ZWEI = [
  () => { const a = zufall(2, 9), b = zufall(2, 15); return { t: `das ${a}-Fache von \\(x\\), vermehrt um \\(${b}\\)`, f: (x) => a * x + b, p: `${a}*x+${b}`, tex: `${a} \\cdot x + ${b}`, tipp: 'Gehe den Satz der Reihe nach durch: erst vervielfachen, dann addieren.' }; },
  () => { const a = zufall(3, 9), b = zufall(2, 15); return { t: `das ${a}-Fache der Summe aus \\(x\\) und \\(${b}\\)`, f: (x) => a * (x + b), p: `${a}*(x+${b})`, tex: `${a} \\cdot (x + ${b})`, tipp: 'Die ganze Summe wird vervielfacht. Dafür brauchst du eine Klammer.', falsch: [{ f: (x) => a * x + b, hinweis: 'Hier wird nur \\(x\\) vervielfacht. Setze die Summe in eine Klammer.' }] }; },
  () => { const a = zufall(3, 9), b = zufall(20, 60); return { t: `\\(${b}\\), vermindert um das ${a}-Fache von \\(x\\)`, f: (x) => b - a * x, p: `${b}-${a}*x`, tex: `${b} - ${a} \\cdot x`, tipp: `Von \\(${b}\\) wird etwas abgezogen.`, falsch: [{ f: (x) => a * x - b, hinweis: 'Die Reihenfolge ist vertauscht: Von der Zahl wird abgezogen.' }] }; },
];
const SACH = [
  () => { const n = zufall(3, 6), p = zufall(3, 8); return { t: `Eine Kinokarte kostet \\(x\\) Euro, eine Tüte Popcorn ${p} €. Gib den Term für den Preis von ${n} Karten und einer Tüte Popcorn an.`, f: (x) => n * x + p, p: `${n}*x+${p}`, tex: `${n} \\cdot x + ${p}`, tipp: 'Wie viel kosten die Karten zusammen? Dann kommt das Popcorn dazu.' }; },
  () => { const n = zufall(12, 28), z = zufall(2, 9) * 10; return { t: `${n} Kinder zahlen je \\(x\\) Euro für einen Ausflug. Die Klassenkasse gibt ${z} € dazu. Gib den Term für das gesamte Geld an.`, f: (x) => n * x + z, p: `${n}*x+${z}`, tex: `${n} \\cdot x + ${z}`, tipp: 'Alle Kinder zusammen, dann der Zuschuss.' }; },
  () => { const s = zufall(5, 10) * 10, n = zufall(3, 8); return { t: `${wahl(NAMEN)} hat ${s} € und kauft ${n} Hefte zu je \\(x\\) Euro. Gib den Term für das restliche Geld an.`, f: (x) => s - n * x, p: `${s}-${n}*x`, tex: `${s} - ${n} \\cdot x`, tipp: 'Vom Geld werden die Kosten aller Hefte abgezogen.' }; },
];
const sachSchritt = (id, titelS, w) => term(id, titelS, w.t, w.f, w.p, [w.tipp, 'Überlege mit einer Zahl für \\(x\\), wie du rechnen würdest.'], `\\(${w.tex}\\)`, w.falsch || []);
const AUF = {
  leicht: () => {
    const a = zufall(2, 9), n = zufall(2, 3), teile = mischen([...Array(n).fill('x'), a]);
    return folge({ text: `Stelle Terme auf. Die Strecke im Bild besteht aus Stücken.${streckenBild(teile)}`, schritte: [
      term('b', 'Term zum Bild', 'Welcher Term beschreibt die Länge der ganzen Strecke?', (x) => n * x + a, `${n}*x+${a}`, ['Addiere die Längen aller Stücke.'], `\\(${n} \\cdot x + ${a}\\)`, [{ f: (x) => (n + a) * x, hinweis: `Nur die \\(x\\)-Stücke darfst du zusammenfassen. Das Stück der Länge ${a} bleibt für sich.` }]),
      wortSchritt('w', 'Term zum Text', wahl(WORT)()),
    ] });
  },
  mittel: () => folge({ text: 'Stelle zu jedem Text einen Term auf.', schritte: [
    wortSchritt('w', 'Term zum Text', wahl(ZWEI)()),
    sachSchritt('s', 'Sachsituation', wahl(SACH)()),
  ] }),
  schwer: () => {
    const a = zufall(2, 8);
    if (Math.random() < 0.5) {
      return folge({ text: `Die eine Seite des Rechtecks ist um ${a} länger als die andere.${rechteckBild(`x + ${a}`, 'x')}`, schritte: [
        term('u', 'Umfang', 'Gib einen Term für den Umfang an.', (x) => 4 * x + 2 * a, `4*x+${2 * a}`, ['Der Umfang ist die Summe aller vier Seiten.', 'Jede Seitenlänge kommt zweimal vor.'], `\\(2 \\cdot x + 2 \\cdot (x + ${a}) = 4 \\cdot x + ${2 * a}\\)`, [{ f: (x) => 2 * x + a, hinweis: 'Das sind nur zwei Seiten. Ein Rechteck hat vier.' }]),
        term('f', 'Flächeninhalt', 'Gib einen Term für den Flächeninhalt an.', (x) => x * (x + a), `x*(x+${a})`, ['Länge mal Breite.', 'Die längere Seite braucht eine Klammer.'], `\\(x \\cdot (x + ${a})\\)`, [{ f: (x) => x * x + a, hinweis: 'Setze die längere Seite in eine Klammer.' }]),
      ] });
    }
    const j = zufall(2, 5), k = zufall(2, 3), p = zufall(20, 26), name = wahl(NAMEN);
    return folge({ text: `${name} ist \\(x\\) Jahre alt. Die Schwester ist ${j} Jahre jünger. Der Vater ist ${k}-mal so alt wie ${name} und noch ${p} Jahre älter.`, schritte: [
      term('s', 'Schwester', 'Gib das Alter der Schwester als Term an.', (x) => x - j, `x-${j}`, ['Jünger heißt: weniger Jahre.'], `\\(x - ${j}\\)`),
      term('v', 'Vater', 'Gib das Alter des Vaters als Term an.', (x) => k * x + p, `${k}*x+${p}`, [`Erst das ${k}-Fache, dann noch ${p} dazu.`], `\\(${k} \\cdot x + ${p}\\)`),
      term('g', 'Zusammen', 'Wie alt sind alle drei zusammen? Gib einen Term an.', (x) => x + x - j + k * x + p, `${k + 2}*x+${p - j}`, ['Addiere die drei Terme.'], `\\(x + (x - ${j}) + (${k} \\cdot x + ${p}) = ${k + 2} \\cdot x + ${p - j}\\)`),
    ] });
  },
};

// ---------- Einsetzen ----------
const einsetzen = (id, titelS, termTex, varText, soll, rechnung, tipps = ['Ersetze die Variable überall durch die Zahl.', 'Dann rechne: Klammern, Potenzen, Punkt, Strich.']) => zs(id, titelS, `Berechne den Wert des Terms \\(${termTex}\\) für \\(${varText}\\).`, soll, tipps, `\\(${rechnung} = ${soll}\\)`);
const EIN = {
  leicht: () => {
    const a = zufall(2, 9), b = zufall(1, 15), x = zufall(2, 9), y = x + zufall(1, 8), c = zufall(2, 9) * a;
    return folge({ text: 'Setze die Zahl für die Variable ein.', schritte: [
      einsetzen('a', 'Erster Term', `${a} \\cdot x + ${b}`, `x = ${x}`, a * x + b, `${a} \\cdot ${x} + ${b}`),
      einsetzen('b', 'Zweiter Term', `${c + a * y} - ${a} \\cdot y`, `y = ${y}`, c, `${c + a * y} - ${a} \\cdot ${y}`),
    ] });
  },
  mittel: () => {
    const a = zufall(2, 6), b = zufall(1, 5), x = b + zufall(2, 7), p = zufall(3, 9), q = zufall(2, 8), r = zufall(2, 5);
    return folge({ text: 'Berechne die Termwerte.', schritte: [
      einsetzen('a', 'Mit Klammer', `${a} \\cdot (x - ${b}) + x^2`, `x = ${x}`, a * (x - b) + x * x, `${a} \\cdot (${x} - ${b}) + ${x}^2 = ${a * (x - b)} + ${x * x}`),
      einsetzen('b', 'Zwei Variablen', `${r} \\cdot a + b \\cdot a - b`, `a = ${p} \\text{ und } b = ${q}`, r * p + q * p - q, `${r} \\cdot ${p} + ${q} \\cdot ${p} - ${q} = ${r * p} + ${q * p} - ${q}`),
    ] });
  },
  schwer: () => {
    const g = zufall(3, 12), p = zufall(2, 6), n = zufall(4, 15), m = n + zufall(3, 12);
    const [was, je, einheit] = wahl([['Ein Fahrradverleih verlangt eine Grundgebühr', 'jede Stunde', 'Stunden'], ['Eine Kletterhalle verlangt für die Ausrüstung', 'jede Stunde Klettern', 'Stunden'], ['Ein Kartenspielclub verlangt einen Jahresbeitrag', 'jeden Turnierabend', 'Abende']]);
    return folge({ text: `${was} von ${g} € und dazu ${p} € für ${je}. \\(n\\) ist die Anzahl.`, schritte: [
      term('t', 'Term aufstellen', 'Gib einen Term für die Kosten in Euro an.', (v) => p * v + g, `${p}*n+${g}`, ['Was zahlt man immer? Was kommt für jedes Mal dazu?'], `\\(${g} + ${p} \\cdot n\\)`, [{ f: (v) => g * v + p, hinweis: 'Grundbetrag und Einzelpreis sind vertauscht.' }], 'n'),
      einsetzen('w', 'Einsetzen', `${g} + ${p} \\cdot n`, `n = ${n}`, g + p * n, `${g} + ${p} \\cdot ${n}`),
      zs('r', 'Rückwärts', `Jemand zahlt ${g + p * m} €. Wie viele ${einheit} waren es?`, m, ['Ziehe zuerst den Grundbetrag ab.', 'Teile den Rest durch den Preis pro Mal.'], `\\((${g + p * m} - ${g}) : ${p} = ${m}\\)`, 'n ='),
    ] });
  },
};

// ---------- Muster ----------
function musterAufgabe(typ, stufe) {
  const M = MUSTER[typ], { a, b } = M;
  const wert = (n) => a * n + b;
  const t = `${a} \\cdot n + ${b}`;
  const zaehlTipp = `Von einer Figur zur nächsten kommen gleich viele Hölzer dazu. Vergleiche Figur 1, 2 und 3.`;
  const vierte = zs('v', 'Figur 4', 'Wie viele Streichhölzer braucht Figur 4?', wert(4), [zaehlTipp], `Figur 3 hat \\(${wert(3)}\\), dazu kommen \\(${a}\\): \\(${wert(4)}\\).`);
  const termS = term('t', 'Term finden', 'Gib einen Term für die Anzahl der Streichhölzer in Figur \\(n\\) an.', (n) => wert(n), `${a}*n+${b}`, [`Für jeden weiteren Baustein kommen ${a} Hölzer dazu. Das ergibt \\(${a} \\cdot n\\).`, 'Prüfe an Figur 1: Wie viele fehlen dann noch?'], `\\(${t}\\)`, [{ f: (n) => a * n, hinweis: 'Fast. Prüfe deinen Term an Figur 1.' }], 'n');
  const grossN = zufall(12, 40);
  const gross = zs('g', `Figur ${grossN}`, `Wie viele Streichhölzer braucht Figur ${grossN}?`, wert(grossN), [`Setze \\(n = ${grossN}\\) in deinen Term ein.`], `\\(${a} \\cdot ${grossN} + ${b} = ${wert(grossN)}\\)`);
  const k = zufall(11, 35);
  const zurueck = zs('r', 'Rückwärts', `Eine Figur besteht aus ${wert(k)} Streichhölzern. Welche Nummer hat sie?`, k, [`Rechne deinen Term rückwärts: erst \\(-${b}\\), dann \\(: ${a}\\).`], `\\((${wert(k)} - ${b}) : ${a} = ${k}\\)`, 'n =');
  const schritte = stufe === 'leicht'
    ? [vierte, zs('f', 'Figur 6', 'Und wie viele braucht Figur 6?', wert(6), [zaehlTipp], `\\(${wert(4)} + 2 \\cdot ${a} = ${wert(6)}\\)`)]
    : stufe === 'mittel' ? [vierte, termS, gross] : [termS, gross, zurueck];
  return folge({ text: `Aus Streichhölzern werden Figuren gelegt. Figur \\(n\\) besteht aus \\(n\\) ${M.einheit === 'Spalten aus je zwei Quadraten' ? M.einheit : `${M.einheit === 'Häuser' ? 'Häusern' : M.einheit + 'n'}`}.${musterBild(typ)}`, schritte });
}
const MUS = {
  leicht: () => musterAufgabe(wahl(['quadrate', 'dreiecke', 'haeuser']), 'leicht'),
  mittel: () => musterAufgabe(wahl(['quadrate', 'dreiecke', 'haeuser']), 'mittel'),
  schwer: () => musterAufgabe(wahl(['haeuser', 'leiter', 'waben']), 'schwer'),
};

// ---------- Tabellen ----------
const tabelle = (xs, werte, v = 'x') => `\\begin{array}{c|${'c'.repeat(xs.length)}} ${v} & ${xs.join(' & ')} \\\\ \\hline \\text{Wert} & ${werte.join(' & ')} \\end{array}`;
const FORM = 'Der Term hat die Form \\(a \\cdot x + b\\).';
const TAB = {
  leicht: () => {
    const a = zufall(2, 7), b = zufall(1, 9), xs = [1, 2, 3, zufall(5, 6), zufall(8, 10)], k = zufall(11, 20);
    return folge({ text: `Fülle die Wertetabelle zum Term \\(${a} \\cdot x + ${b}\\) aus.`, tex: tabelle(xs, ['\\square', '\\square', '\\square', '\\square', '\\square']), schritte: [
      zahlSchritt({ id: 'w', titel: 'Werte berechnen', frage: 'Berechne die fünf Werte.', felder: xs.map((x) => ({ label: `x = ${x}:`, soll: a * x + b })), tipps: ['Setze jeden Wert von \\(x\\) in den Term ein.'], loesung: `\\(${xs.map((x) => a * x + b).join(';\\ ')}\\)` }),
      zs('r', 'Rückwärts', `Für welches \\(x\\) hat der Term den Wert \\(${a * k + b}\\)?`, k, ['Rechne rückwärts: erst die Addition, dann die Multiplikation rückgängig machen.'], `\\((${a * k + b} - ${b}) : ${a} = ${k}\\)`, 'x ='),
    ] });
  },
  mittel: () => {
    const a = zufall(2, 9), b = zufall(1, 12), xs = [1, 2, 3, 4], n = zufall(10, 25);
    return folge({ text: `Zu welchem Term gehört die Tabelle? ${FORM}`, tex: tabelle(xs, xs.map((x) => a * x + b)), schritte: [
      term('t', 'Term finden', 'Gib den Term an.', (x) => a * x + b, `${a}*x+${b}`, ['Um wie viel wächst der Wert, wenn \\(x\\) um 1 größer wird?', 'Diese Zahl steht vor dem \\(x\\). Vergleiche dann mit dem Wert bei \\(x = 1\\).'], `\\(${a} \\cdot x + ${b}\\)`, [{ f: (x) => x + a, hinweis: 'Der Wert wächst pro Schritt um diese Zahl. Sie muss mit \\(x\\) malgenommen werden.' }]),
      zs('w', 'Weiter rechnen', `Welchen Wert hat der Term für \\(x = ${n}\\)?`, a * n + b, ['Setze in deinen Term ein.'], `\\(${a} \\cdot ${n} + ${b} = ${a * n + b}\\)`),
    ] });
  },
  schwer: () => {
    const a = zufall(3, 12), x1 = zufall(2, 4), b = zufall(1, Math.min(20, a * x1 - 1)), x2 = x1 + zufall(2, 3), x3 = x2 + zufall(2, 4), l = x3 + zufall(1, 5), k = zufall(20, 40);
    const f = (x) => a * x - b;
    return folge({ text: `In der Tabelle sind die Werte für \\(x\\) nicht der Reihe nach. ${FORM} Die Zahl \\(b\\) darf negativ sein.`, tex: tabelle([x1, x2, x3, l], [f(x1), f(x2), f(x3), '\\square']), schritte: [
      term('t', 'Term finden', 'Gib den Term an.', f, `${a}*x-${b}`, [`Von \\(x = ${x1}\\) bis \\(x = ${x2}\\) wächst \\(x\\) um \\(${x2 - x1}\\). Um wie viel wächst der Wert?`, 'Teile den Zuwachs des Werts durch den Zuwachs von \\(x\\).'], `\\(${a} \\cdot x - ${b}\\)`),
      zs('l', 'Lücke', 'Welche Zahl gehört ins Kästchen?', f(l), ['Setze in deinen Term ein.'], `\\(${a} \\cdot ${l} - ${b} = ${f(l)}\\)`, '\\square ='),
      zs('r', 'Rückwärts', `Für welches \\(x\\) hat der Term den Wert \\(${f(k)}\\)?`, k, ['Rechne rückwärts.'], `\\((${f(k)} + ${b}) : ${a} = ${k}\\)`, 'x ='),
    ] });
  },
};

const ART = { aufstellen: AUF, einsetzen: EIN, muster: MUS, tabelle: TAB };
export const arten = [
  { id: 'aufstellen', titel: 'Terme aufstellen' },
  { id: 'einsetzen', titel: 'Werte einsetzen' },
  { id: 'muster', titel: 'Streichholzmuster' },
  { id: 'tabelle', titel: 'Tabellen und Terme' },
];
export function neueAufgabe(stufe = 'mittel', art) {
  if (!ART[art]) art = wahl(arten).id;
  return (ART[art][stufe] || ART[art].mittel)();
}
