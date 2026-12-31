/* Kräftigere Farben: `kraeftig(X, blatt, alt, { satt, hell })` hebt Sättigung und Helligkeit aller bunten Farben eines Blatts, auf den Federn wie auf dem Körper.
   Grau, Schwarz und Weiß bleiben, wie sie sind: Je bunter eine Farbe ist, desto stärker wirkt es.
   `ohne(p)` nimmt Stellen am Körper aus, etwa ein beiges Gesicht, das sonst gelb wird. */
module.exports = function kraeftig(X, blatt, alt, { satt = 1.3, hell = 1.15, ohne } = {}) {
  const eine = c => { const a = X.F(c), l = a[0] * .3 + a[1] * .59 + a[2] * .11, hoch = Math.max(...a), bunt = hoch ? Math.min(1, (hoch - Math.min(...a)) / hoch * 1.6) : 0, h = 1 + (hell - 1) * bunt; return a.map(x => Math.min(1, Math.max(0, (l + (x - l) * (1 + (satt - 1) * bunt)) * h))); };
  const f = c => typeof c === "function" ? (...k) => f(c(...k)) : c === undefined || c === null ? c : eine(c);
  const o = r => { if (!r) return r; if (typeof r === "string" || typeof r === "function" || Array.isArray(r)) return f(r); const n = { ...r, c: f(r.c) }; for (const k of ["muster", "saum"]) if (r[k]) n[k] = [f(r[k][0]), ...r[k].slice(1)]; return n; };
  const farbe = blatt.farbe || alt.farbe, schwinge = blatt.schwinge || alt.schwinge;
  return { ...blatt, farbe(p) { const r = farbe.call(this, p); return ohne && ohne(p) ? r : o(r); }, schwinge(...k) { return o(schwinge.apply(this, k)); } };
};
