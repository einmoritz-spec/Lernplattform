// Bausteine der Klasse-5/6-Übungen zu Brüchen, Dezimalzahlen, Größen und Zuordnungen

import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, mischen, zahlWert } from '../gemeinsam.js';
import { zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { teilAufgabe, auswahlTeil } from '../potenzen/gemeinsam.js';

export { Bruch, wahl, zufall, mischen, teilAufgabe };

export const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
export const kgv = (a, b) => (a * b) / ggt(a, b);
export const B = (z, n = 1) => new Bruch(z, n);
const zerlege = (v) => String(+(+v).toFixed(6)).split('.');
const gruppen = (s, t) => (s.replace('-', '').length >= 5 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, t) : s);
/** Zahl für TeX: Dezimalkomma, ab 5 Stellen schmaler Abstand */
export const d = (v) => { const [g, n] = zerlege(v); return gruppen(g, '\\,') + (n ? `{,}${n}` : ''); };
/** Zahl für Fließtext */
export const dt = (v) => { const [g, n] = zerlege(v); return gruppen(g, '\u202f').replace('-', '−') + (n ? `,${n}` : ''); };
/** Geldbetrag: 3,50 */
export const geld = (v) => (Number.isInteger(+v) ? dt(v) : (+v).toFixed(2).replace('.', ','));
export const bt = (z, n) => `\\frac{${z}}{${n}}`;
export const gem = (g, z, n) => `${g}\\frac{${z}}{${n}}`;
/** gekürzter Bruch als gemischte Zahl (TeX) */
export const gemTex = (b) => {
  if (b.n === 1 || Math.abs(b.z) < b.n) return b.tex();
  const a = Math.abs(b.z);
  return `${b.z < 0 ? '-' : ''}${gem(Math.floor(a / b.n), a % b.n, b.n)}`;
};
/** Ergebnis mit gemischter Schreibweise, falls unecht */
export const mitGem = (b) => (b.n > 1 && Math.abs(b.z) > b.n ? `${b.tex()} = ${gemTex(b)}` : b.tex());

// Eingabe lesen: ganze Zahl, Dezimalzahl, Bruch oder gemischte Zahl („1 3/4“) – keine Rechenausdrücke
export function lies(roh) {
  const s = String(roh ?? '').trim().replace(/−/g, '-');
  let m = s.match(/^(-)?\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) {
    const [g, z, n] = [+m[2], +m[3], +m[4]];
    if (!n) return null;
    return { form: 'gemischt', wert: (m[1] ? -1 : 1) * (g + z / n), g, z, n };
  }
  const t = s.replace(/[\s\u202f]+/g, '');
  if (/^-?\d+$/.test(t)) return { form: 'ganz', wert: +t };
  if (/^-?\d*[.,]\d+$/.test(t)) return { form: 'dez', wert: +t.replace(',', '.') };
  m = t.match(/^(-?\d+)\/(\d+)$/);
  if (m && +m[2]) return { form: 'bruch', wert: +m[1] / +m[2], z: +m[1], n: +m[2] };
  return null;
}

// Zahl als Eingabetext (Musterantwort)
const muster = (soll, form) => {
  if (soll instanceof Bruch) return soll.toString();
  if (form === 'bruch') return Bruch.ausDezimal(soll).toString();
  return String(+(+soll).toFixed(6)).replace('.', ',');
};

// Prüft eine Eingabe; form: 'zahl' | 'erg' (Brüche gekürzt) | 'bruch' | 'dez' | 'gemischt'
function pruefeZahl(roh, soll, form, tol) {
  const e = lies(roh);
  if (!e) {
    return Number.isFinite(zahlWert(roh))
      ? { ok: false, hinweis: 'Rechne den Ausdruck aus und gib nur das Ergebnis ein.' }
      : { ok: false, hinweis: 'Bitte eine Zahl eingeben, zum Beispiel 12, 2,5, 3/4 oder 1 3/4.' };
  }
  const passt = Math.abs(e.wert - soll) <= (tol ?? 1e-9 * Math.max(1, Math.abs(soll)));
  if (!passt) return null;
  if (form === 'dez' && (e.form === 'bruch' || e.form === 'gemischt')) return { ok: false, hinweis: 'Der Wert stimmt. Schreibe ihn als Dezimalzahl.' };
  if ((form === 'bruch' || form === 'gemischt') && e.form === 'dez') return { ok: false, hinweis: 'Der Wert stimmt. Gib ihn als Bruch an.' };
  if (form === 'gemischt' && e.form === 'bruch' && Math.abs(e.z) > e.n) return { ok: false, hinweis: 'Richtig gerechnet. Schreibe das Ergebnis noch als gemischte Zahl, zum Beispiel 1 3/4.' };
  if (['erg', 'bruch', 'gemischt'].includes(form) && (e.form === 'bruch' || e.form === 'gemischt')) {
    if (ggt(e.z, e.n) > 1) return { ok: false, hinweis: 'Der Wert stimmt. Kürze den Bruch noch vollständig.' };
    if (e.form === 'gemischt' && e.z >= e.n) return { ok: false, hinweis: 'Der Bruchteil einer gemischten Zahl muss kleiner als 1 sein.' };
    if (e.n === 1) return { ok: false, hinweis: 'Schreibe das Ergebnis als ganze Zahl.' };
  }
  return { ok: true };
}

