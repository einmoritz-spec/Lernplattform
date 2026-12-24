// Antworten so prüfen, wie Schülerinnen und Schüler sie schreiben:
// „x = 5“, „5 cm“, „5 €“, „50 %“, „12.000“. Zuerst zählt die Eingabe, wie sie dasteht. Erst wenn sie
// nicht stimmt, wird eine andere Lesart versucht. Eine falsche Einheit wird nie stillschweigend weggelassen.

const EINHEITEN = ['mm', 'cm', 'dm', 'm', 'km', 'ha', 'a', 'mg', 'g', 'kg', 't', 'ml', 'cl', 'dl', 'l', 'hl', 's', 'min', 'h', 'd', 'ct', '€', 'euro', 'cent', '%', '‰', '°', 'grad', 'le', 'fe', 've', 'km/h', 'm/s', 'stunden', 'stunde', 'minuten', 'tage', 'jahre', 'sekunden', 'liter', 'meter', 'gramm'];
const GLEICH = { euro: '€', cent: 'ct', grad: '°', stunden: 'h', stunde: 'h', minuten: 'min', tage: 'd', sekunden: 's', liter: 'l', meter: 'm', gramm: 'g', jahre: 'jahre' };
const einheit = (roh) => {
  const t = String(roh || '')
    .replace(/\\(?:text|mathrm|mathsf|textrm)\s*\{([^{}]*)\}/g, '$1').replace(/\\(?:,|;|:|!|quad|left|right)/g, '')
    .replace(/\^\{?\s*\\circ\s*\}?/g, '°').replace(/\\%/g, '%').replace(/\\euro/g, '€')
    .replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³').replace(/[\s~{}.]/g, '').toLowerCase();
  return GLEICH[t] || t;
};
const istEinheit = (t) => { const e = einheit(t).replace(/[²³]$/, ''); return EINHEITEN.includes(e); };

const VORN = /^\s*(?:[a-zA-Zα-ω][\w₀-₉']{0,2}(?:\([a-z]\))?)?\s*[=≈]\s*(?=\S)/;
const HINTEN = /^(.*[\d)½¼¾])\s*([a-zA-Z€%‰°/]+(?:\^?[23²³])?)\s*$/;
// Genau eine Dreiergruppe: „12.000“ kann 12 oder 12 000 sein. „0.125“ ist immer eine Kommazahl.
const GRUPPE = /(^|[^\d.,])([1-9]\d{0,2})\.(\d{3})(?![\d.,])/g;

// Andere Lesart eines Feldes: { text } oder { hinweis }, null = keine andere
export function andereLesart(roh, nach) {
  let t = String(roh ?? '');
  const alt = t;
  t = t.replace(VORN, '');
  const m = HINTEN.exec(t);
  if (m && istEinheit(m[2])) {
    const soll = einheit(nach), ist = einheit(m[2]);
    if (soll && soll === ist) t = m[1];
    else if (soll && istEinheit(soll)) return { hinweis: `Achte auf die Einheit: Gesucht ist das Ergebnis in ${soll}.` };
    else return { hinweis: 'Gib nur die Zahl ohne Einheit ein. Prüfe, ob sie zur gefragten Einheit passt.', nurZahl: true };
  }
  t = t.replace(GRUPPE, '$1$2$3');
  return t === alt ? null : { text: t };
}

// Schritt prüfen; antwort in der Form der jeweiligen Eingabe (felder, menge, punkte, tabelle, vektoren)
export function pruefeLesarten(s, antwort, ctx) {
  const r = s.pruefe(antwort, ctx);
  if (r.ok || !antwort || typeof antwort !== 'object') return r;
  const e = s.eingabe, nach = {};
  if (e?.art === 'felder') e.felder.forEach((f) => { nach[f.name] = f.nach; });
  else if (!['menge', 'punkte', 'tabelle', 'vektoren'].includes(e?.art)) return r;
  let anders = false, hinweis = null;
  const geh = (x, name) => {
    if (typeof x === 'string') {
      const a = andereLesart(x, nach[name]);
      // Bei Termen ist „5t“ keine Einheit: Der Hinweis gilt nur, wenn die Prüfung selbst eine Zahl verlangt
      if (a?.hinweis) { if (!a.nurZahl || /Zahl/.test(r.hinweis || '')) hinweis ||= a.hinweis; return x; }
      if (a) { anders = true; return a.text; }
      return x;
    }
    if (Array.isArray(x)) return x.map((y) => geh(y, name));
    if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, geh(v, k)]));
    return x;
  };
  const neu = geh(antwort, null);
  if (hinweis) return { ...r, ok: false, hinweis };
  if (!anders) return r;
  const r2 = s.pruefe(neu, ctx);
  return r2.ok ? r2 : r;
}
