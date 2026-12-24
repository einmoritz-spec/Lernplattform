// Trainer: Pyramidenstumpf – Volumen, Ergänzungspyramide, Oberfläche
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { stumpf } from '../koerper-skizzen.js';
import { nt, nk, glatt } from '../koerper/teil.js';

export const titel = 'Pyramidenstumpf';
export const stufen = ['leicht', 'mittel', 'schwer'];
// (waagrechter Versatz, Höhe, Seitenflächenhöhe)
const DREIECKE = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]];
const KLEIN = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]];
const EINHEITEN = ['cm', 'dm', 'm'];

const bild = (a, b, h, u, x = {}) => stumpf({ a, b, h, ta: `a = ${nk(a)} ${u}`, tb: `b = ${nk(b)} ${u}`, th: `h = ${nk(h)} ${u}`, label: 'Pyramidenstumpf mit quadratischer Grund- und Deckfläche', ...x });
const hinweis = (v) => (glatt(v) ? '' : ' Runde auf zwei Nachkommastellen.');
const zahl = (v) => `${glatt(v) ? '=' : '\\approx'} ${nt(v)}`;
const feld = (label, soll) => ({ label, soll });
const Z = (id, titelText, frage, felder, tipps, loesung, falsch = []) => zahlSchritt({ id, titel: titelText, frage, felder, tipps, loesung, falsch: falsch.map(([w, h]) => ({ werte: [w], hinweis: h })) });

