// Trainer: Eigenschaften von Funktionen – Funktionswerte, Definitions- und Wertemenge, Symmetrie
import { zufall, wahl, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, fak, vz } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Eigenschaften von Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

// typische Fehlwerte, die nicht dem Sollwert entsprechen dürfen
const nur = (soll, liste) => liste.filter((f) => f.werte.every((v) => Number.isFinite(v)) && f.werte.some((v, i) => Math.abs(v - soll[i]) > 0.02));

export const arten = [
  { id: 'werte', titel: 'Funktionswerte und Umkehrfrage' },
  { id: 'mengen', titel: 'Definitions- und Wertemenge' },
  { id: 'symmetrie', titel: 'Symmetrie' },
];
export function neueAufgabe(stufe, aart) {
  ({ stufe } = artZweig(aart, { werte: 'leicht', mengen: 'mittel', symmetrie: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const a = nichtNull(-3, 3), b = zufall(-6, 6), p = zufall(-3, 4), q = zufall(1, 4), x0 = zufall(1, 4);
    const f = (x) => a * x * x + b, c = f(x0);
    const vq = (x) => a * -(x * x) + b, qa = (x) => (a * x) ** 2 + b, lin = (x) => a * 2 * x + b;
    return folge({ text: 'Gegeben ist eine Funktion.', tex: `f(x) = ${fak(a)}x^2${b === 0 ? '' : vz(b).replace(/^ /, ' ')}`, schritte: [
      zahlSchritt({ id: 'w', titel: 'Funktionswerte', frage: `Berechne \\(f(${p})\\) und \\(f(-${q})\\).`, felder: [{ label: `f(${p}) =`, soll: f(p) }, { label: `f(-${q}) =`, soll: f(-q) }], falsch: nur([f(p), f(-q)], [
        { werte: [f(p), vq(-q)], hinweis: 'Setze negative Zahlen in Klammern ein: \\((-x)^2\\) ist positiv, nicht \\(-x^2\\).' },
        { werte: [qa(p), qa(-q)], hinweis: 'Das Quadrat gehört nur zu \\(x\\), nicht zum Faktor davor: erst \\(x^2\\) rechnen, dann mit der Zahl vor \\(x^2\\) malnehmen.' },
        { werte: [lin(p), lin(-q)], hinweis: '\\(x^2\\) heißt \\(x \\cdot x\\), nicht \\(2 \\cdot x\\).' },
        { werte: [f(p) - b, f(-q) - b], hinweis: 'Die Zahl am Ende des Terms gehört auch zum Funktionswert: Sie wird zuletzt addiert.' },
      ]),
      tipps: ['Den Wert für \\(x\\) einsetzen (Klammern bei negativen Zahlen!).', `Setze \\(x = ${p}\\) und \\(x = -${q}\\) in \\(${fak(a)}x^2${b === 0 ? '' : vz(b)}\\) ein: erst quadrieren, dann mit \\(${a}\\) malnehmen, dann addieren.`], loesung: `\\(f(${p}) = ${f(p)}\\), \\(f(-${q}) = ${f(-q)}\\)` }),
      zahlSchritt({ id: 'u', titel: 'Umkehrfrage', frage: `Für welches \\(x > 0\\) gilt \\(f(x) = ${c}\\)?`, felder: [{ label: 'x =', soll: x0 }], falsch: nur([x0], [
        { werte: [Math.sqrt(c / a)], hinweis: 'Zuerst die Zahl am Ende des Terms auf die andere Seite bringen, dann erst durch den Faktor vor \\(x^2\\) teilen.' },
        { werte: [(c - b) / a], hinweis: 'Das ist \\(x^2\\). Ziehe noch die Wurzel.' },
        { werte: [Math.sqrt(c - b)], hinweis: 'Teile auch durch den Faktor vor \\(x^2\\), bevor du die Wurzel ziehst.' },
        { werte: [(c - b) / a / 2], hinweis: 'Das Gegenteil von \\(x^2\\) ist die Wurzel, nicht das Halbieren.' },
        { werte: [-x0], hinweis: 'Die Aufgabe verlangt \\(x > 0\\). Die negative Lösung gehört nicht dazu.' },
      ]), tipps: ['Gleichung \\(f(x) = c\\) nach \\(x\\) auflösen.', `Löse \\(${fak(a)}x^2${b === 0 ? '' : vz(b)} = ${c}\\): ${b === 0 ? '' : `erst \\(${Math.abs(b)}\\) ${b > 0 ? 'subtrahieren' : 'addieren'}, `}dann durch \\(${a}\\) teilen, dann die Wurzel ziehen.`], loesung: `\\(${fak(a)}x^2 = ${c - b} \\Rightarrow x^2 = ${(c - b) / a} \\Rightarrow x = ${x0}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const m = nichtNull(-4, 5), c = nichtNull(-5, 5);
    const arten = [
      { f: `f(x) = \\frac{1}{x ${m < 0 ? '+' : '-'} ${Math.abs(m) || ''}}`, ok: m !== 0, D: `\\mathbb{R} \\setminus \\{${m}\\}`, W: '\\mathbb{R} \\setminus \\{0\\}', fd: 'Der Nenner darf nicht 0 sein.', art: 'hyp', d2: `Für welches \\(x\\) ist der Nenner \\(x ${m < 0 ? '+' : '-'} ${Math.abs(m)}\\) gleich 0? Diese Zahl ist verboten.`, w2: 'Kann der Bruch jemals 0 werden? Kann er negativ werden?' },
      { f: `f(x) = \\sqrt{x ${m < 0 ? '+' : '-'} ${Math.abs(m)}}`, ok: m !== 0, D: `x \\ge ${m}`, W: 'y \\ge 0', fd: 'Unter der Wurzel darf nichts Negatives stehen.', art: 'wurzel', d2: `Es muss \\(x ${m < 0 ? '+' : '-'} ${Math.abs(m)} \\ge 0\\) gelten. Löse diese Ungleichung nach \\(x\\).`, w2: 'Welchen kleinsten Wert kann eine Wurzel annehmen? Wird sie auch beliebig groß?' },
      { f: `f(x) = x^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}`, ok: c !== 0, D: '\\mathbb{R}', W: `y \\ge ${c}`, fd: 'Ein Quadrat ist nie negativ.', art: 'quad', d2: 'Ein Nenner oder eine Wurzel kommt nicht vor: Du darfst jede Zahl einsetzen.', w2: 'Setze \\(x = 0\\) ein und überlege: Ist \\(x^2\\) größer oder gleich 0? Was bewirkt die addierte Zahl?' },
    ].filter((x) => x.ok);
    const g = wahl(arten);
    const falsche = (r, liste) => mischen([...new Set([r, ...liste])]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
    const alleD = ['\\mathbb{R}', `\\mathbb{R} \\setminus \\{${m}\\}`, `x \\ge ${m}`, `x \\gt ${m}`];
    const alleW = ['\\mathbb{R}', '\\mathbb{R} \\setminus \\{0\\}', 'y \\ge 0', `y \\ge ${c}`, `y \\le ${c}`];
    const HD = {
      hyp: { '\\mathbb{R}': 'Durch 0 darf man nicht teilen. Eine Stelle muss ausgeschlossen werden.', [`x \\ge ${m}`]: 'Es gibt keine Wurzel. Links der Stelle ist die Funktion durchaus definiert, nur die Nullstelle des Nenners ist verboten.', [`x \\gt ${m}`]: 'Links der Stelle ist die Funktion auch definiert, nur die Nullstelle des Nenners selbst ist verboten.' },
      wurzel: { '\\mathbb{R}': 'Unter der Wurzel darf keine negative Zahl stehen, das schränkt \\(x\\) ein.', [`\\mathbb{R} \\setminus \\{${m}\\}`]: 'Es gibt keinen Nenner. Die Einschränkung kommt von der Wurzel: Der Term darunter darf nicht negativ werden.', [`x \\gt ${m}`]: 'Unter der Wurzel darf auch 0 stehen (\\(\\sqrt{0} = 0\\)), die Randstelle gehört also dazu.' },
      quad: { [`\\mathbb{R} \\setminus \\{${m}\\}`]: 'Es wird nicht durch einen Term geteilt, eine verbotene Stelle gibt es nicht.', [`x \\ge ${m}`]: 'Es kommt keine Wurzel vor, die \\(x\\) einschränken würde.', [`x \\gt ${m}`]: 'Es kommt keine Wurzel vor, die \\(x\\) einschränken würde.' },
    }[g.art];
    const HW = {
      hyp: { '\\mathbb{R}': 'Der Bruch wird nie 0, denn der Zähler ist 1. Der Wert 0 fehlt.', 'y \\ge 0': 'Für \\(x\\) links der verbotenen Stelle ist der Nenner negativ, der Bruch also auch.', [`y \\ge ${c}`]: 'Diese Schranke gehört zu einer Parabel \\(x^2 + c\\), nicht zu dieser Funktion.', [`y \\le ${c}`]: 'Diese Schranke gehört zu einer Parabel \\(x^2 + c\\), nicht zu dieser Funktion.' },
      wurzel: { '\\mathbb{R}': 'Eine Wurzel liefert nie negative Werte.', '\\mathbb{R} \\setminus \\{0\\}': 'Der Wert 0 wird angenommen, nämlich am Rand des Definitionsbereichs (\\(\\sqrt{0} = 0\\)).', [`y \\ge ${c}`]: 'Der kleinste Wert einer Wurzel ist 0, hier ohne addierte Zahl.', [`y \\le ${c}`]: 'Die Wurzel wächst immer weiter, die Werte sind nach oben nicht begrenzt.' },
      quad: { '\\mathbb{R}': 'Ein Quadrat ist nie negativ, die Werte haben also eine untere Grenze.', '\\mathbb{R} \\setminus \\{0\\}': 'Die Wertemenge hat eine untere Grenze. Es geht nicht um einen ausgeschlossenen Wert.', 'y \\ge 0': 'Das gilt nur für \\(x^2\\) allein. Die addierte Zahl verschiebt die ganze Parabel nach oben oder unten.', [`y \\le ${c}`]: 'Die Parabel ist nach oben geöffnet: Die Werte werden beliebig groß. Die Zahl ist der kleinste Wert.' },
    }[g.art];
    return folge({ text: 'Bestimme Definitions- und Wertemenge.', tex: g.f, schritte: [
      auswahlSchritt({ id: 'd', titel: 'Definitionsmenge', frage: 'Welche \\(x\\)-Werte sind erlaubt?', optionen: falsche(g.D, alleD), soll: g.D, hinweise: HD, tipps: [g.fd, g.d2], loesung: `\\(D = ${g.D}\\)` }),
      auswahlSchritt({ id: 'w', titel: 'Wertemenge', frage: 'Welche \\(y\\)-Werte kommen vor?', optionen: falsche(g.W, alleW), soll: g.W, hinweise: HW, tipps: ['Überlege, welche Funktionswerte überhaupt erreichbar sind.', g.w2], loesung: `\\(W = ${g.W}\\)` }),
    ] });
  }
  const typ = wahl(['gerade', 'ungerade']), a = nichtNull(-3, 3), b = nichtNull(-4, 4), p = zufall(1, 3);
  const f = typ === 'gerade' ? (x) => a * x ** 4 + b * x ** 2 : (x) => a * x ** 3 + b * x;
  const tex = typ === 'gerade' ? `f(x) = ${fak(a)}x^4 ${vz(b)}x^2` : `f(x) = ${fak(a)}x^3 ${vz(b)}x`;
  const sym = { g: 'achsensymmetrisch zur y-Achse', u: 'punktsymmetrisch zum Ursprung', k: 'weder noch' };
  return folge({ text: 'Untersuche die Symmetrie.', tex, schritte: [
    zahlSchritt({ id: 'w', titel: 'Werte vergleichen', frage: `Berechne \\(f(${p})\\) und \\(f(-${p})\\).`, felder: [{ label: `f(${p}) =`, soll: f(p) }, { label: `f(-${p}) =`, soll: f(-p) }], falsch: nur([f(p), f(-p)], [
      { werte: [f(p), f(p)], hinweis: 'Bei ungeraden Potenzen bleibt das Minus erhalten: \\((-p)^3 = -p^3\\). \\(f(-p)\\) ist hier nicht gleich \\(f(p)\\).' },
      { werte: [f(p), -f(p)], hinweis: 'Bei geraden Potenzen verschwindet das Minus: \\((-p)^2 = p^2\\) und \\((-p)^4 = p^4\\). \\(f(-p)\\) ist hier gleich \\(f(p)\\).' },
    ]), tipps: ['Gerade Potenzen verlieren das Vorzeichen, ungerade nicht.', `Setze \\(x = ${p}\\) und \\(x = -${p}\\) ein. Beachte bei \\((-${p})^${typ === 'gerade' ? '4' : '3'}\\) das Vorzeichen.`], loesung: `\\(f(${p}) = ${f(p)}\\), \\(f(-${p}) = ${f(-p)}\\)` }),
    auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie liegt vor?', optionen: Object.entries(sym).map(([id, text]) => ({ id, text })), soll: typ === 'gerade' ? 'g' : 'u', hinweise: typ === 'gerade' ? { u: 'Punktsymmetrie würde \\(f(-x) = -f(x)\\) bedeuten. Deine beiden Werte haben aber dasselbe Vorzeichen.', k: 'Vergleiche deine beiden Werte: Sie sind gleich, es liegt also eine Symmetrie vor.' } : { g: 'Achsensymmetrie würde \\(f(-x) = f(x)\\) bedeuten. Deine beiden Werte sind aber entgegengesetzt.', k: 'Vergleiche deine beiden Werte: Sie sind entgegengesetzt, es liegt also eine Symmetrie vor.' }, tipps: ['\\(f(-x) = f(x)\\): achsensymmetrisch. \\(f(-x) = -f(x)\\): punktsymmetrisch.', 'Schau auf deine beiden Funktionswerte von eben: Sind sie gleich oder entgegengesetzt (nur das Vorzeichen anders)?'], loesung: typ === 'gerade' ? 'Nur gerade Exponenten: \\(f(-x) = f(x)\\) – achsensymmetrisch zur y-Achse.' : 'Nur ungerade Exponenten: \\(f(-x) = -f(x)\\) – punktsymmetrisch zum Ursprung.' }),
  ] });
}
