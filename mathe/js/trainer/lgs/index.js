// Trainer: Lineare Gleichungssysteme mit drei Variablen (Gauß-Verfahren)

import { wahl, zufall, nichtNull, zahlWert, zahlGleich } from '../gemeinsam.js';

export const titel = 'Gauß-Verfahren';
export const stufen = ['leicht', 'mittel', 'schwer'];

const V = ['x', 'y', 'z'];

// Gleichung als TeX: [a, b, c, d] → ax + by + cz = d
export function glTex([a, b, c, d]) {
  const teile = [];
  [a, b, c].forEach((k, i) => {
    if (!k) return;
    const betrag = Math.abs(k) === 1 ? '' : Math.abs(k);
    teile.push((teile.length ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : '') + betrag + V[i]);
  });
  return `${teile.join('') || '0'} = ${d}`;
}
const systemTex = (zeilen, namen) => `\\begin{array}{rl} ${zeilen.map((z, i) => `\\text{${namen[i]}}: & ${glTex(z)}`).join(' \\\\ ')} \\end{array}`;

// Ist r = λ·p + μ·q (mit μ ≠ 0)?
function kombination(r, p, q) {
  // p und q linear abhängig: r muss ein Vielfaches sein (auch die Nullzeile)
  const abh = (u, v) => u.every((_, i) => u.every((__, j) => Math.abs(u[i] * v[j] - u[j] * v[i]) < 1e-9));
  if (abh(p, q)) return abh(r, p) && abh(r, q);
  // λ, μ aus zwei unabhängigen Spalten bestimmen
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
    const det = p[i] * q[j] - p[j] * q[i];
    if (Math.abs(det) < 1e-12) continue;
    const l = (r[i] * q[j] - r[j] * q[i]) / det, m = (p[i] * r[j] - p[j] * r[i]) / det;
    const passt = r.every((v, k) => Math.abs(v - (l * p[k] + m * q[k])) < 1e-9);
    return passt && Math.abs(m) > 1e-12;
  }
  return false;
}

function zeileFeld(namen, bekannt = 0) {
  return {
    art: 'felder', kompakt: true,
    felder: [
      { name: 'a', nach: 'x\\,+', vorschau: false }, { name: 'b', nach: 'y\\,+', vorschau: false },
      { name: 'c', nach: 'z\\,=', vorschau: false }, { name: 'd', vorschau: false },
    ].map((f, i) => (i < bekannt ? { ...f } : f)),
  };
}
const lies = (w) => ['a', 'b', 'c', 'd'].map((k) => zahlWert(w[k]));

// Welche Spalten passen nicht? Jede richtige neue Zeile ist ein Vielfaches von soll (x bzw. y fällt ja weg).
// Liefert einen gezielten Hinweis, wenn die meisten Spalten stimmen und nur einzelne (oft die rechte Seite) nicht.
const SPALTE = ['vor \\(x\\)', 'vor \\(y\\)', 'vor \\(z\\)', 'auf der rechten Seite'];
export function spaltenHinweis(r, soll) {
  const ks = soll.map((s, j) => (s ? r[j] / s : null)).filter((k) => k != null && k !== 0);
  let best = null, n = 0;
  for (const k of ks) { const m = ks.filter((q) => Math.abs(q - k) < 1e-9).length; if (m > n) { n = m; best = k; } }
  if (best == null || n < 2) return null;
  const falsch = soll.map((s, j) => j).filter((j) => Math.abs(r[j] - best * soll[j]) > 1e-9);
  if (!falsch.length || falsch.length > 2) return null;
  const vz = falsch.every((j) => Math.abs(r[j] + best * soll[j]) < 1e-9);
  const wo = falsch.map((j) => SPALTE[j]).join(' und ');
  if (falsch.length === 1 && falsch[0] === 3) return `Links stimmt alles – nur die Zahl ${wo} noch nicht. Die rechte Seite wird genauso verrechnet${vz ? ' (Vorzeichen!)' : ''}.`;
  return `Fast: Nur die Zahl ${wo} stimmt noch nicht${vz ? ' – das Vorzeichen ist falsch' : ''}. Rechne diese Spalte noch einmal.`;
}