/** Teilaufgabe mit einem Eingabefeld */
export function teil({ titel, frage = '', tex = '', label, einheit = '', soll, antwort, form = 'erg', tol, tipps, loesung, falsch = [], platzhalter = '' }) {
  const wert = soll instanceof Bruch ? soll.wert : soll;
  return {
    art: 'pf', tex, _wert: wert, _pf: antwort ?? muster(soll, form), frage, titel,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: label ?? (tex ? `${tex} =` : '='), nach: einheit, platzhalter, vorschau: false }] },
    pruefe: (w) => {
      const r = pruefeZahl(w.v, wert, form, tol);
      if (r) return r;
      const x = lies(w.v).wert;
      for (const f of falsch) if (Math.abs(x - f.wert) <= 1e-6) return { ok: false, hinweis: f.hinweis };
      return { ok: false, hinweis: tipps[0] };
    },
    tipps, loesung: `\\(${loesung}\\)`,
  };
}

/** Teilaufgabe, deren Antwort eine bestimmte Schreibweise verlangt (eigene Prüfung) */
export function textTeil({ titel, frage = '', tex = '', label = '=', einheit = '', antwort, pruefe, tipps, loesung, platzhalter = '' }) {
  return {
    art: 'pf', tex, _pf: antwort, frage, titel,
    eingabe: { art: 'felder', felder: [{ name: 'v', label, nach: einheit, platzhalter, breit: true, vorschau: false }] },
    pruefe: (w) => { const h = pruefe(String(w.v).trim()); return h === true ? { ok: true } : { ok: false, hinweis: h || tipps[0] }; },
    tipps, loesung,
  };
}

/** Teilaufgabe mit mehreren Feldern: felder = [{ label, nach, soll }] */
export function mehrTeil({ titel, frage = '', tex = '', felder, tipps, loesung, falsch = [], pruefeAlle }) {
  return {
    art: 'pf', tex, frage, titel, _werte: felder.map((f) => f.soll), _pf: felder.map((f) => f.soll).join(' '),
    eingabe: { art: 'felder', kompakt: felder.length > 2, felder: felder.map((f, i) => ({ name: `v${i}`, label: f.label || '', nach: f.nach || '', vorschau: false })) },
    pruefe: (w) => {
      const roh = w.v !== undefined ? String(w.v).split(' ') : felder.map((f, i) => w[`v${i}`]);
      const x = roh.map((r) => lies(r)?.wert);
      if (x.length !== felder.length || x.some((v) => v === undefined)) return { ok: false, hinweis: 'Bitte in jedes Feld eine Zahl eingeben.' };
      if (pruefeAlle ? pruefeAlle(x) === true : felder.every((f, i) => Math.abs(x[i] - f.soll) <= 1e-9)) return { ok: true };
      for (const f of falsch) if (f.werte.every((v, i) => Math.abs(x[i] - v) <= 1e-9)) return { ok: false, hinweis: f.hinweis };
      const h = pruefeAlle?.(x);
      return { ok: false, hinweis: typeof h === 'string' ? h : tipps[0] };
    },
    tipps, loesung: `\\(${loesung}\\)`,
  };
}

/** Auswahl; optionen = [[id, text], …]; mischeln vertauscht die Reihenfolge */
export function wahlTeil({ titel, frage, optionen, soll, tipps, loesung, mischeln = false }) {
  const l = optionen.map(([id, text]) => ({ id, text }));
  return auswahlTeil({ titel, frage, optionen: mischeln ? mischen(l) : l, soll, tipps, loesung });
}

