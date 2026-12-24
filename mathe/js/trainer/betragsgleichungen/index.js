// Trainer: Verhältnisgleichungen, einfache Bruchgleichungen und Betragsgleichungen

import { Bruch } from '../../core/bruch.js';
import { zufall, nichtNull, wahl, mischen, mengeTex, pruefeMenge, zahlWert } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { vz, ggt } from '../terme/helfer.js';

export const titel = 'Verhältnis-, Bruch- und Betragsgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const m = (t) => `\\(${t}\\)`;
const br = (z, n) => new Bruch(z, n);
// „x − a“ als TeX
const xm = (a) => (a === 0 ? 'x' : `x ${vz(-a)}`);
const wahlAus = (richtig, falsche) => mischen([richtig, ...falsche.filter((f) => f !== richtig)]).map((t) => ({ id: t, text: m(t) }));

function mengenSchritt({ id = 'L', titel: t = 'Lösungsmenge', frage, loes, tipps, loesung, verboten = [] }) {
  const werte = loes.map((b) => (b.n === 1 ? String(b.z) : `${b.z}/${b.n}`));
  const antwort = { keine: !loes.length, werte };
  return {
    id, titel: t, frage, eingabe: { art: 'menge', v: 'x' }, _soll: antwort, _antwort: antwort,
    pruefe: (w) => pruefeMenge(w, loes, (ws) => (ws.map(zahlWert).some((v) => verboten.includes(v)) ? 'Eine deiner Zahlen macht einen Nenner zu 0. Sie gehört nicht zur Definitionsmenge.' : null)),
    tipps, loesung, loesungWert: true,
  };
}

