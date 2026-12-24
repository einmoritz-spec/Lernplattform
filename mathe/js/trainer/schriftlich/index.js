// Trainer: Schriftlich rechnen – Überschlag, Ergebnis, Probe, Fehler finden, Lückenziffern

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Schriftlich rechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const r1 = (n) => { const l = 10 ** (String(n).length - 1); return Math.round(n / l) * l; };
const STELLE = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender'];
const ziffer = (n, i) => Math.floor(n / 10 ** i) % 10;

// Große Ergebnisse dürfen mit Lücken oder Tausenderpunkten eingegeben werden
const glatt = (v) => String(v).replace(/\\,/g, '').replace(/(?<![\d,])\d{1,3}(?:[ \u00a0\u2009\u202f.]\d{3})+(?!\d)/g, (m) => m.replace(/\D/g, ''));
const zs = (o) => {
  const s = zahlSchritt(o), p = s.pruefe;
  s.pruefe = (w, c) => p(Object.fromEntries(Object.entries(w).map(([k, v]) => [k, glatt(v)])), c);
  return s;
};
const zahl = (id, titel, frage, soll, tipps, loesung, label = '=', falsch = []) => zs({ id, titel, frage, felder: [{ label, soll }], tipps, loesung, falsch });

// Rechnung in Spalten: zeilen = [[Rechenzeichen, Ziffernfolge (Array)]], Strich vor der letzten Zeile
function spalten(zeilen) {
  const breite = Math.max(...zeilen.map(([, z]) => z.length));
  const zeile = ([op, z]) => [op, ...Array(breite - z.length).fill(''), ...z].join(' & ');
  return `\\begin{array}{c${'c'.repeat(breite)}} ${zeilen.slice(0, -1).map(zeile).join(' \\\\ ')} \\\\ \\hline ${zeile(zeilen.at(-1))} \\end{array}`;
}
const zif = (n) => String(n).split('');

// ---------- Addieren und Subtrahieren ----------
const probe = (a, b, e, plus) => zahl('p', 'Probe', plus ? `Probe mit der Umkehraufgabe: \\(${fmt(e)} - ${fmt(b)}\\)` : `Probe mit der Umkehraufgabe: \\(${fmt(e)} + ${fmt(b)}\\)`, a, ['Die Umkehraufgabe führt zur ersten Zahl zurück.'], `\\(${fmt(e)} ${plus ? '-' : '+'} ${fmt(b)} = ${fmt(a)}\\)`);
const ergebnis = (e, tipp, rechnung, titel = 'Ergebnis', frage = 'Berechne das genaue Ergebnis.', id = 'e') => zahl(id, titel, frage, e, tipp, `\\(${rechnung} = ${fmt(e)}\\)`);
const TIPP_PLUS = ['Schreibe stellenrichtig untereinander und addiere von rechts.', 'Ist eine Spaltensumme 10 oder größer, gibt es einen Übertrag.'];
const TIPP_MINUS = ['Schreibe stellenrichtig untereinander und subtrahiere von rechts.', 'Reicht die obere Ziffer nicht, entbündle aus der nächsten Stelle.'];

