// Trainer: Stellenwerte, Zehnerpotenzen und Runden
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Stellenwerte und Runden';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dez = (v) => String(+v.toPrecision(12)).replace('.', '{,}');
const NAMEN = { '-3': 'Tausendstel', '-2': 'Hundertstel', '-1': 'Zehntel', 0: 'Einer', 1: 'Zehner', 2: 'Hunderter', 3: 'Tausender' };

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    // Zahl mit 3 Vor- und 2 Nachkommastellen, eine Ziffer ungleich 0 unterstrichen
    let ziff;
    do { ziff = [zufall(1, 9), zufall(0, 9), zufall(0, 9), zufall(1, 9), zufall(1, 9)]; } while (new Set(ziff).size < 4);
    const pot = [2, 1, 0, -1, -2], i = wahl([0, 1, 2, 3, 4].filter((k) => ziff[k] !== 0));
    const text = ziff.map((z, k) => (k === i ? `\\underline{${z}}` : z)).map((z, k) => (k === 3 ? `{,}${z}` : z)).join('');
    const wert = ziff[i] * 10 ** pot[i];
    return folge({ text: 'Welchen Wert hat die unterstrichene Ziffer?', tex: text, schritte: [
      zahlSchritt({ id: 'w', titel: 'Wert der Ziffer', frage: 'Gib den Wert als Zahl an.', felder: [{ label: '\\text{Wert} =', soll: wert }], tipps: ['Stellen von links: Hunderter, Zehner, Einer, Komma, Zehntel, Hundertstel.'], loesung: `\\(${ziff[i]}\\) an der Stelle der ${NAMEN[pot[i]]}: \\(${dez(wert)}\\)` }),
      zahlSchritt({ id: 's', titel: 'Stellenwert-Zahl', frage: `Der Stellenwert ist \\(10^k\\). Wie groß ist \\(k\\)?`, felder: [{ label: 'k =', soll: pot[i] }], tipps: ['Einer: \\(10^0\\); Zehntel: \\(10^{-1}\\).'], loesung: `${NAMEN[pot[i]]} = \\(10^{${pot[i]}}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const z = wahl([4.5, 12.3, 0.07, 3.8, 56.2, 0.9, 7.25]), k = zufall(1, 3), mal = Math.random() < 0.5, f = 10 ** k;
    const e = mal ? z * f : z / f;
    return folge({ text: `Berechne \\(${dez(z)} ${mal ? '\\cdot' : ':'} ${String(f).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,')}\\).`, schritte: [
      zahlSchritt({ id: 's', titel: 'Kommaverschiebung', frage: `Um wie viele Stellen wandert das Komma nach ${mal ? 'rechts' : 'links'}?`, felder: [{ label: '\\text{Stellen} =', soll: k }], tipps: ['So viele Nullen wie der Faktor hat, so viele Stellen.'], loesung: `\\(${f}\\) hat ${k} Nullen → ${k} Stellen ${mal ? 'nach rechts' : 'nach links'}.` }),
      zahlSchritt({ id: 'e', titel: 'Ergebnis', frage: 'Wie lautet das Ergebnis?', felder: [{ label: '\\text{Ergebnis} =', soll: e }], tipps: ['Beim Multiplizieren wird die Zahl größer, beim Dividieren kleiner.'], loesung: `\\(${dez(e)}\\)` }),
    ] });
  }
  const N = zufall(10000, 999999) * 1 + zufall(0, 9), n = N / 10000, st = wahl([-1, -2, 0]);
  const D = 10 ** (4 + st), r = (Math.floor((N + D / 2) / D) * D) / 10000;
  const ds = String(N).padStart(5, '0'), L = ds.length - 4, ziffer = +ds[L - st];
  const name = st === 0 ? 'Einer' : st === -1 ? 'Zehntel' : 'Hundertstel';
  return folge({ text: `Runde \\(${dez(n)}\\) auf ${name}.`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Entscheidungsziffer', frage: 'Welche Ziffer entscheidet über das Auf- oder Abrunden (die Ziffer direkt hinter der Rundungsstelle)?', felder: [{ label: '\\text{Ziffer} =', soll: ziffer }], tipps: ['Die Ziffer rechts neben der Rundungsstelle.'], loesung: `Entscheidend ist die Ziffer ${ziffer}.` }),
    zahlSchritt({ id: 'r', titel: 'Gerundeter Wert', frage: 'Wie lautet die gerundete Zahl?', felder: [{ label: '\\text{gerundet} =', soll: +r.toFixed(2) }], tipps: ['0–4 abrunden, 5–9 aufrunden.'], loesung: `\\(${dez(n)} \\approx ${dez(+r.toFixed(2))}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'wert', titel: 'Wert einer Ziffer' },
  { id: 'komma', titel: 'Kommaverschiebung' },
  { id: 'runden', titel: 'Runden' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { wert: 'leicht', komma: 'mittel', runden: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
