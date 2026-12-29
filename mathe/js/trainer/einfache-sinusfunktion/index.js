// Trainer (Realschule 10): y = sin x, y = a · sin x mit a > 0, Bogenmaß als Vielfaches von π/2
import { FARBEN } from '../../ui/grafik.js';
import { wahl, mischen, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Sinusfunktion';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'bogenmass', titel: 'Gradmaß und Bogenmaß' },
  { id: 'eigenschaften', titel: 'Eigenschaften von y = a · sin x' },
  { id: 'ablesen', titel: 'Am Graphen ablesen' },
  { id: 'sach', titel: 'Periodische Vorgänge' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return { bogenmass, eigenschaften, ablesen, sach }[art](stufe);
}

const zs = (o) => zahlSchritt({ tol: 0.006, ...o });
const z = (v) => dezTex(v, 2);
// k · π/2 als TeX
const pi = (k) => { if (k === 0) return '0'; const v = k < 0 ? '-' : '', b = Math.abs(k); return b % 2 ? `${v}\\frac{${b === 1 ? '' : b}\\pi}{2}` : `${v}${b === 2 ? '' : b / 2}\\pi`; };
const EIN = { mitte: { x: Math.PI, y: 0 }, einheiten: { x: 9.5, y: 8 } };
const SIN = { 0: 0, 1: 1, 2: 0, 3: -1 };
const s4 = (k) => SIN[((k % 4) + 4) % 4];

function bogenmass(stufe) {
  const ks = mischen({ leicht: [1, 2, 4], mittel: [1, 2, 3, 4, 6], schwer: [-1, -2, 3, 5, 6, 8] }[stufe]).slice(0, stufe === 'leicht' ? 2 : 3), hin = stufe === 'leicht' || Math.random() < 0.5;
  const erst = hin
    ? zs({ id: 'u', titel: 'Umrechnen', frage: 'Gib die Winkel im Bogenmaß an, zum Beispiel als \\(\\pi/2\\).', felder: ks.map((k) => ({ label: `${90 * k}^\\circ =`, soll: (k * Math.PI) / 2 })), tipps: ['\\(180^\\circ\\) entsprechen \\(\\pi\\).', '\\(90^\\circ\\) entsprechen \\(\\frac{\\pi}{2}\\).'], loesung: ks.map((k) => `\\(${90 * k}^\\circ = ${pi(k)}\\)`).join(', ') })
    : zs({ id: 'u', titel: 'Umrechnen', frage: 'Gib die Winkel im Gradmaß an.', felder: ks.map((k) => ({ label: `${pi(k)} =`, soll: 90 * k, nach: '^\\circ' })), tipps: ['\\(\\pi\\) entspricht \\(180^\\circ\\).'], loesung: ks.map((k) => `\\(${pi(k)} = ${90 * k}^\\circ\\)`).join(', ') });
  return folge({ text: 'Winkel kann man in Grad oder im Bogenmaß angeben. Ein Vollwinkel \\(360^\\circ\\) ist \\(2\\pi\\).', schritte: [erst,
    zs({ id: 's', titel: 'Sinuswerte', frage: 'Welche Werte hat der Sinus?', felder: ks.map((k) => ({ label: `\\sin\\left(${hin ? pi(k) : `${90 * k}^\\circ`}\\right) =`, soll: s4(k) })), tipps: ['Der Sinus ist bei \\(0^\\circ\\) null, bei \\(90^\\circ\\) am größten, bei \\(180^\\circ\\) wieder null.', 'Bei \\(270^\\circ\\) ist er \\(-1\\). Nach \\(360^\\circ\\) wiederholt sich alles.'], loesung: ks.map((k) => `\\(\\sin(${90 * k}^\\circ) = ${s4(k)}\\)`).join(', ') })] });
}

function eigenschaften(stufe) {
  const a = stufe === 'leicht' ? 1 : wahl(stufe === 'mittel' ? [2, 3, 4] : [0.5, 1.5, 2.5, 5]), f = (x) => a * Math.sin(x);
  const tex = `y = ${a === 1 ? '' : `${z(a)} \\cdot `}\\sin x`;
  const wert = zs({ id: 'w', titel: 'Wertebereich', frage: 'Wie groß ist der kleinste und wie groß der größte Funktionswert?', felder: [{ label: 'y_{min} =', soll: -a }, { label: 'y_{max} =', soll: a }], tipps: ['\\(\\sin x\\) liegt immer zwischen \\(-1\\) und \\(1\\).', ...(a === 1 ? [] : [`Alle Werte werden mit \\(${z(a)}\\) multipliziert.`])], loesung: `\\(${z(-a)} \\le y \\le ${z(a)}\\)` });
  const null_ = zs({ id: 'n', titel: 'Nullstellen', frage: 'Welche drei Nullstellen gibt es im Intervall \\(0 \\le x \\le 2\\pi\\)? Der Größe nach, zum Beispiel mit \\(\\pi\\).', felder: [0, 1, 2].map((k) => ({ label: `x_${k + 1} =`, soll: k * Math.PI })), tipps: ['Der Sinus ist bei jedem Vielfachen von \\(\\pi\\) null.'], loesung: '\\(0;\\ \\pi;\\ 2\\pi\\)' });
  const per = auswahlSchritt({ id: 'p', titel: 'Periode', frage: 'Nach welcher Länge wiederholt sich der Graph?', optionen: [{ id: '1', text: '\\(\\pi\\)' }, { id: '2', text: '\\(2\\pi\\)' }, ...(a === 1 ? [{ id: '3', text: '\\(4\\pi\\)' }] : [{ id: '3', text: `\\(${z(2 * a)}\\pi\\)` }])].filter((o, i, l) => l.findIndex((q) => q.text === o.text) === i), soll: '2', tipps: ['Eine volle Welle: einmal nach oben und einmal nach unten.', 'Der Faktor \\(a\\) ändert nur die Höhe.'], loesung: 'Die Periode ist \\(2\\pi\\).' });
  const hoch = zs({ id: 'h', titel: 'Höchster Punkt', frage: 'An welcher Stelle zwischen \\(0\\) und \\(2\\pi\\) ist \\(y\\) am größten, und an welcher am kleinsten?', felder: [{ label: 'x_{max} =', soll: Math.PI / 2 }, { label: 'x_{min} =', soll: 1.5 * Math.PI }], tipps: ['Denke an \\(90^\\circ\\) und \\(270^\\circ\\).'], loesung: '\\(x_{max} = \\frac{\\pi}{2}\\), \\(x_{min} = \\frac{3\\pi}{2}\\)' });
  const sym = auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie hat der Graph?', optionen: [{ id: 'y', text: 'achsensymmetrisch zur y-Achse' }, { id: 'p', text: 'punktsymmetrisch zum Ursprung' }], soll: 'p', tipps: ['Vergleiche \\(\\sin\\frac{\\pi}{2} = 1\\) und \\(\\sin\\left(-\\frac{\\pi}{2}\\right) = -1\\).'], loesung: 'punktsymmetrisch zum Ursprung' });
  const mono = reihenSchritt({ id: 'm', titel: 'Monotonie', frage: 'Steigt oder fällt der Graph?', reihen: [[0, 1, 's'], [1, 3, 'f'], [3, 4, 's']].map(([u, o, soll]) => ({ label: `von \\(${pi(u)}\\) bis \\(${pi(o)}\\)`, optionen: [{ id: 's', text: 'steigt' }, { id: 'f', text: 'fällt' }], soll })), tipps: ['Bis zum höchsten Punkt bei \\(\\frac{\\pi}{2}\\) geht es nach oben.'], loesung: 'steigt, fällt, steigt' });
  return folge({ text: 'Untersuche die Funktion im Intervall \\(0 \\le x \\le 2\\pi\\).', tex, grafik: { funktionen: stufe === 'leicht' ? [{ f, farbe: FARBEN[0] }] : [], punkte: [], ...EIN, einheiten: { x: 9.5, y: Math.max(6, 2.6 * a) } }, schritte: { leicht: [wert, null_, per], mittel: [wert, null_, hoch, per], schwer: [wert, hoch, mono, sym] }[stufe], grafikNach: (sid) => (sid === { leicht: 'p', mittel: 'p', schwer: 's' }[stufe] ? { funktionen: [{ f, farbe: FARBEN[0] }, ...(a === 1 ? [] : [{ f: Math.sin, farbe: FARBEN[4] }])] } : null) });
}

function ablesen(stufe) {
  const a = wahl({ leicht: [1, 2, 3], mittel: [2, 3, 4], schwer: [0.5, 1.5, 2.5, 3.5] }[stufe]), f = (x) => a * Math.sin(x);
  const as = zs({ id: 'a', titel: 'Faktor a', frage: 'Der Graph gehört zu \\(y = a \\cdot \\sin x\\). Wie groß ist \\(a\\)?', felder: [{ label: 'a =', soll: a }], tipps: ['Lies den höchsten Wert ab.'], falsch: [{ werte: [2 * a], hinweis: 'Miss nur von der x-Achse bis zum höchsten Punkt.' }], loesung: `\\(a = ${z(a)}\\)` });
  const k = wahl([1, 3]);
  const w = zs({ id: 'w', titel: 'Funktionswert', frage: `Welchen Wert hat die Funktion bei \\(x = ${pi(k)}\\)?`, felder: [{ label: 'y =', soll: a * s4(k) }], tipps: [`\\(${pi(k)}\\) entspricht \\(${90 * k}^\\circ\\).`], loesung: `\\(y = ${z(a)} \\cdot (${s4(k)}) = ${z(a * s4(k))}\\)` });
  const k2 = wahl([5, 6, 7, 8]);
  const weit = zs({ id: 'v', titel: 'Periode nutzen', frage: `Welchen Wert hat sie bei \\(x = ${pi(k2)}\\)?`, felder: [{ label: 'y =', soll: a * s4(k2) }], tipps: ['Ziehe \\(2\\pi\\) ab. Dort hat die Funktion denselben Wert.'], loesung: `\\(${pi(k2)} - 2\\pi = ${pi(k2 - 4)}\\), also \\(y = ${z(a * s4(k2))}\\)` });
  const g = 30, y30 = zs({ id: 'g', titel: 'Berechnen', frage: 'Berechne den Wert für \\(x = 30^\\circ\\).', felder: [{ label: 'y =', soll: a / 2 }], tipps: ['Stelle den Rechner auf Grad (DEG).', '\\(\\sin 30^\\circ = 0{,}5\\)'], loesung: `\\(y = ${z(a)} \\cdot 0{,}5 = ${z(a * Math.sin((g * Math.PI) / 180))}\\)` });
  return folge({ text: 'Untersuche den Graphen.', grafik: { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [], ...EIN, einheiten: { x: 9.5, y: Math.max(6, 2.6 * a) } }, schritte: { leicht: [as], mittel: [as, w], schwer: [as, weit, y30] }[stufe] });
}

const SACH = [
  { was: 'Die Schaukel', text: (a) => `Eine Schaukel schwingt hin und her. Der Abstand zur Ruhelage wird durch \\(y = ${z(a)} \\cdot \\sin x\\) beschrieben (y in Metern).`, a: [0.5, 1, 1.5], e: 'm' },
  { was: 'Der Schwimmer', text: (a) => `Ein Angelschwimmer bewegt sich mit den Wellen auf und ab. Seine Höhe über der ruhigen Wasserlinie ist \\(y = ${z(a)} \\cdot \\sin x\\) (y in Zentimetern).`, a: [4, 6, 8, 12], e: 'cm' },
  { was: 'Der Ton', text: (a) => `Eine Saite schwingt. Ihre Auslenkung wird durch \\(y = ${z(a)} \\cdot \\sin x\\) beschrieben (y in Millimetern).`, a: [0.5, 2, 3], e: 'mm' },
];
const VORGANG = [['Ebbe und Flut', 'ja'], ['Tageslänge über mehrere Jahre', 'ja'], ['Pendel einer Standuhr', 'ja'], ['Drehung eines Riesenrads', 'ja'], ['Gewicht eines Welpen im ersten Jahr', 'nein'], ['Füllstand einer Badewanne beim Einlassen', 'nein'], ['Länge einer brennenden Kerze', 'nein'], ['Stundenzeiger einer Uhr', 'ja'], ['Kilometerstand eines Autos', 'nein']];
function sach(stufe) {
  if (stufe === 'leicht') {
    let v; do v = mischen(VORGANG).slice(0, 4); while (new Set(v.map((q) => q[1])).size < 2);
    return folge({ text: 'Ein Vorgang heißt periodisch, wenn er sich in gleichen Abständen wiederholt.', schritte: [reihenSchritt({ id: 'p', titel: 'Periodisch?', frage: 'Welche Vorgänge sind periodisch?', reihen: v.map(([t, soll]) => ({ label: t, optionen: [{ id: 'ja', text: 'periodisch' }, { id: 'nein', text: 'nicht periodisch' }], soll })), tipps: ['Kommt derselbe Zustand immer wieder?'], loesung: v.map(([t, s]) => `${t}: ${s}`).join('; ') })] });
  }
  const S = wahl(SACH), a = wahl(S.a), f = (x) => a * Math.sin(x);
  const max = zs({ id: 'm', titel: 'Größter Ausschlag', frage: 'Wie groß ist der größte Wert von \\(y\\)?', felder: [{ label: 'y_{max} =', soll: a, nach: `\\text{ ${S.e}}` }], tipps: ['\\(\\sin x\\) wird höchstens 1.'], loesung: `\\(${z(a)}\\) ${S.e}` });
  const spanne = zs({ id: 's', titel: 'Ganzer Weg', frage: 'Wie weit liegen der höchste und der tiefste Wert auseinander?', felder: [{ label: 'd =', soll: 2 * a, nach: `\\text{ ${S.e}}` }], tipps: ['Von \\(-a\\) bis \\(+a\\).'], falsch: [{ werte: [a], hinweis: 'Das ist nur der Weg bis zur Mittellage.' }], loesung: `\\(2 \\cdot ${z(a)} = ${z(2 * a)}\\) ${S.e}` });
  const ruhe = zs({ id: 'r', titel: 'Mittellage', frage: 'Nach dem Start bei \\(x = 0\\): Bei welchem \\(x\\) ist \\(y\\) zum nächsten Mal null?', felder: [{ label: 'x =', soll: Math.PI }], tipps: ['Nullstellen der Sinusfunktion sind Vielfache von \\(\\pi\\).'], loesung: '\\(x = \\pi\\)' });
  const T = wahl([2, 4, 6]), n = wahl([30, 60, 120]);
  const anz = zs({ id: 'n', titel: 'Anzahl der Schwingungen', frage: `Eine volle Schwingung dauert ${T} Sekunden. Wie viele Schwingungen gibt es in ${n} Sekunden?`, felder: [{ label: 'n =', soll: n / T }], tipps: ['Teile die Zeit durch die Dauer einer Schwingung.'], loesung: `\\(${n} : ${T} = ${n / T}\\)` });
  return folge({ text: S.text(a), grafik: { funktionen: [], punkte: [], ...EIN, einheiten: { x: 9.5, y: Math.max(4, 2.6 * a) } }, schritte: stufe === 'mittel' ? [max, spanne] : [spanne, ruhe, anz], grafikNach: (sid) => (sid === (stufe === 'mittel' ? 's' : 'n') ? { funktionen: [{ f, farbe: FARBEN[0] }] } : null) });
}
