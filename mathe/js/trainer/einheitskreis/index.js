// Trainer: Einheitskreis und Bogenmaß – Umrechnen, exakte Werte von Sinus und Kosinus, Gleichungen \sin x = c

import { wahl, mischen, zahlWert } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { auf, strecke, BLAU, ROT, GRUEN, GRAU, DUNKEL, rad } from '../kreis/skizze.js';
import { kreisAufgabe } from '../kreis/aufbau.js';

export const titel = 'Einheitskreis und Bogenmaß';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const bogen = (g) => { if (g < 0) return `-${bogen(-g)}`; const d = ggt(g, 180), p = g / d, q = 180 / d; return p === 0 ? '0' : q === 1 ? (p === 1 ? '\\pi' : `${p}\\pi`) : `\\frac{${p === 1 ? '' : p}\\pi}{${q}}`; };
const WINKEL = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];

// exakte Werte
const WERTE = { '-1': '-1', '-0.866': '-\\frac{\\sqrt{3}}{2}', '-0.707': '-\\frac{\\sqrt{2}}{2}', '-0.5': '-\\frac{1}{2}', '0': '0', '0.5': '\\frac{1}{2}', '0.707': '\\frac{\\sqrt{2}}{2}', '0.866': '\\frac{\\sqrt{3}}{2}', '1': '1' };
const schluessel = (v) => String(+v.toFixed(3) === 0 ? 0 : +v.toFixed(3));
const wertTex = (v) => WERTE[schluessel(v)];
const OPT = Object.entries(WERTE).map(([id, t]) => ({ id, text: `\\(${t}\\)` }));
const cosG = (g) => Math.cos(rad(g)), sinG = (g) => Math.sin(rad(g));

const RUND = [30, 45, 60, 90, 120, 180, 270, 360];
const auswahl3 = (richtig, liste) => mischen([richtig, ...mischen(liste.filter((x) => x !== richtig)).slice(0, 3)]);
const RECHNEN = '\\(180^\\circ \\;\\hat{=}\\; \\pi\\). Also \\(x = \\frac{\\text{Grad}}{180^\\circ} \\cdot \\pi\\).';

// Schritte beim Umrechnen: ankreuzen oder selbst eintippen
const zuBogenWahl = (g, id = 'b') => auswahlSchritt({ id, titel: 'Bogenmaß', frage: `Gib \\(${g}^\\circ\\) im Bogenmaß an.`, optionen: auswahl3(g, WINKEL).map((x) => ({ id: String(x), text: `\\(${bogen(x)}\\)` })), soll: String(g), tipps: [RECHNEN, 'Kürze den Bruch mit 180 so weit wie möglich.'], loesung: `\\(${g}^\\circ = \\frac{${g}}{180}\\pi = ${bogen(g)}\\)` });
const zuGradWahl = (h) => auswahlSchritt({ id: 'g', titel: 'Gradmaß', frage: `Gib \\(${bogen(h)}\\) im Gradmaß an.`, optionen: auswahl3(h, WINKEL).map((x) => ({ id: String(x), text: `\\(${x}^\\circ\\)` })), soll: String(h), tipps: ['\\(\\pi \\;\\hat{=}\\; 180^\\circ\\): für \\(\\pi\\) die Zahl \\(180^\\circ\\) einsetzen.', 'Dann den Bruch ausrechnen.'], loesung: `\\(${bogen(h)} = ${h}^\\circ\\)` });
function zuBogenEingabe(g, id, titel = 'Bogenmaß') {
  const d = ggt(Math.abs(g), 180), p = g / d, q = 180 / d, bruch = q === 1 ? `${p}` : `${p}/${q}`;
  const l = `\\(${g}^\\circ = \\frac{${g}}{180}\\pi = ${bogen(g)}\\)`;
  return {
    id, titel, _soll: [g / 180], frage: `Gib \\(${g}^\\circ\\) im Bogenmaß an, als Vielfaches von \\(\\pi\\). Ein Bruch wie 5/6 ist erlaubt.`,
    eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =', nach: '\\cdot \\pi', vorschau: false }] },
    _antwort: { x: bruch },
    pruefe: (w) => {
      const v = zahlWert(w.x);
      if (Math.abs(v - g / 180) < 0.002) return { ok: true };
      if (Math.abs(v - (g / 180) * Math.PI) < 0.01) return { ok: false, hinweis: 'Lass \\(\\pi\\) weg: Es steht schon hinter dem Feld.' };
      return { ok: false, hinweis: 'Teile die Gradzahl durch 180 und kürze.' };
    },
    tipps: [RECHNEN, `Kürze \\(\\frac{${g}}{180}\\).`], loesung: l, loesungWert: { x: bruch }, zusammenfassung: () => l,
  };
}
const zuGradEingabe = (g, id) => zahlSchritt({ id, titel: 'Gradmaß', frage: `Gib \\(${bogen(g)}\\) im Gradmaß an.`, felder: [{ label: '\\varphi =', soll: g, nach: '^\\circ' }], tol: 0.05, tipps: ['Ersetze \\(\\pi\\) durch \\(180^\\circ\\).', 'Dann den Bruch ausrechnen.'], loesung: `\\(${bogen(g)} = ${g}^\\circ\\)` });

