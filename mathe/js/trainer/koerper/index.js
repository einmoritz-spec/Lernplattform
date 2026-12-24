// Trainer: Körperberechnung (Volumen und Oberfläche), auch zusammengesetzte Körper und Rückwärtsaufgaben

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { teilAufgabe } from '../potenzen/gemeinsam.js';
import { teil, nt, nk } from './teil.js';
import * as S from '../koerper-skizzen.js';

export const titel = 'Körperberechnung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const P = Math.PI;
const cm = (v) => `${nk(v)} cm`;
const V = (o) => teil({ sym: 'V', einheit: 'cm^3', ...o });
const O = (o) => teil({ sym: 'O', einheit: 'cm^2', ...o });
const M = (o) => teil({ sym: 'M', einheit: 'cm^2', ...o });
const H = (o) => teil({ sym: 'h', einheit: 'cm', ...o });
const radiusNichtDurchmesser = 'Achte auf den Radius: Er ist der halbe Durchmesser.';

const quaderBild = (a, b, c, extra = {}) => S.quader({ l: a, b, h: c, tl: cm(a), tb: cm(b), th: cm(c), label: `Schrägbild eines Quaders, ${a} cm lang, ${b} cm breit, ${c} cm hoch`, ...extra });
const zylBild = (r, h, extra = {}) => S.zylinder({ r, h, tr: `r = ${cm(r)}`, th: `h = ${cm(h)}`, label: `Zylinder mit Radius ${r} cm und Höhe ${h} cm`, ...extra });
const kegBild = (r, h, extra = {}) => S.kegel({ r, h, tr: `r = ${cm(r)}`, th: `h = ${cm(h)}`, label: `Kegel mit Radius ${r} cm und Höhe ${h} cm`, ...extra });
const pyrBild = (a, h, extra = {}) => S.pyramide({ a, h, ta: `a = ${cm(a)}`, th: `h = ${cm(h)}`, label: `Quadratische Pyramide mit Grundkante ${a} cm und Höhe ${h} cm`, ...extra });
const prismaBild = (g, hg, l, extra = {}) => S.prisma3({ g, hg, l, tg: `g = ${cm(g)}`, th: cm(hg), tl: cm(l), label: `Dreiecksprisma mit Grundseite ${g} cm, Dreieckshöhe ${hg} cm und Länge ${l} cm`, ...extra });