const kl = (v) => (v < 0 ? `(${v})` : `${v}`);
const fz = (v) => String(v).replace('.', '{,}');

// Stufenform: leicht fertig gestaffelt, schwer vertauscht und mit halben Zahlen
function gestaffelt(stufe) {
  const schwer = stufe === 'schwer';
  const halb = () => wahl([-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5]);
  for (;;) {
    const L = schwer ? [halb(), zufall(-4, 4), halb()] : [zufall(-5, 5), zufall(-5, 5), zufall(-4, 4)];
    const k = () => nichtNull(-3, 3);
    const A = schwer ? [[wahl([2, 4]), k(), wahl([2, -2, 4])], [0, wahl([1, 2, 3]), wahl([2, -2, 4])], [0, 0, wahl([2, 4, 6, -2])]]
      : [[1, k(), k()], [0, wahl([1, 1, -1]), k()], [0, 0, wahl([2, 3, -2, 4])]];
    const Z = A.map((r) => [...r, r[0] * L[0] + r[1] * L[1] + r[2] * L[2]]);
    if (Z.some((r) => !Number.isInteger(r[3]) || Math.abs(r[3]) > 30)) continue;
    return { Z, L, art: 'eindeutig', folge: schwer ? wahl([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1]]) : [0, 1, 2] };
  }
}

function stufenformAufgabe(stufe) {
  const { Z, L, art, folge } = gestaffelt(stufe), namen = ['I', 'II', 'III'];
  const gezeigt = folge.map((i) => Z[i]);
  const nr = (i) => namen[folge.indexOf(i)];
  let fertig = false;
  const s = {
    id: 'loes', titel: 'Rückwärts einsetzen', frage: stufe === 'schwer' ? 'Löse das System. Suche zuerst die Gleichung mit nur einer Unbekannten.' : 'Das System hat schon Stufenform. Bestimme \\(z\\), dann \\(y\\), dann \\(x\\).',
    eingabe: { art: 'felder', felder: V.slice().reverse().map((v) => ({ name: v, label: `${v} =`, vorschau: false })) },
    pruefe: (w) => {
      if (!zahlGleich(w.z, L[2])) return { ok: false, hinweis: `\\(z\\) stimmt noch nicht. Teile in Gleichung ${nr(2)} durch die Zahl vor \\(z\\).` };
      if (!zahlGleich(w.y, L[1])) return { ok: false, hinweis: `\\(z\\) passt. \\(y\\) noch einmal aus Gleichung ${nr(1)} berechnen.` };
      if (!zahlGleich(w.x, L[0])) return { ok: false, hinweis: `\\(y\\) und \\(z\\) passen. Jetzt in Gleichung ${nr(0)} einsetzen.` };
      return { ok: true };
    },
    tipps: [`Gleichung ${nr(2)} enthält nur \\(z\\).`, `\\(z\\) in Gleichung ${nr(1)} einsetzen, das liefert \\(y\\). Zuletzt Gleichung ${nr(0)}.`],
    loesung: `\\(z = ${fz(L[2])},\\ y = ${fz(L[1])},\\ x = ${fz(L[0])}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(\\mathbb{L} = \\{(${fz(L[0])} \\mid ${fz(L[1])} \\mid ${fz(L[2])})\\}\\)`,
  };
  return {
    text: 'Löse das Gleichungssystem.', tex: systemTex(gezeigt, namen), grafik: null, werte: { Z, L, art, kombination },
    naechster() { if (fertig) return null; fertig = true; return s; },
  };
}

