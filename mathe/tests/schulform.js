// Schulform: Realschulthemen, Übungen, Stufen und Klassenarbeiten passen zusammen
import { readFileSync } from 'node:fs';
import { TRAINER, BEREICHE, JAHRGAENGE, laden, alleThemen, thema, themaHier, themaMit, schulformSetzen, klassen, jahrgangVon } from '../js/daten.js';
import { REAL_THEMEN, REAL_ARTEN, REAL_TITEL, REAL_UEBUNGEN, stufenFuer, passendeStufe, artenFuer, konkreteArt } from '../js/schulform.js';
import { REAL_KURZ, REAL_ERKLAERUNGEN, kurzVon, erklaerungVon } from '../js/trainer/real-texte.js';
import { aufgabeMitSamen } from '../js/core/samen.js';
import { plane, baue, zuCode, ausCode } from '../js/arbeit/zusammenstellen.js';
import { pruefeSpeicher } from '../js/sicher.js';

let n = 0, fehler = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 25) console.log('✗', was); } };
globalThis.fetch = async (u) => ({ json: async () => JSON.parse(readFileSync(new URL(`../${u}`, import.meta.url), 'utf8')) });
await laden();

const gym = alleThemen();
schulformSetzen('real');
const real = alleThemen();
const uebungen = [...new Set(Object.values(REAL_UEBUNGEN).flat())];
pruef(real.length === Object.values(REAL_THEMEN).flat().length && new Set(real.map((t) => t.id)).size === real.length, 'Themen eindeutig');
pruef(klassen().join() === '5,6,7,8,9,10' && jahrgangVon(10) === '10', 'Klassen 5 bis 10');
for (const t of real) {
  pruef(gym.some((g) => g.id === t.basis), `Basis ${t.id}`);
  pruef(JAHRGAENGE.some((j) => j.id === t.jahrgang) && BEREICHE.some((b) => b.id === t.bereich), `Jahrgang ${t.id}`);
  for (const m of t.module) if (m.id) pruef(TRAINER[m.id] && m.titel !== m.id && kurzVon(m.id) && erklaerungVon(m.id), `Übung ${m.id}: Titel, Kurztext, Anleitung`);
}
for (const id of [...Object.keys(REAL_TITEL), ...Object.keys(REAL_KURZ), ...Object.keys(REAL_ERKLAERUNGEN)]) pruef(uebungen.includes(id), `Eintrag ohne Übung: ${id}`);

// Jede angebotene Stufe und Art lässt sich erzeugen, die gewählte Art gehört zum Plan und bleibt gleich
for (const id of uebungen) {
  const tr = await TRAINER[id]();
  const plan = REAL_ARTEN[id];
  for (const a of Object.keys(plan || {})) pruef(tr.arten?.some((x) => x.id === a), `${id}: Art ${a} gibt es nicht`);
  const st = stufenFuer(id);
  pruef(st.length > 0, `${id}: keine Stufe`);
  for (const s of st) {
    if (plan) pruef(artenFuer(id, tr.arten, s).length > 0, `${id} ${s}: keine Art`);
    for (let samen = 1; samen <= 12; samen++) {
      const art = konkreteArt(id, tr.arten, s, tr.arten ? 'mix' : null, samen);
      if (plan) pruef(plan[art]?.includes(s[0]), `${id} ${s}: Art ${art} nicht im Plan`);
      pruef(art === konkreteArt(id, tr.arten, s, tr.arten ? 'mix' : null, samen), 'Art stabil');
      let ok = true; try { ok = !!aufgabeMitSamen(() => tr.neueAufgabe(s, art), samen); } catch (e) { ok = false; }
      pruef(ok, `${id} ${s} ${art} ${samen}`);
    }
  }
  for (const s of ['leicht', 'mittel', 'schwer']) pruef(st.includes(passendeStufe(id, s)), `${id}: passende Stufe`);
}

// Klassenarbeiten aus jedem Realschulthema; der Code ergibt in beiden Schulformen dieselbe Arbeit
const text = (b) => JSON.stringify(b.aufgaben.map((a) => [a.text, a.teile.map((t) => t.step.frage)]));
await Promise.all(real.map(async (t) => {
  try {
    const a = await plane({ themen: [t.id], d: 45, n: 'standard', h: 'tr', m: 'arbeit' }, 7), b = await baue(a);
    pruef(b.pt >= 20 && b.pt <= 50, `Arbeit ${t.id}: ${b.pt} Punkte`);
    const c = ausCode(zuCode(a));
    schulformSetzen('gym'); const g = await baue(c); schulformSetzen('real');
    pruef(text(g) === text(b), `Arbeit ${t.id}: in beiden Schulformen gleich`);
  } catch (e) { pruef(false, `Arbeit ${t.id}: ${e.message}`); }
}));

// Zuordnung zwischen den Schulformen und alte Einträge
schulformSetzen('real');
pruef(themaHier('quadratische-gleichungen-und-funktionen')?.id === 'r-quadratisch', 'Gymnasialthema → Realschulthema');
pruef(themaMit('newton') && thema('vektoren'), 'Gymnasialübung bleibt auffindbar');
schulformSetzen('gym');
pruef(themaHier('r-quadratisch')?.id === 'quadratische-gleichungen-und-funktionen', 'Realschulthema → Gymnasialthema');
pruef(alleThemen().length === gym.length && klassen().includes(12) && stufenFuer('wachstum').length === 3, 'Gymnasium unverändert');
for (const t of alleThemen()) for (const m of t.module) pruef(!m.id || !m.id.startsWith('r-'), 'keine Realschulthemen am Gymnasium');
pruef(pruefeSpeicher({ schulform: 'real', klasse: 12 }).klasse === 10 && pruefeSpeicher({ schulform: '<b>', klasse: 12 }).schulform === undefined, 'Speicher prüfen');

console.log(fehler ? `${fehler} von ${n} Prüfungen falsch` : `Schulform: ${n} Prüfungen in Ordnung`);
if (fehler) process.exitCode = 1;
