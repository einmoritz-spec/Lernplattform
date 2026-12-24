// Trainer: lineare Ungleichungen – Grenze, Richtung, negative Faktoren, Klammern, Doppelungleichungen, Sachaufgaben
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Ungleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const OP = { '<': '\\lt', '>': '\\gt', '≤': '\\le', '≥': '\\ge' };
const SPIEGEL = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
const ALLE = ['<', '>', '≤', '≥'];
const opt = (x0) => ALLE.map((o) => ({ id: o, text: `\\(x ${OP[o]} ${x0}\\)` }));
// k·x + b ohne 1x, 0x, + -
const lin = (k, b = 0) => `${k === 1 ? '' : k === -1 ? '-' : k}x${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}`;
const inner = (m) => `x ${m < 0 ? '-' : '+'} ${Math.abs(m)}`;
const kl = (k, m) => `${k === 1 ? '' : k === -1 ? '-' : k}(${inner(m)})`;
const dazu = (b) => (b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : '');

// Grenze bestimmen, dann die richtige Lösungsmenge wählen. a·x ○ r ist die geordnete Form
function loesen({ text = 'Löse die Ungleichung.', tex, op, a, x0, ordnen }) {
  const soll = a < 0 ? SPIEGEL[op] : op, r = a * x0;
  const form = a === 1 ? `x ${OP[op]} ${r}` : `${lin(a)} ${OP[op]} ${r}`;
  const schritte = [];
  if (ordnen) schritte.push(zahlSchritt({ id: 'o', titel: 'Ordnen', frage: `Forme so um, dass links nur der Term mit \\(x\\) steht: \\(a \\cdot x ${OP[op]} c\\). Bringe dazu alle \\(x\\)-Terme nach links.`, felder: [{ label: 'a =', soll: a }, { label: 'c =', soll: r }], tipps: [ordnen, 'Addieren und Subtrahieren ändert das Zeichen nicht.'], loesung: `\\(${form}\\)` }));
  schritte.push(
    zahlSchritt({ id: 'g', titel: 'Grenze bestimmen', frage: 'Bestimme die Grenze \\(x_0\\): Löse dazu die zugehörige Gleichung.', felder: [{ label: 'x_0 =', soll: x0 }], tipps: ['Setze statt des Ungleichheitszeichens ein Gleichheitszeichen.', `\\(${lin(a)} = ${r}\\)`], loesung: `\\(${lin(a)} = ${r} \\Rightarrow x_0 = ${x0}\\)` }),
    auswahlSchritt({ id: 'r', titel: 'Lösungsmenge', frage: 'Welche Ungleichung beschreibt alle Lösungen?', optionen: opt(x0), soll,
      tipps: [a < 0 ? 'Du teilst durch eine negative Zahl. Was passiert dann mit dem Zeichen?' : 'Du teilst durch eine positive Zahl. Ändert sich das Zeichen?', 'Probe: Setze eine Zahl links oder rechts von der Grenze in die Ausgangsungleichung ein.'],
      loesung: a < 0 ? `Division durch \\(${a}\\) (negativ) dreht das Zeichen: \\(x ${OP[soll]} ${x0}\\)` : `Das Zeichen bleibt: \\(x ${OP[soll]} ${x0}\\)`,
      hinweise: { [SPIEGEL[soll]]: a < 0 ? 'Beim Teilen durch eine negative Zahl dreht sich das Zeichen um.' : 'Hier teilst du durch eine positive Zahl. Das Zeichen bleibt.' } }),
  );
  return folge({ text, tex, schritte });
}