function umrechnen(stufe) {
  const text = 'Rechne zwischen Gradmaß und Bogenmaß um.';
  if (stufe === 'leicht') {
    const g = wahl(RUND);
    return folge({ text, schritte: [zuBogenWahl(g), zuGradWahl(wahl(RUND.filter((x) => x !== g)))] });
  }
  if (stufe === 'mittel') {
    const g = wahl(WINKEL);
    return folge({ text, schritte: [zuBogenEingabe(g, 'b'), zuGradEingabe(wahl(WINKEL.filter((x) => x !== g)), 'g')] });
  }
  // schwer: unübliche und negative Winkel, dazu der gleichwertige Winkel in [0°; 360°)
  const g = wahl([15, 20, 36, 40, 72, 75, 105, 108, 144, 165, 195, 200, 252, 288, 345]);
  const h = wahl([390, 405, 420, 480, 540, 585, 630, 690, 765, -30, -45, -60, -90, -120, -135, -210, -270, -315]);
  const r = ((h % 360) + 360) % 360;
  return folge({ text, schritte: [
    zuBogenEingabe(g, 'b'), zuGradEingabe(h, 'g'),
    zahlSchritt({ id: 'r', titel: 'Gleiche Lage am Kreis', frage: `Welcher Winkel zwischen \\(0^\\circ\\) und \\(360^\\circ\\) führt zum selben Punkt wie \\(${h}^\\circ\\)?`, felder: [{ label: '\\varphi =', soll: r, nach: '^\\circ' }], tol: 0.05, tipps: ['Eine volle Umdrehung sind \\(360^\\circ\\).', h < 0 ? 'Addiere \\(360^\\circ\\), bis der Wert positiv ist.' : 'Subtrahiere \\(360^\\circ\\), bis der Wert unter \\(360^\\circ\\) liegt.'], loesung: `\\(${h}^\\circ ${h < 0 ? '+' : '-'} ${Math.abs(r - h) === 360 ? '' : `${Math.abs(r - h) / 360} \\cdot `}360^\\circ = ${r}^\\circ\\)` }),
  ] });
}

function kreisBild(g, gesucht, tex, mitPunkt = true) {
  const R = 4, P = auf(R, g), fuss = [P[0], 0];
  const achsen = [strecke([-R - 0.6, 0], [R + 0.6, 0], GRAU, 1.2), strecke([0, -R - 0.6], [0, R + 0.6], GRAU, 1.2)];
  return kreisAufgabe({
    text: gesucht, tex, R,
    punkte: mitPunkt ? [['P', P, [P[0] >= 0 ? 0.5 : -0.5, P[1] >= 0 ? 0.4 : -0.4]]] : [],
    linien: mitPunkt ? [...achsen, strecke([0, 0], P, DUNKEL, 2), strecke(fuss, P, BLAU, 3), strecke([0, 0], fuss, ROT, 3)] : achsen,
    winkelListe: mitPunkt ? [{ S: [0, 0], P: [R, 0], Q: P, sym: 'φ', wert: g, text: `${g}°`, abstand: 0.7 }] : [], schritte: [], ansicht: { x: 2 * R + 3.4, y: 2 * R + 2.6 },
  });
}

