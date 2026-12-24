// Trainer: Vierfeldertafel per Drag & Drop ausfüllen
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahl, auswahlSchritt, zt } from '../binomial/hilfe.js';

export const titel = 'Vierfeldertafel ausfüllen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { wer: 'Personen', text: 'Bei einem Test werden Personen erfasst: erkrankt (\\(K\\)) oder nicht, Test positiv (\\(T\\)) oder nicht.', A: 'K', B: 'T', zeilen: ['erkrankt', 'gesund'], spalten: ['positiv', 'negativ'] },
  { wer: 'Schüler', text: 'In einer Befragung wird erfasst, wer ein Instrument spielt (\\(I\\)) und wer im Chor singt (\\(C\\)).', A: 'I', B: 'C', zeilen: ['Instrument', 'kein Instrument'], spalten: ['Chor', 'kein Chor'] },
  { wer: 'Bauteile', text: 'Bauteile werden geprüft: defekt (\\(D\\)) oder nicht, Alarm (\\(A\\)) oder nicht.', A: 'D', B: 'A', zeilen: ['defekt', 'in Ordnung'], spalten: ['Alarm', 'kein Alarm'] },
  { wer: 'Kunden', text: 'Ein Shop erfasst, wer den Newsletter abonniert (\\(N\\)) und wer etwas kauft (\\(K\\)).', A: 'N', B: 'K', zeilen: ['Newsletter', 'kein Newsletter'], spalten: ['Kauf', 'kein Kauf'] },
];
const tex = (t) => `\\(${t}\\)`;
const zeig = (v, rel) => (rel ? zt(v, 2) : String(v));
const z = (v) => zt(v, 4);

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

const gl = (x) => `${Math.abs(x - Math.round(x * 1e4) / 1e4) < 1e-9 ? '=' : '\\approx'} ${z(x)}`;
const prz = (v) => `${Math.round(v * 100)} %`;

// Tafel mit neun verschiedenen Zahlen; rel: Anteile (Vielfache von 0,01)
function zahlen(rel, passt = () => true) {
  const N = rel ? 100 : wahl([100, 200, 400, 500, 1000]);
  for (;;) {
    const e = N / 20;
    const feld = () => (rel ? zufall(4, 36) : zufall(1, 8) * e / 2);
    const ab = feld(), anb = feld(), nab = feld(), nanb = N - ab - anb - nab;
    if (nanb <= 0 || [ab, anb, nab, nanb].some((x) => !Number.isInteger(x))) continue;
    const roh = [[ab, anb, ab + anb], [nab, nanb, nab + nanb], [ab + nab, anb + nanb, N]];
    if (new Set(roh.flat()).size !== 9 || !passt(ab, ab + anb)) continue;
    return { N, voll: rel ? roh.map((r) => r.map((v) => v / N)) : roh };
  }
}

