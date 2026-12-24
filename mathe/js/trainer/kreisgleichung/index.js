// Trainer: Kreisgleichung – Mittelpunkt und Radius, quadratische Ergänzung, Lage von Punkt und Gerade

import { FARBEN } from '../../ui/grafik.js';
import { merke } from '../../core/diagnose.js';
import { wahl, zufall, nichtNull, zahlWert, dezTex, T } from '../gemeinsam.js';
import * as H from '../vektoren/hilfe.js';

export const titel = 'Kreisgleichung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const kl = (v, x) => (v === 0 ? `${x}^2` : `(${x} ${v < 0 ? '+' : '-'} ${dezTex(Math.abs(v), 2)})^2`);
// Gerade u·x + v·y = c als TeX, Beiwert 1 ohne "1"
const gl2 = (u, v, c) => {
  const t = [];
  if (u) t.push(u === 1 ? 'x' : u === -1 ? '-x' : `${u}x`);
  if (v) t.push(t.length ? `${v < 0 ? '-' : '+'} ${Math.abs(v) === 1 ? '' : Math.abs(v)}y` : `${v === 1 ? '' : v === -1 ? '-' : v}y`);
  return `${t.join(' ')} = ${c}`;
};
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const klam = (v, x) => (v === 0 ? x : `${x} ${v < 0 ? '+' : '-'} ${Math.abs(v)}`);
const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.006; };
const kreis = (a, b, r, farbe = FARBEN[0]) => ({ punkte: Array.from({ length: 120 }, (_, i) => [a + r * Math.cos((i / 120) * 2 * Math.PI), b + r * Math.sin((i / 120) * 2 * Math.PI)]), farbe, fuellen: false, breite: 2.6 });

