// Trainer: Kreisgleichung – Mittelpunkt und Radius, quadratische Ergänzung, Lage von Punkt und Gerade

import { FARBEN } from '../../ui/grafik.js';
import { merke } from '../../core/diagnose.js';
import { wahl, zufall, nichtNull, zahlWert, dezTex, T, artZweig } from '../gemeinsam.js';

export const titel = 'Kreisgleichung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const kl = (v, x) => (v === 0 ? `${x}^2` : `(${x} ${v < 0 ? '+' : '-'} ${Math.abs(v)})^2`);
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
];
export function neueAufgabe(stufe, aart) {
  ({ stufe } = artZweig(aart, { ablesen: 'leicht', ergaenzung: 'mittel', lage: 'schwer' }, stufe));
  const a = zufall(-4, 4), b = zufall(-4, 4);
  const r2 = stufe === 'leicht' ? wahl([4, 9, 16, 25, 5, 8, 10]) : wahl([4, 9, 16, 25]);
  const r = Math.sqrt(r2);
  const D = -2 * a, E = -2 * b, F = a * a + b * b - r2;
  const fertig = [], gez = new Set();
  const rTex = Number.isInteger(r) ? `${r}` : `\\sqrt{${r2}} \\approx ${dezTex(r, 2)}`;
  const glAllg = `x^2 + y^2 ${D ? `${D < 0 ? '-' : '+'} ${Math.abs(D)}x` : ''} ${E ? `${E < 0 ? '-' : '+'} ${Math.abs(E)}y` : ''} ${F ? `${F < 0 ? '-' : '+'} ${Math.abs(F)}` : ''} = 0`.replace(/\s+/g, ' ');

  // schwer: Punkt und Gerade – alle Zahlen ganz: Punkt aus einem Raster, Gerade in Koordinatenform u·x + v·y = c mit ganzzahligem Abstand
  const lageP = wahl(['auf', 'innen', 'aussen']);
  const kand = [];
  for (let dx = -6; dx <= 6; dx++) for (let dy = -6; dy <= 6; dy++) {
    const e = dx * dx + dy * dy, kl0 = e === r2 ? 'auf' : e < r2 ? 'innen' : 'aussen';
    if (e > 0 && kl0 === lageP && (kl0 !== 'aussen' || e <= r2 + 30)) kand.push([dx, dy]);
  }
  const off = wahl(kand), P = [a + off[0], b + off[1]];
  const dP = Math.hypot(off[0], off[1]);
  const [gu, gv] = wahl([[3, 4], [4, 3], [3, -4], [4, -3], [1, 0], [0, 1], [-3, 4], [-4, 3]]);
  const gN = Math.hypot(gu, gv);
  const art = wahl(['sekante', 'tangente', 'passante']);
  const tAbst = art === 'tangente' ? r : art === 'sekante' ? zufall(1, r - 1) : r + zufall(1, 3);
  const gc = gu * a + gv * b + wahl([1, -1]) * tAbst * gN;
  const gTex = gl2(gu, gv, gc);
  const dG = Math.abs(gu * a + gv * b - gc) / gN;
  const gLinie = () => ({ punkte: [-40, 40].map((sv) => [(gc / (gu * gu + gv * gv)) * gu - gv * sv / gN, (gc / (gu * gu + gv * gv)) * gv + gu * sv / gN]), farbe: FARBEN[2], fuellen: false, breite: 2.4 });

  const S = {
    M: () => ({
      id: 'M', titel: 'Mittelpunkt',
      frage: stufe === 'mittel' ? 'Bringe die Gleichung durch quadratische Ergänzung in Mittelpunktform. Wo liegt der Mittelpunkt?' : 'Lies den Mittelpunkt ab.',
      eingabe: { art: 'felder', kompakt: true, felder: [{ name: 'x', label: 'M\\left(\\right.', nach: '\\mid', vorschau: false }, { name: 'y', nach: '\\left.\\right)', vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.x, a) && nahe(w.y, b)) return { ok: true };
        if (nahe(w.x, -a) && nahe(w.y, -b)) return { ok: false, hinweis: '\\((x - a)^2\\): Das Vorzeichen in der Klammer ist umgekehrt.' };
        if ((nahe(w.x, -a) && nahe(w.y, b)) || (nahe(w.x, a) && nahe(w.y, -b))) return { ok: false, hinweis: 'Prüfe das Vorzeichen jeder Koordinate einzeln: \\((x + 3)^2\\) gehört zu \\(a = -3\\), \\((x - 3)^2\\) zu \\(a = 3\\).' };
        if (a !== b && nahe(w.x, b) && nahe(w.y, a)) return { ok: false, hinweis: 'Die Koordinaten sind vertauscht: Die Klammer mit \\(x\\) liefert die erste Koordinate, die mit \\(y\\) die zweite.' };
        if (stufe === 'mittel' && ((nahe(w.x, D) && nahe(w.y, E)) || (nahe(w.x, -D) && nahe(w.y, -E)))) return { ok: false, hinweis: 'Die Zahlen vor \\(x\\) und \\(y\\) sind noch nicht die Koordinaten: Sie müssen halbiert werden (\\(x^2 + 6x = (x + 3)^2 - 9\\)) und das Vorzeichen in der Klammer ist umgekehrt.' };
        const wx = zahlWert(w.x), wy = zahlWert(w.y);
        merke({ art: 'zahl', a: nahe(w.x, a) ? wy : wx, b: nahe(w.x, a) ? b : a });
        return { ok: false, hinweis: stufe === 'mittel' ? '\\(x^2 + Dx = (x + \\frac{D}{2})^2 - \\frac{D^2}{4}\\), ebenso für \\(y\\).' : 'Mittelpunktform: \\((x - a)^2 + (y - b)^2 = r^2\\) mit \\(M(a \\mid b)\\).' };
      },
      tipps: stufe === 'mittel' ? [`\\(x^2 ${D < 0 ? '-' : '+'} ${Math.abs(D)}x = ${kl(a, 'x')} - ${a * a}\\)`, `\\(y^2 ${E < 0 ? '-' : '+'} ${Math.abs(E)}y = ${kl(b, 'y')} - ${b * b}\\)`] : ['\\((x - a)^2 + (y - b)^2 = r^2\\)', `Die Klammern lauten \\(${klam(a, 'x')}\\) und \\(${klam(b, 'y')}\\). Das Vorzeichen in der Klammer ist das Gegenteil der Koordinate.`],
      loesung: `\\(M\\left(${a} \\mid ${b}\\right)\\)`, loesungWert: true, zusammenfassung: () => `\\(M\\left(${a} \\mid ${b}\\right)\\)`,
    }),
    r: () => ({
      id: 'r', titel: 'Radius',
      frage: 'Wie groß ist der Radius?',
      eingabe: { art: 'felder', felder: [{ name: 'r', label: `r ${Number.isInteger(r) ? '=' : '\\approx'}`, vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.r, r)) return { ok: true };
        if (nahe(w.r, r2)) return { ok: false, hinweis: 'Rechts steht \\(r^2\\) – noch die Wurzel ziehen.' };
        if (nahe(w.r, 2 * r)) return { ok: false, hinweis: 'Das ist der Durchmesser. Der Radius ist die Wurzel aus der Zahl rechts.' };
        if (stufe === 'mittel') {
          const vergessen = -F, vorz = a * a + b * b + F;
          if (vergessen > 0 && (nahe(w.r, Math.sqrt(vergessen)) || nahe(w.r, vergessen))) return { ok: false, hinweis: 'Beim Ergänzen müssen die Quadrate \\(a^2\\) und \\(b^2\\) auf die rechte Seite addiert werden: \\(r^2 = a^2 + b^2 - F\\).' };
          if (vorz > 0 && (nahe(w.r, Math.sqrt(vorz)) || nahe(w.r, vorz))) return { ok: false, hinweis: 'Das Vorzeichen der Konstanten stimmt nicht: Sie steht links und wird beim Umstellen subtrahiert (\\(r^2 = a^2 + b^2 - F\\)).' };
        }
        merke({ art: 'zahl', a: zahlWert(w.r), b: r });
        return { ok: false, hinweis: stufe === 'mittel' ? `Die Zahl rechts: \\(r^2 = ${a * a} + ${b * b} ${F < 0 ? '+' : '-'} ${Math.abs(F)}\\).` : 'Rechts steht \\(r^2\\).' };
      },
      tipps: stufe === 'mittel' ? [`\\(${kl(a, 'x')} + ${kl(b, 'y')} = r^2\\), dabei ist \\(r^2 = a^2 + b^2 - F\\) mit \\(F = ${F}\\).`, `Rechne \\(${a * a} + ${b * b} ${F < 0 ? '+' : '-'} ${Math.abs(F)}\\) und ziehe die Wurzel.`] : ['\\(r = \\sqrt{r^2}\\)', `Die Zahl rechts in der Gleichung ist \\(r^2\\) – daraus die Wurzel ziehen.`],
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
        : ['Für \\(g\\colon\\ ux + vy = c\\) gilt \\(d = \\frac{|u x_M + v y_M - c|}{\\sqrt{u^2 + v^2}}\\).', `Setze \\(M(${a} \\mid ${b})\\) ein: \\(d = \\frac{|${kk(gu)} \\cdot ${kk(a)} + ${kk(gv)} \\cdot ${kk(b)} - ${kk(gc)}|}{\\sqrt{${gu}^2 + ${gv}^2}}\\). Vergleiche dann \\(d\\) mit \\(r = ${rTex}\\).`, 'Alternativ: die Geradengleichung nach einer Variablen auflösen, in die Kreisgleichung einsetzen und die Anzahl der Lösungen bestimmen.'],
      loesung: `\\(${art === 'tangente' ? `d = r = ${rTex}` : `d = ${dG}\\ ${art === 'sekante' ? '<' : '>'}\\ r = ${rTex}`}\\) – ${{ sekante: 'Sekante', tangente: 'Tangente', passante: 'Passante' }[art]}`, loesungWert: art,
      zusammenfassung: () => `${{ sekante: 'Sekante', tangente: 'Tangente', passante: 'Passante' }[art]}`,
    }),
  };
  const reihe = stufe === 'schwer' ? ['M', 'r', 'P', 'g'] : ['M', 'r'];
  const bild = () => ({
    polygone: [...(gez.has('r') ? [kreis(a, b, r)] : []), ...(stufe === 'schwer' && gez.has('g') ? [gLinie()] : [])],
    punkte: [...(gez.has('M') ? [{ x: a, y: b, farbe: FARBEN[5], label: 'M' }] : []), ...(stufe === 'schwer' ? [{ x: P[0], y: P[1], farbe: FARBEN[1], label: 'P' }] : [])],
    funktionen: [],
  });
  return {
    text: stufe === 'schwer' ? 'Gegeben sind ein Kreis, ein Punkt und eine Gerade.' : 'Bestimme Mittelpunkt und Radius des Kreises.',
    tex: stufe === 'mittel' ? glAllg : `${kl(a, 'x')} + ${kl(b, 'y')} = ${r2}`,
    grafik: { ...bild(), mitte: { x: a, y: b }, einheiten: { x: 2 * r + 5, y: 2 * r + 5 } }, werte: { a, b, r, r2, lageP, art, dG },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}

export { nichtNull, T };
