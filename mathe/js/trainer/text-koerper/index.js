// Textaufgaben: Körper im Alltag (Volumen, Oberfläche)

import { wahl, zufall, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import * as S from '../koerper-skizzen.js';
import { nt, nk, sachSchritt as Z } from '../koerper/teil.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];
const PI = Math.PI;

const m2 = (v) => `${nk(v)} m`;
const radiusFehler = 'Achte auf den Radius: Er ist der halbe Durchmesser.';

// ---------- Quader ----------
function pool(stufe) {
  const w = wahl([
    { n: 'Ein Schwimmbecken', l: [8, 10, 12, 15, 20, 25], b: [4, 5, 6, 8, 10], t: [1.5, 1.8, 2], q: [200, 300, 500, 600], zu: 'Eine Pumpe füllt' },
    { n: 'Ein Gartenteich', l: [3, 4, 5, 6], b: [2, 3, 4], t: [0.8, 1, 1.2, 1.5], q: [50, 100, 150, 200], zu: 'Aus dem Gartenschlauch fließen' },
    { n: 'Ein Planschbecken im Kindergarten', l: [3, 4, 5], b: [2, 3], t: [0.4, 0.5, 0.6], q: [50, 100, 150], zu: 'Der Schlauch liefert' },
  ]);
  const l = wahl(w.l), b = wahl(w.b), t = wahl(w.t), q = wahl(w.q), V = l * b * t;
  const bild = S.quader({ l, b, h: Math.max(t, l / 6), tl: m2(l), tb: m2(b), th: m2(t), ohneDeckel: true, label: 'Quaderförmiges Becken mit Länge, Breite und Tiefe' });
  const vol = Z({ titel: 'Volumen', frage: 'Wie viele Kubikmeter Wasser passen hinein?', sym: 'V', einheit: 'm^3', soll: V, weg: `${l} \\cdot ${b} \\cdot ${nt(t)}`, tipps: ['Das Becken ist ein Quader.', '\\(V = l \\cdot b \\cdot t\\)'] });
  const text = `${w.n} ist quaderförmig: ${l} m lang, ${b} m breit und ${nk(t)} m tief.`;
  if (stufe === 'leicht') return { text: text + bild, teile: [vol, Z({ titel: 'Liter', frage: 'Wie viele Liter sind das?', sym: 'V', einheit: 'l', soll: V * 1000, weg: `${nt(V)} \\cdot 1000`, tipps: ['\\(1\\text{ m}^3 = 1000\\text{ l}\\)'] })] };
  if (stufe === 'mittel') return { text: `${text} ${w.zu} ${q} Liter pro Minute ein.${bild}`, teile: [vol, Z({ titel: 'Füllzeit', frage: 'Wie viele Stunden dauert das Füllen?', sym: 't', einheit: 'h', soll: (V * 1000) / q / 60, weg: `\\frac{${nt(V * 1000)}}{${q} \\cdot 60}`, tipps: ['Rechne das Volumen in Liter um.', 'Liter durch Liter pro Minute ergibt Minuten. Dann durch 60.'] })] };
  const F = l * b + 2 * l * t + 2 * b * t, rand = 0.2, A = l * b + 2 * l * t + 2 * b * t;
  const stunden = zufall(2, 6), Vr = (q * 60 * stunden) / 1000, hoehe = (Vr / (l * b)) * 100;
  const zeit = hoehe < t * 100 ? stunden : 1, h2 = ((q * 60 * zeit) / 1000 / (l * b)) * 100;
  return { text: `${text} ${w.zu} ${q} Liter pro Minute ein. Boden und Wände werden gestrichen.${bild}`, teile: [
    Z({ titel: 'Wasserstand', frage: `Wie hoch steht das Wasser nach ${zeit === 1 ? 'einer Stunde' : `${zeit} Stunden`} (in cm)?`, sym: 'h', einheit: 'cm', soll: h2, weg: `\\frac{${nt((q * 60 * zeit) / 1000)}\\text{ m}^3}{${l}\\text{ m} \\cdot ${b}\\text{ m}}`, tipps: ['Wie viele Kubikmeter sind dann im Becken?', 'Teile das Wasservolumen durch die Grundfläche und rechne in cm um.'] }),
    Z({ titel: 'Anstrich', frage: `Ein Eimer Farbe reicht für ${5} m². Wie viele Eimer muss man kaufen?`, sym: 'n', soll: Math.ceil(F / 5 - 1e-9), weg: `\\left\\lceil \\frac{${nt(A)}}{5} \\right\\rceil`, tipps: ['Gestrichen werden der Boden und vier Wände, kein Deckel.', 'Man kann nur ganze Eimer kaufen: aufrunden.'] }),
  ] };
}

function aquarium(stufe) {
  const l = wahl([40, 50, 60, 80, 100, 120]), b = wahl([30, 40, 50]), h = wahl([30, 40, 50, 60]);
  const V = (l * b * h) / 1000, O = l * b + 2 * l * h + 2 * b * h;
  const bild = S.quader({ l, b, h, tl: `${l} cm`, tb: `${b} cm`, th: `${h} cm`, ohneDeckel: true, label: 'Aquarium ohne Deckel mit seinen Kantenlängen' });
  const text = `Ein Aquarium (ohne Deckel) ist ${l} cm lang, ${b} cm breit und ${h} cm hoch.`;
  const vol = Z({ titel: 'Fassungsvermögen', frage: 'Wie viele Liter passen höchstens hinein?', sym: 'V', einheit: 'l', soll: V, weg: `${nt(l / 10)} \\cdot ${nt(b / 10)} \\cdot ${nt(h / 10)}`, tipps: ['Ein Liter ist ein Kubikdezimeter.', 'Rechne die Kanten zuerst in dm um: 10 cm = 1 dm.'] });
  if (stufe === 'leicht') return { text: text + bild, teile: [vol, Z({ titel: 'Bodenfläche', frage: 'Wie groß ist der Boden?', sym: 'G', einheit: 'cm^2', soll: l * b, weg: `${l} \\cdot ${b}`, tipps: ['Der Boden ist ein Rechteck.'] })] };
  if (stufe === 'mittel') return { text: text + bild, teile: [vol, Z({ titel: 'Glasfläche', frage: 'Wie viel Glas braucht man für Boden und Seitenwände?', sym: 'A', einheit: 'cm^2', soll: O, weg: `${l} \\cdot ${b} + 2 \\cdot ${l} \\cdot ${h} + 2 \\cdot ${b} \\cdot ${h}`, tipps: ['Ein Boden, zwei lange und zwei kurze Wände.', 'Ein Deckel kommt nicht dazu.'], falsch: [[2 * (l * b + l * h + b * h), 'Das Aquarium hat keinen Deckel.']] })] };
  const x = wahl([3, 4, 5]), liter = (l * b * x) / 1000, fuell = h - 5;
  return { text: `${text} Es ist bis 5 cm unter den Rand mit Wasser gefüllt. Dann werden Steine hineingelegt, und das Wasser steigt um ${x} cm, ohne überzulaufen.${bild}`, teile: [
    Z({ titel: 'Wasser', frage: 'Wie viele Liter Wasser sind im Aquarium?', sym: 'V', einheit: 'l', soll: (l * b * fuell) / 1000, weg: `\\frac{${l} \\cdot ${b} \\cdot ${fuell}}{1000}`, tipps: ['Die Wasserhöhe ist 5 cm kleiner als die Höhe.', '\\(1\\text{ l} = 1000\\text{ cm}^3\\)'], falsch: [[V, 'Das Wasser steht 5 cm unter dem Rand.']] }),
    Z({ titel: 'Steine', frage: 'Welches Volumen haben die Steine zusammen (in Litern)?', sym: 'V_S', einheit: 'l', soll: liter, weg: `\\frac{${l} \\cdot ${b} \\cdot ${x}}{1000}`, tipps: ['Die Steine verdrängen so viel Wasser, wie sie groß sind.', 'Das verdrängte Wasser ist ein Quader mit der Höhe des Anstiegs.'] }),
  ] };
}

// ---------- Zylinder ----------
function dose(stufe) {
  const w = wahl([
    { n: 'Eine Konservendose', d: [8, 10], h: [10, 11, 12], stoff: 'Blech' },
    { n: 'Eine Kakaodose', d: [8, 10, 12], h: [12, 14, 16], stoff: 'Blech' },
    { n: 'Eine Keksdose', d: [14, 16, 18, 20], h: [10, 12, 15], stoff: 'Blech' },
    { n: 'Eine Haferflockendose aus Pappe', d: [10, 12, 14], h: [16, 18, 20], stoff: 'Pappe' },
  ]);
  const d = wahl(w.d), h = wahl(w.h), r = d / 2;
  const V = PI * r * r * h, O = 2 * PI * r * r + 2 * PI * r * h;
  const bild = S.zylinder({ r, h, td: `d = ${d} cm`, th: `h = ${h} cm`, label: `Zylinderförmige Dose mit Durchmesser ${d} cm und Höhe ${h} cm` });
  const text = `${w.n} ist ein Zylinder mit ${d} cm Durchmesser und ${h} cm Höhe.`;
  const vol = Z({ titel: 'Volumen', frage: 'Wie viel passt hinein?', sym: 'V', einheit: 'cm^3', soll: V, weg: `\\pi \\cdot ${r}^2 \\cdot ${h}`, tipps: ['Bestimme zuerst den Radius.', '\\(V = \\pi r^2 h\\)'], falsch: [[PI * d * d * h, radiusFehler]] });
  if (stufe === 'leicht') return { text: text + bild, teile: [vol] };
  if (stufe === 'mittel') return { text: text + bild, teile: [vol,
    Z({ titel: `${w.stoff}bedarf`, frage: `Wie viel ${w.stoff} braucht man für die ganze Dose?`, sym: 'O', einheit: 'cm^2', soll: O, weg: `2\\pi \\cdot ${r}^2 + 2\\pi \\cdot ${r} \\cdot ${h}`, tipps: ['Boden, Deckel und Mantel.', '\\(O = 2\\pi r^2 + 2\\pi r h\\)'], falsch: [[2 * PI * r * h, 'Boden und Deckel fehlen noch.']] })] };
  const ml = wahl([0.5, 0.75, 1]) * 1000, h2 = ml / (PI * r * r), u = 2 * PI * r + 1;
  return { text: `${text} Eine zweite Dose mit demselben Durchmesser soll genau ${nt(ml).replace('\\,', '')} cm³ fassen.${bild}`, teile: [
    Z({ titel: 'Höhe', frage: 'Wie hoch muss die zweite Dose sein (in cm)?', sym: 'h_2', einheit: 'cm', soll: h2, weg: `\\frac{${nt(ml)}}{\\pi \\cdot ${r}^2}`, tipps: ['Stelle \\(V = \\pi r^2 h\\) nach \\(h\\) um.'] }),
    Z({ titel: 'Etikett', frage: 'Um die erste Dose wird ein Etikett geklebt, das 1 cm überlappt. Es bedeckt den ganzen Mantel. Wie groß ist es?', sym: 'A', einheit: 'cm^2', soll: u * h, weg: `(\\pi \\cdot ${d} + 1) \\cdot ${h}`, tipps: ['Abgewickelt ist das Etikett ein Rechteck.', 'Seine Länge ist der Umfang plus 1 cm.'], falsch: [[2 * PI * r * h, 'Die Überlappung von 1 cm fehlt.']] }),
  ] };
}

function regentonne(stufe) {
  const r = wahl([30, 35, 40]), h = wahl([80, 90, 100, 110]), V = (PI * r * r * h) / 1000;
  const bild = S.zylinder({ r, h, td: `d = ${2 * r} cm`, th: `h = ${h} cm`, label: `Zylinderförmige Regentonne mit Durchmesser ${2 * r} cm und Höhe ${h} cm` });
  const text = `Eine Regentonne ist ein Zylinder mit ${2 * r} cm Durchmesser und ${h} cm Höhe.`;
  const vol = Z({ titel: 'Liter', frage: 'Wie viele Liter fasst sie?', sym: 'V', einheit: 'l', soll: V, weg: `\\pi \\cdot ${nt(r / 10)}^2 \\cdot ${nt(h / 10)}`, tipps: ['Rechne die Längen in dm um, dann ist das Ergebnis in Litern.', '\\(V = \\pi r^2 h\\)'], falsch: [[(PI * 4 * r * r * h) / 1000, radiusFehler]] });
  if (stufe === 'leicht') return { text: text + bild, teile: [vol] };
  const kanne = wahl([8, 10, 12]);
  if (stufe === 'mittel') return { text: text + bild, teile: [vol, Z({ titel: 'Gießkannen', frage: `Wie viele ${kanne}-Liter-Kannen kann man aus der vollen Tonne ganz füllen?`, sym: 'n', soll: Math.floor(V / kanne), weg: `\\left\\lfloor \\frac{${nt(V)}}{${kanne}} \\right\\rfloor`, tipps: ['Teile das Volumen durch den Inhalt einer Kanne.', 'Nur ganz gefüllte Kannen zählen: abrunden.'] })] };
  const dach = wahl([12, 15, 20]), mm = wahl([4, 5, 6]), regen = dach * mm, stand = (regen / ((PI * r * r) / 100)) * 10;
  return { text: `${text} Sie ist leer. Von einem Dach mit ${dach} m² Grundfläche läuft der ganze Regen hinein. Es fallen ${mm} mm Regen, also ${mm} Liter auf jeden Quadratmeter.${bild}`, teile: [
    Z({ titel: 'Regenmenge', frage: 'Wie viele Liter fließen in die Tonne?', sym: 'W', einheit: 'l', soll: regen, weg: `${dach} \\cdot ${mm}`, tipps: ['Liter je Quadratmeter mal Dachfläche.'] }),
    Z({ titel: 'Wasserstand', frage: 'Wie hoch steht das Wasser dann (in cm)?', sym: 'h_W', einheit: 'cm', soll: stand, weg: `\\frac{${regen}\\text{ dm}^3}{\\pi \\cdot (${nt(r / 10)}\\text{ dm})^2} \\cdot 10`, tipps: ['1 Liter = 1 dm³. Teile durch die Bodenfläche in dm².', 'Das Ergebnis ist in dm. Rechne in cm um.'] }),
  ] };
}

// ---------- Kegel ----------
// (Radius, Höhe, Mantellinie) glatt nach Pythagoras
const KEGEL = [
  { n: 'Ein Partyhut', stoff: 'Pappe', e: 'cm', t: [[4.5, 6, 7.5], [6, 8, 10], [7.5, 18, 19.5]] },
  { n: 'Eine Eistüte', stoff: 'Waffel', e: 'cm', t: [[2.5, 6, 6.5], [3, 7.2, 7.8], [3.5, 12, 12.5]] },
  { n: 'Ein Trichter', stoff: 'Blech', e: 'cm', t: [[7.5, 10, 12.5], [9, 12, 15], [6, 8, 10]] },
  { n: 'Ein Turmdach', stoff: 'Kupferblech', e: 'm', t: [[3, 4, 5], [4.5, 6, 7.5], [2.5, 6, 6.5]] },
  { n: 'Ein Zeltdach', stoff: 'Stoff', e: 'm', t: [[2.4, 1, 2.6], [4, 3, 5], [6, 2.5, 6.5]] },
];
function kegel(stufe) {
  const k = wahl(KEGEL), [r, h, s] = wahl(k.t), e = k.e;
  const V = (PI * r * r * h) / 3, M = PI * r * s;
  const bild = (x = {}) => S.kegel({ r, h, tr: `${nk(r)} ${e}`, th: `${nk(h)} ${e}`, label: `Kegel mit Radius ${nk(r)} ${e} und Höhe ${nk(h)} ${e}`, ...x });
  const text = `${k.n} hat die Form eines Kegels mit dem Radius ${nk(r)} ${e} und der Höhe ${nk(h)} ${e}.`;
  const vol = Z({ titel: 'Volumen', frage: 'Wie groß ist das Volumen?', sym: 'V', einheit: `${e}^3`, soll: V, weg: `\\tfrac13 \\pi \\cdot ${nt(r)}^2 \\cdot ${nt(h)}`, tipps: ['Ein Kegel ist ein Drittel eines Zylinders.', '\\(V = \\frac13 \\pi r^2 h\\)'], falsch: [[PI * r * r * h, 'Beim Kegel kommt der Faktor \\(\\frac13\\) dazu.']] });
  if (stufe === 'leicht') return { text: text + bild(), teile: [vol] };
  const sS = Z({ titel: 'Mantellinie', frage: 'Wie lang ist die Mantellinie \\(s\\)?', sym: 's', einheit: e, soll: s, weg: `\\sqrt{${nt(r)}^2 + ${nt(h)}^2}`, tipps: ['Radius, Höhe und Mantellinie bilden ein rechtwinkliges Dreieck.', '\\(s^2 = r^2 + h^2\\)'], falsch: [[r + h, 'Erst quadrieren, addieren, dann die Wurzel ziehen.']] });
  if (stufe === 'mittel') return { text: `${text} Der Boden ist offen.${bild({ ts: 's' })}`, teile: [sS,
    Z({ titel: 'Mantelfläche', frage: `Wie viel ${k.stoff} braucht man für den Mantel?`, sym: 'M', einheit: `${e}^2`, soll: M, weg: `\\pi \\cdot ${nt(r)} \\cdot ${nt(s)}`, tipps: ['\\(M = \\pi r s\\)'], falsch: [[PI * r * h, 'Im Mantel steckt die Mantellinie \\(s\\), nicht die Höhe.']] })] };
  const p = wahl([8, 10, 12, 15]), Mp = M * (1 + p / 100);
  return { text: `${text} Der Boden ist offen. Beim Zuschneiden kommen ${p} % Verschnitt dazu.${bild()}`, teile: [sS,
    Z({ titel: 'Materialbedarf', frage: `Wie viel ${k.stoff} muss man einplanen?`, sym: 'A', einheit: `${e}^2`, soll: Mp, weg: `\\pi \\cdot ${nt(r)} \\cdot ${nt(s)} \\cdot ${nt(1 + p / 100)}`, tipps: ['Berechne zuerst den Mantel.', `Dann mit \\(1 + \\frac{${p}}{100}\\) multiplizieren.`], falsch: [[M, 'Der Verschnitt fehlt noch.']] })] };
}

// ---------- Pyramide ----------
// (halbe Grundkante, Höhe, Seitenhöhe)
const PYR = [[1.5, 2, 2.5], [1.2, 1.6, 2], [1.8, 2.4, 3], [2.4, 1.8, 3], [2, 1.5, 2.5], [1, 2.4, 2.6], [2.1, 2.8, 3.5], [2.4, 3.2, 4], [1.5, 3.6, 3.9]];
function zelt(stufe) {
  const [ha, h, hs] = wahl(PYR), a = 2 * ha, M = 2 * a * hs, V = (a * a * h) / 3;
  const w = wahl([
    { text: `Ein Zelt hat die Form einer quadratischen Pyramide mit ${nk(a)} m Grundkante und ${nk(h)} m Höhe. Der Boden ist nicht aus Zeltstoff.`, raum: 'Wie groß ist der Luftraum im Zelt?', flaeche: 'Wie viel Zeltstoff braucht man für die vier Seitenflächen?', stoff: 'Zeltstoff' },
    { text: `Ein Gartenpavillon hat ein Pyramidendach. Die Grundfläche ist ein Quadrat mit ${nk(a)} m Kantenlänge, das Dach ist ${nk(h)} m hoch.`, raum: 'Wie groß ist der Raum unter dem Dach?', flaeche: 'Wie groß ist die Dachfläche (vier Dreiecke)?', stoff: 'Dachplatten' },
  ]);
  const bild = (x = {}) => S.pyramide({ a, h, ta: `a = ${nk(a)} m`, th: `h = ${nk(h)} m`, label: 'Quadratische Pyramide mit Grundkante und Höhe', ...x });
  const vol = Z({ titel: 'Rauminhalt', frage: w.raum, sym: 'V', einheit: 'm^3', soll: V, weg: `\\tfrac13 \\cdot ${nt(a)}^2 \\cdot ${nt(h)}`, tipps: ['\\(V = \\frac13 G h\\)'], falsch: [[a * a * h, 'Bei der Pyramide kommt \\(\\frac13\\) dazu.']] });
  if (stufe === 'leicht') return { text: w.text + bild(), teile: [vol] };
  const hsS = Z({ titel: 'Höhe einer Seitenfläche', frage: 'Wie hoch ist eine dreieckige Seitenfläche (\\(h_s\\))?', sym: 'h_s', einheit: 'm', soll: hs, weg: `\\sqrt{${nt(h)}^2 + ${nt(ha)}^2}`, tipps: ['Die Höhe \\(h\\), die halbe Grundkante und \\(h_s\\) bilden ein rechtwinkliges Dreieck.', '\\(h_s = \\sqrt{h^2 + (\\frac a2)^2}\\)'] });
  const mS = Z({ titel: w.stoff, frage: w.flaeche, sym: 'M', einheit: 'm^2', soll: M, weg: `4 \\cdot \\tfrac12 \\cdot ${nt(a)} \\cdot ${nt(hs)}`, tipps: ['Vier gleiche Dreiecke mit Grundseite \\(a\\) und Höhe \\(h_s\\).'], falsch: [[2 * a * h, 'Die Seitenfläche liegt schräg. Nimm \\(h_s\\).']] });
  if (stufe === 'mittel') return { text: w.text + bild({ ths: 'h_s' }), teile: [hsS, mS] };
  const preis = wahl([12, 15, 18, 24]), ganz = Math.ceil(M * 1.1 - 1e-9);
  return { text: `${w.text} Beim Zuschneiden entstehen 10 % Verschnitt. Das Material gibt es nur in ganzen Quadratmetern zu ${preis} € je m².${bild()}`, teile: [hsS,
    Z({ titel: 'Materialbedarf', frage: 'Wie viele ganze Quadratmeter muss man kaufen?', sym: 'n', einheit: 'm^2', soll: ganz, weg: `\\left\\lceil ${nt(M)} \\cdot 1{,}1 \\right\\rceil`, tipps: ['Erst den Mantel, dann 10 % dazu, dann aufrunden.'], falsch: [[Math.ceil(M), 'Der Verschnitt fehlt noch.']] }),
    Z({ titel: 'Kosten', frage: 'Was kostet das Material?', sym: 'K', einheit: '€', soll: ganz * preis, weg: `${ganz} \\cdot ${preis}`, tipps: ['Anzahl der Quadratmeter mal Preis.'] })] };
}

// ---------- Prisma ----------
// (halbe Breite, Dachhöhe, schräge Länge)
const DACH = [[4, 3, 5], [3, 4, 5], [6, 4.5, 7.5], [4.5, 6, 7.5], [2.4, 3.2, 4], [6, 2.5, 6.5]];
const FIRST = [[0.75, 1, 1.25], [0.9, 1.2, 1.5], [1.2, 1.6, 2], [1.2, 0.9, 1.5]];
function prismaKontext(k, stufe) {
  const [hb, h, s] = wahl(k.mass), b = 2 * hb, l = wahl(k.l);
  const V = 0.5 * b * h * l, D = 2 * l * s;
  const bild = (x = {}) => S.prisma3({ g: b, hg: h, l, tg: `${nk(b)} m`, th: `${nk(h)} m`, tl: `${nk(l)} m`, label: `Dreiecksprisma: ${nk(b)} m breit, ${nk(h)} m hoch, ${nk(l)} m lang`, ...x });
  const text = k.text(l, b, h);
  const vol = Z({ titel: k.raumTitel, frage: k.raum, sym: 'V', einheit: 'm^3', soll: V, weg: `\\tfrac12 \\cdot ${nt(b)} \\cdot ${nt(h)} \\cdot ${nt(l)}`, tipps: ['Die Grundfläche des Prismas ist das Dreieck an der Stirnseite.', '\\(G = \\frac12 b h\\), dann \\(V = G \\cdot l\\).'], falsch: [[b * h * l, 'Das Dreieck ist nur halb so groß wie das Rechteck.']] });
  if (stufe === 'leicht') return { text: text + bild(), teile: [vol] };
  const sS = Z({ titel: 'Schräge Länge', frage: `Wie lang ist ${k.schraeg} von unten bis oben (\\(s\\))?`, sym: 's', einheit: 'm', soll: s, weg: `\\sqrt{${nt(h)}^2 + ${nt(hb)}^2}`, tipps: ['Die Höhe teilt das Dreieck in zwei rechtwinklige Dreiecke.', `Die Katheten sind die Höhe und die halbe Breite.`], falsch: [[Math.hypot(h, b), 'Nimm nur die halbe Breite.']] });
  const dS = Z({ titel: k.flaechenTitel, frage: k.flaeche, sym: 'A', einheit: 'm^2', soll: D, weg: `2 \\cdot ${nt(l)} \\cdot ${nt(s)}`, tipps: ['Es sind zwei gleiche Rechtecke mit den Seiten \\(l\\) und \\(s\\).'], falsch: [[2 * l * h, 'Die schräge Seite ist länger als die Höhe.'], [l * s, 'Es sind zwei Seiten.']] });
  if (stufe === 'mittel') return { text: text + bild({ ts: 's' }), teile: [vol, sS, dS] };
  const stk = wahl(k.stueck), p = wahl([5, 8, 10]), n = Math.ceil(D * stk * (1 + p / 100) - 1e-9);
  const giebel = b * h;
  return { text: `${text} ${k.schwer(stk, p)}${bild()}`, teile: [sS,
    k.zelt
      ? Z({ titel: 'Zeltstoff', frage: 'Wie viel Stoff braucht man für die zwei schrägen Seiten, die zwei Dreiecke und den Boden?', sym: 'O', einheit: 'm^2', soll: (D + giebel + b * l) * (1 + p / 100), weg: `(2 \\cdot ${nt(l)} \\cdot ${nt(s)} + ${nt(b)} \\cdot ${nt(h)} + ${nt(b)} \\cdot ${nt(l)}) \\cdot ${nt(1 + p / 100)}`, tipps: ['Zwei Rechtecke, zwei Dreiecke und ein Boden.', `Zum Schluss ${p} % für die Nähte dazurechnen.`], falsch: [[D + giebel + b * l, 'Die Zugabe für die Nähte fehlt.']] })
      : Z({ titel: 'Dachziegel', frage: 'Wie viele Ziegel muss man bestellen?', sym: 'n', soll: n, weg: `\\left\\lceil 2 \\cdot ${nt(l)} \\cdot ${nt(s)} \\cdot ${stk} \\cdot ${nt(1 + p / 100)} \\right\\rceil`, tipps: ['Zuerst die Fläche beider Dachseiten.', 'Ziegel je m² mal Fläche, Reserve dazu, auf ganze Ziegel aufrunden.'], falsch: [[Math.ceil(D * stk), 'Die Reserve fehlt noch.']] }),
  ] };
}
const dach = (stufe) => prismaKontext({ mass: DACH, l: [8, 9, 10, 12, 14, 15, 16], stueck: [10, 12, 15], raumTitel: 'Dachraum', raum: 'Wie groß ist der Rauminhalt des Dachraums?', schraeg: 'eine Dachseite', flaechenTitel: 'Dachfläche', flaeche: 'Wie groß sind beide Dachseiten zusammen?',
  text: (l, b, h) => `Ein Haus hat ein Satteldach. Der Dachraum ist ein Prisma: Das Haus ist ${nk(l)} m lang und ${nk(b)} m breit, das Dach ist ${nk(h)} m hoch.`,
  schwer: (stk, p) => `Beide Dachseiten werden neu gedeckt: ${stk} Ziegel je Quadratmeter, dazu ${p} % Reserve.` }, stufe);
const firstzelt = (stufe) => prismaKontext({ mass: FIRST, l: [2, 2.5, 3], stueck: [1], zelt: true, raumTitel: 'Luftraum', raum: 'Wie groß ist der Luftraum im Zelt?', schraeg: 'eine schräge Zeltwand', flaechenTitel: 'Schräge Wände', flaeche: 'Wie groß sind die beiden schrägen Wände zusammen?',
  text: (l, b, h) => `Ein Firstzelt ist ein Dreiecksprisma: ${nk(l)} m lang, ${nk(b)} m breit und ${nk(h)} m hoch.`,
  schwer: (stk, p) => `Für die Nähte rechnet der Hersteller ${p} % mehr Stoff.` }, stufe);

// ---------- Kugel ----------
function kugel(stufe) {
  const w = wahl([
    { n: 'Ein Fußball', d: [22] }, { n: 'Ein Globus', d: [26, 30, 34] }, { n: 'Ein Gymnastikball', d: [55, 65, 75] },
    { n: 'Eine Orange', d: [7, 8, 9] }, { n: 'Eine Wassermelone', d: [20, 24, 28] }, { n: 'Eine Dekokugel', d: [12, 14, 16, 18] },
  ]);
  const d = wahl(w.d), r = d / 2, V = (4 / 3) * PI * r ** 3, O = 4 * PI * r * r;
  const bild = (x) => S.kugel({ td: `d = ${d} cm`, label: `Kugel mit Durchmesser ${d} cm`, ...x });
  const text = `${w.n} hat ungefähr die Form einer Kugel mit ${d} cm Durchmesser.`;
  const vol = Z({ titel: 'Volumen', frage: 'Wie groß ist das Volumen?', sym: 'V', einheit: 'cm^3', soll: V, weg: `\\tfrac43 \\pi \\cdot ${nt(r)}^3`, tipps: ['Bestimme zuerst den Radius.', '\\(V = \\frac43 \\pi r^3\\)'], falsch: [[(4 / 3) * PI * d ** 3, radiusFehler]] });
  if (stufe === 'leicht') return { text: text + bild(), teile: [vol] };
  if (stufe === 'mittel') return { text: text + bild(), teile: [vol,
    Z({ titel: 'Oberfläche', frage: 'Wie groß ist die Oberfläche?', sym: 'O', einheit: 'cm^2', soll: O, weg: `4\\pi \\cdot ${nt(r)}^2`, tipps: ['\\(O = 4\\pi r^2\\)'], falsch: [[4 * PI * d * d, radiusFehler]] })] };
  const u = wahl([31, 44, 50, 63, 69, 75, 94]), rr = u / (2 * PI), vv = ((4 / 3) * PI * rr ** 3) / 1000;
  const ding = wahl(['Ein Ball', 'Ein Lampion', 'Ein großer Kürbis']);
  return { text: `${ding} ist ungefähr kugelförmig. Mit einem Maßband misst man rundherum den größten Umfang: ${u} cm.${S.kugel({ label: 'Kugel' })}`, teile: [
    Z({ titel: 'Radius', frage: 'Wie groß ist der Radius (in cm)?', sym: 'r', einheit: 'cm', soll: rr, weg: `\\frac{${u}}{2\\pi}`, tipps: ['Der größte Umfang ist ein Kreisumfang.', '\\(u = 2\\pi r\\)'] }),
    Z({ titel: 'Volumen', frage: 'Wie viele Liter Volumen hat die Kugel?', sym: 'V', einheit: 'l', soll: vv, weg: `\\frac{\\tfrac43 \\pi \\cdot (\\frac{${u}}{2\\pi})^3}{1000}`, tipps: ['\\(V = \\frac43 \\pi r^3\\) in cm³.', '1000 cm³ = 1 l'] }),
  ] };
}

const G = (f) => [...['leicht', 'mittel', 'schwer']].reduce((o, s) => ({ ...o, [s]: f.map((g) => () => g(s)) }), {});
const VORLAGEN = G([pool, aquarium, dose, regentonne, kegel, zelt, dach, firstzelt, kugel]);
const KARTE = artenAusKarte([{ id: 'quader', titel: 'Quader: Becken und Aquarium', g: [pool, aquarium] }, { id: 'zylinder', titel: 'Zylinder: Dose und Tonne', g: [dose, regentonne] }, { id: 'kegel', titel: 'Kegel', g: kegel }, { id: 'pyramide', titel: 'Pyramide: Zelt und Dach', g: zelt }, { id: 'prisma', titel: 'Prisma: Dach und Zelt', g: [dach, firstzelt] }, { id: 'kugel', titel: 'Kugel', g: kugel }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
