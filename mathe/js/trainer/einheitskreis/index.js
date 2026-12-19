// Trainer: Einheitskreis und Bogenmaß – Umrechnen, exakte Werte von Sinus und Kosinus, Gleichungen \sin x = c

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { auf, strecke, BLAU, ROT, GRUEN, GRAU, DUNKEL, rad } from '../kreis/skizze.js';
import { kreisAufgabe } from '../kreis/aufbau.js';

export const titel = 'Einheitskreis und Bogenmaß';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const bogen = (g) => { const d = ggt(g, 180), p = g / d, q = 180 / d; return p === 0 ? '0' : q === 1 ? (p === 1 ? '\\pi' : `${p}\\pi`) : `\\frac{${p === 1 ? '' : p}\\pi}{${q}}`; };
const WINKEL = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];

// exakte Werte
const WERTE = { '-1': '-1', '-0.866': '-\\frac{\\sqrt{3}}{2}', '-0.707': '-\\frac{\\sqrt{2}}{2}', '-0.5': '-\\frac{1}{2}', '0': '0', '0.5': '\\frac{1}{2}', '0.707': '\\frac{\\sqrt{2}}{2}', '0.866': '\\frac{\\sqrt{3}}{2}', '1': '1' };
const schluessel = (v) => String(+v.toFixed(3) === 0 ? 0 : +v.toFixed(3));
const wertTex = (v) => WERTE[schluessel(v)];
const OPT = Object.entries(WERTE).map(([id, t]) => ({ id, text: `\\(${t}\\)` }));
const cosG = (g) => Math.cos(rad(g)), sinG = (g) => Math.sin(rad(g));

function umrechnen(stufe) {
  const g = wahl(stufe === 'leicht' ? WINKEL.filter((x) => [30, 45, 60, 90, 120, 180, 270, 360].includes(x)) : WINKEL);
  const opts = (richtig, f) => mischen([richtig, ...mischen(WINKEL.filter((x) => x !== richtig)).slice(0, 3)]).map((x) => ({ id: String(x), text: `\\(${f(x)}\\)` }));
  const sch = [
    auswahlSchritt({ id: 'b', titel: 'Bogenmaß', frage: `Gib \\(${g}^\\circ\\) im Bogenmaß an.`, optionen: opts(g, bogen), soll: String(g), tipps: ['\\(180^\\circ \;\\hat{=}\; \\pi\\). Also \\(x = \\frac{\\text{Grad}}{180^\\circ} \\cdot \\pi\\).'], loesung: `\\(${g}^\\circ = \\frac{${g}}{180}\\pi = ${bogen(g)}\\)` }),
  ];
  const h = wahl(WINKEL.filter((x) => x !== g));
  sch.push(auswahlSchritt({ id: 'g', titel: 'Gradmaß', frage: `Gib \\(${bogen(h)}\\) im Gradmaß an.`, optionen: mischen([h, ...mischen(WINKEL.filter((x) => x !== h)).slice(0, 3)]).map((x) => ({ id: String(x), text: `\\(${x}^\\circ\\)` })), soll: String(h), tipps: ['\\(\\pi \;\\hat{=}\; 180^\\circ\\): für \\(\\pi\\) die Zahl \\(180^\\circ\\) einsetzen.'], loesung: `\\(${bogen(h)} = ${h}^\\circ\\)` }));
  return folge({ text: 'Rechne zwischen Gradmaß und Bogenmaß um.', tex: null, schritte: sch });
}

function kreisBild(g, gesucht) {
  const R = 4, P = auf(R, g), fuss = [P[0], 0];
  const achsen = [strecke([-R - 0.6, 0], [R + 0.6, 0], GRAU, 1.2), strecke([0, -R - 0.6], [0, R + 0.6], GRAU, 1.2)];
  return kreisAufgabe({
    text: gesucht, tex: `\\varphi = ${g}^\\circ,\\quad x = ${bogen(g)}`, R,
    punkte: [['P', P, [P[0] >= 0 ? 0.5 : -0.5, P[1] >= 0 ? 0.4 : -0.4]]],
    linien: [...achsen, strecke([0, 0], P, DUNKEL, 2), strecke(fuss, P, BLAU, 3), strecke([0, 0], fuss, ROT, 3)],
    winkelListe: [{ S: [0, 0], P: [R, 0], Q: P, sym: 'φ', wert: g, text: `${g}°`, abstand: 0.7 }], schritte: [], ansicht: { x: 2 * R + 3.4, y: 2 * R + 2.6 },
  });
}