function tafelSchritt(sz, voll, fest, rel) {
  const fehlend = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (!fest.includes(`r${r}c${c}`)) fehlend.push(`r${r}c${c}`);
  const wert = (k) => voll[+k[1]][+k[3]];
  const { svg, bereiche } = bild(sz, voll, fest, rel);
  const karten = mischen(fehlend).map((k) => ({ id: k, text: tex(zeig(wert(k), rel)) }));
  const soll = Object.fromEntries(fehlend.map((k) => [k, k]));
  const namen = Object.fromEntries(fehlend.map((k) => [k, tex(zeig(wert(k), rel))]));
  const rn = (k) => { const r = +k[1], c = +k[3]; return r === 2 && c === 2 ? 'Gesamtsumme' : r === 2 ? `Summe „${sz.spalten[c]}“` : c === 2 ? `Summe „${sz.zeilen[r]}“` : `„${sz.zeilen[r]}“ und „${sz.spalten[c]}“`; };
  return {
    id: 'tafel', titel: 'Tafel ausfüllen', frage: 'Ziehe jede Zahl in das passende Feld der Vierfeldertafel.', _soll: soll,
    eingabe: { art: 'ziehen', einrasten: true, bild: svg, bereiche, karten, namen },
    pruefe: (w) => {
      const falsche = karten.map((k) => k.id).filter((id) => !(w[id] && wert(w[id]) === wert(id)));
      if (!falsche.length) return { ok: true, wert: w };
      const summe = (k) => k[1] === '2' || k[3] === '2';
      const leer = falsche.filter((k) => !w[k]);
      const belegt = falsche.filter((k) => w[k]);
      const ein = `${falsche.length === 1 ? 'Eine Zahl steht' : `${falsche.length} Zahlen stehen`} noch im falschen Feld (rot markiert).`;
      if (belegt.some((k) => summe(k) !== summe(w[k]))) return { ok: false, falsche, hinweis: `${ein} Die Summen stehen am Rand und sind größer als die Zahlen in ihrer Zeile bzw. Spalte.` };
      if (belegt.some((k) => k[1] !== k[3] && w[k] === `r${k[3]}c${k[1]}`)) return { ok: false, falsche, hinweis: `${ein} Zeile und Spalte sind vertauscht: Die Zeilen stehen links (${sz.zeilen.join(', ')}), die Spalten oben (${sz.spalten.join(', ')}).` };
      if (leer.length && !belegt.length) return { ok: false, falsche, hinweis: 'Es sind noch nicht alle Felder belegt (rot markiert).' };
      return { ok: false, falsche, hinweis: `${ein} Zeilen und Spalten ergeben zusammen die Summen.` };
    },
    tipps: ['Trage zuerst ein, was der Text direkt nennt. Jede Zeile und jede Spalte ergibt zusammen die Summe am Rand.', 'Beginne mit einer Zeile oder Spalte, in der nur eine Zahl fehlt.'],
    loesung: fehlend.map((k) => `${rn(k)}: ${tex(zeig(wert(k), rel))}`).join('; '),
    loesungWert: soll, zusammenfassung: () => 'Tafel vollständig und richtig.',
  };
}

const wkt = (id, titel, frage, label, soll, tipps, falsch, loesung) => zahl({ id, titel, frage: `${frage} (vier Nachkommastellen, falls nötig)`, felder: [{ label, soll }], tol: 1.01e-4, prozent: true, tipps, falsch, loesung });

function unabSchritt(sz, pA, pB, pAB) {
  const A = sz.A, B = sz.B, unab = Math.abs(pA * pB - pAB) < 1e-9;
  return auswahlSchritt({ id: 'unab', titel: 'Unabhängigkeit', frage: `Sind \\(${A}\\) und \\(${B}\\) stochastisch unabhängig?`, optionen: [{ id: 'ja', text: `ja, \\(P(${A}) \\cdot P(${B}) = P(${A} \\cap ${B})\\)` }, { id: 'nein', text: `nein, \\(P(${A}) \\cdot P(${B}) \\neq P(${A} \\cap ${B})\\)` }], soll: unab ? 'ja' : 'nein', hinweise: unab ? { nein: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)}\\) ist genau \\(P(${A} \\cap ${B})\\).` } : { ja: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)}\\) ist nicht \\(${z(pAB)}\\). Auch eine kleine Abweichung heißt: abhängig.` }, tipps: [`Unabhängig heißt: \\(P(${A} \\cap ${B}) = P(${A}) \\cdot P(${B})\\).`, `Vergleiche \\(${z(pA)} \\cdot ${z(pB)}\\) mit \\(${z(pAB)}\\).`], loesung: `\\(${z(pA)} \\cdot ${z(pB)} = ${z(pA * pB)} ${unab ? '=' : '\\neq'} ${z(pAB)}\\)` });
}

const FEST5 = ['r0c0', 'r0c2', 'r2c0', 'r1c1', 'r2c2'], FEST4 = ['r0c0', 'r1c2', 'r2c1', 'r2c2'], FEST3 = ['r0c2', 'r2c0', 'r2c2'];

