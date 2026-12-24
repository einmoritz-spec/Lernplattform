// Trainer: Lineare Funktionen – Nullstelle, Monotonie, Achsenschnittpunkte, Wertetabelle, Graph und Gleichung

import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt as Z, auswahlSchritt as A, reihenSchritt as R, termSchritt as T, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Nullstelle, Monotonie und Achsenschnittpunkte';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'nullstelle', titel: 'Nullstelle und y-Achsenabschnitt' },
  { id: 'monotonie', titel: 'Steigend oder fallend' },
  { id: 'zuordnen', titel: 'Gleichung zum Graphen' },
  { id: 'tabelle', titel: 'Wertetabelle' },
  { id: 'graph', titel: 'Graph zur Gleichung' },
];

const B = (z, n = 1) => new Bruch(z, n);
const t = (b) => b.tex();
const kl = (b) => (b.wert < 0 ? `\\left(${t(b)}\\right)` : t(b));
const mx = (m, v = 'x') => (m.null ? '' : `${m.eq(1) ? '' : m.eq(-1) ? '-' : t(m)}${v}`);
const rechts = (m, n) => (m.null ? t(n) : n.null ? mx(m) : `${mx(m)} ${n.wert < 0 ? '-' : '+'} ${t(n.abs())}`);
const fTex = (m, n, name = 'f') => `${name}(x) = ${rechts(m, n)}`;
const wert = (m, n, x) => m.mul(x).add(n);
const plain = (b) => b.text().replace('−', '-');
const punktTex = (n, x, y) => `${n}\\left(${t(x)} \\mid ${t(y)}\\right)`;

const bild = (m, n, punkte = []) => ({ funktionen: [{ f: (x) => m.wert * x + n.wert, farbe: FARBEN[0] }], punkte });
const einheiten = { x: 12, y: 12 };
const LEER = () => ({ funktionen: [], punkte: [], einheiten });
// Graph erscheint erst, wenn alle Schritte gelöst sind
function mitBild(text, schritte, ende, tex = null) {
  const a = folge({ text, tex, grafik: LEER(), schritte });
  const offen = new Set(schritte.map((s) => s.id));
  a.nachSchritt = (sid) => { offen.delete(sid); return offen.size ? null : ende; };
  return a;
}

const nstSchritt = (m, n, id = 'x0') => {
  const x0 = B(0).sub(n).div(m);
  return Z({ id, titel: 'Nullstelle', frage: 'Berechne die Nullstelle. (Bruch erlaubt)', felder: [{ label: 'x_0 =', soll: x0.wert }], tol: 1e-6, tipps: ['An der Nullstelle ist \\(f(x) = 0\\).', `Löse \\(0 = ${rechts(m, n)}\\) nach \\(x\\) auf.`], loesung: `\\(0 = ${rechts(m, n)} \\Rightarrow ${mx(m)} = ${t(B(0).sub(n))} \\Rightarrow x_0 = ${t(x0)}\\)`,
    falsch: n.null ? [] : [{ werte: [-x0.wert], hinweis: 'Vorzeichen: Beim Umstellen wechselt die Zahl das Vorzeichen.' }, { werte: [n.wert], hinweis: 'Das ist der y-Achsenabschnitt, nicht die Nullstelle.' }] });
};
const nSchritt = (m, n, id = 'n') => Z({ id, titel: 'y-Achsenabschnitt', frage: 'Bei welchem y-Wert schneidet der Graph die y-Achse?', felder: [{ label: 'y =', soll: n.wert }], tol: 1e-6, tipps: ['Auf der y-Achse ist \\(x = 0\\).', 'Berechne \\(f(0)\\).'], loesung: `\\(f(0) = ${t(n)}\\)` });

