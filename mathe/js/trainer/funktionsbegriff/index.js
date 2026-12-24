// Trainer: Eigenschaften von Funktionen – Funktionsbegriff, Funktionswerte, Definitions- und Wertemenge, Symmetrie, Monotonie
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { FARBEN } from '../../ui/grafik.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt, termSchritt, stellen, fak, vz } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Eigenschaften von Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

// typische Fehlwerte, die nicht dem Sollwert entsprechen dürfen
const nur = (soll, liste) => liste.filter((f) => f.werte.every((v) => Number.isFinite(v)) && f.werte.some((v, i) => Math.abs(v - soll[i]) > 0.02));

const komma = (v) => String(v).replace('.', '{,}');
const opt = (liste) => liste.map(([id, text]) => ({ id, text }));

// ---------- Ist das eine Funktion? ----------
const REGEL = 'Funktion heißt: Zu jedem \\(x\\) gehört genau ein \\(y\\).';
const JN = opt([['ja', 'Ja, das ist eine Funktion'], ['nein', 'Nein, das ist keine Funktion']]);
const jnSchritt = (soll, tipps, loesung, hinweis) => auswahlSchritt({ id: 'f', titel: 'Funktion oder nicht?', frage: 'Ist das eine Funktion \\(x \\mapsto y\\)?', optionen: JN, soll, tipps, loesung, hinweise: { [soll === 'ja' ? 'nein' : 'ja']: hinweis } });

function tabelle() {
  const ja = Math.random() < 0.5;
  let xs; do xs = Array.from({ length: 5 }, () => zufall(-4, 6)); while (new Set(xs).size < 5);
  const ys = xs.map(() => zufall(-5, 9));
  ys[zufall(1, 4)] = ys[0]; // gleiche y-Werte sind erlaubt
  let x0 = null;
  if (!ja) { const i = zufall(0, 2), j = zufall(i + 2, 4); xs[j] = xs[i]; x0 = xs[i]; if (ys[j] === ys[i]) ys[j] = ys[i] + wahl([1, 2, -3]); }
  const tex = `\\begin{array}{c|ccccc} x & ${xs.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}`;
  const schritte = [jnSchritt(ja ? 'ja' : 'nein', [REGEL, 'Suche in der oberen Zeile nach einem \\(x\\)-Wert, der zweimal vorkommt.'],
    ja ? 'Jeder \\(x\\)-Wert kommt nur einmal vor. Dass zwei \\(y\\)-Werte gleich sind, ist erlaubt.' : `Zu \\(x = ${x0}\\) gehören zwei verschiedene \\(y\\)-Werte.`,
    ja ? 'Gleiche \\(y\\)-Werte sind erlaubt. Entscheidend ist, ob ein \\(x\\) zwei verschiedene \\(y\\) hat.' : 'Sieh dir die obere Zeile genau an: Ein \\(x\\)-Wert steht zweimal da.')];
  if (!ja) schritte.push(zahlSchritt({ id: 'x', titel: 'Begründung', frage: 'Welcher \\(x\\)-Wert hat zwei verschiedene \\(y\\)-Werte?', felder: [{ label: 'x =', soll: x0 }], tipps: ['Vergleiche die Einträge der oberen Zeile.', 'Gesucht ist die Zahl, die dort doppelt steht.'], loesung: `\\(x = ${x0}\\)` }));
  else { const i = zufall(1, 4); schritte.push(zahlSchritt({ id: 'y', titel: 'Wert ablesen', frage: `Welcher \\(y\\)-Wert gehört zu \\(x = ${xs[i]}\\)?`, felder: [{ label: 'y =', soll: ys[i] }], tipps: ['Suche den \\(x\\)-Wert in der oberen Zeile.', 'Der gesuchte Wert steht direkt darunter.'], loesung: `\\(y = ${ys[i]}\\)` })); }
  return folge({ text: 'Eine Zuordnung ist als Wertetabelle gegeben.', tex, schritte });
}

