// Trainer: Vierfeldertafel, Baumdiagramm, bedingte Wahrscheinlichkeit, Unabhängigkeit

import { wahl, zufall, zahlWert, dezTex } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

export const titel = 'Vierfeldertafel und Baumdiagramm';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { eins: 'eine Person', pro: 'sie', wer: 'Personen', dat: 'Personen', text: 'Bei einem Gesundheitstest wird untersucht, ob eine Person eine bestimmte Erkrankung hat (\\(K\\)) und ob der Test positiv ausfällt (\\(T\\)).', a: 'erkrankt', na: 'gesund', b: 'positiv', nb: 'negativ', A: 'K', B: 'T', satzA: 'erkrankt ist', satzB: 'positiv getestet wird' },
  { eins: 'eine Person', pro: 'sie', wer: 'Jugendliche', dat: 'Jugendlichen', text: 'In einer Umfrage unter Jugendlichen wird erfasst, ob jemand ein Instrument spielt (\\(I\\)) und ob jemand im Schulchor singt (\\(C\\)).', a: 'Instrument', na: 'kein Instrument', b: 'Chor', nb: 'kein Chor', A: 'I', B: 'C', satzA: 'ein Instrument spielt', satzB: 'im Chor singt' },
  { eins: 'ein Bauteil', pro: 'es', wer: 'Bauteile', dat: 'Bauteilen', text: 'In einer Fabrik ist ein Teil der Bauteile defekt (\\(D\\)). Eine automatische Prüfung schlägt Alarm (\\(A\\)) – nicht immer zu Recht.', a: 'defekt', na: 'in Ordnung', b: 'Alarm', nb: 'kein Alarm', A: 'D', B: 'A', satzA: 'defekt ist', satzB: 'einen Alarm auslöst' },
  { eins: 'ein Fahrgast', pro: 'er', wer: 'Fahrgäste', dat: 'Fahrgästen', text: 'Bei einer Kontrolle im Bus wird erfasst, ob Fahrgäste eine Monatskarte haben (\\(M\\)) und ob sie täglich fahren (\\(F\\)).', a: 'Monatskarte', na: 'keine Monatskarte', b: 'täglich', nb: 'nicht täglich', A: 'M', B: 'F', satzA: 'eine Monatskarte hat', satzB: 'täglich fährt' },
];

const nahe = (e, s, tol = 1e-4) => { const v = zahlWert(String(e).replace('%', '').trim()) / (String(e).includes('%') ? 100 : 1); return Number.isFinite(v) && Math.abs(v - s) <= tol; };
// Eingabe prüfen: ok, sonst der erste passende typische Fehler, sonst allgemeiner Hinweis (mit Zahlendiagnose)
const pruefeP = (eingabe, soll, faelle, hinweis, tol = 1.01e-4) => {
  if (nahe(eingabe, soll, tol)) return { ok: true };
  const roh = String(eingabe).trim(), v = zahlWert(roh.replace('%', '').trim()) / (roh.includes('%') ? 100 : 1);
  if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: soll });
  for (const [x, h] of faelle) if (Number.isFinite(x) && Math.abs(x - soll) > 2 * tol && nahe(eingabe, x, tol)) return { ok: false, hinweis: h };
  return { ok: false, hinweis };
};
const z = (v) => dezTex(v, 4);
const quer = (x) => `\\overline{${x}}`;

