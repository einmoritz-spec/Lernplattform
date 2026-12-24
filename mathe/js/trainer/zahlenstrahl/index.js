// Trainer: Zahlenstrahl – Brüche, gemischte Zahlen und Dezimalzahlen per Drag & Drop einordnen
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { B, svg, bruchSchritt, exaktSchritt } from '../bruchrechnen/teile.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zahlenstrahl';
export const stufen = ['leicht', 'mittel', 'schwer'];
const ggT = (a, b) => (b ? ggT(b, a % b) : a);
const bruch = (z, n) => { const g = ggT(z, n); return g === n ? `${z / g}` : `\\frac{${z / g}}{${n / g}}`; };
const dez = (v) => String(+v.toFixed(3)).replace('.', '{,}');
const tex = (t) => `\\(${t}\\)`;

// Zahlenstrahl: n gleiche Teile; über jedem Teilstrich ein Ablageplatz; fest beschriftete Striche in `beschr`
function bild(n, beschr) {
  const x0 = 46, x1 = 694, y = 128, dx = (x1 - x0) / n, pw = Math.min(68, dx - 8), ph = 58, py = 18;
  const bereiche = Array.from({ length: n + 1 }, (_, i) => ({ id: `t${i}`, cx: x0 + i * dx, cy: 70, rx: dx / 2, ry: 70, platzY: py + ph / 2 }));
  const platz = (b) => `<g data-bereich="${b.id}" class="zs-platz"><rect x="${b.cx - pw / 2}" y="${py}" width="${pw}" height="${ph}" rx="11"/><line x1="${b.cx}" y1="${py + ph}" x2="${b.cx}" y2="${y - 11}"/></g>`;
  // Feinunterteilung zwischen den Teilstrichen (nur Optik)
  const fein = n <= 5 ? Array.from({ length: n }, (_, i) => x0 + (i + 0.5) * dx) : [];
  const svg = `<svg viewBox="0 0 740 180" width="100%" role="img" aria-label="Zahlenstrahl" style="font-family:Inter,system-ui,sans-serif;display:block">`
    + bereiche.map(platz).join('')
    + `<line x1="${x0}" y1="${y}" x2="${x1 + 26}" y2="${y}" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><path d="M${x1 + 34} ${y} l-12 -6.5 v13 z" fill="#1e293b"/>`
    + fein.map((x) => `<line x1="${x}" y1="${y - 4}" x2="${x}" y2="${y + 4}" stroke="#94a3b8" stroke-width="1.5"/>`).join('')
    + bereiche.map((b, i) => {
      const fest = beschr[i] != null;
      return `<line x1="${b.cx}" y1="${y - (fest ? 12 : 8)}" x2="${b.cx}" y2="${y + (fest ? 12 : 8)}" stroke="#1e293b" stroke-width="${fest ? 3 : 2}" stroke-linecap="round"/>`
        + (fest ? `<text x="${b.cx}" y="${y + 40}" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">${beschr[i]}</text>` : '');
    }).join('')
    + '</svg>';
  return { svg, bereiche };
}

function ziehen(n, beschr, karten, namen, tippText) {
  const { svg, bereiche } = bild(n, beschr);
  const soll = Object.fromEntries(karten.map((k, i) => [`k${i}`, `t${k.t}`]));
  return {
    id: 'z', titel: 'Auf den Zahlenstrahl ziehen', frage: 'Ziehe jede Zahl über den passenden Teilstrich.', _soll: soll,
    eingabe: { art: 'ziehen', einrasten: true, bild: svg, bereiche, karten: karten.map((k, i) => ({ id: `k${i}`, text: tex(k.text.replace(/\\frac/g, '\\dfrac')) })), namen },
    pruefe: (w) => {
      const falsche = Object.keys(soll).filter((k) => w[k] !== soll[k]);
      if (!falsche.length) return { ok: true, wert: w };
      return { ok: false, falsche, hinweis: `${falsche.length === 1 ? 'Eine Zahl liegt' : `${falsche.length} Zahlen liegen`} noch am falschen Strich (rot markiert).` };
    },
    tipps: [tippText, 'Wandle zuerst jede Zahl in dieselbe Form um (z. B. Dezimalzahl) und zähle die Teilstriche.'],
    loesung: karten.map((k) => `${tex(k.text)} → ${namen[`t${k.t}`]}`).join('; '),
    loesungWert: soll, zusammenfassung: () => 'Alle Zahlen richtig eingeordnet.',
  };
}
const namenFuer = (n, wert) => Object.fromEntries(Array.from({ length: n + 1 }, (_, i) => [`t${i}`, tex(wert(i))]));

