// Trainer: Vierfeldertafel, Baumdiagramm, bedingte Wahrscheinlichkeit, Unabhängigkeit

import { wahl, zufall, zahlWert, dezTex } from '../gemeinsam.js';

export const titel = 'Vierfeldertafel und Baumdiagramm';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { eins: 'eine Person', pro: 'sie', wer: 'Personen', text: 'Bei einem Gesundheitstest wird untersucht, ob eine Person eine bestimmte Erkrankung hat (\\(K\\)) und ob der Test positiv ausfällt (\\(T\\)).', a: 'erkrankt', na: 'gesund', b: 'positiv', nb: 'negativ', A: 'K', B: 'T', satzA: 'erkrankt ist', satzB: 'positiv getestet wird' },
  { eins: 'eine Person', pro: 'sie', wer: 'Jugendliche', text: 'In einer Umfrage unter Jugendlichen wird erfasst, ob jemand ein Instrument spielt (\\(I\\)) und ob jemand im Schulchor singt (\\(C\\)).', a: 'Instrument', na: 'kein Instrument', b: 'Chor', nb: 'kein Chor', A: 'I', B: 'C', satzA: 'ein Instrument spielt', satzB: 'im Chor singt' },
  { eins: 'ein Bauteil', pro: 'es', wer: 'Bauteile', text: 'In einer Fabrik ist ein Teil der Bauteile defekt (\\(D\\)). Eine automatische Prüfung schlägt Alarm (\\(A\\)) – nicht immer zu Recht.', a: 'defekt', na: 'in Ordnung', b: 'Alarm', nb: 'kein Alarm', A: 'D', B: 'A', satzA: 'defekt ist', satzB: 'einen Alarm auslöst' },
  { eins: 'ein Fahrgast', pro: 'er', wer: 'Fahrgäste', text: 'Bei einer Kontrolle im Bus wird erfasst, ob Fahrgäste eine Monatskarte haben (\\(M\\)) und ob sie täglich fahren (\\(F\\)).', a: 'Monatskarte', na: 'keine Monatskarte', b: 'täglich', nb: 'nicht täglich', A: 'M', B: 'F', satzA: 'eine Monatskarte hat', satzB: 'täglich fährt' },
];

const nahe = (e, s, tol = 1e-4) => { const v = zahlWert(String(e).replace('%', '').trim()) / (String(e).includes('%') ? 100 : 1); return Number.isFinite(v) && Math.abs(v - s) <= tol; };
const z = (v) => dezTex(v, 4);
const quer = (x) => `\\overline{${x}}`;

