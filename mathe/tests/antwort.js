// Musterantwort zu einem Schritt, passend zur Eingabeart (gemeinsam für die Tests)
export const zahlText = (v) => {
  v = +v;
  if (Math.abs(v) >= 1e-3 && Math.abs(v - +v.toFixed(6)) < 1e-12) return String(+v.toFixed(6)).replace('.', ',');
  for (let d = 1; d <= 5000; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9 && Math.round(v * d)) return `${Math.round(v * d)}/${d}`;
  return (Math.abs(v) < 0.01 && v !== 0 ? v.toFixed(12).replace(/0+$/, '') : String(+v.toFixed(6))).replace('.', ',');
};
const felder = (e, werte) => Object.fromEntries(e.felder.map((f, i) => [f.name, typeof werte[i] === 'number' ? zahlText(werte[i]) : String(werte[i])]));

export function musterAntwort(s, a, ctx = { antworten: {} }) {
  const e = s.eingabe, teil = a?.werte?.teile?.find?.((t) => t.eingabe === e);
  if (s._antwort !== undefined) return s._antwort;
  if (e.art === 'felder') {
    if (s._term || s._plain) return { [e.felder[0].name]: s._term || s._plain };
    if (Array.isArray(s._soll)) return felder(e, s._soll);
    if (teil?._antwort !== undefined) return teil._antwort;
    if (teil?._werte) return felder(e, teil._werte);
    if (teil?._pf) return felder(e, [teil._pf]);
    if (teil?._wurzel) return felder(e, [teil._wurzel]);
    if (teil?._wert !== undefined) return felder(e, [teil._wert]);
    if (typeof teil?._soll === 'string') return felder(e, [teil._soll]);
    return undefined;
  }
  if (e.art === 'vektoren') return Array.isArray(s._soll) ? Object.fromEntries(e.vektoren.flatMap((v, i) => [0, 1, 2].map((k) => [`${v.name}${k}`, zahlText(s._soll[3 * i + k])]))) : undefined;
  if (e.art === 'auswahl' && s._soll === undefined && teil?._soll === undefined) {
    const ok = e.optionen.filter((o) => { try { return s.pruefe(o.id, ctx).ok; } catch { return false; } });
    return ok[0]?.id;
  }
  return s._soll ?? teil?._soll;
}