// ---------- Verhältnisgleichungen ----------
const PRODUKT = 'Produktgleichung: Außenglied mal Außenglied = Innenglied mal Innenglied.';
function verhaeltnisRein(positionen, faktor) {
  // Zahlen so wählen, dass a : b = c : d aufgeht
  let a, b, k;
  do { a = zufall(2, 9); b = zufall(2, 9); k = zufall(2, faktor); } while (a === b || ggt(a, b) !== 1);
  const werte = [a, b, a * k, b * k], pos = wahl(positionen), x = werte[pos];
  const [p, q, r, s] = werte.map((v, i) => (i === pos ? 'x' : String(v)));
  const tex = `${p} : ${q} = ${r} : ${s}`;
  const [u, v] = pos === 0 || pos === 3 ? [q, r] : [p, s];
  const andere = pos === 0 ? s : pos === 3 ? p : pos === 1 ? r : q;
  const richtig = `x \\cdot ${andere} = ${u} \\cdot ${v}`;
  return folge({ text: 'Löse die Verhältnisgleichung.', tex, schritte: [
    auswahlSchritt({ id: 'p', titel: 'Produktgleichung', frage: 'Welche Gleichung ohne Brüche passt?', optionen: wahlAus(richtig, [`x \\cdot ${u} = ${andere} \\cdot ${v}`, `x \\cdot ${v} = ${andere} \\cdot ${u}`]), soll: richtig, tipps: ['Außen stehen die erste und die letzte Zahl, innen die beiden mittleren.', PRODUKT], loesung: m(richtig) }),
    zahlSchritt({ id: 'x', titel: 'x berechnen', frage: 'Wie groß ist \\(x\\)?', felder: [{ label: 'x =', soll: x }], tipps: [`Rechne zuerst \\(${u} \\cdot ${v}\\) aus.`, `Teile dann durch ${andere}.`], loesung: m(`x = ${u} \\cdot ${v} : ${andere} = ${x}`) }),
  ] });
}
function rezept() {
  const [ding, einheit, je] = wahl([['Mehl', 'g', 60], ['Reis', 'g', 75], ['Milch', 'ml', 125], ['Nudeln', 'g', 90], ['Haferflocken', 'g', 40]]);
  const p = zufall(2, 6); let q; do q = zufall(3, 12); while (q === p);
  const menge = p * je, x = q * je, richtig = `x : ${q} = ${menge} : ${p}`;
  const name = wahl(['Mara', 'Jonas', 'Elif', 'Ben', 'Sofia']);
  return folge({ text: `${name} kocht. Für ${p} Personen braucht man ${menge} ${einheit} ${ding}. Wie viel braucht man für ${q} Personen?`, tex: null, schritte: [
    auswahlSchritt({ id: 'a', titel: 'Ansatz', frage: `Gesucht ist die Menge \\(x\\) in ${einheit}. Welche Verhältnisgleichung passt?`, optionen: wahlAus(richtig, [`x : ${p} = ${menge} : ${q}`, `x : ${menge} = ${p} : ${q}`]), soll: richtig, tipps: ['Auf beiden Seiten soll „Menge durch Personen“ stehen.'], loesung: m(richtig) }),
    zahlSchritt({ id: 'x', titel: 'Menge', frage: `Berechne \\(x\\) (in ${einheit}).`, felder: [{ label: 'x =', soll: x }], tipps: [PRODUKT, `\\(x \\cdot ${p} = ${q} \\cdot ${menge}\\)`], loesung: m(`x = ${q} \\cdot ${menge} : ${p} = ${x}`) }),
  ] });
}
function rechteckVerhaeltnis() {
  const [a, b] = wahl([[2, 3], [3, 4], [3, 5], [4, 7], [5, 8], [2, 5]]), k = zufall(3, 9), kurz = a * k, lang = b * k, richtig = `${a} : ${b} = ${kurz} : x`;
  const [was, s1, s2] = wahl([['Ein Beet', 'Breite', 'Länge'], ['Ein Poster', 'Breite', 'Höhe'], ['Eine Fahne', 'Höhe', 'Länge']]);
  const e = was === 'Ein Beet' ? 'm' : 'cm';
  return folge({ text: `${was} ist rechteckig. ${s1} und ${s2} verhalten sich wie ${a} : ${b}. Die ${s1} ist ${kurz} ${e}.`, tex: null, schritte: [
    auswahlSchritt({ id: 'a', titel: 'Ansatz', frage: `\\(x\\) ist die ${s2} in ${e}. Welche Gleichung passt?`, optionen: wahlAus(richtig, [`${a} : ${b} = x : ${kurz}`, `${a} : x = ${b} : ${kurz}`]), soll: richtig, tipps: [`Die Reihenfolge ist auf beiden Seiten gleich: ${s1} : ${s2}.`], loesung: m(richtig) }),
    zahlSchritt({ id: 'x', titel: s2, frage: `Wie groß ist die ${s2} in ${e}?`, felder: [{ label: 'x =', soll: lang }], tipps: [PRODUKT, `\\(${a}x = ${b} \\cdot ${kurz}\\)`], loesung: m(`x = ${b} \\cdot ${kurz} : ${a} = ${lang}`) }),
    zahlSchritt({ id: 'u', titel: 'Umfang', frage: `Wie groß ist der Umfang in ${e}?`, felder: [{ label: 'u =', soll: 2 * (kurz + lang) }], tipps: ['Addiere alle vier Seiten.'], loesung: m(`u = 2 \\cdot (${kurz} + ${lang}) = ${2 * (kurz + lang)}`) }),
  ] });
}
function teilen() {
  const [a, b] = wahl([[2, 3], [3, 5], [3, 7], [3, 4], [4, 5], [2, 7], [5, 7]]), k = zufall(4, 30), N = (a + b) * k;
  const [p, q] = mischen(['Lina', 'Tom', 'Aylin', 'Noah', 'Mia', 'Emil']);
  return folge({ text: `${p} und ${q} teilen ${N} € im Verhältnis ${a} : ${b}. ${p} bekommt den ersten Teil.`, tex: null, schritte: [
    zahlSchritt({ id: 't', titel: 'Ein Anteil', frage: 'Wie viel Euro ist ein Anteil wert?', felder: [{ label: 'Anteil =', soll: k }], tipps: [`Zähle zuerst, wie viele Anteile es insgesamt gibt.`, `Es sind \\(${a} + ${b}\\) Anteile.`], loesung: m(`${N} : (${a} + ${b}) = ${k}`) }),
    zahlSchritt({ id: 'g', titel: 'Beide Beträge', frage: 'Wie viel Euro bekommt jede Person?', felder: [{ label: `\\text{${p}} =`, soll: a * k }, { label: `\\text{${q}} =`, soll: b * k }], tipps: ['Multipliziere den Anteil mit der passenden Zahl aus dem Verhältnis.'], falsch: [{ werte: [b * k, a * k], hinweis: `Achte auf die Reihenfolge: ${p} bekommt ${a} Anteile.` }], loesung: `${p}: ${m(`${a} \\cdot ${k} = ${a * k}`)} €, ${q}: ${m(`${b} \\cdot ${k} = ${b * k}`)} €` }),
  ] });
}
function verhaeltnisKlammer() {
  // (x + p) : x = c : d  →  x = d·p / (c − d)
  let c, d, p, x;
  do { d = zufall(2, 7); c = d + zufall(1, 4); p = zufall(2, 12); x = (d * p) / (c - d); } while (!Number.isInteger(x) || ggt(c, d) !== 1);
  const richtig = `${d} \\cdot (x + ${p}) = ${c}x`;
  return folge({ text: 'Löse die Verhältnisgleichung.', tex: `(x + ${p}) : x = ${c} : ${d}`, schritte: [
    auswahlSchritt({ id: 'p', titel: 'Produktgleichung', frage: 'Welche Gleichung entsteht?', optionen: wahlAus(richtig, [`${c} \\cdot (x + ${p}) = ${d}x`, `${d}x + ${p} = ${c}x`]), soll: richtig, tipps: [PRODUKT, 'Setze die Summe in eine Klammer.'], loesung: m(richtig) }),
    zahlSchritt({ id: 'x', titel: 'x berechnen', frage: 'Löse die Gleichung.', felder: [{ label: 'x =', soll: x }], tipps: ['Multipliziere die Klammer aus.', 'Bringe alle \\(x\\) auf eine Seite.'], loesung: m(`${d}x + ${d * p} = ${c}x \\Rightarrow ${d * p} = ${c - d === 1 ? '' : c - d}x \\Rightarrow x = ${x}`) }),
  ] });
}
const VERHAELTNIS = {
  leicht: () => wahl([() => verhaeltnisRein([0, 2], 6), rezept])(),
  mittel: () => wahl([() => verhaeltnisRein([1, 3], 12), rechteckVerhaeltnis])(),
  schwer: () => wahl([verhaeltnisKlammer, teilen])(),
};