const ADD = {
  leicht: () => {
    const plus = Math.random() < 0.5;
    const e1 = zufall(5, 9), e2 = zufall(10 - e1, 9);
    let a = zufall(2, 4) * 100 + zufall(1, 4) * 10 + e1, b = zufall(1, 4) * 100 + zufall(1, 4) * 10 + e2;
    if (!plus) [a, b] = [a + b, b];
    const e = plus ? a + b : a - b, op = plus ? '+' : '-';
    return folge({ text: 'Rechne schriftlich.', tex: `${a} ${op} ${b}`, schritte: [
      ergebnis(e, plus ? TIPP_PLUS : TIPP_MINUS, `${a} ${op} ${b}`),
      probe(a, b, e, plus),
    ] });
  },
  mittel: () => {
    const plus = Math.random() < 0.5, a = zufall(3200, 8999), b = zufall(1200, plus ? 8999 : a - 900);
    const e = plus ? a + b : a - b, op = plus ? '+' : '-', u = plus ? r1(a) + r1(b) : r1(a) - r1(b);
    return folge({ text: 'Rechne schriftlich. Überschlage zuerst.', tex: `${fmt(a)} ${op} ${fmt(b)}`, schritte: [
      zahl('u', 'Überschlag', `Runde beide Zahlen auf Tausender und rechne.`, u, ['Bei den Hundertern 0 bis 4 abrunden, 5 bis 9 aufrunden.'], `\\(${fmt(r1(a))} ${op} ${fmt(r1(b))} = ${fmt(u)}\\)`, '≈'),
      ergebnis(e, plus ? TIPP_PLUS : TIPP_MINUS, `${fmt(a)} ${op} ${fmt(b)}`),
      probe(a, b, e, plus),
    ] });
  },
  schwer: () => {
    const a = zufall(2, 9) * 10000 + zufall(0, 9) * 10 + zufall(0, 4), b = zufall(1200, 9999), c = zufall(120, 999), d = zufall(1005, 4999);
    if (Math.random() < 0.5) {
      return folge({ text: 'Mehrere Zahlen schriftlich subtrahieren.', tex: `${fmt(a)} - ${fmt(b)} - ${c}`, schritte: [
        zahl('z', 'Abzüge zusammenfassen', 'Wie viel wird insgesamt abgezogen?', b + c, ['Addiere zuerst die beiden Zahlen, die abgezogen werden.'], `\\(${fmt(b)} + ${c} = ${fmt(b + c)}\\)`),
        ergebnis(a - b - c, TIPP_MINUS, `${fmt(a)} - ${fmt(b + c)}`),
      ] });
    }
    const soll = zufall(2, 4) * 10000;
    return folge({ text: 'Addiere schriftlich und ergänze.', tex: `${fmt(b)} + ${fmt(d)} + ${c}`, schritte: [
      ergebnis(b + d + c, TIPP_PLUS, `${fmt(b)} + ${fmt(d)} + ${c}`, 'Summe', 'Berechne die Summe.'),
      zahl('f', 'Ergänzen', `Wie viel fehlt von dieser Summe noch bis ${fmt(soll).replace(/\\,/g, ' ')}?`, soll - b - c - d, ['Ergänzen ist Subtrahieren: Ziel minus Summe.'], `\\(${fmt(soll)} - ${fmt(b + c + d)} = ${fmt(soll - b - c - d)}\\)`),
    ] });
  },
};

// ---------- Multiplizieren ----------
const ueber = (a, b) => zahl('u', 'Überschlag', `Runde beide Faktoren auf die erste Ziffer und rechne.`, r1(a) * r1(b), [`Aus \\(${a}\\) wird \\(${r1(a)}\\), aus \\(${b}\\) wird \\(${r1(b)}\\).`, 'Rechne ohne die Nullen am Ende und hänge sie dann an.'], `\\(${fmt(r1(a))} \\cdot ${r1(b)} = ${fmt(r1(a) * r1(b))}\\)`, '≈');
const MUL = {
  leicht: () => {
    const a = zufall(123, 489), b = zufall(3, 9);
    return folge({ text: 'Rechne schriftlich. Überschlage zuerst.', tex: `${a} \\cdot ${b}`, schritte: [
      zahl('u', 'Überschlag', `Runde \\(${a}\\) auf Hunderter und rechne.`, Math.round(a / 100) * 100 * b, ['Die Zehnerziffer entscheidet beim Runden.'], `\\(${Math.round(a / 100) * 100} \\cdot ${b} = ${fmt(Math.round(a / 100) * 100 * b)}\\)`, '≈'),
      ergebnis(a * b, ['Multipliziere jede Stelle mit der einstelligen Zahl, von rechts.', 'Vergiss die Überträge nicht.'], `${a} \\cdot ${b}`),
    ] });
  },
  mittel: () => {
    const a = zufall(120, 899), b = zufall(2, 8) * 10 + zufall(2, 9), z = b - (b % 10), t1 = a * z, t2 = a * (b % 10);
    return folge({ text: 'Rechne schriftlich. Überschlage zuerst.', tex: `${a} \\cdot ${b}`, schritte: [
      ueber(a, b),
      zs({ id: 't', titel: 'Teilprodukte', frage: `Berechne \\(${a} \\cdot ${z}\\) und \\(${a} \\cdot ${b % 10}\\).`, felder: [{ label: `${a} \\cdot ${z} =`, soll: t1 }, { label: `${a} \\cdot ${b % 10} =`, soll: t2 }], tipps: [`Zerlege \\(${b}\\) in \\(${z}\\) und \\(${b % 10}\\).`], loesung: `\\(${fmt(t1)}\\) und \\(${fmt(t2)}\\)` }),
      ergebnis(a * b, ['Addiere die beiden Teilprodukte.'], `${fmt(t1)} + ${fmt(t2)}`, 'Ergebnis', 'Wie groß ist das Produkt?'),
    ] });
  },
  schwer: () => {
    const a = zufall(123, 2489), h = zufall(2, 8), e = zufall(3, 9), b = h * 100 + e;
    return folge({ text: 'Achtung, im zweiten Faktor steht eine Null. Überschlage zuerst.', tex: `${fmt(a)} \\cdot ${b}`, schritte: [
      ueber(a, b),
      zs({ id: 't', titel: 'Teilprodukte', frage: `Berechne die Teilprodukte für die Hunderter und die Einer von \\(${b}\\).`, felder: [{ label: `${a} \\cdot ${h * 100} =`, soll: a * h * 100 }, { label: `${a} \\cdot ${e} =`, soll: a * e }], tipps: [`\\(${b} = ${h * 100} + ${e}\\).`, 'Beim Hunderter-Teilprodukt kommen zwei Nullen ans Ende.'], loesung: `\\(${fmt(a * h * 100)}\\) und \\(${fmt(a * e)}\\)` }),
      ergebnis(a * b, ['Addiere die Teilprodukte stellenrichtig.'], `${fmt(a * h * 100)} + ${fmt(a * e)}`, 'Ergebnis', 'Wie groß ist das Produkt?'),
    ] });
  },
};

