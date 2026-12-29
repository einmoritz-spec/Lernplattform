// Kurzschreibweise der Themen (themen/*.js) → Format des Gerüsts (gemeinsam/nawi/ANLEITUNG.md). Beschreibung: docs/INHALTE.md
import { de, tz, z as zz, mische } from '../../gemeinsam/nawi/js/kern.js';
import { alles } from './schrift.js';
import { ELEMENTE, element, schalen } from './kern/elemente.js';
import { leseFormel } from './kern/formel.js';
import { leseGleichung } from './kern/gleichung.js';
import { mitErklaerung, erklaereFormel } from './erklaeren.js';
import { BILDER } from '../bilder.js';

/* ---------- Aufgaben: Stufe 1 bis 3, Frage, Lösung ---------- */
export const w = (st, frage, richtig, falsch, erkl) => ({ st, a: { frage, richtig, falsch, erkl } });
export const m = (st, frage, richtig, falsch, erkl) => ({ st, a: { frage, richtig, falsch, erkl, mehrere: true } });
// Zuordnen; stehen rechts nur wenige verschiedene Begriffe, wird daraus Sortieren
export const z = (st, frage, paare, erkl) => {
  const rechts = [...new Set(paare.map((p) => p[1]))];
  if (rechts.length === paare.length && paare.length > 2) return { st, a: { art: 'zuordnen', frage, paare, erkl } };
  return { st, a: { art: 'sortieren', frage, gruppen: Object.fromEntries(rechts.map((r) => [r, paare.filter((p) => p[1] === r).map((p) => p[0])])), erkl } };
};
export const r = (st, frage, folge, erkl) => ({ st, a: { art: 'reihenfolge', frage, folge, erkl } });
export const n = (st, frage, wert, einheit, erkl, tol = 0.02, mehr = {}) => ({ st, a: { art: 'zahl', frage, wert, einheit, erkl, tol, st: Math.abs(wert) >= 100 ? 1 : Math.abs(wert) < 0.01 ? 6 : Math.abs(wert) < 1 ? 4 : 2, ...mehr } });
export const l = (st, frage, woerter, erkl) => ({ st, a: { art: 'wort', frage, woerter, erkl } });
export const f = (st, frage, formel, erkl) => ({ st, a: { art: 'formel', frage, formel, erkl } });
export const g = (st, frage, gleichung, erkl) => ({ st, a: { art: 'gleichung', frage, gleichung, erkl } });
export const o = (st, frage, muster, punkte) => ({ st, a: { art: 'offen', frage, muster, punkte } });

/* ---------- Zufall und Rechnen für Generatoren ---------- */
const MASSE = { H: 1, He: 4, Li: 7, C: 12, N: 14, O: 16, F: 19, Na: 23, Mg: 24.3, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Ti: 48, Cr: 52, Mn: 55, Fe: 56, Ni: 58.7, Cu: 63.5, Zn: 65.4, Br: 80, Ag: 108, I: 127, Ba: 137, Pb: 207 };
export const atome = (x) => leseFormel(x).atome;
export const M = (x) => +Object.entries(atome(x)).reduce((s, [e, k]) => s + MASSE[e] * k, 0).toFixed(3);
const Z = {
  int: zz.ganz, aus: zz.aus, mische,
  z: (x, st = 3) => de(x, st), t: (x, st = 3) => tz(x, st), M, atome,
  Mweg: (x) => Object.entries(atome(x)).map(([e, k]) => (k > 1 ? `${k} · ${de(MASSE[e])}` : de(MASSE[e]))).join(' + ') + ` = ${de(M(x), 1)}`,
  schalen,
  element: (a, b, ok = () => true) => zz.aus(ELEMENTE.filter((e) => e.z >= a && e.z <= b && ok(e))),
  andere: (e, k, a, b) => mische(ELEMENTE.filter((x) => x.z >= a && x.z <= b && x !== e)).slice(0, k).map((x) => x.name),
};
export const zuf = (st, bau) => ({ st, a: () => bau(Z).a });

