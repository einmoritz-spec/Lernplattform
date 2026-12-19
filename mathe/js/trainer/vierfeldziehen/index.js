// Trainer: Vierfeldertafel per Drag & Drop ausfüllen
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Vierfeldertafel ausfüllen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { wer: 'Personen', text: 'Bei einem Test werden Personen erfasst: erkrankt (\\(K\\)) oder nicht, Test positiv (\\(T\\)) oder nicht.', A: 'K', B: 'T', zeilen: ['erkrankt', 'gesund'], spalten: ['positiv', 'negativ'] },
  { wer: 'Schüler', text: 'In einer Befragung wird erfasst, wer ein Instrument spielt (\\(I\\)) und wer im Chor singt (\\(C\\)).', A: 'I', B: 'C', zeilen: ['Instrument', 'kein Instrument'], spalten: ['Chor', 'kein Chor'] },
  { wer: 'Bauteile', text: 'Bauteile werden geprüft: defekt (\\(D\\)) oder nicht, Alarm (\\(A\\)) oder nicht.', A: 'D', B: 'A', zeilen: ['defekt', 'in Ordnung'], spalten: ['Alarm', 'kein Alarm'] },
  { wer: 'Kunden', text: 'Ein Shop erfasst, wer den Newsletter abonniert (\\(N\\)) und wer etwas kauft (\\(K\\)).', A: 'N', B: 'K', zeilen: ['Newsletter', 'kein Newsletter'], spalten: ['Kauf', 'kein Kauf'] },
];
const tex = (t) => `\\(${t}\\)`;
const zeig = (v, rel) => (rel ? String(+v.toFixed(2)).replace('.', '{,}') : String(v));
const z = (v) => String(+(+v).toFixed(4)).replace('.', '{,}');

const CW = 150, RH = 70, X0 = 190, Y0 = 46;
function bild(sz, voll, fest, rel) {
  const zeil = [...sz.zeilen, 'Summe'], spal = [...sz.spalten, 'Summe'];
  const bereiche = [];
  let s = `<svg viewBox="0 0 ${X0 + 3 * CW + 10} ${Y0 + 3 * RH + 10}" width="100%" role="img" aria-label="Vierfeldertafel" style="font-family:Inter,system-ui,sans-serif;display:block">`;
  spal.forEach((t, c) => { s += `<text x="${X0 + c * CW + CW / 2}" y="${Y0 - 16}" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">${t}</text>`; });
  zeil.forEach((t, r) => { s += `<text x="${X0 - 14}" y="${Y0 + r * RH + RH / 2 + 7}" text-anchor="end" font-size="19" font-weight="700" fill="#0f172a">${t}</text>`; });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const k = `r${r}c${c}`, x = X0 + c * CW, y = Y0 + r * RH, cx = x + CW / 2, cy = y + RH / 2;
    const summe = r === 2 || c === 2;
    s += `<rect x="${x}" y="${y}" width="${CW}" height="${RH}" fill="${summe ? '#f1f5f9' : '#fff'}" stroke="#cbd5e1" stroke-width="1.5"/>`;
    if (fest.includes(k)) s += `<text x="${cx}" y="${cy + 8}" text-anchor="middle" font-size="24" font-weight="700" fill="#1e293b">${zeig(voll[r][c], rel).replace('{,}', ',')}</text>`;
    else {
      s += `<g data-bereich="${k}" class="zs-platz"><rect x="${x + 22}" y="${y + 10}" width="${CW - 44}" height="${RH - 20}" rx="10"/></g>`;
      bereiche.push({ id: k, cx, cy, rx: CW / 2, ry: RH / 2, platzY: cy });
    }
  }
  return { svg: s + '</svg>', bereiche };
}

