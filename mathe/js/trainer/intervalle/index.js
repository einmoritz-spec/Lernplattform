// Trainer: Ungleichungen grafisch – Lösungsmenge am Zahlenstrahl und als Intervall
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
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
  return `<svg ${breit ? 'class="zs-bild" ' : ''}viewBox="0 0 ${W} 62" width="100%" style="display:block;max-width:420px;font-family:Inter,system-ui,sans-serif" role="img" aria-label="Zahlenstrahl mit markiertem Bereich">`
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

// Intervall-Auswahl für beliebige Grenzen
const iv = (a, aZu, b, bZu) => `${aZu ? '[' : ']'}${a};\\ ${b}${bZu ? ']' : '['}`;
const vierfach = (a, b) => [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => ({ id: `${+p}${+q}`, p, q, a, b }));
const doppelTex = (a, aZu, b, bZu) => `${a} ${aZu ? '\\le' : '\\lt'} x ${bZu ? '\\le' : '\\lt'} ${b}`;
const PUNKT_TIPP = 'Ausgefüllter Punkt: Die Grenze gehört dazu (\\(\\le, \\ge\\)). Leerer Punkt: Sie gehört nicht dazu (\\(\\lt, \\gt\\)).';
const KLAMMER_TIPP = 'Zeigt die eckige Klammer nach innen, gehört die Grenze dazu. Zeigt sie nach außen, gehört sie nicht dazu. Bei \\(\\infty\\) ist sie immer offen.';

const halbIntervall = (op, c, id = 'i') => auswahlSchritt({ id, titel: 'Als Intervall', frage: 'Wie schreibt man die Lösungsmenge als Intervall?', optionen: mischen(ALLE).map((o) => ({ id: o, text: `\\(${intervall(o, c)}\\)` })), soll: op, tipps: [KLAMMER_TIPP, 'Wohin geht die Menge: nach \\(-\\infty\\) oder nach \\(+\\infty\\)?'], loesung: `\\(\\mathbb{L} = ${intervall(op, c)}\\)` });
const anzahlSchritt = (a, aZu, b, bZu) => {
  const n = b - a - 1 + (aZu ? 1 : 0) + (bZu ? 1 : 0);
  return zahlSchritt({ id: 'n', titel: 'Ganze Zahlen', frage: 'Wie viele ganze Zahlen liegen in dieser Menge?', felder: [{ label: '\\text{Anzahl} =', soll: n }], tipps: ['Schreibe die ganzen Zahlen auf. Prüfe bei beiden Grenzen, ob sie dazugehören.'], loesung: `${n} ganze Zahlen` });
};
function segment() {
  const a = zufall(-5, 1), b = a + zufall(2, 5), aZu = Math.random() < 0.5, bZu = Math.random() < 0.5;
  return { a, b, aZu, bZu };
}
const ivWahl = ({ a, b, aZu, bZu }) => auswahlSchritt({ id: 'i', titel: 'Als Intervall', frage: 'Gib die Lösungsmenge als Intervall an.', optionen: mischen(vierfach(a, b)).map((o) => ({ id: o.id, text: `\\(${iv(a, o.p, b, o.q)}\\)` })), soll: `${+aZu}${+bZu}`, tipps: [KLAMMER_TIPP], loesung: `\\(\\mathbb{L} = ${iv(a, aZu, b, bZu)}\\)` });

function darstellen(stufe) {
  if (stufe === 'leicht') {
    const op = wahl(ALLE), c = zufall(-6, 6);
    return folge({ text: 'Stelle die Lösungsmenge dar.', tex: `x ${OP[op]} ${c}`, schritte: [bildWahl(op, c), halbIntervall(op, c)] });
  }
  const seg = segment(), { a, b, aZu, bZu } = seg;
  if (stufe === 'mittel') {
    return folge({ text: 'Stelle die Lösungsmenge dar.', tex: doppelTex(a, aZu, b, bZu), schritte: [
      auswahlSchritt({ id: 'b', titel: 'Am Zahlenstrahl', frage: 'Welches Bild passt?', optionen: mischen(vierfach(a, b)).map((o) => ({ id: o.id, text: strahl(a, o.p, b, o.q, (a + b) / 2, 'B') })), soll: `${+aZu}${+bZu}`, tipps: [PUNKT_TIPP], loesung: `Links ${aZu ? 'ausgefüllt' : 'leer'}, rechts ${bZu ? 'ausgefüllt' : 'leer'}.` }),
      ivWahl(seg),
    ] });
  }
  const links = aZu ? wahl([`mindestens \\(${a}\\)`, `nicht kleiner als \\(${a}\\)`]) : `größer als \\(${a}\\)`;
  const rechts = bZu ? wahl([`höchstens \\(${b}\\)`, `nicht größer als \\(${b}\\)`]) : `kleiner als \\(${b}\\)`;
  return folge({ text: `Gesucht sind alle Zahlen \\(x\\), die ${links} und zugleich ${rechts} sind.`, schritte: [
    auswahlSchritt({ id: 'u', titel: 'Als Ungleichung', frage: 'Welche Doppelungleichung beschreibt diese Zahlen?', optionen: mischen(vierfach(a, b)).map((o) => ({ id: o.id, text: `\\(${doppelTex(a, o.p, b, o.q)}\\)` })), soll: `${+aZu}${+bZu}`, tipps: ['„Mindestens“ und „höchstens“ schließen die Zahl mit ein.'], loesung: `\\(${doppelTex(a, aZu, b, bZu)}\\)` }),
    ivWahl(seg),
    anzahlSchritt(a, aZu, b, bZu),
  ] });
}

