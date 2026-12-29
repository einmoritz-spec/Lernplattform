// pH-Werte bei 25 °C, ohne Aktivitäten. Löst die Ladungsbilanz genau (Halbierung), damit auch verdünnte Lösungen stimmen.
export const KW = 1e-14;
/** Titration: vs ml Säure mit cs, dazu vb ml Natronlauge mit cb. pks = null: sehr starke Säure */
export function phTitration({ cs, vs, cb, vb, pks = null }) {
  const v = vs + vb, na = (cb * vb) / v, a = (cs * vs) / v, ks = pks == null ? null : 10 ** -pks;
  const f = (h) => h + na - KW / h - (ks == null ? a : (a * ks) / (ks + h));
  let lo = -1, hi = 15;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(10 ** -m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