const schritt = exaktSchritt;
const leer = (n, fest = {}) => Array.from({ length: n + 1 }, (_, i) => fest[i] ?? null);
const gemischt = (z, n) => { const g = ggT(z, n), a = z / g, b = n / g; return b === 1 ? `${a}` : a < b ? `\\frac{${a}}{${b}}` : `${Math.floor(a / b)}\\frac{${a % b}}{${b}}`; };
const auswahlStriche = (n, anzahl, erlaubt = () => true) => mischen(Array.from({ length: n - 1 }, (_, i) => i + 1).filter(erlaubt)).slice(0, anzahl);
const karten = (striche, form) => striche.map((k) => ({ t: k, text: form(k) }));
const hinweisStrich = 'Überlege zuerst, wie viel ein Teilstück wert ist.';

// Zahlenstrahl zum Ablesen (auch auf dem Handy gut lesbar)
function abLesen(n, a, b) {
  const x = (i) => Math.round((20 + (300 * i) / n) * 10) / 10;
  let o = '<line x1="12" y1="34" x2="340" y2="34" stroke="#1e293b" stroke-width="2.5"/><path d="M348 34 l-10 -5.5 v11 z" fill="#1e293b"/>';
  for (let i = 0; i <= n; i++) o += `<line x1="${x(i)}" y1="${i % n ? 28 : 24}" x2="${x(i)}" y2="${i % n ? 40 : 44}" stroke="#1e293b" stroke-width="${i % n ? 1.5 : 2.5}"/>`;
  o += [['A', a], ['B', b]].map(([t, i]) => `<circle cx="${x(i)}" cy="34" r="5" fill="#2563eb"/><text x="${x(i)}" y="18" text-anchor="middle" font-size="16" font-weight="700" fill="#2563eb">${t}</text>`).join('');
  o += [['0', 0], ['1', n]].map(([t, i]) => `<text x="${x(i)}" y="62" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">${t}</text>`).join('');
  return svg(352, 68, o, 'Zahlenstrahl von 0 bis 1 in gleichen Teilen mit den Punkten A und B', 460);
}

// ---------- zwischen 0 und 1 ----------
const bis1 = {
  leicht: () => {
    const n = wahl([4, 5, 6, 8]);
    return folge({ text: `Der Abschnitt von 0 bis 1 ist in ${n} gleiche Teile geteilt.`, schritte: [
      schritt({ id: 'n', titel: 'Teilstück', frage: 'Welchen Bruchteil von 1 ist ein Teilstück lang? Gib den Nenner an: \\(\\frac{1}{?}\\).', felder: [{ label: '\\frac{1}{?} \\mathrel{=}', soll: n }], tipps: ['Zähle die gleichen Teile zwischen 0 und 1.'], loesung: `\\(${n}\\) Teile, jedes ist \\(\\frac{1}{${n}}\\) lang.` }),
      ziehen(n, leer(n, { 0: '0', [n]: '1' }), karten(auswahlStriche(n, 3), (k) => bruch(k, n)), namenFuer(n, (i) => bruch(i, n)), `Der wievielte Strich gehört zu welchem Zähler? Ein Teilstück ist \\(\\frac{1}{${n}}\\).`),
    ] });
  },
  mittel: () => {
    const n = 12;
    const ks = auswahlStriche(n, 4, (k) => ggT(k, n) > 1);
    return folge({ text: 'Der Abschnitt von 0 bis 1 ist in 12 gleiche Teile geteilt. Die Brüche haben andere Nenner.', schritte: [
      schritt({ id: 'e', titel: 'Erweitern', frage: 'Wie viele Zwölftel sind \\(\\frac{1}{3}\\), wie viele sind \\(\\frac{1}{4}\\)?', felder: [{ label: '\\frac{1}{3}:', soll: 4 }, { label: '\\frac{1}{4}:', soll: 3 }], tipps: ['Erweitere beide Brüche auf den Nenner 12.'], loesung: '\\(\\frac{1}{3} = \\frac{4}{12}\\) und \\(\\frac{1}{4} = \\frac{3}{12}\\)' }),
      ziehen(n, leer(n, { 0: '0', 12: '1' }), karten(ks, (k) => bruch(k, n)), namenFuer(n, (i) => bruch(i, n)), 'Erweitere jeden Bruch auf Zwölftel.'),
    ] });
  },
  schwer: () => {
    const n = wahl([9, 10, 12, 15]);
    let a, b; do { a = zufall(1, n - 3); b = zufall(a + 2, n - 1); } while ((a + b) % 2);
    const m = (a + b) / 2;
    const strahl = abLesen(n, a, b);
    return folge({ text: `Lies die Punkte ab.${strahl}`, schritte: [
      bruchSchritt({ id: 'a', titel: 'Punkt A', frage: 'Welcher Bruch gehört zu A? Kürze vollständig.', label: 'A =', soll: B(a, n), tipps: ['Zähle zuerst alle Teile zwischen 0 und 1.', `Es sind \\(${n}\\) Teile. Der wievielte Strich ist A?`], loesung: `\\(A = \\frac{${a}}{${n}}${ggT(a, n) > 1 ? ` = ${bruch(a, n)}` : ''}\\)` }),
      bruchSchritt({ id: 'b', titel: 'Punkt B', frage: 'Welcher Bruch gehört zu B? Kürze vollständig.', label: 'B =', soll: B(b, n), tipps: ['Zähle die Teile von 0 bis B.'], loesung: `\\(B = \\frac{${b}}{${n}}${ggT(b, n) > 1 ? ` = ${bruch(b, n)}` : ''}\\)` }),
      bruchSchritt({ id: 'm', titel: 'Mitte', frage: 'Welche Zahl liegt genau in der Mitte zwischen A und B?', soll: B(m, n), tipps: ['Zähle die Teilstücke zwischen A und B und halbiere.', `Von A nach B sind es \\(${b - a}\\) Teilstücke.`], loesung: `\\(\\frac{${a} + ${(b - a) / 2}}{${n}} = ${bruch(m, n)}\\)` }),
    ] });
  },
};

