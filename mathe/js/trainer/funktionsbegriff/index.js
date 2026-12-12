// Trainer: Eigenschaften von Funktionen – Funktionswerte, Definitions- und Wertemenge, Symmetrie
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, fak, vz } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Eigenschaften von Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const a = nichtNull(-3, 3), b = zufall(-6, 6), p = zufall(-3, 4), q = zufall(1, 4), x0 = zufall(1, 4);
    const f = (x) => a * x * x + b, c = f(x0);
    return folge({ text: 'Gegeben ist eine Funktion.', tex: `f(x) = ${fak(a)}x^2${b === 0 ? '' : vz(b).replace(/^ /, ' ')}`, schritte: [
      zahlSchritt({ id: 'w', titel: 'Funktionswerte', frage: `Berechne \\(f(${p})\\) und \\(f(-${q})\\).`, felder: [{ label: `f(${p}) =`, soll: f(p) }, { label: `f(-${q}) =`, soll: f(-q) }], tipps: ['Den Wert für \\(x\\) einsetzen (Klammern bei negativen Zahlen!).'], loesung: `\\(f(${p}) = ${f(p)}\\), \\(f(-${q}) = ${f(-q)}\\)` }),
      zahlSchritt({ id: 'u', titel: 'Umkehrfrage', frage: `Für welches \\(x > 0\\) gilt \\(f(x) = ${c}\\)?`, felder: [{ label: 'x =', soll: x0 }], tipps: ['Gleichung \\(f(x) = c\\) nach \\(x\\) auflösen.'], loesung: `\\(${fak(a)}x^2 = ${c - b} \\Rightarrow x^2 = ${(c - b) / a} \\Rightarrow x = ${x0}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const m = nichtNull(-4, 5), c = nichtNull(-5, 5);
    const arten = [
      { f: `f(x) = \\frac{1}{x ${m < 0 ? '+' : '-'} ${Math.abs(m) || ''}}`, ok: m !== 0, D: `\\mathbb{R} \\setminus \\{${m}\\}`, W: '\\mathbb{R} \\setminus \\{0\\}', fd: 'Der Nenner darf nicht 0 sein.' },
      { f: `f(x) = \\sqrt{x ${m < 0 ? '+' : '-'} ${Math.abs(m)}}`, ok: m !== 0, D: `x \\ge ${m}`, W: 'y \\ge 0', fd: 'Unter der Wurzel darf nichts Negatives stehen.' },
      { f: `f(x) = x^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}`, ok: c !== 0, D: '\\mathbb{R}', W: `y \\ge ${c}`, fd: 'Ein Quadrat ist nie negativ.' },
    ].filter((x) => x.ok);
    const g = wahl(arten);
    const falsche = (r, liste) => mischen([...new Set([r, ...liste])]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
    const alleD = ['\\mathbb{R}', `\\mathbb{R} \\setminus \\{${m}\\}`, `x \\ge ${m}`, `x \\gt ${m}`];
    const alleW = ['\\mathbb{R}', '\\mathbb{R} \\setminus \\{0\\}', 'y \\ge 0', `y \\ge ${c}`, `y \\le ${c}`];
    return folge({ text: 'Bestimme Definitions- und Wertemenge.', tex: g.f, schritte: [
      auswahlSchritt({ id: 'd', titel: 'Definitionsmenge', frage: 'Welche \\(x\\)-Werte sind erlaubt?', optionen: falsche(g.D, alleD), soll: g.D, tipps: [g.fd], loesung: `\\(D = ${g.D}\\)` }),
      auswahlSchritt({ id: 'w', titel: 'Wertemenge', frage: 'Welche \\(y\\)-Werte kommen vor?', optionen: falsche(g.W, alleW), soll: g.W, tipps: ['Überlege, welche Funktionswerte überhaupt erreichbar sind.'], loesung: `\\(W = ${g.W}\\)` }),
    ] });
  }
  const typ = wahl(['gerade', 'ungerade']), a = nichtNull(-3, 3), b = nichtNull(-4, 4), p = zufall(1, 3);
  const f = typ === 'gerade' ? (x) => a * x ** 4 + b * x ** 2 : (x) => a * x ** 3 + b * x;
  const tex = typ === 'gerade' ? `f(x) = ${fak(a)}x^4 ${vz(b)}x^2` : `f(x) = ${fak(a)}x^3 ${vz(b)}x`;
  const sym = { g: 'achsensymmetrisch zur y-Achse', u: 'punktsymmetrisch zum Ursprung', k: 'weder noch' };
  return folge({ text: 'Untersuche die Symmetrie.', tex, schritte: [
    zahlSchritt({ id: 'w', titel: 'Werte vergleichen', frage: `Berechne \\(f(${p})\\) und \\(f(-${p})\\).`, felder: [{ label: `f(${p}) =`, soll: f(p) }, { label: `f(-${p}) =`, soll: f(-p) }], tipps: ['Gerade Potenzen verlieren das Vorzeichen, ungerade nicht.'], loesung: `\\(f(${p}) = ${f(p)}\\), \\(f(-${p}) = ${f(-p)}\\)` }),
    auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie liegt vor?', optionen: Object.entries(sym).map(([id, text]) => ({ id, text })), soll: typ === 'gerade' ? 'g' : 'u', tipps: ['\\(f(-x) = f(x)\\): achsensymmetrisch. \\(f(-x) = -f(x)\\): punktsymmetrisch.'], loesung: typ === 'gerade' ? 'Nur gerade Exponenten: \\(f(-x) = f(x)\\) – achsensymmetrisch zur y-Achse.' : 'Nur ungerade Exponenten: \\(f(-x) = -f(x)\\) – punktsymmetrisch zum Ursprung.' }),
  ] });
}
