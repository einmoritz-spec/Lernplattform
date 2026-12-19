// Trainer: Gleichungssysteme mit Parameter
import { zufall, wahl, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'LGS mit Parameter';
export const stufen = ['leicht', 'mittel', 'schwer'];
const system = (I, II) => `\\begin{aligned} \\text{I}:&\\ ${I} \\\\ \\text{II}:&\\ ${II} \\end{aligned}`;
const ART = [{ id: 'e', text: 'genau eine Lösung' }, { id: 'k', text: 'keine Lösung' }, { id: 'u', text: 'unendlich viele Lösungen' }];

const kf = (k) => (k === 1 ? '' : k === -1 ? '-' : k);
function neueAufgabeStufe(stufe) {
  const b = nichtNull(-4, 4), k = nichtNull(-3, 3), c = zufall(1, 7), t0 = k * b;
  if (stufe === 'leicht') {
    const art = wahl(['k', 'u']), e = art === 'u' ? k * c : k * c + nichtNull(-3, 3);
    return folge({ text: 'Für welchen Wert von \\(t\\) ist das System nicht eindeutig lösbar?', tex: system(`x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`, `${kf(k)}x + ty = ${e}`), schritte: [
      zahlSchritt({ id: 't', titel: 'Kritischer Parameter', frage: `Multipliziere I mit ${k} und subtrahiere von II: \\((t - ${k * b < 0 ? `(${k * b})` : k * b})\\,y = \\ldots\\). Für welches \\(t\\) fällt \\(y\\) weg?`, felder: [{ label: 't =', soll: t0 }], tipps: ['Der Faktor vor \\(y\\) muss 0 werden.'], loesung: `\\(t - ${k * b < 0 ? `(${k * b})` : k * b} = 0 \\Rightarrow t = ${t0}\\)` }),
      auswahlSchritt({ id: 'a', titel: 'Art der Lösung', frage: `Was gilt für \\(t = ${t0}\\)?`, optionen: ART, soll: art, tipps: ['Bleibt rechts \\(0\\), ist die Gleichung immer erfüllt; sonst entsteht ein Widerspruch.'], loesung: art === 'u' ? 'Es bleibt \\(0 = 0\\): unendlich viele Lösungen.' : `Es bleibt \\(0 = ${e - k * c}\\): Widerspruch, keine Lösung.` }),
    ] });
  }
  let t, y;
  do { t = zufall(-6, 7); } while (t === t0);
  y = nichtNull(-3, 4);
  const e = k * c + y * (t - t0), x = c - b * y;
  if (stufe === 'mittel') {
    return folge({ text: 'Löse das System für den angegebenen Wert von \\(t\\).', tex: system(`x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`, `${kf(k)}x + ${t < 0 ? `(${t})` : t}y = ${e}`), schritte: [
      zahlSchritt({ id: 'y', titel: 'y bestimmen', frage: `Multipliziere I mit ${k} und subtrahiere von II.`, felder: [{ label: 'y =', soll: y }], tipps: [`Es entsteht \\((${t} - ${k * b < 0 ? `(${k * b})` : k * b})\\,y = ${e} - ${k * c < 0 ? `(${k * c})` : k * c}\\)`], loesung: `\\(${t - t0}\\,y = ${e - k * c} \\Rightarrow y = ${y}\\)` }),
      zahlSchritt({ id: 'x', titel: 'x bestimmen', frage: 'Setze \\(y\\) in I ein.', felder: [{ label: 'x =', soll: x }], tipps: ['\\(x = c - b\\,y\\)'], loesung: `\\(x = ${c} - ${b < 0 ? `(${b})` : b} \\cdot ${y < 0 ? `(${y})` : y} = ${x}\\)` }),
    ] });
  }
  return folge({ text: `Für welchen Wert von \\(t\\) hat das System die Lösung mit \\(y = ${y}\\)?`, tex: system(`x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`, `${kf(k)}x + ty = ${e}`), schritte: [
    zahlSchritt({ id: 'x', titel: 'x bestimmen', frage: `Berechne \\(x\\) aus I mit \\(y = ${y}\\).`, felder: [{ label: 'x =', soll: x }], tipps: ['Nur I verwenden – hier kommt \\(t\\) nicht vor.'], loesung: `\\(x = ${c} - ${b < 0 ? `(${b})` : b} \\cdot ${y < 0 ? `(${y})` : y} = ${x}\\)` }),
    zahlSchritt({ id: 't', titel: 'Parameter bestimmen', frage: 'Setze \\(x\\) und \\(y\\) in II ein und löse nach \\(t\\).', felder: [{ label: 't =', soll: t }], tipps: [`\\(${k} \\cdot ${x < 0 ? `(${x})` : x} + t \\cdot ${y < 0 ? `(${y})` : y} = ${e}\\)`], loesung: `\\(${k * x} + ${y}t = ${e} \\Rightarrow t = ${t}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'kritisch', titel: 'Wann nicht eindeutig lösbar?' },
  { id: 'einsetzen', titel: 'Für einen Wert lösen' },
  { id: 'bestimmen', titel: 'Parameter bestimmen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { kritisch: 'leicht', einsetzen: 'mittel', bestimmen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
