// Gemeinsame Bausteine für die Funktionsklassen-Trainer (Klasse 10)

import { einlesen, auswerten } from '../../core/ausdruck.js';
import { zahlWert, dezTex } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

export const z = (v, n = 3) => (Number.isInteger(v) ? String(v) : dezTex(v, n));
export const vz = (v) => (v < 0 ? ` - ${z(-v)}` : ` + ${z(v)}`);
export const fak = (a) => (a === 1 ? '' : a === -1 ? '-' : z(a));
export const fakMal = (a) => (a === 1 ? '' : a === -1 ? '-' : `${z(a)} \\cdot `);

// log_b(…), lg(…), ld(…) für den Term-Leser in ln-Schreibweise übersetzen
export function logLesbar(t) {
  return String(t)
    .replace(/log_?\{?(\d+(?:[.,]\d+)?)\}?\s*\(/gi, (_, b) => `(1/ln(${b.replace(',', '.')}))*ln(`)
    .replace(/log₂\s*\(|ld\s*\(/gi, '(1/ln(2))*ln(')
    .replace(/lg\s*\(/gi, 'log(');
}

// Term an vielen Stellen mit der Funktion vergleichen
export function termPasst(eingabe, f, xs) {
  let baum;
  try { baum = einlesen(logLesbar(eingabe)); } catch (e) { return { ok: false, hinweis: e.message }; }
  let n = 0;
  for (const x of xs) {
    const soll = f(x);
    if (!Number.isFinite(soll)) continue;
    let ist;
    try { ist = auswerten(baum, { x }); } catch { return { ok: false, hinweis: 'Im Term darf nur \\(x\\) als Variable vorkommen.' }; }
    if (!Number.isFinite(ist) || Math.abs(ist - soll) > 1e-6 * Math.max(1, Math.abs(soll))) { merke({ art: 'term', a: (w) => auswerten(baum, w), b: (w) => f(w.x), vars: ['x'], xs }); return { ok: false }; }
    n++;
  }
  return n >= 4 ? { ok: true } : { ok: false, hinweis: 'Der Term ist nicht lesbar.' };
}

export const stellen = (a, b, n = 24) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.37)) / n);

// Schritt: eine oder mehrere Zahlen
export function zahlSchritt({ id, titel, frage, felder, tipps = [], loesung, tol = 0.011, falsch = [] }) {
  return {
    id, titel, frage,
    eingabe: { art: 'felder', kompakt: felder.length > 2, felder: felder.map((f, i) => ({ name: `v${i}`, label: f.label, nach: f.nach || '', vorschau: f.vorschau ?? false })) },
    _soll: felder.map((f) => f.soll),
    pruefe: (w) => {
      const werte = felder.map((f, i) => zahlWert(w[`v${i}`]));
      if (werte.some((v) => !Number.isFinite(v))) return { ok: false, hinweis: 'Bitte Zahlen eingeben (z. B. 2,5 oder 3/4 oder 2π).' };
      // ganzzahlige Sollwerte (z. B. große Zahlen) müssen exakt stimmen, sonst greift die relative Toleranz
      const grenze = (f) => (Number.isInteger(f.soll) && tol === 0.011 && Math.abs(f.soll) >= 100 ? 1e-9 : tol + Math.abs(f.soll) * 1e-4);
      if (felder.every((f, i) => Math.abs(werte[i] - f.soll) <= grenze(f))) return { ok: true };
      for (const fa of falsch) if (fa.werte.every((v, i) => Math.abs(werte[i] - v) <= tol)) return { ok: false, hinweis: fa.hinweis };
      const i = felder.findIndex((f, j) => Math.abs(werte[j] - f.soll) > grenze(f));
      if (i >= 0) merke({ art: 'zahl', a: werte[i], b: felder[i].soll, wo: felder.length > 1 ? felder[i].label : '' });
      return { ok: false, hinweis: tipps[0] || 'Noch nicht richtig.' };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

export function auswahlSchritt({ id, titel, frage, optionen, soll, tipps = [], loesung, hinweise = {} }) {
  return {
    id, titel, frage, _soll: soll,
    eingabe: { art: 'auswahl', optionen },
    pruefe: (w) => (w === soll ? { ok: true, wert: w } : { ok: false, hinweis: hinweise[w] || tipps[0] || 'Noch nicht richtig.' }),
    tipps, loesung, loesungWert: soll, zusammenfassung: () => loesung,
  };
}

export function reihenSchritt({ id, titel, frage, reihen, tipps = [], loesung }) {
  return {
    id, titel, frage, _soll: Object.fromEntries(reihen.map((r, i) => [i, r.soll])),
    eingabe: { art: 'reihen', reihen: reihen.map((r) => ({ label: r.label, optionen: r.optionen })) },
    pruefe: (w) => {
      const falsch = reihen.findIndex((r, i) => w[i] !== r.soll);
      return falsch < 0 ? { ok: true, wert: w } : { ok: false, hinweis: reihen[falsch].hinweis || tipps[0] || 'Noch nicht alles richtig.' };
    },
    tipps, loesung, loesungWert: Object.fromEntries(reihen.map((r, i) => [i, r.soll])), zusammenfassung: () => loesung,
  };
}

export function termSchritt({ id, titel, frage, label = 'f(x) =', f, xs, tipps = [], loesung, falsch = [], plain = '', v = 'x' }) {
  const alsX = (t) => (v === 'x' ? t : String(t).replace(new RegExp(`(?<![a-zA-Z])${v}(?![a-zA-Z])`, 'g'), 'x'));
  return {
    id, titel, frage, _f: f, _xs: xs, _plain: plain,
    eingabe: { art: 'felder', felder: [{ name: 't', label, breit: true }] },
    pruefe: (w) => {
      const e = alsX(w.t);
      const r = termPasst(e, f, xs);
      if (r.ok) return r;
      for (const fa of falsch) if (termPasst(e, fa.f, xs).ok) return { ok: false, hinweis: fa.hinweis };
      return { ok: false, hinweis: r.hinweis || tipps[0] || 'Der Term passt noch nicht.' };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

// Aufgabe aus einer festen Folge von Schritten; grafikNach(id) liefert optional ein Grafik-Update
export function folge({ text, tex = null, grafik = null, schritte, grafikNach, balken }) {
  const fertig = [];
  return {
    text, tex, grafik, werte: { schritte }, ...(balken ? { balken } : {}),
    nachSchritt: grafikNach ? (sid) => grafikNach(sid) : undefined,
    naechster() {
      const s = schritte.find((x) => !fertig.includes(x.id));
      if (!s) return null;
      fertig.push(s.id);
      return s;
    },
  };
}

export const UNENDL = [
  { id: '+', text: '\\(+\\infty\\)' },
  { id: '-', text: '\\(-\\infty\\)' },
  { id: '0', text: '\\(0\\)' },
];
