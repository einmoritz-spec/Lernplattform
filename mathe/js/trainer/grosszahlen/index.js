// Trainer: Große Zahlen – Stellenwerte, Runden, Ordnen, Zahlwörter, Zahlenstrahl, Überschlag

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Große Zahlen und Runden';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const tx = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
const F = (n) => `\\(${fmt(n)}\\)`;
const rund = (n, s) => Math.round(n / s) * s;
const NAME = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender', 'Millionen'];
const STELLE = ['Einerstelle', 'Zehnerstelle', 'Hunderterstelle', 'Tausenderstelle', 'Zehntausenderstelle', 'Hunderttausenderstelle', 'Millionenstelle'];

// Große Zahlen dürfen mit Lücken oder Tausenderpunkten eingegeben werden („12 500“, „12.500“)
const glatt = (v) => String(v).replace(/\\,/g, '').replace(/(?<![\d,])\d{1,3}(?:[ \u00a0\u2009\u202f.]\d{3})+(?!\d)/g, (m) => m.replace(/\D/g, ''));
const zs = (o) => {
  const s = zahlSchritt(o), p = s.pruefe;
  s.pruefe = (w, c) => p(Object.fromEntries(Object.entries(w).map(([k, v]) => [k, glatt(v)])), c);
  return s;
};

// ---------- Zahlwörter ----------
const EIN = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const ZEHN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function block(n, ende) {
  const h = Math.floor(n / 100), r = n % 100;
  let s = h ? `${h === 1 ? 'ein' : EIN[h]}hundert` : '';
  if (r && r < 20) s += r === 1 && !ende ? 'ein' : EIN[r];
  else if (r) s += `${r % 10 ? `${r % 10 === 1 ? 'ein' : EIN[r % 10]}und` : ''}${ZEHN[Math.floor(r / 10)]}`;
  return s;
}
export function zahlwort(n) {
  if (n === 0) return 'null';
  const mrd = Math.floor(n / 1e9), mio = Math.floor(n / 1e6) % 1000, t = Math.floor(n / 1000) % 1000, r = n % 1000;
  const teile = [];
  if (mrd) teile.push(mrd === 1 ? 'eine Milliarde' : `${block(mrd, false)} Milliarden`);
  if (mio) teile.push(mio === 1 ? 'eine Million' : `${block(mio, false)} Millionen`);
  const rest = (t ? `${block(t, false)}tausend` : '') + (r ? block(r, true) : '');
  if (rest) teile.push(rest);
  return teile.join(' ');
}
// typische Verwechslungen: Zehner/Einer vertauscht, Stelle verrutscht, Null vergessen
function aehnliche(n) {
  const s = String(n);
  const v = [];
  for (let i = 0; i < s.length - 1; i++) if (s[i] !== s[i + 1]) v.push(Number(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2)));
  const null0 = s.indexOf('0');
  if (null0 > 0) v.push(Number(s.slice(0, null0) + s.slice(null0 + 1) + '0'));
  v.push(n + 90, n + 900, Math.round(n / 10));
  const gut = [...new Set(v)].filter((x) => x !== n && x > 0 && String(x).length >= s.length - 1 && ![Math.floor(x / 1e6) % 100, Math.floor(x / 1e9) % 100].includes(1));
  return mischen(gut).slice(0, 3);
}
const wortWahl = (id, n) => auswahlSchritt({ id, titel: 'Zahlwort finden', frage: `Wie heißt ${F(n)} in Worten?`, optionen: mischen([n, ...aehnliche(n)]).map((x) => ({ id: String(x), text: zahlwort(x) })), soll: String(n), tipps: ['Teile die Zahl von rechts in Dreierpäckchen: Einer, Tausender, Millionen, Milliarden.', 'Lies Päckchen für Päckchen von links. Achtung: Die Einer werden vor den Zehnern gesprochen.'], loesung: `${F(n)}: ${zahlwort(n)}` });
const wortZahl = (id, n) => zs({ id, titel: 'In Ziffern schreiben', frage: `Schreibe in Ziffern: <b>${zahlwort(n)}</b>`, felder: [{ label: '\\text{Zahl} =', soll: n }], tipps: ['Achte auf die Wörter „Milliarden“, „Millionen“ und „tausend“. Jedes schließt ein Dreierpäckchen ab.', 'Fehlt in einem Päckchen eine Stelle, schreibst du dort eine 0.'], loesung: `\\(${fmt(n)}\\)` });