export function neueAufgabe(stufe, art) {
  if (!['wahrscheinlichkeit', 'bedingt', 'relativ'].includes(art)) art = wahl(arten).id;
  const sz = wahl(SZENEN), A = sz.A, B = sz.B;
  const rel = art === 'relativ' || (stufe === 'schwer');
  // bedingt/schwer nennt P_A(B) im Text: dann muss der Wert glatt sein
  const { N, voll } = zahlen(rel, art === 'bedingt' && stufe === 'schwer' ? (ab, zA) => (ab * 100) % zA === 0 : undefined);
  const [[ab, anb, zA], [nab, nanb], [sB, snB]] = voll;
  const p = (v) => (rel ? v : v / N);
  const pA = p(zA), pB = p(sB), pAB = p(ab);
  const bruch = (a, b) => `\\dfrac{${zeig(a, rel)}}{${zeig(b, rel)}}`;
  const kopfAbs = `${sz.text} Es wurden ${N} ${sz.wer} erfasst. Ein Teil der Vierfeldertafel ist schon ausgefüllt.`;
  let fest, text, fragen;

  const sPA = () => wkt('pa', 'Wahrscheinlichkeit', `Wie wahrscheinlich ist es, dass bei einem zufällig gewählten Fall „${sz.zeilen[0]}“ zutrifft?`, `P(${A}) =`, pA, [`Summe der Zeile „${sz.zeilen[0]}“ durch die Gesamtzahl.`, `\\(${bruch(zA, N)}\\)`], [[pB, 'Das ist die Spalte. Gesucht ist die Zeile.'], [pAB, 'Das ist nur das Innenfeld.']], `\\(P(${A}) ${gl(pA)}\\)`);
  const sBed = () => wkt('bed', 'Bedingte Wahrscheinlichkeit', `Es trifft „${sz.zeilen[0]}“ zu. Wie wahrscheinlich ist dann „${sz.spalten[0]}“?`, `P_{${A}}(${B}) \\approx`, pAB / pA, [`Nur die Zeile „${sz.zeilen[0]}“ betrachten.`, `\\(${bruch(ab, zA)}\\)`], [[pAB, 'Das ist die Und-Wahrscheinlichkeit. Teile durch die Zeilensumme.'], [pAB / pB, 'Die Bedingung ist die Zeile, nicht die Spalte.'], [p(anb) / pA, 'Das ist das andere Feld der Zeile.']], `\\(${bruch(ab, zA)} ${gl(pAB / pA)}\\)`);
  const sBayes = () => wkt('bayes', 'Umgekehrt bedingt', `Es trifft „${sz.spalten[0]}“ zu. Wie wahrscheinlich ist dann „${sz.zeilen[0]}“?`, `P_{${B}}(${A}) \\approx`, pAB / pB, [`Nur die Spalte „${sz.spalten[0]}“ betrachten.`, `\\(${bruch(ab, sB)}\\)`], [[pAB / pA, 'Die Bedingung ist jetzt die Spalte.'], [pAB, 'Noch durch die Spaltensumme teilen.']], `\\(${bruch(ab, sB)} ${gl(pAB / pB)}\\)`);
  const sNA = () => wkt('gegenbed', 'Bedingung „nicht“', `Es trifft „${sz.zeilen[1]}“ zu. Wie wahrscheinlich ist dann „${sz.spalten[0]}“?`, `P_{\\overline{${A}}}(${B}) \\approx`, p(nab) / p(voll[1][2]), [`Jetzt zählt nur die Zeile „${sz.zeilen[1]}“.`, `\\(${bruch(nab, voll[1][2])}\\)`], [[p(nab), 'Noch durch die Zeilensumme teilen.'], [pAB / pA, 'Das gilt für die andere Zeile.']], `\\(${bruch(nab, voll[1][2])} ${gl(p(nab) / p(voll[1][2]))}\\)`);

  if (art === 'wahrscheinlichkeit') {
    if (stufe === 'leicht') { fest = FEST5; text = kopfAbs; fragen = [sPA()]; }
    else if (stufe === 'mittel') {
      fest = FEST4; text = kopfAbs;
      const oder = pA + pB - pAB;
      fragen = [
        wkt('und', 'Und', `Wie wahrscheinlich trifft „${sz.zeilen[0]}“ und „${sz.spalten[0]}“ zu?`, `P(${A} \\cap ${B}) =`, pAB, ['Innenfeld oben links durch die Gesamtzahl.', `\\(${bruch(ab, N)}\\)`], [[pA * pB, 'Multiplizieren darf man nur bei Unabhängigkeit. Nimm das Innenfeld.']], `\\(${bruch(ab, N)} ${gl(pAB)}\\)`),
        wkt('oder', 'Oder', `Wie wahrscheinlich trifft „${sz.zeilen[0]}“ oder „${sz.spalten[0]}“ zu (mindestens eines)?`, `P(${A} \\cup ${B}) =`, oder, ['Drei Innenfelder gehören dazu.', `Oder über das Gegenereignis: \\(1 - ${bruch(nanb, N)}\\)`], [[pA + pB, 'So zählst du „beides“ doppelt.'], [oder - pAB, 'Auch „beides“ gehört zu „oder“.']], `\\(1 - ${bruch(nanb, N)} ${gl(oder)}\\)`),
      ];
    } else {
      fest = FEST3;
      const oder = pA + pB - pAB;
      text = `${sz.text} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P(${B}) = ${z(pB)}\\) und \\(P(${A} \\cup ${B}) = ${z(oder)}\\).`;
      fragen = [wkt('einer', 'Genau eines', `Wie wahrscheinlich trifft genau eine der beiden Eigenschaften zu?`, 'P =', p(anb) + p(nab), ['Zwei Innenfelder gehören dazu.', `\\(${zeig(anb, rel)} + ${zeig(nab, rel)}\\)`], [[oder, 'Hier ist „beides“ noch mit dabei.']], `\\(${zeig(anb, rel)} + ${zeig(nab, rel)} = ${z(p(anb) + p(nab))}\\)`)];
      fragen.unshift(wkt('weder', 'Weder noch', 'Wie wahrscheinlich trifft keine der beiden Eigenschaften zu?', `P(\\overline{${A}} \\cap \\overline{${B}}) =`, p(nanb), ['Gegenereignis von „mindestens eine“.', `\\(1 - ${z(oder)}\\)`], [[1 - pA - pB, '„Beides“ wurde doppelt abgezogen.']], `\\(1 - ${z(oder)} = ${z(p(nanb))}\\)`));
    }
  } else if (art === 'bedingt') {
    if (stufe === 'leicht') { fest = FEST5; text = kopfAbs; fragen = [sBed()]; }
    else if (stufe === 'mittel') { fest = FEST4; text = kopfAbs; fragen = [sBayes(), sNA()]; }
    else {
      const q = pAB / pA;
      text = `${sz.text} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P(${B}) = ${z(pB)}\\) und \\(P_{${A}}(${B}) = ${z(q)}\\).`;
      fest = FEST3;
      fragen = [sBayes(), sNA()];
    }
  } else if (stufe === 'leicht') {
    fest = FEST5; text = `${sz.text} In der Tafel stehen relative Häufigkeiten.`; fragen = [sBed()];
  } else if (stufe === 'mittel') {
    fest = ['r2c2'];
    text = `${sz.text} Es gilt \\(P(${A}) = ${z(pA)}\\), \\(P(${B}) = ${z(pB)}\\) und \\(P(${A} \\cap ${B}) = ${z(pAB)}\\).`;
    fragen = [sBayes(), unabSchritt(sz, pA, pB, pAB)];
  } else {
    text = `${sz.text} Bei ${prz(pA)} aller Fälle trifft „${sz.zeilen[0]}“ zu, bei ${prz(pB)} „${sz.spalten[0]}“. Bei ${prz(p(nanb))} trifft keines von beiden zu.`;
    fest = ['r2c2'];
    fragen = [sNA(), unabSchritt(sz, pA, pB, pAB)];
  }
  return folge({ text, schritte: [tafelSchritt(sz, voll, fest, rel), ...fragen] });
}