// ---------- Bruchgleichungen ----------
const defSchritt = (werte) => zahlSchritt({
  id: 'd', titel: 'Definitionsmenge', frage: werte.length === 1 ? 'Welche Zahl darf man für \\(x\\) nicht einsetzen?' : 'Welche Zahlen darf man nicht einsetzen? Gib zuerst die kleinere an.',
  felder: werte.map((v, i) => ({ label: werte.length === 1 ? 'x \\neq' : `x_${i + 1} \\neq`, soll: v })),
  tipps: ['Kein Nenner darf 0 werden.', 'Setze jeden Nenner gleich 0.'], loesung: `\\(\\mathbb{D} = \\mathbb{R} \\setminus \\{${werte.join(';\\ ')}\\}\\)`,
});
const BRUCH = {
  leicht() {
    const p = wahl([0, 0, nichtNull(-6, 6)]), k = zufall(2, 9) * wahl([1, 1, -1]), a = wahl([k * zufall(2, 8), zufall(1, 30)]);
    const x = br(a + p * k, k), tex = `\\frac{${a}}{${xm(p)}} = ${k}`;
    return folge({ text: 'Löse die Bruchgleichung.', tex, schritte: [
      defSchritt([p]),
      mengenSchritt({ frage: 'Bestimme die Lösungsmenge.', loes: [x], verboten: [p], tipps: ['Multipliziere beide Seiten mit dem Nenner.', `\\(${a} = ${k} \\cdot ${p ? `(${xm(p)})` : 'x'}\\)`], loesung: `\\(${a} = ${k}${p ? `(${xm(p)})` : 'x'}\\), also ${mengeTex([x])}` }),
    ] });
  },
  mittel() {
    let p, q, a, b, x;
    do { p = zufall(-6, 6); q = zufall(-6, 6); a = zufall(2, 7); b = zufall(2, 7); x = a !== b ? (a * q - b * p) / (a - b) : NaN; } while (p === q || !Number.isInteger(x) || x === p || x === q);
    // a/(x − p) = b/(x − q)
    const tex = `\\frac{${a}}{${xm(p)}} = \\frac{${b}}{${xm(q)}}`;
    const klam = (z, w) => (w ? `${z}(${xm(w)})` : `${z}x`);
    const richtig = `${klam(a, q)} = ${klam(b, p)}`;
    return folge({ text: 'Löse die Bruchgleichung.', tex, schritte: [
      defSchritt([p, q].sort((u, v) => u - v)),
      auswahlSchritt({ id: 'u', titel: 'Nenner wegschaffen', frage: 'Multipliziere mit beiden Nennern. Welche Gleichung entsteht?', optionen: wahlAus(richtig, [`${klam(a, p)} = ${klam(b, q)}`, `${a} \\cdot ${b} = (${xm(p)})(${xm(q)})`]), soll: richtig, tipps: ['Jeder Zähler wird mit dem anderen Nenner multipliziert.'], loesung: m(richtig) }),
      mengenSchritt({ frage: 'Bestimme die Lösungsmenge.', loes: [br(x, 1)], verboten: [p, q], tipps: ['Multipliziere die Klammern aus.', 'Bringe \\(x\\) auf eine Seite und prüfe mit der Definitionsmenge.'], loesung: `\\(x = ${x}\\) gehört zur Definitionsmenge: ${mengeTex([br(x, 1)])}` }),
    ] });
  },
  schwer() {
    // x/(x − p) = c/(x − p) + k; für c = p ist die einzige Kandidatin verboten
    const p = nichtNull(-6, 6), k = zufall(2, 4), leer = Math.random() < 0.4;
    let c = p;
    if (!leer) do c = p + nichtNull(-6, 6) * (k - 1); while (c === 0);
    const x = br(k * p - c, k - 1), loes = leer ? [] : [x];
    const tex = `\\frac{x}{${xm(p)}} = \\frac{${c}}{${xm(p)}} + ${k}`;
    const richtig = `x = ${c} + ${k}(${xm(p)})`;
    return folge({ text: 'Löse die Bruchgleichung. Achte auf die Definitionsmenge.', tex, schritte: [
      defSchritt([p]),
      auswahlSchritt({ id: 'u', titel: 'Nenner wegschaffen', frage: 'Multipliziere jeden Summanden mit dem Nenner. Welche Gleichung entsteht?', optionen: wahlAus(richtig, [`x = ${c} + ${k}`, `x(${xm(p)}) = ${c} + ${k}`]), soll: richtig, tipps: ['Auch die Zahl ohne Bruch wird mit dem Nenner multipliziert.'], loesung: m(richtig) }),
      mengenSchritt({ frage: 'Bestimme die Lösungsmenge.', loes, verboten: [p], tipps: ['Löse die neue Gleichung.', 'Liegt dein Ergebnis in der Definitionsmenge?'], loesung: leer ? `Die neue Gleichung liefert \\(x = ${p}\\). Diese Zahl ist verboten, also ${mengeTex([])}` : `\\(x = ${x.tex()}\\) ist erlaubt: ${mengeTex(loes)}` }),
    ] });
  },
};

