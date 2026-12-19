// Trainer: Zahlenstrahl – Brüche, gemischte Zahlen und Dezimalzahlen per Drag & Drop einordnen
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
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

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([4, 5, 5, 6, 6, 8, 8]);
    const ks = mischen(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, 3);
    const karten = ks.map((k) => ({ t: k, text: ggT(k, n) > 1 && wahl([true, false]) ? `\\frac{${k}}{${n}}` : bruch(k, n) }));
    const beschr = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? '0' : i === n ? '1' : null));
    return folge({ text: `Der Abschnitt von 0 bis 1 ist in ${n} gleiche Teile geteilt.`, schritte: [
      zahlSchritt({ id: 'n', titel: 'Teilstrich', frage: 'Welchen Bruchteil von 1 ist ein Teilstück lang? Gib den Nenner an: \\(\\frac{1}{?}\\).', felder: [{ label: '\\frac{1}{?} =', soll: n }], tipps: ['Zähle die gleichen Teile zwischen 0 und 1.'], loesung: `\\(${n}\\) Teile → jedes Stück ist \\(\\frac{1}{${n}}\\) lang.` }),
      ziehen(n, beschr, karten, namenFuer(n, (i) => bruch(i, n)), 'Der k-te Strich gehört zu \\(\\frac{k}{n}\\).'),
    ] });
  }
  if (stufe === 'mittel') {
    const n = 8, beschr = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? '0' : i === 4 ? '1' : i === 8 ? '2' : null));
    const form = (k) => {
      if (k < 4) return wahl([bruch(k, 4), dez(k / 4)]);
      const r = k - 4;
      return wahl([`1${r === 2 ? '\\frac{1}{2}' : `\\frac{${r}}{4}`}`, bruch(k, 4), dez(k / 4)]);
    };
    const ks = mischen([1, 2, 3, 5, 6, 7]).slice(0, 5);
    const karten = ks.map((k) => ({ t: k, text: form(k) }));
    const wert = (i) => (i % 4 === 0 ? `${i / 4}` : dez(i / 4));
    return folge({ text: 'Der Zahlenstrahl von 0 bis 2 ist in 8 gleiche Teile geteilt.', schritte: [
      zahlSchritt({ id: 'e', titel: 'Teilstrich', frage: 'Wie lang ist ein Teilstück? Gib es als Dezimalzahl an.', felder: [{ label: '\\text{Teilstück} =', soll: 0.25 }], tipps: ['Von 0 bis 1 sind es 4 Teile.'], loesung: '\\(1 : 4 = 0{,}25\\)' }),
      ziehen(n, beschr, karten, namenFuer(n, wert), 'Jeder Strich ist 0,25 weiter. Zähle von 0 aus.'),
    ] });
  }
  const n = 10, beschr = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? '0' : i === n ? '1' : null));
  const form = (k) => {
    const formen = [`\\frac{${k}}{10}`, dez(k / 10), `${k * 10}\\,\\%`];
    if (k % 5 === 0) formen.push('\\frac{1}{2}');
    else if (k % 2 === 0) formen.push(bruch(k, 10));
    return k === 5 ? wahl(['\\frac{1}{2}', '0{,}5', '50\\,\\%']) : wahl(formen);
  };
  const ks = mischen([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6);
  const karten = ks.map((k) => ({ t: k, text: form(k) }));
  return folge({ text: 'Der Zahlenstrahl von 0 bis 1 ist in 10 gleiche Teile geteilt.', schritte: [
    zahlSchritt({ id: 'p', titel: 'Teilstück', frage: 'Wie viel Prozent von 1 ist ein Teilstück?', felder: [{ label: '1\\ \\text{Teil} =', soll: 10, nach: '\\%' }], tipps: ['\\(1 = 100\\,\\%\\), geteilt durch 10.'], loesung: '\\(100\\,\\% : 10 = 10\\,\\%\\) – das ist \\(\\frac{1}{10} = 0{,}1\\).' }),
    ziehen(n, beschr, karten, namenFuer(n, (i) => dez(i / 10)), 'Brüche, Dezimalzahlen und Prozent: \\(\\frac{3}{10} = 0{,}3 = 30\\,\\%\\).'),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'bis1', titel: 'Brüche zwischen 0 und 1' },
  { id: 'ueber1', titel: 'Brüche größer als 1' },
  { id: 'zehntel', titel: 'Dezimalzahlen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { bis1: 'leicht', ueber1: 'mittel', zehntel: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