// ---------- Zahlenstrahl ----------
// Teilstriche 0…10 im Abstand schritt ab start; beschriftet nur die Indizes in zahlen
function strahl(start, schritt, zahlen, marken) {
  const x = (i) => 40 + i * 30;
  let s = `<svg viewBox="0 0 380 74" style="display:block;width:100%;max-width:560px;margin:10px 0 0" role="img" aria-label="Zahlenstrahl mit 11 Teilstrichen. Beschriftet sind ${zahlen.map((i) => tx(start + i * schritt)).join(' und ')}. Markiert: ${marken.map((m) => m.name).join(' und ')}."><g stroke="currentColor" stroke-width="1.6"><line x1="14" y1="42" x2="366" y2="42"/><path d="M358 37L367 42L358 47" fill="none"/>`;
  for (let i = 0; i <= 10; i++) s += `<line x1="${x(i)}" y1="${zahlen.includes(i) ? 33 : 36}" x2="${x(i)}" y2="${zahlen.includes(i) ? 51 : 48}"/>`;
  s += '</g><g fill="currentColor" font-size="12" text-anchor="middle">';
  for (const i of zahlen) s += `<text x="${x(i)}" y="67">${tx(start + i * schritt)}</text>`;
  s += '</g>';
  for (const m of marken) s += `<circle cx="${x(m.i)}" cy="42" r="4.5" fill="#e11d48"/><text x="${x(m.i)}" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#e11d48">${m.name}</text>`;
  return `${s}</svg>`;
}
const ablesen = (id, name, wert, start, schritt) => zs({ id, titel: `Punkt ${name}`, frage: `Welche Zahl gehört zu \\(${name}\\)?`, felder: [{ label: `${name} =`, soll: wert }], tipps: ['Bestimme zuerst, wie viel ein Teilstrich weiter wert ist: Unterschied zweier Zahlen durch die Anzahl der Schritte.', `Zähle dann von ${F(start)} oder einer anderen bekannten Zahl aus die Schritte.`], loesung: `Ein Schritt ist ${F(schritt)} wert, also \\(${name} = ${fmt(wert)}\\).` });