/* ---------- Übungen, die aus Listen entstehen ---------- */
// fakten: [[richtig, falsch], …] → Aussagen beurteilen. Zu jeder falschen Aussage gehört die Berichtigung.
function faktenUebung(fakten) {
  const warum = (l) => Object.fromEntries(l.map(([a, b]) => [b, `Richtig ist: ${a}`]));
  const berichtigt = (l) => `Zu den falschen Aussagen: ${l.map((x) => x[0]).join(' ')}`;
  const bau = (k, wahr, erkl) => () => { const p = mische(fakten).slice(0, k), ri = p.slice(0, wahr), fa = p.slice(wahr); return { ri, fa, erkl }; };
  return {
    id: 'aussagen', titel: 'Aussagen prüfen', text: 'Was stimmt, was ist ein Irrtum?',
    leicht: [() => { const { ri, fa } = bau(3, 1)(); return { frage: 'Welche Aussage stimmt?', richtig: ri[0][0], falsch: fa.map((x) => x[1]), warum: warum(fa), erkl: berichtigt(fa) }; }],
    mittel: [() => { const { ri, fa } = bau(4, 3)(); return { frage: 'Welche Aussage ist falsch?', richtig: fa[0][1], falsch: ri.map((x) => x[0]), erkl: `Richtig ist: ${fa[0][0]}` }; }],
    schwer: [() => { const k = Math.min(5, fakten.length), { ri, fa } = bau(k, zz.ganz(2, k - 1))(); return { frage: 'Welche Aussagen stimmen?', richtig: ri.map((x) => x[0]), falsch: fa.map((x) => x[1]), warum: warum(fa), erkl: berichtigt(fa), mehrere: true }; }],
  };
}
const SCHWER = (t) => { const g = leseGleichung(t); return [...g.links, ...g.rechts].reduce((s, x) => s + x.n, 0); };
// Ganze Gleichungen selbst aufstellen: leicht mit allen Stoffen, mittel mit den Ausgangsstoffen, schwer nur mit dem Vorgang.
// Nicht dabei sind Ionengleichungen und Vorgänge, deren Produkte aus der Beschreibung nicht hervorgehen.
const UNKLAR = /Thermit|Chloralkali|Abgas|Stickstoffdioxid|Ammoniumnitrat|Stickstoffmonooxid|Magnetit|Pyrit|chlorat|geröstet|Fotosynthese|Gärung|akku|Zelle|Kupfer-Ionen|weiter oxidiert|Oxid und Wasser/;
function aufstellen(gleichungen) {
  const gut = gleichungen.filter(([v, t]) => !/\^|e-/.test(t) && !UNKLAR.test(v)).sort((a, b) => SCHWER(a[1]) - SCHWER(b[1]));
  if (gut.length < 4) return null;
  const bau = (hilfe) => gut.map(([v, t]) => {
    const G = leseGleichung(t), l = (s) => s.map((x) => `{${x.f}}`).join(', '), aus = `Links ${G.links.length > 1 ? 'stehen' : 'steht'} ${l(G.links).replace(/, (?=[^,]*$)/, ' und ')}.`;
    const h = hilfe === 2 ? ` Beteiligt sind ${l(mische([...G.links, ...G.rechts]))}.` : hilfe === 1 ? ` ${aus}` : '';
    return { art: 'reaktion', frage: `${v.replace(/\.$/, '')}. Schreibe die ganze Gleichung.${h}`, gleichung: t, tipp: hilfe ? 'Erst alle Formeln notieren, dann die Atome zählen. Verändert werden nur die Zahlen vor den Formeln.' : aus };
  });
  return { id: 'aufstellen', titel: 'Gleichungen aufstellen', text: 'Selbst schreiben, vom Stoff bis zu den Zahlen', leicht: bau(2), mittel: bau(1), schwer: bau(0) };
}
// stoffe: [[Name, Formel], …], gleichungen: [[Vorgang, Gleichung], …]
function formelUebung(stoffe = [], gleichungen = []) {
  const u = { id: 'formeln', titel: stoffe.length ? gleichungen.length ? 'Formeln und Gleichungen' : 'Formeln' : 'Gleichungen ausgleichen', text: stoffe.length ? 'Namen, Formeln, Reaktionen' : 'Mit den kleinsten ganzen Zahlen' };
  const gl = [...gleichungen].sort((a, b) => SCHWER(a[1]) - SCHWER(b[1])).map(([v, t]) => ({ art: 'gleichung', frage: `${v.replace(/\.$/, '')}. Gleiche aus.`, gleichung: t }));
  const paare = () => { const l = mische(stoffe).slice(0, 4); return { art: 'zuordnen', frage: 'Welche Formel gehört zu welchem Stoff?', paare: l.map(([a, b]) => [a, `{${b.split('|')[0]}}`]), text: l.map((x) => x[0]).join() }; };
  const schreib = stoffe.map(([a, b]) => ({ art: 'formel', frage: `Schreibe die Formel: **${a}**`, formel: b }));
  const name = () => { const l = mische(stoffe).slice(0, 4); return { frage: `Wie heißt der Stoff {${l[0][1].split('|')[0]}}?`, richtig: l[0][0], falsch: l.slice(1).map((x) => x[0]), erkl: erklaereFormel(l[0][1].split('|')[0]) }; };
  if (stoffe.length) { u.leicht = [paare, name]; u.mittel = schreib; u.schwer = gl.length > 2 ? gl : [...schreib, ...gl]; } else { const k = Math.min(gl.length, Math.max(6, Math.ceil(gl.length / 3))), h = Math.floor((gl.length - k) / 2); u.leicht = gl.slice(0, k); u.mittel = gl.slice(h, h + k); u.schwer = gl.slice(-k); }
  return u;
}