export function neueAufgabe(stufe) {
  const sz = wahl(SZENEN);
  const fertig = [];
  const A = sz.A, B = sz.B;
  const zeilen = [sz.a, sz.na, 'Summe'], spalten = [sz.b, sz.nb, 'Summe'];

  let T, absolut = false, N = 1, text;
  if (stufe === 'leicht') {
    absolut = true;
    N = wahl([200, 400, 500, 800, 1000]);
    for (;;) {
      const k = N / 20;
      const ab = zufall(1, 8) * k / 2, anb = zufall(1, 8) * k / 2, nab = zufall(1, 10) * k / 2;
      const nanb = N - ab - anb - nab;
      if (nanb <= 0 || [ab, anb, nab].some((x) => !Number.isInteger(x))) continue;
      T = [[ab, anb], [nab, nanb]];
      break;
    }
    text = `${sz.text} Es wurden ${N} ${sz.wer} erfasst.`;
  } else {
    const pA = wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.05]);
    const q1 = wahl([0.9, 0.8, 0.95, 0.7, 0.6]);
    const unab = stufe === 'schwer' && Math.random() < 0.4;
    const q2 = unab ? q1 : wahl([0.05, 0.1, 0.2, 0.3, 0.4]);
    const r = (x) => Math.round(x * 1e6) / 1e6;
    T = [[r(pA * q1), r(pA * (1 - q1))], [r((1 - pA) * q2), r((1 - pA) * (1 - q2))]];
    text = `${sz.text} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P_{${A}}(${B}) = ${z(q1)}\\) und \\(P_{${quer(A)}}(${B}) = ${z(q2)}\\).`;
  }
  const zs = [T[0][0] + T[0][1], T[1][0] + T[1][1]];
  const ss = [T[0][0] + T[1][0], T[0][1] + T[1][1]];
  const voll = [[T[0][0], T[0][1], zs[0]], [T[1][0], T[1][1], zs[1]], [ss[0], ss[1], zs[0] + zs[1]]];
  const fest = {};
  if (absolut) { fest.r0c0 = voll[0][0]; fest.r0c2 = voll[0][2]; fest.r2c0 = voll[2][0]; fest.r1c1 = voll[1][1]; fest.r2c2 = voll[2][2]; }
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
        const wo = r === 2 && c === 2 ? 'Gesamtsumme' : r === 2 ? `Summe „${spalten[c]}“` : c === 2 ? `Summe „${zeilen[r]}“` : `„${zeilen[r]}“ und „${spalten[c]}“`;
        return { ok: false, hinweis: `${falsch.length === 1 ? 'Ein Feld stimmt' : `${falsch.length} Felder stimmen`} noch nicht, z. B. ${wo}.` };
      },
      tipps: absolut ? ['Zeilen und Spalten addieren sich zu den Summen.'] : [`Innen stehen die Pfadwahrscheinlichkeiten: \\(P(${A} \\cap ${B}) = P(${A}) \\cdot P_{${A}}(${B})\\).`, 'Danach Zeilen- und Spaltensummen bilden.'],
      loesung: `\\(\\begin{array}{l|ccc} & \\text{${spalten[0]}} & \\text{${spalten[1]}} & \\text{Summe} \\\\ \\hline ${voll.map((r, i) => `\\text{${zeilen[i]}} & ${r.map(anz).join(' & ')}`).join(' \\\\ ')} \\end{array}\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(\\begin{array}{l|ccc} & \\text{${spalten[0]}} & \\text{${spalten[1]}} & \\text{Summe} \\\\ \\hline ${voll.map((r, i) => `\\text{${zeilen[i]}} & ${r.map(anz).join(' & ')}`).join(' \\\\ ')} \\end{array}\\)`,
    }),
    schnitt: () => ({
      id: 'schnitt', titel: 'Und-Wahrscheinlichkeit',
      frage: `Wie groß ist die Wahrscheinlichkeit, dass ${sz.eins} (zufällig gewählt) ${sz.satzA} und ${sz.satzB}?`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(${A} \\cap ${B}) =`, vorschau: false }] },
      pruefe: (w) => (nahe(w.p, pAB) ? { ok: true } : nahe(w.p, T[0][0]) ? { ok: false, hinweis: 'Das ist die Anzahl. Teile durch die Gesamtzahl.' } : { ok: false, hinweis: 'Feld innen oben links durch die Gesamtzahl.' }),
      tipps: [`\\(\\frac{${T[0][0]}}{${N}}\\)`],
      loesung: `\\(P(${A} \\cap ${B}) = \\frac{${T[0][0]}}{${N}} ${runden(pAB)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(${A} \\cap ${B}) ${runden(pAB)}\\)`,
    }),
    bedingt: () => ({
      id: 'bedingt', titel: 'Bedingte Wahrscheinlichkeit',
      frage: `Man weiß, dass ${sz.eins} ${sz.satzA}. Wie wahrscheinlich ist es, dass ${sz.pro} ${sz.satzB}?`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P_{${A}}(${B}) \\approx`, vorschau: false }] },
      pruefe: (w) => (nahe(w.p, PaB, 6e-4) ? { ok: true } : nahe(w.p, pAB, 6e-4) ? { ok: false, hinweis: 'Das ist \\(P(A \\cap B)\\). Bedingt heißt: nur die Zeile betrachten.' } : nahe(w.p, PbA, 6e-4) ? { ok: false, hinweis: 'Umgekehrt: Bedingung ist die Zeile, nicht die Spalte.' } : { ok: false, hinweis: `\\(P_{${A}}(${B}) = \\frac{P(${A} \\cap ${B})}{P(${A})}\\)` }),
      tipps: [`\\(P_{${A}}(${B}) = \\frac{P(${A} \\cap ${B})}{P(${A})}\\)`, `\\(\\frac{${T[0][0]}}{${zs[0]}}\\)`],
      loesung: `\\(P_{${A}}(${B}) = \\frac{${T[0][0]}}{${zs[0]}} ${runden(PaB)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P_{${A}}(${B}) ${runden(PaB)}\\)`,
    }),
    bayes: () => ({
      id: 'bayes', titel: 'Umgekehrt bedingt',
      frage: `Man weiß nur, dass ${sz.eins} ${sz.satzB}. Wie wahrscheinlich ist es, dass ${sz.pro} ${sz.satzA}?`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P_{${B}}(${A}) \\approx`, vorschau: false }] },
      pruefe: (w) => (nahe(w.p, PbA, 6e-4) ? { ok: true } : nahe(w.p, PaB, 6e-4) ? { ok: false, hinweis: `Das ist \\(P_{${A}}(${B})\\) aus dem Text. Gesucht ist die Umkehrung: Bedingung ist \\(${B}\\).` } : nahe(w.p, pAB, 6e-4) ? { ok: false, hinweis: `Noch durch \\(P(${B})\\) teilen.` } : { ok: false, hinweis: `\\(P_{${B}}(${A}) = \\frac{P(${A} \\cap ${B})}{P(${B})}\\) – beides steht in der Tafel.` }),
      tipps: [`\\(P_{${B}}(${A}) = \\frac{P(${A} \\cap ${B})}{P(${B})}\\)`, `\\(\\frac{${z(pAB)}}{${z(pB)}}\\)`],
      loesung: `\\(P_{${B}}(${A}) = \\frac{${z(pAB)}}{${z(pB)}} ${runden(PbA)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P_{${B}}(${A}) ${runden(PbA)}\\)`,
    }),
    unab: () => ({
      id: 'unab', titel: 'Unabhängigkeit',
      frage: `Sind \\(${A}\\) und \\(${B}\\) stochastisch unabhängig?`,
      eingabe: { art: 'auswahl', optionen: [{ id: 'ja', text: `ja, \\(P(${A}) \\cdot P(${B}) = P(${A} \\cap ${B})\\)` }, { id: 'nein', text: `nein, \\(P(${A}) \\cdot P(${B}) \\neq P(${A} \\cap ${B})\\)` }] },
      pruefe: (w) => (w === (istUnab ? 'ja' : 'nein') ? { ok: true, wert: w } : { ok: false, hinweis: `Rechne nach: \\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)}\\).` }),
      tipps: [`Vergleiche \\(P(${A}) \\cdot P(${B})\\) mit \\(P(${A} \\cap ${B})\\).`],
      loesung: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)} ${istUnab ? '=' : '\\neq'} ${z(pAB)}\\) – ${istUnab ? 'unabhängig' : 'abhängig'}`,
      loesungWert: istUnab ? 'ja' : 'nein', zusammenfassung: () => (istUnab ? 'unabhängig' : 'abhängig'),
    }),
    gegen: () => ({
      id: 'gegen', titel: 'Gegenereignisse',
      frage: `Man weiß nur: „${sz.nb}“. Wie wahrscheinlich ist dann „${sz.na}“?`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P_{${quer(B)}}(${quer(A)}) \\approx`, vorschau: false }] },
      pruefe: (w) => (nahe(w.p, PnbnA, 6e-4) ? { ok: true } : { ok: false, hinweis: `\\(P_{${quer(B)}}(${quer(A)}) = \\frac{P(${quer(A)} \\cap ${quer(B)})}{P(${quer(B)})}\\)` }),
      tipps: [`Rechte Spalte der Tafel: \\(\\frac{${z(T[1][1])}}{${z(ss[1])}}\\)`],
      loesung: `\\(P_{${quer(B)}}(${quer(A)}) = \\frac{${z(T[1][1])}}{${z(ss[1])}} ${runden(PnbnA)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(P_{${quer(B)}}(${quer(A)}) ${runden(PnbnA)}\\)`,
    }),
  };

  const reihe = stufe === 'leicht' ? ['tab', 'schnitt', 'bedingt'] : stufe === 'mittel' ? ['tab', 'bayes'] : ['tab', 'unab', 'bayes', 'gegen'];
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
