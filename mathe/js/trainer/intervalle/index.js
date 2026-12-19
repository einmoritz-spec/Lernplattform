// Trainer: Ungleichungen grafisch – Lösungsmenge am Zahlenstrahl und als Intervall
import { zufall, wahl, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, fak, vz } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Ungleichungen am Zahlenstrahl';
export const stufen = ['leicht', 'mittel', 'schwer'];
const OP = { '<': '\\lt', '>': '\\gt', '≤': '\\le', '≥': '\\ge' };
const m = (v) => String(v).replace('-', '−');

// Zahlenstrahl als SVG: Bereich von a (offen/zu) bis b (offen/zu) oder ins Unendliche (b = ±Infinity)
function strahl(a, aZu, b, bZu, mitte = a, breit = '') {
  const lo = Math.round(mitte) - 5, W = 400, x0 = 22, dx = (W - 2 * x0) / 10, X = (v) => x0 + (v - lo) * dx, y = 30;
  const xa = Number.isFinite(a) ? X(a) : x0 - 10, xb = Number.isFinite(b) ? X(b) : W - x0 + 10;
  const punkt = (v, zu) => `<circle cx="${X(v)}" cy="${y}" r="6" fill="${zu ? '#2563eb' : '#fff'}" stroke="#2563eb" stroke-width="2.5"/>`;
  return `<svg ${breit ? 'class="zs-bild" ' : ''}viewBox="0 0 ${W} 62" width="100%" style="display:block;max-width:420px;font-family:Inter,system-ui,sans-serif">`
    + `<line x1="6" y1="${y}" x2="${W - 8}" y2="${y}" stroke="#334155" stroke-width="2"/><path d="M${W - 4} ${y} l-9 -5 v10 z" fill="#334155"/>`
    + Array.from({ length: 11 }, (_, i) => `<line x1="${X(lo + i)}" y1="${y - 6}" x2="${X(lo + i)}" y2="${y + 6}" stroke="#334155" stroke-width="1.5"/><text x="${X(lo + i)}" y="${y + 24}" text-anchor="middle" font-size="15" font-weight="600" fill="#334155">${m(lo + i)}</text>`).join('')
    + `<line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="#2563eb" stroke-width="6" stroke-linecap="${Number.isFinite(a) && Number.isFinite(b) ? 'butt' : 'round'}"/>`
    + (Number.isFinite(a) ? punkt(a, aZu) : '') + (Number.isFinite(b) ? punkt(b, bZu) : '') + '</svg>';
}
// Ungleichung x op c als Strahl / Intervall
const B = 'B';
const bild = (op, c) => (op === '<' || op === '≤' ? strahl(-Infinity, false, c, op === '≤', c, B) : strahl(c, op === '≥', Infinity, false, c, B));
const intervall = (op, c) => (op === '<' ? `]-\\infty;\\ ${c}[` : op === '≤' ? `]-\\infty;\\ ${c}]` : op === '>' ? `]${c};\\ \\infty[` : `[${c};\\ \\infty[`);
const ALLE = ['<', '≤', '>', '≥'];