export const arten = [
  { id: 'bedingt', titel: 'Tafel und bedingte Wahrscheinlichkeit' },
  { id: 'bayes', titel: 'Satz von Bayes' },
  { id: 'unabhaengig', titel: 'Unabhängigkeit prüfen' },
];
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const prozent = (v) => `${dezTex(v * 100, 2).replace('{,}', ',')}\u202f%`;
// Tafel der Anteile aus P(A), P(B), P(A∩B)
const ausDrei = (pA, pB, pAB) => [[r6(pAB), r6(pA - pAB)], [r6(pB - pAB), r6(1 - pA - pB + pAB)]];
// zufällige Randwerte mit Innenfeld, unabhängig oder deutlich abhängig
function drei(unab) {
  for (;;) {
    const pA = wahl([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), pB = wahl([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
    const pAB = unab ? r6(pA * pB) : wahl([0.05, 0.08, 0.1, 0.12, 0.15, 0.18, 0.24, 0.27, 0.32, 0.36]);
    const T = ausDrei(pA, pB, pAB);
    if (T.flat().some((x) => x < 0.02) || (!unab && Math.abs(pA * pB - pAB) < 0.02)) continue;
    return { pA, pB, pAB, T };
  }
}

const DREI_TIPPS = ['Trage zuerst ein, was im Text steht: zwei Werte am Rand und das Innenfeld für „beides“.', 'Die übrigen Felder ergeben sich durch Abziehen von den Summen. Unten rechts steht 1.'];

function daten(art, stufe, sz) {
  const A = sz.A, B = sz.B;
  if (art === 'bedingt' && stufe !== 'schwer') {
    const N = wahl([200, 400, 500, 800, 1000]), k = N / 20;
    for (;;) {
      const ab = zufall(1, 8) * k / 2, anb = zufall(1, 8) * k / 2, nab = zufall(1, 10) * k / 2;
      const nanb = N - ab - anb - nab;
      if (nanb <= 0 || [ab, anb, nab].some((x) => !Number.isInteger(x))) continue;
      return { N, absolut: true, T: [[ab, anb], [nab, nanb]], zellen: stufe === 'leicht' ? ['r0c0', 'r0c2', 'r2c0', 'r1c1', 'r2c2'] : ['r0c0', 'r1c2', 'r2c1', 'r2c2'], text: `${sz.text} Es wurden ${N} ${sz.wer} erfasst. Die Tafel ist schon teilweise ausgefüllt.` };
    }
  }
  if (art === 'bedingt') {
    const { pA, pB, pAB, T } = drei(Math.random() < 0.2);
    return { T, tipps: DREI_TIPPS, text: `${sz.text} Eine Auswertung ergibt: ${prozent(pA)} aller Fälle erfüllen \\(${A}\\), ${prozent(pB)} erfüllen \\(${B}\\), und ${prozent(pAB)} erfüllen beides.` };
  }
  if (art === 'bayes' && stufe === 'leicht') {
    const N = 1000, pA = wahl([0.1, 0.2, 0.3, 0.4]), q1 = wahl([0.7, 0.8, 0.9]), q2 = wahl([0.1, 0.2, 0.3]);
    const a = Math.round(N * pA), ab = Math.round(a * q1), nab = Math.round((N - a) * q2);
    return { N, absolut: true, T: [[ab, a - ab], [nab, N - a - nab]], zellen: ['r2c2'], text: `${sz.text} Von ${N} ${sz.dat} erfüllen ${a} die Eigenschaft \\(${A}\\). Davon erfüllen ${ab} auch \\(${B}\\). Von den übrigen erfüllen ${nab} die Eigenschaft \\(${B}\\).` };
  }
  if (art === 'bayes' && stufe === 'mittel') {
    const pA = wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.05]), q1 = wahl([0.9, 0.8, 0.95, 0.7, 0.6]), q2 = wahl([0.05, 0.1, 0.2, 0.3, 0.4]);
    return { T: [[r6(pA * q1), r6(pA * (1 - q1))], [r6((1 - pA) * q2), r6((1 - pA) * (1 - q2))]], text: `${sz.text} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P_{${A}}(${B}) = ${z(q1)}\\) und \\(P_{${quer(A)}}(${B}) = ${z(q2)}\\).` };
  }
  if (art === 'bayes') {
    for (;;) {
      const pA = wahl([0.2, 0.25, 0.3, 0.4, 0.5]), q = wahl([0.4, 0.6, 0.8, 0.9]), pB = wahl([0.3, 0.4, 0.5, 0.6]);
      const pAB = r6(pA * q), T = ausDrei(pA, pB, pAB);
      if (T.flat().some((x) => x < 0.02)) continue;
      return { T, tipps: [`Zuerst \\(P(${A})\\) und \\(P(${B})\\) an den Rand schreiben. Das Feld für „beides“ liefert die Pfadregel.`, `\\(P(${A} \\cap ${B}) = P(${A}) \\cdot P_{${A}}(${B}) = ${z(pA)} \\cdot ${z(q)}\\). Den Rest durch Abziehen.`], text: `${sz.text} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P(${B}) = ${z(pB)}\\) und \\(P_{${A}}(${B}) = ${z(q)}\\).` };
    }
  }
  // Unabhängigkeit
  if (stufe === 'leicht') {
    const unab = Math.random() < 0.5;
    for (;;) {
      const N = wahl([200, 400, 500, 1000]);
      const a = N * wahl([0.2, 0.3, 0.4, 0.5, 0.6]), b = N * wahl([0.2, 0.3, 0.4, 0.5, 0.7]);
      const ab = unab ? (a * b) / N : (a * b) / N + wahl([-1, 1]) * N * wahl([0.04, 0.06, 0.1]);
      const T = [[ab, a - ab], [b - ab, N - a - b + ab]].map((r) => r.map((x) => Math.round(x * 1e6) / 1e6));
      if (T.flat().some((x) => x <= 0 || !Number.isInteger(x))) continue;
      return { N, absolut: true, T, zellen: ['r0c0', 'r0c2', 'r2c0', 'r2c2'], text: `${sz.text} Es wurden ${N} ${sz.wer} erfasst.` };
    }
  }
  if (stufe === 'mittel') {
    const { pA, pB, pAB, T } = drei(Math.random() < 0.45);
    return { T, tipps: DREI_TIPPS, text: `${sz.text} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P(${B}) = ${z(pB)}\\) und \\(P(${A} \\cap ${B}) = ${z(pAB)}\\).` };
  }
  const { pA, pAB, T } = drei(true);
  return { T, tipps: [`Unabhängig heißt \\(P(${A} \\cap ${B}) = P(${A}) \\cdot P(${B})\\). Damit findest du \\(P(${B})\\).`, `\\(P(${B}) = ${z(pAB)} : ${z(pA)}\\). Die übrigen Felder folgen durch Abziehen.`], text: `${sz.text} Die Ereignisse \\(${A}\\) und \\(${B}\\) sind stochastisch unabhängig. Außerdem gilt \\(P(${A}) = ${z(pA)}\\) und \\(P(${A} \\cap ${B}) = ${z(pAB)}\\).` };
}

const REIHEN = {
  bedingt: { leicht: ['tab', 'schnitt', 'bedingt'], mittel: ['tab', 'bayes', 'gegen'], schwer: ['tab', 'bedingt', 'gegen'] },
  bayes: { leicht: ['tab', 'bayes'], mittel: ['tab', 'bayes'], schwer: ['tab', 'bayes', 'gegen'] },
  unabhaengig: { leicht: ['tab', 'unab'], mittel: ['tab', 'unab'], schwer: ['tab', 'bedingt', 'gegen'] },
};
export function neueAufgabe(stufe, art) {
  if (!REIHEN[art]) art = wahl(Object.keys(REIHEN));
  const sz = wahl(SZENEN);
  const fertig = [];
  const A = sz.A, B = sz.B;
  const zeilen = [sz.a, sz.na, 'Summe'], spalten = [sz.b, sz.nb, 'Summe'];
  const { T, absolut = false, N = 1, zellen, text, tipps: tabTipps } = daten(art, stufe, sz);
  const zs = [r6(T[0][0] + T[0][1]), r6(T[1][0] + T[1][1])];
  const ss = [r6(T[0][0] + T[1][0]), r6(T[0][1] + T[1][1])];
  const voll = [[T[0][0], T[0][1], zs[0]], [T[1][0], T[1][1], zs[1]], [ss[0], ss[1], r6(zs[0] + zs[1])]];
  const fest = {};
  if (absolut) zellen.forEach((k) => { fest[k] = voll[+k[1]][+k[3]]; });
  else { fest.r2c2 = '1'; }
  const tolT = absolut ? 1e-9 : 1e-4;
  const anz = (v) => (absolut ? String(v) : z(v));
  const P = (v) => v / N;
  const pAB = P(T[0][0]), pA = P(zs[0]), pB = P(ss[0]);
  const PbA = pAB / pB, PaB = pAB / pA;
  const PnbnA = P(T[1][1]) / P(ss[1]);
  const istUnab = Math.abs(pA * pB - pAB) < 1e-9;
  const runden = (v) => `${Math.abs(v - Math.round(v * 1e4) / 1e4) < 1e-12 ? '=' : '\\approx'} ${dezTex(v, 4)}`;

  const S = {
    tab: () => ({
      id: 'tab', titel: absolut ? 'Vierfeldertafel ergänzen' : 'Vierfeldertafel aufstellen',
      frage: absolut ? 'Ergänze die fehlenden Anzahlen.' : 'Trage die Wahrscheinlichkeiten ein (Dezimalzahlen).',
      eingabe: { art: 'tabelle', zeilen: zeilen.map((x, i) => (i < 2 ? `${x}` : x)), spalten, fest },
      pruefe: (w) => {
        const falsch = [];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const k = `r${r}c${c}`; if (k in w && !nahe(w[k], voll[r][c], tolT)) falsch.push([r, c]); }
        if (!falsch.length) return { ok: true };
        const [r, c] = falsch[0];
        { const v = zahlWert(String(w[`r${r}c${c}`]).replace('%', '').trim()); if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: voll[r][c] }); }
        if (!absolut) {
          // bedingte Wahrscheinlichkeit statt Und-Wahrscheinlichkeit eingetragen
          const qq = [[T[0][0] / zs[0], T[0][1] / zs[0]], [T[1][0] / zs[1], T[1][1] / zs[1]]];
          for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (`r${i}c${j}` in w && !nahe(w[`r${i}c${j}`], T[i][j], tolT) && nahe(w[`r${i}c${j}`], qq[i][j], tolT)) return { ok: false, hinweis: `„${zeilen[i]}“ und „${spalten[j]}“: Das ist die bedingte Wahrscheinlichkeit aus dem Text. In die Tafel gehört die Und-Wahrscheinlichkeit – also mit der Wahrscheinlichkeit der Zeile multiplizieren (Pfadregel).` };
        }
        const summenZelle = (rr, cc) => rr === 2 || cc === 2;
        if (!summenZelle(r, c) && falsch.some(([rr, cc]) => summenZelle(rr, cc))) return { ok: false, hinweis: `${falsch.length === 1 ? 'Ein Feld stimmt' : `${falsch.length} Felder stimmen`} noch nicht. Prüfe auch die Summen am Rand: Jede Zeile und jede Spalte muss sich zur Randsumme addieren.` };
        const wo = r === 2 && c === 2 ? 'Gesamtsumme' : r === 2 ? `Summe „${spalten[c]}“` : c === 2 ? `Summe „${zeilen[r]}“` : `„${zeilen[r]}“ und „${spalten[c]}“`;
        return { ok: false, hinweis: `${falsch.length === 1 ? 'Ein Feld stimmt' : `${falsch.length} Felder stimmen`} noch nicht, z. B. ${wo}.` };
      },
      tipps: tabTipps || (absolut ? ['Zeilen und Spalten addieren sich zu den Summen.', `Die Gesamtzahl ist ${N}. Wo in einer Zeile oder Spalte nur ein Feld fehlt, ergibt es sich als Summe minus die bekannte Zahl.`] : [`Innen stehen die Pfadwahrscheinlichkeiten: \\(P(${A} \\cap ${B}) = P(${A}) \\cdot P_{${A}}(${B})\\).`, `Erst die vier Innenfelder berechnen, z. B. oben links \\(${z(zs[0])} \\cdot ${z(T[0][0] / zs[0])}\\); danach Zeilen- und Spaltensummen bilden.`]),
      loesung: `\\(\\begin{array}{l|ccc} & \\text{${spalten[0]}} & \\text{${spalten[1]}} & \\text{Summe} \\\\ \\hline ${voll.map((r, i) => `\\text{${zeilen[i]}} & ${r.map(anz).join(' & ')}`).join(' \\\\ ')} \\end{array}\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(\\begin{array}{l|ccc} & \\text{${spalten[0]}} & \\text{${spalten[1]}} & \\text{Summe} \\\\ \\hline ${voll.map((r, i) => `\\text{${zeilen[i]}} & ${r.map(anz).join(' & ')}`).join(' \\\\ ')} \\end{array}\\)`,
    }),
    schnitt: () => ({
      id: 'schnitt', titel: 'Und-Wahrscheinlichkeit',
      frage: `Wie groß ist die Wahrscheinlichkeit, dass ${sz.eins} (zufällig gewählt) ${sz.satzA} und ${sz.satzB}? (vier Nachkommastellen, falls nötig)`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(${A} \\cap ${B}) =`, vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, pAB, [[T[0][0], 'Das ist die Anzahl. Teile durch die Gesamtzahl.'], [pA * pB, 'Randwahrscheinlichkeiten zu multiplizieren gilt nur bei Unabhängigkeit. Die Und-Wahrscheinlichkeit steht direkt im Innenfeld der Tafel.'], [pAB / pA, 'Das ist die bedingte Wahrscheinlichkeit (Zeilensumme im Nenner). Gesucht ist die Und-Wahrscheinlichkeit: Innenfeld durch die Gesamtzahl.'], [pAB / pB, 'Das ist die bedingte Wahrscheinlichkeit (Spaltensumme im Nenner). Gesucht ist die Und-Wahrscheinlichkeit: Innenfeld durch die Gesamtzahl.'], [pA + pB - pAB, 'Das ist die Wahrscheinlichkeit für „A oder B“. „Und“ heißt: beides gleichzeitig, also das Innenfeld.']], 'Feld innen oben links durch die Gesamtzahl.'),
      tipps: ['„Und“ steht im Innenfeld der Tafel: Anzahl im Feld durch Gesamtzahl.', `\\(\\frac{${anz(T[0][0])}}{${N}}\\)`],
      loesung: `\\(P(${A} \\cap ${B}) = \\frac{${anz(T[0][0])}}{${N}} ${runden(pAB)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(${A} \\cap ${B}) ${runden(pAB)}\\)`,
    }),
    bedingt: () => ({
      id: 'bedingt', titel: 'Bedingte Wahrscheinlichkeit',
      frage: `Man weiß, dass ${sz.eins} ${sz.satzA}. Wie wahrscheinlich ist es, dass ${sz.pro} ${sz.satzB}? (vier Nachkommastellen)`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P_{${A}}(${B}) \\approx`, vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, PaB, [[pAB, 'Das ist \\(P(A \\cap B)\\). Bedingt heißt: nur die Zeile betrachten.'], [PbA, 'Umgekehrt: Bedingung ist die Zeile, nicht die Spalte.'], [1 - PaB, `Das ist die Gegenwahrscheinlichkeit \\(P_{${A}}(${quer(B)})\\). Gesucht ist \\(P_{${A}}(${B})\\).`], [pB, 'Das ist die Wahrscheinlichkeit für die Spalte insgesamt. Die Bedingung schränkt auf die Zeile ein.'], [pAB / (pA + pB), 'Im Nenner steht nur die Summe der Zeile – nicht Zeile plus Spalte.']], `\\(P_{${A}}(${B}) = \\frac{P(${A} \\cap ${B})}{P(${A})}\\)`),
      tipps: [`\\(P_{${A}}(${B}) = \\frac{P(${A} \\cap ${B})}{P(${A})}\\)`, `\\(\\frac{${anz(T[0][0])}}{${anz(zs[0])}}\\)`],
      loesung: `\\(P_{${A}}(${B}) = \\frac{${anz(T[0][0])}}{${anz(zs[0])}} ${runden(PaB)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P_{${A}}(${B}) ${runden(PaB)}\\)`,
    }),
    bayes: () => ({
      id: 'bayes', titel: 'Umgekehrt bedingt',
      frage: `Man weiß nur, dass ${sz.eins} ${sz.satzB}. Wie wahrscheinlich ist es, dass ${sz.pro} ${sz.satzA}? (vier Nachkommastellen)`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P_{${B}}(${A}) \\approx`, vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, PbA, [[PaB, `Das ist \\(P_{${A}}(${B})\\) aus dem Text. Gesucht ist die Umkehrung: Bedingung ist \\(${B}\\).`], [pAB, `Noch durch \\(P(${B})\\) teilen.`], [1 - PbA, `Das ist die Gegenwahrscheinlichkeit \\(P_{${B}}(${quer(A)})\\). Gesucht ist \\(P_{${B}}(${A})\\).`], [pA, `Das ist \\(P(${A})\\) ohne Zusatzwissen. Hier ist bekannt, dass \\(${B}\\) eingetreten ist – nur die Spalte betrachten.`]], `\\(P_{${B}}(${A}) = \\frac{P(${A} \\cap ${B})}{P(${B})}\\) – beides steht in der Tafel.`),
      tipps: [`\\(P_{${B}}(${A}) = \\frac{P(${A} \\cap ${B})}{P(${B})}\\)`, `\\(\\frac{${z(pAB)}}{${z(pB)}}\\)`],
      loesung: `\\(P_{${B}}(${A}) = \\frac{${z(pAB)}}{${z(pB)}} ${runden(PbA)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P_{${B}}(${A}) ${runden(PbA)}\\)`,
    }),
    unab: () => ({
      id: 'unab', titel: 'Unabhängigkeit', _soll: istUnab ? 'ja' : 'nein',
      frage: `Sind \\(${A}\\) und \\(${B}\\) stochastisch unabhängig?`,
      eingabe: { art: 'auswahl', optionen: [{ id: 'ja', text: `ja, \\(P(${A}) \\cdot P(${B}) = P(${A} \\cap ${B})\\)` }, { id: 'nein', text: `nein, \\(P(${A}) \\cdot P(${B}) \\neq P(${A} \\cap ${B})\\)` }] },
      pruefe: (w) => (w === (istUnab ? 'ja' : 'nein') ? { ok: true, wert: w } : { ok: false, hinweis: istUnab ? `Rechne nach: \\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)}\\) – das ist genau \\(P(${A} \\cap ${B})\\). Dann sind die Ereignisse unabhängig.` : `Rechne nach: \\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)}\\) – das ist nicht \\(P(${A} \\cap ${B})\\). Schon eine kleine Abweichung heißt: abhängig. (Abhängig ist nicht dasselbe wie „kann nicht zugleich eintreten“.)` }),
      tipps: [`Unabhängig heißt: \\(P(${A} \\cap ${B}) = P(${A}) \\cdot P(${B})\\). Vergleiche beide Seiten.`, `Lies \\(P(${A}) = ${z(pA)}\\) und \\(P(${B}) = ${z(pB)}\\) am Rand der Tafel ab, multipliziere und vergleiche mit dem Innenfeld \\(${z(pAB)}\\).`],
      loesung: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)} ${istUnab ? '=' : '\\neq'} ${z(pAB)}\\) – ${istUnab ? 'unabhängig' : 'abhängig'}`,
      loesungWert: istUnab ? 'ja' : 'nein', zusammenfassung: () => (istUnab ? 'unabhängig' : 'abhängig'),
    }),
    gegen: () => ({
      id: 'gegen', titel: 'Gegenereignisse',
      frage: `Man weiß nur: „${sz.nb}“. Wie wahrscheinlich ist dann „${sz.na}“? (vier Nachkommastellen)`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P_{${quer(B)}}(${quer(A)}) \\approx`, vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, PnbnA, [[1 - PnbnA, `Das ist \\(P_{${quer(B)}}(${A})\\), also die Gegenwahrscheinlichkeit. Gesucht ist die Wahrscheinlichkeit für \\(${quer(A)}\\).`], [T[1][1] / zs[1], `Das ist \\(P_{${quer(A)}}(${quer(B)})\\) – Bedingung und Ergebnis sind vertauscht. Bedingung ist \\(${quer(B)}\\): Spalte betrachten.`], [T[1][1] / N, `Noch durch \\(P(${quer(B)})\\) teilen – bedingt heißt: nur die Spalte betrachten.`], [PbA, `Das ist \\(P_{${B}}(${A})\\) aus der anderen Spalte. Hier ist bekannt: \\(${quer(B)}\\).`], [1 - ss[1] / N, `Das ist \\(P(${B})\\). Gesucht ist die Wahrscheinlichkeit für \\(${quer(A)}\\) innerhalb der Spalte \\(${quer(B)}\\).`]], `\\(P_{${quer(B)}}(${quer(A)}) = \\frac{P(${quer(A)} \\cap ${quer(B)})}{P(${quer(B)})}\\)`),
      tipps: [`Bedingung ist „${sz.nb}“: nur diese Spalte der Tafel betrachten – Feld unten durch Spaltensumme.`, `Rechte Spalte der Tafel: \\(\\frac{${z(T[1][1])}}{${z(ss[1])}}\\)`],
      loesung: `\\(P_{${quer(B)}}(${quer(A)}) = \\frac{${z(T[1][1])}}{${z(ss[1])}} ${runden(PnbnA)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(P_{${quer(B)}}(${quer(A)}) ${runden(PnbnA)}\\)`,
    }),
  };

  const reihe = REIHEN[art][stufe];
  return {
    text, tex: null, grafik: null,
    werte: { voll, fest, absolut, pAB, PaB, PbA, PnbnA, istUnab, N },
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