function exakt() {
  const g = wahl(WINKEL.filter((x) => x < 360));
  const c = cosG(g), s = sinG(g);
  const a = kreisBild(g, 'Der Punkt \\(P\\) liegt auf dem Einheitskreis (Radius 1).');
  const st = [
    auswahlSchritt({ id: 'c', titel: 'Kosinus', frage: 'Wie groß ist \\(\\cos\\varphi\\) (x-Koordinate von \\(P\\), rote Strecke)?', optionen: OPT, soll: schluessel(c), tipps: ['Zurückführen auf \\(30^\\circ, 45^\\circ, 60^\\circ\\) im ersten Quadranten, dann das Vorzeichen nach dem Quadranten wählen: rechts positiv, links negativ.'], loesung: `\\(\\cos ${g}^\\circ = ${wertTex(c)}\\)` }),
    auswahlSchritt({ id: 's', titel: 'Sinus', frage: 'Wie groß ist \\(\\sin\\varphi\\) (y-Koordinate von \\(P\\), blaue Strecke)?', optionen: OPT, soll: schluessel(s), tipps: ['Oben positiv, unten negativ.'], loesung: `\\(\\sin ${g}^\\circ = ${wertTex(s)}\\)` }),
  ];
  const b = folge({ text: a.text, tex: a.tex, grafik: a.grafik, schritte: st });
  b.nachSchritt = undefined; return b;
}

function gleichung() {
  const f = wahl(['sin', 'cos']);
  const kand = WINKEL.filter((x) => x < 360 && (f === 'sin' ? ![90, 270].includes(x) : ![0, 180, 360].includes(x)));
  const b = wahl(kand), wert = f === 'sin' ? sinG(b) : cosG(b);
  const andere = f === 'sin' ? (((180 - b) % 360) + 360) % 360 : 360 - b;
  const [x1, x2] = [b, andere].sort((p, q) => p - q);
  return folge({
    text: `Löse im Intervall \\([0^\\circ;\\,360^\\circ)\\).`, tex: `\\${f}\\,x = ${wertTex(wert)}`,
    schritte: [
      zahlSchritt({ id: 'x', titel: 'Beide Lösungen', frage: 'Gib beide Lösungen in Grad an (kleinere zuerst).', felder: [{ label: 'x_1 =', soll: x1, nach: '^\\circ' }, { label: 'x_2 =', soll: x2, nach: '^\\circ' }], tol: 0.05,
        tipps: [f === 'sin' ? 'Sinus: zwei Winkel mit gleicher Höhe – \\(x\\) und \\(180^\\circ - x\\).' : 'Kosinus: zwei Winkel mit gleicher x-Koordinate – \\(x\\) und \\(360^\\circ - x\\).', 'Erst den Winkel im ersten Quadranten finden, dann am Einheitskreis spiegeln.'], loesung: `\\(x_1 = ${x1}^\\circ,\\ x_2 = ${x2}^\\circ\\)` }),
      auswahlSchritt({ id: 'b', titel: 'Bogenmaß', frage: `Gib die größere Lösung \\(${x2}^\\circ\\) im Bogenmaß an.`, optionen: mischen([x2, ...mischen(WINKEL.filter((x) => x !== x2)).slice(0, 3)]).map((x) => ({ id: String(x), text: `\\(${bogen(x)}\\)` })), soll: String(x2), tipps: ['\\(x = \\frac{\\text{Grad}}{180^\\circ} \\cdot \\pi\\)'], loesung: `\\(${x2}^\\circ = ${bogen(x2)}\\)` }),
    ],
  });
}

export const arten = [
  { id: 'umrechnen', titel: 'Gradmaß und Bogenmaß' },
  { id: 'exakt', titel: 'Exakte Sinus- und Kosinuswerte' },
  { id: 'gleichung', titel: 'Beide Lösungen am Kreis' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['umrechnen', 'exakt', 'gleichung']);
  if (art === 'umrechnen') return umrechnen(stufe === 'leicht' ? 'leicht' : 'mittel');
  if (art === 'exakt') return exakt();
  if (art === 'gleichung') return gleichung();
  if (stufe === 'leicht') return umrechnen('leicht');
  if (stufe === 'mittel') return wahl([exakt, exakt, () => umrechnen('mittel')])();
  return wahl([gleichung, exakt])();
}
