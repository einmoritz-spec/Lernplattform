// Aufbau der Prüfungen: Arten, Namen der Aufgaben, Wahlaufgabe
// x: 'pr' = ganze Probeprüfung, 'pr1' = nur Teil 1, 'pra' = einzelne Aufgaben üben
import { PFLICHT, WAHL } from './teil2.js';
import { mischen } from '../trainer/gemeinsam.js';

export const TITEL = { pr: 'Probeprüfung', pr1: 'Prüfungsteil 1', pra: 'Prüfungsaufgaben' };
export const PUNKTE = 40;
export const TEIL1_MIN = 20, TEIL2_MIN = 160;
const ERSTE_WAHL = 4; // Teil 1, drei Pflichtaufgaben, dann drei Wahlaufgaben

const samen = () => Math.floor(Math.random() * 2 ** 31);
const basis = (x, d, h, m, p) => ({ x, themen: [], teile: {}, d, n: 'standard', h, m, p: p.map((id) => [id, samen()]) });
// Zwei weitere Pflichtaufgaben und drei Wahlaufgaben, möglichst ohne Doppelung im Inhalt
const AEHNLICH = { quadratisch: ['rechteck'], trapez: ['vermessung'], schatten: [], kerze: ['pyramide'], lgs: ['tarife'], dreieck: [], gluecksrad: [] };
const GEOMETRIE = ['trapez', 'schatten', 'dreieck', 'kerze'];
export function neuePruefung() {
  const geo = mischen(GEOMETRIE)[0], andere = mischen(PFLICHT.map(([id]) => id).filter((id) => !GEOMETRIE.includes(id)))[0];
  const weg = [...AEHNLICH[geo], ...AEHNLICH[andere]];
  const wahl = mischen(WAHL.map(([id]) => id).filter((id) => !weg.includes(id))).slice(0, 3);
  return basis('pr', 180, 'pr', 'arbeit', ['pr:teil1', 'pr:a1', ...mischen([geo, andere]).map((id) => `pr:p-${id}`), ...wahl.map((id) => `pr:w-${id}`)]);
}
export const nurTeil1 = () => basis('pr1', 20, 'ohne', 'arbeit', ['pr:teil1']);
export const einzelne = (id) => basis('pra', 30, 'tr', 'ueben', [id]);

export const istPruefung = (b) => !!TITEL[b?.x];
export const istWahl = (b, i) => b.x === 'pr' && i >= ERSTE_WAHL;
export function nameVon(b, i) {
  if (b.namen) return b.namen[i];
  if (b.x === 'pr1') return 'Teil 1';
  if (b.x === 'pr') return i === 0 ? 'Teil 1' : istWahl(b, i) ? `Wahlaufgabe ${i - ERSTE_WAHL + 1}` : `Aufgabe ${i}`;
  return `Aufgabe ${i + 1}`;
}

// Für die Bewertung zählt von den Wahlaufgaben nur die gewählte
export function gewertet(b, antworten = {}, wahl = null) {
  if (b.x !== 'pr') return { b, antworten };
  const da = b.aufgaben.map((_, i) => i).filter((i) => !istWahl(b, i) || i === ERSTE_WAHL + (wahl ?? 0));
  const neu = {};
  da.forEach((alt, i) => b.aufgaben[alt].teile.forEach((_, j) => { const a = antworten[`${alt}:${j}`]; if (a != null) neu[`${i}:${j}`] = a; }));
  return { b: { ...b, aufgaben: da.map((i) => b.aufgaben[i]), namen: da.map((i) => (istWahl(b, i) ? 'Wahlaufgabe' : nameVon(b, i))) }, antworten: neu };
}