function erzeuge(stufe, pEntartet = 0.4, variante = '') {
  for (;;) {
    const L = [zufall(-4, 4), zufall(-4, 4), zufall(-3, 3)];
    const k = () => (stufe === 'leicht' ? zufall(-3, 3) : zufall(-4, 4));
    let A;
    if (stufe === 'leicht') {
      // schon fast in Stufenform: III enthält kein x
      A = [[nichtNull(-2, 2), k(), k()], [nichtNull(-3, 3), k(), k()], [0, nichtNull(-3, 3), k()]];
    } else A = [[wahl([1, 1, 2, -1]), k(), k()], [nichtNull(-4, 4), k(), k()], [nichtNull(-4, 4), k(), k()]];
    if (variante === 'gauss-leicht') A = [[1, zufall(-3, 3), zufall(-3, 3)], [nichtNull(-3, 3), zufall(-3, 3), zufall(-3, 3)], [nichtNull(-3, 3), zufall(-3, 3), zufall(-3, 3)]];
    if (variante === 'gauss-schwer') A = [[wahl([2, 3, -2]), k(), k()], [wahl([3, -3, 5, 4]), k(), k()], [wahl([5, -4, 3, -5]), k(), k()]];
    if (variante === 'gauss-schwer') L.forEach((v, i) => { if (i !== 1) L[i] = wahl([-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]); });
    let art = 'eindeutig';
    if (variante === 'loesbar-leicht') {
      // III ist einfach die Summe oder Differenz von I und II
      A[0][0] = 1;
      if (Math.random() < 0.75) { const m = wahl([1, -1]); A[2] = A[0].map((v, i) => v + m * A[1][i]); art = wahl(['keine', 'unendlich']); if (!A[2][0]) continue; }
    }
    if (variante === 'loesbar-schwer' && Math.random() < 0.75) {
      const l = wahl([2, -2, 3, -3]), m = wahl([2, -2, 3, -1]);
      A[2] = A[0].map((v, i) => l * v + m * A[1][i]);
      art = wahl(['keine', 'unendlich']);
    }
    if (!variante && stufe === 'schwer' && Math.random() < pEntartet) {
      // III = λ·I + μ·II (+ Störung) → keine oder unendlich viele Lösungen
      const l = nichtNull(-2, 2), m = nichtNull(-2, 2);
      A[2] = A[0].map((v, i) => l * v + m * A[1][i]);
      art = Math.random() < 0.5 ? 'keine' : 'unendlich';
    }
    if (variante === 'loesbar-mittel' && Math.random() < pEntartet) {
      const l = nichtNull(-2, 2), m = nichtNull(-2, 2);
      A[2] = A[0].map((v, i) => l * v + m * A[1][i]);
      art = Math.random() < 0.5 ? 'keine' : 'unendlich';
    }
    const det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
    if (art === 'eindeutig' && det === 0) continue;
    const Z = A.map((r) => [...r, r[0] * L[0] + r[1] * L[1] + r[2] * L[2]]);
    if (art === 'keine') Z[2][3] += nichtNull(-3, 3);
    // Zwischenschritte müssen gut rechenbar bleiben
    if (A[1][0] % A[0][0] && A[0][0] % A[1][0] && stufe !== 'schwer') continue;
    if (Z.some((r) => Math.abs(r[3]) > (variante.endsWith('schwer') ? 60 : 30) || !Number.isInteger(r[3]))) continue;
    // bei 'eindeutig' darf II' nicht schon y = 0 erzwingen
    const II = Z[1].map((v, i) => Z[0][0] * v - Z[1][0] * Z[0][i]);
    const III = stufe === 'leicht' ? Z[2] : Z[2].map((v, i) => Z[0][0] * v - Z[2][0] * Z[0][i]);
    if (II[1] === 0 && II[2] === 0) continue;
    if (II[1] === 0) continue;
    return { Z, L, art, II, III };
  }
}