// ---------- Dividieren ----------
const quotRest = (a, b, q, rest) => zs({ id: 'e', titel: 'Quotient und Rest', frage: `Berechne \\(${fmt(a)} : ${b}\\).`, felder: [{ label: '\\text{Quotient} =', soll: q }, { label: '\\text{Rest} =', soll: rest }], tipps: ['Arbeite von links: teilen, malnehmen, abziehen, nächste Ziffer herunterholen.', `Passt \\(${b}\\) nach dem Herunterholen nicht hinein, schreibe im Ergebnis eine 0.`], loesung: `\\(${fmt(a)} : ${b} = ${fmt(q)}\\) Rest \\(${rest}\\)` });
const divProbe = (a, b, q, rest) => zahl('p', 'Probe', rest ? `Probe: \\(${fmt(q)} \\cdot ${b} + ${rest}\\)` : `Probe: \\(${fmt(q)} \\cdot ${b}\\)`, a, [rest ? 'Quotient mal Teiler plus Rest ergibt die Ausgangszahl.' : 'Quotient mal Teiler ergibt die Ausgangszahl.'], `\\(${fmt(q)} \\cdot ${b}${rest ? ` + ${rest}` : ''} = ${fmt(a)}\\)`);
const divUeber = (b, q) => { const uq = r1(q); return zahl('u', 'Überschlag', `Überschlage mit passenden Zahlen: \\(${fmt(uq * b)} : ${b}\\)`, uq, [`Überlege: \\(${b} \\cdot\\) wie viel ergibt \\(${fmt(uq * b)}\\)?`], `\\(${fmt(uq * b)} : ${b} = ${fmt(uq)}\\)`, '≈'); };
const DIV = {
  leicht: () => {
    const b = zufall(3, 8), q = zufall(1, 4) * 100 + zufall(1, 9) * 10 + zufall(1, 9), a = q * b;
    return folge({ text: 'Dividiere schriftlich. Hier bleibt kein Rest.', tex: `${fmt(a)} : ${b}`, schritte: [
      divUeber(b, q),
      zahl('e', 'Quotient', 'Berechne das genaue Ergebnis.', q, ['Arbeite von links: teilen, malnehmen, abziehen, nächste Ziffer herunterholen.'], `\\(${fmt(a)} : ${b} = ${q}\\)`),
      divProbe(a, b, q, 0),
    ] });
  },
  mittel: () => {
    const b = wahl([4, 6, 7, 8, 9, 11, 12, 15, 25]), q = zufall(121, 899), rest = zufall(1, b - 1), a = q * b + rest;
    return folge({ text: 'Dividiere schriftlich. Es kann ein Rest bleiben.', tex: `${fmt(a)} : ${b}`, schritte: [
      divUeber(b, q), quotRest(a, b, q, rest), divProbe(a, b, q, rest),
    ] });
  },
  schwer: () => {
    const b = zufall(13, 48), q = wahl([zufall(1, 9) * 100 + zufall(1, 9), zufall(1, 4) * 1000 + zufall(1, 9) * 10 + zufall(0, 9)]), rest = zufall(1, b - 1), a = q * b + rest;
    const b2 = zufall(12, 36), q2 = zufall(105, 480);
    return folge({ text: 'Division mit zweistelligem Teiler.', tex: `${fmt(a)} : ${b}`, schritte: [
      quotRest(a, b, q, rest),
      zahl('r', 'Rückwärts', `Eine Zahl wird durch \\(${b2}\\) geteilt. Das Ergebnis ist \\(${q2}\\) mit dem <b>größtmöglichen</b> Rest. Wie heißt die Zahl?`, q2 * b2 + b2 - 1, ['Wie groß kann der Rest beim Teilen höchstens sein?', 'Zahl = Quotient mal Teiler plus Rest.'], `Größter Rest ist \\(${b2 - 1}\\): \\(${q2} \\cdot ${b2} + ${b2 - 1} = ${fmt(q2 * b2 + b2 - 1)}\\)`, '\\text{Zahl} =', [{ werte: [q2 * b2 + b2], hinweis: 'Ein Rest, der so groß ist wie der Teiler, passt noch einmal hinein.' }]),
    ] });
  },
};

