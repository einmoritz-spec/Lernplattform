// Klassenarbeits-Bausteine aus vorhandenen Übungs-Trainern

import { mitSamen } from '../../core/samen.js';
import { TRAINER } from '../../daten.js';
import { GENERISCH } from './generisch-liste.js';
import { auswahl } from '../gemeinsam.js';

const EXTRA = {
  prozentrechnung: () => import('./extra/prozentrechnung.js'),
  'quadratische-gleichungen-und-funktionen': () => import('./extra/quadratische-gleichungen-und-funktionen.js'),
  'satzgruppe-des-pythagoras': () => import('./extra/satzgruppe-des-pythagoras.js'),
  'lineare-funktionen': () => import('./extra/lineare-funktionen.js'),
  'gleichungen-und-ungleichungen': () => import('./extra/gleichungen-und-ungleichungen.js'),
  brueche: () => import('./extra/brueche.js'),
  trigonometrie: () => import('./extra/trigonometrie.js'),
  wahrscheinlichkeit: () => import('./extra/wahrscheinlichkeit.js'),
  differentialrechnung: () => import('./extra/differentialrechnung.js'),
  'potenzen-und-logarithmen': () => import('./extra/potenzen-und-logarithmen.js'),
  'kreise': () => import('./extra/kreise.js'),
  'koerper': () => import('./extra/koerper.js'),
  'integralrechnung': () => import('./extra/integralrechnung.js'),
  'aehnlichkeit': () => import('./extra/aehnlichkeit.js'),
  'rationale-zahlen-und-wurzeln': () => import('./extra/rationale-zahlen-und-wurzeln.js'),
  'arbeiten-mit-variablen': () => import('./extra/arbeiten-mit-variablen.js'),
  'winkelbeziehungen': () => import('./extra/winkelbeziehungen.js'),
  'dreiecke-und-vierecke': () => import('./extra/dreiecke-und-vierecke.js'),
  'proportionalitaet': () => import('./extra/proportionalitaet.js'),
  'funktionsklassen': () => import('./extra/funktionsklassen.js'),
  'binomialverteilung': () => import('./extra/binomialverteilung.js'),
  'daten-darstellen': () => import('./extra/daten-darstellen.js'),
  'natuerliche-zahlen': () => import('./extra/natuerliche-zahlen.js'),
  'einfache-gleichungen': () => import('./extra/einfache-gleichungen.js'),
  'groessen': () => import('./extra/groessen.js'),
  'dezimalbrueche': () => import('./extra/dezimalbrueche.js'),
  'umfang-flaeche-volumen': () => import('./extra/umfang-flaeche-volumen.js'),
  'geraden-und-ebenen': () => import('./extra/geraden-und-ebenen.js'),
  'kreise-in-koordinaten': () => import('./extra/kreise-in-koordinaten.js'),
  'grenzwerte-und-aenderungsraten': () => import('./extra/grenzwerte-und-aenderungsraten.js'),
  'mehrstufige-zufallsversuche': () => import('./extra/mehrstufige-zufallsversuche.js'),
  'haeufigkeitsverteilungen': () => import('./extra/haeufigkeitsverteilungen.js'),
  'zufallsgroessen': () => import('./extra/zufallsgroessen.js'),
  'bedingte-wahrscheinlichkeit': () => import('./extra/bedingte-wahrscheinlichkeit.js'),
  'normalverteilung-und-intervalle': () => import('./extra/normalverteilung-und-intervalle.js'),
};

// Zuordnung der zusätzlichen Aufgaben zu Unterthemen (Trainern); ohne Eintrag gelten sie als gemischt
const TEIL_THEMA = {
  prozentrechnung: 'prozent', koerper: 'koerper', trigonometrie: 'trigonometrie', 'daten-darstellen': 'kenngroessen',
  'mehrstufige-zufallsversuche': 'baumdiagramm', zufallsgroessen: 'erwartungswert', binomialverteilung: 'binomial',
  'normalverteilung-und-intervalle': 'normalverteilung', kreise: 'kreis', 'grenzwerte-und-aenderungsraten': 'aenderungsraten', 'gleichungen-und-ungleichungen': 'gleichungen', 'arbeiten-mit-variablen': 'binomisch',
};
const TEIL = {
  'natuerliche-zahlen': { fehler: 'rechenregeln', begruenden: 'teilbarkeit', zuordnen: 'ggtkgv' },
  brueche: { fehler: 'bruchrechnen', begruenden: 'bruchrechnen', zuordnen: 'bruchdezimal' },
  groessen: { fehler: 'einheiten', begruenden: 'massstab', zuordnen: 'einheiten' },
  'rationale-zahlen-und-wurzeln': { fehler: 'wurzeln', begruenden: 'wurzeln', zuordnen: 'rationale' },
  'potenzen-und-logarithmen': { fehler: 'potenzen', begruenden: 'potenzen', zuordnen: 'logarithmen' },
  'geraden-und-ebenen': { wahrfalsch: 'lagebeziehungen', begruenden: 'lagebeziehungen', zuordnen: 'lagebeziehungen' },
  'lineare-funktionen': { fehler: 'steigung', begruenden: 'schnittpunkt', zuordnen: 'steigung' },
  'quadratische-gleichungen-und-funktionen': { fehler: 'quadratische-gleichungen', begruenden: 'quadratische-gleichungen', zuordnen: 'parabeln' },
  funktionsklassen: { fehler: 'exponentialfunktionen', begruenden: 'exponentialfunktionen' },
  differentialrechnung: { fehler: 'ableiten', begruenden: 'kurvendiskussion', zuordnen: 'ableiten' },
  integralrechnung: { fehler: 'flaechen', begruenden: 'flaechen', zuordnen: 'stammfunktionen' },
  wahrscheinlichkeit: { fehler: 'laplace', begruenden: 'laplace', zuordnen: 'laplace' },
};
const teilVon = (thema, bid) => TEIL_THEMA[thema] || TEIL[thema]?.[bid.split(':').pop()];