export const arten = [
  { id: 'stufenform', titel: 'Fast fertige Stufenform' },
  { id: 'gauss', titel: 'Vollständiges Gauß-Verfahren' },
  { id: 'loesbar', titel: 'Lösbarkeit untersuchen' },
];

export function neueAufgabe(stufeWahl, aart) {
  if (aart === 'mix') aart = wahl(arten).id;
  const stufe = stufeWahl;
  if (aart === 'stufenform' && stufe !== 'mittel') return stufenformAufgabe(stufe);
  // welche Schritte: direktIII = III enthält schon kein x, mitArt = Lösbarkeit untersuchen
  const direktIII = aart ? aart === 'stufenform' : stufe === 'leicht';
  const mitArt = aart ? aart === 'loesbar' : stufe === 'schwer';
  const variante = aart === 'gauss' && stufe !== 'mittel' ? `gauss-${stufe}` : aart === 'loesbar' ? `loesbar-${stufe}` : '';
  const basis = aart === 'stufenform' ? 'leicht' : aart === 'gauss' ? 'mittel' : aart === 'loesbar' ? 'schwer' : stufe;
  const { Z, L, art } = erzeuge(basis, aart ? 0.7 : 0.4, variante);
  const namen = ['I', 'II', 'III'];
  const ctx0 = { II: null, III: null, IV: null };
  const fertig = [];

  const S = {
    II: () => ({
      id: 'II', titel: 'x aus II eliminieren',
      frage: 'Kombiniere I und II so, dass \\(x\\) wegfällt. Neue Gleichung II′:',
      eingabe: zeileFeld(),
      pruefe: (w) => {
        const r = lies(w);
        if (r.some((v) => !Number.isFinite(v))) return { ok: false, hinweis: 'Bitte in jedes Feld eine Zahl (auch 0).' };
        if (r[0] !== 0) return { ok: false, hinweis: '\\(x\\) muss wegfallen – vor \\(x\\) steht dann 0.' };
        if (!kombination(r, Z[0], Z[1])) return { ok: false, hinweis: spaltenHinweis(r, ctx0.IIsoll) || 'Rechne für jede Spalte gleich: z. B. \\(a \\cdot \\text{II} - b \\cdot \\text{I}\\). Auch die rechte Seite!' };
        if (r[1] === 0 && r[2] === 0) return { ok: false, hinweis: 'Da fällt alles weg – nimm andere Faktoren.' };
        return { ok: true, wert: r };
      },
      tipps: [`Multipliziere II mit \\(${Z[0][0]}\\) und I mit \\(${Z[1][0]}\\), dann subtrahiere.`,
        `Spalte für Spalte, z. B. vor \\(y\\): \\(${Z[0][0]} \\cdot (${Z[1][1]}) - ${kl(Z[1][0])} \\cdot (${Z[0][1]})\\). Genauso vor \\(z\\) und auf der rechten Seite.`],
      loesung: () => `\\(\\text{II}': ${glTex(ctx0.IIsoll)}\\)`,
      loesungWert: () => ctx0.IIsoll,
      zusammenfassung: (r) => `\\(\\text{II}': ${glTex(r)}\\)`,
    }),
    III: () => ({
      id: 'III', titel: 'x aus III eliminieren',
      frage: 'Kombiniere I und III so, dass \\(x\\) wegfällt. Neue Gleichung III′:',
      eingabe: zeileFeld(),
      pruefe: (w) => {
        const r = lies(w);
        if (r.some((v) => !Number.isFinite(v))) return { ok: false, hinweis: 'Bitte in jedes Feld eine Zahl (auch 0).' };
        if (r[0] !== 0) return { ok: false, hinweis: '\\(x\\) muss wegfallen.' };
        if (!kombination(r, Z[0], Z[2])) return { ok: false, hinweis: spaltenHinweis(r, ctx0.IIIsoll) || 'Gleiche Rechnung wie eben – diesmal mit I und III.' };
        return { ok: true, wert: r };
      },
      tipps: [`Multipliziere III mit \\(${Z[0][0]}\\) und I mit \\(${Z[2][0]}\\), dann subtrahiere.`,
        `Vor \\(y\\): \\(${Z[0][0]} \\cdot (${Z[2][1]}) - ${kl(Z[2][0])} \\cdot (${Z[0][1]})\\). Genauso vor \\(z\\) und rechts.`],
      loesung: () => `\\(\\text{III}': ${glTex(ctx0.IIIsoll)}\\)`,
      loesungWert: () => ctx0.IIIsoll,
      zusammenfassung: (r) => `\\(\\text{III}': ${glTex(r)}\\)`,
    }),
    IV: () => ({
      id: 'IV', titel: 'y eliminieren',
      frage: `Kombiniere ${direktIII ? 'II′ und III' : 'II′ und III′'} so, dass auch \\(y\\) wegfällt. Neue Gleichung III″:`,
      eingabe: zeileFeld(),
      pruefe: (w) => {
        const r = lies(w);
        if (r.some((v) => !Number.isFinite(v))) return { ok: false, hinweis: 'Bitte in jedes Feld eine Zahl (auch 0).' };
        if (r[0] !== 0 || r[1] !== 0) return { ok: false, hinweis: 'Vor \\(x\\) und \\(y\\) muss jetzt 0 stehen.' };
        if (!kombination(r, ctx0.II, ctx0.III)) return { ok: false, hinweis: (ctx0.IVsoll && spaltenHinweis(r, ctx0.IVsoll)) || 'Nur mit den beiden Gleichungen ohne \\(x\\) rechnen.' };
        return { ok: true, wert: r };
      },
      tipps: [`Multipliziere so, dass vor \\(y\\) die gleiche Zahl steht, dann subtrahiere.`,
        () => ctx0.II && ctx0.III ? `Rechne \\(${ctx0.II[1]} \\cdot \\text{III}' - ${kl(ctx0.III[1])} \\cdot \\text{II}'\\) – Spalte für Spalte, auch rechts.` : 'Vor \\(y\\) die gleiche Zahl erzeugen, dann subtrahieren.'],
      loesung: () => `\\(\\text{III}'': ${glTex(ctx0.IVsoll)}\\)`,
      loesungWert: () => ctx0.IVsoll,
      zusammenfassung: (r) => `\\(\\text{III}'': ${glTex(r)}\\)`,
    }),
    art: () => ({
      id: 'art', titel: 'Lösbarkeit',
      frage: `Was folgt aus \\(${glTex(ctx0.IV)}\\)?`,
      eingabe: { art: 'auswahl', optionen: [{ id: 'eindeutig', text: 'genau eine Lösung' }, { id: 'keine', text: 'keine Lösung' }, { id: 'unendlich', text: 'unendlich viele Lösungen' }] },
      pruefe: (w) => {
        if (w === art) return { ok: true, wert: w };
        if (art === 'keine') return { ok: false, hinweis: `\\(0 = ${ctx0.IV[3]}\\) ist ein Widerspruch.` };
        if (art === 'unendlich') return { ok: false, hinweis: '\\(0 = 0\\) ist immer wahr – eine Gleichung ist überflüssig.' };
        return { ok: false, hinweis: 'Die Gleichung lässt sich nach \\(z\\) auflösen.' };
      },
      tipps: ['Steht vor \\(z\\) noch eine Zahl ≠ 0?', '\\(0 = 0\\): unendlich viele, \\(0 = d \\neq 0\\): keine.'],
      loesung: () => ({ eindeutig: 'genau eine Lösung', keine: `keine Lösung (\\(0 = ${ctx0.IV[3]}\\))`, unendlich: 'unendlich viele Lösungen (\\(0 = 0\\))' })[art],
      loesungWert: art,
      zusammenfassung: () => ({ eindeutig: 'genau eine Lösung', keine: '\\(\\mathbb{L} = \\{\\}\\)', unendlich: 'unendlich viele Lösungen' })[art],
    }),
    loes: () => ({
      id: 'loes', titel: 'Rückwärts einsetzen',
      frage: mitArt && art === 'unendlich' ? `Es gibt unendlich viele Lösungen. Gib die Lösung mit \\(z = ${L[2]}\\) an.` : 'Bestimme \\(z\\) aus III″, setze in II′ ein und dann beides in I.',
      eingabe: { art: 'felder', felder: V.slice().reverse().map((v) => ({ name: v, label: `${v} =`, vorschau: false })) },
      pruefe: (w) => {
        if (!zahlGleich(w.z, L[2])) return { ok: false, hinweis: ctx0.IV?.[2] ? `\\(z\\) stimmt noch nicht: Aus \\(${glTex(ctx0.IV)}\\) folgt \\(z = \\frac{${ctx0.IV[3]}}{${ctx0.IV[2]}}\\) – durch die Zahl vor \\(z\\) teilen.` : '\\(z\\) stimmt noch nicht – III″ nach \\(z\\) auflösen.' };
        if (!zahlGleich(w.y, L[1])) return { ok: false, hinweis: '\\(z\\) passt. \\(y\\) noch einmal aus II′ berechnen.' };
        if (!zahlGleich(w.x, L[0])) return { ok: false, hinweis: '\\(y\\) und \\(z\\) passen. Jetzt in I einsetzen.' };
        return { ok: true };
      },
      tipps: [mitArt && art === 'unendlich' ? `Setze \\(z = ${L[2]}\\) in II′ ein und berechne \\(y\\), dann \\(x\\) aus I.` : 'Von unten nach oben: erst \\(z\\), dann \\(y\\), dann \\(x\\).', 'Probe: Setze die Lösung in alle drei Gleichungen ein.'],
      loesung: `\\(x = ${fz(L[0])},\\ y = ${fz(L[1])},\\ z = ${fz(L[2])}\\)`, loesungWert: true,
      zusammenfassung: () => `\\((${fz(L[0])} \\mid ${fz(L[1])} \\mid ${fz(L[2])})\\)`,
    }),
  };

  // Musterlösungen aus den aktuellen Zwischenergebnissen
  const elim = (p, q, k) => { const r = q.map((v, i) => p[k] * v - q[k] * p[i]); const g = r.reduce((a, b) => gcd(a, b), 0) || 1; const s = r.find((v) => v) < 0 ? -1 : 1; return r.map((v) => (v / g) * s || 0); };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const reihe = (c) => {
    const r = direktIII ? ['II', 'IV'] : ['II', 'III', 'IV'];
    if (mitArt) r.push('art');
    if (!mitArt || c.antworten.art === 'eindeutig' || (aart === 'loesbar' && stufe === 'schwer' && c.antworten.art === 'unendlich')) r.push('loes');
    return r;
  };

  return {
    text: 'Löse das Gleichungssystem mit dem Gauß-Verfahren.',
    tex: systemTex(Z, namen),
    grafik: null, werte: { Z, L, art, kombination },
    naechster(c) {
      const a = c.antworten;
      ctx0.II = a.II || null;
      ctx0.III = direktIII ? Z[2] : a.III || null;
      ctx0.IV = a.IV || null;
      ctx0.IIsoll = elim(Z[0], Z[1], 0);
      ctx0.IIIsoll = elim(Z[0], Z[2], 0);
      if (ctx0.II && ctx0.III) ctx0.IVsoll = elim(ctx0.II, ctx0.III, 1);
      const id = reihe(c).find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      const s = S[id]();
      if (typeof s.loesung === 'function') s.loesung = s.loesung();
      if (typeof s.loesungWert === 'function') s.loesungWert = s.loesungWert();
      if (s.tipps) s.tipps = s.tipps.map((t) => (typeof t === 'function' ? t() : t));
      return s;
    },
  };
}