function einfach(stufe) {
  const op = wahl(ALLE), x0 = zufall(-8, 9);
  if (stufe === 'leicht') {
    const a = wahl([1, 2, 3, 4, 5]), b = nichtNull(-9, 9);
    return loesen({ tex: `${lin(a, b)} ${OP[op]} ${a * x0 + b}`, op, a, x0 });
  }
  if (stufe === 'mittel') {
    const a = -zufall(1, 7), b = nichtNull(-12, 12), vorn = Math.random() < 0.4;
    return loesen({ tex: `${vorn ? `${b} ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x` : lin(a, b)} ${OP[op]} ${a * x0 + b}`, op, a, x0 });
  }
  if (Math.random() < 0.3) {
    // Bruchfaktor: -x/n + b
    const n = zufall(2, 6), q = nichtNull(-5, 5), b = nichtNull(-9, 9), g = n * q;
    const soll = SPIEGEL[op];
    return folge({ text: 'Löse die Ungleichung.', tex: `-\\frac{x}{${n}}${dazu(b)} ${OP[op]} ${-q + b}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Grenze bestimmen', frage: 'Bestimme die Grenze \\(x_0\\).', felder: [{ label: 'x_0 =', soll: g }], tipps: ['Löse die zugehörige Gleichung.', `\\(-\\frac{x}{${n}} = ${-q}\\)`], loesung: `\\(-\\frac{x}{${n}} = ${-q} \\Rightarrow x_0 = ${g}\\)` }),
      auswahlSchritt({ id: 'r', titel: 'Lösungsmenge', frage: 'Welche Ungleichung beschreibt alle Lösungen?', optionen: opt(g), soll, tipps: [`Du multiplizierst mit \\(-${n}\\).`], loesung: `Multiplikation mit \\(-${n}\\) dreht das Zeichen: \\(x ${OP[soll]} ${g}\\)` }),
    ] });
  }
  const a = nichtNull(-6, 6), c = nichtNull(-6, 6), b = nichtNull(-12, 12);
  if (a === c) return einfach(stufe);
  const d = (a - c) * x0 + b;
  return loesen({ tex: `${lin(a, b)} ${OP[op]} ${lin(c, d)}`, op, a: a - c, x0, ordnen: `Rechne \\(${c < 0 ? '+' : '-'} ${lin(Math.abs(c))}\\) und \\(${b < 0 ? '+' : '-'} ${Math.abs(b)}\\) auf beiden Seiten.` });
}

function klammern(stufe) {
  const op = wahl(ALLE), x0 = zufall(-7, 8), m = nichtNull(-6, 6);
  if (stufe === 'leicht') {
    const k = zufall(2, 6);
    return loesen({ tex: `${kl(k, m)} ${OP[op]} ${k * (x0 + m)}`, op, a: k, x0, ordnen: 'Löse zuerst die Klammer auf.' });
  }
  if (stufe === 'mittel') {
    const k = -zufall(2, 5), s = nichtNull(-9, 9);
    return loesen({ tex: `${kl(k, m)}${dazu(s)} ${OP[op]} ${k * (x0 + m) + s}`, op, a: k, x0, ordnen: 'Multipliziere die Klammer aus. Achte auf beide Vorzeichen.' });
  }
  const k = nichtNull(-5, 5), p = nichtNull(-5, 5), q = nichtNull(-6, 6);
  if (k === p || Math.abs(k) < 2) return klammern(stufe);
  const s = k * (x0 + m) - p * (x0 + q);
  return loesen({ tex: `${kl(k, m)} ${OP[op]} ${kl(p, q)}${dazu(s)}`, op, a: k - p, x0, ordnen: 'Löse beide Klammern auf, dann sortiere.' });
}

function doppel(stufe) {
  const L = zufall(-6, 3), U = L + zufall(2, 7);
  const a = stufe === 'leicht' ? 1 : stufe === 'mittel' ? zufall(2, 5) : -zufall(2, 4), b = nichtNull(-7, 7);
  // L < x ≤ U; bei negativem a tauschen Grenzen und Zeichen
  const links = a > 0 ? a * L + b : a * U + b, rechts = a > 0 ? a * U + b : a * L + b;
  const [o1, o2] = a > 0 ? ['<', '≤'] : ['≤', '<'];
  const tex = `${links} ${OP[o1]} ${lin(a, b)} ${OP[o2]} ${rechts}`;
  const weg = a === 1 ? `Rechne \\(${b < 0 ? '+' : '-'} ${Math.abs(b)}\\) in allen drei Teilen.` : `Erst \\(${b < 0 ? '+' : '-'} ${Math.abs(b)}\\) in allen drei Teilen, dann durch \\(${a}\\) teilen.`;
  return folge({ text: 'Löse die Doppelungleichung für ganze Zahlen \\(x\\).', tex, schritte: [
    zahlSchritt({ id: 'u', titel: 'Untere und obere Grenze', frage: 'Löse auf zu \\(L \\lt x \\le U\\). Wie groß sind \\(L\\) und \\(U\\)?', felder: [{ label: 'L =', soll: L }, { label: 'U =', soll: U }], tipps: [weg, a < 0 ? 'Beim Teilen durch eine negative Zahl drehen sich beide Zeichen um. Ordne dann von klein nach groß.' : 'Die Zeichen bleiben gleich.'],
      falsch: a < 0 ? [{ werte: [U, L], hinweis: 'Nach dem Umdrehen der Zeichen steht die kleinere Zahl links.' }] : [], loesung: `\\(${L} \\lt x \\le ${U}\\)` }),
    zahlSchritt({ id: 'n', titel: 'Ganze Lösungen zählen', frage: 'Wie viele ganze Zahlen erfüllen die Ungleichung?', felder: [{ label: '\\text{Anzahl} =', soll: U - L }], tipps: ['\\(L\\) selbst ist nicht dabei, \\(U\\) schon.'], loesung: `\\(x \\in \\{${Array.from({ length: U - L }, (_, i) => L + 1 + i).join(';\\,')}\\}\\), das sind ${U - L} Zahlen.` }),
  ] });
}

// ---------- Sachaufgaben ----------
const namen = () => wahl(['Aylin', 'Ben', 'Clara', 'Deniz', 'Emil', 'Farah', 'Jonas', 'Lina', 'Mateo', 'Nora']);
function sachSchritte(text, richtig, falsch, weg, n, frage, loesung) {
  return folge({ text, schritte: [
    auswahlSchritt({ id: 'a', titel: 'Ansatz', frage: 'Welche Ungleichung passt zur Situation? (\\(n\\) ist die gesuchte Anzahl.)', optionen: mischen([{ id: 'r', text: `\\(${richtig}\\)` }, ...falsch.map((f, i) => ({ id: `f${i}`, text: `\\(${f[0]}\\)` }))]), soll: 'r', tipps: ['Was kommt nur einmal vor, was für jedes Stück?', '„Höchstens“ heißt \\(\\le\\), „mindestens“ heißt \\(\\ge\\).'], loesung: `\\(${richtig}\\)`, hinweise: Object.fromEntries(falsch.map((f, i) => [`f${i}`, f[1]])) }),
    zahlSchritt({ id: 'n', titel: 'Ergebnis', frage, felder: [{ label: 'n =', soll: n }], tipps: [weg, 'Überlege am Ende, ob du auf- oder abrunden musst.'], loesung }),
  ] });
}
const komma = (v) => String(+v.toFixed(2)).replace('.', '{,}');
function sach(stufe) {
  const art = wahl(['a', 'b']);
  if (stufe === 'leicht') {
    const p = wahl([3, 4, 6, 7, 8]), B = zufall(5, 12) * p + zufall(1, p - 1), n = Math.floor(B / p);
    const [ding, wort] = art === 'a' ? ['Ein Comic', 'Comics'] : ['Eine Fahrt auf der Kartbahn', 'Fahrten'];
    return sachSchritte(`${namen()} hat ${B} €. ${ding} kostet ${p} €.`, `${p}n \\le ${B}`, [[`${p}n \\ge ${B}`, 'Man kann nicht mehr ausgeben, als man hat.'], [`n + ${p} \\le ${B}`, 'Der Preis fällt für jedes Stück an.']], `\\(n \\le \\frac{${B}}{${p}}\\)`, n, `Wie viele ${wort} sind höchstens möglich?`, `\\(n \\le ${komma(B / p)}\\), also höchstens \\(${n}\\) ${wort}`);
  }
  if (stufe === 'mittel') {
    const fest = wahl([4, 5, 8, 12]), p = wahl([3, 4, 6, 7]), B = fest + zufall(4, 11) * p + zufall(1, p - 1), n = Math.floor((B - fest) / p);
    const [text, wort] = art === 'a' ? [`Im Freizeitpark kostet der Eintritt ${fest} €, jede Fahrt mit der Achterbahn ${p} €. ${namen()} hat ${B} € dabei.`, 'Fahrten'] : [`Ein Fotobuch kostet ${fest} € Grundpreis und ${p} € je Doppelseite. ${namen()} will höchstens ${B} € ausgeben.`, 'Doppelseiten'];
    return sachSchritte(text, `${fest} + ${p}n \\le ${B}`, [[`${fest}n + ${p} \\le ${B}`, 'Der feste Betrag fällt nur einmal an.'], [`${fest} + ${p}n \\ge ${B}`, 'Das Geld ist die Obergrenze.']], `\\(${p}n \\le ${B - fest}\\)`, n, `Wie viele ${wort} sind höchstens möglich?`, `\\(${p}n \\le ${B - fest} \\Rightarrow n \\le ${komma((B - fest) / p)}\\), also \\(${n}\\)`);
  }
  if (art === 'a') {
    const g = wahl([6, 9, 10, 12]), p1 = wahl([4, 5, 6]), p2 = p1 - wahl([1.5, 2, 2.5]), grenze = g / (p1 - p2), n = Math.floor(grenze) + 1;
    return sachSchritte(`Im Schwimmbad kostet ein Einzeleintritt ${p1} €. Mit einer Saisonkarte für ${g} € kostet jeder Eintritt nur noch ${komma(p2).replace('{,}', ',')} €.`, `${g} + ${komma(p2)}n \\lt ${p1}n`, [[`${g} + ${komma(p2)}n \\gt ${p1}n`, 'Die Karte soll günstiger sein, also kleiner.'], [`${g}n + ${komma(p2)} \\lt ${p1}n`, 'Die Karte bezahlt man nur einmal.']], `\\(${g} \\lt ${komma(p1 - p2)}n\\)`, n, 'Ab wie vielen Besuchen ist die Karte günstiger als Einzeleintritte?', `\\(${g} \\lt ${komma(p1 - p2)}n \\Rightarrow n \\gt ${komma(grenze)}\\), also ab \\(${n}\\) Besuchen`);
  }
  const start = wahl([180, 240, 300, 360]), aus = wahl([12, 15, 18, 25]), rest = wahl([40, 50, 75]), n = Math.floor((start - rest) / aus);
  return sachSchritte(`Auf einem Konto für die Klassenkasse liegen ${start} €. Jeden Monat werden ${aus} € ausgegeben. Es sollen immer mindestens ${rest} € übrig bleiben.`, `${start} - ${aus}n \\ge ${rest}`, [[`${start} - ${aus}n \\le ${rest}`, '„Mindestens übrig“ heißt größer oder gleich.'], [`${aus}n - ${start} \\ge ${rest}`, 'Vom Startbetrag wird abgezogen.']], `\\(-${aus}n \\ge ${rest - start}\\). Beim Teilen durch \\(-${aus}\\) dreht sich das Zeichen.`, n, 'Wie viele Monate lang kann so gezahlt werden?', `\\(-${aus}n \\ge ${rest - start} \\Rightarrow n \\le ${komma((start - rest) / aus)}\\), also \\(${n}\\) Monate`);
}

const ARTEN = { einfach, klammern, doppel, sach };
export const arten = [
  { id: 'einfach', titel: 'Ungleichung lösen' },
  { id: 'klammern', titel: 'Ungleichungen mit Klammern' },
  { id: 'doppel', titel: 'Doppelungleichung' },
  { id: 'sach', titel: 'Sachaufgaben' },
];
export function neueAufgabe(stufe, art) {
  return (ARTEN[art] || ARTEN[wahl(Object.keys(ARTEN))])(stufe);
}