// ---------- Aufgabenarten ----------
const ART = {
  stellenwert: {
    leicht: () => {
      const n = zufall(10000, 99999), s = String(n), i = zufall(1, 4), ziffer = +s[4 - i], r = wahl([10, 100]);
      return folge({ text: 'Gegeben ist die Zahl', tex: fmt(n), schritte: [
        zs({ id: 'z', titel: 'Stellenwert', frage: `Welche Ziffer steht an der ${STELLE[i]}?`, felder: [{ label: '\\text{Ziffer} =', soll: ziffer }], tipps: ['Von rechts: Einer, Zehner, Hunderter, Tausender, Zehntausender.'], loesung: `\\(${ziffer}\\)` }),
        zs({ id: 'r', titel: 'Runden', frage: `Runde auf ${r === 10 ? 'Zehner' : 'Hunderter'}.`, felder: [{ label: '≈', soll: rund(n, r) }], tipps: ['Die Ziffer rechts neben der Rundungsstelle entscheidet.', '0 bis 4: abrunden. 5 bis 9: aufrunden.'], loesung: `\\(${fmt(n)} \\approx ${fmt(rund(n, r))}\\)` }),
      ] });
    },
    mittel: () => {
      const z = [zufall(1, 9), zufall(1, 9), zufall(1, 9), zufall(1, 9)], stellen = mischen([0, 1, 2, 3, 4, 5]).slice(0, 4).sort((a, b) => b - a);
      if (stellen[0] < 4) stellen[0] = 5;
      const n = stellen.reduce((s, p, i) => s + z[i] * 10 ** p, 0);
      const KURZ = ['E', 'Z', 'H', 'T', 'ZT', 'HT'];
      const summe = stellen.map((p, i) => `${z[i]} ${KURZ[p]}`).join(' + ');
      const r = wahl([1000, 10000]);
      return folge({ text: `Eine Zahl besteht aus <b>${summe}</b>. (E Einer, Z Zehner, H Hunderter, T Tausender, ZT Zehntausender, HT Hunderttausender)`, schritte: [
        zs({ id: 'n', titel: 'Zahl schreiben', frage: 'Wie heißt die Zahl?', felder: [{ label: '\\text{Zahl} =', soll: n }], tipps: ['Trage die Ziffern in eine Stellenwerttafel ein.', 'Für jede Stelle, die nicht genannt ist, schreibst du eine 0.'], loesung: `\\(${fmt(n)}\\)` }),
        zs({ id: 'r', titel: 'Runden', frage: `Runde die Zahl auf ${r === 1000 ? 'Tausender' : 'Zehntausender'}.`, felder: [{ label: '≈', soll: rund(n, r) }], tipps: [`Schau auf die Ziffer an der ${r === 1000 ? 'Hunderterstelle' : 'Tausenderstelle'}.`, '0 bis 4: abrunden. 5 bis 9: aufrunden.'], loesung: `\\(${fmt(n)} \\approx ${fmt(rund(n, r))}\\)` }),
      ] });
    },
    schwer: () => {
      const s = wahl([10, 100, 1000]), g = zufall(12, 98) * s + (s === 10 ? 1000 : s * 100);
      const name = s === 10 ? 'Zehner' : s === 100 ? 'Hunderter' : 'Tausender';
      const t = zufall(12, 39), h = zufall(11, 29), e = zufall(2, 9), n = t * 1000 + h * 100 + e;
      return folge({ text: 'Runden rückwärts und Bündeln.', schritte: [
        zs({ id: 'k', titel: 'Kleinste Zahl', frage: `Eine natürliche Zahl wird auf ${name} gerundet. Das Ergebnis ist ${F(g)}. Wie heißt die <b>kleinste</b> Zahl, die das sein kann?`, felder: [{ label: '\\text{kleinste Zahl} =', soll: g - s / 2 }], tipps: [`Ab wann wird auf ${F(g)} aufgerundet?`, `Gehe von ${F(g)} einen halben ${name} nach unten. Die 5 wird aufgerundet.`], loesung: `\\(${fmt(g - s / 2)}\\), denn ab dieser Zahl wird auf ${F(g)} aufgerundet.` }),
        zs({ id: 'g', titel: 'Größte Zahl', frage: 'Und wie heißt die <b>größte</b> Zahl, die das sein kann?', felder: [{ label: '\\text{größte Zahl} =', soll: g + s / 2 - 1 }], tipps: ['Bis wohin wird noch abgerundet?'], falsch: [{ werte: [g + s / 2], hinweis: 'Diese Zahl würde schon aufgerundet. Nimm die Zahl davor.' }], loesung: `\\(${fmt(g + s / 2 - 1)}\\), denn ab \\(${fmt(g + s / 2)}\\) wird aufgerundet.` }),
        zs({ id: 'b', titel: 'Bündeln', frage: `Welche Zahl ist <b>${t} T + ${h} H + ${e} E</b>? (T Tausender, H Hunderter, E Einer)`, felder: [{ label: '\\text{Zahl} =', soll: n }], tipps: [`10 H sind 1 T. Also sind ${h} H mehr als 1 T.`, 'Rechne jeden Teil als Zahl aus und addiere.'], loesung: `\\(${fmt(t * 1000)} + ${fmt(h * 100)} + ${e} = ${fmt(n)}\\)` }),
      ] });
    },
  },
  vergleichen: {
    leicht: () => {
      const l = new Set([zufall(200, 999), zufall(1000, 9999)]);
      const b = zufall(1000, 9999); l.add(b);
      while (l.size < 3) l.add(zufall(1000, 9999));
      const z = [...l], sort = [...z].sort((a, c) => a - c), anz = mischen(z);
      return folge({ text: 'Vergleiche die Zahlen.', tex: anz.map(fmt).join(',\\quad '), schritte: [
        auswahlSchritt({ id: 'g', titel: 'Größte Zahl', frage: 'Welche Zahl ist die größte?', optionen: anz.map((v) => ({ id: String(v), text: F(v) })), soll: String(sort[2]), tipps: ['Eine Zahl mit mehr Stellen ist größer. Bei gleich vielen Stellen vergleichst du von links.'], loesung: F(sort[2]) }),
        ordnen(sort, anz),
      ] });
    },
    mittel: () => {
      const basis = mischen([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2), [a, b] = basis;
      const z = mischen([`${a}${b}0${b}${a}`, `${a}0${b}${a}${b}`, `${a}${b}${b}0${a}`, `${a}0${b}${b}${a}`, `${a}${b}0${a}${b}`].map(Number)).slice(0, 4);
      const sort = [...z].sort((x, y) => x - y);
      return folge({ text: 'Vergleiche die Zahlen Stelle für Stelle.', tex: z.map(fmt).join(',\\quad '), schritte: [
        ordnen(sort, z),
        zs({ id: 'd', titel: 'Unterschied', frage: 'Wie groß ist der Unterschied zwischen der größten und der kleinsten Zahl?', felder: [{ label: '\\text{Unterschied} =', soll: sort[3] - sort[0] }], tipps: ['Größte minus kleinste Zahl.'], loesung: `\\(${fmt(sort[3])} - ${fmt(sort[0])} = ${fmt(sort[3] - sort[0])}\\)` }),
      ] });
    },
    schwer: () => {
      const d = [0, ...mischen([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4)];
      const auf = [...d].sort((a, b) => a - b), max = Number([...auf].reverse().join(''));
      const min = Number([auf[1], auf[0], ...auf.slice(2)].join(''));
      const karten = mischen(d);
      return folge({ text: `Du hast fünf Ziffernkärtchen: <b>${karten.join(', ')}</b>. Lege daraus fünfstellige Zahlen. Jedes Kärtchen wird genau einmal benutzt, vorne liegt nie die 0.`, schritte: [
        zs({ id: 'g', titel: 'Größte Zahl', frage: 'Welche ist die größte Zahl, die du legen kannst?', felder: [{ label: '\\text{größte Zahl} =', soll: max }], tipps: ['Die linke Stelle zählt am meisten. Welche Ziffer gehört dorthin?'], loesung: F(max) }),
        zs({ id: 'k', titel: 'Kleinste Zahl', frage: 'Welche ist die kleinste fünfstellige Zahl?', felder: [{ label: '\\text{kleinste Zahl} =', soll: min }], tipps: ['Kleine Ziffern nach links.', 'Die 0 darf nicht vorne stehen. Nimm vorne die kleinste andere Ziffer.'], falsch: [{ werte: [Number(auf.join(''))], hinweis: 'Mit der 0 vorne ist die Zahl nur vierstellig.' }], loesung: F(min) }),
        zs({ id: 'd', titel: 'Unterschied', frage: 'Berechne die größte Zahl minus die kleinste Zahl.', felder: [{ label: '\\text{Unterschied} =', soll: max - min }], tipps: ['Rechne schriftlich untereinander.'], loesung: `\\(${fmt(max)} - ${fmt(min)} = ${fmt(max - min)}\\)` }),
      ] });
    },
  },
  zahlwort: {
    leicht: () => {
      const n = zufall(2, 9) * 1000 + zufall(1, 9) * 100 + zufall(2, 9) * 10 + zufall(1, 9);
      const m = wahl([zufall(1, 9) * 1000 + zufall(1, 99), zufall(12, 98) * 100 + zufall(2, 19)]);
      return folge({ text: 'Zahlen in Worten und in Ziffern.', schritte: [wortZahl('a', m), wortWahl('b', n)] });
    },
    mittel: () => {
      const n = zufall(12, 909) * 1000 + wahl([zufall(1, 99), zufall(1, 9) * 100 + zufall(1, 9), zufall(1, 9) * 10]);
      let m; do { m = zufall(20, 999) * 1000 + zufall(100, 999); } while (m % 100000 < 1000);
      return folge({ text: 'Zahlen in Worten und in Ziffern.', schritte: [wortZahl('a', n), wortWahl('b', m)] });
    },
    schwer: () => {
      const mio = () => { let v; do { v = zufall(2, 999); } while (v % 100 === 1); return v; };
      const n = zufall(2, 9) * 1e9 + wahl([zufall(2, 99), mio()]) * 1e6 + wahl([zufall(1, 9) * 100, zufall(1, 99) * 1000, zufall(2, 999)]);
      const m = mio() * 1e6 + zufall(2, 99) * 1000 + wahl([0, zufall(1, 9)]);
      return folge({ text: 'Große Zahlen mit Millionen und Milliarden.', schritte: [wortZahl('a', n), wortWahl('b', m)] });
    },
  },
  zahlenstrahl: {
    leicht: () => {
      const n = wahl([zufall(2, 99) * 100, zufall(20, 990) * 10 + 9, zufall(2, 9) * 1000, zufall(12, 98) * 1000 - 1]);
      const s = wahl([1, 2, 5, 10]), a = zufall(1, 4), b = zufall(6, 9), start = zufall(2, 90) * 10 * s;
      return folge({ text: `Vorgänger, Nachfolger und Zahlenstrahl.${strahl(start, s, [0, 5, 10], [{ i: a, name: 'A' }, { i: b, name: 'B' }])}`, schritte: [
        zs({ id: 'v', titel: 'Vorgänger und Nachfolger', frage: `Nenne Vorgänger und Nachfolger von ${F(n)}.`, felder: [{ label: '\\text{Vorgänger} =', soll: n - 1 }, { label: '\\text{Nachfolger} =', soll: n + 1 }], tipps: ['Vorgänger: eins weniger. Nachfolger: eins mehr.'], loesung: `\\(${fmt(n - 1)}\\) und \\(${fmt(n + 1)}\\)` }),
        ablesen('a', 'A', start + a * s, start, s),
        ablesen('b', 'B', start + b * s, start, s),
      ] });
    },
    mittel: () => {
      const s = wahl([100, 200, 500, 1000, 2000]), start = zufall(0, 9) * 10 * s;
      const a = zufall(1, 4), b = zufall(6, 9);
      return folge({ text: `Lies die markierten Zahlen am Zahlenstrahl ab.${strahl(start, s, [0, 10], [{ i: a, name: 'A' }, { i: b, name: 'B' }])}`, schritte: [
        ablesen('a', 'A', start + a * s, start, s),
        ablesen('b', 'B', start + b * s, start, s),
        zs({ id: 'n', titel: 'Nachfolger', frage: 'Wie heißt der Nachfolger der Zahl \\(B\\)?', felder: [{ label: '\\text{Nachfolger} =', soll: start + b * s + 1 }], tipps: ['Der Nachfolger ist um 1 größer, nicht um einen Teilstrich.'], loesung: F(start + b * s + 1) }),
      ] });
    },
    schwer: () => {
      const s = wahl([25, 50, 250, 2500, 5000, 20000]), start = zufall(1, 30) * 4 * s;
      const [i, j] = wahl([[2, 7], [3, 7], [1, 6], [4, 9], [3, 8]]);
      const frei = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((k) => k !== i && k !== j);
      const a = wahl(frei.filter((k) => k < 5)), b = wahl(frei.filter((k) => k > a && (k - a) % 2 === 0));
      return folge({ text: `Nur zwei Teilstriche sind beschriftet.${strahl(start, s, [i, j], [{ i: a, name: 'A' }, { i: b, name: 'B' }])}`, schritte: [
        zs({ id: 's', titel: 'Ein Schritt', frage: 'Wie viel ist ein Schritt von Teilstrich zu Teilstrich wert?', felder: [{ label: '\\text{Schritt} =', soll: s }], tipps: ['Wie viele Schritte liegen zwischen den beiden beschrifteten Strichen?', 'Unterschied der Zahlen durch die Anzahl der Schritte.'], loesung: `\\((${fmt(start + j * s)} - ${fmt(start + i * s)}) : ${j - i} = ${fmt(s)}\\)` }),
        ablesen('a', 'A', start + a * s, start + i * s, s),
        zs({ id: 'm', titel: 'Mitte', frage: 'Welche Zahl liegt genau in der Mitte zwischen \\(A\\) und \\(B\\)?', felder: [{ label: '\\text{Mitte} =', soll: start + ((a + b) / 2) * s }], tipps: ['Die Mitte ist von \\(A\\) und \\(B\\) gleich viele Schritte entfernt.'], loesung: `\\(B = ${fmt(start + b * s)}\\). Die Mitte ist \\((${fmt(start + a * s)} + ${fmt(start + b * s)}) : 2 = ${fmt(start + ((a + b) / 2) * s)}\\).` }),
      ] });
    },
  },
  ueberschlag: {
    leicht: () => {
      const a = zufall(12, 87) * 100 + zufall(1, 99), b = zufall(12, 87) * 100 + zufall(1, 99);
      const u = rund(a, 1000) + rund(b, 1000);
      const [was, w1, w2] = wahl([['Ein Verein verkauft Lose', 'am Samstag', 'am Sonntag'], ['Ein Schwimmbad zählt Gäste', 'im Mai', 'im Juni'], ['Eine Bücherei zählt Ausleihen', 'im März', 'im April']]);
      return folge({ text: `${was}: ${tx(a)} ${w1} und ${tx(b)} ${w2}.`, schritte: [
        zs({ id: 'u', titel: 'Überschlag', frage: 'Runde beide Zahlen auf Tausender und addiere.', felder: [{ label: '≈', soll: u }], tipps: ['Erst jede Zahl runden, dann addieren.'], loesung: `\\(${fmt(rund(a, 1000))} + ${fmt(rund(b, 1000))} = ${fmt(u)}\\)` }),
        zs({ id: 's', titel: 'Genaue Summe', frage: 'Berechne die genaue Summe.', felder: [{ label: '\\text{Summe} =', soll: a + b }], tipps: ['Addiere schriftlich, Stelle unter Stelle.'], loesung: `\\(${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}\\)` }),
      ] });
    },
    mittel: () => {
      const a = zufall(2, 9) * 100000 + zufall(1, 99) * 1000, b = zufall(1, 9) * 100000 + zufall(1, 99) * 1000, c = zufall(10, 99) * 1000;
      const u = rund(a, 100000) + rund(b, 100000) + rund(c, 100000), s = a + b + c, mio = Math.round(s / 100000) / 10;
      const mioSchritt = zs({ id: 'm', titel: 'In Millionen', frage: 'Gib die genaue Summe in Millionen an. Runde auf eine Nachkommastelle.', felder: [{ label: '≈', soll: mio, nach: '\\text{ Mio.}' }], tipps: ['1 Million sind \\(1\\,000\\,000\\).', 'Teile durch eine Million und runde auf Zehntel.'], loesung: `\\(${fmt(s)} \\approx ${String(mio).replace('.', '{,}')}\\ \\text{Mio.}\\)` });
      const p = mioSchritt.pruefe;
      // gerundet, genauer oder exakt sind richtig
      mioSchritt.pruefe = (w, ctx) => {
        const v = Number(String(w.v0).trim().replace(',', '.'));
        return Math.abs(v - s / 1e6) <= 0.0051 ? { ok: true } : p(w, ctx);
      };
      return folge({ text: 'Drei Städte haben diese Einwohnerzahlen.', tex: `${fmt(a)},\\quad ${fmt(b)},\\quad ${fmt(c)}`, schritte: [
        zs({ id: 'u', titel: 'Überschlag', frage: 'Runde jede Zahl auf Hunderttausender und addiere.', felder: [{ label: '≈', soll: u }], tipps: ['Die Zehntausenderziffer entscheidet, ob du auf- oder abrundest.'], loesung: `\\(${fmt(rund(a, 100000))} + ${fmt(rund(b, 100000))} + ${fmt(rund(c, 100000))} = ${fmt(u)}\\)` }),
        zs({ id: 's', titel: 'Genaue Summe', frage: 'Berechne die genaue Gesamtzahl.', felder: [{ label: '\\text{Summe} =', soll: s }], tipps: ['Addiere schriftlich, Stelle unter Stelle.'], loesung: `\\(${fmt(s)}\\)` }),
        mioSchritt,
      ] });
    },
    schwer: () => {
      const anz = zufall(21, 48), preis = zufall(18, 32) * 10 + wahl([-2, -1, 8, 9]);
      const ro = rund(anz, 10) + (rund(anz, 10) < anz ? 10 : 0), pa = Math.ceil(preis / 100) * 100;
      const genau = anz * preis, u = ro * pa;
      const budget = Math.ceil((genau + zufall(200, 900)) / 500) * 500;
      const [wer, was] = wahl([['Eine Schule', 'Tablets'], ['Ein Sportverein', 'Rennräder'], ['Eine Musikschule', 'Keyboards']]);
      return folge({ text: `${wer} will ${anz} ${was} zu je ${preis} € kaufen. Zur Verfügung stehen ${tx(budget)} €.`, schritte: [
        zs({ id: 'u', titel: 'Überschlag nach oben', frage: 'Überschlage vorsichtig: Runde die Anzahl auf den nächsten vollen Zehner auf und den Preis auf den nächsten vollen Hunderter auf.', felder: [{ label: '≈', soll: u, nach: '\\text{ €}' }], tipps: ['Beide Faktoren aufrunden, dann malnehmen.'], loesung: `\\(${ro} \\cdot ${pa} = ${fmt(u)}\\) €` }),
        zs({ id: 'g', titel: 'Genau rechnen', frage: 'Wie viel kostet der Einkauf genau?', felder: [{ label: '\\text{Preis} =', soll: genau, nach: '\\text{ €}' }], tipps: [`Rechne \\(${preis} \\cdot ${anz}\\) schriftlich.`], loesung: `\\(${preis} \\cdot ${anz} = ${fmt(genau)}\\) €` }),
        zs({ id: 'r', titel: 'Rest', frage: 'Wie viel Geld bleibt übrig?', felder: [{ label: '\\text{Rest} =', soll: budget - genau, nach: '\\text{ €}' }], tipps: ['Budget minus Kosten.'], loesung: `\\(${fmt(budget)} - ${fmt(genau)} = ${fmt(budget - genau)}\\) €` }),
      ] });
    },
  },
};
function ordnen(sort, anzeige) {
  const opt = anzeige.map((v) => ({ id: String(v), text: F(v) }));
  return reihenSchritt({ id: 'o', titel: 'Ordnen', frage: 'Ordne die Zahlen von klein nach groß.', reihen: sort.map((v, i) => ({ label: i === 0 ? 'kleinste' : i === sort.length - 1 ? 'größte' : `${i + 1}.`, optionen: opt, soll: String(v) })), tipps: ['Vergleiche zuerst die Anzahl der Stellen, dann von links Ziffer für Ziffer.'], loesung: `\\(${sort.map(fmt).join(' < ')}\\)` });
}

export const arten = [
  { id: 'stellenwert', titel: 'Stellenwert und Runden' },
  { id: 'vergleichen', titel: 'Vergleichen und Ordnen' },
  { id: 'zahlwort', titel: 'Zahlwörter lesen und schreiben' },
  { id: 'zahlenstrahl', titel: 'Vorgänger, Nachfolger, Zahlenstrahl' },
  { id: 'ueberschlag', titel: 'Überschlag und Summe' },
];
export function neueAufgabe(stufe = 'mittel', art) {
  if (!ART[art]) art = wahl(arten).id;
  return (ART[art][stufe] || ART[art].mittel)();
}