// ---------- größer als 1 ----------
const ueber1 = {
  leicht: () => {
    const n = 8, wert = (i) => gemischt(i, 2);
    const ks = auswahlStriche(n, 3, (k) => k % 2 === 1);
    return folge({ text: 'Der Zahlenstrahl von 0 bis 4 ist in halbe Schritte geteilt.', schritte: [
      schritt({ id: 'e', titel: 'Halbe', frage: 'Wie viele Halbe sind 2 Ganze?', felder: [{ label: '2 =', soll: 4, nach: '\\text{ Halbe}' }], tipps: ['Ein Ganzes sind zwei Halbe.'], loesung: '\\(2 = \\frac{4}{2}\\)' }),
      ziehen(n, leer(n, { 0: '0', 2: '1', 4: '2', 6: '3', 8: '4' }), karten(ks, (k) => (wahl([true, false]) ? gemischt(k, 2) : `\\frac{${k}}{2}`)), namenFuer(n, wert), 'Jeder Strich ist ein Halbes weiter.'),
    ] });
  },
  mittel: () => {
    const n = 8;
    const form = (k) => wahl([gemischt(k, 4), `\\frac{${k}}{4}`, dez(k / 4)]);
    return folge({ text: 'Der Zahlenstrahl von 0 bis 2 ist in 8 gleiche Teile geteilt.', schritte: [
      schritt({ id: 'e', titel: 'Teilstück', frage: 'Wie lang ist ein Teilstück? Gib es als Dezimalzahl an.', felder: [{ label: '\\text{Teilstück} =', soll: 0.25 }], tipps: ['Von 0 bis 1 sind es 4 Teile.'], loesung: '\\(1 : 4 = 0{,}25\\)' }),
      ziehen(n, leer(n, { 0: '0', 4: '1', 8: '2' }), karten(auswahlStriche(n, 5, (k) => k !== 4), form), namenFuer(n, (i) => dez(i / 4)), 'Jeder Strich ist 0,25 weiter. Zähle von 0 aus.'),
    ] });
  },
  schwer: () => {
    const n = 12, start = wahl([1, 2, 3]) * 6;
    const form = (k) => { const z = start + k; return wahl([`\\frac{${z}}{6}`, gemischt(z, 6), ...(ggT(z, 6) > 1 ? [`\\frac{${z / ggT(z, 6)}}{${6 / ggT(z, 6)}}`] : [])]); };
    const s = start / 6;
    return folge({ text: `Der Zahlenstrahl von ${s} bis ${s + 2} ist in 12 gleiche Teile geteilt.`, schritte: [
      schritt({ id: 'e', titel: 'Teilstück', frage: 'Wie lang ist ein Teilstück? Gib den Nenner an: \\(\\frac{1}{?}\\).', felder: [{ label: '\\frac{1}{?} \\mathrel{=}', soll: 6 }], tipps: [`Wie viele Teile liegen zwischen ${s} und ${s + 1}?`], loesung: '6 Teile ergeben ein Ganzes, jedes ist \\(\\frac{1}{6}\\) lang.' }),
      ziehen(n, leer(n, { 0: `${s}`, 6: `${s + 1}`, 12: `${s + 2}` }), karten(auswahlStriche(n, 5, (k) => k !== 6), form), namenFuer(n, (i) => gemischt(start + i, 6)), `Schreibe jede Zahl als Sechstel. \\(${s} = \\frac{${start}}{6}\\).`),
    ] });
  },
};

