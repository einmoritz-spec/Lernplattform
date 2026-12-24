// Anschluss an „Mit Lehrer verbinden“ (gemeinsam/fortschritt.js): Übungen, Trainer, Blitzrunden und Prüfungen melden.
// Ohne Verbindung tut LPMelden.eintrag nichts. Alles geht als Klartext hinaus, nie als HTML.
// Eigene Texte und die eigene Wortliste bleiben auf dem Gerät: Von Schreibaufgaben geht nur „geschafft“ hinaus,
// von Abfragen der eigenen Wortliste nur die Anzahl.
import { entryByKey, entries } from './data.js';
import { store } from './store.js';
import { uebungszeit } from '../../gemeinsam/uebungszeit.js';

const X = 'englisch', PAUSE = 30 * 60e3;
const STUFE = { leicht: 'Einfach', mittel: 'Mittel', schwer: 'Schwer', profi: 'Profi' };
const EIGEN = { vokabeltest: 'Vokabeltest (eigene Wortliste)', verbformen: 'Verbformen (eigene Wortliste)' };
const neueId = () => `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
const text = v => String(v ?? '').replace(/<[^>]+>/g, '').replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim();
const kurz = t => text(t).replace(/\u00ad/g, '').split(' – ')[0];

// Zeit seit der letzten Meldung (oder dem Öffnen der Seite) gehört zur gemeldeten Übung
let marke = 0;
const zeit = () => { const n = uebungszeit(), d = (n - marke) / 1000; marke = n; return d; };
if(typeof window !== 'undefined') window.addEventListener('hashchange', () => { marke = uebungszeit(); });

// Thema einer Übung: aus ihrer Kennung (bereich/unterbereich/eintrag/…), sonst aus der geöffneten Seite
function thema(id){
  const seite = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  for(const p of [String(id || '').split('/'), seite]){
    const e = entryByKey(p.slice(0, 3).join('/'));
    if(e) return { u: e.key, t: kurz(e.title), th: text(e.areaTitle), st: STUFE[p[4]] || '' };
  }
  return { u: seite[0] || 'start', t: EIGEN[seite[0]] || 'Übung', th: '', st: '', eigen: !!EIGEN[seite[0]] };
}
function schicken(th, l){
  const { eigen, ...kopf } = th;
  l.d += zeit(); l.z ||= Date.now() - l.d * 1000; l.letzte = Date.now();
  window.LPMelden?.eintrag({ x: X, ...kopf, i: l.i, z: l.z, d: l.d, n: l.n, ok: l.ok, fertig: l.fertig, art: l.art, h: l.h, f: eigen ? [] : l.f.slice(-8) });
}
const leer = () => ({ i: neueId(), z: 0, d: 0, n: 0, ok: 0, fertig: false, f: [], h: null, je: new Set(), letzte: 0 });
const fehler = f => ({ q: text(f.q), e: text(f.e), r: text(f.r) });

// Trainer laufen endlos: Wer kurz woanders nachliest, übt danach im selben Eintrag weiter
const offen = new Map();

// Was eine Übungskarte meldet (ex/card.js)
export function meldeKarte(id){
  const th = thema(id);
  let l = leer(), runden = false;
  return {
    neu(){ l = leer(); runden = true; },
    // „Prüfen“: falsch = [{i: Nummer der Aufgabe, q: Frage, e: Eingabe, r: Lösung}], nur Ausgefülltes.
    // Richtig zählt nur, was nie falsch war – sonst sähe nach dem Verbessern alles nach „sitzt“ aus.
    geprueft({ correct, total, falsch = [] }){
      const jetzt = new Set(falsch.map(f => f.i));
      falsch.forEach(f => { l.je.add(f.i); const x = fehler(f); if(!l.f.some(y => y.q === x.q && y.e === x.e)) l.f.push(x); });
      l.n = total; l.ok = Math.max(0, correct - [...l.je].filter(i => !jetzt.has(i)).length);
      l.fertig = correct + falsch.length >= total;
      schicken(th, l);
    },
    loesung(){ if(l.fertig && l.ok === l.n) return; l.h = { loesung: true }; schicken(th, l); },
    // eine einzelne Antwort (Trainer, Vokabeltest, Zuordnen, Dialog)
    antwort({ ok, ...f }){
      if(!runden){
        const alt = offen.get(th.u);
        if(alt && Date.now() - alt.letzte < PAUSE) l = alt; else if(l.n) l = leer();
        offen.set(th.u, l);
      }
      l.n++; if(ok) l.ok++; else l.f.push(fehler(f));
      l.fertig = true; schicken(th, l);
    },
    // eine ganze Blitzrunde
    runde({ n, ok, falsch }){ if(!n) return; l = leer(); Object.assign(l, { n, ok, fertig: true, f: falsch.map(fehler) }); schicken(th, l); }
  };
}
// Prüfung, Klassenarbeit, Wiederholung einer Etappe
export function meldePruefung({ art, titel, n, ok, falsch, themen = [] }){
  const l = leer(), namen = art === 'ka' ? [...new Set(themen.map(kurz))] : [];
  Object.assign(l, { n, ok, fertig: true, art: 'arbeit', f: falsch.map(fehler).slice(0, 8) });
  schicken({ u: `pruefung:${art}:${kurz(titel)}`, t: namen.length && namen.length < 4 ? `${kurz(titel)}: ${namen.join(', ')}` : kurz(titel), th: namen.join(', '), st: '' }, l);
}
// Schreibaufgabe: nur, dass sie geschafft ist – der Text bleibt auf dem Gerät
export function meldeText(entry){ const l = leer(); l.fertig = true; schicken(thema(entry.key), l); }

// Bestwerte und Blitzrunden von vor dem Verbinden, nur wenn der Schüler sie mitschicken will
function frueheres(){
  const l = [];
  const dazu = (id, z, n, ok) => { const e = entryByKey(id.split('/').slice(0, 3).join('/')) || (id.startsWith('tagesmix/') && entries.find(x => x.type === 'daily'));
    if(e && n > 0 && z > 0) l.push({ i: `e:${id}:${z}`, u: e.key, t: kurz(e.title), th: text(e.areaTitle), st: STUFE[id.split('/')[4]] || '', z, d: 0, n, ok: Math.min(ok, n), fertig: true, ...(e.type === 'exam' ? { art: 'arbeit' } : {}) }); };
  for(const [id, r] of Object.entries(store.progressAll())) dazu(id, +r.t, r.total, r.best || 0);
  for(const [id, runden] of Object.entries(store.blitzAll())) for(const r of runden) dazu(id, r.t, r.ok + r.bad, r.ok);
  return l;
}
export function verbindeMelden(){
  const los = () => window.LPMelden.fruehere(X, frueheres);
  if(window.LPMelden) los(); else addEventListener('lp-melden-bereit', los, { once: true });
}
