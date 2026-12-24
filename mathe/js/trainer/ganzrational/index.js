// Trainer: Ganzrationale Funktionen – Grad, Verlauf im Unendlichen, Symmetrie, Vielfachheit von Nullstellen, Term aufstellen
import { wahl, zufall, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';
import { polyTex, linf } from '../poly.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Ganzrationale Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const VERLAUF = [{ id: 'uo', text: 'von links unten nach rechts oben' }, { id: 'ou', text: 'von links oben nach rechts unten' }, { id: 'oo', text: 'links oben und rechts oben' }, { id: 'uu', text: 'links unten und rechts unten' }];
const SYM = [{ id: 'a', text: 'achsensymmetrisch zur y-Achse' }, { id: 'p', text: 'punktsymmetrisch zum Ursprung' }, { id: 'k', text: 'keine dieser Symmetrien' }];
const verlauf = (n, a) => (n % 2 ? (a > 0 ? 'uo' : 'ou') : a > 0 ? 'oo' : 'uu');
const tippV = 'Nur der Summand mit der höchsten Potenz zählt: Grad gerade → beide Enden gleich, ungerade → entgegengesetzt; das Vorzeichen des Leitkoeffizienten entscheidet rechts.';
const komma = (v) => String(v).replace('.', '{,}');
const vor = (a) => (a === 1 ? '' : a === -1 ? '-' : komma(a));

const verlaufSchritt = (n, a) => auswahlSchritt({ id: 'v', titel: 'Verlauf im Unendlichen', frage: 'Wie verläuft der Graph?', optionen: VERLAUF, soll: verlauf(n, a), tipps: [tippV, `Setze große Zahlen in den Summanden mit der höchsten Potenz ein: Wie verhält sich \\(${vor(a)}x^{${n}}\\) für \\(x = 100\\) und \\(x = -100\\)?`], loesung: VERLAUF.find((x) => x.id === verlauf(n, a)).text });

// ---------- Grad, Verlauf, Symmetrie ----------
// Koeffizienten (höchste Potenz zuerst) mit gewünschter Symmetrie
function zufallsPolynom(n, a, art) {
  const k = Array.from({ length: n + 1 }, (_, i) => { const e = n - i; if (i === 0) return a; if (art === 'a' && e % 2) return 0; if (art === 'p' && e % 2 === 0) return 0; return wahl([0, nichtNull(-6, 6)]); });
  if (art === 'k') { k[n] = nichtNull(-5, 5); k[n - 1] = nichtNull(-4, 4); }
  return k;
}
const symVon = (k) => { const n = k.length - 1; const ex = k.map((c, i) => (c ? n - i : null)).filter((e) => e !== null); return ex.every((e) => e % 2 === 0) ? 'a' : ex.every((e) => e % 2) ? 'p' : 'k'; };
const symSchritt = (sym) => auswahlSchritt({ id: 's', titel: 'Symmetrie', frage: 'Welche Symmetrie hat der Graph?', optionen: SYM, soll: sym, tipps: ['Nur gerade Exponenten (auch die Zahl ohne \\(x\\)): achsensymmetrisch. Nur ungerade: punktsymmetrisch.', 'Die Zahl ohne \\(x\\) zählt als \\(x^0\\), also gerade.'],
  hinweise: { a: 'Achsensymmetrisch nur, wenn alle Exponenten gerade sind.', p: 'Punktsymmetrisch nur, wenn alle Exponenten ungerade sind. Eine Zahl ohne \\(x\\) (also \\(x^0\\)) stört das.', k: 'Schau dir alle Exponenten an: Sind sie alle gerade oder alle ungerade?' }, loesung: SYM.find((x) => x.id === sym).text });
const gradSchritt = (n, a, anzahl, tipp2) => zahlSchritt({ id: 'g', titel: 'Grad und Leitkoeffizient', frage: 'Welchen Grad hat \\(f\\), und wie heißt der Leitkoeffizient?', felder: [{ label: 'Grad =', soll: n }, { label: 'a_n =', soll: a }], tipps: ['Grad: höchste Potenz von \\(x\\). Leitkoeffizient: die Zahl davor.', tipp2],
  falsch: [{ werte: [n, -a], hinweis: 'Das Vorzeichen gehört zum Leitkoeffizienten.' }, { werte: [anzahl, a], hinweis: 'Der Grad ist der höchste Exponent, nicht die Anzahl der Summanden.' }].filter((x) => x.werte[0] !== n || x.werte[1] !== a), loesung: `Grad \\(${n}\\), \\(a_{${n}} = ${a}\\)` });

function verlaufAufgabe(stufe) {
  if (stufe !== 'schwer') {
    const leicht = stufe === 'leicht';
    const n = leicht ? zufall(2, 4) : zufall(3, 6), a = leicht ? wahl([1, -1, 2, -2]) : nichtNull(-4, 4), art = wahl(['a', 'p', 'k']);
    const k = zufallsPolynom(n, a, art);
    // mittel: Summanden durcheinander, der höchste steht nicht unbedingt vorne
    let tex = polyTex(k);
    if (!leicht) {
      const teile = k.map((c, i) => (c ? polyTex([c, ...Array(n - i).fill(0)]) : null)).filter(Boolean);
      const t = mischen(teile);
      tex = t.map((s, i) => (i === 0 ? s : s.startsWith('-') ? ` - ${s.slice(1)}` : ` + ${s}`)).join('');
    }
    return folge({ text: 'Untersuche die Funktion.', tex: `f(x) = ${tex}`, schritte: [
      gradSchritt(n, a, k.filter((c) => c).length, 'Suche das \\(x\\) mit dem größten Exponenten. Es muss nicht vorne stehen.'),
      verlaufSchritt(n, a), ...(leicht ? [] : [symSchritt(symVon(k))]),
    ] });
  }
  // schwer: Produktform, Grad und Leitkoeffizient ohne Ausmultiplizieren bestimmen
  const c = wahl([2, 3, -2, -3, 1, -1]), m = wahl([1, 2, 3]), r = nichtNull(-4, 4), s = nichtNull(-4, 4), e = wahl([1, 2, 3]);
  const hoch = (x) => (x > 1 ? `^{${x}}` : '');
  const tex = `f(x) = ${vor(c)}x${hoch(m)}\\,(${r} - x)${hoch(e)}\\,(x^2 ${s > 0 ? '+' : '-'} ${Math.abs(s)})`;
  const n = m + e + 2, a = c * (-1) ** e;
  return folge({ text: 'Untersuche die Funktion, ohne alles auszumultiplizieren.', tex, schritte: [
    gradSchritt(n, a, m + e, 'Nimm aus jedem Faktor nur den Teil mit der höchsten Potenz und multipliziere diese Teile.'),
    verlaufSchritt(n, a),
    zahlSchritt({ id: 'y', titel: 'Verhalten am Ursprung', frage: 'Welche Vielfachheit hat die Nullstelle \\(x = 0\\)?', felder: [{ label: 'Vielfachheit =', soll: m }], tipps: ['Wie oft steckt der Faktor \\(x\\) im Produkt?', 'Lies den Exponenten des einzelnen \\(x\\) vor den Klammern ab.'], loesung: `\\(${m}\\): Der Faktor \\(x\\) kommt ${m}-mal vor.` }),
  ] });
}

// ---------- Berühren oder schneiden ----------
function produkt(anzahl, vielfach, werte = 4) {
  let ns; do ns = Array.from({ length: anzahl }, () => zufall(-werte, werte)); while (new Set(ns).size < anzahl);
  ns.sort((x, y) => x - y);
  const v = ns.map(() => wahl(vielfach));
  return { ns, v, n: v.reduce((s, x) => s + x, 0) };
}
const faktoren = (ns, v) => ns.map((r, i) => `${linf(r)}${v[i] > 1 ? `^${v[i]}` : ''}`).join('');

function nullstellenAufgabe(stufe) {
  const a = stufe === 'leicht' ? wahl([1, -1, 2]) : wahl([1, -1, 2, -2, 0.5]);
  let p = produkt(stufe === 'schwer' ? 3 : 2, stufe === 'leicht' ? [1, 2] : [1, 2, 3]);
  if (stufe === 'leicht') { p.v = mischen([1, 2]); p.n = 3; }
  const { ns, v, n } = p, m = ns.length;
  const f = (x) => a * ns.reduce((s, r, i) => s * (x - r) ** v[i], 1), y0 = f(0);
  const tex = `f(x) = ${vor(a)}${faktoren(ns, v)}`;
  const ber = ns.findIndex((_, i) => v[i] % 2 === 0), optB = [...ns.map((r) => ({ id: String(r), text: `bei \\(x = ${r}\\)` })), { id: 'k', text: 'nirgends' }];
  const mehrere = v.filter((x) => x % 2 === 0).length > 1;
  const bSchritt = mehrere
    ? zahlSchritt({ id: 'b', titel: 'Berührpunkte', frage: 'An wie vielen Stellen berührt der Graph die x-Achse nur?', felder: [{ label: 'Anzahl =', soll: v.filter((x) => x % 2 === 0).length }], tipps: ['Gerade Vielfachheit: Berührpunkt.', 'Zähle die Klammern mit geradem Exponenten.'], loesung: `\\(${v.filter((x) => x % 2 === 0).length}\\)` })
    : auswahlSchritt({ id: 'b', titel: 'Berühren oder schneiden', frage: 'Wo berührt der Graph die x-Achse nur (ohne Vorzeichenwechsel)?', optionen: optB, soll: ber < 0 ? 'k' : String(ns[ber]), tipps: ['Gerade Vielfachheit: Berührpunkt. Ungerade: Schnittpunkt (bei 3 mit Sattelpunkt).', 'Suche eine Klammer mit geradem Exponenten.'], loesung: ber < 0 ? 'nirgends, alle Vielfachheiten sind ungerade' : `bei \\(x = ${ns[ber]}\\) (doppelte Nullstelle)` });
  const nullSchritt = zahlSchritt({ id: 'n', titel: 'Nullstellen', frage: `Gib die Nullstellen an, die kleinste zuerst.`, felder: ns.map((r, i) => ({ label: `x_{${i + 1}} =`, soll: r })), tipps: ['Ein Produkt ist 0, wenn ein Faktor 0 ist.', 'Setze jede Klammer einzeln gleich 0.'], falsch: ns.some((r) => r) ? [{ werte: ns.map((r) => -r).sort((x, y) => x - y), hinweis: 'Vorzeichen umdrehen: \\((x - 2)\\) wird bei \\(x = 2\\) null.' }] : [], loesung: ns.map((r, i) => `\\(x_{${i + 1}} = ${r}\\)`).join(', ') });
  const gSchritt = zahlSchritt({ id: 'g', titel: 'Grad', frage: 'Welchen Grad hat \\(f\\)?', felder: [{ label: 'Grad =', soll: n }], tipps: ['Exponenten der Linearfaktoren addieren.', 'Jede Klammer ohne Exponent zählt 1, mit Exponent zählt der Exponent.'],
    falsch: n !== m ? [{ werte: [m], hinweis: 'Das ist die Anzahl der Klammern. Die Exponenten zählen mit.' }] : [], loesung: `\\(${v.join(' + ')} = ${n}\\)` });
  const schritte = stufe === 'leicht' ? [nullSchritt, bSchritt] : [gSchritt, bSchritt, verlaufSchritt(n, a)];
  if (stufe === 'schwer') schritte.push(zahlSchritt({ id: 'y', titel: 'Schnittpunkt mit der y-Achse', frage: 'Wo schneidet der Graph die y-Achse?', felder: [{ label: 'f(0) =', soll: y0 }], tipps: ['\\(x = 0\\) in die Produktform einsetzen.', `Jede Klammer \\((x - r)\\) wird zu \\((-r)\\). Vergiss Potenzen und den Faktor \\(${komma(a)}\\) nicht.`], falsch: y0 !== 0 ? [{ werte: [-y0], hinweis: 'Vorzeichen: Bei \\(x = 0\\) wird aus \\((x - r)\\) die Zahl \\(-r\\).' }] : [], loesung: `\\(f(0) = ${komma(y0)}\\)` }));
  return folge({ text: 'Die Funktion ist in Produktform gegeben.', tex, schritte });
}

// ---------- Term aufstellen ----------
const mitTerm = (schritt) => Object.assign(schritt, { _term: schritt._plain, _soll: { t: schritt._plain } });
function termAufgabe(stufe) {
  if (stufe === 'leicht') {
    const anzahl = wahl([2, 3]), { ns } = produkt(anzahl, [1]), a = wahl([1, -1, 2, -2, 3]);
    const f = (x) => a * ns.reduce((s, r) => s * (x - r), 1);
    const nsT = ns.map((r, i) => `x_{${i + 1}} = ${r}`).join(',\\ ');
    return folge({ text: `Eine ganzrationale Funktion vom Grad ${anzahl} hat den Leitkoeffizienten \\(${a}\\) und die Nullstellen \\(${nsT}\\).`, tex: null, schritte: [
      mitTerm(termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Stelle den Term auf (Produktform genügt).', f, xs: stellen(-5, 5), plain: `${a}*${ns.map((r) => `(x-(${r}))`).join('*')}`,
        tipps: ['Zu jeder Nullstelle \\(x_1\\) gehört ein Linearfaktor \\((x - x_1)\\).', 'Multipliziere alle Linearfaktoren und setze den Leitkoeffizienten davor.'],
        falsch: [{ f: (x) => a * ns.reduce((s, r) => s * (x + r), 1), hinweis: 'Die Vorzeichen in den Klammern sind vertauscht: Zur Nullstelle 2 gehört \\((x - 2)\\).' }, ...(a !== 1 ? [{ f: (x) => f(x) / a, hinweis: 'Der Leitkoeffizient fehlt vor den Klammern.' }] : [])],
        loesung: `\\(f(x) = ${vor(a)}${faktoren(ns, ns.map(() => 1))}\\)` })),
      zahlSchritt({ id: 'y', titel: 'y-Achsenabschnitt', frage: 'Wo schneidet der Graph die y-Achse?', felder: [{ label: 'f(0) =', soll: f(0) }], tipps: ['Setze \\(x = 0\\) in deinen Term ein.', 'Jede Klammer wird zur Gegenzahl der Nullstelle. Vergiss den Leitkoeffizienten nicht.'], loesung: `\\(f(0) = ${f(0)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const doppelt = Math.random() < 0.5;
    const { ns } = produkt(doppelt ? 2 : 3, [1], 3), v = doppelt ? mischen([1, 2]) : [1, 1, 1];
    const a = wahl([2, -1, -2, 0.5, 3]);
    const basis = (x) => ns.reduce((s, r, i) => s * (x - r) ** v[i], 1), f = (x) => a * basis(x);
    let x0; do x0 = zufall(-4, 4); while (ns.includes(x0));
    const beschr = ns.map((r, i) => (v[i] === 2 ? `bei \\(x = ${r}\\) eine doppelte Nullstelle` : `bei \\(x = ${r}\\) eine einfache Nullstelle`)).join(', ');
    return folge({ text: `Eine Funktion 3. Grades hat ${beschr}. Ihr Graph geht durch \\(P(${x0} \\mid ${komma(f(x0))})\\).`, tex: null, schritte: [
      zahlSchritt({ id: 'a', titel: 'Faktor a', frage: 'Setze die Linearfaktoren an und bestimme den Faktor \\(a\\) mit dem Punkt \\(P\\).', felder: [{ label: 'a =', soll: a }], tol: 0.001, tipps: [`Ansatz: \\(f(x) = a \\cdot ${faktoren(ns, v)}\\)`, `Setze \\(x = ${x0}\\) ein. Die Klammern ergeben zusammen \\(${basis(x0)}\\).`], falsch: [{ werte: [f(x0)], hinweis: 'Das ist der y-Wert von \\(P\\). Teile ihn noch durch das Produkt der Klammern.' }], loesung: `\\(${komma(f(x0))} = a \\cdot ${basis(x0) < 0 ? `(${basis(x0)})` : basis(x0)} \\Rightarrow a = ${komma(a)}\\)` }),
      mitTerm(termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Gib den Funktionsterm an.', f, xs: stellen(-4, 4), plain: `${a}*${ns.map((r, i) => `(x-(${r}))^${v[i]}`).join('*')}`,
        tipps: ['Setze \\(a\\) in den Ansatz ein.', 'Eine doppelte Nullstelle gibt ein Quadrat beim Linearfaktor.'], falsch: [{ f: (x) => a * ns.reduce((s, r) => s * (x - r), 1), hinweis: 'Bei der doppelten Nullstelle fehlt das Quadrat.' }], loesung: `\\(f(x) = ${vor(a)}${faktoren(ns, v)}\\)` })),
    ] });
  }
  // schwer: aus dem Graphen ablesen
  let ns; do ns = [zufall(-3, 3), zufall(-3, 3)]; while (Math.abs(ns[0] - ns[1]) < 2 || ns.includes(0));
  const [r, s] = ns, a = wahl([1, -1, 0.5, -0.5]);
  // r: doppelt (Berührpunkt), s: einfach (Schnittpunkt)
  const f = (x) => a * (x - r) ** 2 * (x - s), y0 = f(0);
  const ys = stellen(Math.min(r, s), Math.max(r, s), 60).map(f).concat([0, y0]);
  const lo = Math.min(...ys), hi = Math.max(...ys), hoehe = hi - lo + 4;
  return folge({ text: 'Abgebildet ist der Graph einer ganzrationalen Funktion 3. Grades. Stelle ihren Term auf. Alle Nullstellen und der y-Achsenabschnitt sind ganzzahlige oder halbe Werte.', tex: null,
    grafik: { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [{ x: 0, y: y0, farbe: '#0f172a', label: `(0|${String(y0).replace('.', ',')})` }], einheiten: { x: 11, y: hoehe, frei: true }, mitte: { x: 0, y: (lo + hi) / 2 } },
    schritte: [
      zahlSchritt({ id: 'n', titel: 'Nullstellen ablesen', frage: 'Wo berührt der Graph die x-Achse, und wo schneidet er sie?', felder: [{ label: '\\text{Berührstelle: } x =', soll: r }, { label: '\\text{Schnittstelle: } x =', soll: s }], tipps: ['Berühren heißt: Der Graph kehrt an der x-Achse um.', 'Lies die beiden Stellen auf der x-Achse ab.'], falsch: [{ werte: [s, r], hinweis: 'Vertauscht: An der Berührstelle wechselt der Graph die Seite nicht.' }], loesung: `Berührstelle \\(x = ${r}\\) (doppelt), Schnittstelle \\(x = ${s}\\) (einfach)` }),
      zahlSchritt({ id: 'a', titel: 'Faktor a', frage: 'Bestimme den Faktor \\(a\\) mit dem markierten Punkt auf der y-Achse.', felder: [{ label: 'a =', soll: a }], tol: 0.001, tipps: [`Ansatz: \\(f(x) = a \\cdot ${linf(r)}^2${linf(s)}\\)`, 'Setze \\(x = 0\\) ein und vergleiche mit dem y-Achsenabschnitt.'], falsch: [{ werte: [-a], hinweis: 'Prüfe das Vorzeichen: Verläuft der Graph rechts nach oben oder nach unten?' }], loesung: `\\(f(0) = a \\cdot (${-r})^2 \\cdot (${-s}) = ${komma(y0)} \\Rightarrow a = ${komma(a)}\\)` }),
      mitTerm(termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Gib den Funktionsterm an.', f, xs: stellen(-4, 4), plain: `${a}*(x-(${r}))^2*(x-(${s}))`, tipps: ['Setze \\(a\\) in den Ansatz ein.', 'Die Berührstelle bekommt das Quadrat.'], falsch: [{ f: (x) => a * (x - r) * (x - s) ** 2, hinweis: 'Das Quadrat gehört zur Berührstelle, nicht zur Schnittstelle.' }], loesung: `\\(f(x) = ${vor(a)}${linf(r)}^2${linf(s)}\\)` })),
    ] });
}

export const arten = [
  { id: 'verlauf', titel: 'Grad, Verlauf, Symmetrie' },
  { id: 'nullstellen', titel: 'Berühren oder schneiden' },
  { id: 'term', titel: 'Term aufstellen (Nullstellen, Graph)' },
];
const BAU = { verlauf: verlaufAufgabe, nullstellen: nullstellenAufgabe, term: termAufgabe };
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art](stufe);
}
