// Trainer: Wurzelgleichungen – quadrieren, lösen, Probe
import { zufall, wahl, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { vz, polyTex } from '../poly.js';

export const titel = 'Wurzelgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const tipp = 'Stelle die Wurzel allein, dann quadriere beide Seiten.';
const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const plus = (n) => (n ? ` ${vz(n)}` : '');
const lin = (c, n) => `${c === 1 ? '' : c}x${plus(n)}`;

export const arten = [
  { id: 'einfach', titel: 'Wurzel steht schon allein' },
  { id: 'allein', titel: 'Wurzel erst allein stellen' },
  { id: 'quadratisch', titel: 'Mit quadratischer Gleichung und Probe' },
];

function einfach(stufe) {
  if (stufe === 'leicht') {
    const a = nichtNull(-9, 12), b = zufall(2, 9), x = b * b - a;
    return folge({ text: 'Löse die Wurzelgleichung.', tex: `\\sqrt{x ${vz(a)}} = ${b}`, schritte: [
      zs({ id: 'q', titel: 'Quadrieren', frage: `Quadriere: \\(x ${vz(a)} = \\;?\\)`, felder: [{ label: `x ${vz(a)} =`, soll: b * b }], tipps: [tipp], loesung: `\\(x ${vz(a)} = ${b}^2 = ${b * b}\\)`, falsch: [{ werte: [b], hinweis: 'Auch die rechte Seite wird quadriert.' }] }),
      zs({ id: 'x', titel: 'Lösen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`Rechne auf beiden Seiten \\(${vz(-a)}\\).`], loesung: `\\(x = ${x}\\); Probe: \\(\\sqrt{${b * b}} = ${b}\\) ✓` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = wahl([2, 3, 4, 5]), c = zufall(2, 9), b = nichtNull(-9, 9), x = (c * c - b) / a;
    const gerade = Number.isInteger(x);
    return folge({ text: 'Löse die Wurzelgleichung.', tex: `\\sqrt{${a}x ${vz(b)}} = ${c}`, schritte: [
      zs({ id: 'q', titel: 'Quadrieren', frage: `Quadriere: \\(${a}x ${vz(b)} = \\;?\\)`, felder: [{ label: `${a}x ${vz(b)} =`, soll: c * c }], tipps: [tipp], loesung: `\\(${a}x ${vz(b)} = ${c * c}\\)` }),
      zs({ id: 'x', titel: 'Lösen', frage: `Wie groß ist \\(x\\)?${gerade ? '' : ' Gib einen Bruch ein.'}`, felder: [{ label: 'x =', soll: x }], tipps: [`Erst \\(${vz(-b)}\\), dann durch \\(${a}\\) teilen.`], loesung: `\\(${a}x = ${c * c - b} \\Rightarrow x = ${gerade ? x : `\\frac{${c * c - b}}{${a}}`}\\)` }),
    ] });
  }
  // schwer: Wurzeln auf beiden Seiten
  const a = wahl([3, 4, 5]), c = wahl([1, 2]), x = zufall(1, 8), b = zufall(-2, 8), d = a * x + b - c * x;
  return folge({ text: 'Löse die Wurzelgleichung und prüfe.', tex: `\\sqrt{${lin(a, b)}} = \\sqrt{${lin(c, d)}}`, schritte: [
    zs({ id: 'q', titel: 'Quadrieren', frage: 'Quadriere. Bringe dann alle \\(x\\)-Terme nach links und alle Zahlen nach rechts: \\(k \\cdot x = m\\). Bestimme \\(k\\) und \\(m\\).', felder: [{ label: 'k =', soll: a - c }, { label: 'm =', soll: d - b }], tipps: [tipp, `\\(${lin(a, b)} = ${lin(c, d)}\\): \\(x\\)-Terme nach links, Zahlen nach rechts.`], loesung: `\\(${a - c === 1 ? '' : a - c}x = ${d - b}\\)` }),
    zs({ id: 'x', titel: 'Lösen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`Teile durch \\(${a - c}\\).`], loesung: `\\(x = ${x}\\)` }),
    zs({ id: 'p', titel: 'Probe', frage: `Setze \\(x = ${x}\\) ein. Welche Zahl steht unter beiden Wurzeln?`, felder: [{ label: 'R =', soll: a * x + b }], tipps: ['Beide Radikanden müssen gleich und nicht negativ sein.'], loesung: `Links \\(\\sqrt{${a * x + b}}\\), rechts \\(\\sqrt{${c * x + d}}\\) ✓` }),
  ] });
}

function allein(stufe) {
  if (stufe === 'leicht') {
    const a = nichtNull(-6, 9), w = zufall(2, 7), d = nichtNull(-6, 8), x = w * w - a;
    return folge({ text: 'Löse die Wurzelgleichung.', tex: `\\sqrt{x ${vz(a)}} ${vz(d)} = ${w + d}`, schritte: [
      zs({ id: 'w', titel: 'Wurzel allein stellen', frage: 'Was steht nach dem Umstellen rechts?', felder: [{ label: `\\sqrt{x ${vz(a)}} =`, soll: w }], tipps: [`Rechne auf beiden Seiten \\(${vz(-d)}\\).`], loesung: `\\(\\sqrt{x ${vz(a)}} = ${w}\\)` }),
      zs({ id: 'x', titel: 'Quadrieren und lösen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`\\(x ${vz(a)} = ${w}^2\\)`], loesung: `\\(x ${vz(a)} = ${w * w} \\Rightarrow x = ${x}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = wahl([2, 3, 4, 5]), x = zufall(1, 9), c = zufall(2, 8), b = c * c - a * x, d = nichtNull(-6, 6);
    const rad = `${a}x${plus(b)}`;
    return folge({ text: 'Löse die Wurzelgleichung.', tex: `\\sqrt{${rad}} ${vz(d)} = ${c + d}`, schritte: [
      zs({ id: 'w', titel: 'Wurzel allein stellen', frage: 'Was steht nach dem Umstellen rechts?', felder: [{ label: `\\sqrt{${rad}} =`, soll: c }], tipps: [tipp], loesung: `\\(\\sqrt{${rad}} = ${c}\\)` }),
      zs({ id: 'x', titel: 'Quadrieren und lösen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`\\(${rad} = ${c * c}\\)`], loesung: `\\(${a}x = ${c * c - b} \\Rightarrow x = ${x}\\)` }),
    ] });
  }
  // schwer: Faktor vor der Wurzel; manchmal wird die rechte Seite negativ (keine Lösung)
  const k = wahl([2, 3, 4]), w = zufall(1, 6) * (Math.random() < 0.35 ? -1 : 1), a = nichtNull(-6, 9), d = nichtNull(-9, 9), e = k * w + d;
  const x = w * w - a, geht = w > 0;
  return folge({ text: 'Löse die Wurzelgleichung. Prüfe genau, ob es überhaupt eine Lösung gibt.', tex: `${k}\\sqrt{x ${vz(a)}} ${vz(d)} = ${e}`, schritte: [
    zs({ id: 'w', titel: 'Wurzel allein stellen', frage: 'Stelle die Wurzel allein. Was steht rechts?', felder: [{ label: `\\sqrt{x ${vz(a)}} =`, soll: w }], tipps: [`Erst \\(${vz(-d)}\\), dann durch \\(${k}\\) teilen.`], loesung: `\\(\\sqrt{x ${vz(a)}} = \\frac{${e - d}}{${k}} = ${w}\\)` }),
    auswahlSchritt({ id: 'l', titel: 'Lösungsmenge', frage: 'Welche Lösungsmenge hat die Gleichung?', optionen: [{ id: 'x', text: `\\(\\mathbb{L} = \\{${x}\\}\\)` }, { id: 'm', text: `\\(\\mathbb{L} = \\{${-x === x ? x + 1 : -x}\\}\\)` }, { id: 'k', text: '\\(\\mathbb{L} = \\{\\,\\}\\)' }], soll: geht ? 'x' : 'k', tipps: ['Kann eine Quadratwurzel negativ sein?', 'Wenn die rechte Seite positiv ist: quadrieren und nach \\(x\\) auflösen.'], loesung: geht ? `\\(x ${vz(a)} = ${w * w} \\Rightarrow \\mathbb{L} = \\{${x}\\}\\)` : `Eine Wurzel ist nie negativ, also \\(\\mathbb{L} = \\{\\,\\}\\).` }),
  ] });
}

// √(m·x + a) = x + b: quadriert x² + px + q = 0 mit ganzzahligen Lösungen
function quadratisch(stufe) {
  const ziel = stufe === 'leicht' ? 'eine' : wahl(['eine', 'eine', 'eine', 'beide', 'keiner']);
  let m, b, a, w1, w2, p, q, gueltig, k = 0;
  do {
    m = wahl([1, 1, 2, 3]); b = stufe === 'leicht' ? 0 : zufall(-5, 3); w1 = zufall(-4, 9);
    w2 = m - 2 * b - w1; a = b * b - w1 * w2; p = 2 * b - m; q = b * b - a;
    [w1, w2] = [Math.min(w1, w2), Math.max(w1, w2)];
    gueltig = [w1, w2].filter((x) => x + b >= 0);
    k++;
  } while (k < 600 && (w1 === w2 || (stufe === 'leicht' && (w1 === 0 || w2 === 0)) || Math.abs(a) > 30 || (ziel === 'eine' ? gueltig.length !== 1 : ziel === 'beide' ? gueltig.length !== 2 : gueltig.length !== 0)));
  const links = `\\sqrt{${lin(m, a)}}`, rechts = b ? `x ${vz(b)}` : 'x';
  const d = stufe === 'schwer' ? nichtNull(-5, 5) : 0;
  const quad = b ? `(${rechts})^2` : 'x^2';
  const soll = gueltig.length === 2 ? 'b' : gueltig.length === 0 ? 'k' : gueltig[0] === w1 ? '1' : '2';
  const pruefZeile = (x) => `\\(x = ${x}\\): links \\(\\sqrt{${m * x + a}} = ${Math.sqrt(m * x + a)}\\), rechts \\(${x + b}\\), ${x + b >= 0 ? 'stimmt' : 'Scheinlösung'}`;
  const menge = gueltig.length ? `\\mathbb{L} = \\{${gueltig.join(';\\ ')}\\}` : '\\mathbb{L} = \\{\\,\\}';
  const schritte = [
    zahlSchritt({ id: 'pq', titel: 'Quadrieren', frage: 'Quadriere und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).', felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: [b ? `\\(${quad} = ${polyTex([1, 2 * b, b * b])}\\). Dann die linke Seite abziehen.` : 'Beim Quadrieren fällt links die Wurzel weg, rechts steht \\(x^2\\). Bringe dann alles auf die Seite mit \\(x^2\\).'], loesung: `\\(${lin(m, a)} = ${quad} \\Rightarrow ${polyTex([1, p, q])} = 0\\)` }),
    zahlSchritt({ id: 'l', titel: 'Quadratische Gleichung lösen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: w1 }, { label: 'x_2 =', soll: w2 }], tipps: ['Nutze die pq-Formel oder den Satz von Vieta.'], loesung: `\\(x_1 = ${w1}\\), \\(x_2 = ${w2}\\)` }),
    auswahlSchritt({ id: 'p', titel: 'Probe', frage: 'Welche Werte lösen die Ausgangsgleichung?', optionen: [{ id: 'b', text: 'beide' }, { id: '1', text: `nur \\(x_1 = ${w1}\\)` }, { id: '2', text: `nur \\(x_2 = ${w2}\\)` }, { id: 'k', text: 'keiner' }], soll, tipps: ['Die Wurzel ist nie negativ. Rechts muss also \\(\\geq 0\\) herauskommen.', 'Setze jeden Wert in die Ausgangsgleichung ein.'], loesung: `${pruefZeile(w1)}. ${pruefZeile(w2)}. \\(${menge}\\)` }),
  ];
  if (stufe === 'schwer') {
    schritte.unshift(zs({ id: 'w', titel: 'Wurzel allein stellen', frage: `Stelle zuerst die Wurzel allein. Rechts steht \\(x + r\\). Wie groß ist \\(r\\)?`, felder: [{ label: 'r =', soll: b }], tipps: [`Rechne auf beiden Seiten \\(${vz(-d)}\\).`], loesung: `\\(${links} = ${rechts}\\)` }));
  }
  return folge({ text: 'Löse die Wurzelgleichung. Achtung: Probe!', tex: stufe === 'schwer' ? `${links} ${vz(d)} = x${plus(b + d)}` : `${links} = ${rechts}`, schritte });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'einfach', mittel: 'allein', schwer: 'quadratisch' }[stufe];
  return { einfach, allein, quadratisch }[art](stufe);
}