function ablesen(stufe) {
  if (stufe === 'leicht') {
    const op = wahl(ALLE), c = zufall(-5, 5);
    return folge({ text: `Der Zahlenstrahl zeigt eine Lösungsmenge. Der farbige Teil geht immer weiter.${bild(op, c)}`, schritte: [
      auswahlSchritt({ id: 'u', titel: 'Ungleichung ablesen', frage: 'Welche Ungleichung gehört dazu?', optionen: ALLE.map((o) => ({ id: o, text: `\\(x ${OP[o]} ${c}\\)` })), soll: op, tipps: [PUNKT_TIPP, 'Geht der farbige Teil nach links, sind die Zahlen kleiner als die Grenze.'], loesung: `\\(x ${OP[op]} ${c}\\)` }),
      halbIntervall(op, c),
    ] });
  }
  const seg = segment(), { a, b, aZu, bZu } = seg;
  const text = `Der Zahlenstrahl zeigt eine Lösungsmenge.${strahl(a, aZu, b, bZu, (a + b) / 2)}`;
  const u = auswahlSchritt({ id: 'u', titel: 'Ungleichung ablesen', frage: 'Welche Doppelungleichung gehört dazu?', optionen: mischen(vierfach(a, b)).map((o) => ({ id: o.id, text: `\\(${doppelTex(a, o.p, b, o.q)}\\)` })), soll: `${+aZu}${+bZu}`, tipps: [PUNKT_TIPP], loesung: `\\(${doppelTex(a, aZu, b, bZu)}\\)` });
  if (stufe === 'mittel') return folge({ text, schritte: [u, anzahlSchritt(a, aZu, b, bZu)] });
  const min = aZu ? a : a + 1, max = bZu ? b : b - 1;
  return folge({ text, schritte: [u, ivWahl(seg), zahlSchritt({ id: 'm', titel: 'Kleinste und größte ganze Zahl', frage: 'Welches ist die kleinste und welches die größte ganze Zahl der Menge?', felder: [{ label: '\\text{kleinste} =', soll: min }, { label: '\\text{größte} =', soll: max }], tipps: ['Eine Grenze mit leerem Punkt gehört nicht dazu.'], loesung: `kleinste: \\(${min}\\), größte: \\(${max}\\)` })] });
}

function loesen(stufe) {
  const x0 = zufall(-4, 4), op = wahl(ALLE), SP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  let tex, a, weg;
  if (stufe === 'leicht') {
    a = zufall(1, 4); const b = nichtNull(-8, 8);
    tex = `${fak(a)}x${vz(b)} ${OP[op]} ${a * x0 + b}`; weg = `Rechne \\(${vz(-b).trim()}\\)${a > 1 ? `, dann durch \\(${a}\\)` : ''}.`;
  } else if (stufe === 'mittel') {
    a = -zufall(2, 5); const b = nichtNull(-8, 8);
    tex = `${fak(a)}x${vz(b)} ${OP[op]} ${a * x0 + b}`; weg = `Erst \\(${vz(-b).trim()}\\), dann durch \\(${a}\\) teilen.`;
  } else {
    const k = -zufall(2, 4), m = nichtNull(-5, 5), p = nichtNull(1, 4);
    a = k - p; const d = k * (x0 + m) - p * x0;
    tex = `${k}(x${vz(m)}) ${OP[op]} ${fak(p)}x${d ? vz(d) : ''}`; weg = 'Erst die Klammer auflösen, dann alle \\(x\\)-Terme auf eine Seite bringen.';
  }
  const soll = a < 0 ? SP[op] : op;
  return folge({ text: 'Löse die Ungleichung und stelle die Lösung dar.', tex, schritte: [
    zahlSchritt({ id: 'g', titel: 'Grenze', frage: 'Löse wie eine Gleichung: Wo liegt die Grenze?', felder: [{ label: 'x_0 =', soll: x0 }], tipps: [weg], loesung: `\\(x_0 = ${x0}\\), also \\(x ${OP[soll]} ${x0}\\)` }),
    bildWahl(soll, x0),
    auswahlSchritt({ id: 'i', titel: 'Als Intervall', frage: 'Gib die Lösungsmenge als Intervall an.', optionen: mischen(ALLE).map((o) => ({ id: o, text: `\\(${intervall(o, x0)}\\)` })), soll, tipps: [a < 0 ? 'Beim Teilen durch eine negative Zahl dreht sich das Zeichen um.' : 'Beim Teilen durch eine positive Zahl bleibt das Zeichen.', KLAMMER_TIPP], loesung: `\\(\\mathbb{L} = ${intervall(soll, x0)}\\)` }),
  ] });
}

const ARTEN = { darstellen, ablesen, loesen };
export const arten = [
  { id: 'darstellen', titel: 'Lösung darstellen' },
  { id: 'ablesen', titel: 'Vom Zahlenstrahl ablesen' },
  { id: 'loesen', titel: 'Lösen und darstellen' },
];
export function neueAufgabe(stufe, art) {
  return (ARTEN[art] || ARTEN[wahl(Object.keys(ARTEN))])(stufe);
}
