// Gemeinsame Helfer für alle Trainer

import { Bruch } from '../core/bruch.js';
import { merke } from '../core/diagnose.js';
import { leseZahl, gleicheZahl, gleichwertig, vergleicheMengen } from '../core/vergleich.js';

export const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const wahl = (l) => l[Math.floor(Math.random() * l.length)];
export const nichtNull = (a, b) => { let z; do z = zufall(a, b); while (z === 0); return z; };
export const mischen = (l) => l.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

export const T = (b) => Bruch.von(b).tex();
// Aufgabenart auf die Stufe des passenden Zweigs abbilden (Trainer, deren Typen an den Stufen hängen); 'mix' wählt zufällig
export function artZweig(art, karte, stufe) {
  if (art === 'mix') art = wahl(Object.keys(karte));
  return karte[art] ? { art, stufe: karte[art] } : { art: null, stufe };
}
export const dezTex = (v, n = 2) => String(+(+v).toFixed(n)).replace('.', '{,}').replace(/^-/, '-');
export const dezText = (v, n = 2) => String(+(+v).toFixed(n)).replace('.', ',').replace('-', '−');

export const zahlWert = (e) => { const r = leseZahl(e); return r.fehler ? NaN : r.wert; };
export const zahlGleich = (e, soll, tol) => { const v = zahlWert(e); return Number.isFinite(v) && gleicheZahl(v, typeof soll === 'number' ? soll : Bruch.von(soll).wert, tol); };
export const zahlNahe = (e, soll, abs) => { const v = zahlWert(e); const ok = Number.isFinite(v) && Math.abs(v - soll) <= abs; if (!ok && Number.isFinite(v)) merke({ art: 'zahl', a: v, b: soll }); return ok; };

export function termGleich(eingabe, soll, vars = ['x']) {
  try { return gleichwertig(eingabe, soll, vars); } catch { return false; }
}

export const mengeTex = (l) => (l.length ? `\\(\\mathbb{L} = \\{${l.map((z) => z.tex()).join(';\\ ')}\\}\\)` : '\\(\\mathbb{L} = \\{\\,\\}\\)');

// Lösungsmenge prüfen (Eingabe aus der Mengen-Eingabe)
export function pruefeMenge(antwort, loes, extra = () => null) {
  if (antwort.keine) return loes.length ? { ok: false, hinweis: 'Es gibt Lösungen – schau noch einmal nach.' } : { ok: true };
  if (!loes.length) return { ok: false, hinweis: 'Hier gibt es keine Lösung.' };
  const e = extra(antwort.werte);
  if (e) return { ok: false, hinweis: e };
  const r = vergleicheMengen(antwort.werte, loes);
  if (r.ok) return { ok: true, hinweis: r.gerundet ? `Gerundet richtig. Exakt: ${mengeTex(loes)}` : null };
  return r;
}

// Punkte prüfen: soll = [{x, y, xTex, yTex}], antwort = { keine, punkte: [{x:'…', y:'…'}] }
export function pruefePunkte(antwort, soll, name = 'Punkt') {
  if (antwort.keine) return soll.length ? { ok: false, hinweis: `Es gibt ${soll.length === 1 ? 'einen' : 'mehrere'} ${name}.` } : { ok: true };
  if (!soll.length) return { ok: false, hinweis: `Hier gibt es keinen ${name}.` };
  const ist = antwort.punkte.map((p) => ({ x: zahlWert(p.x), y: zahlWert(p.y) }));
  if (ist.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) return { ok: false, hinweis: 'Bitte bei jedem Punkt x und y als Zahl eintragen.' };
  const nah = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)) || (Math.abs(a - b) < 0.006);
  const passt = soll.map((s) => ist.findIndex((p) => nah(p.x, s.x) && nah(p.y, s.y)));
  const xRichtig = soll.filter((s) => ist.some((p) => nah(p.x, s.x) && !nah(p.y, s.y)));
  if (passt.every((i) => i >= 0) && ist.length === soll.length) return { ok: true };
  if (xRichtig.length) return { ok: false, hinweis: 'Die x-Werte stimmen. Setze sie in \\(f\\) ein, um y zu berechnen.' };
  const gefunden = passt.filter((i) => i >= 0).length;
  if (gefunden && gefunden < soll.length) return { ok: false, hinweis: `${gefunden} von ${soll.length} stimmen – es fehlt noch einer.` };
  if (ist.length > soll.length && gefunden === soll.length) return { ok: false, hinweis: 'Mindestens ein Punkt ist zu viel.' };
  return { ok: false, hinweis: 'Das stimmt noch nicht.' };
}

export const punktTex = (n, p) => `${n}\\left(${p.xTex} \\mid ${p.yTex}\\right)`;

// Stammfunktion prüfen: Eingabe und Soll dürfen sich nur um eine Konstante unterscheiden
import { einlesen, auswerten } from '../core/ausdruck.js';
export function stammGleich(eingabe, soll, v = 'x') {
  try {
    const A = einlesen(eingabe.replace(/\+\s*[cC]\s*$/, '')), B = einlesen(soll);
    const d = [];
    for (let i = 0; i < 30 && d.length < 8; i++) {
      const x = 0.3 + Math.random() * 3.4, w = { [v]: x };
      const a = auswerten(A, w), b = auswerten(B, w);
      if (Number.isFinite(a) && Number.isFinite(b)) d.push(a - b);
    }
    return d.length >= 5 && d.every((z) => Math.abs(z - d[0]) < 1e-7 * Math.max(1, Math.abs(d[0])));
  } catch { return false; }
}

// Wert einer Eingabe als Funktion (für Rückmeldungen)
export function alsFn(eingabe, v = 'x') {
  try { const k = einlesen(eingabe); return (x) => { try { return auswerten(k, { [v]: x }); } catch { return NaN; } }; } catch { return () => NaN; }
}
