// Eingaben der Schülerin mit der Lösung vergleichen

import { einlesen, auswerten, variablen } from './ausdruck.js';
import { merke } from './diagnose.js';

// Zahl-Eingabe (auch 1+√2, 3/4, -0,5, 2π) → { wert, baum } oder { fehler }
export function leseZahl(roh) {
  try {
    const baum = einlesen(roh);
    if (variablen(baum).size) return { fehler: 'Hier ist eine Zahl gesucht, keine Variable.' };
    const wert = auswerten(baum);
    if (!Number.isFinite(wert)) return { fehler: 'Das ergibt keine Zahl.' };
    return { wert, baum, gerundet: /[.,]\d{3,}/.test(roh) && !/√|sqrt|π|pi|\//.test(roh) };
  } catch (e) {
    return { fehler: e.message };
  }
}

export const gleicheZahl = (a, b, tol = 1e-9) => { const ok = Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)); if (!ok) merke({ art: 'zahl', a, b }); return ok; };

// Zwei Terme gleichwertig? (an vielen zufälligen Stellen auswerten)
export function gleichwertig(a, b, vars = ['x']) {
  try {
    const A = typeof a === 'string' ? einlesen(a) : a;
    const B = typeof b === 'string' ? einlesen(b) : b;
    let geprueft = 0;
    for (let i = 0; i < 40 && geprueft < 12; i++) {
      const werte = {};
      for (const v of vars) werte[v] = (Math.random() * 8 - 4) + (i % 3) * 0.37;
      const x = auswerten(A, werte), y = auswerten(B, werte);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      geprueft++;
      if (Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(y))) { merke({ art: 'term', a: A, b: B, vars }); return false; }
    }
    return geprueft >= 6;
  } catch {
    return false;
  }
}

// Lösungsmengen vergleichen; liefert eine verständliche Rückmeldung
export function vergleicheMengen(eingaben, loesungen) {
  const soll = loesungen.map((z) => z.wert);
  const ist = [];
  for (const e of eingaben) {
    const r = leseZahl(e);
    if (r.fehler) return { ok: false, hinweis: `„${e}“: ${r.fehler}` };
    ist.push(r);
  }
  const gerundetOk = (x, s) => Math.abs(x - s) < 0.006;
  const treffer = soll.map((s) => ist.findIndex((i) => gleicheZahl(i.wert, s) || (i.gerundet && gerundetOk(i.wert, s))));
  const gefunden = treffer.filter((t) => t >= 0).length;
  const zuviel = ist.filter((i) => !soll.some((s) => gleicheZahl(i.wert, s) || (i.gerundet && gerundetOk(i.wert, s))));
  const doppelt = ist.length !== new Set(ist.map((i) => i.wert.toFixed(9))).size;

  if (gefunden === soll.length && !zuviel.length && !doppelt) {
    const gerundet = ist.some((i) => i.gerundet && !soll.some((s) => gleicheZahl(i.wert, s)));
    return { ok: true, gerundet };
  }
  // typische Fehler
  if (!soll.length && ist.length) return { ok: false, hinweis: 'Diese Gleichung hat keine Lösung.' };
  if (zuviel.length && soll.some((s) => zuviel.some((z) => gleicheZahl(z.wert, -s)))) return { ok: false, hinweis: 'Prüfe das Vorzeichen.' };
  if (gefunden && gefunden < soll.length) return { ok: false, hinweis: `${gefunden} von ${soll.length} Lösungen stimmen – eine fehlt noch.` };
  if (doppelt) return { ok: false, hinweis: 'Eine Lösung steht doppelt da.' };
  if (zuviel.length && gefunden === soll.length) return { ok: false, hinweis: 'Mindestens eine Lösung ist zu viel.' };
  return { ok: false, hinweis: 'Das stimmt noch nicht.' };
}