// ---------- Würfel, Quader, Zylinder ----------
const PRISMEN = {
  leicht: [
    () => { const a = zufall(2, 9); return V({ titel: 'Würfel: Volumen', frage: `Ein Würfel hat die Kantenlänge ${a} cm. Wie groß ist sein Volumen?`, bild: quaderBild(a, a, a, { tb: '', th: '' }), soll: a ** 3, weg: `${a}^3`, tipps: ['\\(V = a \\cdot a \\cdot a\\)'], falsch: [[3 * a, '\\(a^3\\) heißt \\(a \\cdot a \\cdot a\\), nicht \\(3a\\).'], [6 * a * a, 'Das ist die Oberfläche.']] }); },
    () => { const a = zufall(3, 12), b = zufall(2, 9), c = zufall(2, 8); return V({ titel: 'Quader: Volumen', frage: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie groß ist sein Volumen?`, bild: quaderBild(a, b, c), soll: a * b * c, weg: `${a} \\cdot ${b} \\cdot ${c}`, tipps: ['\\(V = \\text{Länge} \\cdot \\text{Breite} \\cdot \\text{Höhe}\\)'] }); },
    () => { const a = zufall(2, 9); return O({ titel: 'Würfel: Oberfläche', frage: `Ein Würfel hat die Kantenlänge ${a} cm. Wie groß ist seine Oberfläche?`, bild: quaderBild(a, a, a, { tb: '', th: '' }), soll: 6 * a * a, weg: `6 \\cdot ${a}^2`, tipps: ['Ein Würfel hat sechs gleich große Quadrate.'], falsch: [[a ** 3, 'Das ist das Volumen.'], [4 * a * a, 'Es sind sechs Flächen, nicht vier.']] }); },
  ],
  mittel: [
    () => { const a = zufall(3, 12), b = zufall(2, 9), c = zufall(2, 8), o = 2 * (a * b + a * c + b * c); return O({ titel: 'Quader: Oberfläche', frage: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie groß ist seine Oberfläche?`, bild: quaderBild(a, b, c), soll: o, weg: `2 \\cdot (${a * b} + ${a * c} + ${b * c})`, tipps: ['Sechs Rechtecke, je zwei sind gleich.', '\\(O = 2(ab + ac + bc)\\)'], falsch: [[o / 2, 'Jede Fläche kommt zweimal vor.'], [a * b * c, 'Das ist das Volumen.']] }); },
    () => { const r = zufall(2, 8), h = zufall(3, 15); return V({ titel: 'Zylinder: Volumen', frage: `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Wie groß ist sein Volumen?`, bild: zylBild(r, h), soll: P * r * r * h, weg: `\\pi \\cdot ${r}^2 \\cdot ${h}`, tipps: ['\\(V = G \\cdot h\\), die Grundfläche ist ein Kreis.', '\\(V = \\pi r^2 h\\)'], falsch: [[2 * P * r * h, 'Radius quadrieren: \\(r^2\\), nicht \\(2r\\).']] }); },
    () => { const r = zufall(2, 8), h = zufall(3, 15); return M({ titel: 'Zylinder: Mantel', frage: `Eine Papprolle ist ein Zylinder ohne Boden und Deckel mit Radius ${r} cm und Höhe ${h} cm. Wie viel Pappe hat sie (Mantelfläche)?`, bild: zylBild(r, h), soll: 2 * P * r * h, weg: `2\\pi \\cdot ${r} \\cdot ${h}`, tipps: ['Abgerollt ist der Mantel ein Rechteck. Eine Seite ist der Kreisumfang.', '\\(M = 2\\pi r \\cdot h\\)'], falsch: [[P * r * r * h, 'Das ist das Volumen.']] }); },
  ],
  schwer: [
    () => { const d = 2 * zufall(2, 6), h = zufall(5, 15), r = d / 2, o = 2 * P * r * r + 2 * P * r * h; return O({ titel: 'Zylinder: Oberfläche', frage: `Eine geschlossene Dose hat den Durchmesser ${d} cm und die Höhe ${h} cm. Wie groß ist ihre Oberfläche?`, bild: zylBild(r, h, { tr: '', td: `d = ${cm(d)}` }), soll: o, weg: `2\\pi \\cdot ${r}^2 + 2\\pi \\cdot ${r} \\cdot ${h}`, tipps: ['Boden, Deckel und Mantel. Erst den Radius bestimmen.', '\\(O = 2\\pi r^2 + 2\\pi r h\\)'], falsch: [[2 * P * r * h, 'Das ist nur der Mantel. Boden und Deckel fehlen.'], [2 * P * d * d + 2 * P * d * h, radiusNichtDurchmesser]] }); },
    () => { const ra = zufall(4, 8), ri = ra - zufall(1, 2), l = 10 * zufall(2, 9), v = P * (ra * ra - ri * ri) * l; return V({ titel: 'Rohr', frage: `Ein Rohr hat außen den Radius ${ra} cm, innen den Radius ${ri} cm und ist ${l} cm lang. Wie viel Material (Volumen) steckt in der Rohrwand?`, bild: zylBild(ra, l > 4 * ra ? 4 * ra : l, { ri, tr: `${ra} cm außen, ${ri} cm innen`, th: cm(l), label: `Rohr mit Außenradius ${ra} cm, Innenradius ${ri} cm, Länge ${l} cm` }), soll: v, weg: `\\pi \\cdot (${ra}^2 - ${ri}^2) \\cdot ${l}`, tipps: ['Volumen des großen Zylinders minus Volumen des Lochs.', '\\(V = \\pi (r_a^2 - r_i^2) \\cdot h\\)'], falsch: [[P * (ra - ri) ** 2 * l, 'Erst beide Radien einzeln quadrieren, dann subtrahieren.']] }); },
    () => { const a = 10 * zufall(3, 8), b = 10 * zufall(2, 5), c = 10 * zufall(2, 4), l = (a * b * c) / 1000; return teil({ titel: 'Liter', frage: `Eine Kiste ist innen ${nk(a / 100)} m lang, ${b} cm breit und ${c * 10} mm hoch. Wie viele Liter passen hinein?`, bild: S.quader({ l: a, b, h: c, tl: `${nk(a / 100)} m`, tb: `${b} cm`, th: `${c * 10} mm`, label: 'Schrägbild der Kiste mit den drei Innenmaßen' }), sym: 'V', einheit: 'l', soll: l, weg: `${a / 10} \\cdot ${b / 10} \\cdot ${c / 10}`, tipps: ['Rechne alle Längen in dieselbe Einheit um.', '\\(1\\text{ l} = 1\\text{ dm}^3\\). Rechne also in dm.'] }); },
  ],
};