// Skizze im Fenster −4 … 4; stuecke = Punktlisten, ringe = [x, y, gefüllt]
function skizze(stuecke, ringe = []) {
  const U = 32, m = 140, px = (x) => (m + x * U).toFixed(1), py = (y) => (m - y * U).toFixed(1);
  let o = '';
  for (let i = -4; i <= 4; i++) o += `<line x1="${px(i)}" y1="12" x2="${px(i)}" y2="268" stroke="#e2e8f0"/><line x1="12" y1="${py(i)}" x2="268" y2="${py(i)}" stroke="#e2e8f0"/>`;
  o += `<line x1="8" y1="${m}" x2="270" y2="${m}" stroke="#475569" stroke-width="1.6"/><line x1="${m}" y1="272" x2="${m}" y2="10" stroke="#475569" stroke-width="1.6"/><path d="M276 ${m} l-9 -4 v8 z M${m} 4 l-4 9 h8 z" fill="#475569"/><text x="266" y="${m + 17}" font-size="13" fill="#475569">x</text><text x="${m + 9}" y="16" font-size="13" fill="#475569">y</text><text x="${px(1)}" y="${m + 15}" font-size="11" text-anchor="middle" fill="#475569">1</text><text x="${m - 7}" y="${+py(1) + 4}" font-size="11" text-anchor="end" fill="#475569">1</text>`;
  for (const p of stuecke) o += `<path d="M${p.map(([x, y]) => `${px(x)} ${py(y)}`).join(' L')}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>`;
  for (const [x, y, voll] of ringe) o += `<circle cx="${px(x)}" cy="${py(y)}" r="5" fill="${voll ? '#2563eb' : '#fff'}" stroke="#2563eb" stroke-width="2.5"/>`;
  return `<svg viewBox="0 0 280 280" width="100%" role="img" aria-label="Graph einer Zuordnung im Koordinatensystem" style="display:block;max-width:320px;margin:10px auto 0;font-family:Inter,system-ui,sans-serif">${o}</svg>`;
}
const linie = (g, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => g(a + ((b - a) * i) / n));
const BILDER = [
  { ja: true, bau: () => { const e = wahl([-3, -2, -1]), d = wahl([-1, 0, 1]); const w = Math.sqrt(2 * (3.6 - e)); return skizze([linie((x) => [x, 0.5 * (x - d) ** 2 + e], Math.max(-4, d - w), Math.min(4, d + w))]); } },
  { ja: true, bau: () => { const a = wahl([1.5, 2, 2.5]); return skizze([linie((x) => [x, a * Math.sin(x * 1.4)], -3.8, 3.8, 160)]); } },
  { ja: true, bau: () => { const d = wahl([-1, 0, 1]), e = wahl([-2, -1, 0]); return skizze([[[d - 3, e + 3], [d, e], [d + 3, e + 3]]]); } },
  { ja: true, bau: () => { const k = wahl([-1, 0, 1]), h = wahl([-1, 1]); return skizze([[[-3.8, h - 2], [k, h - 2]], [[k, h + 1], [3.8, h + 1]]], [[k, h - 2, true], [k, h + 1, false]]); } },
  { ja: false, bau: () => { const r = wahl([2, 2.5, 3]), d = wahl([-0.5, 0, 0.5]); return skizze([linie((t) => [d + r * Math.cos(t), r * Math.sin(t)], 0, 2 * Math.PI, 120)]); } },
  { ja: false, bau: () => { const e = wahl([-3, -2, -1]); return skizze([linie((y) => [0.6 * y * y + e, y], -3, 3)].map((l) => l.filter(([x]) => x <= 3.9))); } },
  { ja: false, bau: () => { const x = wahl([-3, -2, -1, 2, 3]); return skizze([[[x, -3.8], [x, 3.8]]]); } },
  { ja: false, bau: () => { const d = wahl([-0.5, 0, 0.5]); return skizze([linie((y) => [d + 0.45 * (y ** 3 - 4 * y), y], -2.7, 2.7, 140)]); } },
  { ja: false, bau: () => { const k = wahl([-1, 0, 1]); return skizze([[[-3.8, -1.5], [k, -1.5]], [[k, 1.5], [3.8, 1.5]]], [[k, -1.5, true], [k, 1.5, true]]); } },
];
function graphBild() {
  const ja = Math.random() < 0.5, b = wahl(BILDER.filter((x) => x.ja === ja));
  return folge({ text: `Sieh dir den Graphen an.${b.bau()}`, tex: null, schritte: [
    auswahlSchritt({ id: 't', titel: 'Prüfverfahren', frage: 'Wie prüfst du am Graphen, ob es eine Funktion ist?', optionen: opt([['w', 'Waagrechte Geraden: höchstens ein Schnittpunkt'], ['s', 'Senkrechte Geraden: höchstens ein Schnittpunkt'], ['u', 'Der Graph muss durch den Ursprung gehen']]), soll: 's', tipps: [REGEL, 'Alle Punkte mit demselben \\(x\\) liegen auf einer Geraden. In welche Richtung verläuft sie?'], loesung: 'Senkrechtentest: Alle Punkte mit gleichem \\(x\\) liegen auf einer senkrechten Geraden.' }),
    jnSchritt(ja ? 'ja' : 'nein', ['Senkrechtentest: Verschiebe in Gedanken eine senkrechte Gerade von links nach rechts.', 'Schneidet sie den Graphen an irgendeiner Stelle mehr als einmal, ist es keine Funktion. Achte bei Sprüngen auf gefüllte und leere Punkte.'],
      ja ? 'Jede senkrechte Gerade trifft den Graphen höchstens einmal. Ein leerer Punkt zählt nicht dazu.' : 'Es gibt eine senkrechte Gerade, die den Graphen mehr als einmal trifft. Zu diesem \\(x\\) gehören mehrere \\(y\\).',
      ja ? 'Prüfe mit senkrechten Geraden, nicht mit waagrechten. Ein leerer Punkt gehört nicht zum Graphen.' : 'Prüfe jede Stelle: Irgendwo liegen zwei Punkte des Graphen genau übereinander.'),
  ] });
}

const SAETZE = [
  ['Jeder Schülerin und jedem Schüler wird der eigene Geburtstag zugeordnet.', true], ['Jedem Tag im Jahr werden die Personen deiner Klasse zugeordnet, die an diesem Tag Geburtstag haben.', false],
  ['Jeder Seitenlänge eines Quadrats wird sein Flächeninhalt zugeordnet.', true], ['Jeder Zahl werden alle Zahlen mit demselben Betrag zugeordnet.', false],
  ['Jedem Zeitpunkt eines Tages wird die Temperatur an einem Thermometer zugeordnet.', true], ['Jeder Temperatur eines Tages werden die Uhrzeiten zugeordnet, zu denen sie gemessen wurde.', false],
  ['Jeder positiven Zahl wird ihr Kehrwert zugeordnet.', true], ['Jeder natürlichen Zahl werden ihre Teiler zugeordnet.', false],
  ['\\(y = |x|\\)', true], ['\\(x = y^2\\)', false], ['\\(y = x^2 - 4\\)', true], ['\\(x^2 + y^2 = 25\\)', false], ['\\(y = 3\\)', true], ['\\(x = 3\\)', false], ['\\(x = y^3\\)', true], ['\\(y^2 = 4x^2\\)', false],
];
function aussagen() {
  let l; do l = mischen(SAETZE).slice(0, 4); while (l.every((x) => x[1]) || l.every((x) => !x[1]));
  return folge({ text: 'Entscheide für jede Zuordnung \\(x \\mapsto y\\), ob sie eine Funktion ist.', tex: null, schritte: [
    auswahlSchritt({ id: 't', titel: 'Definition', frage: 'Wann ist eine Zuordnung eine Funktion?', optionen: mischen(opt([['x', 'Jedem \\(x\\) wird genau ein \\(y\\) zugeordnet.'], ['y', 'Jedes \\(y\\) gehört zu genau einem \\(x\\).'], ['r', 'Es gibt eine Rechenvorschrift mit \\(x\\).']])), soll: 'x', tipps: ['Denke an einen Automaten: Du gibst etwas ein und bekommst eine Antwort.', 'Zu einer Eingabe darf es nicht zwei verschiedene Ergebnisse geben.'], loesung: 'Jedem \\(x\\) wird genau ein \\(y\\) zugeordnet.' }),
    reihenSchritt({ id: 'r', titel: 'Funktion oder nicht?', frage: 'Funktion oder keine Funktion?', reihen: l.map(([t, ja]) => ({ label: t, soll: ja ? 'j' : 'n', optionen: opt([['j', 'Funktion'], ['n', 'keine Funktion']]), hinweis: `Prüfe noch einmal „${t}“: Kann zu einem Ausgangswert mehr als ein Wert gehören?` })),
      tipps: [REGEL, 'Suche bei jeder Zuordnung ein Beispiel: Setze eine Zahl ein und zähle, wie viele Partner sie hat.'], loesung: l.map(([t, ja]) => `${t} → ${ja ? 'Funktion' : 'keine Funktion'}`).join('<br>') }),
  ] });
}
const zuordnung = (stufe) => (stufe === 'leicht' ? tabelle() : stufe === 'mittel' ? graphBild() : aussagen());

