// Übungszeit für „Mit Lehrer verbinden“ (Mathe, Englisch): zählt nur, solange die Seite sichtbar ist und bedient wird
// (Pausen zählen höchstens zwei Minuten). uebungszeit() → Millisekunden seit dem Öffnen
let aktiv = 0, letzte = Date.now();
export function uebungszeit() {
  const n = Date.now(); if (typeof document === 'undefined' || document.visibilityState === 'visible') aktiv += Math.min(n - letzte, 12e4);
  letzte = n; return aktiv;
}
if (typeof document !== 'undefined') {
  for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, uebungszeit, { passive: true, capture: true });
  document.addEventListener('visibilitychange', () => { const n = Date.now(); if (document.visibilityState !== 'visible') aktiv += Math.min(n - letzte, 12e4); letzte = n; });
}