// ---------- Prisma, Pyramide, Kegel ----------
const SPITZ = {
  leicht: [
    () => { const G = 2 * zufall(5, 30), h = zufall(3, 12); return V({ titel: 'Prisma: Volumen', frage: `Ein Prisma hat die Grundfläche \\(G = ${G}\\,\\text{cm}^2\\) und die Höhe ${h} cm. Wie groß ist sein Volumen?`, soll: G * h, weg: `${G} \\cdot ${h}`, tipps: ['\\(V = G \\cdot h\\)'], falsch: [[(G * h) / 3, 'Das \\(\\frac13\\) gehört zu Pyramide und Kegel, nicht zum Prisma.']] }); },
    () => { const G = 3 * zufall(4, 30), h = zufall(3, 12); return V({ titel: 'Pyramide aus Grundfläche', frage: `Eine Pyramide hat die Grundfläche \\(G = ${G}\\,\\text{cm}^2\\) und die Höhe ${h} cm. Wie groß ist ihr Volumen?`, soll: (G * h) / 3, weg: `\\tfrac13 \\cdot ${G} \\cdot ${h}`, tipps: ['\\(V = \\frac13 G \\cdot h\\)'], falsch: [[G * h, 'Bei der Pyramide kommt der Faktor \\(\\frac13\\) dazu.']] }); },
    () => { const a = wahl([3, 6, 9]), h = zufall(4, 12); return V({ titel: 'Quadratische Pyramide', frage: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm. Wie groß ist ihr Volumen?`, bild: pyrBild(a, h), soll: (a * a * h) / 3, weg: `\\tfrac13 \\cdot ${a}^2 \\cdot ${h}`, tipps: ['Die Grundfläche ist ein Quadrat.', '\\(V = \\frac13 a^2 h\\)'], falsch: [[a * a * h, 'Bei der Pyramide kommt der Faktor \\(\\frac13\\) dazu.']] }); },
  ],
  mittel: [
    () => { const g = zufall(3, 10), hg = zufall(2, 8), h = zufall(4, 15); return V({ titel: 'Dreiecksprisma', frage: `Ein Prisma hat als Grundfläche ein Dreieck mit Grundseite ${g} cm und Höhe ${hg} cm. Das Prisma ist ${h} cm lang. Wie groß ist sein Volumen?`, bild: prismaBild(g, hg, h), soll: (g * hg * h) / 2, weg: `\\tfrac12 \\cdot ${g} \\cdot ${hg} \\cdot ${h}`, tipps: ['Berechne zuerst die Dreiecksfläche.', '\\(V = G \\cdot h\\) mit \\(G = \\frac12 g \\cdot h_g\\)'], falsch: [[g * hg * h, 'Die Dreiecksfläche ist nur halb so groß wie das Rechteck.']] }); },
    () => { const a = zufall(3, 10), h = zufall(4, 12); return V({ titel: 'Pyramide: Volumen', frage: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm. Wie groß ist ihr Volumen?`, bild: pyrBild(a, h), soll: (a * a * h) / 3, weg: `\\tfrac13 \\cdot ${a}^2 \\cdot ${h}`, tipps: ['\\(V = \\frac13 G \\cdot h\\) mit \\(G = a^2\\)'], falsch: [[a * a * h, 'Bei der Pyramide kommt der Faktor \\(\\frac13\\) dazu.']] }); },
    () => { const r = zufall(2, 7), h = zufall(4, 12); return V({ titel: 'Kegel: Volumen', frage: `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Wie groß ist sein Volumen?`, bild: kegBild(r, h), soll: (P * r * r * h) / 3, weg: `\\tfrac13 \\pi \\cdot ${r}^2 \\cdot ${h}`, tipps: ['Ein Kegel hat ein Drittel des Zylindervolumens.', '\\(V = \\frac13 \\pi r^2 h\\)'], falsch: [[P * r * r * h, 'Das wäre der Zylinder. Beim Kegel kommt \\(\\frac13\\) dazu.']] }); },
    () => { const a = 2 * zufall(2, 6), hs = zufall(a, a + 6), h = Math.sqrt(hs * hs - (a / 2) ** 2); return O({ titel: 'Pyramide: Oberfläche', frage: `Eine quadratische Pyramide hat die Grundkante ${a} cm. Jede Seitenfläche hat die Höhe \\(h_s = ${hs}\\) cm. Wie groß ist die Oberfläche?`, bild: pyrBild(a, h, { th: '', ths: `${cm(hs)}`, label: `Quadratische Pyramide mit Grundkante ${a} cm und Seitenflächenhöhe ${hs} cm` }), soll: a * a + 2 * a * hs, weg: `${a}^2 + 4 \\cdot \\tfrac12 \\cdot ${a} \\cdot ${hs}`, tipps: ['Grundfläche (Quadrat) und vier gleiche Dreiecke.', '\\(O = a^2 + 4 \\cdot \\frac12 a h_s\\)'], falsch: [[2 * a * hs, 'Das ist nur der Mantel. Die Grundfläche fehlt.']] }); },
  ],
  schwer: [
    () => { const r = zufall(3, 8), h = zufall(4, 12), s = Math.hypot(r, h); return O({ titel: 'Kegel: Oberfläche', frage: `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Wie groß ist seine Oberfläche?`, bild: kegBild(r, h, { ts: 's' }), soll: P * r * r + P * r * s, weg: `\\pi \\cdot ${r}^2 + \\pi \\cdot ${r} \\cdot \\sqrt{${r}^2 + ${h}^2}`, tipps: ['Für den Mantel brauchst du die Mantellinie \\(s\\).', '\\(s = \\sqrt{r^2 + h^2}\\), dann \\(O = \\pi r^2 + \\pi r s\\).'], falsch: [[P * r * r + P * r * h, 'Im Mantel steht die Mantellinie \\(s\\), nicht die Höhe.'], [P * r * s, 'Das ist nur der Mantel. Die Grundfläche fehlt.']] }); },
    () => { const a = wahl([6, 8, 10]), s = wahl([9, 10, 11, 12]), h = Math.sqrt(s * s - (a * a) / 2); return V({ titel: 'Pyramide aus der Seitenkante', frage: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Seitenkante \\(s = ${s}\\) cm. Wie groß ist ihr Volumen?`, bild: pyrBild(a, h, { th: 'h', ts: `s = ${cm(s)}`, label: `Quadratische Pyramide mit Grundkante ${a} cm und Seitenkante ${s} cm` }), soll: (a * a * h) / 3, weg: `\\tfrac13 \\cdot ${a}^2 \\cdot \\sqrt{${s}^2 - ${(a * a) / 2}}`, tipps: ['Die Höhe, die halbe Diagonale der Grundfläche und die Seitenkante bilden ein rechtwinkliges Dreieck.', 'Halbe Diagonale: \\(\\frac{a\\sqrt2}{2}\\). Also \\(h = \\sqrt{s^2 - \\frac{a^2}{2}}\\).'], falsch: [[(a * a * s) / 3, 'Die Seitenkante ist nicht die Höhe.'], [(a * a * Math.sqrt(s * s - (a * a) / 4)) / 3, 'Vom Mittelpunkt zur Ecke ist es die halbe Diagonale, nicht die halbe Kante.']] }); },
    () => { const a = 2 * zufall(2, 6), h = zufall(4, 12), hs = Math.hypot(h, a / 2); return M({ titel: 'Pyramide: Mantel', frage: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm. Wie groß ist ihre Mantelfläche?`, bild: pyrBild(a, h, { ths: 'h_s' }), soll: 2 * a * hs, weg: `4 \\cdot \\tfrac12 \\cdot ${a} \\cdot \\sqrt{${h}^2 + ${a / 2}^2}`, tipps: ['Jede Seitenfläche ist ein Dreieck. Dir fehlt seine Höhe \\(h_s\\).', '\\(h_s = \\sqrt{h^2 + (\\frac a2)^2}\\)'], falsch: [[2 * a * h, 'Die Seitenfläche liegt schräg. Ihre Höhe ist länger als \\(h\\).']] }); },
  ],
};