// ---------- Nullstelle und y-Achsenabschnitt ----------
function nullstelle(stufe) {
  if (stufe === 'leicht') {
    const m = B(wahl([-4, -3, -2, 2, 3, 4])), x0 = B(nichtNull(-5, 5)), n = B(0).sub(m.mul(x0));
    return mitBild(`Gegeben ist \\(${fTex(m, n)}\\).`, [nSchritt(m, n), nstSchritt(m, n)], bild(m, n, [{ x: x0.wert, y: 0, label: 'N' }, { x: 0, y: n.wert, label: 'S' }]));
  }
  if (stufe === 'mittel') {
    const m = B(wahl([-3, -2, 2, 3, 5]), wahl([4, 7])), n = B(nichtNull(-6, 6));
    const x0 = B(0).sub(n).div(m);
    return mitBild(`Gegeben ist \\(${fTex(m, n)}\\). Bestimme die Schnittpunkte mit den Achsen.`, [
      A({ id: 'ansatz', titel: 'Ansatz', frage: 'Welchen Ansatz brauchst du für den Schnittpunkt mit der x-Achse?', optionen: mischen([{ id: 'f0', text: '\\(f(x) = 0\\)' }, { id: 'x0', text: '\\(f(0)\\) berechnen' }, { id: 'm', text: 'die Steigung gleich 0 setzen' }]), soll: 'f0', tipps: ['Auf der x-Achse ist der y-Wert 0.'], loesung: 'Auf der x-Achse gilt \\(f(x) = 0\\).' }),
      nstSchritt(m, n), nSchritt(m, n),
    ], bild(m, n, [{ x: x0.wert, y: 0, label: 'N' }, { x: 0, y: n.wert, label: 'S' }]));
  }
  // schwer: aus Steigung und Nullstelle bzw. zwei Punkten rückwärts
  const m = B(wahl([-3, -2, -1, 1, 2, 3]), wahl([2, 4, 5]));
  if (Math.random() < 0.5) {
    const x0 = B(nichtNull(-6, 6)), n = B(0).sub(m.mul(x0));
    return mitBild(`Eine Gerade hat die Steigung \\(m = ${t(m)}\\) und die Nullstelle \\(x_0 = ${t(x0)}\\).`, [
      Z({ id: 'n', titel: 'y-Achsenabschnitt', frage: 'Bestimme den y-Achsenabschnitt \\(n\\). (Bruch erlaubt)', felder: [{ label: 'n =', soll: n.wert }], tol: 1e-6, tipps: ['Die Gerade geht durch \\((x_0 \\mid 0)\\).', 'Setze den Punkt in \\(y = mx + n\\) ein.'], loesung: `\\(0 = ${t(m)} \\cdot ${kl(x0)} + n \\Rightarrow n = ${t(n)}\\)`, falsch: [{ werte: [-n.wert], hinweis: 'Vorzeichen prüfen.' }] }),
      T({ id: 'f', titel: 'Funktionsgleichung', frage: 'Gib die Funktionsgleichung an.', f: (x) => m.wert * x + n.wert, xs: stellen(-6, 6), plain: `(${plain(m)})*x+(${plain(n)})`, tipps: ['\\(f(x) = mx + n\\)'], loesung: `\\(${fTex(m, n)}\\)` }),
    ], bild(m, n, [{ x: x0.wert, y: 0, label: 'N' }]));
  }
  const d = m.n;
  const x1 = B(zufall(-2, 1) * d), x2 = x1.add(d), n = B(nichtNull(-4, 4)), y1 = wert(m, n, x1), y2 = wert(m, n, x2);
  const x0 = B(0).sub(n).div(m);
  return mitBild(`Eine Gerade geht durch \\(${punktTex('P', x1, y1)}\\) und \\(${punktTex('Q', x2, y2)}\\). Wo schneidet sie die Achsen?`, [
    Z({ id: 'm', titel: 'Steigung', frage: 'Bestimme die Steigung. (Bruch erlaubt)', felder: [{ label: 'm =', soll: m.wert }], tol: 1e-6, tipps: ['\\(m = \\dfrac{y_2 - y_1}{x_2 - x_1}\\)'], loesung: `\\(m = \\dfrac{${t(y2)} - ${kl(y1)}}{${t(x2)} - ${kl(x1)}} = ${t(m)}\\)`, falsch: [{ werte: [-m.wert], hinweis: 'Vorzeichen: Achte auf die Reihenfolge in Zähler und Nenner.' }] }),
    Z({ id: 'n', titel: 'y-Achsenabschnitt', frage: 'Bestimme \\(n\\).', felder: [{ label: 'n =', soll: n.wert }], tol: 1e-6, tipps: ['Setze \\(P\\) in \\(y = mx + n\\) ein.'], loesung: `\\(${t(y1)} = ${t(m)} \\cdot ${kl(x1)} + n \\Rightarrow n = ${t(n)}\\)` }),
    nstSchritt(m, n),
  ], bild(m, n, [{ x: x1.wert, y: y1.wert, label: 'P' }, { x: x2.wert, y: y2.wert, label: 'Q' }, { x: x0.wert, y: 0, label: 'N' }]));
}