// ---------- Monotonie ----------
const MONO = opt([['s', 'streng monoton steigend'], ['f', 'streng monoton fallend'], ['k', 'weder noch']]);
function monotonie(stufe) {
  if (stufe === 'leicht') {
    const steigt = Math.random() < 0.5, typ = wahl(['lin', 'exp', 'kub']);
    const m = wahl([0.5, 1, 2, 3]), n = zufall(-3, 3), basis = wahl([2, 3]);
    const g = { lin: [`f(x) = ${steigt ? (m === 1 ? '' : komma(m)) : m === 1 ? '-' : komma(-m)}x${n ? vz(n) : ''}`, (x) => (steigt ? m : -m) * x + n],
      exp: [`f(x) = ${steigt ? basis : `\\left(\\tfrac{1}{${basis}}\\right)`}^{x}${n ? vz(n) : ''}`, (x) => basis ** (steigt ? x : -x) + n],
      kub: [`f(x) = ${steigt ? '' : '-'}x^3${n ? vz(n) : ''}`, (x) => (steigt ? 1 : -1) * x ** 3 + n] }[typ];
    return folge({ text: 'Untersuche die Monotonie.', tex: g[0], grafik: { funktionen: [], punkte: [], einheiten: { x: 10, y: 12 }, mitte: { x: 0, y: n } }, grafikNach: () => ({ funktionen: [{ f: g[1], farbe: FARBEN[0] }] }), schritte: [
      zahlSchritt({ id: 'w', titel: 'Werte vergleichen', frage: `Berechne \\(f(0)\\) und \\(f(2)\\)${[g[1](0), g[1](2)].some((v) => Math.abs(v * 100 - Math.round(v * 100)) > 1e-7) ? ' (als Bruch oder auf zwei Nachkommastellen)' : ''}.`, felder: [{ label: 'f(0) =', soll: g[1](0) }, { label: 'f(2) =', soll: g[1](2) }], tol: 0.006, tipps: ['Setze nacheinander 0 und 2 ein.', 'Beachte Vorzeichen und bei Potenzen die Reihenfolge: erst potenzieren.'], loesung: `\\(f(0) = ${komma(+g[1](0).toFixed(3))}\\), \\(f(2) = ${komma(+g[1](2).toFixed(3))}\\)` }),
      auswahlSchritt({ id: 'm', titel: 'Monotonie', frage: 'Wie verhält sich \\(f\\) auf ganz \\(\\mathbb{R}\\)?', optionen: MONO, soll: steigt ? 's' : 'f', tipps: ['Steigend: Größeres \\(x\\) liefert immer ein größeres \\(f(x)\\).', 'Vergleiche deine beiden Werte und denke an die Form des Graphen.'], loesung: `${steigt ? 'streng monoton steigend' : 'streng monoton fallend'}` }),
    ] });
  }
  const d = nichtNull(-3, 3), e = zufall(-3, 3), a = wahl([1, -1, 2, -2, 0.5]);
  const rand = (op) => `\\(x ${op} ${d}\\)`;
  const opts = mischen(opt([['ge', rand('\\ge')], ['le', rand('\\le')], ['m', `\\(x \\ge ${-d}\\)`], ['e', `\\(x \\ge ${e === d || e === -d ? Math.abs(d) + 4 : e}\\)`]]));
  if (stufe === 'mittel') {
    const steigend = Math.random() < 0.5, soll = (a > 0) === steigend ? 'ge' : 'le';
    const f = (x) => a * (x - d) ** 2 + e;
    const tex = `f(x) = ${a === 1 ? '' : a === -1 ? '-' : komma(a)}(x${vz(-d)})^2${e ? vz(e) : ''}`;
    return folge({ text: 'Bestimme ein Monotonieintervall der quadratischen Funktion.', tex, grafik: { funktionen: [], punkte: [], einheiten: { x: 12, y: 12 }, mitte: { x: d, y: e } }, grafikNach: (sid) => (sid === 'i' ? { funktionen: [{ f, farbe: FARBEN[0] }] } : null), schritte: [
      zahlSchritt({ id: 's', titel: 'Scheitelpunkt', frage: 'Gib den Scheitelpunkt an.', felder: [{ label: 'x_S =', soll: d }, { label: 'y_S =', soll: e }], tipps: ['Die Funktion steht in Scheitelpunktform.', 'In der Klammer steht \\(x - x_S\\).'], falsch: [{ werte: [-d, e], hinweis: 'In der Klammer kehrt sich das Vorzeichen um.' }], loesung: `\\(S(${d} \\mid ${e})\\)` }),
      auswahlSchritt({ id: 'i', titel: 'Intervall', frage: `Für welche \\(x\\) ist \\(f\\) streng monoton ${steigend ? 'steigend' : 'fallend'}?`, optionen: opts, soll, tipps: ['Am Scheitel wechselt die Richtung.', `Die Parabel ist nach ${a > 0 ? 'oben' : 'unten'} geöffnet. Was passiert links und rechts vom Scheitel?`], loesung: `\\(f\\) ist streng monoton ${steigend ? 'steigend' : 'fallend'} für \\(x ${soll === 'ge' ? '\\ge' : '\\le'} ${d}\\).` }),
    ] });
  }
  // schwer: Graph mit Hoch- und Tiefpunkt
  const x1 = zufall(-3, 0), x2 = x1 + wahl([2, 3, 4]), v = wahl([1, -1]), m = (x1 + x2) / 2;
  const roh = (x) => (x - m) ** 3 / 3 - ((x2 - x1) / 2) ** 2 * (x - m);
  const k = 2.5 / Math.abs(roh(x1)), f = (x) => v * k * roh(x) + e;
  const I = (p, q) => `\\([${p};\\ ${q}]\\)`;
  const steigend = v < 0; // zwischen den Extremstellen
  return folge({ text: `Der Graph von \\(f\\) hat genau zwei Extrempunkte, und zwar bei \\(x = ${x1}\\) und \\(x = ${x2}\\).`, tex: null, grafik: { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [{ x: x1, y: f(x1), farbe: '#0f172a' }, { x: x2, y: f(x2), farbe: '#0f172a' }], einheiten: { x: 11, y: 10 }, mitte: { x: m, y: e } }, schritte: [
    auswahlSchritt({ id: 'i', titel: 'Zwischen den Extremstellen', frage: `Wie verhält sich \\(f\\) auf ${I(x1, x2)}?`, optionen: MONO, soll: steigend ? 's' : 'f', tipps: ['Verfolge den Graphen von links nach rechts.', 'Geht es zwischen den beiden markierten Punkten bergauf oder bergab?'], loesung: steigend ? 'streng monoton steigend' : 'streng monoton fallend' }),
    auswahlSchritt({ id: 'g', titel: 'Größtes Intervall', frage: `Auf welchem Bereich ist \\(f\\) außerdem streng monoton ${steigend ? 'fallend' : 'steigend'}?`, optionen: mischen(opt([['a', `für \\(x \\le ${x1}\\) und für \\(x \\ge ${x2}\\), jeweils für sich`], ['b', `nur für \\(x \\le ${x1}\\)`], ['c', `für \\(x \\ge ${x1}\\)`], ['d', `für \\(x \\le ${x2}\\)`]])), soll: 'a', tipps: ['Sieh dir die Bereiche links vom ersten und rechts vom zweiten Extrempunkt an.', 'Monotonie ändert sich nur an den Extremstellen.'], hinweise: { b: 'Rechts vom zweiten Extrempunkt gilt es auch.' }, loesung: `für \\(x \\le ${x1}\\) und für \\(x \\ge ${x2}\\)` }),
  ] });
}

