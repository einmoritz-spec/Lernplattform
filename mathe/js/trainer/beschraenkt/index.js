// Trainer: Beschränktes Wachstum (rekursiv und explizit)
import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Beschränktes Wachstum';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r2 = (v) => Math.round(v * 100) / 100;
// typische Fehlwerte, die nicht dem Sollwert entsprechen dürfen
const nur = (soll, liste) => liste.filter((f) => f.werte.every((v, i) => Number.isFinite(v) && Math.abs(v - soll[i]) > 0.02));
// Dezimalzahl für TeX, höchstens vier Stellen (alle gegebenen Werte sind damit exakt)
const d = (v) => { const t = String(Math.round(v * 1e4) / 1e4).replace('.', '{,}'); return /^-?\d{5,}/.test(t) ? t.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : t; };
const gerundet = (v) => Math.abs(v * 100 - Math.round(v * 100)) > 1e-7;
const eqn = (v) => (gerundet(v) ? '\\approx' : '=');
const regel = '\\(B(n+1) = B(n) + c\\cdot\\big(S - B(n)\\big)\\): Die Änderung ist ein fester Anteil \\(c\\) des Abstands zur Schranke \\(S\\).';

// Situationen: S = Schranke, B0 = Anfangsbestand. „faellt“: Der Bestand liegt über der Schranke und sinkt.
const AUF = [
  { txt: 'Ein kaltes Getränk steht im Zimmer und erwärmt sich. \\(B(n)\\) ist die Temperatur in °C nach \\(n\\) Zeitschritten von je 5 Minuten', e: '°C', S: [20, 22, 24], B0: [4, 6, 8] },
  { txt: 'Eine Sonnenblume wächst höchstens bis zu ihrer Endhöhe. \\(B(n)\\) ist ihre Höhe in cm nach \\(n\\) Wochen', e: 'cm', S: [160, 200, 240], B0: [10, 20, 40] },
  { txt: 'An einer Schule spricht sich eine Neuigkeit herum. \\(B(n)\\) ist die Zahl der Schülerinnen und Schüler, die sie nach \\(n\\) Tagen kennen', e: '', S: [400, 600, 800], B0: [20, 40, 80] },
  { txt: 'Ein Handy-Akku wird geladen. \\(B(n)\\) ist der Ladestand in Prozent nach \\(n\\) Zeitschritten von je 10 Minuten', e: '%', S: [100], B0: [10, 20, 30, 40] },
];
const AB = [
  { txt: 'Ein heißer Kakao kühlt im Zimmer ab. \\(B(n)\\) ist die Temperatur in °C nach \\(n\\) Zeitschritten von je 5 Minuten', e: '°C', S: [18, 20, 22], B0: [70, 80, 90] },
  { txt: 'Aus einem warmen Teich wird eine Wasserprobe in den Kühlraum gestellt. \\(B(n)\\) ist ihre Temperatur in °C nach \\(n\\) Stunden', e: '°C', S: [4, 6, 8], B0: [24, 28, 30] },
];
function lage(liste, cs) {
  const k = wahl(liste), S = wahl(k.S), B0 = wahl(k.B0), c = wahl(cs);
  const B = (n) => S - (S - B0) * (1 - c) ** n;
  const ein = k.e ? `\\text{ ${k.e === '%' ? '\\%' : k.e}}` : '';
  return { ...k, S, B0, c, B, ein };
}

