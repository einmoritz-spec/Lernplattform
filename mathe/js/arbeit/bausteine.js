// Klassenarbeits-Bausteine: laden, mit Samen erzeugen, in bewertbare Teile zerlegen

import { aufgabeMitSamen, mitSamen } from '../core/samen.js';
import { TRAINER } from '../daten.js';
import { REAL_UEBUNGEN, konkreteArt } from '../schulform.js';

// Themen mit Klassenarbeits-Bausteinen
import { GENERISCH } from './themen/generisch-liste.js';
export const THEMEN = {
  'lineare-gleichungssysteme': () => import('./themen/lineare-gleichungssysteme.js'),
  vektoren: () => import('./themen/vektoren.js'),
  pr: () => import('../pruefung/aufgaben.js'), // Abschlussprüfung Klasse 10
  ...Object.fromEntries([...Object.keys(GENERISCH), ...Object.keys(REAL_UEBUNGEN)].map((id) => [id, () => import('./themen/generisch.js').then((m) => m.generischesThema(id))])),
};
export const hatArbeit = (themaId) => !!THEMEN[themaId];
// Unterthemen = Übungs-Trainer eines Themas
const UNTER = { ...GENERISCH, ...REAL_UEBUNGEN, 'lineare-gleichungssysteme': ['lgs', 'text-lgs'], vektoren: ['vektoren', 'matrizen', 'determinante', 'strecketeilen', 'linabh', 'vektorprodukt', 'skalarprodukt', 'text-vektoren'] };
export const unterthemen = (themaId) => UNTER[themaId] || [];
// passt ein Baustein (oder eine Kurzaufgabe) zur Unterthemen-Auswahl? Ohne Auswahl passt alles;
// Bausteine ohne Zuordnung (gemischte Aufgaben) gibt es nur ohne Einschränkung
const passt = (b, wahl) => !wahl || wahl.includes(b.teil || b.trainer);

const cache = {};
export async function ladeThema(id) {
  if (!THEMEN[id]) return null;
  cache[id] ??= THEMEN[id]();
  return cache[id];
}

export const TYPEN = {
  kurz: 'Kurzaufgaben', rechnen: 'Rechnen', komplex: 'Komplexaufgabe', text: 'Textaufgabe',
  wahrfalsch: 'Wahr oder falsch', fehler: 'Fehler finden', zuordnen: 'Zuordnen', begruenden: 'Begründen', beispiel: 'Beispiel angeben', bewerten: 'Bewerten',
  pr1: 'Kurzaufgaben', pr2: 'Pflichtaufgabe', prw: 'Wahlaufgabe', // Abschlussprüfung, siehe js/pruefung/
};

// „K2“: ohne doppelte Fragen. Alte Links mit „K“ werden weiter genauso erzeugt wie früher.
const kurzId = (themen, n, teile = {}) => `K2:${themen.map((t) => (teile[t] ? `${t}@${teile[t].join('.')}` : t)).join('+')}:${n}`;
export const istKurz = (id) => /^K2?:/.test(id);
export function lieseKurzId(id) {
  const [, t, n] = id.split(':');
  const teile = {};
  const themen = t.split('+').map((x) => { const [th, u] = x.split('@'); if (u) teile[th] = u.split('.'); return th; });
  return { themen, n: +n, teile };
}
export { kurzId };

const standardPunkte = (s) => {
  const e = s.eingabe;
  if (e.art === 'felder' && e.felder.length > 1) return Math.min(3, e.felder.length);
  return 1;
};

// Aufgabe schrittweise mit Musterlösung durchlaufen: Teile + Kontext für die Prüfung
function sammle(aufgabe, baustein) {
  const teile = [];
  const ctx = { antworten: {}, nr: 0, tipps: 0 };
  for (let i = 0; i < 20; i++) {
    const s = aufgabe.naechster(ctx);
    if (!s) break;
    if (s.eingabe.art === 'ziehen') { ctx.antworten[s.id] = s.loesungWert; ctx.nr++; continue; }
    const afbListe = baustein.afb;
    const afb = s.afb ?? (Array.isArray(afbListe) ? afbListe[teile.length] ?? afbListe.at(-1) : afbListe) ?? 2;
    const p = s.p ?? baustein.quelle?.punkte?.[s.id] ?? standardPunkte(s);
    teile.push({ step: s, p, afb, ctx: { antworten: { ...ctx.antworten }, nr: ctx.nr, tipps: 0 } });
    ctx.antworten[s.id] = s.loesungWert;
    ctx.nr++;
  }
  return teile;
}

const PRAEFIX = { lgs: 'lineare-gleichungssysteme', vek: 'vektoren' };
const spiegel = {}; // Bausteine nach Id
export async function suche(id) {
  if (spiegel[id]) return spiegel[id];
  const t = PRAEFIX[id.split(':')[0]] || id.split(':')[0];
  const m = await ladeThema(t);
  for (const b of m?.bausteine || []) spiegel[b.id] = { ...b, thema: t };
  return spiegel[id] || null;
}