// ---------- Funktionswerte und Umkehrfrage ----------
function werteLeicht() {
  const m = wahl([2, 3, 4, 5, -2, -3]), b = nichtNull(-6, 6), p = zufall(2, 5), x0 = nichtNull(-4, 6);
  const tex = `f(x) = ${m}x${vz(b)}`;
  return folge({ text: 'Gegeben ist eine Funktion.', tex, schritte: [
    zahlSchritt({ id: 'w', titel: 'Funktionswert', frage: `Berechne \\(f(${p})\\).`, felder: [{ label: `f(${p}) =`, soll: m * p + b }], tipps: [`Ersetze \\(x\\) durch \\(${p}\\).`, 'Punkt vor Strich.'], loesung: `\\(f(${p}) = ${m} \\cdot ${p}${vz(b)} = ${m * p + b}\\)` }),
    zahlSchritt({ id: 'u', titel: 'Umkehrfrage', frage: `Für welches \\(x\\) gilt \\(f(x) = ${m * x0 + b}\\)?`, felder: [{ label: 'x =', soll: x0 }], tipps: ['Setze den Term gleich der Zahl und löse nach \\(x\\) auf.', `\\(${tex.slice(7)} = ${m * x0 + b}\\)`], loesung: `\\(${m}x = ${m * x0} \\Rightarrow x = ${x0}\\)` }),
  ] });
}
function werteMittel() {
    const a = wahl([-3, -2, -1, 2, 3, 1]), b = zufall(-6, 6), q = zufall(1, 4), x0 = zufall(1, 4);
    let p; do p = zufall(-3, 4); while (p === -q); // sonst zweimal dieselbe Frage
    const f = (x) => a * x * x + b, c = f(x0);
    const vq = (x) => a * -(x * x) + b, qa = (x) => (a * x) ** 2 + b, lin = (x) => a * 2 * x + b;
    return folge({ text: 'Gegeben ist eine Funktion.', tex: `f(x) = ${fak(a)}x^2${b === 0 ? '' : vz(b).replace(/^ /, ' ')}`, schritte: [
      zahlSchritt({ id: 'w', titel: 'Funktionswerte', frage: `Berechne \\(f(${p})\\) und \\(f(-${q})\\).`, felder: [{ label: `f(${p}) =`, soll: f(p) }, { label: `f(-${q}) =`, soll: f(-q) }], falsch: nur([f(p), f(-q)], [
        { werte: [f(p), vq(-q)], hinweis: 'Setze negative Zahlen in Klammern ein: \\((-x)^2\\) ist positiv, nicht \\(-x^2\\).' },
        { werte: [qa(p), qa(-q)], hinweis: 'Das Quadrat gehört nur zu \\(x\\), nicht zum Faktor davor: erst \\(x^2\\) rechnen, dann mit der Zahl vor \\(x^2\\) malnehmen.' },
        { werte: [lin(p), lin(-q)], hinweis: '\\(x^2\\) heißt \\(x \\cdot x\\), nicht \\(2 \\cdot x\\).' },
        { werte: [f(p) - b, f(-q) - b], hinweis: 'Die Zahl am Ende des Terms gehört auch zum Funktionswert: Sie wird zuletzt addiert.' },
      ]),
      tipps: ['Den Wert für \\(x\\) einsetzen (Klammern bei negativen Zahlen!).', `Setze \\(x = ${p}\\) und \\(x = -${q}\\) in \\(${fak(a)}x^2${b === 0 ? '' : vz(b)}\\) ein: erst quadrieren${a === 1 ? '' : a === -1 ? ', dann das Vorzeichen umdrehen' : `, dann mit \\(${a}\\) malnehmen`}${b ? `, dann \\(${Math.abs(b)}\\) ${b > 0 ? 'addieren' : 'subtrahieren'}` : ''}.`], loesung: `\\(f(${p}) = ${f(p)}\\), \\(f(-${q}) = ${f(-q)}\\)` }),
      zahlSchritt({ id: 'u', titel: 'Umkehrfrage', frage: `Für welches \\(x > 0\\) gilt \\(f(x) = ${c}\\)?`, felder: [{ label: 'x =', soll: x0 }], falsch: nur([x0], [
        { werte: [Math.sqrt(c / a)], hinweis: 'Zuerst die Zahl am Ende des Terms auf die andere Seite bringen, dann erst durch den Faktor vor \\(x^2\\) teilen.' },
        { werte: [(c - b) / a], hinweis: 'Das ist \\(x^2\\). Ziehe noch die Wurzel.' },
        { werte: [Math.sqrt(c - b)], hinweis: 'Teile auch durch den Faktor vor \\(x^2\\), bevor du die Wurzel ziehst.' },
        { werte: [(c - b) / a / 2], hinweis: 'Das Gegenteil von \\(x^2\\) ist die Wurzel, nicht das Halbieren.' },
        { werte: [-x0], hinweis: 'Die Aufgabe verlangt \\(x > 0\\). Die negative Lösung gehört nicht dazu.' },
      ]), tipps: ['Gleichung \\(f(x) = c\\) nach \\(x\\) auflösen.', `Löse \\(${fak(a)}x^2${b === 0 ? '' : vz(b)} = ${c}\\): ${[b === 0 ? '' : `\\(${Math.abs(b)}\\) ${b > 0 ? 'subtrahieren' : 'addieren'}`, a === 1 ? '' : `durch \\(${a}\\) teilen`, 'die Wurzel ziehen'].filter(Boolean).join(', dann ')}.`], loesung: `\\(${a === 1 ? '' : `${fak(a)}x^2 = ${c - b} \\Rightarrow `}x^2 = ${(c - b) / a} \\Rightarrow x = ${x0}\\)` }),
    ] });
}
function werteSchwer() {
  const d = nichtNull(-4, 4), r = zufall(1, 4), e = zufall(-6, 3), a = wahl([1, 2, -1]);
  const f = (x) => a * (x - d) ** 2 + e, c = a * r * r + e, h = zufall(1, 3);
  const tex = `f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(x${vz(-d)})^2${e ? vz(e) : ''}`;
  return folge({ text: 'Gegeben ist eine Funktion.', tex, schritte: [
    zahlSchritt({ id: 'u', titel: 'Umkehrfrage', frage: `Für welche \\(x\\) gilt \\(f(x) = ${c}\\)? Gib die kleinere Lösung zuerst an.`, felder: [{ label: 'x_1 =', soll: d - r }, { label: 'x_2 =', soll: d + r }], tipps: ['Löse die Gleichung nach der Klammer auf, ohne auszumultiplizieren.', `\\((x${vz(-d)})^2 = ${r * r}\\). Beim Wurzelziehen gibt es zwei Vorzeichen.`], falsch: [{ werte: [-d - r, -d + r], hinweis: 'Vorzeichen: Löse die Klammer sorgfältig nach \\(x\\) auf.' }], loesung: `\\((x${vz(-d)})^2 = ${r * r} \\Rightarrow x${vz(-d)} = \\pm ${r}\\), also \\(x_1 = ${d - r}\\), \\(x_2 = ${d + r}\\)` }),
    zahlSchritt({ id: 'w', titel: 'Differenz von Werten', frage: `Um wie viel ändert sich der Funktionswert von \\(x = ${d}\\) bis \\(x = ${d + h}\\)? Berechne \\(f(${d + h}) - f(${d})\\).`, felder: [{ label: 'f(b) - f(a) =', soll: f(d + h) - f(d) }], tipps: ['Berechne beide Funktionswerte einzeln.', 'Ziehe den ersten vom zweiten ab. Achte auf Vorzeichen.'], loesung: `\\(${f(d + h)} - ${f(d) < 0 ? `(${f(d)})` : f(d)} = ${f(d + h) - f(d)}\\)` }),
  ] });
}

