// Zustand des Grafik-Werkzeugs: Funktionen, Parameter, Punkte, Tangenten, Flächen, Striche.
// Speichern im Gerät und Teilen als Link.

import { FARBEN } from '../../ui/grafik.js';

export const NAMEN_F = ['f', 'g', 'h', 'i', 'j', 'l', 'o', 'v', 'w'];
export const NAMEN_P = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

let zaehler = 1;
export const neueId = () => `o${Date.now().toString(36)}${(zaehler++).toString(36)}`;

export function leer() {
  return {
    funktionen: [
      neueFunktion(0, '1/4x^3 - 3/2x + 1'),
      neueFunktion(1, 'a(x - b)^2 + c'),
    ],
    parameter: { a: { wert: -0.5, min: -5, max: 5, schritt: 0.1 }, b: { wert: 1, min: -5, max: 5, schritt: 0.1 }, c: { wert: 2, min: -5, max: 5, schritt: 0.1 } },
    punkte: [], tangenten: [], flaechen: [], schnitte: [], striche: [],
  };
}

export function neueFunktion(i, term = '') {
  return { id: neueId(), name: NAMEN_F[i % NAMEN_F.length], term, farbe: FARBEN[i % FARBEN.length], an: true, ns: false, ex: false, wp: false, abl: false };
}

// ---------- Link ----------
const b64 = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));

export function alsLink(z) {
  const klein = { ...z, striche: z.striche.map((s) => s.map((p) => [+p.x.toFixed(2), +p.y.toFixed(2)])) };
  return `${location.origin}${location.pathname}#/werkzeug/grafik?d=${b64(JSON.stringify(klein))}`;
}

export function ausLink(hash) {
  const m = /[?&]d=([^&]+)/.exec(hash);
  if (!m) return null;
  try {
    const z = JSON.parse(unb64(m[1]));
    z.striche = (z.striche || []).map((s) => s.map(([x, y]) => ({ x, y })));
    return ergaenzen(z);
  } catch { return null; }
}

export function ergaenzen(z) {
  const l = leer();
  for (const k of ['funktionen', 'punkte', 'tangenten', 'flaechen', 'schnitte', 'striche']) z[k] ||= [];
  z.parameter ||= {};
  if (!z.funktionen.length && z === l) z.funktionen = l.funktionen;
  return z;
}