const vorzeichen = (v, wo) => (Math.abs(v) < 1e-9 ? 'Der Punkt liegt genau auf einer Achse.' : `Der Punkt liegt ${wo === 'x' ? (v > 0 ? 'rechts der y-Achse' : 'links der y-Achse') : v > 0 ? 'oberhalb der x-Achse' : 'unterhalb der x-Achse'}, also ist der Wert ${v > 0 ? 'positiv' : 'negativ'}.`);
const wertSchritte = (g) => {
  const c = cosG(g), s = sinG(g);
  return [
    auswahlSchritt({ id: 'c', titel: 'Kosinus', frage: `Wie groß ist \\(\\cos ${g}^\\circ\\) (x-Koordinate von \\(P\\), rote Strecke)?`, optionen: OPT, soll: schluessel(c), tipps: ['Führe den Winkel auf \\(30^\\circ, 45^\\circ, 60^\\circ\\) im ersten Quadranten zurück.', vorzeichen(c, 'x')], loesung: `\\(\\cos ${g}^\\circ = ${wertTex(c)}\\)` }),
    auswahlSchritt({ id: 's', titel: 'Sinus', frage: `Wie groß ist \\(\\sin ${g}^\\circ\\) (y-Koordinate von \\(P\\), blaue Strecke)?`, optionen: OPT, soll: schluessel(s), tipps: ['Der Sinus ist die Höhe des Punktes.', vorzeichen(s, 'y')], loesung: `\\(\\sin ${g}^\\circ = ${wertTex(s)}\\)` }),
  ];
};
function exakt(stufe) {
  if (stufe === 'schwer') {
    const g = wahl(WINKEL.filter((x) => x < 360)), h = g + wahl([-360, 360, 720]);
    const tex = `\\varphi = ${bogen(h)}`, text = 'Bestimme die exakten Werte für einen Winkel im Bogenmaß.';
    const leer = kreisBild(g, text, tex, false), voll = kreisBild(g, text, tex);
    const a = folge({ text, tex, grafik: leer.grafik, schritte: [
      zahlSchritt({ id: 'r', titel: 'Gleiche Lage am Kreis', frage: 'Welcher Winkel zwischen \\(0^\\circ\\) und \\(360^\\circ\\) führt zum selben Punkt?', felder: [{ label: '\\varphi_0 =', soll: g, nach: '^\\circ' }], tol: 0.05, tipps: ['Rechne zuerst ins Gradmaß um: \\(\\pi\\) durch \\(180^\\circ\\) ersetzen.', 'Dann \\(360^\\circ\\) addieren oder subtrahieren, bis der Wert passt.'], loesung: `\\(${bogen(h)} = ${h}^\\circ\\), gleiche Lage wie \\(${g}^\\circ\\)` }),
      ...wertSchritte(g),
    ] });
    a.nachSchritt = (sid) => { if (sid !== 'r') return null; const gr = voll.grafik; return { polygone: gr.polygone, boegen: gr.boegen, texte: gr.texte, punkte: gr.punkte }; };
    return a;
  }
  const g = wahl(stufe === 'leicht' ? [30, 45, 60, 90, 180, 270, 360] : WINKEL.filter((x) => x > 90 && x < 360));
  const a = kreisBild(g, 'Der Punkt \\(P\\) liegt auf dem Einheitskreis (Radius 1).', `\\varphi = ${g}^\\circ,\\quad x = ${bogen(g)}`);
  const b = folge({ text: a.text, tex: a.tex, grafik: a.grafik, schritte: wertSchritte(g) });
  return b;
}