// ---------- Steigend oder fallend ----------
const VERLAUF = [{ id: 's', text: 'steigend' }, { id: 'f', text: 'fallend' }, { id: 'k', text: 'konstant' }];
const art3 = (m) => (m.null ? 'k' : m.wert > 0 ? 's' : 'f');
function monotonie(stufe) {
  const verlaufReihen = (liste) => liste.map((g) => ({ label: `\\(${g.tex}\\)`, optionen: VERLAUF, soll: art3(g.m), hinweis: 'Entscheidend ist die Zahl vor \\(x\\): positiv steigt, negativ fällt, ohne \\(x\\) konstant.' }));
  if (stufe === 'leicht') {
    const mz = mischen([1, 2, 3, 4, 5]);
    const s = { m: B(mz[0]), n: B(nichtNull(-6, 6)) }, f = { m: B(-mz[1]), n: B(nichtNull(-6, 6)) }, k = { m: B(0), n: B(nichtNull(-6, 6)) };
    const liste = mischen([s, f, k]).map((g, i) => ({ ...g, tex: fTex(g.m, g.n, 'fgh'[i]) }));
    const steil = [s, f].sort((a, b) => Math.abs(b.m.wert) - Math.abs(a.m.wert))[0];
    const sT = liste.find((g) => g.m.eq(steil.m));
    return folge({ text: 'Untersuche die drei Funktionen.', grafik: null, schritte: [
      R({ id: 'v', titel: 'Verlauf', frage: 'Steigt, fällt oder ist die Gerade konstant?', reihen: verlaufReihen(liste), tipps: ['Schau auf die Zahl vor \\(x\\).'], loesung: liste.map((g) => `\\(${g.tex}\\): ${VERLAUF.find((v) => v.id === art3(g.m)).text}`).join('; ') }),
      A({ id: 'st', titel: 'Steilste Gerade', frage: 'Welche Gerade ist am steilsten?', optionen: liste.map((g, i) => ({ id: 'fgh'[i], text: `\\(${g.tex}\\)` })), soll: 'fgh'[liste.indexOf(sT)], tipps: ['Je größer der Betrag der Steigung, desto steiler.'], loesung: `\\(|m| = ${t(steil.m.abs())}\\) ist am größten.` }),
    ] });
  }
  if (stufe === 'mittel') {
    // umgestellte Formen: erst Steigung bestimmen
    const a = wahl([2, 3, 4, 5]), c = nichtNull(-8, 8), m1 = B(-a), g1 = { m: m1, tex: `y = ${c} - ${a}x` };
    const b = wahl([2, 3, 4]), k = wahl([1, 2, 3]) * b, vz = wahl([1, -1]), m2 = B(-vz * k, b);
    const g2 = { m: m2, tex: `${vz * k}x + ${b}y = ${c * b}` };
    const liste = [g1, g2];
    return folge({ text: 'Die Gleichungen sind nicht in der Form \\(y = mx + n\\). Bestimme die Steigungen.', tex: liste.map((g) => g.tex), grafik: null, schritte: [
      Z({ id: 'm1', titel: 'Erste Steigung', frage: `Welche Steigung hat \\(${g1.tex}\\)?`, felder: [{ label: 'm =', soll: m1.wert }], tol: 1e-6, tipps: ['Die Steigung ist die Zahl, die zu \\(x\\) gehört, mit Vorzeichen.'], loesung: `\\(y = -${a}x ${c < 0 ? '-' : '+'} ${Math.abs(c)}\\), also \\(m = -${a}\\)`, falsch: [{ werte: [a], hinweis: 'Das Minus vor \\(x\\) gehört zur Steigung.' }, { werte: [c], hinweis: 'Die Zahl ohne \\(x\\) ist der y-Achsenabschnitt.' }] }),
      Z({ id: 'm2', titel: 'Zweite Steigung', frage: `Welche Steigung hat \\(${g2.tex}\\)? (Bruch erlaubt)`, felder: [{ label: 'm =', soll: m2.wert }], tol: 1e-6, tipps: ['Löse die Gleichung nach \\(y\\) auf.', `Bringe den \\(x\\)-Term nach rechts und teile durch \\(${b}\\).`], loesung: `\\(${b}y = ${-vz * k}x ${c < 0 ? '-' : '+'} ${Math.abs(c * b)} \\Rightarrow y = ${rechts(m2, B(c))}\\), also \\(m = ${t(m2)}\\)`, falsch: [{ werte: [vz * k], hinweis: 'Zuerst nach \\(y\\) auflösen.' }] }),
      R({ id: 'v', titel: 'Verlauf', frage: 'Steigt oder fällt die Gerade?', reihen: verlaufReihen(liste), tipps: ['Positive Steigung steigt, negative fällt.'], loesung: liste.map((g) => `\\(${g.tex}\\): ${g.m.wert > 0 ? 'steigend' : 'fallend'}`).join('; ') }),
    ] });
  }
  // schwer: Parameter
  const p = nichtNull(-5, 5), q = nichtNull(-6, 6), s = wahl([1, -1]), x0 = wahl([-2, -1, 1, 2, 3]);
  // f(x) = (s·a - p)x + q ; steigend ⇔ s·a > p
  const koef = `(${s < 0 ? '-' : ''}a ${p < 0 ? '+' : '-'} ${Math.abs(p)})`;
  const tex = `f_a(x) = ${koef}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}`;
  const grenze = s * p, richtig = s > 0 ? '>' : '<';
  const mNull = B(-q, x0), aNull = mNull.add(p).mul(s);
  return folge({ text: `Gegeben ist die Funktionenschar \\(${tex}\\).`, grafik: null, schritte: [
    A({ id: 'st', titel: 'Steigend', frage: 'Für welche \\(a\\) ist \\(f_a\\) steigend?', optionen: mischen([{ id: '>', text: `\\(a > ${grenze}\\)` }, { id: '<', text: `\\(a < ${grenze}\\)` }, { id: '>-', text: `\\(a > ${-grenze}\\)` }, { id: '<-', text: `\\(a < ${-grenze}\\)` }]), soll: richtig, tipps: ['Die Steigung muss positiv sein.', `Löse \\(${koef.slice(1, -1)} > 0\\). Beim Teilen durch \\(-1\\) dreht sich das Zeichen um.`], loesung: `\\(${koef.slice(1, -1)} > 0 \\Rightarrow a ${richtig} ${grenze}\\)` }),
    Z({ id: 'k', titel: 'Konstant', frage: 'Für welches \\(a\\) ist der Graph parallel zur x-Achse?', felder: [{ label: 'a =', soll: grenze }], tipps: ['Dann ist die Steigung 0.'], loesung: `\\(${koef.slice(1, -1)} = 0 \\Rightarrow a = ${grenze}\\)` }),
    Z({ id: 'a', titel: 'Vorgegebene Nullstelle', frage: `Für welches \\(a\\) hat \\(f_a\\) die Nullstelle \\(x_0 = ${x0}\\)? (Bruch erlaubt)`, felder: [{ label: 'a =', soll: aNull.wert }], tol: 1e-6, tipps: [`Setze \\(f_a(${x0}) = 0\\).`, 'Löse die Gleichung nach \\(a\\) auf.'], loesung: `\\(0 = ${koef} \\cdot ${x0 < 0 ? `(${x0})` : x0} ${q < 0 ? '-' : '+'} ${Math.abs(q)} \\Rightarrow ${koef.slice(1, -1)} = ${t(mNull)} \\Rightarrow a = ${t(aNull)}\\)` }),
  ] });
}

