// Bausteine für Klassenarbeits-Generatoren: Schritte mit Punkten und Anforderungsbereich

import { zahlSchritt, auswahlSchritt, reihenSchritt, folge } from '../trainer/funktionsklassen/gemeinsam.js';
import { wahl, zufall, mischen } from '../trainer/gemeinsam.js';

export { wahl, zufall, mischen };
export { zt, zk, r } from '../trainer/textaufgaben/gemeinsam.js';

// Zahl(en) als Eingabe. felder: [{ label, soll, nach }]
export const zahl = (frage, felder, { p, afb, tipps = [], loesung = '', tol, falsch, titel = '' } = {}) =>
  ({ ...zahlSchritt({ id: '', titel, frage, felder, tipps, loesung, tol, falsch }), p, afb });

// Auswahl: optionen = Texte, soll = Index der richtigen Option; Reihenfolge wird gemischt
export function auswahl(frage, optionen, soll, { p = 1, afb = 1, tipps = [], loesung = '', hinweise = {}, titel = '', mischen: m = true } = {}) {
  const alle = optionen.map((text, i) => ({ text, i }));
  const reihe = m ? mischen(alle) : alle;
  const opts = reihe.map((o, k) => ({ id: 'abcdefgh'[k], text: o.text }));
  const sollId = opts[reihe.findIndex((o) => o.i === soll)].id;
  return { ...auswahlSchritt({ id: '', titel, frage, optionen: opts, soll: sollId, tipps, loesung, hinweise }), p, afb };
}

// Aufgabe aus Teilen; Ids t0, t1, … werden vergeben
export function aufgabe({ text, tex = null, grafik = null, raum = null, teile }) {
  teile.forEach((t, i) => { t.id = `t${i}`; });
  const a = folge({ text, tex, grafik, schritte: teile });
  if (raum) a.raum = { objekte: raum };
  return a;
}

// Kurzaufgaben-Pool: mini(fn) → Schritt mit 1 Punkt
export const kurzAufgabe = (teile, text = 'Löse ohne Taschenrechner.') => aufgabe({ text, teile });

// 3D-Koordinatenhilfen
export const pkt = (n, p) => `${n}\\left(${p.map((x) => String(x).replace('.', '{,}')).join(' \\mid ')}\\right)`;
export const vek = (v) => `\\begin{pmatrix} ${v.map((x) => String(x).replace('.', '{,}')).join(' \\\\ ')} \\end{pmatrix}`;
export const sub = (a, b) => a.map((x, i) => x - b[i]);
export const add = (a, b) => a.map((x, i) => x + b[i]);
export const mal = (k, a) => a.map((x) => k * x);
export const betrag = (a) => Math.hypot(...a);
export const skalar = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
export const winkelGrad = (a, b) => (Math.acos(skalar(a, b) / (betrag(a) * betrag(b))) * 180) / Math.PI;
export const nz = (lo, hi) => { let x = 0; while (!x) x = zufall(lo, hi); return x; };
// Gleichung a x + b y = c als TeX
export function gl(koef, vars = ['x', 'y', 'z'], rechts) {
  let s = '';
  koef.forEach((k, i) => {
    if (!k) return;
    const a = Math.abs(k), v = vars[i];
    s += (s ? (k < 0 ? ' - ' : ' + ') : (k < 0 ? '-' : '')) + (a === 1 ? '' : a) + v;
  });
  return `${s || '0'} = ${String(rechts).replace('.', '{,}')}`;
}
export const zeilen = (...z) => `\\begin{array}{rl}${z.map((t, i) => `\\text{${'I'.repeat(i + 1).replace('IIII', 'IV')}}: & ${t}`).join(' \\\\ ')}\\end{array}`;

// Wahr/Falsch (oder andere Reihen): zeilen = [{ label, soll: id }], optionen = [{id,text}]
export function reihen(frage, zeilen, optionen, { p, afb = 2, loesung = '', tipps = [], titel = '' } = {}) {
  const st = reihenSchritt({ id: '', titel, frage, reihen: zeilen.map((z) => ({ label: z.label, soll: z.soll, optionen, hinweis: z.hinweis })), tipps, loesung });
  return { ...st, p: p ?? zeilen.length, afb };
}
export const WF = [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }];
export function wahrfalsch(frage, aussagen, { afb = 2, loesung } = {}) {
  const l = loesung ?? aussagen.map((a, i) => `${i + 1}. ${a.wahr ? 'wahr' : 'falsch'}${a.grund ? ` – ${a.grund}` : ''}`).join('<br>');
  return reihen(frage, aussagen.map((a, i) => ({ label: `${i + 1}. ${a.text}`, soll: a.wahr ? 'w' : 'f' })), WF, { afb, loesung: l });
}
// Zahlenschritt mit eigener Prüfung (mehrere richtige Antworten möglich); felder[].soll ist eine Musterlösung
export function beispiel(frage, felder, pruefeWerte, opts = {}) {
  const st = zahl(frage, felder, opts);
  const alt = st.pruefe;
  st.pruefe = (w) => {
    const v = felder.map((f, i) => parseZ(w[`v${i}`]));
    if (v.some((x) => !Number.isFinite(x))) return { ok: false, hinweis: 'Bitte Zahlen eingeben.' };
    const r = pruefeWerte(v);
    return r === true ? { ok: true } : { ok: false, hinweis: typeof r === 'string' ? r : 'Das erfüllt die Bedingung noch nicht.' };
  };
  return st;
}
import { zahlWert } from '../trainer/gemeinsam.js';
const parseZ = (t) => zahlWert(t);