export const arten = [
  { id: 'wahrscheinlichkeit', titel: 'Wahrscheinlichkeit ablesen' },
  { id: 'bedingt', titel: 'Bedingte Wahrscheinlichkeit' },
  { id: 'relativ', titel: 'Mit relativen Häufigkeiten' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { wahrscheinlichkeit: 'leicht', bedingt: 'mittel', relativ: 'schwer' }, stufe));
  const sz = wahl(SZENEN), A = sz.A, B = sz.B, rel = stufe === 'schwer';
  const N = rel ? 20 : wahl([100, 200, 400, 500, 1000]);
  let T, voll;
  for (;;) {
    const e = N / 20;
    const ab = rel ? zufall(1, 7) : zufall(1, 8) * e / 2, anb = rel ? zufall(1, 7) : zufall(1, 8) * e / 2, nab = rel ? zufall(1, 7) : zufall(1, 8) * e / 2;
    const nanb = N - ab - anb - nab;
    if (nanb <= 0 || [ab, anb, nab, nanb].some((x) => !Number.isInteger(x))) continue;
    T = [[ab, anb], [nab, nanb]];
    const zs = [ab + anb, nab + nanb], ss = [ab + nab, anb + nanb];
    voll = [[ab, anb, zs[0]], [nab, nanb, zs[1]], [ss[0], ss[1], N]];
    if (new Set(voll.flat()).size === 9) break;
  }
  if (rel) voll = voll.map((r) => r.map((v) => v / N));
  const fest = stufe === 'leicht' ? ['r0c0', 'r0c2', 'r2c0', 'r1c1', 'r2c2'] : ['r0c0', 'r0c2', 'r2c0', 'r2c2'];
  const fehlend = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (!fest.includes(`r${r}c${c}`)) fehlend.push(`r${r}c${c}`);
  const wert = (k) => voll[+k[1]][+k[3]];
  const { svg, bereiche } = bild(sz, voll, fest, rel);
  const karten = mischen(fehlend).map((k) => ({ id: k, text: tex(zeig(wert(k), rel)) }));
  const soll = Object.fromEntries(fehlend.map((k) => [k, k]));
  const namen = Object.fromEntries(fehlend.map((k) => [k, tex(zeig(wert(k), rel))]));
  const rn = (k) => { const r = +k[1], c = +k[3]; return r === 2 && c === 2 ? 'Gesamtsumme' : r === 2 ? `Summe „${sz.spalten[c]}“` : c === 2 ? `Summe „${sz.zeilen[r]}“` : `„${sz.zeilen[r]}“ und „${sz.spalten[c]}“`; };
  const text = rel
    ? `${sz.text} Es gilt \\(P(${A}) = ${z(voll[0][2])}\\), \\(P(${B}) = ${z(voll[2][0])}\\) und \\(P(${A} \\cap ${B}) = ${z(voll[0][0])}\\).`
    : `${sz.text} Es wurden ${N} ${sz.wer} erfasst.`;

  const tafel = {
    id: 'tafel', titel: 'Tafel ausfüllen', frage: 'Ziehe jede Zahl in das passende Feld der Vierfeldertafel.', _soll: soll,
    eingabe: { art: 'ziehen', einrasten: true, bild: svg, bereiche, karten, namen },
    pruefe: (w) => {
      const falsche = karten.map((k) => k.id).filter((id) => !(w[id] && wert(w[id]) === wert(id)));
      if (!falsche.length) return { ok: true, wert: w };
      const summe = (k) => k[1] === '2' || k[3] === '2';
      const leer = falsche.filter((k) => !w[k]);
      const belegt = falsche.filter((k) => w[k]);
      const ein = `${falsche.length === 1 ? 'Eine Zahl steht' : `${falsche.length} Zahlen stehen`} noch im falschen Feld (rot markiert).`;
      if (belegt.some((k) => summe(k) !== summe(w[k]))) return { ok: false, falsche, hinweis: `${ein} Die Summen stehen am Rand und sind größer als die Zahlen in ihrer Zeile bzw. Spalte; die vier Innenfelder ergeben zusammen die Gesamtsumme.` };
      if (belegt.some((k) => k[1] !== k[3] && w[k] === `r${k[3]}c${k[1]}`)) return { ok: false, falsche, hinweis: `${ein} Zeile und Spalte sind vertauscht: Die Zeilen stehen links (${sz.zeilen.join(', ')}), die Spalten oben (${sz.spalten.join(', ')}).` };
      if (leer.length && !belegt.length) return { ok: false, falsche, hinweis: 'Es sind noch nicht alle Felder belegt (rot markiert).' };
      return { ok: false, falsche, hinweis: `${ein} Zeilen und Spalten ergeben zusammen die Summen.` };
    },
    tipps: ['Eine Zeile (oder Spalte) ergibt zusammen immer die Summe am Rand.', 'Beginne mit einer Zeile oder Spalte, in der nur eine Zahl fehlt.'],
    loesung: fehlend.map((k) => `${rn(k)}: ${tex(zeig(wert(k), rel))}`).join('; '),
    loesungWert: soll, zusammenfassung: () => 'Tafel vollständig und richtig.',
  };
  const schritte = [tafel];
  const pA = voll[0][2], pB = voll[2][0], pAB = voll[0][0];
  const gl = (x) => `${Math.abs(x - Math.round(x * 1e4) / 1e4) < 1e-9 ? '=' : '\\approx'} ${z(x)}`;
  const nahe = { tol: 6e-4 };
  const ohne = (soll, liste) => liste.filter((f) => f.werte.some((v) => Math.abs(v - soll) > 2e-3));
  if (stufe === 'leicht') {
    schritte.push(zahlSchritt({ id: 'pa', titel: 'Wahrscheinlichkeit', frage: `Wie wahrscheinlich ist es, dass bei einem zufällig gewählten Fall „${sz.zeilen[0]}“ zutrifft?`, felder: [{ label: `P(${A}) =`, soll: pA / N }], tipps: [`Summe der Zeile „${sz.zeilen[0]}“ durch die Gesamtzahl.`, `\\(\\frac{${voll[0][2]}}{${N}}\\)`], loesung: `\\(P(${A}) = \\frac{${voll[0][2]}}{${N}} ${gl(pA / N)}\\)`, ...nahe, falsch: ohne(pA / N, [{ werte: [voll[0][2]], hinweis: 'Das ist die Anzahl. Teile durch die Gesamtzahl.' }, { werte: [pB / N], hinweis: `Das ist die Spalte „${sz.spalten[0]}“. Gesucht ist die Zeile „${sz.zeilen[0]}“.` }, { werte: [pAB / N], hinweis: `Das ist das Innenfeld („${sz.zeilen[0]}“ und „${sz.spalten[0]}“). Gesucht ist die ganze Zeilensumme.` }, { werte: [pAB / pA], hinweis: 'Das ist eine bedingte Wahrscheinlichkeit. Hier wird durch die Gesamtzahl geteilt, nicht durch eine Zeilensumme.' }]) }));
  } else if (stufe === 'mittel') {
    schritte.push(zahlSchritt({ id: 'bed', titel: 'Bedingte Wahrscheinlichkeit', frage: `Es trifft „${sz.zeilen[0]}“ zu. Wie wahrscheinlich ist dann „${sz.spalten[0]}“?`, felder: [{ label: `P_{${A}}(${B}) \\approx`, soll: pAB / pA }], tipps: [`\\(P_{${A}}(${B}) = \\frac{P(${A} \\cap ${B})}{P(${A})}\\) – nur die Zeile „${sz.zeilen[0]}“ betrachten.`, `\\(\\frac{${voll[0][0]}}{${voll[0][2]}}\\)`], loesung: `\\(\\frac{${voll[0][0]}}{${voll[0][2]}} ${gl(pAB / pA)}\\)`, ...nahe, falsch: ohne(pAB / pA, [{ werte: [pAB / N], hinweis: 'Das ist die Und-Wahrscheinlichkeit. Bedingt heißt: nur durch die Zeilensumme teilen.' }, { werte: [pAB / pB], hinweis: 'Umgekehrt: Bedingung ist die Zeile, nicht die Spalte.' }, { werte: [1 - pAB / pA], hinweis: 'Das ist die Gegenwahrscheinlichkeit (zweites Feld der Zeile). Gesucht ist das erste Feld der Zeile durch die Zeilensumme.' }, { werte: [pA / N], hinweis: 'Das ist die Wahrscheinlichkeit der Zeile insgesamt. Gesucht ist, wie groß das Innenfeld innerhalb dieser Zeile ist.' }]) }));
  } else {
    schritte.push(zahlSchritt({ id: 'bayes', titel: 'Umgekehrt bedingt', frage: `Es trifft „${sz.spalten[0]}“ zu. Wie wahrscheinlich ist dann „${sz.zeilen[0]}“?`, felder: [{ label: `P_{${B}}(${A}) \\approx`, soll: pAB / pB }], tipps: [`\\(P_{${B}}(${A}) = \\frac{P(${A} \\cap ${B})}{P(${B})}\\) – nur die Spalte „${sz.spalten[0]}“ betrachten.`, `\\(\\frac{${z(pAB)}}{${z(pB)}}\\)`], loesung: `\\(\\frac{${z(pAB)}}{${z(pB)}} ${gl(pAB / pB)}\\)`, ...nahe, falsch: ohne(pAB / pB, [{ werte: [pAB / pA], hinweis: `Das ist \\(P_{${A}}(${B})\\) – Zeile statt Spalte. Hier ist \\(${B}\\) bekannt: nur die Spalte „${sz.spalten[0]}“ betrachten.` }, { werte: [pAB], hinweis: 'Das ist die Und-Wahrscheinlichkeit. Noch durch die Spaltensumme teilen.' }, { werte: [1 - pAB / pB], hinweis: 'Das ist die Gegenwahrscheinlichkeit (zweites Feld der Spalte). Gesucht ist das erste Feld der Spalte durch die Spaltensumme.' }, { werte: [pA], hinweis: `Das ist \\(P(${A})\\) ohne Zusatzwissen. Hier ist bekannt, dass \\(${B}\\) zutrifft.` }]) }));
    const unab = Math.abs(pA * pB - pAB) < 1e-9;
    schritte.push(auswahlSchritt({ id: 'unab', titel: 'Unabhängigkeit', frage: `Sind \\(${A}\\) und \\(${B}\\) stochastisch unabhängig?`, optionen: [{ id: 'ja', text: `ja, \\(P(${A}) \\cdot P(${B}) = P(${A} \\cap ${B})\\)` }, { id: 'nein', text: `nein, \\(P(${A}) \\cdot P(${B}) \\neq P(${A} \\cap ${B})\\)` }], soll: unab ? 'ja' : 'nein', hinweise: unab ? { nein: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)}\\) ist genau \\(P(${A} \\cap ${B})\\). Dann sind die Ereignisse unabhängig.` } : { ja: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)}\\) ist nicht \\(P(${A} \\cap ${B}) = ${z(pAB)}\\). Auch eine kleine Abweichung heißt: abhängig.` }, tipps: [`Unabhängig heißt: \\(P(${A} \\cap ${B}) = P(${A}) \\cdot P(${B})\\).`, `Rechne \\(${z(pA)} \\cdot ${z(pB)}\\) und vergleiche mit \\(${z(pAB)}\\).`], loesung: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)} ${unab ? '=' : '\\neq'} ${z(pAB)}\\)` }));
  }
  return folge({ text, schritte });
}
