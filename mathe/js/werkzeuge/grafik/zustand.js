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

// Fehlendes ergänzen. Links kommen von anderen: nur Werte übernehmen, die ungefährlich sind.
export function ergaenzen(z) {
  for (const k of ['funktionen', 'punkte', 'tangenten', 'flaechen', 'schnitte', 'striche']) z[k] = Array.isArray(z[k]) ? z[k].filter((o) => o && typeof o === 'object') : [];
  const id = (v) => String(v ?? '').replace(/[^\w-]/g, '');
  const ref = (v) => (v ? id(v) : null);
  z.funktionen.forEach((f, i) => {
    f.id = id(f.id) || neueId();
    f.term = String(f.term ?? '').slice(0, 300);
    if (!/^[a-z]$/.test(f.name)) f.name = NAMEN_F[i % NAMEN_F.length];
    if (!/^#[0-9a-f]{6}$/i.test(f.farbe)) f.farbe = FARBEN[i % FARBEN.length];
  });
  for (const p of z.punkte) { p.id = id(p.id); p.auf = ref(p.auf); if (!/^[A-Z][0-9]{0,3}$/.test(p.name)) p.name = 'P'; p.x = +p.x || 0; p.y = +p.y || 0; }
  for (const t of z.tangenten) { t.id = id(t.id); t.f = id(t.f); t.x0 = +t.x0 || 0; t.art = t.art === 'normale' ? 'normale' : 'tangente'; }
  for (const f of z.flaechen) { f.id = id(f.id); f.f = id(f.f); f.a = +f.a || 0; f.b = +f.b || 0; }
  for (const s of z.schnitte) { s.f = id(s.f); s.g = id(s.g); }
  const par = z.parameter && typeof z.parameter === 'object' ? z.parameter : {};
  z.parameter = {};
  for (const [k, v] of Object.entries(par)) {
    if (!/^[a-z]$/.test(k) || !Number.isFinite(+v?.wert)) continue;
    z.parameter[k] = { wert: +v.wert, min: Number.isFinite(+v.min) ? +v.min : -5, max: Number.isFinite(+v.max) ? +v.max : 5, schritt: +v.schritt > 0 ? +v.schritt : 0.1 };
  }
  const s = z.sicht;
  if (!(s && [s.cx, s.cy, s.zoom].every(Number.isFinite) && s.zoom > 0)) delete z.sicht;
  return z;
}
