// Geführtes Lösen quadratischer Gleichungen mit der pq-Formel: Normalform → p, q → Diskriminante → Lösungen

import { einlesen, alsPoly, wertZahl, echteVariablen, setzeDezimal } from '../../core/symbolik.js';
import { Bruch } from '../../core/bruch.js';

const fast = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const zahl = (t) => { setzeDezimal(/\d[.,]\d/.test(t)); const w = wertZahl(einlesen(t), {}); if (!Number.isFinite(w)) throw new Error('keine Zahl'); return w; };

export const PQ_STUFEN = [
  { id: 'nf', titel: 'Normalform' },
  { id: 'pq', titel: 'p und q' },
  { id: 'd', titel: 'Diskriminante' },
  { id: 'l', titel: 'Lösungen' },
];

export function pqInfo(aufgabe) {
  try {
    const A = einlesen(aufgabe);
    if (A.t !== 'gl' || A.rel) return null;
    const vs = echteVariablen(A);
    if (vs.length !== 1) return null;
    const Lp = alsPoly(A.l), Rp = alsPoly(A.r);
    if (!Lp || !Rp) return null;
    const d = Lp.sub(Rp), v = vs[0];
    if (d.grad(v) !== 2) return null;
    const a = d.koef(v, 2), b = d.koef(v, 1), c = d.koef(v, 0);
    const p = b.div(a), q = c.div(a), h = p.div(new Bruch(2));
    const D = h.mul(h).sub(q);
    return { v, a, b, c, p, q, h, D, schonNormal: Rp.null && a.eq(1) };
  } catch { return null; }
}

const klein = (b) => b.tex();
const mitVz = (b) => (b.vz < 0 ? `(${b.tex()})` : b.tex());

// Erklärzeile zu einer abgeschlossenen Stufe (Formel mit eingesetzten Werten)
export function pqZeile(stufe, info) {
  const { v, p, q, h, D } = info;
  if (stufe === 0) return `${v}^2 ${p.vz < 0 ? '-' : '+'} ${p.abs().eq(1) ? '' : p.abs().tex()}${v} ${q.vz < 0 ? '-' : '+'} ${q.abs().tex()} = 0`;
  if (stufe === 1) return `p = ${klein(p)}\\qquad q = ${klein(q)}`;
  if (stufe === 2) return `D = \\left(\\tfrac{p}{2}\\right)^2 - q = \\left(${klein(h)}\\right)^2 - ${mitVz(q)} = ${klein(D)}`;
  return '';
}

export function pqFrage(stufe, info) {
  const { v } = info;
  if (stufe === 0) return `Bringe die Gleichung auf die Normalform \\(${v}^2 + p${v} + q = 0\\): rechts null, vor \\(${v}^2\\) keine Zahl.`;
  if (stufe === 1) return 'Lies \\(p\\) (Zahl vor dem \\(x\\), mit Vorzeichen) und \\(q\\) (die Zahl ohne \\(x\\)) ab.';
  if (stufe === 2) return 'Berechne den Ausdruck unter der Wurzel: \\(D = \\left(\\tfrac{p}{2}\\right)^2 - q\\).';
  return info.D.vz < 0 ? 'Was sagt \\(D\\)? Schreibe die Lösung auf.' : 'Schreibe die Lösungen auf, z. B. \\(x = 2;\\ x = 3\\). Formel: \\(x = -\\tfrac{p}{2} \\pm \\sqrt{D}\\).';
}