// ---------- Gleichung zum Graphen ----------
const gleichungsOptionen = (kandidaten) => {
  const liste = [];
  for (const [m, n] of kandidaten) if (!liste.some(([a, b]) => a.eq(m) && b.eq(n))) liste.push([m, n]);
  return liste.slice(0, 4).map(([m, n], i) => ({ id: `o${i}`, text: `\\(y = ${rechts(m, n)}\\)` }));
};
function auswahlGleichung(m, n) {
  const kehr = m.abs().eq(1) ? m.mul(2) : B(1).div(m);
  const opt = gleichungsOptionen([[m, n], [B(0).sub(m), n], [m, B(0).sub(n)], [kehr, n], [B(0).sub(m), B(0).sub(n)]]);
  return A({ id: 'g', titel: 'Gleichung wählen', frage: 'Welche Gleichung gehört zum Graphen?', optionen: mischen(opt), soll: 'o0', tipps: ['Vergleiche den Schnitt mit der y-Achse.', 'Steigt oder fällt die Gerade? Wie steil ist sie?'], loesung: `\\(y = ${rechts(m, n)}\\): Schnitt mit der y-Achse bei \\(${t(n)}\\), Steigung \\(${t(m)}\\).` });
}
function zuordnen(stufe) {
  if (stufe === 'schwer') {
    // Gleichung selbst aufstellen und Nullstelle berechnen
    const m = B(wahl([-3, -2, -1, 1, 2, 3]), wahl([2, 4])), n = B(nichtNull(-3, 3));
    const d = m.n;
    const punkte = [{ x: 0, y: n.wert, label: 'P' }, { x: d, y: wert(m, n, B(d)).wert, label: 'Q' }];
    return folge({ text: 'Bestimme die Gleichung der gezeichneten Geraden. \\(P\\) und \\(Q\\) liegen auf Gitterpunkten.', grafik: { ...bild(m, n, punkte), einheiten }, schritte: [
      T({ id: 'f', titel: 'Funktionsgleichung', frage: 'Gib die Gleichung an.', f: (x) => m.wert * x + n.wert, xs: stellen(-6, 6), plain: `(${plain(m)})*x+(${plain(n)})`, tipps: ['Lies \\(n\\) auf der y-Achse ab.', 'Zeichne ein Steigungsdreieck von \\(P\\) nach \\(Q\\).'], loesung: `\\(${fTex(m, n)}\\)` }),
      nstSchritt(m, n),
    ] });
  }
  const m = stufe === 'leicht' ? B(wahl([-2, -1, 1, 2, 3])) : B(wahl([-3, -1, 1, 3]), 2), n = B(nichtNull(-4, 4));
  const schritte = [Z({ id: 'n', titel: 'y-Achsenabschnitt', frage: 'Lies ab: Wo schneidet die Gerade die y-Achse?', felder: [{ label: 'n =', soll: n.wert }], tol: 1e-6, tipps: ['Suche den Punkt mit \\(x = 0\\).'], loesung: `\\(n = ${t(n)}\\)` })];
  if (stufe === 'mittel') schritte.push(Z({ id: 'm', titel: 'Steigung', frage: 'Lies die Steigung ab. (Bruch erlaubt)', felder: [{ label: 'm =', soll: m.wert }], tol: 1e-6, tipps: ['Gehe 2 Kästchen nach rechts. Wie viele geht es hoch oder runter?'], loesung: `\\(m = \\dfrac{${m.z}}{2}\\)`, falsch: [{ werte: [-m.wert], hinweis: 'Fällt oder steigt die Gerade?' }, { werte: [m.z], hinweis: 'Teile durch die Schrittweite nach rechts.' }] }));
  schritte.push(auswahlGleichung(m, n));
  return folge({ text: 'Die Abbildung zeigt eine Gerade.', grafik: { ...bild(m, n), einheiten }, schritte });
}