export const arten = [
  { id: 'ablesen', titel: 'Mittelpunkt und Radius ablesen' },
  { id: 'ergaenzung', titel: 'Quadratische Ergänzung' },
  { id: 'lage', titel: 'Lage von Punkt und Gerade' },
  { id: 'zweikreise', titel: 'Zwei Kreise' },
];
export function neueAufgabe(stufeWahl, aart) {
  const [art0, stufe] = H.waehle(stufeWahl, aart, arten, ['ablesen', 'ergaenzung', 'lage']);
  if (art0 === 'zweikreise') return zweiKreise(stufe);
  const erg = art0 === 'ergaenzung';
  let a = zufall(-4, 4), b = zufall(-4, 4);
  let r2 = wahl([4, 9, 16, 25]);
  // ablesen: mittel mit Wurzel-Radius (auch Mittelpunkt auf einer Achse)
  if (art0 === 'ablesen' && stufe === 'mittel') { r2 = wahl([2, 5, 8, 10, 12, 20]); if (Math.random() < 0.5) b = 0; }
  // Ergänzung: leicht nur eine Variable ergänzen, schwer halbe Koordinaten und Vorfaktor
  if (erg && stufe === 'leicht') { a = nichtNull(-4, 4); b = 0; }
  if (erg && stufe === 'mittel') { a = nichtNull(-4, 4); b = nichtNull(-4, 4); }
  const faktor = erg && stufe === 'schwer' ? wahl([2, 3, 4]) : 1;
  if (erg && stufe === 'schwer') { a = wahl([-7, -5, -3, -1, 1, 3, 5, 7]) / 2; b = nichtNull(-4, 4); r2 = wahl([4, 9, 16, 25]) + 0.25; }
  // ablesen schwer: rückwärts aus den Endpunkten eines Durchmessers
  const durchm = art0 === 'ablesen' && stufe === 'schwer';
  let halb = null;
  if (durchm) { halb = wahl([[3, 4], [4, 3], [-3, 4], [4, -3], [6, 8], [2, 1], [1, -2], [3, -2]]); r2 = halb[0] ** 2 + halb[1] ** 2; }
  const r = Math.sqrt(r2);
  const D = -2 * a, E = -2 * b, F = +(a * a + b * b - r2).toFixed(4);
  const glatt = Math.abs(r * 2 - Math.round(r * 2)) < 1e-9;
  const rTex = glatt ? dezTex(r, 2) : `\\sqrt{${dezTex(r2, 2)}} \\approx ${dezTex(r, 2)}`;
  const gliedT = (k, v) => (k ? `${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 && v ? '' : dezTex(Math.abs(k), 2)}${v}` : '');
  const glAllg = `${faktor > 1 ? faktor : ''}x^2 + ${faktor > 1 ? faktor : ''}y^2 ${gliedT(faktor * D, 'x')} ${gliedT(faktor * E, 'y')} ${gliedT(faktor * F, '')} = 0`.replace(/\s+/g, ' ');

  // Punkt und Gerade – Punkt aus einem Raster, Gerade u·x + v·y = c mit ganzzahligem Abstand
  const lageP = wahl(['auf', 'innen', 'aussen']);
  const kand = [];
  for (let dx = -6; dx <= 6; dx++) for (let dy = -6; dy <= 6; dy++) {
    const e = dx * dx + dy * dy, kl0 = e === r2 ? 'auf' : e < r2 ? 'innen' : 'aussen';
    if (e > 0 && kl0 === lageP && (kl0 !== 'aussen' || e <= r2 + 30)) kand.push([dx, dy]);
  }
  const off = wahl(kand.length ? kand : [[7, 7]]), P = [a + off[0], b + off[1]];
  const [gu, gv] = stufe === 'mittel' && art0 === 'lage' ? wahl([[1, 0], [0, 1]]) : wahl([[3, 4], [4, 3], [3, -4], [4, -3], [-3, 4], [-4, 3]]);
  const gN = Math.hypot(gu, gv);
  const art = wahl(['sekante', 'tangente', 'passante']);
  const tAbst = art === 'tangente' ? r : art === 'sekante' ? zufall(1, Math.max(1, Math.ceil(r) - 1)) : Math.floor(r) + zufall(1, 3);
  const gc = gu * a + gv * b + wahl([1, -1]) * tAbst * gN;
  const gTex = gl2(gu, gv, +gc.toFixed(4));
  const dG = Math.abs(gu * a + gv * b - gc) / gN;
  const gLinie = () => ({ punkte: [-40, 40].map((sv) => [(gc / (gu * gu + gv * gv)) * gu - gv * sv / gN, (gc / (gu * gu + gv * gv)) * gv + gu * sv / gN]), farbe: FARBEN[2], fuellen: false, breite: 2.4 });
  const mittel = erg;
  const fertig = [], gez = new Set();
  const S = {
    M: () => ({ _soll: [a, b],
      id: 'M', titel: 'Mittelpunkt',
      frage: mittel ? 'Bringe die Gleichung durch quadratische Ergänzung in Mittelpunktform. Wo liegt der Mittelpunkt?' : durchm ? 'Bestimme den Mittelpunkt des Kreises.' : 'Lies den Mittelpunkt ab.',
      eingabe: { art: 'felder', kompakt: true, felder: [{ name: 'x', label: 'M\\left(\\right.', nach: '\\mid', vorschau: false }, { name: 'y', nach: '\\left.\\right)', vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.x, a) && nahe(w.y, b)) return { ok: true };
        if (nahe(w.x, -a) && nahe(w.y, -b)) return { ok: false, hinweis: '\\((x - a)^2\\): Das Vorzeichen in der Klammer ist umgekehrt.' };
        if ((nahe(w.x, -a) && nahe(w.y, b)) || (nahe(w.x, a) && nahe(w.y, -b))) return { ok: false, hinweis: 'Prüfe das Vorzeichen jeder Koordinate einzeln: \\((x + 3)^2\\) gehört zu \\(a = -3\\), \\((x - 3)^2\\) zu \\(a = 3\\).' };
        if (a !== b && nahe(w.x, b) && nahe(w.y, a)) return { ok: false, hinweis: 'Die Koordinaten sind vertauscht: Die Klammer mit \\(x\\) liefert die erste Koordinate, die mit \\(y\\) die zweite.' };
        if (mittel && ((nahe(w.x, D) && nahe(w.y, E)) || (nahe(w.x, -D) && nahe(w.y, -E)))) return { ok: false, hinweis: 'Die Zahlen vor \\(x\\) und \\(y\\) sind noch nicht die Koordinaten: Sie müssen halbiert werden (\\(x^2 + 6x = (x + 3)^2 - 9\\)) und das Vorzeichen in der Klammer ist umgekehrt.' };
        const wx = zahlWert(w.x), wy = zahlWert(w.y);
        merke({ art: 'zahl', a: nahe(w.x, a) ? wy : wx, b: nahe(w.x, a) ? b : a });
        return { ok: false, hinweis: mittel ? '\\(x^2 + Dx = (x + \\frac{D}{2})^2 - \\frac{D^2}{4}\\), ebenso für \\(y\\).' : 'Mittelpunktform: \\((x - a)^2 + (y - b)^2 = r^2\\) mit \\(M(a \\mid b)\\).' };
      },
      tipps: durchm ? ['Der Mittelpunkt halbiert den Durchmesser.', `Bilde den Mittelwert: \\(x_M = \\frac{${a - halb[0]} + ${kk(a + halb[0])}}{2}\\), ebenso \\(y_M\\).`] : mittel ? [...(faktor > 1 ? [`Teile zuerst die ganze Gleichung durch \\(${faktor}\\).`] : []), `\\(x^2 ${D < 0 ? '-' : '+'} ${Math.abs(D) === 1 ? "" : Math.abs(D)}x = ${kl(a, 'x')} - ${dezTex(a * a, 2)}\\)`, b ? `\\(y^2 ${E < 0 ? '-' : '+'} ${Math.abs(E) === 1 ? "" : Math.abs(E)}y = ${kl(b, 'y')} - ${b * b}\\)` : 'Zu \\(y^2\\) gibt es keinen Term mit \\(y\\): Die \\(y\\)-Koordinate ist 0.'] : ['\\((x - a)^2 + (y - b)^2 = r^2\\)', `Die Klammern lauten \\(${klam(a, 'x')}\\) und \\(${klam(b, 'y')}\\). Das Vorzeichen in der Klammer ist das Gegenteil der Koordinate.`],
      loesung: `\\(M\\left(${dezTex(a, 2)} \\mid ${b}\\right)\\)`, loesungWert: true, zusammenfassung: () => `\\(M\\left(${dezTex(a, 2)} \\mid ${b}\\right)\\)`,
    }),
    r: () => ({ _soll: [r],
      id: 'r', titel: 'Radius',
      frage: `Wie groß ist der Radius?${glatt ? '' : ' Runde auf zwei Nachkommastellen.'}`,
      eingabe: { art: 'felder', felder: [{ name: 'r', label: `r ${glatt ? '=' : '\\approx'}`, vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.r, r)) return { ok: true };
        if (nahe(w.r, r2)) return { ok: false, hinweis: 'Rechts steht \\(r^2\\) – noch die Wurzel ziehen.' };
        if (nahe(w.r, 2 * r)) return { ok: false, hinweis: 'Das ist der Durchmesser. Der Radius ist die Wurzel aus der Zahl rechts.' };
        if (mittel) {
          const vergessen = -F, vorz = a * a + b * b + F;
          if (vergessen > 0 && (nahe(w.r, Math.sqrt(vergessen)) || nahe(w.r, vergessen))) return { ok: false, hinweis: 'Beim Ergänzen müssen die Quadrate \\(a^2\\) und \\(b^2\\) auf die rechte Seite addiert werden: \\(r^2 = a^2 + b^2 - F\\).' };
          if (vorz > 0 && (nahe(w.r, Math.sqrt(vorz)) || nahe(w.r, vorz))) return { ok: false, hinweis: 'Das Vorzeichen der Konstanten stimmt nicht: Sie steht links und wird beim Umstellen subtrahiert (\\(r^2 = a^2 + b^2 - F\\)).' };
        }
        merke({ art: 'zahl', a: zahlWert(w.r), b: r });
        return { ok: false, hinweis: mittel ? `Die Zahl rechts: \\(r^2 = ${dezTex(a * a, 2)} + ${b * b} ${F < 0 ? '+' : '-'} ${dezTex(Math.abs(F), 2)}\\).` : 'Rechts steht \\(r^2\\).' };
      },
      tipps: durchm ? ['Der Radius ist der Abstand vom Mittelpunkt zu \\(A\\).', `\\(r = \\sqrt{${kk(halb[0])}^2 + ${kk(halb[1])}^2}\\)`] : mittel ? [`\\(${kl(a, 'x')} + ${kl(b, 'y')} = r^2\\), dabei ist \\(r^2 = a^2 + b^2 - F\\) mit \\(F = ${dezTex(F, 2)}\\).`, `Rechne \\(${dezTex(a * a, 2)} + ${b * b} ${F < 0 ? '+' : '-'} ${dezTex(Math.abs(F), 2)}\\) und ziehe die Wurzel.`] : ['\\(r = \\sqrt{r^2}\\)', `Die Zahl rechts in der Gleichung ist \\(r^2\\) – daraus die Wurzel ziehen.`],
      loesung: `\\(r = ${rTex}\\)`, loesungWert: true, zusammenfassung: () => `\\(r = ${rTex}\\)`,
    }),
    P: () => ({
      id: 'P', titel: 'Lage des Punktes',
      frage: `Liegt \\(P\\left(${P[0]} \\mid ${P[1]}\\right)\\) innerhalb, auf oder außerhalb des Kreises?`,
      eingabe: { art: 'auswahl', optionen: [{ id: 'innen', text: 'innerhalb' }, { id: 'auf', text: 'auf dem Kreis' }, { id: 'aussen', text: 'außerhalb' }] },
      pruefe: (w) => (w === lageP ? { ok: true, wert: w } : { ok: false, hinweis: `${{ innen: 'Innerhalb hieße: Abstand \\(|MP|\\) kleiner als \\(r\\).', auf: 'Auf dem Kreis hieße: Abstand \\(|MP|\\) genau gleich \\(r\\).', aussen: 'Außerhalb hieße: Abstand \\(|MP|\\) größer als \\(r\\).' }[w] || ''} Abstand zu \\(M\\): \\(\\sqrt{${(P[0] - a) ** 2} + ${(P[1] - b) ** 2}}\\) – mit \\(r = ${rTex}\\) vergleichen.`.trim() }),
      tipps: ['Setze \\(P\\) in die linke Seite ein und vergleiche mit \\(r^2\\).', `\\((${P[0]} - ${kk(a)})^2 + (${P[1]} - ${kk(b)})^2\\) berechnen und mit \\(r^2 = ${r2}\\) (nicht mit \\(r\\)) vergleichen.`],
      loesung: `\\(${(P[0] - a) ** 2 + (P[1] - b) ** 2} ${lageP === 'innen' ? '<' : lageP === 'auf' ? '=' : '>'} ${r2}\\) – ${{ innen: 'innerhalb', auf: 'auf dem Kreis', aussen: 'außerhalb' }[lageP]}`, loesungWert: lageP,
      zusammenfassung: () => `\\(P\\) liegt ${{ innen: 'innerhalb', auf: 'auf dem Kreis', aussen: 'außerhalb' }[lageP]}`,
    }),
    g: () => ({
      id: 'g', titel: 'Lage der Geraden',
      frage: `Wie liegt die Gerade \\(g\\colon\\ ${gTex}\\) zum Kreis?`,
      eingabe: { art: 'auswahl', optionen: [{ id: 'sekante', text: 'Sekante (zwei Schnittpunkte)' }, { id: 'tangente', text: 'Tangente (ein Berührpunkt)' }, { id: 'passante', text: 'Passante (kein Schnittpunkt)' }] },
      pruefe: (w) => (w === art ? { ok: true, wert: w } : { ok: false, hinweis: `${{ sekante: 'Sekante hieße: \\(d < r\\) (zwei Schnittpunkte).', tangente: 'Tangente hieße: \\(d = r\\) (genau ein Berührpunkt).', passante: 'Passante hieße: \\(d > r\\) (kein Schnittpunkt).' }[w] || ''} Abstand der Geraden von \\(M\\): \\(d = ${dG}\\) – mit \\(r = ${rTex}\\) vergleichen. Oder einsetzen und die Diskriminante prüfen.` }),
      tipps: gv === 0 || gu === 0 ? [gv === 0 ? 'Die Gerade ist senkrecht zur \\(x\\)-Achse: Der Abstand zu \\(M\\) ist der Unterschied der \\(x\\)-Koordinaten.' : 'Die Gerade ist parallel zur \\(x\\)-Achse: Der Abstand zu \\(M\\) ist der Unterschied der \\(y\\)-Koordinaten.', `Vergleiche den Abstand von \\(M(${a} \\mid ${b})\\) zur Geraden mit \\(r = ${rTex}\\): kleiner heißt Sekante, gleich Tangente, größer Passante.`]
        : ['Für \\(g\\colon\\ ux + vy = c\\) gilt \\(d = \\frac{|u x_M + v y_M - c|}{\\sqrt{u^2 + v^2}}\\).', `Setze \\(M(${a} \\mid ${b})\\) ein: \\(d = \\frac{|${kk(gu)} \\cdot ${kk(a)} + ${kk(gv)} \\cdot ${kk(b)} - ${kk(gc)}|}{\\sqrt{${kk(gu)}^2 + ${kk(gv)}^2}}\\). Vergleiche dann \\(d\\) mit \\(r = ${rTex}\\).`, 'Alternativ: die Geradengleichung nach einer Variablen auflösen, in die Kreisgleichung einsetzen und die Anzahl der Lösungen bestimmen.'],
      loesung: `\\(${art === 'tangente' ? `d = r = ${rTex}` : `d = ${dG}\\ ${art === 'sekante' ? '<' : '>'}\\ r = ${rTex}`}\\) – ${{ sekante: 'Sekante', tangente: 'Tangente', passante: 'Passante' }[art]}`, loesungWert: art,
      zusammenfassung: () => `${{ sekante: 'Sekante', tangente: 'Tangente', passante: 'Passante' }[art]}`,
    }),
  };
  const reihe = art0 !== 'lage' ? ['M', 'r'] : stufe === 'leicht' ? ['M', 'r', 'P'] : stufe === 'mittel' ? ['M', 'r', 'g'] : ['M', 'r', 'P', 'g'];
  const bild = () => ({
    polygone: [...(gez.has('r') ? [kreis(a, b, r)] : []), ...(gez.has('g') ? [gLinie()] : [])],
    punkte: [...(gez.has('M') ? [{ x: a, y: b, farbe: FARBEN[5], label: 'M' }] : []), ...(reihe.includes('P') ? [{ x: P[0], y: P[1], farbe: FARBEN[1], label: 'P' }] : [])],
    funktionen: [],
  });
  return {
    text: art0 === 'lage' ? { leicht: 'Gegeben sind ein Kreis und ein Punkt.', mittel: 'Gegeben sind ein Kreis und eine Gerade.', schwer: 'Gegeben sind ein Kreis, ein Punkt und eine Gerade.' }[stufe] : durchm ? '\\(\\overline{AB}\\) ist ein Durchmesser des Kreises. Bestimme Mittelpunkt und Radius.' : 'Bestimme Mittelpunkt und Radius des Kreises.',
    tex: mittel ? glAllg : durchm ? [`A(${a - halb[0]} \\mid ${b - halb[1]})`, `B(${a + halb[0]} \\mid ${b + halb[1]})`] : `${kl(a, 'x')} + ${kl(b, 'y')} = ${r2}`,
    grafik: { ...bild(), mitte: { x: a, y: b }, einheiten: { x: 2 * r + 5, y: 2 * r + 5 } }, werte: { a, b, r, r2, lageP, art, dG },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}



const LAGEN2 = { schneiden: 'Sie schneiden sich in zwei Punkten.', aussen: 'Sie berühren sich von außen.', innen: 'Sie berühren sich von innen.', getrennt: 'Sie liegen getrennt voneinander.', enthalten: 'Ein Kreis liegt ganz im anderen.' };

function zweiKreise(stufe) {
  const lage = wahl(Object.keys(LAGEN2));
  let d, r1, r2, dx, dy;
  if (stufe === 'leicht') { d = zufall(3, 8); [dx, dy] = wahl([[d, 0], [0, d], [-d, 0], [0, -d]]); }
  else { const [p, q, l] = wahl([[3, 4, 5], [6, 8, 10], [4, 3, 5], [8, 6, 10]]); dx = p * wahl([1, -1]); dy = q * wahl([1, -1]); d = l; }
  if (stufe === 'schwer') return schnittPunkte(dx, dy, d);
  if (lage === 'schneiden') { r1 = zufall(2, d); r2 = zufall(Math.max(1, d - r1 + 1), d + r1 - 1); }
  if (lage === 'aussen') { r1 = zufall(1, d - 1); r2 = d - r1; }
  if (lage === 'innen') { r2 = zufall(1, 4); r1 = d + r2; }
  if (lage === 'getrennt') { r1 = zufall(1, d - 2); r2 = zufall(1, d - r1 - 1); }
  if (lage === 'enthalten') { r2 = zufall(1, 3); r1 = d + r2 + zufall(1, 3); }
  const M1 = [zufall(-3, 3), zufall(-3, 3)], M2 = [M1[0] + dx, M1[1] + dy];
  const gl = (M, r) => `${kl(M[0], 'x')} + ${kl(M[1], 'y')} = ${r * r}`;
  const bild = { polygone: [kreis(M1[0], M1[1], r1), kreis(M2[0], M2[1], r2, FARBEN[1])], punkte: [{ x: M1[0], y: M1[1], farbe: FARBEN[0], label: 'M₁' }, { x: M2[0], y: M2[1], farbe: FARBEN[1], label: 'M₂' }], funktionen: [] };
  const spanne = d + r1 + r2 + 4;
  const a = H.folge({ text: 'Untersuche, wie die beiden Kreise zueinander liegen.', tex: [`k_1\\colon\\ ${gl(M1, r1)}`, `k_2\\colon\\ ${gl(M2, r2)}`],
    grafik: { polygone: [], punkte: [], funktionen: [], mitte: { x: (M1[0] + M2[0]) / 2, y: (M1[1] + M2[1]) / 2 }, einheiten: { x: spanne, y: spanne } },
    schritte: [
      H.schritt({ id: 'd', titel: 'Abstand der Mittelpunkte', frage: 'Wie weit sind die Mittelpunkte voneinander entfernt?', felder: [{ label: '|M_1M_2| =', soll: d }], tipps: ['Lies die Mittelpunkte aus den Gleichungen ab.', `\\(M_1(${M1.join(' \\mid ')})\\), \\(M_2(${M2.join(' \\mid ')})\\): Abstand mit Pythagoras.`], loesung: `\\(|M_1M_2| = \\sqrt{${H.kk(dx)}^2 + ${H.kk(dy)}^2} = ${d}\\)` }),
      H.auswahlSchritt({ id: 'lage', titel: 'Lage', frage: `Vergleiche \\(d = |M_1M_2|\\) mit den Radien \\(r_1 = ${r1}\\) und \\(r_2 = ${r2}\\).`, optionen: Object.entries(LAGEN2).map(([id, text]) => ({ id, text })), soll: lage,
        tipps: ['Berühren von außen: \\(d = r_1 + r_2\\). Berühren von innen: \\(d = |r_1 - r_2|\\).', `\\(r_1 + r_2 = ${r1 + r2}\\), \\(|r_1 - r_2| = ${Math.abs(r1 - r2)}\\). Liegt \\(d\\) dazwischen, schneiden sich die Kreise.`], loesung: `\\(d = ${d},\\ r_1 + r_2 = ${r1 + r2},\\ |r_1 - r_2| = ${Math.abs(r1 - r2)}\\): ${LAGEN2[lage]}` }),
    ] });
  a.nachSchritt = () => bild;
  return a;
}

// erhöhtes Niveau: Schnittpunkte über die gemeinsame Sekante
function schnittPunkte() {
  // Schnittpunkte mit ganzzahligen Koordinaten, Mittelpunkte auf verschiedenen Höhen
  let M1, M2, P1, P2, r1q, r2q;
  do {
    M1 = [zufall(-2, 2), zufall(-2, 2)];
    const [p, q] = wahl([[3, 4], [4, 3], [0, 5], [5, 0], [1, 2], [2, 1], [3, 1]]);
    P1 = [M1[0] + p * wahl([1, -1]), M1[1] + q * wahl([1, -1])];
    const n = wahl([[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2]]), k = wahl([-3, -2, 2, 3, 4]);
    M2 = [M1[0] + k * n[0], M1[1] + k * n[1]];
    // zweiter Schnittpunkt: Spiegelbild an der Zentralen
    const t = ((P1[0] - M1[0]) * n[0] + (P1[1] - M1[1]) * n[1]) / (n[0] ** 2 + n[1] ** 2);
    P2 = [2 * (M1[0] + t * n[0]) - P1[0], 2 * (M1[1] + t * n[1]) - P1[1]];
    r1q = (P1[0] - M1[0]) ** 2 + (P1[1] - M1[1]) ** 2; r2q = (P1[0] - M2[0]) ** 2 + (P1[1] - M2[1]) ** 2;
  } while (!P2.every((v) => Math.abs(v - Math.round(v)) < 1e-9) || (P1[0] === P2[0] && P1[1] === P2[1]));
  P2 = P2.map((v) => Math.round(v) + 0);
  const gl = (M, q) => `${kl(M[0], 'x')} + ${kl(M[1], 'y')} = ${q}`;
  // k1 − k2: u x + v y = c
  const u = 2 * (M2[0] - M1[0]), v = 2 * (M2[1] - M1[1]), c = r1q - r2q - M1[0] ** 2 - M1[1] ** 2 + M2[0] ** 2 + M2[1] ** 2;
  const soll = [u, v, c];
  const bild = { polygone: [kreis(M1[0], M1[1], Math.sqrt(r1q)), kreis(M2[0], M2[1], Math.sqrt(r2q), FARBEN[1])], punkte: [P1, P2].slice().sort((s, t) => s[0] - t[0] || s[1] - t[1]).map((p, i) => ({ x: p[0], y: p[1], farbe: FARBEN[5], label: `S${'₁₂'[i]}` })), funktionen: [] };
  const spanne = Math.sqrt(r1q) + Math.sqrt(r2q) + Math.hypot(u, v) / 2 + 4;
  const a = H.folge({ text: 'Berechne die Schnittpunkte der beiden Kreise (erhöhtes Niveau).', tex: [`k_1\\colon\\ ${gl(M1, r1q)}`, `k_2\\colon\\ ${gl(M2, r2q)}`],
    grafik: { polygone: [], punkte: [], funktionen: [], mitte: { x: (M1[0] + M2[0]) / 2, y: (M1[1] + M2[1]) / 2 }, einheiten: { x: spanne, y: spanne } },
    schritte: [
      H.frei({ id: 'g', titel: 'Gemeinsame Sekante', frage: 'Subtrahiere die Gleichungen (\\(k_1 - k_2\\)) und vereinfache zu einer Geradengleichung \\(ux + vy = c\\).', felder: ['u', 'v', 'c'].map((x, i) => ({ label: `${x} =`, soll: soll[i] })),
        pruefe: (w) => (H.parallel(w, soll) && !H.nullv(w) ? true : null),
        tipps: ['Multipliziere die Klammern aus. Beim Subtrahieren fallen \\(x^2\\) und \\(y^2\\) weg.', 'Bringe alle Terme mit \\(x\\) und \\(y\\) nach links, die Zahlen nach rechts.'], loesung: `\\(${gl2(u, v, c)}\\) (auch Vielfache sind richtig)` }),
      H.schritt({ id: 'S', titel: 'Schnittpunkte', frage: 'Setze die Gerade in \\(k_1\\) ein. Gib beide Schnittpunkte an, zuerst den mit dem kleineren \\(x\\) (bei gleichem \\(x\\): kleineres \\(y\\)).', felder: ['x_1', 'y_1', 'x_2', 'y_2'].map((x, i) => ({ label: `${x} =`, soll: [P1, P2].sort((s, t) => s[0] - t[0] || s[1] - t[1]).flat()[i] })),
        tipps: ['Löse die Geradengleichung nach einer Variablen auf und setze in \\(k_1\\) ein.', `Die Gerade ist \\(${gl2(u, v, c)}\\). Es entsteht eine quadratische Gleichung.`], loesung: `\\(S_1(${[P1, P2].sort((s, t) => s[0] - t[0] || s[1] - t[1])[0].join(' \\mid ')}),\\ S_2(${[P1, P2].sort((s, t) => s[0] - t[0] || s[1] - t[1])[1].join(' \\mid ')})\\)` }),
    ] });
  a.nachSchritt = (id) => (id === 'S' ? bild : null);
  return a;
}

export { nichtNull, T };