function schrittB(L, n, id, titel) {
  const { S, B0, c, B, ein } = L, alt = B(n - 1), neu = B(n);
  return zahlSchritt({
    id, titel, frage: `Berechne \\(B(${n})\\)${gerundet(neu) ? ' (auf zwei Nachkommastellen)' : ''}.`,
    felder: [{ label: `B(${n}) ${eqn(neu)}`, soll: neu, nach: ein }], tol: 0.006,
    falsch: nur([neu], [
      { werte: [alt + c * S], hinweis: 'Die Änderung ist ein Anteil des Abstands \\(S - B\\), nicht der ganzen Schranke \\(S\\).' },
      { werte: [c * (S - alt)], hinweis: 'Das ist nur die Änderung. Addiere sie noch zum alten Bestand.' },
      { werte: [alt * (1 + c)], hinweis: 'Das wäre exponentielles Wachstum (Anteil vom Bestand). Hier zählt der Abstand zur Schranke.' },
      ...(n > 1 ? [{ werte: [alt + c * (S - B0)], hinweis: `Der Abstand hat sich verändert: Rechne mit \\(S - B(${n - 1})\\), nicht mit \\(S - B(0)\\).` }] : []),
    ]),
    tipps: [regel, `\\(B(${n}) = ${d(alt)} + ${d(c)} \\cdot (${S} - ${d(alt)})\\)`],
    loesung: `\\(B(${n}) = ${d(alt)} + ${d(c)} \\cdot ${S - alt < 0 ? `(${d(S - alt)})` : d(S - alt)} ${eqn(neu)} ${d(gerundet(neu) ? r2(neu) : neu)}\\)`,
  });
}

function rekursiv(stufe) {
  if (stufe === 'leicht') {
    const L = lage(AUF, [0.5, 0.2, 0.1]), { S, B0, c } = L;
    return folge({ text: `${L.txt} (beschränktes Wachstum).`, tex: `S = ${S},\\quad B(0) = ${B0},\\quad c = ${d(c)}`, schritte: [
      zahlSchritt({ id: 'r', titel: 'Abstand zur Schranke', frage: 'Wie groß ist der Abstand zur Schranke am Anfang?', felder: [{ label: 'S - B(0) =', soll: S - B0 }], falsch: nur([S - B0], [{ werte: [S + B0], hinweis: 'Der Abstand zur Schranke ist eine Differenz: Schranke minus Bestand, nicht plus.' }, { werte: [B0], hinweis: 'Das ist der Anfangsbestand. Gefragt ist, wie weit er noch von \\(S\\) entfernt ist.' }]), tipps: [regel, `Rechne \\(${S} - ${B0}\\).`], loesung: `\\(${S} - ${B0} = ${S - B0}\\)` }),
      schrittB(L, 1, 'b1', 'Erster Schritt'), schrittB(L, 2, 'b2', 'Zweiter Schritt'),
    ] });
  }
  if (stufe === 'mittel') {
    const L = lage(Math.random() < 0.3 ? AB : AUF, [0.2, 0.25, 0.3, 0.4]);
    return folge({ text: `${L.txt}.`, tex: `S = ${L.S},\\quad B(0) = ${L.B0},\\quad c = ${d(L.c)}`, schritte: [
      schrittB(L, 1, 'b1', 'Erster Schritt'), schrittB(L, 2, 'b2', 'Zweiter Schritt'), schrittB(L, 3, 'b3', 'Dritter Schritt'),
    ] });
  }
  // schwer: Schwelle durch schrittweises Rechnen finden
  const L = lage(Math.random() < 0.6 ? AB : AUF, [0.2, 0.25, 0.3]), { S, B0, c, B } = L;
  const ziel = zufall(3, 6), auf = B0 < S;
  // Grenze zwischen B(ziel−1) und B(ziel), deutlich von beiden entfernt
  const G = Math.round(((B(ziel - 1) + B(ziel)) / 2) * 10) / 10;
  return folge({ text: `${L.txt}.`, tex: `S = ${S},\\quad B(0) = ${B0},\\quad c = ${d(c)}`, schritte: [
    schrittB(L, 1, 'b1', 'Erster Schritt'), schrittB(L, 2, 'b2', 'Zweiter Schritt'),
    zahlSchritt({ id: 'n', titel: 'Grenze überschreiten', frage: `Nach wie vielen Schritten ist \\(B(n)\\) zum ersten Mal ${auf ? 'größer' : 'kleiner'} als \\(${d(G)}\\)? Rechne Schritt für Schritt weiter.`, felder: [{ label: 'n =', soll: ziel }],
      falsch: [{ werte: [ziel - 1], hinweis: `\\(B(${ziel - 1})\\) hat die Grenze noch nicht ${auf ? 'überschritten' : 'unterschritten'}. Vergleiche genau.` }],
      tipps: ['Berechne \\(B(3)\\), \\(B(4)\\), … und vergleiche jeden Wert mit der Grenze.', 'Im Taschenrechner: Startwert eingeben, dann immer wieder „Ans + c · (S − Ans)“.'],
      loesung: `\\(B(${ziel - 1}) \\approx ${d(r2(B(ziel - 1)))}\\), \\(B(${ziel}) \\approx ${d(r2(B(ziel)))}\\), also \\(n = ${ziel}\\)` }),
  ] });
}

