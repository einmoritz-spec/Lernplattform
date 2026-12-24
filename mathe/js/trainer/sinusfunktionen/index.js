// Trainer: Sinusfunktionen f(x) = a·sin(b·(x − c)) + d

import { FARBEN } from '../../ui/grafik.js';
import { wahl } from '../gemeinsam.js';
import { z, fakMal, folge, zahlSchritt, termSchritt, reihenSchritt, stellen } from '../funktionsklassen/gemeinsam.js';
import { ausVorlagen } from '../textaufgaben/gemeinsam.js';
import { vorlagenPeriodisch } from '../text-funktionsklassen/index.js';

export const titel = 'Sinusfunktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const PI = Math.PI;
const piTex = (v) => {
  const k = v / PI;
  for (const n of [1, 2, 3, 4, 6]) {
    const m = Math.round(k * n);
    if (Math.abs(k * n - m) < 1e-9) {
      if (m === 0) return '0';
      const s = m < 0 ? '-' : '', am = Math.abs(m);
      return n === 1 ? `${s}${am === 1 ? '' : am}\\pi` : `${s}\\tfrac{${am === 1 ? '' : am}\\pi}{${n}}`;
    }
  }
  return z(v);
};

function eigenschaften(stufe) {
  const a = wahl(stufe === 'leicht' ? [1, 2, 3, 4, 5, -1, -2, -3, -4, 0.5, 1.5, 2.5, -0.5, -1.5] : [1, 2, 3, 0.5, -2, -1]);
  const b = wahl(stufe === 'leicht' ? [1, 2, 3, 4, 6, 0.5, 1.5] : [1, 2, 3, 0.5, PI, PI / 2]);
  const c = stufe === 'schwer' ? wahl(b >= PI / 2 && b < 1.6 || b >= PI ? [1, -1, 0.5] : [PI / 2, -PI / 2, PI / 4, PI]) : 0;
  const d = stufe === 'leicht' ? 0 : wahl([-2, -1, 0, 1, 2]);
  const f = (x) => a * Math.sin(b * (x - c)) + d;
  const T = (2 * PI) / b;
  const bTex = b === 1 ? '' : b === PI ? '\\pi ' : b === PI / 2 ? '\\tfrac{\\pi}{2}' : z(b);
  const innen = c === 0 ? `${bTex}x` : `${bTex}${bTex ? '\\left(' : ''}x ${c > 0 ? '-' : '+'} ${piTex(Math.abs(c)) === z(Math.abs(c)) ? z(Math.abs(c)) : piTex(Math.abs(c))}${bTex ? '\\right)' : ''}`;
  const tex = `f(x) = ${fakMal(a)}\\sin\\left(${innen}\\right)${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}`;
  const sch = [
    zahlSchritt({ id: 'amp', titel: 'Amplitude', frage: 'Wie groß ist die Amplitude?', felder: [{ label: 'A =', soll: Math.abs(a) }],
      tipps: ['Die Amplitude ist der Betrag des Faktors vor dem Sinus.', `Der Faktor vor \\(\\sin\\) ist \\(${z(a)}\\) – die Verschiebung \\(${d}\\) am Ende gehört nicht dazu.`], loesung: `\\(A = |${z(a)}| = ${z(Math.abs(a))}\\)`,
      falsch: [{ werte: [a], hinweis: 'Die Amplitude ist immer positiv (Betrag).' }, ...(d && Math.abs(d) !== Math.abs(a) ? [{ werte: [Math.abs(d)], hinweis: 'Die Zahl am Ende verschiebt nur nach oben/unten – die Amplitude steht vor dem Sinus.' }] : [])] }),
    zahlSchritt({ id: 'per', titel: 'Periode', frage: 'Bestimme die Periodenlänge (exakt, z. B. \\(2\\pi\\) oder \\(\\pi/2\\), oder auf zwei Nachkommastellen).', felder: [{ label: 'p =', soll: T }], tol: 0.006,
      tipps: [`\\(p = \\dfrac{2\\pi}{b}\\) mit \\(b = ${bTex || '1'}\\)`, 'Der Faktor \\(b\\) steht direkt vor dem \\(x\\) in der Klammer. Für \\(2\\pi\\) kannst du \\(2\\pi\\) tippen.'], loesung: `\\(p = \\dfrac{2\\pi}{${bTex || '1'}} = ${piTex(T)}\\)`,
      falsch: [{ werte: [2 * PI * b], hinweis: 'Durch \\(b\\) teilen, nicht mit \\(b\\) malnehmen.' }, ...(b !== 1 ? [{ werte: [2 * PI], hinweis: '\\(2\\pi\\) gilt nur für \\(\\sin(x)\\). Der Faktor \\(b\\) staucht oder streckt die Periode: \\(p = \\frac{2\\pi}{b}\\).' }] : []), { werte: [PI / b], hinweis: 'Das ist die halbe Periode – eine volle Schwingung ist \\(\\frac{2\\pi}{b}\\) lang.' }, { werte: [360 / b], hinweis: 'Im Bogenmaß angeben: \\(360^\\circ\\) entsprechen \\(2\\pi\\).' }] }),
    zahlSchritt({ id: 'wb', titel: 'Wertebereich', frage: 'Zwischen welchen Werten schwankt \\(f(x)\\)?',
      felder: [{ label: 'y_{\\min} =', soll: d - Math.abs(a) }, { label: 'y_{\\max} =', soll: d + Math.abs(a) }],
      tipps: [`Mittellinie \\(y = ${d}\\), dazu ± Amplitude.`, `\\(${d} - ${z(Math.abs(a))}\\) und \\(${d} + ${z(Math.abs(a))}\\)`],
      falsch: d ? [{ werte: [-Math.abs(a), Math.abs(a)], hinweis: `Der ganze Graph ist um \\(${d}\\) verschoben – die Mittellinie liegt bei \\(y = ${d}\\), nicht bei 0.` }] : [], loesung: `\\(W = [${z(d - Math.abs(a))};\\ ${z(d + Math.abs(a))}]\\)` }),
  ];
  if (stufe !== 'leicht') {
    const x0 = c + (stufe === 'schwer' ? T / 4 : T / 2);
    sch.push(zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(f\\left(${piTex(x0)}\\right)\\)${Math.abs(f(x0) * 100 - Math.round(f(x0) * 100)) > 1e-6 ? ' (auf zwei Nachkommastellen)' : ''}.`, felder: [{ label: `f(${piTex(x0)}) =`, soll: f(x0) }], tol: 0.006,
      tipps: ['Einsetzen; \\(\\sin\\) im Bogenmaß rechnen.', `Erst die Klammer: \\(${bTex || ''}\\left(${piTex(x0)}${c ? ` ${c > 0 ? '-' : '+'} ${piTex(Math.abs(c))}` : ''}\\right)\\), dann \\(\\sin\\), dann mal \\(${z(a)}\\)${d ? ` und ${d > 0 ? '+' : '−'} ${Math.abs(d)}` : ''}.`],
      falsch: Math.abs(a * Math.sin(b * (x0 - c) * PI / 180) + d - f(x0)) > 0.05 ? [{ werte: [a * Math.sin(b * (x0 - c) * PI / 180) + d], hinweis: 'Der Taschenrechner rechnet in Grad – stelle ihn auf RAD (Bogenmaß) um.' }] : [], loesung: `\\(f\\left(${piTex(x0)}\\right) = ${z(+f(x0).toFixed(3))}\\)` }));
  }
  if (stufe === 'leicht' || (d === 0 && c === 0)) {
    const ns = [0, T / 2, T];
    sch.push(zahlSchritt({ id: 'ns', titel: 'Nullstellen', frage: 'Nenne die ersten drei nicht-negativen Nullstellen (exakt mit π oder auf zwei Nachkommastellen).',
      felder: ns.map((x, i) => ({ label: `x_{${i + 1}} =`, soll: x })), tol: 0.006,
      tipps: [`Nullstellen liegen im Abstand einer halben Periode: \\(\\frac{p}{2} = ${piTex(T / 2)}\\).`, `Die erste Nullstelle ist \\(x = 0\\), dann immer \\(${piTex(T / 2)}\\) weiter.`],
      falsch: [{ werte: [0, T, 2 * T], hinweis: 'Zwischen zwei Nullstellen liegt nur eine halbe Periode – der Sinus geht dazwischen einmal hoch oder runter.' }, { werte: [0, 180 / b, 360 / b], hinweis: 'Im Bogenmaß angeben: \\(180^\\circ = \\pi\\).' }],
      loesung: `\\(${ns.map((x, i) => `x_{${i + 1}} = ${piTex(x)}`).join(',\\ ')}\\)` }));
  }
  if (stufe === 'schwer') {
    sch.push(termSchritt({ id: 'term', titel: 'Gespiegelter Graph', frage: 'Spiegle den Graphen an der x-Achse. Wie lautet der neue Term?', label: 'g(x) =', f: (x) => -f(x), xs: stellen(-3, 3), plain: `-(${a}*sin(${b}*(x-(${c})))+(${d}))`,
      tipps: ['Spiegeln an der x-Achse: \\(g(x) = -f(x)\\)', 'Den ganzen Term in Klammern setzen und ein Minus davor – auch die Verschiebung am Ende wechselt das Vorzeichen.'],
      falsch: [{ f: (x) => f(-x), hinweis: 'Das wäre die Spiegelung an der y-Achse. An der x-Achse wird jeder Funktionswert negativ: \\(-f(x)\\).' }, ...(d ? [{ f: (x) => -a * Math.sin(b * (x - c)) + d, hinweis: `Auch die Verschiebung \\(${d}\\) muss das Vorzeichen wechseln: \\(g(x) = -f(x)\\).` }] : [])], loesung: `\\(g(x) = -\\left(${tex.replace('f(x) = ', '')}\\right)\\)` }));
  }
  return folge({ text: 'Untersuche die Sinusfunktion (x im Bogenmaß).', tex,
    grafik: { funktionen: [], einheiten: { x: Math.max(8, T * 1.7), y: 2 * Math.abs(a) + 4 }, mitte: { x: c + T / 2, y: d } },
    schritte: sch, grafikNach: (sid) => (sid === 'amp' ? { funktionen: [{ f, farbe: FARBEN[0] }] } : sid === 'wb' ? { funktionen: [{ f, farbe: FARBEN[0] }, { f: () => d, farbe: '#94a3b8', gestrichelt: true }] } : null) });
}

// ---------- Funktionsterm aus dem Graphen ablesen ----------
function ablesen(stufe) {
  const p = wahl(stufe === 'leicht' ? [4, 6, 8] : stufe === 'mittel' ? [2, 3, 4, 6, 8] : [4, 6, 8]);
  const a = wahl(stufe === 'leicht' ? [1, 2, 3] : [1, 2, 3, -1, -2, -3, 1.5, -1.5]);
  const d = stufe === 'leicht' ? 0 : wahl([-2, -1, 1, 2]);
  const c = stufe === 'schwer' ? wahl([1, -1]) : 0;
  const b = (2 * PI) / p;
  const f = (x) => a * Math.sin(b * (x - c)) + d;
  const bTex = p === 2 ? '\\pi ' : (p % 2 === 0 ? `\\tfrac{\\pi}{${p / 2}}` : `\\tfrac{2\\pi}{${p}}`);
  const innen = c ? `${bTex}\\left(x ${c > 0 ? '-' : '+'} ${Math.abs(c)}\\right)` : `${bTex}x`;
  const term = `${fakMal(a)}\\sin\\left(${innen}\\right)${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}`;
  const sch = [];
  if (d) sch.push(zahlSchritt({ id: 'mitte', titel: 'Mittellinie', frage: 'Um welche waagerechte Linie schwingt der Graph?', felder: [{ label: 'y =', soll: d }],
    tipps: ['Die Mittellinie liegt genau in der Mitte zwischen Hoch- und Tiefpunkten.', `\\(\\frac{y_{\\max} + y_{\\min}}{2} = \\frac{${z(d + Math.abs(a))} + (${z(d - Math.abs(a))})}{2}\\)`], loesung: `\\(y = ${d}\\)` }));
  sch.push(zahlSchritt({ id: 'amp', titel: 'Amplitude', frage: 'Lies die Amplitude ab.', felder: [{ label: 'A =', soll: Math.abs(a) }],
    tipps: ['Die Amplitude ist der Abstand vom Hochpunkt zur Mittellinie.', 'Oder: halber Abstand zwischen Hoch- und Tiefpunkt.'], loesung: `\\(A = ${z(Math.abs(a))}\\)`,
    falsch: [{ werte: [2 * Math.abs(a)], hinweis: 'Das ist der ganze Abstand von Tief- zu Hochpunkt – die Amplitude ist die Hälfte davon.' }, ...(d ? [{ werte: [Math.abs(a) + d], hinweis: 'Gemessen wird von der Mittellinie aus, nicht von der x-Achse.' }] : [])] }));
  sch.push(zahlSchritt({ id: 'per', titel: 'Periode', frage: 'Lies die Periodenlänge ab.', felder: [{ label: 'p =', soll: p }],
    tipps: ['Miss den Abstand zwischen zwei benachbarten Hochpunkten.', 'Zwischen zwei Nullstellen auf der Mittellinie liegt nur eine halbe Periode.'], loesung: `\\(p = ${p}\\)`,
    falsch: [{ werte: [p / 2], hinweis: 'Das ist nur eine halbe Periode – miss von Hochpunkt zu Hochpunkt.' }] }));
  sch.push(zahlSchritt({ id: 'b', titel: 'Parameter b', frage: 'Berechne \\(b\\) aus der Periode (exakt, z. B. \\(\\pi/2\\), oder auf zwei Nachkommastellen).', felder: [{ label: 'b =', soll: b }], tol: 0.006,
    tipps: ['\\(b = \\dfrac{2\\pi}{p}\\)', `\\(b = \\dfrac{2\\pi}{${p}}\\)`], loesung: `\\(b = \\dfrac{2\\pi}{${p}} = ${bTex}\\)`,
    falsch: [{ werte: [p], hinweis: 'Das ist die Periode selbst. \\(b = \\frac{2\\pi}{p}\\).' }, { werte: [p / (2 * PI)], hinweis: 'Umgekehrt: \\(b = \\frac{2\\pi}{p}\\).' }] }));
  sch.push(termSchritt({ id: 'term', titel: 'Funktionsterm', frage: c ? 'Gib einen passenden Funktionsterm an. Der Graph ist in \\(x\\)-Richtung verschoben – nutze den Punkt, an dem er die Mittellinie steigend schneidet.' : 'Gib den Funktionsterm an.', label: 'f(x) =', f, xs: stellen(-3, 5), plain: `${a}*sin(${b}*(x-(${c})))+(${d})`,
    tipps: [`Form: \\(f(x) = a \\cdot \\sin(b${c ? '(x - c)' : 'x'}) + d\\)`, a < 0 ? 'Der Graph fällt rechts vom Startpunkt auf der Mittellinie – also ist \\(a\\) negativ.' : 'Der Graph steigt rechts vom Startpunkt auf der Mittellinie – also ist \\(a\\) positiv.'],
    falsch: [{ f: (x) => -a * Math.sin(b * (x - c)) + d, hinweis: 'Das Vorzeichen von \\(a\\) stimmt nicht: Steigt der Graph auf der Mittellinie, ist \\(a > 0\\), fällt er, ist \\(a < 0\\).' }, ...(c ? [{ f: (x) => a * Math.sin(b * (x + c)) + d, hinweis: 'Die Verschiebung hat das falsche Vorzeichen: \\(\\sin(b(x - c))\\) verschiebt um \\(c\\) nach rechts.' }] : [])],
    loesung: `\\(f(x) = ${term}\\)` }));
  return folge({ text: 'Bestimme den Funktionsterm der Form \\(f(x) = a \\cdot \\sin(b' + (c ? '(x - c)' : 'x') + ') + d\\) zum abgebildeten Graphen.', tex: null,
    grafik: { funktionen: [{ f, farbe: FARBEN[0] }], einheiten: { x: Math.max(8, p * 2.2), y: 2 * Math.abs(a) + 4 }, mitte: { x: p, y: d } }, schritte: sch,
    grafikNach: (sid) => (sid === 'mitte' || (sid === 'amp' && !d) ? { funktionen: [{ f, farbe: FARBEN[0] }, { f: () => d, farbe: '#94a3b8', gestrichelt: true }] } : null) });
}

// ---------- Wirkung der Parameter ----------
const BW = [[2, '2', '\\tfrac{1}{2}'], [3, '3', '\\tfrac{1}{3}'], [0.5, '\\tfrac{1}{2}', '2'], [PI, '\\pi ', '\\tfrac{1}{\\pi}']];
function parameter(stufe) {
  const a = wahl([2, 3, 0.5, -2, -1, -0.5, 1.5]), [b, bT, bInv] = wahl(BW);
  const d = stufe === 'leicht' ? 0 : wahl([-3, -1, 1, 2]);
  const c = stufe === 'schwer' ? wahl([1, -1, 2]) : 0;
  const f = (x) => a * Math.sin(b * (x - c)) + d;
  const T = (2 * PI) / b;
  const aT = z(Math.abs(a)).replace('0{,}5', '\\tfrac{1}{2}');
  const tex = `f(x) = ${fakMal(a).replace('0{,}5', '\\tfrac{1}{2}')}\\sin\\left(${bT === '\\tfrac{1}{2}' ? '\\tfrac{1}{2}' : bT}${c ? `(x ${c > 0 ? '-' : '+'} ${Math.abs(c)})` : 'x'}\\right)${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}`;
  const o = (texte) => texte.map((t, i) => ({ id: String(i), text: t }));
  // erste Option richtig, dann eindeutige Ablenker bis drei
  const drei = (liste) => o([...new Set(liste)].slice(0, 3));
  const F = (t) => `Faktor \\(${t}\\)`;
  const yOpt = drei(Math.abs(a) === 1 ? ['keine', F(bT), F('2'), F('\\tfrac{1}{2}')] : [F(aT), F(bT), 'keine', F(bInv), F('2\\pi')]);
  const xOpt = drei([F(bInv), F(bT), ...(Math.abs(a) === 1 ? [] : [F(aT)]), 'keine']);
  const reihen = [
    { label: 'Streckung in \\(y\\)-Richtung', optionen: yOpt, soll: '0', hinweis: 'Der Betrag des Faktors vor dem Sinus streckt in \\(y\\)-Richtung.' },
    { label: 'Spiegelung an der \\(x\\)-Achse', optionen: o(['ja', 'nein']), soll: a < 0 ? '0' : '1', hinweis: 'Ein negativer Faktor vor dem Sinus spiegelt an der \\(x\\)-Achse.' },
    { label: 'Streckung in \\(x\\)-Richtung', optionen: xOpt, soll: '0', hinweis: `Der Faktor \\(b\\) vor dem \\(x\\) staucht bzw. streckt mit dem Kehrwert \\(\\frac{1}{b}\\).` },
    { label: 'Verschiebung in \\(y\\)-Richtung', optionen: o([d ? `um \\(${Math.abs(d)}\\) nach ${d > 0 ? 'oben' : 'unten'}` : 'keine', d ? `um \\(${Math.abs(d)}\\) nach ${d > 0 ? 'unten' : 'oben'}` : 'um \\(1\\) nach oben', d ? 'keine' : 'um \\(1\\) nach unten']), soll: '0', hinweis: 'Die Zahl am Ende verschiebt nach oben (+) bzw. unten (−).' },
  ];
  if (c) reihen.push({ label: 'Verschiebung in \\(x\\)-Richtung', optionen: o([`um \\(${Math.abs(c)}\\) nach ${c > 0 ? 'rechts' : 'links'}`, `um \\(${Math.abs(c)}\\) nach ${c > 0 ? 'links' : 'rechts'}`, 'keine']), soll: '0', hinweis: '\\(\\sin(b(x - c))\\): Minus in der Klammer heißt Verschiebung nach rechts.' });
  // Antwortreihenfolge mischen, damit die richtige nicht immer vorn steht
  for (const r of reihen) r.optionen = [...r.optionen].sort(() => Math.random() - 0.5);
  const sch = [
    reihenSchritt({ id: 'wirk', titel: 'Wirkung der Parameter', frage: 'Wie entsteht der Graph von \\(f\\) aus dem Graphen von \\(y = \\sin(x)\\)?', reihen,
      tipps: ['\\(f(x) = a \\sin(b(x - c)) + d\\): \\(|a|\\) streckt in \\(y\\)-Richtung, \\(b\\) staucht in \\(x\\)-Richtung mit \\(\\frac{1}{b}\\), \\(c\\) und \\(d\\) verschieben.'],
      loesung: `Streckung in \\(y\\)-Richtung: ${Math.abs(a) === 1 ? 'keine' : `Faktor \\(${aT}\\)`}; Spiegelung: ${a < 0 ? 'ja' : 'nein'}; Streckung in \\(x\\)-Richtung: Faktor \\(${bInv}\\); ${d ? `um \\(${Math.abs(d)}\\) nach ${d > 0 ? 'oben' : 'unten'}` : 'keine Verschiebung nach oben/unten'}${c ? `; um \\(${Math.abs(c)}\\) nach ${c > 0 ? 'rechts' : 'links'}` : ''}.` }),
    zahlSchritt({ id: 'per', titel: 'Periode', frage: 'Wie lang ist die Periode von \\(f\\)? (exakt, z. B. \\(4\\pi\\), oder auf zwei Nachkommastellen)', felder: [{ label: 'p =', soll: T }], tol: 0.006,
      tipps: ['\\(p = \\frac{2\\pi}{b}\\)'], loesung: `\\(p = \\frac{2\\pi}{${bT}} = ${piTex(T)}\\)`, falsch: [{ werte: [2 * PI * b], hinweis: 'Durch \\(b\\) teilen, nicht malnehmen.' }] }),
    zahlSchritt({ id: 'wb', titel: 'Wertebereich', frage: 'Gib den Wertebereich an.', felder: [{ label: 'y_{\\min} =', soll: d - Math.abs(a) }, { label: 'y_{\\max} =', soll: d + Math.abs(a) }],
      tipps: [`Mittellinie \\(y = ${d}\\), dazu ± Amplitude \\(${aT}\\).`], loesung: `\\(W = [${z(d - Math.abs(a))};\\ ${z(d + Math.abs(a))}]\\)` }),
  ];
  return folge({ text: 'Beschreibe, wie der Graph von \\(f\\) aus der Sinuskurve entsteht.', tex,
    grafik: { funktionen: [{ f: Math.sin, farbe: '#94a3b8', gestrichelt: true }], einheiten: { x: Math.max(8, T * 1.7), y: 2 * Math.abs(a) + 2 * Math.abs(d) + 3 }, mitte: { x: c + T / 2, y: d / 2 } },
    schritte: sch, grafikNach: (sid) => (sid === 'wirk' ? { funktionen: [{ f: Math.sin, farbe: '#94a3b8', gestrichelt: true }, { f, farbe: FARBEN[0] }] } : null) });
}

export const arten = [
  { id: 'eigenschaften', titel: 'Eigenschaften aus dem Term' },
  { id: 'ablesen', titel: 'Funktionsterm aus dem Graphen' },
  { id: 'parameter', titel: 'Wirkung der Parameter' },
  { id: 'sach', titel: 'Periodische Vorgänge' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'ablesen') return ablesen(stufe);
  if (art === 'parameter') return parameter(stufe);
  if (art === 'sach') return ausVorlagen(vorlagenPeriodisch, stufe);
  return eigenschaften(stufe);
}
