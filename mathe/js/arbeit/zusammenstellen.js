// Klassenarbeit zusammenstellen: Planer, Code (teilbar), Aufbau

import { mulberry32 } from '../core/samen.js';
import { katalog, kurzId, kurzVerfuegbar, kurzPool, materialisiere } from './bausteine.js';

export const DAUER = { 30: { pt: 25, kurz: 5 }, 45: { pt: 40, kurz: 8 }, 90: { pt: 80, kurz: 12 } };
const PRUEFUNG = { pr: 180, pr1: 20, pra: 30 }; // Abschlussprüfung: Art und Minuten, siehe js/pruefung/form.js
export const NIVEAU = {
  grund: { titel: 'Grundlagen', ziel: [50, 40, 10] },
  standard: { titel: 'Standard', ziel: [40, 40, 20] },
  schwer: { titel: 'Anspruchsvoll', ziel: [30, 40, 30] },
};
export const STANDARD = { themen: [], d: 45, n: 'standard', h: 'tr', m: 'arbeit' };

const KURZMAX = { 30: 9, 45: 15, 90: 22 }; // mehr Kurzaufgaben, wenn das Thema zu wenige große Aufgaben hat
const MAXN = { 30: 5, 45: 9, 90: 14 }; // Aufgaben außer Teil A
const RANG = { kurz: 0, wahrfalsch: 1, zuordnen: 1, rechnen: 2, fehler: 2.5, begruenden: 2.6, bewerten: 2.7, beispiel: 2.8, komplex: 3, text: 4 };

// Verteilung der Punkte auf AFB 1–3 in Prozent
function afbProzent(liste, kat) {
  const s = [0, 0, 0];
  for (const l of liste) {
    const b = kat.find((k) => k.id === l.id);
    if (b) b.afb.forEach((a) => { s[Math.min(2, Math.max(0, a - 1))] += 1; });
    else s[0] += l.pt; // Kurzaufgaben: AFB I
  }
  const g = s.reduce((a, b) => a + b, 0) || 1;
  return s.map((x) => (100 * x) / g);
}

export async function plane(konfig, seed = Math.floor(Math.random() * 2 ** 31)) {
  const { themen, d, n } = konfig;
  const teile = konfig.teile || {};
  const rng = mulberry32(seed);
  const kat = await katalog(themen, teile);
  const ziel = DAUER[d].pt;
  // bei eingeschränkter Auswahl nicht mehr Kurzaufgaben als verschiedene Vorlagen
  const kurzMax = Object.keys(teile).length ? await kurzPool(themen, teile) : Infinity;
  const nKurz = (await kurzVerfuegbar(themen, teile)) ? Math.min(DAUER[d].kurz, kurzMax) : 0;
  const rest = kat.filter((b) => b.typ !== 'kurz');
  let beste = null, besteWert = Infinity;
  // Bei wenigen Bausteinen (ein Unterthema) darf jeder öfter vorkommen, jeweils mit neuen Zahlen
  const oft = rest.length && rest.length < 6 ? 4 : 2;
  for (let versuch = 0; versuch < 120; versuch++) {
    const dupe = versuch >= 70;
    const wahl = [];
    const frei = [...rest];
    let pt = nKurz, min = nKurz;
    // Zufällig auffüllen, bis die Punkte erreicht sind
    let schutz = 0;
    while (pt < ziel * 0.95 && schutz++ < 30 && wahl.length < MAXN[d]) {
      const kand = (dupe ? rest.filter((b) => wahl.filter((w) => w.id === b.id).length < oft) : frei).filter((b) => pt + b.pt <= ziel * 1.12);
      if (!kand.length) break;
      const b = kand[Math.floor(rng() * kand.length)];
      wahl.push(b);
      if (!dupe) frei.splice(frei.indexOf(b), 1);
      pt += b.pt; min += b.min;
    }
    if (!wahl.length) continue;
    const afb = afbProzent([...(nKurz ? [{ id: kurzId(themen, nKurz, teile), pt: nKurz }] : []), ...wahl], kat);
    const abw = afb.reduce((s, a, i) => s + Math.abs(a - NIVEAU[n].ziel[i]), 0);
    const wert = Math.abs(pt - ziel) * 3 + abw * 0.5 + (min > d ? (min - d) * 2 : 0) + (dupe ? 15 : 0)
      + (wahl.some((b) => b.typ === 'text') || !rest.some((b) => b.typ === 'text') ? 0 : 20) - new Set(wahl.map((b) => b.typ)).size * 3;
    if (wert < besteWert) { besteWert = wert; beste = wahl; }
  }
  // Fehlende Punkte mit zusätzlichen Kurzaufgaben auffüllen
  let nK = nKurz;
  if (nKurz) {
    const bisher = (beste || []).reduce((x, b) => x + b.pt, 0) + nKurz;
    const fehlt = ziel - bisher;
    if (fehlt >= 3) nK = Math.min(KURZMAX[d], kurzMax, nKurz + fehlt);
  }
  const sortiert = [...(beste || [])].sort((a, b) => RANG[a.typ] - RANG[b.typ] || Math.min(...a.afb) - Math.min(...b.afb));
  const p = [...(nK ? [[kurzId(themen, nK, teile), Math.floor(rng() * 2 ** 31)]] : []), ...sortiert.map((b) => [b.id, Math.floor(rng() * 2 ** 31)])];
  return { ...konfig, p, seed };
}

// ----- Code zum Teilen -----
const b64 = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ub64 = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
export function zuCode(a) {
  return b64(JSON.stringify({ v: 1, ...(a.x ? { x: a.x } : {}), t: a.themen, ...(a.teile && Object.keys(a.teile).length ? { u: a.teile } : {}), d: a.d, n: a.n, h: a.h, m: a.m, p: a.p }));
}
export function ausCode(code) {
  try {
    const o = JSON.parse(ub64(code));
    if (o.v !== 1 || !Array.isArray(o.p) || !(o.x ? PRUEFUNG[o.x] === o.d : DAUER[o.d])) return null;
    // eine Probeprüfung hat immer sieben Aufgaben: Teil 1, drei Pflicht- und drei Wahlaufgaben
    if (o.x && (o.p.length !== (o.x === 'pr' ? 7 : 1) || !o.p.every(([id]) => String(id).startsWith('pr:')))) return null;
    return { ...(o.x ? { x: o.x } : {}), themen: o.t, teile: o.u || {}, d: o.d, n: o.n, h: o.h, m: o.m, p: o.p };
  } catch { return null; }
}

// Alle Aufgaben der Arbeit erzeugen
export async function baue(arbeit) {
  const aufgaben = [];
  for (const [id, samen] of arbeit.p) aufgaben.push(await materialisiere(id, samen));
  // in der Probeprüfung zählt nur eine der drei Wahlaufgaben
  return { ...arbeit, aufgaben, pt: aufgaben.reduce((s, a, i) => s + (arbeit.x === 'pr' && i > 4 ? 0 : a.pt), 0) };
}