// ---------- Fehler finden ----------
const FEHLER = {
  leicht: () => {
    let a, b, falsch, stelle;
    for (let n = 0; n < 200; n++) {
      a = zufall(1000, 5999); b = zufall(1000, 3999);
      const k = zufall(0, 2);
      if (ziffer(a, k) + ziffer(b, k) + (k && ziffer(a, k - 1) + ziffer(b, k - 1) >= 10 ? 1 : 0) < 10) continue;
      let c = 0, erg = 0;
      for (let i = 0; i < 4; i++) {
        const s = ziffer(a, i) + ziffer(b, i) + (i === k + 1 ? 0 : c);
        erg += (s % 10) * 10 ** i; c = s >= 10 ? 1 : 0;
      }
      erg += c * 10000; falsch = erg; stelle = k + 1;
      break;
    }
    return fehlerAufgabe(spalten([['', zif(a)], ['+', zif(b)], ['', zif(falsch)]]), [
      auswahlSchritt({ id: 's', titel: 'Fehler finden', frage: 'In welcher Spalte steht von rechts aus die erste falsche Ziffer?', optionen: STELLE.slice(0, 4).map((t, i) => ({ id: String(i), text: t })), soll: String(stelle), tipps: ['Rechne von rechts Spalte für Spalte nach.', 'Achte besonders auf die Überträge.'], loesung: `Bei den ${STELLE[stelle]}n wurde der Übertrag vergessen.` }),
      zahl('e', 'Richtig rechnen', 'Wie lautet das richtige Ergebnis?', a + b, ['Addiere noch einmal mit allen Überträgen.'], `\\(${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}\\)`),
    ]);
  },
  mittel: () => {
    const art = wahl(['tausch', 'borgen']);
    let a, b, falsch;
    for (let n = 0; n < 300; n++) {
      a = zufall(4000, 9899); b = zufall(1100, a - 1100);
      let erg = 0, borge = 0, klein = false;
      for (let i = 0; i < 4; i++) {
        const x = ziffer(a, i), y = ziffer(b, i);
        if (x < y + borge && y - x !== 5) klein = true;
        erg += (art === 'tausch' ? Math.abs(x - y) : (x - y + 10) % 10) * 10 ** i;
        borge = x - borge < y ? 1 : 0;
      }
      falsch = erg;
      if (klein && erg !== a - b && erg >= 1000 && [0, 1, 2].some((i) => ziffer(a, i) < ziffer(b, i))) break;
    }
    const WARUM = {
      tausch: 'Es wurde immer die kleinere Ziffer von der größeren abgezogen.',
      borgen: 'Es wurde entbündelt, aber die nächste Stelle nicht um 1 verringert.',
    };
    return fehlerAufgabe(spalten([['', zif(a)], ['-', zif(b)], ['', zif(falsch)]]), [
      auswahlSchritt({ id: 'a', titel: 'Fehler benennen', frage: 'Was wurde falsch gemacht?', optionen: mischen([WARUM.tausch, WARUM.borgen, 'Die Zahlen wurden addiert statt subtrahiert.']).map((t) => ({ id: t, text: t })), soll: WARUM[art], tipps: ['Rechne die Spalten nach, in denen oben die kleinere Ziffer steht.'], loesung: WARUM[art] }),
      zahl('e', 'Richtig rechnen', 'Wie lautet das richtige Ergebnis?', a - b, ['Entbündle, wenn die obere Ziffer nicht reicht.'], `\\(${fmt(a)} - ${fmt(b)} = ${fmt(a - b)}\\)`),
    ]);
  },
  schwer: () => {
    const art = wahl(['stelle', 'uebertrag']);
    const a = zufall(213, 897), z = zufall(2, 8), e = zufall(3, 9), b = 10 * z + e, t1 = a * z, t2 = a * e;
    const OPT = { stelle: 'Die Teilprodukte stehen nicht stellenrichtig untereinander.', uebertrag: 'Beim Addieren der Teilprodukte wurde ein Übertrag vergessen.' };
    let falsch = t1 * 10 + t2, typ = art;
    const ohne = () => { let erg = 0, c = 0, weg = false; for (let i = 0; i < 6; i++) { const s = ziffer(t1 * 10, i) + ziffer(t2, i) + c; erg += (s % 10) * 10 ** i; c = s >= 10 ? 1 : 0; if (c && !weg) { c = 0; weg = true; } } return weg ? erg : null; };
    if (typ === 'uebertrag') { const x = ohne(); if (x === null) typ = 'stelle'; else falsch = x; }
    if (typ === 'stelle') falsch = t1 + t2;
    const tex = `\\begin{array}{r} ${a} \\cdot ${b} \\\\ \\hline ${t1}${typ === 'stelle' ? '' : '\\phantom{0}'} \\\\ ${t2} \\\\ \\hline ${falsch} \\end{array}`;
    return fehlerAufgabe(tex, [
      auswahlSchritt({ id: 'a', titel: 'Fehler benennen', frage: 'Was wurde falsch gemacht?', optionen: mischen([OPT.stelle, OPT.uebertrag, 'Die beiden Teilprodukte sind falsch ausgerechnet.']).map((t) => ({ id: t, text: t })), soll: OPT[typ], tipps: [`Prüfe zuerst \\(${a} \\cdot ${z}\\) und \\(${a} \\cdot ${e}\\), dann die Addition.`, `Das erste Teilprodukt gehört zu den Zehnern von \\(${b}\\).`], loesung: OPT[typ] }),
      zahl('e', 'Richtig rechnen', 'Wie lautet das richtige Produkt?', a * b, ['Das Teilprodukt der Zehner rückt eine Stelle nach links.'], `\\(${fmt(t1 * 10)} + ${fmt(t2)} = ${fmt(a * b)}\\)`),
    ]);
  },
};
const fehlerAufgabe = (tex, schritte) => folge({ text: `${wahl(['Kim', 'Jonas', 'Aylin', 'Mats', 'Lea', 'Deniz'])} hat schriftlich gerechnet. Dabei ist ein Fehler passiert.`, tex, schritte });