// ---------- Definitions- und Wertemenge ----------
// Ungleichungen als Menge schreiben (D = x ≥ 5 wäre keine Menge)
const alsMenge = (s) => (/^[xy] /.test(s) ? `\\{${s[0]} \\in \\mathbb{R} \\mid ${s}\\}` : s);
const mengenOpt = (r, liste) => mischen([...new Set([r, ...liste])].slice(0, 4)).map((t) => ({ id: t, text: `\\(${t}\\)` }));
function dw(tex, D, W, andereD, andereW, tippsD, tippsW) {
  return folge({ text: 'Bestimme Definitions- und Wertemenge.', tex, schritte: [
    auswahlSchritt({ id: 'd', titel: 'Definitionsmenge', frage: 'Welche \\(x\\)-Werte sind erlaubt?', optionen: mengenOpt(D, andereD), soll: D, tipps: tippsD, loesung: `\\(D = ${alsMenge(D)}\\)` }),
    auswahlSchritt({ id: 'w', titel: 'Wertemenge', frage: 'Welche \\(y\\)-Werte kommen vor?', optionen: mengenOpt(W, andereW), soll: W, tipps: tippsW, loesung: `\\(W = ${alsMenge(W)}\\)` }),
  ] });
}
function mengenLeicht() {
  const c = nichtNull(-5, 5), R = '\\mathbb{R}';
  const typ = wahl(['quad', 'wurzel', 'betrag']);
  if (typ === 'wurzel') return dw(`f(x) = \\sqrt{x}${vz(c)}`, 'x \\ge 0', `y \\ge ${c}`, [R, `x \\ge ${c}`, `x \\ge ${-c}`], ['y \\ge 0', R, `y \\ge ${-c}`], ['Unter der Wurzel darf nichts Negatives stehen.', 'Unter der Wurzel steht nur \\(x\\).'], ['Welches ist der kleinste Wert von \\(\\sqrt{x}\\)?', 'Die Zahl außerhalb der Wurzel verschiebt alle Werte.']);
  const q = typ === 'quad';
  return dw(`f(x) = ${q ? 'x^2' : '|x|'}${vz(c)}`, R, `y \\ge ${c}`, [`x \\ge 0`, `x \\ge ${c}`, `\\mathbb{R} \\setminus \\{0\\}`], ['y \\ge 0', R, `y \\le ${c}`], ['Gibt es eine Zahl, die man nicht einsetzen darf?', 'Es gibt weder Nenner noch Wurzel.'], [`Welchen kleinsten Wert hat \\(${q ? 'x^2' : '|x|'}\\)?`, 'Die addierte Zahl verschiebt den Graphen nach oben oder unten.']);
}
function mengenMittel() {
    const m = nichtNull(-4, 5), c = nichtNull(-5, 5);
    const arten = [
      { f: `f(x) = \\frac{1}{x ${m < 0 ? '+' : '-'} ${Math.abs(m) || ''}}`, ok: m !== 0, D: `\\mathbb{R} \\setminus \\{${m}\\}`, W: '\\mathbb{R} \\setminus \\{0\\}', fd: 'Der Nenner darf nicht 0 sein.', art: 'hyp', d2: `Für welches \\(x\\) ist der Nenner \\(x ${m < 0 ? '+' : '-'} ${Math.abs(m)}\\) gleich 0? Diese Zahl ist verboten.`, w2: 'Kann der Bruch jemals 0 werden? Kann er negativ werden?' },
      { f: `f(x) = \\sqrt{x ${m < 0 ? '+' : '-'} ${Math.abs(m)}}`, ok: m !== 0, D: `x \\ge ${m}`, W: 'y \\ge 0', fd: 'Unter der Wurzel darf nichts Negatives stehen.', art: 'wurzel', d2: `Es muss \\(x ${m < 0 ? '+' : '-'} ${Math.abs(m)} \\ge 0\\) gelten. Löse diese Ungleichung nach \\(x\\).`, w2: 'Welchen kleinsten Wert kann eine Wurzel annehmen? Wird sie auch beliebig groß?' },
      { f: `f(x) = x^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}`, ok: c !== 0, D: '\\mathbb{R}', W: `y \\ge ${c}`, fd: 'Ein Quadrat ist nie negativ.', art: 'quad', d2: 'Ein Nenner oder eine Wurzel kommt nicht vor: Du darfst jede Zahl einsetzen.', w2: 'Setze \\(x = 0\\) ein und überlege: Ist \\(x^2\\) größer oder gleich 0? Was bewirkt die addierte Zahl?' },
    ].filter((x) => x.ok);
    const g = wahl(arten);
    const falsche = (r, liste) => mischen([...new Set([r, ...liste])]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
    const alleD = ['\\mathbb{R}', `\\mathbb{R} \\setminus \\{${m}\\}`, `x \\ge ${m}`, `x \\gt ${m}`];
    const alleW = ['\\mathbb{R}', '\\mathbb{R} \\setminus \\{0\\}', 'y \\ge 0', `y \\ge ${c}`, `y \\le ${c}`];
    const HD = {
      hyp: { '\\mathbb{R}': 'Durch 0 darf man nicht teilen. Eine Stelle muss ausgeschlossen werden.', [`x \\ge ${m}`]: 'Es gibt keine Wurzel. Links der Stelle ist die Funktion durchaus definiert, nur die Nullstelle des Nenners ist verboten.', [`x \\gt ${m}`]: 'Links der Stelle ist die Funktion auch definiert, nur die Nullstelle des Nenners selbst ist verboten.' },
      wurzel: { '\\mathbb{R}': 'Unter der Wurzel darf keine negative Zahl stehen, das schränkt \\(x\\) ein.', [`\\mathbb{R} \\setminus \\{${m}\\}`]: 'Es gibt keinen Nenner. Die Einschränkung kommt von der Wurzel: Der Term darunter darf nicht negativ werden.', [`x \\gt ${m}`]: 'Unter der Wurzel darf auch 0 stehen (\\(\\sqrt{0} = 0\\)), die Randstelle gehört also dazu.' },
      quad: { [`\\mathbb{R} \\setminus \\{${m}\\}`]: 'Es wird nicht durch einen Term geteilt, eine verbotene Stelle gibt es nicht.', [`x \\ge ${m}`]: 'Es kommt keine Wurzel vor, die \\(x\\) einschränken würde.', [`x \\gt ${m}`]: 'Es kommt keine Wurzel vor, die \\(x\\) einschränken würde.' },
    }[g.art];
    const HW = {
      hyp: { '\\mathbb{R}': 'Der Bruch wird nie 0, denn der Zähler ist 1. Der Wert 0 fehlt.', 'y \\ge 0': 'Für \\(x\\) links der verbotenen Stelle ist der Nenner negativ, der Bruch also auch.', [`y \\ge ${c}`]: 'Diese Schranke gehört zu einer Parabel \\(x^2 + c\\), nicht zu dieser Funktion.', [`y \\le ${c}`]: 'Diese Schranke gehört zu einer Parabel \\(x^2 + c\\), nicht zu dieser Funktion.' },
      wurzel: { '\\mathbb{R}': 'Eine Wurzel liefert nie negative Werte.', '\\mathbb{R} \\setminus \\{0\\}': 'Der Wert 0 wird angenommen, nämlich am Rand des Definitionsbereichs (\\(\\sqrt{0} = 0\\)).', [`y \\ge ${c}`]: 'Der kleinste Wert einer Wurzel ist 0, hier ohne addierte Zahl.', [`y \\le ${c}`]: 'Die Wurzel wächst immer weiter, die Werte sind nach oben nicht begrenzt.' },
      quad: { '\\mathbb{R}': 'Ein Quadrat ist nie negativ, die Werte haben also eine untere Grenze.', '\\mathbb{R} \\setminus \\{0\\}': 'Die Wertemenge hat eine untere Grenze. Es geht nicht um einen ausgeschlossenen Wert.', 'y \\ge 0': 'Das gilt nur für \\(x^2\\) allein. Die addierte Zahl verschiebt die ganze Parabel nach oben oder unten.', [`y \\le ${c}`]: 'Die Parabel ist nach oben geöffnet: Die Werte werden beliebig groß. Die Zahl ist der kleinste Wert.' },
    }[g.art];
    return folge({ text: 'Bestimme Definitions- und Wertemenge.', tex: g.f, schritte: [
      auswahlSchritt({ id: 'd', titel: 'Definitionsmenge', frage: 'Welche \\(x\\)-Werte sind erlaubt?', optionen: falsche(g.D, alleD), soll: g.D, hinweise: HD, tipps: [g.fd, g.d2], loesung: `\\(D = ${alsMenge(g.D)}\\)` }),
      auswahlSchritt({ id: 'w', titel: 'Wertemenge', frage: 'Welche \\(y\\)-Werte kommen vor?', optionen: falsche(g.W, alleW), soll: g.W, hinweise: HW, tipps: ['Überlege, welche Funktionswerte überhaupt erreichbar sind.', g.w2], loesung: `\\(W = ${alsMenge(g.W)}\\)` }),
    ] });
}
function mengenSchwer() {
  const m = nichtNull(-5, 5), c = nichtNull(-5, 5), R = '\\mathbb{R}', typ = wahl(['hyp', 'wurzel', 'parabel', 'hyp2']);
  const kl = `x${vz(-m)}`;
  if (typ === 'hyp') return dw(`f(x) = \\frac{1}{${kl}}${vz(c)}`, `\\mathbb{R} \\setminus \\{${m}\\}`, `\\mathbb{R} \\setminus \\{${c}\\}`, [R, `\\mathbb{R} \\setminus \\{${-m}\\}`, `x \\gt ${m}`], [R, '\\mathbb{R} \\setminus \\{0\\}', `y \\gt ${c}`], ['Der Nenner darf nicht 0 sein.', `Löse \\(${kl} = 0\\).`], ['Welchen Wert kann der Bruch nie annehmen?', 'Der Bruch wird nie 0. Was bedeutet das nach der Verschiebung?']);
  if (typ === 'hyp2') return dw(`f(x) = \\frac{1}{(${kl})^2}${vz(c)}`, `\\mathbb{R} \\setminus \\{${m}\\}`, `y \\gt ${c}`, [R, `\\mathbb{R} \\setminus \\{${-m}\\}`, `x \\gt ${m}`], [`\\mathbb{R} \\setminus \\{${c}\\}`, `y \\ge ${c}`, 'y \\gt 0'], ['Der Nenner darf nicht 0 sein.', `Löse \\(${kl} = 0\\).`], ['Welches Vorzeichen hat der Bruch? Kann er 0 werden?', 'Ein Quadrat im Nenner ist positiv, der Bruch also auch.']);
  if (typ === 'wurzel') return dw(`f(x) = \\sqrt{${m} - x}${vz(c)}`, `x \\le ${m}`, `y \\ge ${c}`, [R, `x \\ge ${m}`, `x \\le ${-m}`], ['y \\ge 0', `y \\le ${c}`, R], ['Der Term unter der Wurzel darf nicht negativ sein.', `Löse \\(${m} - x \\ge 0\\). Achte beim Umstellen auf das Zeichen.`], ['Welche Werte nimmt eine Wurzel an?', 'Die Zahl außerhalb der Wurzel verschiebt alle Werte.']);
  return dw(`f(x) = -(${kl})^2${vz(c)}`, R, `y \\le ${c}`, [`x \\le ${m}`, `\\mathbb{R} \\setminus \\{${m}\\}`, `x \\ge ${m}`], [`y \\ge ${c}`, 'y \\le 0', `y \\le ${m === c ? c + 2 : m}`], ['Gibt es eine verbotene Zahl?', 'Es gibt weder Nenner noch Wurzel.'], ['Wohin ist die Parabel geöffnet?', 'Der Scheitel ist der höchste Punkt. Lies seinen y-Wert ab.']);
}

// ---------- Symmetrie ----------
function symLeicht() {
  const typ = wahl(['gerade', 'ungerade']), a = wahl([2, 3, -1, -2, 4]), p = zufall(2, 3), c = typ === 'gerade' ? nichtNull(-6, 6) : 0;
  const n = typ === 'gerade' ? wahl([2, 4]) : wahl([3, 5]);
  const f = (x) => a * x ** n + c;
  return folge({ text: 'Untersuche die Symmetrie.', tex: `f(x) = ${fak(a)}x^${n}${c ? vz(c) : ''}`, schritte: [
    zahlSchritt({ id: 'w', titel: 'Werte vergleichen', frage: `Berechne \\(f(${p})\\) und \\(f(-${p})\\).`, felder: [{ label: `f(${p}) =`, soll: f(p) }, { label: `f(-${p}) =`, soll: f(-p) }], tipps: ['Negative Zahlen in Klammern einsetzen.', 'Gerade Hochzahl: Das Minus verschwindet. Ungerade: Es bleibt.'], loesung: `\\(f(${p}) = ${f(p)}\\), \\(f(-${p}) = ${f(-p)}\\)` }),
    auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie liegt vor?', optionen: opt([['g', 'achsensymmetrisch zur y-Achse'], ['u', 'punktsymmetrisch zum Ursprung'], ['k', 'weder noch']]), soll: typ === 'gerade' ? 'g' : 'u', tipps: ['Vergleiche die beiden Werte.', 'Gleich: Achsensymmetrie. Nur das Vorzeichen verschieden: Punktsymmetrie.'], loesung: typ === 'gerade' ? '\\(f(-x) = f(x)\\): achsensymmetrisch' : '\\(f(-x) = -f(x)\\): punktsymmetrisch' }),
  ] });
}
function symMittel() {
  const typ = wahl(['gerade', 'ungerade']), a = nichtNull(-3, 3), b = nichtNull(-4, 4), p = zufall(1, 3);
  const f = typ === 'gerade' ? (x) => a * x ** 4 + b * x ** 2 : (x) => a * x ** 3 + b * x;
  const bT = `${b < 0 ? ' - ' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}`;
  const tex = typ === 'gerade' ? `f(x) = ${fak(a)}x^4${bT}x^2` : `f(x) = ${fak(a)}x^3${bT}x`;
  const sym = { g: 'achsensymmetrisch zur y-Achse', u: 'punktsymmetrisch zum Ursprung', k: 'weder noch' };
  return folge({ text: 'Untersuche die Symmetrie.', tex, schritte: [
    zahlSchritt({ id: 'w', titel: 'Werte vergleichen', frage: `Berechne \\(f(${p})\\) und \\(f(-${p})\\).`, felder: [{ label: `f(${p}) =`, soll: f(p) }, { label: `f(-${p}) =`, soll: f(-p) }], falsch: nur([f(p), f(-p)], [
      { werte: [f(p), f(p)], hinweis: 'Bei ungeraden Potenzen bleibt das Minus erhalten: \\((-p)^3 = -p^3\\). \\(f(-p)\\) ist hier nicht gleich \\(f(p)\\).' },
      { werte: [f(p), -f(p)], hinweis: 'Bei geraden Potenzen verschwindet das Minus: \\((-p)^2 = p^2\\) und \\((-p)^4 = p^4\\). \\(f(-p)\\) ist hier gleich \\(f(p)\\).' },
    ]), tipps: ['Gerade Potenzen verlieren das Vorzeichen, ungerade nicht.', `Setze \\(x = ${p}\\) und \\(x = -${p}\\) ein. Beachte bei \\((-${p})^${typ === 'gerade' ? '4' : '3'}\\) das Vorzeichen.`], loesung: `\\(f(${p}) = ${f(p)}\\), \\(f(-${p}) = ${f(-p)}\\)` }),
    auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie liegt vor?', optionen: Object.entries(sym).map(([id, text]) => ({ id, text })), soll: typ === 'gerade' ? 'g' : 'u', hinweise: typ === 'gerade' ? { u: 'Punktsymmetrie würde \\(f(-x) = -f(x)\\) bedeuten. Deine beiden Werte haben aber dasselbe Vorzeichen.', k: 'Vergleiche deine beiden Werte: Sie sind gleich, es liegt also eine Symmetrie vor.' } : { g: 'Achsensymmetrie würde \\(f(-x) = f(x)\\) bedeuten. Deine beiden Werte sind aber entgegengesetzt.', k: 'Vergleiche deine beiden Werte: Sie sind entgegengesetzt, es liegt also eine Symmetrie vor.' }, tipps: ['\\(f(-x) = f(x)\\): achsensymmetrisch. \\(f(-x) = -f(x)\\): punktsymmetrisch.', 'Schau auf deine beiden Funktionswerte von eben: Sind sie gleich oder entgegengesetzt (nur das Vorzeichen anders)?'], loesung: typ === 'gerade' ? 'Nur gerade Exponenten: \\(f(-x) = f(x)\\) – achsensymmetrisch zur y-Achse.' : 'Nur ungerade Exponenten: \\(f(-x) = -f(x)\\) – punktsymmetrisch zum Ursprung.' }),
  ] });
}
function symSchwer() {
  const a = wahl([2, 3, 4]), b = wahl([-5, -4, -3, -2, 2, 3, 4, 5]), betrag = Math.abs(b), vb = b < 0 ? '-' : '+';
  const F = wahl([
    { tex: `x^2 ${vb} ${betrag}x`, s: 'k', w: `x^2 ${b < 0 ? '+' : '-'} ${betrag}x`, plain: `(-x)^2+(${b})*(-x)`, f: (x) => x * x + b * x },
    { tex: `\\dfrac{${a}x}{x^2 + ${betrag}}`, s: 'u', w: `\\dfrac{-${a}x}{x^2 + ${betrag}}`, plain: `${a}*(-x)/((-x)^2+${betrag})`, f: (x) => (a * x) / (x * x + betrag) },
    { tex: `\\dfrac{${a}}{x^2 + ${betrag}}`, s: 'g', w: `\\dfrac{${a}}{x^2 + ${betrag}}`, plain: `${a}/((-x)^2+${betrag})`, f: (x) => a / (x * x + betrag) },
    { tex: `x \\cdot (x^2 ${vb} ${betrag})`, s: 'u', w: `-x \\cdot (x^2 ${vb} ${betrag})`, plain: `(-x)*((-x)^2+(${b}))`, f: (x) => x * (x * x + b) },
    { tex: `(x ${vb} ${betrag})^2`, s: 'k', w: `(x ${b < 0 ? '+' : '-'} ${betrag})^2`, plain: `((-x)+(${b}))^2`, f: (x) => (x + b) ** 2 },
    { tex: `x^3 ${vb} ${betrag}`, s: 'k', w: `-x^3 ${vb} ${betrag}`, plain: `(-x)^3+(${b})`, f: (x) => x ** 3 + b },
    { tex: `|x| ${vb} ${betrag}`, s: 'g', w: `|x| ${vb} ${betrag}`, plain: `abs(-x)+(${b})`, f: (x) => Math.abs(x) + b },
    { tex: `\\dfrac{${a}}{x^3}`, s: 'u', w: `-\\dfrac{${a}}{x^3}`, plain: `${a}/(-x)^3`, f: (x) => a / x ** 3 },
  ]);
  const minus = termSchritt({ id: 'm', titel: 'f(−x) bilden', frage: 'Gib \\(f(-x)\\) an.', label: 'f(-x) =', f: (x) => F.f(-x), xs: stellen(-4, 4), plain: F.plain,
    tipps: ['Ersetze jedes \\(x\\) durch \\((-x)\\).', 'Gerade Potenzen verlieren das Minus, ungerade behalten es.'], loesung: `\\(f(-x) = ${F.w}\\)` });
  return folge({ text: 'Untersuche die Symmetrie rechnerisch.', tex: `f(x) = ${F.tex}`, schritte: [
    Object.assign(minus, { _term: F.plain, _soll: { t: F.plain } }),
    auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Bilde \\(f(-x)\\) und vergleiche. Welche Symmetrie liegt vor?', optionen: opt([['g', 'achsensymmetrisch zur y-Achse'], ['u', 'punktsymmetrisch zum Ursprung'], ['k', 'weder noch']]), soll: F.s,
      tipps: ['Vergleiche \\(f(-x)\\) Summand für Summand mit \\(f(x)\\).', 'Vergleiche mit \\(f(x)\\) und mit \\(-f(x)\\).'], loesung: `\\(f(-x) = ${F.w}\\): ${F.s === 'g' ? 'gleich \\(f(x)\\), also achsensymmetrisch' : F.s === 'u' ? 'gleich \\(-f(x)\\), also punktsymmetrisch' : 'weder \\(f(x)\\) noch \\(-f(x)\\)'}` }),
  ] });
}

export const arten = [
  { id: 'werte', titel: 'Funktionswerte und Umkehrfrage' },
  { id: 'mengen', titel: 'Definitions- und Wertemenge' },
  { id: 'symmetrie', titel: 'Symmetrie' },
  { id: 'zuordnung', titel: 'Ist das eine Funktion?' },
  { id: 'monotonie', titel: 'Monotonie' },
];
const BAU = {
  werte: { leicht: werteLeicht, mittel: werteMittel, schwer: werteSchwer },
  mengen: { leicht: mengenLeicht, mittel: mengenMittel, schwer: mengenSchwer },
  symmetrie: { leicht: symLeicht, mittel: symMittel, schwer: symSchwer },
  zuordnung: { leicht: () => zuordnung('leicht'), mittel: () => zuordnung('mittel'), schwer: () => zuordnung('schwer') },
  monotonie: { leicht: () => monotonie('leicht'), mittel: () => monotonie('mittel'), schwer: () => monotonie('schwer') },
};
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art][stufe]();
}