// ---------- Volumen ----------
function volumen(stufe) {
  const u = wahl(EINHEITEN);
  const b = zufall(2, 6), a = b + zufall(1, 5), h = 3 * zufall(1, 4);
  const A1 = a * a, A2 = b * b, v = (h / 3) * (A1 + a * b + A2);
  const formel = 'V = \\frac{h}{3}\\left(A_1 + \\sqrt{A_1 A_2} + A_2\\right)';
  const vFalsch = [[(h / 2) * (A1 + A2), 'Die Flächen einfach zu mitteln reicht nicht. Nutze die Formel mit \\(\\sqrt{A_1 A_2}\\).'], [h * (A1 + a * b + A2), 'Vergiss nicht, durch 3 zu teilen.']];
  if (stufe === 'leicht') {
    return folge({ text: `Ein Pyramidenstumpf hat die Grundfläche \\(A_1 = ${A1}\\) ${u}², die Deckfläche \\(A_2 = ${A2}\\) ${u}² und die Höhe \\(h = ${h}\\) ${u}.${bild(a, b, h, u, { ta: 'A₁', tb: 'A₂' })}`, tex: formel, schritte: [
      Z('w', 'Mittlere Fläche', `Berechne \\(\\sqrt{A_1 \\cdot A_2}\\) (in ${u}²).`, [feld('\\sqrt{A_1 A_2} =', a * b)], ['Multipliziere zuerst \\(A_1\\) mit \\(A_2\\).', 'Oder ziehe die Wurzel aus jeder Fläche einzeln und multipliziere.'], `\\(\\sqrt{${A1} \\cdot ${A2}} = ${a} \\cdot ${b} = ${a * b}\\)`, [[(A1 + A2) / 2, 'Gesucht ist die Wurzel aus dem Produkt, nicht der Mittelwert.']]),
      Z('v', 'Volumen', `Berechne das Volumen (in ${u}³).`, [feld('V =', v)], ['Setze die drei Flächen in die Formel ein.', `\\(V = \\frac{${h}}{3}(${A1} + ${a * b} + ${A2})\\)`], `\\(V = \\frac{${h}}{3} \\cdot (${A1} + ${a * b} + ${A2}) = ${nt(v)}\\ \\text{${u}}^3\\)`, vFalsch),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `Ein Pyramidenstumpf hat quadratische Grundflächen mit den Seiten \\(a = ${a}\\) und \\(b = ${b}\\) (in ${u}) und die Höhe \\(h = ${h}\\) ${u}.${bild(a, b, h, u)}`, tex: formel, schritte: [
      Z('a', 'Grund- und Deckfläche', `Berechne beide Flächen (in ${u}²).`, [feld('A_1 =', A1), feld('A_2 =', A2)], ['Es sind Quadrate: Seite mal Seite.'], `\\(A_1 = ${a}^2 = ${A1}\\), \\(A_2 = ${b}^2 = ${A2}\\)`),
      Z('v', 'Volumen', `Berechne das Volumen (in ${u}³).`, [feld('V =', v)], ['Du brauchst noch \\(\\sqrt{A_1 A_2}\\). Bei Quadraten ist das \\(a \\cdot b\\).', `\\(V = \\frac{${h}}{3}(${A1} + ${a * b} + ${A2})\\)`], `\\(V = \\frac{${h}}{3} \\cdot (${A1} + ${a * b} + ${A2}) = ${nt(v)}\\ \\text{${u}}^3\\)`, vFalsch),
    ] });
  }
  // schwer: Füllmenge und rückwärts die Höhe
  const s = a * a + a * b + b * b, hh = 3 * zufall(2, 6), liter = (hh * s) / 3 / 1000;
  const A = 10 * a, Bb = 10 * b, H = 10 * hh, voll = (H / 3) * (A * A + A * Bb + Bb * Bb) / 1000, V2 = wahl([0.5, 0.25, 0.75]) * voll;
  const h2 = (3 * V2 * 1000) / (A * A + A * Bb + Bb * Bb);
  return folge({ text: `Ein Blumenkübel ist ein Pyramidenstumpf: oben ${A} cm, unten ${Bb} cm Seitenlänge (quadratisch), ${H} cm hoch.${stumpf({ a: A, b: Bb, h: H, ta: `${A} cm`, tb: `${Bb} cm`, th: `${H} cm`, label: 'Blumenkübel als Pyramidenstumpf (mit der großen Fläche unten gezeichnet)' })}Ein zweiter Kübel hat dieselben Grundflächen, soll aber nur ${nk(V2)} Liter fassen.`, tex: null, schritte: [
    Z('v', 'Fassungsvermögen', `Wie viele Liter fasst der erste Kübel (1 l = 1000 cm³)?${hinweis(voll)}`, [feld(`V ${glatt(voll) ? '=' : '\\approx'}`, voll)], ['Berechne zuerst \\(A_1\\), \\(A_2\\) und \\(\\sqrt{A_1 A_2}\\).', `\\(V = \\frac{${H}}{3}(${A * A} + ${A * Bb} + ${Bb * Bb})\\) in cm³, dann durch 1000.`], `\\(V = \\frac{${H}}{3} \\cdot ${nt(A * A + A * Bb + Bb * Bb)} ${zahl(voll * 1000)}\\text{ cm}^3 ${zahl(voll)}\\text{ l}\\)`),
    Z('h', 'Höhe gesucht', `Wie hoch muss der zweite Kübel sein (in cm)?${hinweis(h2)}`, [feld(`h_2 ${glatt(h2) ? '=' : '\\approx'}`, h2)], ['Stelle die Volumenformel nach \\(h\\) um. Rechne in cm³.', '\\(h = \\frac{3V}{A_1 + \\sqrt{A_1 A_2} + A_2}\\)'], `\\(h_2 = \\frac{3 \\cdot ${nt(V2 * 1000)}}{${nt(A * A + A * Bb + Bb * Bb)}} ${zahl(h2)}\\text{ cm}\\)`, [[h2 / 3, 'Beim Umstellen wird mit 3 multipliziert.']]),
  ] });
}

// ---------- Ergänzung zur Pyramide ----------
function spitze(stufe) {
  const u = wahl(EINHEITEN);
  let a, b, h;
  if (stufe === 'leicht') { b = zufall(2, 6); a = 2 * b; h = zufall(2, 9); }
  else { const d = zufall(1, 3); b = zufall(2, 6); a = b + d; h = d * zufall(1, 3); }
  const d = a - b, H = (h * a) / d, hk = H - h, v = (a * a * H - b * b * hk) / 3;
  const HTipps = ['Die große Pyramide und die abgeschnittene Spitze sind ähnlich (Strahlensatz).', `\\(\\frac{H - ${h}}{H} = \\frac{${b}}{${a}}\\)`];
  const HLoes = `\\(${a}(H - ${h}) = ${b}H \\Rightarrow ${d === 1 ? '' : d}H = ${h * a}${d === 1 ? '' : ` \\Rightarrow H = ${H}`}\\)`;
  const vSchritt = Z('v', 'Volumen des Stumpfs', `Berechne \\(V = V_{\\text{ganz}} - V_{\\text{Spitze}}\\) (in ${u}³).${hinweis(v)}`, [feld(`V ${glatt(v) ? '=' : '\\approx'}`, v)], ['Beides sind Pyramiden mit \\(V = \\frac13 G h\\).', `\\(\\frac13 \\cdot ${a * a} \\cdot ${H} - \\frac13 \\cdot ${b * b} \\cdot ${hk}\\)`], `\\(V = \\frac13 \\cdot ${a * a} \\cdot ${H} - \\frac13 \\cdot ${b * b} \\cdot ${hk} ${zahl(v)}\\ \\text{${u}}^3\\)`, [[(a * a * H) / 3, 'Die Spitze musst du noch abziehen.'], [(a * a * h) / 3, 'Rechne mit der Höhe \\(H\\) der ganzen Pyramide.']]);
  if (stufe === 'schwer') {
    return folge({ text: `Von einer quadratischen Pyramide (Grundkante \\(a = ${a}\\) ${u}) wurde parallel zur Grundfläche die Spitze abgeschnitten. Die Spitze hat die Grundkante \\(b = ${b}\\) ${u} und die Höhe ${hk} ${u}.${bild(a, b, h, u, { th: 'h = ?' })}`, tex: null, schritte: [
      Z('H', 'Höhe der ganzen Pyramide', `Wie hoch war die ganze Pyramide (in ${u})?`, [feld('H =', H)], ['Kanten und Höhen der beiden Pyramiden stehen im gleichen Verhältnis.', `\\(\\frac{H}{${hk}} = \\frac{${a}}{${b}}\\)`], `\\(H = ${hk} \\cdot \\frac{${a}}{${b}} = ${H}\\)`, [[(hk * b) / a, 'Die ganze Pyramide ist höher als die Spitze. Drehe das Verhältnis um.']]),
      Z('k', 'Höhe des Stumpfs', `Wie hoch ist der übrige Stumpf (in ${u})?`, [feld('h =', h)], ['Ganze Höhe minus Höhe der Spitze.'], `\\(h = ${H} - ${hk} = ${h}\\)`),
      vSchritt,
    ] });
  }
  return folge({ text: `Ein Pyramidenstumpf mit quadratischen Flächen (unten \\(a = ${a}\\) ${u}, oben \\(b = ${b}\\) ${u}) ist \\(h = ${h}\\) ${u} hoch. Er wird zur ganzen Pyramide ergänzt.${bild(a, b, h, u)}`, tex: null, schritte: [
    Z('H', 'Höhe der ganzen Pyramide', `Wie hoch ist die ergänzte Pyramide (in ${u})?`, [feld('H =', H)], stufe === 'leicht' ? ['Oben ist die Kante halb so lang wie unten.', 'Dann ist auch die Spitze halb so hoch wie die ganze Pyramide.'] : HTipps, stufe === 'leicht' ? `\\(b = \\frac a2\\), also ist der Stumpf halb so hoch wie die Pyramide: \\(H = 2 \\cdot ${h} = ${H}\\)` : HLoes),
    ...(stufe === 'leicht' ? [] : [Z('k', 'Höhe der Spitze', `Wie hoch ist die abgeschnittene Spitze (in ${u})?`, [feld('H - h =', hk)], ['Ziehe die Stumpfhöhe von der ganzen Höhe ab.'], `\\(${H} - ${h} = ${hk}\\)`)]),
    vSchritt,
  ] });
}

// ---------- Mantel und Oberfläche ----------
function oberflaeche(stufe) {
  const u = wahl(EINHEITEN);
  const [e, h, hs] = wahl(stufe === 'leicht' ? KLEIN : DREIECKE), b = zufall(2, 8), a = b + 2 * e;
  const m = 2 * (a + b) * hs, o = a * a + b * b + m;
  const trapez = (a + b) * hs / 2;
  const mSchritt = Z('m', 'Mantelfläche', `Berechne die Mantelfläche (4 gleiche Trapeze) in ${u}².`, [feld('M =', m)], ['Ein Trapez hat die Fläche \\(\\frac{a+b}{2} \\cdot h_s\\).', 'Vier davon bilden den Mantel.'], `\\(M = 4 \\cdot \\frac{${a}+${b}}{2} \\cdot ${hs} = ${nt(m)}\\)`, [[trapez, 'Das ist erst ein Trapez. Es sind vier.'], [2 * (a + b) * h, 'Die Seitenflächen liegen schräg: Nimm \\(h_s\\), nicht \\(h\\).']]);
  const oSchritt = Z('o', 'Oberfläche', `Berechne die gesamte Oberfläche in ${u}².`, [feld('O =', o)], ['Zum Mantel kommen Grundfläche und Deckfläche.'], `\\(O = ${a * a} + ${b * b} + ${nt(m)} = ${nt(o)}\\)`, [[m + a * a, 'Die Deckfläche fehlt.']]);
  const hsSchritt = Z('hs', 'Höhe der Seitenfläche', `Berechne die Höhe \\(h_s\\) eines Trapezes (in ${u}).`, [feld('h_s =', hs)], ['Die Höhe \\(h\\), der Versatz und \\(h_s\\) bilden ein rechtwinkliges Dreieck.', `\\(h_s^2 = h^2 + \\left(\\frac{a-b}{2}\\right)^2\\)`], `\\(h_s = \\sqrt{${h}^2 + ${e}^2} = \\sqrt{${h * h + e * e}} = ${hs}\\)`, [[h, 'Die Seitenfläche ist geneigt, ihre Höhe ist länger als \\(h\\).']]);
  if (stufe === 'leicht') {
    return folge({ text: `Ein Pyramidenstumpf hat unten die Seite \\(a = ${a}\\) ${u}, oben \\(b = ${b}\\) ${u}. Jedes Seitentrapez hat die Höhe \\(h_s = ${hs}\\) ${u}.${bild(a, b, h, u, { th: '', ths: `${hs} ${u}` })}`, tex: null, schritte: [mSchritt, oSchritt] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `Ein Pyramidenstumpf hat quadratische Flächen (\\(a = ${a}\\) ${u}, \\(b = ${b}\\) ${u}) und die Höhe \\(h = ${h}\\) ${u}.${bild(a, b, h, u, { ths: 'h_s' })}`, tex: null, schritte: [
      Z('e', 'Versatz', `Wie weit ist die obere Kante gegenüber der unteren auf jeder Seite nach innen versetzt (in ${u})?`, [feld('\\frac{a-b}{2} =', e)], ['Der Unterschied \\(a - b\\) verteilt sich auf zwei Seiten.'], `\\(\\frac{${a}-${b}}{2} = ${e}\\)`, [[a - b, 'Der Unterschied verteilt sich links und rechts.']]),
      hsSchritt, mSchritt, oSchritt,
    ] });
  }
  // schwer: Seitenkante gegeben
  const k2 = hs * hs + e * e, k = Math.sqrt(k2), kR = Math.round(k * 100) / 100;
  return folge({ text: `Ein Lampenschirm hat die Form eines Pyramidenstumpfs ohne Grund- und Deckfläche: unten \\(a = ${a}\\) cm, oben \\(b = ${b}\\) cm, jede schräge Seitenkante ist \\(s \\approx ${nt(kR)}\\) cm lang.${bild(a, b, h, 'cm', { th: '', tk: `s = ${nk(kR)} cm`, ths: 'h_s' })}`, tex: null, schritte: [
    Z('hs', 'Höhe der Seitenfläche', 'Berechne die Höhe \\(h_s\\) eines Trapezes (in cm). Runde auf eine Nachkommastelle.', [feld('h_s \\approx', hs)], ['Zeichne ein Seitentrapez. Die Seitenkante, \\(h_s\\) und der Versatz bilden ein rechtwinkliges Dreieck.', 'Versatz: \\(\\frac{a-b}{2}\\). Also \\(h_s = \\sqrt{s^2 - \\left(\\frac{a-b}{2}\\right)^2}\\).'], `\\(h_s = \\sqrt{${nt(kR)}^2 - ${e}^2} \\approx ${hs}\\)`, [[Math.sqrt(k2 + e * e), 'Die Seitenkante ist die Hypotenuse. Subtrahiere.']]),
    Z('m', 'Stoffbedarf', `Wie viel Stoff braucht man, wenn für Säume noch 10 % dazukommen (in cm²)?${hinweis(m * 1.1)}`, [feld(`S ${glatt(m * 1.1) ? '=' : '\\approx'}`, m * 1.1)], ['Berechne erst den Mantel aus vier Trapezen.', 'Mit 10 % Zugabe: mal \\(1{,}1\\).'], `\\(S = 4 \\cdot \\frac{${a}+${b}}{2} \\cdot ${hs} \\cdot 1{,}1 = ${nt(m * 1.1)}\\text{ cm}^2\\)`, [[m, 'Die 10 % für die Säume fehlen.'], [o * 1.1, 'Ein Lampenschirm ist oben und unten offen.']]),
  ] });
}

export const arten = [
  { id: 'volumen', titel: 'Volumen' },
  { id: 'spitze', titel: 'Ergänzung zur ganzen Pyramide' },
  { id: 'oberflaeche', titel: 'Mantel und Oberfläche' },
];
const BAUER = { volumen, spitze, oberflaeche };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const s = stufen.includes(stufe) ? stufe : 'mittel';
  return BAUER[art] ? BAUER[art](s) : BAUER[{ leicht: 'volumen', mittel: 'spitze', schwer: 'oberflaeche' }[s]](s);
}
