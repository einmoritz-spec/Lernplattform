// Trainer: Flächen von Parallelogramm und Trapez
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { paraBild, trapBild } from '../geometrie-skizzen.js';

export const titel = 'Parallelogramm und Trapez';
export const stufen = ['leicht', 'mittel', 'schwer'];

const dz = (v) => String(+v.toFixed(2)).replace('.', '{,}');
const dt = (v) => String(+v.toFixed(2)).replace('.', ',');
const feld = (label, soll, nach = 'cm') => ({ label, soll, nach: `\\text{ ${nach}}` });
const flaeche = (soll, nach = 'cm') => ({ label: 'A =', soll, nach: `\\text{ ${nach}}^2` });
// schräge Seite b ist immer länger als die Höhe h
const masse = () => { const h = zufall(3, 8); return [zufall(5, 12), h, h + zufall(1, 3)]; };

function parallelogramm(stufe) {
  if (stufe === 'leicht') {
    const [g, h, b] = masse();
    return folge({ text: `Ein Parallelogramm.${paraBild(g, h, b, `g = ${g} cm`, `h = ${h} cm`, `b = ${b} cm`)}`, schritte: [
      zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Berechne den Flächeninhalt.', felder: [flaeche(g * h)], tipps: ['Schneide links das Dreieck ab und setze es rechts an: Es entsteht ein Rechteck.', '\\(A = g \\cdot h\\). Die Höhe steht senkrecht auf der Grundseite.'], loesung: `\\(A = ${g} \\cdot ${h} = ${g * h}\\ \\text{cm}^2\\)`, falsch: [{ werte: [g * b], hinweis: 'Nimm die Höhe, nicht die schräge Seite.' }] }),
      zahlSchritt({ id: 'u', titel: 'Umfang', frage: 'Berechne den Umfang.', felder: [feld('u =', 2 * (g + b))], tipps: ['Gegenüberliegende Seiten sind gleich lang.'], loesung: `\\(u = 2 \\cdot (${g} + ${b}) = ${2 * (g + b)}\\ \\text{cm}\\)`, falsch: [{ werte: [2 * (g + h)], hinweis: 'Die Höhe gehört nicht zum Rand.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    const g = zufall(5, 12), h = zufall(3, 8), b = h + zufall(1, 3), fest = wahl([['ein Grundstück', 'm', 'Ein Zaun soll ringsum gesetzt werden.'], ['eine Glasscheibe', 'dm', 'Der Rand wird mit Dichtband beklebt.'], ['ein Blumenbeet', 'm', 'Das Beet bekommt ringsum eine Kante aus Steinen.']]);
    const [was, e, satz] = fest, preis = e === 'dm' ? wahl([1, 2]) : wahl([3, 4, 5, 6]);
    return folge({ text: `${was[0].toUpperCase()}${was.slice(1)} hat die Form eines Parallelogramms. ${satz}${paraBild(g, h, b, `${g} ${e}`, `${h} ${e}`, `${b} ${e}`)}`, schritte: [
      zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Wie groß ist die Fläche?', felder: [flaeche(g * h, e)], tipps: ['\\(A = g \\cdot h\\)'], loesung: `\\(A = ${g} \\cdot ${h} = ${g * h}\\ \\text{${e}}^2\\)`, falsch: [{ werte: [g * b], hinweis: 'Nimm die Höhe, nicht die schräge Seite.' }] }),
      zahlSchritt({ id: 'u', titel: 'Kosten für den Rand', frage: `1 ${e} Rand kostet ${preis} €. Was kostet der ganze Rand?`, felder: [{ label: '\\text{Kosten} =', soll: 2 * (g + b) * preis, nach: '\\text{ €}' }], tipps: ['Berechne zuerst den Umfang.'], loesung: `\\(u = 2 \\cdot (${g} + ${b}) = ${2 * (g + b)}\\ \\text{${e}},\\ ${2 * (g + b)} \\cdot ${preis} = ${2 * (g + b) * preis}\\ \\text{€}\\)` }),
    ] });
  }
  let g, b, hg, hb;
  do { g = zufall(6, 16); hg = zufall(3, 10); b = zufall(4, 14); hb = (g * hg) / b; } while (!(Number.isInteger(hb * 10) && hg < b && hb < g && b !== g));
  return folge({ text: `Ein Parallelogramm hat die Seiten \\(a = ${g}\\) cm und \\(b = ${b}\\) cm. Die Höhe zur Seite \\(a\\) ist \\(h_a = ${hg}\\) cm lang.${paraBild(g, hg, b, `a = ${g} cm`, `hₐ = ${hg} cm`, `b = ${b} cm`)}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Berechne den Flächeninhalt.', felder: [flaeche(g * hg)], tipps: ['Zur Seite a gehört die Höhe h_a.'], loesung: `\\(A = ${g} \\cdot ${hg} = ${g * hg}\\ \\text{cm}^2\\)` }),
    zahlSchritt({ id: 'h', titel: 'Zweite Höhe', frage: 'Wie lang ist die Höhe \\(h_b\\) zur Seite \\(b\\)?', felder: [feld('h_b =', hb)], tol: 0.001, tipps: ['Der Flächeninhalt bleibt derselbe, egal welche Seite Grundseite ist.', '\\(h_b = A : b\\)'], loesung: `\\(h_b = ${g * hg} : ${b} = ${dz(hb)}\\ \\text{cm}\\)` }),
  ] });
}

function trapez(stufe) {
  let a, c, h;
  if (stufe === 'leicht') {
    do { c = zufall(3, 7); a = c + 2 * zufall(1, 3); h = zufall(3, 7); } while ((a + c) % 2);
    const mi = (a + c) / 2;
    return folge({ text: `Ein Trapez mit zwei parallelen Seiten \\(a\\) und \\(c\\).${trapBild(a, c, h, `a = ${a} cm`, `c = ${c} cm`, `h = ${h} cm`)}`, schritte: [
      zahlSchritt({ id: 'm', titel: 'Mittellinie', frage: 'Berechne die Mittellinie \\(m\\), den Mittelwert von \\(a\\) und \\(c\\).', felder: [feld('m =', mi)], tipps: ['Addiere a und c und teile durch 2.'], loesung: `\\(m = (${a} + ${c}) : 2 = ${mi}\\ \\text{cm}\\)` }),
      zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Berechne den Flächeninhalt.', felder: [flaeche(mi * h)], tipps: ['Das Trapez ist so groß wie ein Rechteck mit den Seiten m und h.'], loesung: `\\(A = ${mi} \\cdot ${h} = ${mi * h}\\ \\text{cm}^2\\)`, falsch: [{ werte: [a * h], hinweis: 'Nimm die Mittellinie, nicht die lange Seite.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    do { c = zufall(2, 9); a = c + zufall(3, 8); h = zufall(3, 9); } while (((a + c) * h) % 2);
    return folge({ text: `Ein Trapez.${trapBild(a, c, h, `${a} cm`, `${c} cm`, `${h} cm`)}`, schritte: [
      zahlSchritt({ id: 's', titel: 'Parallele Seiten', frage: 'Wie lang sind die beiden parallelen Seiten zusammen?', felder: [feld('a + c =', a + c)], tipps: ['Parallel sind die obere und die untere Seite.'], loesung: `\\(${a} + ${c} = ${a + c}\\ \\text{cm}\\)` }),
      zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Berechne den Flächeninhalt.', felder: [flaeche(((a + c) * h) / 2)], tipps: ['\\(A = \\frac{a + c}{2} \\cdot h\\)'], loesung: `\\(A = \\frac{${a + c}}{2} \\cdot ${h} = ${((a + c) * h) / 2}\\ \\text{cm}^2\\)`, falsch: [{ werte: [(a + c) * h], hinweis: 'Noch durch 2 teilen.' }] }),
    ] });
  }
  // Damm-Querschnitt: Flächen und Volumen
  const oben = zufall(3, 6), unten = oben + 2 * zufall(2, 5), hoch = zufall(2, 5), lang = 10 * zufall(3, 9), A = ((unten + oben) * hoch) / 2;
  return folge({ text: `Der Querschnitt eines ${lang} m langen Deichs ist ein Trapez: unten ${unten} m breit, oben ${oben} m breit und ${hoch} m hoch.${trapBild(unten, oben, hoch, `${unten} m`, `${oben} m`, `${hoch} m`)}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Querschnitt', frage: 'Wie groß ist die Querschnittsfläche?', felder: [flaeche(A, 'm')], tipps: ['\\(A = \\frac{a + c}{2} \\cdot h\\)'], loesung: `\\(A = \\frac{${unten} + ${oben}}{2} \\cdot ${hoch} = ${dz(A)}\\ \\text{m}^2\\)` }),
    zahlSchritt({ id: 'v', titel: 'Erde für den Deich', frage: 'Wie viele Kubikmeter Erde enthält der Deich?', felder: [{ label: 'V =', soll: A * lang, nach: '\\text{ m}^3' }], tipps: ['Der Deich ist ein Prisma mit dem Trapez als Grundfläche.', 'Querschnitt mal Länge.'], loesung: `\\(V = ${dz(A)} \\cdot ${lang} = ${A * lang}\\ \\text{m}^3\\)` }),
  ] });
}

function rueckwaerts(stufe) {
  if (stufe === 'leicht') {
    const [g, h, b] = masse();
    return folge({ text: `Ein Parallelogramm hat den Flächeninhalt \\(${g * h}\\) cm² und die Grundseite \\(g = ${g}\\) cm.${paraBild(g, h, b, `g = ${g} cm`, 'h = ?', null)}`, schritte: [
      zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Wie groß ist die Höhe?', felder: [feld('h =', h)], tipps: ['\\(A = g \\cdot h\\)', 'Teile den Flächeninhalt durch die Grundseite.'], loesung: `\\(h = ${g * h} : ${g} = ${h}\\ \\text{cm}\\)` }),
      zahlSchritt({ id: 'v', titel: 'Höhe verdoppeln', frage: 'Die Höhe wird verdoppelt, die Grundseite bleibt. Wie groß ist die neue Fläche?', felder: [flaeche(2 * g * h)], tipps: ['Was passiert mit einem Produkt, wenn sich ein Faktor verdoppelt?'], loesung: `\\(${g} \\cdot ${2 * h} = ${2 * g * h}\\ \\text{cm}^2\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    let a, c, h;
    do { c = zufall(2, 8); a = c + zufall(2, 8); h = zufall(3, 9); } while ((a + c) % 2);
    const mi = (a + c) / 2;
    return folge({ text: `Ein Trapez hat den Flächeninhalt \\(${mi * h}\\) cm² und die parallelen Seiten \\(a = ${a}\\) cm und \\(c = ${c}\\) cm.${trapBild(a, c, h, `${a} cm`, `${c} cm`, 'h = ?')}`, schritte: [
      zahlSchritt({ id: 'm', titel: 'Mittellinie', frage: 'Berechne die Mittellinie.', felder: [feld('m =', mi)], tipps: ['\\(m = \\frac{a+c}{2}\\)'], loesung: `\\(m = \\frac{${a}+${c}}{2} = ${mi}\\ \\text{cm}\\)` }),
      zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Wie hoch ist das Trapez?', felder: [feld('h =', h)], tipps: ['\\(A = m \\cdot h\\)', 'Teile den Flächeninhalt durch die Mittellinie.'], loesung: `\\(h = ${mi * h} : ${mi} = ${h}\\ \\text{cm}\\)` }),
    ] });
  }
  let a, c, h;
  do { c = zufall(3, 9); a = c + zufall(2, 9); h = zufall(3, 9); } while (((a + c) * h) % 2);
  const A = ((a + c) * h) / 2, cm = c * 10;
  return folge({ text: `Ein Trapez hat den Flächeninhalt \\(${dz(A / 100)}\\) dm², die Höhe \\(h = ${h}\\) cm und die parallele Seite \\(a = ${a}\\) cm. Gesucht ist die andere parallele Seite \\(c\\) in Millimetern.`, schritte: [
    zahlSchritt({ id: 'e', titel: 'Einheiten', frage: 'Wie groß ist der Flächeninhalt in cm²?', felder: [flaeche(A)], tipps: ['\\(1\\text{ dm}^2 = 100\\text{ cm}^2\\)'], loesung: `\\(${dz(A / 100)}\\text{ dm}^2 = ${A}\\text{ cm}^2\\)` }),
    zahlSchritt({ id: 's', titel: 'Summe der Seiten', frage: 'Wie groß ist \\(a + c\\)?', felder: [feld('a + c =', a + c)], tipps: ['Verdopple die Fläche und teile durch die Höhe.'], loesung: `\\(a + c = 2 \\cdot ${A} : ${h} = ${a + c}\\ \\text{cm}\\)` }),
    zahlSchritt({ id: 'c', titel: 'Gesuchte Seite', frage: `Wie lang ist \\(c\\) in mm?`, felder: [feld('c =', cm, 'mm')], tipps: ['Ziehe a von der Summe ab und rechne dann in mm um.'], loesung: `\\(c = ${a + c} - ${a} = ${dt(c)}\\ \\text{cm} = ${cm}\\ \\text{mm}\\)`, falsch: [{ werte: [c], hinweis: 'Das ist c in cm. Gefragt sind Millimeter.' }] }),
  ] });
}

const GEN = { parallelogramm, trapez, rueckwaerts };
export const arten = [
  { id: 'parallelogramm', titel: 'Parallelogramm' },
  { id: 'trapez', titel: 'Trapez' },
  { id: 'rueckwaerts', titel: 'Höhe oder Seite gesucht' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