const langfristig = (L) => auswahlSchritt({ id: 'g', titel: 'Langfristig', frage: 'Was passiert auf lange Sicht?',
  optionen: [{ id: 's', text: `Der Bestand nähert sich \\(${L.S}\\).` }, { id: 'u', text: 'Der Bestand wächst ohne Grenze.' }, { id: 'n', text: 'Der Bestand sinkt auf 0.' }], soll: 's',
  hinweise: { u: 'Je näher der Bestand der Schranke kommt, desto kleiner wird die Änderung. Er überschreitet sie nie.', n: 'Die Änderung zeigt immer in Richtung der Schranke, nicht in Richtung 0.' },
  tipps: ['Der Abstand \\(S - B(n)\\) wird immer kleiner.', `Überlege, wohin sich der Abstand zu \\(S = ${L.S}\\) entwickelt.`], loesung: `Annäherung an die Schranke \\(S = ${L.S}\\).` });

function cSchritt(c, zaehler, nenner, falsch, tipps) {
  return zahlSchritt({ id: 'c', titel: 'Wachstumskonstante', frage: 'Bestimme \\(c\\).', felder: [{ label: 'c =', soll: c }], tol: 0.001, falsch: nur([c], falsch), tipps, loesung: `\\(c = \\dfrac{${d(zaehler)}}{${d(nenner)}} = ${d(c)}\\)` });
}