/** Aufgabe aus dem Vorrat V[art][stufe]; ohne Art werden die Arten gemischt */
export function baue(V, stufe, art, { n = 4, text }) {
  if (art === 'mix') art = wahl(Object.keys(V));
  const reihen = (V[art] ? [art] : mischen(Object.keys(V))).map((a) => mischen(V[a][stufe]));
  const teile = [], gesehen = new Set();
  for (let i = 0; teile.length < n && i < 80; i++) {
    const r = reihen[i % reihen.length];
    const g = r[Math.floor(i / reihen.length) % r.length];
    const t = g();
    const k = `${t.tex}|${t.frage || ''}|${t._pf ?? t._soll}`;
    if (gesehen.has(k)) continue;
    gesehen.add(k);
    teile.push(t);
  }
  return teilAufgabe(typeof text === 'function' ? text(V[art] ? art : null) : text, teile);
}

// ---------- kleine Bilder ----------
const BLAU = '#3b82f6', RAND = '#334155';
const rund = (x) => Math.round(x * 100) / 100;
export const svg = (w, h, inhalt, aria, max = w) => `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" style="display:block;max-width:${max}px;margin:10px auto;font-family:Inter,system-ui,sans-serif">${inhalt}</svg>`;

/** Bruchstreifen: n gleiche Teile; gefaerbt = Anzahl (von links) oder Liste von Indizes */
export function streifenSvg(n, gefaerbt, { zeilen = 1, aria } = {}) {
  const menge = new Set(Array.isArray(gefaerbt) ? gefaerbt : Array.from({ length: gefaerbt }, (_, i) => i));
  const W = 320, spalten = n / zeilen, w = W / spalten, h = zeilen > 1 ? Math.min(w, 48) : 48;
  let o = '';
  for (let i = 0; i < n; i++) {
    o += `<rect x="${rund(2 + (i % spalten) * w)}" y="${rund(2 + Math.floor(i / spalten) * h)}" width="${rund(w)}" height="${rund(h)}" fill="${menge.has(i) ? BLAU : '#ffffff'}" stroke="${RAND}" stroke-width="2"/>`;
  }
  return svg(W + 4, rund(zeilen * h) + 4, o, aria ?? `Rechteck aus ${n} gleich großen Teilen, ${menge.size} davon gefärbt`, 360);
}

/** kleine Tabelle als HTML */
export function tabelleHtml(zeilen, { kopf = true } = {}) {
  const zelle = (t, tag) => `<${tag} style="border:1px solid #cbd5e1;padding:4px 10px;text-align:center;white-space:nowrap">${t}</${tag}>`;
  return `<span style="display:block;overflow-x:auto;margin:8px 0"><table style="border-collapse:collapse;margin:0 auto">${zeilen.map((z, i) => `<tr>${z.map((t, j) => zelle(t, (kopf && i === 0) || j === 0 ? 'th' : 'td')).join('')}</tr>`).join('')}</table></span>`;
}

/** Schritt (für folge) mit Bruch oder gemischter Zahl als Antwort; form wie bei teil */
export function bruchSchritt({ id, titel, frage, label = '=', einheit = '', soll, form = 'bruch', tipps, loesung, falsch = [] }) {
  const muster = soll.toString();
  return {
    id, titel, frage, _soll: { t: muster }, _term: muster, _plain: muster,
    eingabe: { art: 'felder', felder: [{ name: 't', label, nach: einheit, vorschau: false }] },
    pruefe: (w) => {
      const r = pruefeZahl(w.t, soll.wert, form);
      if (r) return r;
      const x = lies(w.t).wert;
      for (const f of falsch) if (Math.abs(x - f.wert) <= 1e-9) return { ok: false, hinweis: f.hinweis };
      return { ok: false, hinweis: tipps[0] };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

/** zahlSchritt mit exaktem Vergleich (auch bei großen Zahlen); gemischte Zahlen werden richtig gelesen */
export function exaktSchritt(o) {
  const s = zahlSchritt({ tol: 1e-9, ...o });
  const grob = s.pruefe;
  s.pruefe = (w) => {
    const x = o.felder.map((f, i) => lies(w[`v${i}`])?.wert);
    if (x.some((v) => v === undefined)) return { ok: false, hinweis: 'Bitte in jedes Feld eine Zahl eingeben, zum Beispiel 12, 2,5 oder 3/4.' };
    if (o.felder.every((f, i) => Math.abs(x[i] - f.soll) <= 1e-9 * Math.max(1, Math.abs(f.soll)))) return { ok: true };
    const r = grob(w);
    return r.ok ? { ok: false, hinweis: o.tipps?.[0] || 'Noch nicht richtig.' } : r;
  };
  return s;
}