// ---------- Dezimalzahlen ----------
const zehntel = {
  leicht: () => folge({ text: 'Der Zahlenstrahl von 0 bis 1 ist in 10 gleiche Teile geteilt.', schritte: [
    schritt({ id: 'e', titel: 'Teilstück', frage: 'Wie lang ist ein Teilstück? Gib es als Dezimalzahl an.', felder: [{ label: '\\text{Teilstück} =', soll: 0.1 }], tipps: ['Teile 1 durch die Anzahl der Teile.'], loesung: '\\(1 : 10 = 0{,}1\\)' }),
    ziehen(10, leer(10, { 0: '0', 10: '1' }), karten(auswahlStriche(10, 4), (k) => dez(k / 10)), namenFuer(10, (i) => dez(i / 10)), hinweisStrich),
  ] }),
  mittel: () => {
    const form = (k) => {
      const formen = [`\\frac{${k}}{10}`, dez(k / 10), `${k * 10}\\,\\%`];
      if (ggT(k, 10) > 1) formen.push(bruch(k, 10), bruch(k, 10));
      return wahl(formen);
    };
    return folge({ text: 'Der Zahlenstrahl von 0 bis 1 ist in 10 gleiche Teile geteilt.', schritte: [
      schritt({ id: 'p', titel: 'Teilstück', frage: 'Wie viel Prozent von 1 ist ein Teilstück?', felder: [{ label: '1\\ \\text{Teil} =', soll: 10, nach: '\\%' }], tipps: ['\\(1 = 100\\,\\%\\), geteilt durch 10.'], loesung: '\\(100\\,\\% : 10 = 10\\,\\%\\), das ist \\(\\frac{1}{10} = 0{,}1\\).' }),
      ziehen(10, leer(10, { 0: '0', 10: '1' }), karten(auswahlStriche(10, 6), form), namenFuer(10, (i) => dez(i / 10)), 'Brüche, Dezimalzahlen und Prozent: \\(\\frac{3}{10} = 0{,}3 = 30\\,\\%\\).'),
    ] });
  },
  schwer: () => {
    const a = zufall(1, 8) * 10;
    const form = (k) => { const h = a + k; return wahl([dez(h / 100), `${h}\\,\\%`, bruch(h, 100), dez(h / 100)]); };
    return folge({ text: `Hier ist der Abschnitt von ${dez(a / 100).replace('{,}', ',')} bis ${dez((a + 10) / 100).replace('{,}', ',')} vergrößert. Er ist in 10 gleiche Teile geteilt.`, schritte: [
      schritt({ id: 'e', titel: 'Teilstück', frage: 'Wie lang ist ein Teilstück? Gib es als Dezimalzahl an.', felder: [{ label: '\\text{Teilstück} =', soll: 0.01 }], tipps: ['Wie lang ist der ganze Abschnitt? Teile durch 10.'], loesung: `\\(${dez((a + 10) / 100)} - ${dez(a / 100)} = 0{,}1\\) und \\(0{,}1 : 10 = 0{,}01\\)` }),
      ziehen(10, leer(10, { 0: dez(a / 100).replace('{,}', ','), 10: dez((a + 10) / 100).replace('{,}', ',') }), karten(auswahlStriche(10, 5), form), namenFuer(10, (i) => dez((a + i) / 100)), 'Schreibe jede Zahl mit zwei Nachkommastellen.'),
    ] });
  },
};

// Aufgabenarten
export const arten = [
  { id: 'bis1', titel: 'Brüche zwischen 0 und 1' },
  { id: 'ueber1', titel: 'Brüche größer als 1' },
  { id: 'zehntel', titel: 'Dezimalzahlen' },
];
const BAU = { bis1, ueber1, zehntel };
export function neueAufgabe(stufe, art) {
  const a = artZweig(art, { bis1: stufe, ueber1: stufe, zehntel: stufe }, stufe).art || wahl(arten).id;
  return BAU[a][stufe]();
}