function konstante(stufe) {
  if (stufe === 'leicht') {
    const L = lage(AUF, [0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), { S, B0, c, B } = L, B1 = B(1);
    return folge({ text: `${L.txt}.`, tex: `S = ${S},\\quad B(0) = ${B0},\\quad B(1) = ${d(B1)}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Zuwachs', frage: 'Wie groß ist der Zuwachs im ersten Schritt?', felder: [{ label: 'B(1) - B(0) =', soll: B1 - B0 }], tipps: ['Der Zuwachs ist die Differenz der beiden Bestände.', `Rechne \\(${d(B1)} - ${B0}\\).`], loesung: `\\(${d(B1)} - ${B0} = ${d(B1 - B0)}\\)` }),
      cSchritt(c, B1 - B0, S - B0, [
        { werte: [(B1 - B0) / B0], hinweis: 'Der Zuwachs ist ein Anteil des Abstands \\(S - B(0)\\), nicht des Anfangsbestands.' },
        { werte: [(B1 - B0) / S], hinweis: 'Teile durch den Abstand \\(S - B(0)\\), nicht durch die ganze Schranke.' },
        { werte: [B1 - B0], hinweis: 'Das ist der Zuwachs selbst. \\(c\\) ist der Anteil: Zuwachs geteilt durch Abstand.' },
      ], [regel, `\\(c = \\dfrac{B(1) - B(0)}{S - B(0)}\\)`]),
      langfristig(L),
    ] });
  }
  if (stufe === 'mittel') {
    const L = lage(Math.random() < 0.3 ? AB : AUF, [0.2, 0.25, 0.4, 0.5]), { S, B0, c, B } = L, B1 = B(1), B2 = B(2);
    return folge({ text: `${L.txt}. Der Anfangswert ist nicht bekannt.`, tex: `S = ${S},\\quad B(1) = ${d(B1)},\\quad B(2) = ${d(B2)}`, schritte: [
      cSchritt(c, B2 - B1, S - B1, [
        { werte: [(B2 - B1) / B1], hinweis: 'Der Zuwachs ist ein Anteil des Abstands zur Schranke, nicht des Bestands.' },
        { werte: [(B2 - B1) / S], hinweis: 'Teile durch \\(S - B(1)\\), nicht durch \\(S\\).' },
      ], [regel, 'Setze \\(n = 1\\) in die Regel ein. Dann sind alle Größen außer \\(c\\) bekannt.']),
      zahlSchritt({ id: 'b0', titel: 'Anfangsbestand', frage: 'Berechne jetzt rückwärts \\(B(0)\\).', felder: [{ label: 'B(0) =', soll: B0 }], tol: 0.006,
        falsch: nur([B0], [{ werte: [B1 - c * (S - B1)], hinweis: 'Der Zuwachs im ersten Schritt hängt vom Abstand \\(S - B(0)\\) ab, nicht von \\(S - B(1)\\). Stelle eine Gleichung für \\(B(0)\\) auf.' }]),
        tipps: [`Der Abstand zur Schranke schrumpft je Schritt mit dem Faktor \\(1 - c = ${d(1 - c)}\\).`, `\\(S - B(1) = (1 - c)\\cdot(S - B(0))\\), also \\(S - B(0) = \\dfrac{${d(S - B1)}}{${d(1 - c)}}\\).`],
        loesung: `\\(S - B(0) = \\dfrac{${d(S - B1)}}{${d(1 - c)}} = ${d(S - B0)}\\), also \\(B(0) = ${B0}\\)` }),
      langfristig(L),
    ] });
  }
  const L = lage(Math.random() < 0.4 ? AB : AUF, [0.2, 0.25, 0.4, 0.5]), { S, B0, c, B } = L, B1 = B(1), B2 = B(2);
  return folge({ text: `${L.txt}. Die Schranke ist nicht bekannt, nur drei Werte.`, tex: `B(0) = ${B0},\\quad B(1) = ${d(B1)},\\quad B(2) = ${d(B2)}`, schritte: [
    zahlSchritt({ id: 'q', titel: 'Faktor der Zuwächse', frage: 'Mit welchem Faktor \\(q\\) ändert sich der Zuwachs von Schritt zu Schritt?', felder: [{ label: 'q =', soll: 1 - c }], tol: 0.001,
      falsch: nur([1 - c], [{ werte: [B2 / B1], hinweis: 'Vergleiche nicht die Bestände, sondern die Zuwächse \\(B(2) - B(1)\\) und \\(B(1) - B(0)\\).' }, { werte: [1 / (1 - c)], hinweis: 'Umgekehrt: späterer Zuwachs geteilt durch früheren.' }]),
      tipps: ['Berechne beide Zuwächse und teile den zweiten durch den ersten.', `Die Zuwächse sind \\(${d(B1 - B0)}\\) und \\(${d(B2 - B1)}\\).`], loesung: `\\(q = \\dfrac{${d(B2 - B1)}}{${d(B1 - B0)}} = ${d(1 - c)}\\)` }),
    zahlSchritt({ id: 'c', titel: 'Wachstumskonstante', frage: 'Bestimme \\(c\\).', felder: [{ label: 'c =', soll: c }], tol: 0.001, falsch: nur([c], [{ werte: [1 - c], hinweis: 'Das ist \\(q\\). Es gilt \\(q = 1 - c\\).' }]), tipps: ['Der Abstand zur Schranke und damit der Zuwachs schrumpft mit \\(1 - c\\).', '\\(c = 1 - q\\)'], loesung: `\\(c = 1 - ${d(1 - c)} = ${d(c)}\\)` }),
    zahlSchritt({ id: 's', titel: 'Schranke', frage: 'Bestimme die Schranke \\(S\\).', felder: [{ label: 'S =', soll: S }], tol: 0.006,
      tipps: [regel, `Setze \\(n = 0\\) ein: \\(B(1) - B(0) = c \\cdot (S - B(0))\\). Stelle nach \\(S\\) um.`], falsch: nur([S], [{ werte: [(B1 - B0) / c], hinweis: 'Das ist der Abstand \\(S - B(0)\\). Addiere noch \\(B(0)\\).' }]),
      loesung: `\\(S = B(0) + \\dfrac{B(1) - B(0)}{c} = ${B0} + \\dfrac{${d(B1 - B0)}}{${d(c)}} = ${S}\\)` }),
  ] });
}

function explizit(stufe) {
  const leicht = stufe === 'leicht';
  const L = lage(leicht || Math.random() < 0.6 ? AUF : AB, leicht ? [0.5, 0.2, 0.1] : [0.1, 0.2, 0.25, 0.3, 0.4]), { S, B0, c, B, ein } = L;
  const q = r2(1 - c), n = leicht ? zufall(2, 4) : zufall(5, 10);
  const geg = `S = ${S},\\quad B(0) = ${B0},\\quad c = ${d(c)}`;
  const abst = S - B0 < 0 ? `(${S - B0})` : String(S - B0);
  const qS = zahlSchritt({ id: 'q', titel: 'Faktor des Abstands', frage: 'Mit welchem Faktor schrumpft der Abstand \\(S - B(n)\\) pro Schritt?', felder: [{ label: 'q =', soll: q }], tol: 0.001, falsch: nur([q], [{ werte: [c], hinweis: 'Das ist der Anteil, der pro Schritt ausgeglichen wird. Gefragt ist der Anteil, der übrig bleibt.' }, { werte: [1 + c], hinweis: 'Der Abstand wird kleiner, der Faktor liegt also unter 1.' }]), tipps: ['Jeder Schritt gleicht den Anteil \\(c\\) des Abstands aus.', `Pro Schritt verschwinden ${Math.round(c * 100)} % des Abstands. Wie viel Prozent bleiben?`], loesung: `\\(q = 1 - ${d(c)} = ${d(q)}\\)` });
  const bS = zahlSchritt({ id: 'b', titel: 'Explizite Formel', frage: `Berechne \\(B(${n})\\) direkt (auf zwei Nachkommastellen).`, felder: [{ label: `B(${n}) \\approx`, soll: B(n), nach: ein }], tol: 0.006,
    falsch: nur([B(n)], [{ werte: [(S - B0) * q ** n], hinweis: 'Das ist der Abstand nach \\(n\\) Schritten. Der Bestand ist \\(S\\) minus dieser Abstand.' }, { werte: [S - (S - B0) * c ** n], hinweis: 'Der Abstand schrumpft mit \\(1 - c\\), nicht mit \\(c\\).' }, { werte: [B(n - 1)], hinweis: 'Der Exponent ist die Anzahl der Schritte \\(n\\).' }, { werte: [B0 + n * c * (S - B0)], hinweis: 'Die Änderung bleibt nicht gleich, sie wird mit dem Abstand kleiner.' }]),
    tipps: ['\\(B(n) = S - (S - B(0)) \\cdot q^n\\)', `\\(B(${n}) = ${S} - ${abst} \\cdot ${d(q)}^{${n}}\\). Berechne zuerst die Potenz.`], loesung: `\\(B(${n}) = ${S} - ${abst} \\cdot ${d(q)}^{${n}} \\approx ${d(r2(B(n)))}\\)` });
  if (leicht) return folge({ text: `${L.txt}.`, tex: geg, schritte: [qS, bS] });
  if (stufe === 'mittel') {
    const formel = auswahlSchritt({ id: 'f', titel: 'Formel wählen', frage: 'Welche Formel beschreibt \\(B(n)\\)?', soll: 'r',
      optionen: [{ id: 'a', text: `\\(B(n) = ${S} - ${abst} \\cdot ${d(c)}^n\\)` }, { id: 'r', text: `\\(B(n) = ${S} - ${abst} \\cdot ${d(q)}^n\\)` }, { id: 'e', text: `\\(B(n) = ${B0} \\cdot ${d(r2(1 + c))}^n\\)` }, { id: 'l', text: `\\(B(n) = ${B0} + ${abst} \\cdot ${d(q)}^n\\)` }],
      hinweise: { a: 'Die Basis ist der Anteil des Abstands, der übrig bleibt.', e: 'Das ist exponentielles Wachstum ohne Schranke.', l: 'Prüfe \\(n = 0\\) und großes \\(n\\): Kommt \\(B(0)\\) heraus und nähert sich der Wert \\(S\\)?' },
      tipps: ['Bei \\(n = 0\\) muss \\(B(0)\\) herauskommen.', 'Für großes \\(n\\) muss sich der Wert der Schranke \\(S\\) nähern.'], loesung: `\\(B(n) = S - (S - B(0))\\cdot(1-c)^n = ${S} - ${abst} \\cdot ${d(q)}^n\\)` });
    return folge({ text: `${L.txt}.`, tex: geg, schritte: [formel, bS] });
  }
  // schwer: nach n auflösen
  const auf = B0 < S, ziel = zufall(4, 9), G = Math.round(B(ziel - 0.5) * 10) / 10, t = Math.log((S - G) / (S - B0)) / Math.log(q);
  return folge({ text: `${L.txt}.`, tex: geg, schritte: [
    qS,
    zahlSchritt({ id: 't', titel: 'Gleichung lösen', frage: `Löse die Gleichung \\(B(n) = ${d(G)}\\) nach \\(n\\) (auf zwei Nachkommastellen).`, felder: [{ label: 'n \\approx', soll: t }], tol: 0.006,
      falsch: nur([t], [{ werte: [Math.log(G / B0) / Math.log(1 + c)], hinweis: 'Das passt zu exponentiellem Wachstum. Hier musst du die Formel \\(S - (S - B(0))q^n\\) verwenden.' }, { werte: [(S - G) / (S - B0) / q], hinweis: 'Um einen Exponenten zu berechnen, musst du logarithmieren.' }]),
      tipps: [`\\(${S} - ${abst} \\cdot ${d(q)}^n = ${d(G)}\\). Stelle zuerst die Potenz allein.`, `\\(${d(q)}^n = \\dfrac{${d(S - G)}}{${d(S - B0)}}\\)`],
      loesung: `\\(n = \\dfrac{\\ln\\left(\\frac{${d(S - G)}}{${d(S - B0)}}\\right)}{\\ln(${d(q)})} \\approx ${d(r2(t))}\\)` }),
    zahlSchritt({ id: 'ab', titel: 'Deutung', frage: `Nach wie vielen ganzen Schritten ist \\(B(n)\\) zum ersten Mal ${auf ? 'größer' : 'kleiner'} als \\(${d(G)}\\)?`, felder: [{ label: 'n =', soll: ziel }],
      falsch: [{ werte: [ziel - 1], hinweis: 'Abrunden reicht nicht: Nach so vielen Schritten ist die Grenze noch nicht erreicht.' }], tipps: ['\\(n\\) muss eine ganze Zahl sein.', 'Runde das Ergebnis von eben auf.'], loesung: `\\(n = ${ziel}\\) (aufrunden)` }),
  ] });
}

export const arten = [
  { id: 'rekursiv', titel: 'Schritt für Schritt (rekursiv)' },
  { id: 'konstante', titel: 'Wachstumskonstante und Grenze' },
  { id: 'explizit', titel: 'Explizite Formel' },
];
const BAU = { rekursiv, konstante, explizit };
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art](stufe);
}