export function pqTipp(stufe, info, n) {
  const { v, a, p, q, D } = info;
  if (stufe === 0) {
    if (info.schonNormal) return 'Die Gleichung ist schon in Normalform – schreibe sie einfach ab.';
    return n === 1 ? (a.eq(1) ? 'Bringe alles auf die linke Seite, sodass rechts \\(0\\) steht.' : `Teile die ganze Gleichung durch die Zahl vor \\(${v}^2\\) (hier \\(${a.tex()}\\)) und bringe alles auf eine Seite.`) : `Es muss herauskommen: \\(${pqZeile(0, info)}\\).`;
  }
  if (stufe === 1) return n === 1 ? '\\(p\\) steht vor dem \\(x\\), \\(q\\) ist die Zahl allein. Das Vorzeichen gehört mit dazu!' : `\\(p = ${klein(p)}\\) und \\(q = ${klein(q)}\\).`;
  if (stufe === 2) return n === 1 ? 'Erst \\(p\\) halbieren, dann quadrieren, dann \\(q\\) abziehen.' : `\\(\\tfrac{p}{2} = ${klein(info.h)}\\), im Quadrat \\(${klein(info.h.mul(info.h))}\\), minus \\(${mitVz(q)}\\) ergibt \\(${klein(D)}\\).`;
  if (D.vz < 0) return 'Eine Wurzel aus einer negativen Zahl gibt es nicht. Also …?';
  if (D.null) return 'Bei \\(D = 0\\) fällt das \\(\\pm\\) weg: nur eine Lösung \\(x = -\\tfrac{p}{2}\\).';
  return n === 1 ? `Zuerst \\(-\\tfrac{p}{2} = ${klein(info.h.neg())}\\), dann \\(\\sqrt{D}\\) addieren und subtrahieren.` : `Rechne \\(${klein(info.h.neg())} + \\sqrt{${klein(D)}}\\) und \\(${klein(info.h.neg())} - \\sqrt{${klein(D)}}\\) aus.`;
}