const beide = (x1, x2, tipps, loesung, tol = 0.05, frage = 'Gib beide Lösungen in Grad an (kleinere zuerst).') => zahlSchritt({ id: 'x', titel: 'Beide Lösungen', frage, felder: [{ label: 'x_1 =', soll: x1, nach: '^\\circ' }, { label: 'x_2 =', soll: x2, nach: '^\\circ' }], tol, tipps, loesung });
const SPIEGEL = { sin: 'Sinus: zwei Winkel mit gleicher Höhe, gespiegelt an der y-Achse. Also \\(x\\) und \\(180^\\circ - x\\).', cos: 'Kosinus: zwei Winkel mit gleicher x-Koordinate, gespiegelt an der x-Achse. Also \\(x\\) und \\(360^\\circ - x\\).' };
function gleichung(stufe) {
  const f = wahl(['sin', 'cos']), text = 'Löse im Intervall \\([0^\\circ;\\,360^\\circ)\\).';
  if (stufe === 'schwer') {
    // Wert ohne Tabelle, erst umstellen
    const k = wahl([2, 4, 5]), m = wahl([1, 2, 3, 4].filter((v) => v < k && ggt(v, k) === 1 && v / k !== 0.5)) ?? 1, sg = wahl([1, -1]), v = (sg * m) / k;
    const haupt = (Math.asin(v) * 180) / Math.PI, hc = (Math.acos(v) * 180) / Math.PI;
    const roh = f === 'sin' ? [(haupt + 360) % 360, (180 - haupt + 360) % 360] : [hc, 360 - hc];
    const [x1, x2] = roh.sort((p, q) => p - q), r1 = (z) => Math.round(z * 10) / 10, dz = (z) => String(z).replace('.', '{,}');
    return folge({ text, tex: `${k} \\cdot \\${f}\\,x ${sg > 0 ? '-' : '+'} ${m} = 0`, schritte: [
      zahlSchritt({ id: 'w', titel: 'Umstellen', frage: `Stelle nach \\(\\${f}\\,x\\) um.`, felder: [{ label: `\\${f}\\,x =`, soll: v }], tipps: [`Erst ${sg > 0 ? 'addieren' : 'subtrahieren'}, dann durch ${k} teilen.`], loesung: `\\(\\${f}\\,x = ${sg < 0 ? '-' : ''}\\frac{${m}}{${k}}\\)` }),
      beide(r1(x1), r1(x2), ['Berechne mit dem Rechner einen Winkel (DEG). Liegt er unter \\(0^\\circ\\), addiere \\(360^\\circ\\).', SPIEGEL[f]], `\\(x_1 \\approx ${dz(r1(x1))}^\\circ,\\ x_2 \\approx ${dz(r1(x2))}^\\circ\\)`, 0.11, 'Gib beide Lösungen in Grad an (kleinere zuerst). Runde auf eine Nachkommastelle.'),
    ] });
  }
  const kand = stufe === 'leicht'
    ? [30, 45, 60, 120, 135, 150].filter((x) => (f === 'sin' ? x <= 90 : true))
    : WINKEL.filter((x) => x < 360 && (f === 'sin' ? ![90, 180, 270].includes(x) : ![180].includes(x)));
  const b = wahl(kand), wert = f === 'sin' ? sinG(b) : cosG(b);
  const andere = f === 'sin' ? (((180 - b) % 360) + 360) % 360 : 360 - b;
  const [x1, x2] = [b, andere].sort((p, q) => p - q);
  const loese = beide(x1, x2, [SPIEGEL[f], 'Erst den Winkel im ersten Quadranten finden, dann am Einheitskreis spiegeln.'], `\\(x_1 = ${x1}^\\circ,\\ x_2 = ${x2}^\\circ\\)`);
  const zweite = stufe === 'leicht'
    ? auswahlSchritt({ id: 'q', titel: 'Vorüberlegung', frage: `Für welche Winkel zwischen \\(0^\\circ\\) und \\(360^\\circ\\) hat \\(\\${f}\\) dieses Vorzeichen?`, optionen: [{ id: 'o', text: 'oben (1. und 2. Quadrant)' }, { id: 'u', text: 'unten (3. und 4. Quadrant)' }, { id: 'r', text: 'rechts (1. und 4. Quadrant)' }, { id: 'l', text: 'links (2. und 3. Quadrant)' }], soll: f === 'sin' ? (wert > 0 ? 'o' : 'u') : wert > 0 ? 'r' : 'l', tipps: [f === 'sin' ? 'Der Sinus ist die Höhe: positiv oben.' : 'Der Kosinus ist die x-Koordinate: positiv rechts.'], loesung: f === 'sin' ? 'Sinus positiv: oben' : wert > 0 ? 'Kosinus positiv: rechts' : 'Kosinus negativ: links' })
    : zuBogenWahl(x2);
  return folge({ text, tex: `\\${f}\\,x = ${wertTex(wert)}`, schritte: stufe === 'leicht' ? [zweite, loese] : [loese, zweite] });
}

const BAU = { umrechnen, exakt, gleichung };
export const arten = [
  { id: 'umrechnen', titel: 'Gradmaß und Bogenmaß' },
  { id: 'exakt', titel: 'Exakte Sinus- und Kosinuswerte' },
  { id: 'gleichung', titel: 'Beide Lösungen am Kreis' },
];
const OHNE_ART = { leicht: [umrechnen, exakt], mittel: [umrechnen, exakt, gleichung], schwer: [exakt, gleichung] };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(BAU));
  return (BAU[art] ?? wahl(OHNE_ART[stufe]))(stufe);
}