// ---------- Wertetabelle ----------
const tabTex = (xs, ys) => `\\begin{array}{c|${'c'.repeat(xs.length)}} x & ${xs.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}`;
function tabelle(stufe) {
  if (stufe === 'schwer') {
    const m = B(wahl([-3, -2, -1, 2, 3, 4])), n = B(nichtNull(-6, 6)), d = zufall(2, 3);
    const x1 = zufall(-3, 0), x2 = x1 + d, x3 = x2 + zufall(2, 4), y = (x) => wert(m, n, B(x)).wert;
    const x4 = x3 + zufall(1, 3);
    return folge({ text: 'Die Wertetabelle gehört zu einer linearen Funktion.', tex: tabTex([x1, x2, x3, '?'], [y(x1), y(x2), '?', y(x4)]), grafik: null, schritte: [
      Z({ id: 'm', titel: 'Steigung', frage: 'Bestimme die Steigung.', felder: [{ label: 'm =', soll: m.wert }], tipps: ['Wie ändert sich \\(y\\), wenn \\(x\\) um die Differenz der ersten beiden Werte wächst?'], loesung: `\\(m = \\dfrac{${y(x2)} - ${y(x1) < 0 ? `(${y(x1)})` : y(x1)}}{${x2} - ${x1 < 0 ? `(${x1})` : x1}} = ${t(m)}\\)`, falsch: [{ werte: [y(x2) - y(x1)], hinweis: 'Teile noch durch die Änderung von \\(x\\).' }] }),
      Z({ id: 'y3', titel: 'Fehlender y-Wert', frage: `Welcher \\(y\\)-Wert gehört zu \\(x = ${x3}\\)?`, felder: [{ label: 'y =', soll: y(x3) }], tipps: ['Gehe mit der Steigung vom bekannten Wert aus weiter.'], loesung: `\\(y = ${y(x2)} + ${kl(m)} \\cdot ${x3 - x2} = ${y(x3)}\\)` }),
      Z({ id: 'x4', titel: 'Fehlender x-Wert', frage: `Zu welchem \\(x\\) gehört \\(y = ${y(x4)}\\)?`, felder: [{ label: 'x =', soll: x4 }], tipps: ['Stelle zuerst \\(y = mx + n\\) auf.'], loesung: `\\(${y(x4)} = ${rechts(m, n)} \\Rightarrow x = ${x4}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const m = B(wahl([-3, -1, 1, 3]), 2), n = B(nichtNull(-4, 4)), xs = [-4, -1, 0, 3], y = (x) => wert(m, n, B(x));
    const px = wahl([-6, -2, 2, 4, 6]), liegt = Math.random() < 0.5, py = liegt ? y(px) : y(px).add(wahl([-1, 1]));
    return folge({ text: `Fülle die Wertetabelle zu \\(${fTex(m, n)}\\) aus.`, tex: tabTex(xs, xs.map(() => '?')), grafik: null, schritte: [
      Z({ id: 'w', titel: 'Wertetabelle', frage: 'Berechne die Funktionswerte. (Brüche oder Kommazahlen)', felder: xs.map((x) => ({ label: `f(${x}) =`, soll: y(x).wert })), tol: 1e-6, tipps: ['Setze jeden \\(x\\)-Wert ein. Setze negative Zahlen in Klammern.'], loesung: xs.map((x) => `\\(f(${x}) = ${t(y(x))}\\)`).join(', ') }),
      A({ id: 'p', titel: 'Punktprobe', frage: `Liegt \\(${punktTex('P', B(px), py)}\\) auf dem Graphen?`, optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: liegt ? 'ja' : 'nein', tipps: [`Berechne \\(f(${px})\\) und vergleiche.`], loesung: `\\(f(${px}) = ${t(y(px))}\\), also ${liegt ? 'liegt \\(P\\) auf dem Graphen' : 'liegt \\(P\\) nicht auf dem Graphen'}.` }),
    ] });
  }
  const m = B(wahl([-3, -2, 2, 3, 4])), n = B(nichtNull(-5, 5)), xs = [-2, 0, 1, 3], y = (x) => wert(m, n, B(x)).wert;
  return folge({ text: `Fülle die Wertetabelle zu \\(${fTex(m, n)}\\) aus.`, tex: tabTex(xs, xs.map(() => '?')), grafik: null, schritte: [
    Z({ id: 'w', titel: 'Wertetabelle', frage: 'Berechne die Funktionswerte.', felder: xs.map((x) => ({ label: `f(${x}) =`, soll: y(x) })), tipps: ['Setze jeden \\(x\\)-Wert ein.'], loesung: xs.map((x) => `\\(f(${x}) = ${y(x)}\\)`).join(', ') }),
    A({ id: 's', titel: 'Ablesen', frage: 'Welcher Wert der Tabelle ist der y-Achsenabschnitt?', optionen: xs.map((x) => ({ id: String(x), text: `\\(f(${x})\\)` })), soll: '0', tipps: ['Auf der y-Achse ist \\(x = 0\\).'], loesung: `\\(f(0) = ${t(n)}\\)` }),
  ] });
}

// ---------- Graph zur Gleichung ----------
function miniGraph(m, n) {
  const G = 160, U = G / 12, px = (x) => G / 2 + x * U, py = (y) => G / 2 - y * U;
  let s = `<svg class="zs-bild" viewBox="0 0 ${G} ${G}" width="100%" style="max-width:190px;display:block;margin:auto" role="img" aria-label="Graph einer Geraden"><rect width="${G}" height="${G}" fill="#fff"/>`;
  for (let i = -5; i <= 5; i++) s += `<path d="M${px(i)} 0V${G}M0 ${py(i)}H${G}" stroke="#e2e8f0" stroke-width="1"/>`;
  s += `<path d="M0 ${py(0)}H${G}M${px(0)} 0V${G}" stroke="#475569" stroke-width="1.5"/><path d="M${px(1)} ${py(0) - 3}v6M${px(0) - 3} ${py(1)}h6" stroke="#475569" stroke-width="1.5"/><text x="${px(1) - 3}" y="${py(0) + 13}" font-size="10" fill="#475569">1</text><text x="${px(0) - 10}" y="${py(1) + 4}" font-size="10" fill="#475569">1</text>`;
  s += `<text x="${G - 9}" y="${py(0) - 5}" font-size="11" fill="#475569">x</text><text x="${px(0) + 5}" y="11" font-size="11" fill="#475569">y</text>`;
  return `${s}<line x1="${px(-7)}" y1="${py(m.wert * -7 + n.wert)}" x2="${px(7)}" y2="${py(m.wert * 7 + n.wert)}" stroke="#2563eb" stroke-width="3"/></svg>`;
}
function graphWahl(m, n) {
  const kehr = m.abs().eq(1) ? m.mul(2) : B(1).div(m);
  const liste = [];
  for (const [a, b] of [[m, n], [B(0).sub(m), n], [m, B(0).sub(n)], [kehr, n], [B(0).sub(m), B(0).sub(n)]]) if (!liste.some(([c, d]) => c.eq(a) && d.eq(b))) liste.push([a, b]);
  const opt = mischen(liste.slice(0, 4).map(([a, b], i) => ({ id: `o${i}`, text: miniGraph(a, b) })));
  return A({ id: 'g', titel: 'Graph wählen', frage: 'Welcher Graph gehört zur Gleichung?', optionen: opt, soll: 'o0', tipps: ['Prüfe zuerst den Schnitt mit der y-Achse.', 'Prüfe dann: steigend oder fallend, und wie steil?'], loesung: `Der Graph schneidet die y-Achse bei \\(${t(n)}\\) und hat die Steigung \\(${t(m)}\\).` });
}
function graph(stufe) {
  const m = stufe === 'leicht' ? B(wahl([-2, -1, 1, 2, 3])) : B(wahl([-3, -2, -1, 1, 2, 3]), stufe === 'mittel' ? wahl([2, 3]) : wahl([1, 2, 3]));
  const n = B(nichtNull(-3, 3));
  const schritte = [];
  let text = `Gegeben ist \\(${fTex(m, n)}\\).`;
  if (stufe === 'schwer') {
    // implizite Form a·x + b·y = c
    const b = m.n * wahl([1, 2]) * wahl([1, -1]), a = -m.wert * b, c = n.wert * b;
    const A1 = Math.round(a), C = Math.round(c);
    text = `Gegeben ist die Gerade \\(${A1 === 1 ? '' : A1 === -1 ? '-' : A1}x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${C}\\).`;
    schritte.push(T({ id: 'y', titel: 'Nach y auflösen', frage: 'Schreibe die Gleichung in der Form \\(y = mx + n\\).', label: 'y =', f: (x) => m.wert * x + n.wert, xs: stellen(-6, 6), plain: `(${plain(m)})*x+(${plain(n)})`, tipps: ['Bringe den \\(x\\)-Term auf die rechte Seite.', `Teile dann durch \\(${b}\\).`], loesung: `\\(y = ${rechts(m, n)}\\)` }));
  } else {
    schritte.push(Z({ id: 'n', titel: 'y-Achsenabschnitt', frage: 'Wo schneidet der Graph die y-Achse?', felder: [{ label: 'y =', soll: n.wert }], tipps: ['Berechne \\(f(0)\\).'], loesung: `\\(f(0) = ${t(n)}\\)` }));
    if (stufe === 'mittel') schritte.push(A({ id: 'v', titel: 'Verlauf', frage: 'Steigt oder fällt die Gerade?', optionen: VERLAUF.slice(0, 2), soll: art3(m), tipps: ['Schau auf das Vorzeichen der Steigung.'], loesung: `\\(m = ${t(m)}\\): ${m.wert > 0 ? 'steigend' : 'fallend'}` }));
  }
  schritte.push(graphWahl(m, n));
  return folge({ text, grafik: null, schritte });
}

const BAU = { nullstelle, monotonie, zuordnen, tabelle, graph };
export function neueAufgabe(stufe = 'leicht', art) {
  if (!BAU[art]) art = wahl(arten).id;
  return BAU[art](stufe);
}