// ---------- Lückenziffern ----------
// zeilen: Ziffernfolgen; luecken: [zeile, stelle von rechts]. Eindeutig, wenn genau eine Belegung die Rechnung erfüllt
function eindeutig(werte, luecken, stimmt) {
  let treffer = 0;
  for (let k = 0; k < 10 ** luecken.length && treffer < 2; k++) {
    const w = [...werte];
    let ok = true;
    luecken.forEach(([r, i], j) => {
      const d = ziffer(k, j);
      if (d === 0 && i === String(werte[r]).length - 1) ok = false;
      w[r] += (d - ziffer(werte[r], i)) * 10 ** i;
    });
    if (ok && stimmt(w)) treffer++;
  }
  return treffer === 1;
}
function lueckenAufgabe(werte, ops, luecken, stimmt) {
  const sort = [...luecken].sort((p, q) => p[1] - q[1] || p[0] - q[0]);
  const name = ['A', 'B', 'C'];
  const zeilen = werte.map((v, r) => [ops[r], zif(v).map((z, idx, l) => {
    const j = sort.findIndex(([zr, i]) => zr === r && i === l.length - 1 - idx);
    return j < 0 ? z : `\\boxed{${name[j]}}`;
  })]);
  const tipps = ops[1] === '+' ? ['Beginne rechts bei den Einern und arbeite dich Spalte für Spalte vor.', 'Merke dir bei jeder Spalte, ob ein Übertrag entsteht.']
    : ops[1] === '-' ? ['Die Umkehraufgabe hilft: Ergebnis plus untere Zahl ergibt die obere Zahl.', 'Rechne von rechts und achte auf Überträge.']
      : ['Beginne bei den Einern: Welche Ziffer passt zum Einmaleins?', 'Rechne Stelle für Stelle und merke dir den Übertrag.'];
  const rechnung = `${fmt(werte[0])} ${ops[1] === '\\cdot' ? '\\cdot' : ops[1]} ${fmt(werte[1])} = ${fmt(werte[2])}`;
  return folge({ text: 'Welche Ziffern fehlen? Jeder Buchstabe steht für genau eine Ziffer.', tex: spalten(zeilen), schritte: sort.map(([r, i], j) => zahl(`l${j}`, `Ziffer ${name[j]}`, `Welche Ziffer gehört für \\(${name[j]}\\)?`, ziffer(werte[r], i), tipps, j === sort.length - 1 ? `\\(${name[j]} = ${ziffer(werte[r], i)}\\). Die Rechnung heißt \\(${rechnung}\\).` : `\\(${name[j]} = ${ziffer(werte[r], i)}\\)`, `${name[j]} =`)) });
}
function luecken(anzahl, erzeuge) {
  for (let n = 0; n < 300; n++) {
    const { werte, ops, stimmt, breite, moeglich = [0, 1, 2] } = erzeuge();
    const stellen = mischen([...Array(breite).keys()]).slice(0, anzahl);
    const l = stellen.map((i, j) => [moeglich[j % moeglich.length], i]).filter(([r, i]) => i < String(werte[r]).length);
    if (l.length === anzahl && eindeutig(werte, l, stimmt)) return lueckenAufgabe(werte, ops, l, stimmt);
  }
  return lueckenAufgabe([342, 215, 557], ['', '+', ''], [[0, 0], [2, 1]], (w) => w[0] + w[1] === w[2]);
}
const LUECKEN = {
  leicht: () => luecken(2, () => {
    const a = zufall(2, 6) * 100 + zufall(1, 6) * 10 + zufall(1, 6), b = zufall(1, 3) * 100 + zufall(1, 3) * 10 + zufall(1, 3);
    return { werte: [a, b, a + b], ops: ['', '+', ''], breite: 3, moeglich: mischen([0, 1, 2]), stimmt: (w) => w[0] + w[1] === w[2] };
  }),
  mittel: () => luecken(3, () => {
    const a = zufall(3000, 8999), minus = Math.random() < 0.5, b = zufall(1100, minus ? a - 1100 : 8999);
    return { werte: [a, b, minus ? a - b : a + b], ops: ['', minus ? '-' : '+', ''], breite: 4, moeglich: mischen([0, 1, 2]), stimmt: (w) => (minus ? w[0] - w[1] : w[0] + w[1]) === w[2] };
  }),
  schwer: () => luecken(3, () => {
    const a = zufall(234, 987), d = zufall(3, 9);
    return { werte: [a, d, a * d], ops: ['', '\\cdot', ''], breite: 3, moeglich: mischen([0, 2, 2]), stimmt: (w) => w[0] * w[1] === w[2] };
  }),
};

const ART = { addieren: ADD, multiplizieren: MUL, dividieren: DIV, fehler: FEHLER, luecken: LUECKEN };
export const arten = [
  { id: 'addieren', titel: 'Addieren und Subtrahieren' },
  { id: 'multiplizieren', titel: 'Multiplizieren' },
  { id: 'dividieren', titel: 'Dividieren' },
  { id: 'fehler', titel: 'Fehler finden' },
  { id: 'luecken', titel: 'Lückenziffern' },
];
export function neueAufgabe(stufe = 'mittel', art) {
  if (!ART[art]) art = wahl(arten).id;
  return (ART[art][stufe] || ART[art].mittel)();
}