/* ---------- Thema ---------- */
const bild = (b) => { const x = typeof b === 'string' ? BILDER[b] : b; if (!x) throw new Error(`Bild ${b} fehlt in bilder.js`); return { art: x.punkte ? 'punkte' : 'bild', ...x }; };
export function thema(t) {
  const abschnitte = t.abschnitte.map((a) => ({ titel: a.t, teile: [
    ...(a.x ? a.x.split('\n\n') : []),
    ...(a.formel ? [{ art: 'formel', tex: a.formel[0], groessen: a.formel[1]?.length ? a.formel[1] : undefined }] : []),
    ...(a.tab ? [{ art: 'tabelle', kopf: a.tab[0], zeilen: a.tab.slice(1) }] : []),
    ...(a.bild ? [a.bild].flat().map(bild) : []),
    ...(a.modul || a.m ? [{ art: 'modul', id: (a.modul || a.m)[0], opt: (a.modul || a.m)[1] || {} }] : []),
    ...(a.bsp ? [{ art: 'beispiel', aufgabe: a.bsp[0], schritte: a.bsp[1] }] : []),
    ...(a.mehr ? [{ art: 'mehr', titel: a.mehr[0], teile: [a.mehr[1]].flat() }] : []),
    ...(a.frage ? [{ art: 'frage', aufgabe: a.frage.a }] : []),
  ] }));
  // Irrtümer stehen am Ende der Erklärung
  if (t.fehler?.length) abschnitte.push({ titel: 'Häufige Irrtümer', teile: t.fehler.map(([falsch, richtig]) => ({ art: 'irrtum', falsch, richtig })) });
  const stufen = { leicht: 1, mittel: 2, schwer: 3 }, haupt = { id: 'wissen', titel: t.uebung || 'Verstehen und anwenden', text: 'Fragen, Rechnungen und Begründungen' }, fakten = t.fakten && faktenUebung(t.fakten);
  for (const [k, st] of Object.entries(stufen)) {
    haupt[k] = t.aufgaben.filter((a) => a.st === st).map((a) => a.a);
    // Runden mit weniger als sechs festen Aufgaben füllen Aussagen auf
    if (fakten && haupt[k].length < 6 && !haupt[k].some((a) => typeof a === 'function')) haupt[k].push(...fakten[k]);
  }
  return alles({
    einstieg: t.einstieg, abschnitte,
    versuche: (t.versuche || []).map((v) => ({ titel: v.t, frage: v.art, sicherheit: v.sicher || v.g, material: v.mat, schritte: v.d, bild: v.bild && { ...bild(v.bild), art: undefined }, beobachtung: v.b, auswertung: [v.a] })),
    merken: t.merke.map((x) => (Array.isArray(x) ? { titel: x[0], text: x[1] } : { titel: 'Merke', text: x })),
    uebungen: mitErklaerung([haupt, ...(t.stoffe || t.gleichungen ? [formelUebung(t.stoffe, t.gleichungen), aufstellen(t.gleichungen || [])].filter(Boolean) : []), ...(fakten ? [fakten] : [])]),
    quellen: t.quellen,
  });
}