function bildWahl(op, c, id = 'b') {
  return auswahlSchritt({ id, titel: 'Am Zahlenstrahl', frage: `Welches Bild zeigt alle \\(x\\) mit \\(x ${OP[op]} ${c}\\)?`, optionen: mischen(ALLE).map((o) => ({ id: o, text: bild(o, c) })), soll: op,
    tipps: ['Ausgefüllter Punkt: Die Grenze gehört dazu (\\(\\le, \\ge\\)). Leerer Punkt: Sie gehört nicht dazu (\\(\\lt, \\gt\\)).', 'Bei \\(\\lt\\) geht der Bereich nach links, bei \\(\\gt\\) nach rechts.'],
    loesung: `${op === '<' || op === '≤' ? 'Nach links' : 'Nach rechts'}, Punkt bei \\(${c}\\) ${op === '≤' || op === '≥' ? 'ausgefüllt' : 'leer'}.` });
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const op = wahl(ALLE), c = zufall(-4, 4);
    return folge({ text: 'Stelle die Lösungsmenge dar.', tex: `x ${OP[op]} ${c}`, schritte: [
      bildWahl(op, c),
      auswahlSchritt({ id: 'i', titel: 'Als Intervall', frage: 'Wie schreibt man die Lösungsmenge als Intervall?', optionen: mischen(ALLE).map((o) => ({ id: o, text: `\\(${intervall(o, c)}\\)` })), soll: op,
        tipps: ['Eckige Klammer nach innen \\([\\): Grenze gehört dazu; nach außen \\(]\\): gehört nicht dazu.', 'Bei \\(\\infty\\) steht immer eine offene Klammer.'], loesung: `\\(\\mathbb{L} = ${intervall(op, c)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(-4, 1), b = a + zufall(2, 5), aZu = Math.random() < 0.5, bZu = Math.random() < 0.5;
    const t = (zu1, zu2) => `${a} ${zu1 ? '\\le' : '\\lt'} x ${zu2 ? '\\le' : '\\lt'} ${b}`;
    const opts = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => ({ id: `${+p}${+q}`, text: `\\(${t(p, q)}\\)` }));
    const anzahl = b - a - 1 + (aZu ? 1 : 0) + (bZu ? 1 : 0);
    return folge({ text: `Der Zahlenstrahl zeigt eine Lösungsmenge.${strahl(a, aZu, b, bZu, (a + b) / 2)}`, schritte: [
      auswahlSchritt({ id: 'u', titel: 'Ungleichung ablesen', frage: 'Welche Doppelungleichung gehört dazu?', optionen: mischen(opts), soll: `${+aZu}${+bZu}`, tipps: ['Ausgefüllter Punkt: \\(\\le\\), leerer Punkt: \\(\\lt\\).'], loesung: `\\(${t(aZu, bZu)}\\), also \\(\\mathbb{L} = ${aZu ? '[' : ']'}${a};\\ ${b}${bZu ? ']' : '['}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Ganze Zahlen', frage: 'Wie viele ganze Zahlen liegen in dieser Menge?', felder: [{ label: '\\text{Anzahl} =', soll: anzahl }], tipps: ['Zähle die Striche im blauen Bereich; Grenzen nur, wenn der Punkt ausgefüllt ist.'], loesung: `${anzahl} ganze Zahlen` }),
    ] });
  }
  const a = -zufall(2, 5), x0 = zufall(-4, 4), b = nichtNull(-8, 8), c = a * x0 + b, op = wahl(ALLE);
  const soll = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[op];
  return folge({ text: 'Löse die Ungleichung und stelle die Lösung dar.', tex: `${fak(a)}x${vz(b)} ${OP[op]} ${c}`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Grenze', frage: 'Löse wie eine Gleichung: Wo liegt die Grenze?', felder: [{ label: 'x_0 =', soll: x0 }], tipps: [`Erst \\(${vz(-b).trim()}\\), dann durch \\(${a}\\) teilen.`], loesung: `\\(${a}x ${OP[op]} ${c - b} \\Rightarrow x ${OP[soll]} ${x0}\\)` }),
    bildWahl(soll, x0),
    auswahlSchritt({ id: 'i', titel: 'Als Intervall', frage: 'Gib die Lösungsmenge als Intervall an.', optionen: mischen(ALLE).map((o) => ({ id: o, text: `\\(${intervall(o, x0)}\\)` })), soll, tipps: ['Beim Teilen durch eine negative Zahl dreht sich das Zeichen um.'], loesung: `\\(\\mathbb{L} = ${intervall(soll, x0)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'darstellen', titel: 'Lösung darstellen' },
  { id: 'ablesen', titel: 'Vom Zahlenstrahl ablesen' },
  { id: 'loesen', titel: 'Lösen und darstellen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { darstellen: 'leicht', ablesen: 'mittel', loesen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