// Kurzaufgaben (Teil A) aus den Pools der Themen
async function kurzAufgaben(id, samen0) {
  for (let v = 0; v < 12; v++) { try { return await kurzVersuch(id, (samen0 + v * 99991) >>> 0, samen0); } catch (e) { if (v === 11) throw e; } }
}
async function kurzVersuch(id, samen, orig) {
  const { themen, n, teile: unter } = lieseKurzId(id);
  const pool = [];
  for (const t of themen) { const m = await ladeThema(t); (m?.kurz || []).forEach((f, i) => { if (passt(f, unter[t])) pool.push([t, i, f]); }); }
  if (!pool.length) throw new Error('Keine Kurzaufgaben');
  const teile = [];
  const gemerkt = new Set();
  const gesehen = new Set();
  const neu = id.startsWith('K2:');
  const merkmal = (s) => (neu ? JSON.stringify([s.frage, (s.eingabe.optionen || []).map((o) => o.text).sort(), (s.eingabe.reihen || []).map((r) => r.label), (s.eingabe.felder || []).map((f) => f.label)]) : s.frage);
  // neu: bei kleinem Vorrat länger suchen statt eine Frage zweimal zu stellen
  for (let k = 0; k < (neu ? n * 4 : n) && teile.length < n; k++) {
    let wahl;
    mitSamen((samen + k * 7919) >>> 0, () => { wahl = pool[Math.floor(Math.random() * pool.length)]; });
    // möglichst keine Doppelungen
    for (let z = 1; z < 30 && gemerkt.has(`${wahl[0]}${wahl[1]}`) && gemerkt.size < pool.length; z++)
      mitSamen((samen + k * 7919 + z * 104729) >>> 0, () => { wahl = pool[Math.floor(Math.random() * pool.length)]; });
    gemerkt.add(`${wahl[0]}${wahl[1]}`);
    let step = mitSamen((samen + k * 31 + 5) >>> 0, wahl[2]);
    for (let z = 1; (!step || (gesehen.has(merkmal(step)) && z < 25)) && z < 25; z++) {
      mitSamen((samen + k * 7919 + z * 31337) >>> 0, () => { wahl = pool[Math.floor(Math.random() * pool.length)]; });
      step = mitSamen((samen + k * 31 + z * 17) >>> 0, wahl[2]);
    }
    if (!step || (neu && gesehen.has(merkmal(step)))) continue;
    gesehen.add(merkmal(step));
    step.id = `k${k}`;
    teile.push({ step, p: 1, afb: 1, thema: wahl[0], ctx: { antworten: {}, nr: 0, tipps: 0 } });
  }
  if (!teile.length) throw new Error('Keine Kurzaufgaben');
  return { id, typ: 'kurz', samen: orig, titel: 'Kurzaufgaben', text: 'Löse die Aufgaben ohne Taschenrechner.', tex: null, aufgabe: null, teile, pt: teile.length, thema: themen[0], trainer: null };
}

// Bei diesen Trainern verrät das Schaubild die gesuchte Lösung: in der Arbeit ohne Bild
const OHNE_BILD = new Set(['quadratische-gleichungen', 'nullstellen', 'scheitelform', 'parabelgerade']);
// Nur ein Koordinatensystem ohne Inhalt braucht keinen Platz
const mitInhalt = (g) => !!g && (!!g.f || ['funktionen', 'punkte', 'flaechen', 'polygone', 'texte', 'boegen'].some((k) => g[k]?.length));

// Baustein → konkrete Aufgabe mit Teilen
export async function materialisiere(id, samen) {
  if (istKurz(id)) return kurzAufgaben(id, samen);
  const b = await suche(id);
  if (!b) throw new Error(`Unbekannter Baustein ${id}`);
  let aufgabe;
  if (b.quelle) {
    const mod = await TRAINER[b.quelle.trainer]();
    const art = b.quelle.real ? konkreteArt(b.quelle.trainer, mod.arten, b.quelle.stufe, null, samen, true) : null;
    aufgabe = aufgabeMitSamen(() => (art ? mod.neueAufgabe(b.quelle.stufe, art) : mod.neueAufgabe(b.quelle.stufe)), samen);
  } else aufgabe = aufgabeMitSamen(b.erzeuge, samen);
  const teile = sammle(aufgabe, b);
  const pt = teile.reduce((s, t) => s + t.p, 0);
  const typ = b.generisch && b.typ === 'rechnen' && pt >= 8 ? 'komplex' : b.typ;
  return {
    id, typ, samen, titel: b.titel || TYPEN[b.typ], text: aufgabe.text, tex: aufgabe.tex || null,
    grafik: mitInhalt(aufgabe.grafik) && !OHNE_BILD.has(b.quelle?.trainer) ? aufgabe.grafik : null,
    balken: aufgabe.balken?.werte?.some((w) => w) ? aufgabe.balken : null, raum: aufgabe.raum || null, aufgabe, teile,
    pt, thema: b.thema, trainer: b.trainer || null, quelle: b.quelle || null,
  };
}

// Nominelle Eckdaten aller Bausteine der Themen (für die Planung)
// Größe des Kurzaufgaben-Pools (bei eingeschränkten Unterthemen oft klein)
export async function kurzPool(themen, teile = {}) {
  let n = 0;
  for (const t of themen) { const m = await ladeThema(t); n += (m?.kurz || []).filter((f) => passt(f, teile[t])).length; }
  return n;
}
export async function kurzVerfuegbar(themen, teile = {}) {
  for (let sd = 1; sd <= 3; sd++) { try { await kurzAufgaben(kurzId(themen, 1, teile), sd); return true; } catch { /* weiter */ } }
  return false;
}

export async function katalog(themen, teile = {}) {
  const liste = [];
  for (const t of themen) {
    const m = await ladeThema(t);
    for (const b of m?.bausteine || []) {
      if (!passt(b, teile[t])) continue;
      let e;
      try { e = await materialisiere(b.id, 12345); } catch { continue; }
      if (!e.pt || e.pt > 40) continue;
      liste.push({ id: b.id, typ: e.typ, thema: t, pt: e.pt, min: b.min || Math.max(4, Math.ceil(e.pt * 1.4)), afb: e.teile.map((x) => x.afb) });
    }
  }
  return liste;
}