// ---------- Kugel ----------
const KUGEL = {
  leicht: [
    () => { const r = zufall(2, 9); return V({ titel: 'Kugel: Volumen', frage: `Eine Kugel hat den Radius ${r} cm. Wie groß ist ihr Volumen?`, bild: S.kugel({ tr: `r = ${cm(r)}` }), soll: (4 / 3) * P * r ** 3, weg: `\\tfrac43 \\pi \\cdot ${r}^3`, tipps: ['\\(V = \\frac43 \\pi r^3\\)'], falsch: [[4 * P * r * r, 'Das ist die Oberfläche.']] }); },
    () => { const r = zufall(2, 9); return O({ titel: 'Kugel: Oberfläche', frage: `Eine Kugel hat den Radius ${r} cm. Wie groß ist ihre Oberfläche?`, bild: S.kugel({ tr: `r = ${cm(r)}` }), soll: 4 * P * r * r, weg: `4\\pi \\cdot ${r}^2`, tipps: ['\\(O = 4\\pi r^2\\)'], falsch: [[(4 / 3) * P * r ** 3, 'Das ist das Volumen.']] }); },
  ],
  mittel: [
    () => { const d = 2 * zufall(3, 12); return O({ titel: 'Ball', frage: `Ein Ball hat den Durchmesser ${d} cm. Wie viel Leder braucht man für seine Oberfläche (ohne Verschnitt)?`, bild: S.kugel({ td: `d = ${cm(d)}` }), soll: P * d * d, weg: `4\\pi \\cdot ${d / 2}^2`, tipps: ['Erst den Radius: \\(r = \\frac d2\\).', '\\(O = 4\\pi r^2\\)'], falsch: [[4 * P * d * d, radiusNichtDurchmesser]] }); },
    () => { const d = 2 * zufall(2, 8), r = d / 2; return V({ titel: 'Kugel aus dem Durchmesser', frage: `Eine Kugel hat den Durchmesser ${d} cm. Wie groß ist ihr Volumen?`, bild: S.kugel({ td: `d = ${cm(d)}` }), soll: (4 / 3) * P * r ** 3, weg: `\\tfrac43 \\pi \\cdot ${r}^3`, tipps: ['Erst den Radius bestimmen.', '\\(V = \\frac43 \\pi r^3\\)'], falsch: [[(4 / 3) * P * d ** 3, radiusNichtDurchmesser]] }); },
    () => { const r = zufall(3, 9); return V({ titel: 'Halbkugel', frage: `Eine Schüssel hat innen die Form einer Halbkugel mit Radius ${r} cm. Wie groß ist ihr Volumen?`, bild: S.halbkugel({ tr: `r = ${cm(r)}` }), soll: (2 / 3) * P * r ** 3, weg: `\\tfrac12 \\cdot \\tfrac43 \\pi \\cdot ${r}^3`, tipps: ['Das ist die Hälfte einer Kugel.'], falsch: [[(4 / 3) * P * r ** 3, 'Das ist die ganze Kugel.']] }); },
  ],
  schwer: [
    () => { const r = zufall(3, 9); return O({ titel: 'Halbkugel: Oberfläche', frage: `Ein massiver Briefbeschwerer ist eine Halbkugel mit Radius ${r} cm. Wie groß ist seine gesamte Oberfläche?`, bild: S.halbkugel({ tr: `r = ${cm(r)}` }), soll: 3 * P * r * r, weg: `\\tfrac12 \\cdot 4\\pi \\cdot ${r}^2 + \\pi \\cdot ${r}^2`, tipps: ['Gewölbte Fläche und ebene Unterseite.', 'Die halbe Kugeloberfläche plus ein Kreis.'], falsch: [[2 * P * r * r, 'Die kreisförmige Unterseite fehlt.'], [4 * P * r * r, 'Das ist die ganze Kugel.']] }); },
    () => { const r = zufall(2, 9), o = 4 * r * r; return teil({ titel: 'Radius gesucht', frage: `Eine Kugel hat die Oberfläche \\(${o}\\pi\\) cm². Wie groß ist ihr Radius?`, sym: 'r', einheit: 'cm', soll: r, weg: `\\sqrt{\\frac{${o}\\pi}{4\\pi}}`, tipps: ['\\(O = 4\\pi r^2\\) nach \\(r\\) umstellen.', 'Teile durch \\(4\\pi\\), dann ziehe die Wurzel.'], falsch: [[r * r, 'Das ist \\(r^2\\). Ziehe noch die Wurzel.']] }); },
    () => { const r = zufall(2, 6); return teil({ titel: 'Umschmelzen', frage: `Eine Metallkugel mit Radius ${2 * r} cm wird eingeschmolzen. Wie viele Kugeln mit Radius ${r} cm kann man daraus gießen?`, sym: 'n', soll: 8, weg: `\\frac{${2 * r}^3}{${r}^3}`, tipps: ['Vergleiche die Volumen.', 'Der Faktor \\(\\frac43 \\pi\\) kürzt sich weg.'], falsch: [[2, 'Das Volumen wächst mit \\(r^3\\), nicht mit \\(r\\).'], [4, 'Flächen wachsen mit \\(r^2\\), Volumen mit \\(r^3\\).']] }); },
  ],
};

