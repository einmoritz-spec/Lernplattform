// Reproduzierbarer Zufall: Aufgaben mit demselben Samen sehen immer gleich aus.
// Während fn läuft, liefert Math.random die Folge zum Samen.

export function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const neuerSamen = () => Math.floor(Math.random() * 2 ** 31);

export function mitSamen(samen, fn) {
  const alt = Math.random;
  Math.random = mulberry32(samen);
  try { return fn(); } finally { Math.random = alt; }
}

const streu = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

// Aufgabe erzeugen und spätere Schritte ebenfalls an den Samen binden
export function aufgabeMitSamen(erzeuge, samen) {
  const a = mitSamen(samen, erzeuge);
  const n = a.naechster, ns = a.nachSchritt;
  a.naechster = (ctx) => mitSamen((samen ^ streu(`n${ctx.nr ?? 0}:${Object.keys(ctx.antworten || {}).length}`)) >>> 0, () => n.call(a, ctx));
  if (ns) a.nachSchritt = (sid, ctx) => mitSamen((samen ^ streu(`s${sid}`)) >>> 0, () => ns.call(a, sid, ctx));
  return a;
}