// Kurzaufgaben aus den Zeilen von Wahr/Falsch- und Zuordnungs-Aufgaben
function kurzAusReihen(bs) {
  const res = [];
  for (const b of bs.filter((x) => x.typ === 'wahrfalsch' || x.typ === 'zuordnen')) {
    for (let i = 0; i < 3; i++) {
      res.push(Object.assign(() => {
        const a = b.erzeuge();
        const st = a.naechster({ antworten: {}, nr: 0, tipps: 0 });
        const rs = st?.eingabe?.reihen;
        if (!rs || !st._soll) return null;
        const k = i % rs.length, r = rs[k], soll = st._soll[k];
        const o = r.optionen.find((x) => String(x.id) === String(soll));
        const lab = r.label.replace(/^\d+\.\s*/, '');
        if (b.typ === 'wahrfalsch') return { ...auswahl(`Wahr oder falsch? ${lab}`, ['wahr', 'falsch'], soll === 'w' ? 0 : 1, { mischen: false, loesung: o ? o.text : '' }), id: '', titel: '', p: 1, afb: 1 };
        const ops = r.optionen.map((x) => x.text); const idx = r.optionen.findIndex((x) => String(x.id) === String(soll));
        return { ...auswahl(`${(a.text || 'Ordne zu.').replace(' jeweils', '')} ${lab}`, ops, idx, { loesung: o ? o.text : '' }), id: '', titel: '', p: 1, afb: 1 };
      }, { teil: b.teil }));
    }
  }
  return res;
}

export const hatGenerisch = (id) => !!GENERISCH[id];

const einTex = (t) => (t ? `\\(${[].concat(t).join(',\\quad ')}\\)` : '');

// Kurzaufgabe aus einer leichten Trainer-Aufgabe mit genau einem Schritt (ohne Bild)
function mini(mod, tid) {
  return Object.assign(() => {
    for (let i = 0; i < 12; i++) {
      const a = mod.neueAufgabe(mod.stufen[0]);
      if (a.grafik || a.raum || a.balken) continue;
      const ctx = { antworten: {}, nr: 0, tipps: 0 };
      const s = a.naechster(ctx);
      if (!s) continue;
      ctx.antworten[s.id] = s.loesungWert; ctx.nr++;
      if (a.naechster(ctx)) continue;
      if (s.eingabe.art === 'tabelle' || s.eingabe.art === 'punkte') continue;
      return { ...s, id: '', titel: '', frage: `${/gesucht\?$/.test(a.text || '') ? '' : a.text || ''} ${einTex(a.tex)} ${s.frage || ''}`.trim(), p: 1, afb: 1 };
    }
    return null;
  }, { teil: tid });
}

// Liefert die Übung überhaupt Kurzaufgaben? Übungen, die immer ein Bild oder mehrere Schritte haben, gar nicht erst
// aufnehmen: Sonst sucht jede Klassenarbeit tausendfach vergeblich danach. Feste Samen, also überall gleich.
const taugt = (f) => [11, 222, 3333].some((sd) => { try { return mitSamen(sd, f); } catch { return false; } });

export async function generischesThema(id) {
  const bausteine = [], kurz = [], trainer = [];
  for (const tid of GENERISCH[id]) {
    let mod;
    try { mod = await TRAINER[tid](); } catch { continue; }
    trainer.push(tid);
    const text = tid.startsWith('text-');
    const n = mod.stufen.length;
    mod.stufen.forEach((stufe, i) => {
      const afb = text ? Math.min(3, 2 + (n > 1 ? Math.round((i * 1) / (n - 1)) : 0)) : 1 + Math.round((i * 2) / Math.max(1, n - 1));
      bausteine.push({ id: `${id}:${tid}:${stufe}`, typ: text ? 'text' : 'rechnen', afb, generisch: true, quelle: { trainer: tid, stufe }, trainer: tid, titel: mod.titel });
    });
    if (!text) { const f = mini(mod, tid); if (taugt(f)) kurz.push(f); }
  }
  if (EXTRA[id]) {
    const x = await EXTRA[id]();
    for (const b of x.bausteine) b.teil ??= teilVon(id, b.id);
    const extraKurz = [...(x.kurz || []), ...(x.bausteine.kurz || [])];
    if (TEIL_THEMA[id]) extraKurz.forEach((f) => { f.teil ??= TEIL_THEMA[id]; });
    bausteine.push(...x.bausteine);
    kurz.push(...extraKurz, ...(x.bausteine.kurz ? [] : kurzAusReihen(x.bausteine)));
  }
  return { bausteine, kurz, trainer };
}