// ---------- zusammengesetzte Körper ----------
const stufenBild = (l, b, h1, l2, h2) => S.stufenkoerper({ l, b, h1, l2, h2, tl: cm(l), tb: cm(b), th1: cm(h1), tl2: cm(l2), th2: cm(h2), label: 'Stufenförmiger Körper aus zwei Quadern mit beschrifteten Kanten' });
const ZUSAMMEN = {
  leicht: [
    () => { const l = zufall(6, 10), b = zufall(3, 6), h1 = zufall(2, 4), l2 = zufall(2, l - 3), h2 = zufall(2, 4); return V({ titel: 'Stufe: Volumen', frage: `Der Körper besteht aus zwei Quadern. Unten: ${l} cm lang, ${h1} cm hoch. Oben links: ${l2} cm lang, ${h2} cm hoch. Beide sind ${b} cm breit. Wie groß ist das Volumen?`, bild: stufenBild(l, b, h1, l2, h2), soll: l * b * h1 + l2 * b * h2, weg: `${l} \\cdot ${b} \\cdot ${h1} + ${l2} \\cdot ${b} \\cdot ${h2}`, tipps: ['Zerlege in den unteren und den oberen Quader.', 'Beide Volumen berechnen und addieren.'], falsch: [[l * b * (h1 + h2), 'Der obere Quader ist kürzer als der untere.']] }); },
    () => { const a = zufall(3, 8), c = zufall(2, a - 1); return V({ titel: 'Zwei Würfel', frage: `Auf einem Würfel mit Kantenlänge ${a} cm steht ein kleinerer Würfel mit Kantenlänge ${c} cm. Wie groß ist das Volumen zusammen?`, bild: S.zweiWuerfel({ a, c, ta: cm(a), tc: cm(c) }), soll: a ** 3 + c ** 3, weg: `${a}^3 + ${c}^3`, tipps: ['Berechne jeden Würfel einzeln.'], falsch: [[(a + c) ** 3, 'Erst einzeln hoch drei rechnen, dann addieren.']] }); },
  ],
  mittel: [
    () => { const r = zufall(2, 6), h = zufall(5, 12), hk = zufall(2, 6); return V({ titel: 'Turm', frage: `Ein Turm besteht aus einem Zylinder (Radius ${r} m, Höhe ${h} m) und einem Kegeldach mit ${hk} m Höhe. Wie groß ist sein Rauminhalt?`, bild: S.turm({ r, h, hk, tr: `${r} m`, th: `${h} m`, thk: `${hk} m`, label: `Zylinder mit Radius ${r} m und Höhe ${h} m, darauf ein Kegel der Höhe ${hk} m` }), einheit: 'm^3', soll: P * r * r * h + (P * r * r * hk) / 3, weg: `\\pi \\cdot ${r}^2 \\cdot ${h} + \\tfrac13 \\pi \\cdot ${r}^2 \\cdot ${hk}`, tipps: ['Zerlege in Zylinder und Kegel.', 'Beim Kegel kommt \\(\\frac13\\) dazu.'], falsch: [[P * r * r * (h + hk), 'Das Dach ist ein Kegel. Sein Volumen bekommt den Faktor \\(\\frac13\\).']] }); },
    () => { const a = zufall(4, 10), h = zufall(3, 8), hp = 3 * zufall(1, 3); return V({ titel: 'Haus', frage: `Ein Modellhaus ist unten ein Quader mit quadratischer Grundfläche (Kante ${a} cm) und Höhe ${h} cm. Das Dach ist eine Pyramide mit Höhe ${hp} cm. Wie groß ist das Volumen?`, bild: S.haus({ a, h, hp, ta: cm(a), th: cm(h), thp: cm(hp) }), soll: a * a * h + (a * a * hp) / 3, weg: `${a}^2 \\cdot ${h} + \\tfrac13 \\cdot ${a}^2 \\cdot ${hp}`, tipps: ['Quader und Pyramide einzeln berechnen.', 'Pyramide: \\(\\frac13 a^2 h_P\\)'], falsch: [[a * a * (h + hp), 'Bei der Pyramide kommt \\(\\frac13\\) dazu.']] }); },
    () => { const r = zufall(2, 4), h = zufall(8, 13); return V({ titel: 'Eistüte', frage: `Eine Eistüte ist ein Kegel (Radius ${r} cm, Höhe ${h} cm). Sie ist gefüllt, oben sitzt noch eine Halbkugel Eis. Wie viel Eis ist es zusammen?`, bild: S.eis({ r, h, tr: cm(r), th: cm(h) }), soll: (P * r * r * h) / 3 + (2 / 3) * P * r ** 3, weg: `\\tfrac13 \\pi \\cdot ${r}^2 \\cdot ${h} + \\tfrac23 \\pi \\cdot ${r}^3`, tipps: ['Kegel und Halbkugel einzeln berechnen.', 'Halbkugel: \\(\\frac23 \\pi r^3\\)'], falsch: [[(P * r * r * h) / 3 + (4 / 3) * P * r ** 3, 'Oben sitzt nur eine halbe Kugel.']] }); },
  ],
  schwer: [
    () => { const r = zufall(2, 5), h = zufall(6, 12); return O({ titel: 'Silo', frage: `Ein Silo ist ein Zylinder (Radius ${r} m, Höhe ${h} m) mit einer Halbkugel als Dach. Wand und Dach werden gestrichen, der Boden nicht. Wie groß ist die Fläche?`, bild: S.turm({ r, h, hk: r, tr: `${r} m`, th: `${h} m`, dach: 'kuppel', label: `Zylinder mit Radius ${r} m und Höhe ${h} m, darauf eine Halbkugel` }), sym: 'A', einheit: 'm^2', soll: 2 * P * r * h + 2 * P * r * r, weg: `2\\pi \\cdot ${r} \\cdot ${h} + 2\\pi \\cdot ${r}^2`, tipps: ['Welche Flächen sieht man von außen? Zylindermantel und halbe Kugeloberfläche.', '\\(A = 2\\pi r h + \\frac12 \\cdot 4\\pi r^2\\)'], falsch: [[2 * P * r * h + 3 * P * r * r, 'Der Boden wird nicht gestrichen. Und zwischen Zylinder und Halbkugel liegt keine sichtbare Fläche.'], [2 * P * r * h + 4 * P * r * r, 'Das Dach ist nur eine halbe Kugel.']] }); },
    () => { const a = 2 * zufall(3, 6), h = zufall(4, 10), r = zufall(1, a / 2 - 1); return V({ titel: 'Quader mit Bohrung', frage: `Aus einem Quader mit quadratischer Grundfläche (Kante ${a} cm, Höhe ${h} cm) wird von oben ein zylinderförmiges Loch mit Radius ${r} cm ganz durchgebohrt. Wie groß ist das Restvolumen?`, bild: S.bohrung({ a, h, r, ta: cm(a), th: cm(h), tr: cm(r) }), soll: a * a * h - P * r * r * h, weg: `${a}^2 \\cdot ${h} - \\pi \\cdot ${r}^2 \\cdot ${h}`, tipps: ['Volumen des Quaders minus Volumen des Lochs.', 'Das Loch ist ein Zylinder mit derselben Höhe.'], falsch: [[a * a * h + P * r * r * h, 'Das Loch fehlt: abziehen, nicht addieren.']] }); },
    () => { const a = zufall(4, 8), c = zufall(2, a - 1); return O({ titel: 'Zwei Würfel: Oberfläche', frage: `Auf einen Würfel mit Kantenlänge ${a} cm wird ein Würfel mit Kantenlänge ${c} cm geklebt. Wie groß ist die Oberfläche des neuen Körpers?`, bild: S.zweiWuerfel({ a, c, ta: cm(a), tc: cm(c) }), soll: 6 * a * a + 4 * c * c, weg: `6 \\cdot ${a}^2 + 6 \\cdot ${c}^2 - 2 \\cdot ${c}^2`, tipps: ['An der Klebestelle ist nichts mehr zu sehen.', 'Von beiden Oberflächen zusammen gehen zweimal \\(' + c + '^2\\) ab.'], falsch: [[6 * a * a + 6 * c * c, 'Die Klebeflächen gehören nicht zur Oberfläche.'], [6 * a * a + 5 * c * c, 'Auch auf dem großen Würfel ist ein Stück verdeckt.']] }); },
  ],
};

