// Aufgabenarten (zweite Runde): jede Art × Stufe mit den Sollwerten durchlaufen, Texte und Rückmeldungen prüfen
import { mitSamen } from '../js/core/samen.js';

const ALLE = ['sinusfunktionen', 'graphzuordnen', 'potenzfunktionen', 'umkehrfunktion', 'wurzel-log-funktionen', 'lgs2', 'text-binomial', 'text-differential', 'text-funktionsklassen', 'text-gleichungen', 'text-integral', 'text-koerper', 'text-lgs', 'text-lgs2', 'text-lineare-funktionen', 'text-prozent', 'text-quadratisch', 'text-stochastik', 'text-trigonometrie', 'text-vektoren', 'rechenregeln', 'umkehraufgabe', 'bruchrechnen', 'bruchdezimal', 'dezimal', 'einheiten', 'dreisatz', 'ggtkgv', 'teilbarkeit', 'winkelbeziehungen', 'vierecke', 'kenngroessen', 'rationale', 'gleichungen', 'parabelgerade', 'formeln', 'kombinatorik', 'strahlensaetze', 'streuung', 'schnittgerade', 'fehlersuche', 'baumdiagramm'];
export const IDS = process.env.NUR ? process.env.NUR.split(',') : ALLE;
let fehler = 0, n = 0;
const melde = (...x) => { fehler++; if (fehler < 20) console.log('✗', ...x); };
const kaputt = (s) => /NaN|undefined|Infinity|\[object|e[+-]\d\d/.test(String(s ?? ''));
const fmt = (v) => {
  v = +v;
  if (v > 0 && v < 1e-3 && Math.abs(1 / v - Math.round(1 / v)) < 1e-6 * (1 / v)) return `1/${Math.round(1 / v)}`;
  if (Math.abs(v - +v.toFixed(5)) < 1e-12) return String(+v.toFixed(5)).replace('.', ',');
  for (let n = 2; n <= 5000; n++) if (Math.abs(v * n - Math.round(v * n)) < 1e-9) return `${Math.round(v * n)}/${n}`;
  return String(+v.toFixed(5)).replace('.', ',');
};

function antwort(s, a) {
  const e = s.eingabe;
  const t0 = a.werte?.teile?.find((x) => x.eingabe === e);
  if (t0 && t0._soll !== undefined && (e.art === 'auswahl' || e.art === 'reihen')) return t0._soll;
  if (e.art === 'auswahl' || e.art === 'reihen' || e.art === 'ziehen') return s._soll;
  if (s._term) return { t: s._term };
  if (s._plain) return { t: s._plain };
  const t = a.werte?.teile?.find((x) => x.eingabe === e);
  if (t?._werte) return Object.fromEntries(t._werte.map((v, k) => [`v${k}`, fmt(v)]));
  if (t?.art === 'term') return { v: t._soll };
  if (t?._pf) return { v: t._pf };
  if (t?.art === 'zahl') return { v: fmt(t._wert) };
  if (t?._soll !== undefined) return t._soll;
  if (e.art === 'felder' && Array.isArray(s._soll)) return Object.fromEntries(e.felder.map((f, i) => [f.name, fmt(s._soll[i])]));
  if (s._antwort) return s._antwort;
  throw new Error(`Eingabe ${e.art} (${s.titel})`);
}

for (const id of IDS) {
  const mod = await import(`../js/trainer/${id}/index.js`);
  if (!mod.arten?.length || !mod.arten.every((x) => x.id && x.titel)) { melde(id, 'arten fehlen'); continue; }
  for (const art of [undefined, 'mix', ...mod.arten.map((x) => x.id)]) for (const stufe of mod.stufen) for (let i = 0; i < (process.env.NUR ? 40 : 12); i++) {
    const samen = 500 + i;
    const a = mitSamen(samen, () => mod.neueAufgabe(stufe, art));
    const b = mitSamen(samen, () => mod.neueAufgabe(stufe, art));
    if (JSON.stringify([a.text, a.tex]) !== JSON.stringify([b.text, b.tex])) melde(id, art, stufe, 'nicht reproduzierbar');
    if (kaputt(a.text) || kaputt(JSON.stringify(a.tex))) melde(id, art, stufe, 'Text', a.text, a.tex);
    const ctx = { antworten: {}, nr: 0 }; let s, k = 0;
    while ((s = a.naechster(ctx))) {
      n++; k++;
      if (!s.tipps?.length || !s.loesung) melde(id, art, stufe, s.id, 'Tipp/Lösung fehlt');
      if (kaputt(s.loesung) || kaputt(s.frage) || s.tipps.some(kaputt) || kaputt(JSON.stringify(s.eingabe))) melde(id, art, stufe, s.id, 'Text', s.frage, s.loesung);
      let w;
      try { w = antwort(s, a); } catch (e) { melde(id, art, stufe, e.message); break; }
      const r = s.pruefe(w, ctx);
      if (!r.ok) { melde(id, art, stufe, s.id, s.titel, JSON.stringify(w), r.hinweis, a.tex || a.text); break; }
      ctx.antworten[s.id] = r.wert ?? s.loesungWert; ctx.nr++;
      const g = a.nachSchritt?.(s.id, ctx);
      if (g && kaputt(JSON.stringify((g.texte || []).map((t) => t.text)))) melde(id, art, stufe, s.id, 'Skizze');
      if (k > 30) { melde(id, art, stufe, 'Endlosschleife'); break; }
    }
    if (k < (id.startsWith('text-') || ['gleichungen', 'fehlersuche'].includes(id) ? 1 : 2)) melde(id, art, stufe, 'zu wenige Schritte', k);
  }
}
console.log(fehler ? `Aufgabenarten 2: ${fehler} Fehler` : `Aufgabenarten 2: alles richtig (${IDS.length} Trainer, ${n} Schritte)`);
if (fehler) process.exitCode = 1;
