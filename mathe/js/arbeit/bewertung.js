// Bewertung der Klassenarbeit: Punkte je Teil, Prozent, Profile

import { pruefeLesarten } from '../core/lesarten.js';

const rund = (x) => Math.round(x * 2) / 2;
const fmtZahl = (v) => String(+(+v).toFixed(6)).replace('.', ',');

// Punkte für einen Teil; antwort = eingegebene Werte oder null
export function bewerteTeil(teil, antwort) {
  const s = teil.step;
  if (antwort == null) return { p: 0, voll: false };
  let r;
  try { r = pruefeLesarten(s, antwort, teil.ctx); } catch { return { p: 0, voll: false }; }
  if (r && r.ok) return { p: teil.p, voll: true };
  // Teilpunkte: nur bei mehreren Zahlenfeldern
  if (s.eingabe.art === 'felder' && Array.isArray(s._soll) && s._soll.length > 1) {
    const n = s._soll.length;
    const name = (i) => s.eingabe.felder[i]?.name ?? `v${i}`;
    let richtig = 0;
    s._soll.forEach((soll, i) => {
      const w = {};
      s._soll.forEach((x, j) => { w[name(j)] = fmtZahl(x); });
      if (antwort[name(i)] == null || antwort[name(i)] === '') return;
      w[name(i)] = antwort[name(i)];
      try { if (pruefeLesarten(s, w, teil.ctx).ok) richtig++; } catch { /* ignorieren */ }
    });
    return { p: rund((teil.p * richtig) / n), voll: false };
  }
  if (s.eingabe.art === 'reihen' && s._soll && typeof antwort === 'object') {
    const ks = Object.keys(s._soll);
    const richtig = ks.filter((k) => String(antwort[k]) === String(s._soll[k])).length;
    return { p: rund((teil.p * richtig) / ks.length), voll: false };
  }
  return { p: 0, voll: false };
}

// antworten: { "<aufgabeIndex>:<teilIndex>": Eingabe }
export function bewerte(arbeit, antworten) {
  const aufgaben = arbeit.aufgaben.map((a, i) => {
    const teile = a.teile.map((t, j) => ({ ...bewerteTeil(t, antworten[`${i}:${j}`]), max: t.p, afb: t.afb, thema: t.step.thema || t.thema || a.thema, ueb: t.step.ueb || null, antwort: antworten[`${i}:${j}`] ?? null }));
    return { id: a.id, typ: a.typ, thema: a.thema, trainer: a.trainer, quelle: a.quelle, teile, p: teile.reduce((s, t) => s + t.p, 0), max: a.pt };
  });
  const p = aufgaben.reduce((s, a) => s + a.p, 0), max = aufgaben.reduce((s, a) => s + a.max, 0);
  const afb = [0, 1, 2].map((k) => {
    const alle = aufgaben.flatMap((a) => a.teile.filter((t) => Math.min(3, Math.max(1, t.afb)) === k + 1));
    const m = alle.reduce((s, t) => s + t.max, 0);
    return { max: m, p: alle.reduce((s, t) => s + t.p, 0) };
  });
  return { p, max, prozent: max ? Math.round((100 * p) / max) : 0, aufgaben, afb };
}

export function empfehlungen(ergebnis) {
  // Abschlussprüfung: Übung je Teilaufgabe, die mit den meisten verlorenen Punkten zuerst
  const m = new Map();
  for (const t of ergebnis.aufgaben.flatMap((a) => a.teile)) if (t.ueb && t.p < t.max) m.set(t.ueb, (m.get(t.ueb) || 0) + t.max - t.p);
  if (m.size) return [...m].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([trainer]) => ({ trainer, stufe: 'mittel' }));
  const schwach = ergebnis.aufgaben.filter((a) => a.max && a.p / a.max < 0.5 && a.trainer);
  const gesehen = new Set();
  return schwach.filter((a) => (gesehen.has(a.trainer) ? false : gesehen.add(a.trainer)))
    .map((a) => ({ trainer: a.trainer, stufe: a.quelle?.stufe || 'mittel' }));
}