// ---------- Rückwärtsaufgaben ----------
const RUECK = {
  leicht: [
    () => { const a = zufall(3, 9), b = zufall(2, 8), h = zufall(2, 12); return H({ titel: 'Quader: Höhe', frage: `Ein Quader hat das Volumen ${a * b * h} cm³. Er ist ${a} cm lang und ${b} cm breit. Wie hoch ist er?`, bild: quaderBild(a, b, h, { th: 'h = ?', label: `Schrägbild eines Quaders, ${a} cm lang, ${b} cm breit, Höhe gesucht` }), soll: h, weg: `\\frac{${a * b * h}}{${a} \\cdot ${b}}`, tipps: ['\\(V = a \\cdot b \\cdot h\\) nach \\(h\\) umstellen.'] }); },
    () => { const a = zufall(2, 9); return teil({ titel: 'Würfel: Kante', frage: `Ein Würfel hat die Oberfläche ${6 * a * a} cm². Wie lang ist eine Kante?`, sym: 'a', einheit: 'cm', soll: a, weg: `\\sqrt{\\frac{${6 * a * a}}{6}}`, tipps: ['Eine der sechs Flächen: \\(O : 6\\).', 'Die Kante ist die Wurzel aus dem Flächeninhalt.'], falsch: [[a * a, 'Das ist eine Fläche. Ziehe noch die Wurzel.']] }); },
    () => { const G = zufall(8, 40), h = zufall(3, 12); return H({ titel: 'Prisma: Höhe', frage: `Ein Prisma hat die Grundfläche ${G} cm² und das Volumen ${G * h} cm³. Wie hoch ist es?`, soll: h, weg: `\\frac{${G * h}}{${G}}`, tipps: ['\\(V = G \\cdot h\\) nach \\(h\\) umstellen.'] }); },
  ],
  mittel: [
    () => { const r = zufall(3, 6), l = wahl([0.5, 1, 1.5, 2]), h = (l * 1000) / (P * r * r); return H({ titel: 'Dose: Höhe', frage: `Eine zylinderförmige Dose mit Radius ${r} cm soll ${nk(l)} l fassen (1 l = 1000 cm³). Wie hoch muss sie sein?`, bild: zylBild(r, h, { th: 'h = ?', label: `Zylinder mit Radius ${r} cm, Höhe gesucht` }), soll: h, weg: `\\frac{${nt(l * 1000)}}{\\pi \\cdot ${r}^2}`, tipps: ['\\(V = \\pi r^2 h\\) nach \\(h\\) umstellen.', 'Teile das Volumen durch die Grundfläche.'] }); },
    () => { const a = zufall(3, 8), h = 3 * zufall(1, 5); return H({ titel: 'Pyramide: Höhe', frage: `Eine quadratische Pyramide mit Grundkante ${a} cm hat das Volumen ${(a * a * h) / 3} cm³. Wie hoch ist sie?`, bild: pyrBild(a, h, { th: 'h = ?', label: `Quadratische Pyramide mit Grundkante ${a} cm, Höhe gesucht` }), soll: h, weg: `\\frac{3 \\cdot ${(a * a * h) / 3}}{${a}^2}`, tipps: ['\\(V = \\frac13 a^2 h\\)', 'Mal 3, dann durch die Grundfläche.'], falsch: [[h / 3, 'Das Drittel vergessen: Du musst mit 3 multiplizieren.']] }); },
    () => { const r = zufall(2, 6), h = zufall(4, 14); return H({ titel: 'Zylinder: Höhe aus dem Mantel', frage: `Ein Zylinder mit Radius ${r} cm hat die Mantelfläche \\(${2 * r * h}\\pi\\) cm². Wie hoch ist er?`, bild: zylBild(r, h, { th: 'h = ?', label: `Zylinder mit Radius ${r} cm, Höhe gesucht` }), soll: h, weg: `\\frac{${2 * r * h}\\pi}{2\\pi \\cdot ${r}}`, tipps: ['\\(M = 2\\pi r h\\)', 'Teile durch den Umfang \\(2\\pi r\\).'] }); },
  ],
  schwer: [
    () => { const r = zufall(2, 9), h = zufall(5, 15), v = Math.round(P * r * r * h); const ist = Math.sqrt(v / (P * h)); return teil({ titel: 'Zylinder: Radius', frage: `Ein Zylinder ist ${h} cm hoch und fasst ${nk(v)} cm³. Wie groß ist sein Radius?`, sym: 'r', einheit: 'cm', soll: ist, weg: `\\sqrt{\\frac{${nt(v)}}{\\pi \\cdot ${h}}}`, tipps: ['\\(V = \\pi r^2 h\\) nach \\(r^2\\) umstellen.', 'Am Ende die Wurzel ziehen.'], falsch: [[v / (P * h), 'Das ist \\(r^2\\). Ziehe noch die Wurzel.']] }); },
    () => { const r = zufall(3, 8), h = zufall(5, 12), v = Math.round((P * r * r * h) / 3); return H({ titel: 'Kegel: Höhe', frage: `Ein Kegel mit Radius ${r} cm hat das Volumen ${nk(v)} cm³. Wie hoch ist er?`, bild: kegBild(r, h, { th: 'h = ?', label: `Kegel mit Radius ${r} cm, Höhe gesucht` }), soll: (3 * v) / (P * r * r), weg: `\\frac{3 \\cdot ${nt(v)}}{\\pi \\cdot ${r}^2}`, tipps: ['\\(V = \\frac13 \\pi r^2 h\\)', 'Mal 3, dann durch \\(\\pi r^2\\).'], falsch: [[v / (P * r * r), 'Das Drittel vergessen: mit 3 multiplizieren.']] }); },
    () => { const r = zufall(3, 8), h = zufall(4, 12), k = 2 * r * r + 2 * r * h; return H({ titel: 'Zylinder: Höhe aus der Oberfläche', frage: `Ein Zylinder mit Radius ${r} cm hat die Oberfläche \\(${k}\\pi\\) cm². Wie hoch ist er?`, bild: zylBild(r, h, { th: 'h = ?', label: `Zylinder mit Radius ${r} cm, Höhe gesucht` }), soll: h, weg: `\\frac{${k}\\pi - 2\\pi \\cdot ${r}^2}{2\\pi \\cdot ${r}}`, tipps: ['\\(O = 2\\pi r^2 + 2\\pi r h\\)', 'Ziehe erst Boden und Deckel ab, teile dann durch \\(2\\pi r\\).'], falsch: [[k / (2 * r), 'Boden und Deckel musst du zuerst abziehen.']] }); },
  ],
};

const TAB = { prismen: PRISMEN, spitz: SPITZ, kugel: KUGEL, zusammen: ZUSAMMEN, rueckwaerts: RUECK };

export const arten = [
  { id: 'prismen', titel: 'Würfel, Quader, Zylinder' },
  { id: 'spitz', titel: 'Prisma, Pyramide, Kegel' },
  { id: 'kugel', titel: 'Kugel und Halbkugel' },
  { id: 'zusammen', titel: 'Zusammengesetzte Körper' },
  { id: 'rueckwaerts', titel: 'Rückwärts: Kante, Höhe, Radius' },
];

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const s = stufen.includes(stufe) ? stufe : 'mittel';
  let gens;
  if (TAB[art]) gens = mischen(TAB[art][s]).slice(0, 3);
  else gens = mischen(Object.values(TAB)).slice(0, 4).map((t) => wahl(t[s]));
  return teilAufgabe('Berechne. Mit \\(\\pi\\) rechnest du am besten über die Taste am Taschenrechner.', gens.map((g) => g()));
}
