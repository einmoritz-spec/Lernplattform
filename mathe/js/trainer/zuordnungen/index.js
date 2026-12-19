// Trainer: Proportionale und antiproportionale Zuordnungen
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zuordnungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const tabelle = (xs, ys, vx = 'x', vy = 'y') => `\\begin{array}{c|${'c'.repeat(xs.length)}} ${vx} & ${xs.join(' & ')} \\\\ \\hline ${vy} & ${ys.join(' & ')} \\end{array}`;
const ART = [{ id: 'p', text: 'proportional' }, { id: 'a', text: 'antiproportional' }];
const TEIL = [[24, [1, 2, 3, 4, 6, 8, 12]], [36, [1, 2, 3, 4, 6, 9, 12]], [48, [1, 2, 3, 4, 6, 8, 12, 16]], [60, [1, 2, 3, 4, 5, 6, 10, 12]]];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const k = zufall(2, 9), xs = [1, 2, 3, 5].map((x) => x * zufall(1, 2)).sort((a, b) => a - b);
    const uniq = [...new Set(xs)]; while (uniq.length < 4) uniq.push(uniq[uniq.length - 1] + 1);
    const ys = uniq.map((x) => k * x), neu = uniq[3] + zufall(2, 5);
    return folge({ text: 'Die Zuordnung ist proportional.', tex: tabelle(uniq, [ys[0], ys[1], '?', ys[3]]), schritte: [
      zahlSchritt({ id: 'k', titel: 'Proportionalitätsfaktor', frage: 'Wie groß ist der Quotient \\(y : x\\)?', felder: [{ label: 'k =', soll: k }], tipps: ['Teile einen y-Wert durch den zugehörigen x-Wert.'], loesung: `\\(${ys[0]} : ${uniq[0]} = ${k}\\)` }),
      zahlSchritt({ id: 'f', titel: 'Fehlender Wert', frage: `Welcher y-Wert gehört zu \\(x = ${uniq[2]}\\)?`, felder: [{ label: 'y =', soll: ys[2] }], tipps: ['\\(y = k \\cdot x\\)'], loesung: `\\(${k} \\cdot ${uniq[2]} = ${ys[2]}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Neuer Wert', frage: `Welcher y-Wert gehört zu \\(x = ${neu}\\)?`, felder: [{ label: 'y =', soll: k * neu }], tipps: ['Dieselbe Rechnung.'], loesung: `\\(${k} \\cdot ${neu} = ${k * neu}\\)` }),
    ] });
  }
  const [K, teiler] = wahl(TEIL), xs = mischen(teiler).slice(0, 4).sort((a, b) => a - b), ys = xs.map((x) => K / x);
  const frei = teiler.filter((t) => !xs.includes(t)), neu = wahl(frei.length ? frei : teiler);
  if (stufe === 'mittel') {
    return folge({ text: 'Die Zuordnung ist antiproportional.', tex: tabelle(xs, [ys[0], ys[1], '?', ys[3]]), schritte: [
      zahlSchritt({ id: 'k', titel: 'Produkt', frage: 'Wie groß ist das Produkt \\(x \\cdot y\\)?', felder: [{ label: 'k =', soll: K }], tipps: ['Multipliziere einen x-Wert mit seinem y-Wert.'], loesung: `\\(${xs[0]} \\cdot ${ys[0]} = ${K}\\)` }),
      zahlSchritt({ id: 'f', titel: 'Fehlender Wert', frage: `Welcher y-Wert gehört zu \\(x = ${xs[2]}\\)?`, felder: [{ label: 'y =', soll: ys[2] }], tipps: ['\\(y = k : x\\)'], loesung: `\\(${K} : ${xs[2]} = ${ys[2]}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Neuer Wert', frage: `Welcher y-Wert gehört zu \\(x = ${neu}\\)?`, felder: [{ label: 'y =', soll: K / neu }], tipps: ['Dieselbe Rechnung.'], loesung: `\\(${K} : ${neu} = ${K / neu}\\)` }),
    ] });
  }
  const prop = Math.random() < 0.5;
  const px = [1, 2, 3, 4].map((x) => x * zufall(1, 2)), kk = zufall(2, 8);
  const pxu = [...new Set(px)]; while (pxu.length < 4) pxu.push(pxu[pxu.length - 1] + 1);
  const X = prop ? pxu : xs, Y = prop ? pxu.map((x) => kk * x) : ys, k = prop ? kk : K;
  const nx = prop ? pxu[3] + zufall(1, 4) : neu;
  return folge({ text: 'Untersuche die Zuordnung.', tex: tabelle(X, Y), schritte: [
    auswahlSchritt({ id: 'a', titel: 'Art der Zuordnung', frage: 'Welche Art liegt vor?', optionen: ART, soll: prop ? 'p' : 'a', tipps: ['Verdoppelt sich x: verdoppelt sich y (proportional) oder halbiert sich y (antiproportional)?', 'Quotient \\(y:x\\) konstant oder Produkt \\(x\\cdot y\\) konstant?'], loesung: prop ? `\\(y : x = ${k}\\) bleibt gleich – proportional.` : `\\(x \\cdot y = ${k}\\) bleibt gleich – antiproportional.` }),
    zahlSchritt({ id: 'k', titel: 'Konstante', frage: prop ? 'Wie groß ist \\(y : x\\)?' : 'Wie groß ist \\(x \\cdot y\\)?', felder: [{ label: 'k =', soll: k }], tipps: ['Einen Spaltenwert der Tabelle verwenden.'], loesung: `\\(k = ${k}\\)` }),
    zahlSchritt({ id: 'y', titel: 'Neuer Wert', frage: `Welcher y-Wert gehört zu \\(x = ${nx}\\)?`, felder: [{ label: 'y =', soll: prop ? k * nx : k / nx }], tipps: [prop ? '\\(y = k \\cdot x\\)' : '\\(y = k : x\\)'], loesung: prop ? `\\(${k} \\cdot ${nx} = ${k * nx}\\)` : `\\(${k} : ${nx} = ${k / nx}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'proportional', titel: 'Proportional' },
  { id: 'antiproportional', titel: 'Antiproportional' },
  { id: 'erkennen', titel: 'Art erkennen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { proportional: 'leicht', antiproportional: 'mittel', erkennen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
