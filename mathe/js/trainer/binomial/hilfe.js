// Gemeinsame Helfer der Stochastik-Übungen: Binomialverteilung, Zahlenschritte mit Rundung
import { wahl, zahlWert } from '../gemeinsam.js';
import { folge, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { merke } from '../../core/diagnose.js';

export { auswahlSchritt, folge, wahl };

export function C(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }
export const bin = (n, p, k) => (k < 0 || k > n ? 0 : C(n, k) * p ** k * (1 - p) ** (n - k));
export function kum(n, p, k) { let s = 0; for (let i = 0; i <= Math.min(k, n); i++) s += bin(n, p, i); return Math.min(1, s); }

// Dezimalzahl als TeX ({,}), ab 5 Vorkommastellen mit schmalem Abstand
export function zt(v, n = 4) {
  const [g, d] = String(+(+v).toFixed(n)).split('.');
  const gg = g.replace('-', '').length >= 5 ? g.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : g;
  return d ? `${gg}{,}${d}` : gg;
}
// wie zt, aber mit Komma für reinen Text
export const zk = (v, n = 4) => zt(v, n).replace('{,}', ',').replace(/\\,/g, '\u202f');
export const geld = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? zt(v, 0) : (+v).toFixed(2).replace('.', '{,}'));
export const prz = (p) => `${zk(p * 100, 2)}\u202f%`;
// „= 0{,}25“ oder „\approx 0{,}3333“
export const gl = (v, n = 4) => `${Math.abs(v - +(+v).toFixed(n)) < 1e-10 ? '=' : '\\approx'} ${zt(v, n)}`;

export const TOL_P = 1.01e-4;   // vier Nachkommastellen (auch aus gerundeten Tabellenwerten)
export const TOL_2 = 0.0051;    // zwei Nachkommastellen

function lies(e, prozent) {
  const r = String(e ?? '').trim();
  const hat = prozent && r.includes('%');
  const v = zahlWert(r.replace(/[%€]/g, '').trim());
  return hat ? v / 100 : v;
}

// Schritt mit einer oder mehreren Zahlen.
// felder: [{ label, soll, nach, auch: [weitere richtige Werte] }]; falsch: [[werte | wert, Hinweis], …]
export function zahl({ id, titel, frage, felder, tipps, loesung, tol = TOL_2, prozent = false, falsch = [], hinweis }) {
  const passt = (v, soll, t = tol) => Math.abs(v - soll) <= t + 1e-12;
  const feldOk = (v, f) => passt(v, f.soll) || (f.auch || []).some((x) => passt(v, x));
  return {
    id, titel, frage, _soll: felder.map((f) => f.soll), _tol: tol, _prozent: prozent,
    _falsch: falsch.map(([w, h]) => ({ werte: [].concat(w), hinweis: h })),
    eingabe: { art: 'felder', kompakt: felder.length > 2, felder: felder.map((f, i) => ({ name: `v${i}`, label: f.label, nach: f.nach || '', vorschau: false })) },
    pruefe(w) {
      const werte = felder.map((f, i) => lies(w[`v${i}`], prozent));
      if (werte.some((v) => !Number.isFinite(v))) return { ok: false, hinweis: 'Bitte Zahlen eingeben, z. B. 2,5 oder 3/4.' };
      if (felder.every((f, i) => feldOk(werte[i], f))) return { ok: true };
      const i = felder.findIndex((f, j) => !feldOk(werte[j], f));
      merke({ art: 'zahl', a: werte[i], b: felder[i].soll, wo: felder.length > 1 ? felder[i].label : '' });
      for (const fa of this._falsch) {
        if (fa.werte.length !== felder.length || fa.werte.every((v, j) => passt(v, felder[j].soll, 2 * tol))) continue;
        if (fa.werte.every((v, j) => Number.isFinite(v) && passt(werte[j], v))) return { ok: false, hinweis: fa.hinweis };
      }
      // richtig gerundet, aber zu grob
      if (tol < 0.001 && felder.every((f, j) => Math.abs(werte[j] - f.soll) <= 6e-4)) return { ok: false, hinweis: 'Fast richtig. Gib das Ergebnis genauer an (vier Nachkommastellen).' };
      return { ok: false, hinweis: hinweis || tipps[0] };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}
// Wahrscheinlichkeit mit vier Nachkommastellen (Dezimalzahl, Bruch oder Prozent)
export const wkt = ({ label = 'P \\approx', soll, auch, ...rest }) => zahl({ tol: TOL_P, prozent: true, felder: [{ label, soll, auch }], ...rest });

// Teilaufgaben a), b), c) … zu einer Aufgabe zusammensetzen
export function teile(text, schritte, extra = {}) {
  schritte.forEach((s, i) => { s.id ||= `t${i}`; s.titel = `${'abcdefgh'[i]}) ${s.titel}`; });
  return { ...folge({ text, schritte }), ...extra };
}
// Situationen als Aufgabenarten: KARTE = [{ id, titel, kontexte: [(stufe) => aufgabe, …] }]
export function situationen(KARTE, erlaubt = () => true) {
  const arten = KARTE.map(({ id, titel }) => ({ id, titel }));
  const neueAufgabe = (stufe, art) => {
    const e = KARTE.find((k) => k.id === art) || wahl(KARTE.filter((k) => erlaubt(k.id, stufe)));
    return wahl(e.kontexte)(stufe);
  };
  return { arten, neueAufgabe };
}