// ---------- Betragsgleichungen ----------
const ANZAHL = [{ id: '0', text: 'keine' }, { id: '1', text: 'genau eine' }, { id: '2', text: 'genau zwei' }];
const anzahlSchritt = (n, tipp, loesung) => auswahlSchritt({ id: 'n', titel: 'Anzahl der Lösungen', frage: 'Wie viele Lösungen hat die Gleichung?', optionen: ANZAHL, soll: String(n), tipps: [tipp], loesung });
// rechte Seite: meist positiv, manchmal 0 oder negativ
const rechts = (max) => wahl([zufall(1, max), zufall(1, max), zufall(2, max), 0, -zufall(1, max)]);
const fall = (b) => (b > 0 ? 2 : b === 0 ? 1 : 0);
const WARUM = ['Ein Betrag ist nie negativ. Es gibt keine Lösung.', 'Nur die Zahl 0 hat den Betrag 0. Es gibt genau eine Lösung.', 'Zwei Zahlen haben diesen Betrag. Es gibt zwei Lösungen.'];

// |x − a| = b mit den Lösungen a − b und a + b
function loesBetrag(a, b) { return b < 0 ? [] : b === 0 ? [br(a, 1)] : [br(a - b, 1), br(a + b, 1)]; }
function betragEinfach(tex, a, b, vorweg = [], umform = '') {
  const loes = loesBetrag(a, b);
  const innen = a === 0 ? 'x' : xm(a);
  return folge({ text: 'Löse die Betragsgleichung.', tex, schritte: [
    ...vorweg,
    anzahlSchritt(fall(b), 'Schau auf die Zahl rechts vom Gleichheitszeichen, wenn der Betrag allein steht.', WARUM[fall(b)]),
    mengenSchritt({ frage: 'Gib die Lösungsmenge an.', loes,
      tipps: ['Der Ausdruck im Betrag kann so groß wie die rechte Seite sein oder wie ihre Gegenzahl.', b > 0 ? `Löse \\(${innen} = ${b}\\) und \\(${innen} = ${-b}\\).` : 'Überlege, welche Werte ein Betrag annehmen kann.'],
      loesung: `${umform}${b > 0 ? `\\(${innen} = ${b}\\) oder \\(${innen} = ${-b}\\): ` : ''}${mengeTex(loes)}` }),
  ] });
}
const betragTex = (a) => `\\left|${xm(a)}\\right|`;
const isoliert = (tex, b, weg) => zahlSchritt({ id: 'i', titel: 'Betrag allein stellen', frage: `Forme so um, dass \\(${tex}\\) allein steht. Welche Zahl steht dann rechts?`, felder: [{ label: `${tex} =`, soll: b }], tipps: [weg], loesung: m(`${tex} = ${b}`) });
const BETRAG = {
  leicht() {
    const a = wahl([0, zufall(1, 9), -zufall(1, 9)]), b = rechts(9);
    return betragEinfach(`${betragTex(a)} = ${b}`, a, b);
  },
  mittel() {
    const a = nichtNull(-9, 9), b = rechts(9), c = nichtNull(-8, 8), d = b + c;
    const links = betragTex(a);
    return betragEinfach(`${links} ${vz(c)} = ${d}`, a, b, [isoliert(links, b, `Rechne auf beiden Seiten \\(${vz(-c)}\\).`)], `\\(${links} = ${b}\\). `);
  },
  schwer() {
    if (Math.random() < 0.3) {
      // rückwärts: aus den Lösungen die Gleichung
      const a = nichtNull(-8, 8), b = zufall(2, 9);
      return folge({ text: `Die Gleichung \\(|x - a| = b\\) hat die Lösungen \\(${a - b}\\) und \\(${a + b}\\).`, tex: null, schritte: [
        zahlSchritt({ id: 'a', titel: 'Mitte', frage: 'Wie groß ist \\(a\\)?', felder: [{ label: 'a =', soll: a }], tipps: ['\\(|x - a|\\) ist der Abstand von \\(x\\) und \\(a\\) auf der Zahlengeraden.', '\\(a\\) liegt genau in der Mitte der beiden Lösungen.'], loesung: m(`a = (${a - b} + ${a + b < 0 ? `(${a + b})` : a + b}) : 2 = ${a}`) }),
        zahlSchritt({ id: 'b', titel: 'Abstand', frage: 'Wie groß ist \\(b\\)?', felder: [{ label: 'b =', soll: b }], tipps: ['\\(b\\) ist der Abstand jeder Lösung von der Mitte.'], loesung: m(`b = ${a + b} - ${a < 0 ? `(${a})` : a} = ${b}`) }),
      ] });
    }
    if (Math.random() < 0.5) {
      const k = zufall(2, 4), a = nichtNull(-9, 9), b = rechts(7), c = nichtNull(-9, 9), d = k * b + c, links = betragTex(a);
      return betragEinfach(`${k}${links} ${vz(c)} = ${d}`, a, b, [isoliert(links, b, `Erst \\(${vz(-c)}\\) rechnen, dann durch ${k} teilen.`)], `\\(${links} = ${b}\\). `);
    }
    // |kx − a| = b
    const k = zufall(2, 4), a = nichtNull(-9, 9), b = zufall(1, 12);
    const loes = [br(a - b, k), br(a + b, k)], innen = `${k}x ${vz(-a)}`;
    return folge({ text: 'Löse die Betragsgleichung. Brüche dürfen als Bruch stehen bleiben.', tex: `\\left|${innen}\\right| = ${b}`, schritte: [
      anzahlSchritt(2, 'Die rechte Seite ist positiv.', WARUM[2]),
      mengenSchritt({ frage: 'Gib die Lösungsmenge an.', loes, tipps: ['Bilde zwei lineare Gleichungen.', `\\(${innen} = ${b}\\) und \\(${innen} = ${-b}\\)`], loesung: `\\(${innen} = ${b}\\) oder \\(${innen} = ${-b}\\): ${mengeTex(loes)}` }),
    ] });
  },
};

export const arten = [
  { id: 'verhaeltnis', titel: 'Verhältnisgleichungen' },
  { id: 'bruch', titel: 'Bruchgleichungen' },
  { id: 'betrag', titel: 'Betragsgleichungen' },
];
const POOLS = { verhaeltnis: VERHAELTNIS, bruch: BRUCH, betrag: BETRAG };
export function neueAufgabe(stufe, art) {
  if (!art || art === 'mix') art = wahl(arten).id;
  return POOLS[art][stufe]();
}