// Eingabe prüfen.  werte: { nf, p, q, d, l }  → { ok, meldung }
export function pqPruefe(stufe, werte, info, aufgabe, opt, endeEingabe) {
  const { v, a, p, q, D } = info;
  try {
    if (stufe === 0) {
      const t = (werte.nf || '').trim();
      if (!t) return { ok: false, meldung: 'Bitte die Normalform eingeben.' };
      const B = einlesen(t);
      if (B.t !== 'gl' || B.rel) return { ok: false, meldung: 'Schreibe eine Gleichung, z. B. x^2 - 5x + 6 = 0.' };
      const Ln = alsPoly(B.l), Rn = alsPoly(B.r);
      if (!Ln || !Rn) return { ok: false, meldung: 'Das kann ich nicht prüfen.' };
      if (echteVariablen(B).some((x) => x !== v)) return { ok: false, meldung: `Bleib bei \\(${v}\\).` };
      const diff = Ln.sub(Rn);
      if (diff.grad(v) !== 2) return { ok: false, meldung: `Es muss eine Gleichung mit \\(${v}^2\\) bleiben.` };
      if (!Rn.null) {
        const echtNull = Rn.konstant && Rn.wert.null;
        if (!echtNull) return { ok: false, meldung: 'Rechts muss \\(0\\) stehen – bringe alle Glieder auf die linke Seite.' };
      }
      const a2 = diff.koef(v, 2);
      if (!a2.eq(1)) return { ok: false, meldung: `Vor \\(${v}^2\\) darf keine Zahl außer 1 stehen. Teile die ganze Gleichung durch \\(${a2.tex()}\\).` };
      const b2 = diff.koef(v, 1), c2 = diff.koef(v, 0);
      if (!b2.eq(p) || !c2.eq(q)) {
        let m = 'Das ist nicht gleichwertig zur Ausgangsgleichung – prüfe jeden Summanden.';
        if (!a.eq(1) && (b2.eq(info.b) || c2.eq(info.c))) m = `Beim Teilen durch \\(${a.tex()}\\) muss <b>jeder</b> Summand geteilt werden – auch die Zahl ohne \\(${v}\\) und den Teil mit \\(${v}\\).`;
        else if (b2.eq(p) && c2.eq(q.neg())) m = 'Die Zahl ohne \\(x\\) hat das falsche Vorzeichen. Beim Rüberbringen auf die andere Seite dreht sich das Vorzeichen.';
        else if (b2.eq(p.neg()) && c2.eq(q)) m = 'Das Vorzeichen vor dem \\(x\\)-Glied stimmt nicht.';
        else if (b2.eq(p)) m = 'Das \\(x\\)-Glied stimmt, aber die Zahl ohne \\(x\\) nicht: Bringe die Zahl von der rechten Seite mit umgekehrtem Vorzeichen nach links und teile dann alles durch die Zahl vor \\(x^2\\).';
        return { ok: false, meldung: m };
      }
      return { ok: true, meldung: 'Normalform stimmt.' };
    }
    if (stufe === 1) {
      if (!werte.p?.trim() || !werte.q?.trim()) return { ok: false, meldung: 'Gib \\(p\\) und \\(q\\) ein.' };
      const [ps, qs] = [zahl(werte.p), zahl(werte.q)];
      if (fast(ps, p.wert) && fast(qs, q.wert)) return { ok: true, meldung: 'p und q stimmen.' };
      if (fast(ps, -p.wert) && fast(qs, q.wert) && !p.null) return { ok: false, meldung: '\\(p\\) hat das falsche Vorzeichen. Das Vorzeichen gehört zur Zahl vor dem \\(x\\).' };
      if (fast(ps, p.wert) && fast(qs, -q.wert) && !q.null) return { ok: false, meldung: '\\(q\\) hat das falsche Vorzeichen.' };
      if (fast(ps, q.wert) && fast(qs, p.wert)) return { ok: false, meldung: 'Die beiden sind vertauscht: \\(p\\) steht vor dem \\(x\\), \\(q\\) steht allein.' };
      return { ok: false, meldung: fast(ps, p.wert) ? '\\(q\\) stimmt noch nicht – das ist die Zahl ohne \\(x\\) in der Normalform.' : '\\(p\\) stimmt noch nicht – das ist die Zahl vor dem \\(x\\) in der Normalform.' };
    }
    if (stufe === 2) {
      if (!werte.d?.trim()) return { ok: false, meldung: 'Gib die Diskriminante ein.' };
      const d = zahl(werte.d);
      if (fast(d, D.wert)) return { ok: true, meldung: D.vz < 0 ? '\\(D\\) ist negativ – es gibt keine Lösung.' : D.null ? '\\(D = 0\\): genau eine Lösung.' : '\\(D\\) stimmt.' };
      const hinweis = fast(d, p.wert * p.wert / 2 - q.wert) || fast(d, p.wert * p.wert - q.wert) ? ' Du musst \\(p\\) erst halbieren und dann quadrieren.' : fast(d, info.h.wert * info.h.wert + q.wert) ? ' Von \\((\\tfrac{p}{2})^2\\) wird \\(q\\) <b>abgezogen</b> – achte auf das Vorzeichen von \\(q\\).' : fast(d, info.h.wert * 2 - q.wert) ? ' Quadrieren, nicht verdoppeln: \\((\\tfrac{p}{2})^2\\).' : '';
      return { ok: false, meldung: `Das ist nicht ganz richtig.${hinweis}` };
    }
    // Lösungen
    const t = (werte.l || '').trim();
    if (!t) return { ok: false, meldung: 'Gib die Lösungen ein.' };
    const r = endeEingabe(t);
    if (r.ok && r.fertig) return { ok: true, fertig: true, meldung: D.vz < 0 ? 'Geschafft – keine Lösung!' : 'Geschafft – alle Lösungen stimmen!' };
    if (r.ok) return { ok: false, meldung: 'Schreibe die Lösungen als \\(x = \\dots\\) auf, z. B. \\(x = 2;\\ x = 3\\).' };
    if (D.vz > 0 && /;|oder/.test(t) === false) return { ok: false, meldung: 'Mit \\(D > 0\\) gibt es zwei Lösungen (das \\(\\pm\\)). Trenne sie mit „;“.' };
    return { ok: false, meldung: r.meldung || 'Die Lösungen stimmen noch nicht.' };
  } catch (e) { return { ok: false, meldung: e.message === 'keine Zahl' ? 'Bitte eine Zahl eingeben (z. B. -3 oder 1/2).' : (e.message || 'Das kann ich nicht prüfen.') }; }
}

// Richtige Eingaben (für „Zeigen“)
const plain = (b) => (b.ganz ? String(b.z) : `${b.z}/${b.n}`);
export function pqLoesungWerte(stufe, info, endeText) {
  const { v, p, q, D } = info;
  if (stufe === 0) return { nf: `${v}^2 + (${plain(p)})${v} + (${plain(q)}) = 0` };
  if (stufe === 1) return { p: plain(p), q: plain(q) };
  if (stufe === 2) return { d: plain(D) };
  return { l: endeText };
}
