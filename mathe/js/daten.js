// Lehrplan-Daten laden und durchsuchen (je nach Schulform, siehe schulform.js)
import { istReal, setzeForm, REAL_THEMEN, REAL_TITEL } from './schulform.js';

export const BEREICHE = [
  { id: 'zahlen', kurz: 'Zahlen', farbe: '#d97706' },
  { id: 'raum', kurz: 'Geometrie', farbe: '#0d9488' },
  { id: 'funktionen', kurz: 'Funktionen', farbe: '#2563eb' },
  { id: 'daten', kurz: 'Daten und Zufall', mini: 'Daten', farbe: '#7c3aed' },
];

const ALLE_JAHRGAENGE = [
  { id: '5-6', titel: '5/6', klassen: [5, 6] },
  { id: '7-8', titel: '7/8', klassen: [7, 8] },
  { id: '9', titel: '9', klassen: [9] },
  { id: '10', titel: '10', klassen: [10] },
  { id: '11-12', titel: '11/12', klassen: [11, 12] },
];

// Jahrgänge der gewählten Schulform (die Liste selbst bleibt dieselbe, ihr Inhalt wechselt)
export const JAHRGAENGE = [...ALLE_JAHRGAENGE];
export const jahrgangVon = (klasse) => JAHRGAENGE.find((j) => j.klassen.includes(klasse))?.id || '10';
// Titel eines Jahrgangs, auch wenn es ihn in der gewählten Schulform nicht gibt
export const jgTitel = (id) => ALLE_JAHRGAENGE.find((j) => j.id === id)?.titel || id;
export const klassen = () => JAHRGAENGE.flatMap((j) => j.klassen);
export function schulformSetzen(form) {
  setzeForm(form);
  JAHRGAENGE.splice(0, JAHRGAENGE.length, ...ALLE_JAHRGAENGE.filter((j) => !istReal() || j.id !== '11-12'));
}

// Welche Trainer schon fertig sind
export const TRAINER = {
  // eigene Übungen des Realschulgangs
  koerper78: () => import('./trainer/koerper78/index.js'),
  einsetzungsverfahren: () => import('./trainer/einsetzungsverfahren/index.js'),
  'einfache-potenzfunktionen': () => import('./trainer/einfache-potenzfunktionen/index.js'),
  normalparabeln: () => import('./trainer/normalparabeln/index.js'),
  'einfache-sinusfunktion': () => import('./trainer/einfache-sinusfunktion/index.js'),
  'aehnliche-dreiecke': () => import('./trainer/aehnliche-dreiecke/index.js'),
  abweichung: () => import('./trainer/abweichung/index.js'),
  tabellenkalkulation: () => import('./trainer/tabellenkalkulation/index.js'),
  'diagramme': () => import('./trainer/diagramme/index.js'),
  'haeufigkeiten': () => import('./trainer/haeufigkeiten/index.js'),
  'kombinatorik': () => import('./trainer/kombinatorik/index.js'),
  'streuung': () => import('./trainer/streuung/index.js'),
  'beurteilende-statistik': () => import('./trainer/beurteilende-statistik/index.js'),
  'text-stochastik': () => import('./trainer/text-stochastik/index.js'),
  'text-binomial': () => import('./trainer/text-binomial/index.js'),
  'text-funktionsklassen': () => import('./trainer/text-funktionsklassen/index.js'),
  'text-lineare-funktionen': () => import('./trainer/text-lineare-funktionen/index.js'),
  'text-quadratisch': () => import('./trainer/text-quadratisch/index.js'),
  'text-lgs': () => import('./trainer/text-lgs/index.js'),
  'text-differential': () => import('./trainer/text-differential/index.js'),
  'text-integral': () => import('./trainer/text-integral/index.js'),
  'text-trigonometrie': () => import('./trainer/text-trigonometrie/index.js'),
  'text-gleichungen': () => import('./trainer/text-gleichungen/index.js'),
  'text-koerper': () => import('./trainer/text-koerper/index.js'),
  'text-prozent': () => import('./trainer/text-prozent/index.js'),
  'text-vektoren': () => import('./trainer/text-vektoren/index.js'),
  'potenzfunktionen': () => import('./trainer/potenzfunktionen/index.js'),
  'exponentialfunktionen': () => import('./trainer/exponentialfunktionen/index.js'),
  'sinusfunktionen': () => import('./trainer/sinusfunktionen/index.js'),
  'umkehrfunktion': () => import('./trainer/umkehrfunktion/index.js'),
  'wurzel-log-funktionen': () => import('./trainer/wurzel-log-funktionen/index.js'),
  'quadratische-gleichungen': () => import('./trainer/quadratische-gleichungen/index.js'),
  'parameter-erkennen': () => import('./trainer/parameter-erkennen/index.js'),
  wachstum: () => import('./trainer/wachstum/index.js'),
  ableiten: () => import('./trainer/ableiten/index.js'),
  nullstellen: () => import('./trainer/nullstellen/index.js'),
  kurvendiskussion: () => import('./trainer/kurvendiskussion/index.js'),
  tangente: () => import('./trainer/tangente/index.js'),
  extremwert: () => import('./trainer/extremwert/index.js'),
  steckbrief: () => import('./trainer/steckbrief/index.js'),
  stammfunktionen: () => import('./trainer/stammfunktionen/index.js'),
  flaechen: () => import('./trainer/flaechen/index.js'),
  lgs: () => import('./trainer/lgs/index.js'),
  vektoren: () => import('./trainer/vektoren/index.js'),
  erwartungswert: () => import('./trainer/erwartungswert/index.js'),
  lagebeziehungen: () => import('./trainer/lagebeziehungen/index.js'),
  abstaende: () => import('./trainer/abstaende/index.js'),
  ebenenformen: () => import('./trainer/ebenenformen/index.js'),
  vierfeldertafel: () => import('./trainer/vierfeldertafel/index.js'),
  binomial: () => import('./trainer/binomial/index.js'),
  gleichungen: () => import('./trainer/gleichungen/index.js'),
  trigonometrie: () => import('./trainer/trigonometrie/index.js'),
  potenzen: () => import('./trainer/potenzen/index.js'),
  logarithmen: () => import('./trainer/logarithmen/index.js'),
  expgleichungen: () => import('./trainer/expgleichungen/index.js'),
  terme: () => import('./trainer/terme/index.js'),
  binomisch: () => import('./trainer/binomisch/index.js'),
  prozent: () => import('./trainer/prozent/index.js'),
  steigung: () => import('./trainer/steigung/index.js'),
  geradengleichung: () => import('./trainer/geradengleichung/index.js'),
  schnittpunkt: () => import('./trainer/schnittpunkt/index.js'),
  pythagoras: () => import('./trainer/pythagoras/index.js'),
  koerper: () => import('./trainer/koerper/index.js'),
  rationale: () => import('./trainer/rationale/index.js'),
  wurzeln: () => import('./trainer/wurzeln/index.js'),
  bruchterme: () => import('./trainer/bruchterme/index.js'),
  kreis: () => import('./trainer/kreis/index.js'),
  laplace: () => import('./trainer/laplace/index.js'),
  baumdiagramm: () => import('./trainer/baumdiagramm/index.js'),
  strahlensaetze: () => import('./trainer/strahlensaetze/index.js'),
  parabeln: () => import('./trainer/parabeln/index.js'),
  boxplot: () => import('./trainer/boxplot/index.js'),
  normalverteilung: () => import('./trainer/normalverteilung/index.js'),
  kreisgleichung: () => import('./trainer/kreisgleichung/index.js'),
  aenderungsraten: () => import('./trainer/aenderungsraten/index.js'),
  aufleiten: () => import('./trainer/aufleiten/index.js'),
  rechenregeln: () => import('./trainer/rechenregeln/index.js'),
  teilbarkeit: () => import('./trainer/teilbarkeit/index.js'),
  ggtkgv: () => import('./trainer/ggtkgv/index.js'),
  umkehraufgabe: () => import('./trainer/umkehraufgabe/index.js'),
  bruchrechnen: () => import('./trainer/bruchrechnen/index.js'),
  bruchdezimal: () => import('./trainer/bruchdezimal/index.js'),
  einheiten: () => import('./trainer/einheiten/index.js'),
  massstab: () => import('./trainer/massstab/index.js'),
  dezimal: () => import('./trainer/dezimal/index.js'),
  dreisatz: () => import('./trainer/dreisatz/index.js'),
  flaechen56: () => import('./trainer/flaechen56/index.js'),
  winkelbeziehungen: () => import('./trainer/winkelbeziehungen/index.js'),
  vierecke: () => import('./trainer/vierecke/index.js'),
  kenngroessen: () => import('./trainer/kenngroessen/index.js'),
  'kreiswinkel': () => import('./trainer/kreiswinkel/index.js'),
  'kreistangenten': () => import('./trainer/kreistangenten/index.js'),
  'kreisteile': () => import('./trainer/kreisteile/index.js'),
  'grenzwerte': () => import('./trainer/grenzwerte/index.js'),
  'stetigkeit': () => import('./trainer/stetigkeit/index.js'),
  'linabh': () => import('./trainer/linabh/index.js'),
  'vektorprodukt': () => import('./trainer/vektorprodukt/index.js'),
  'lgs2': () => import('./trainer/lgs2/index.js'),
  'scheitelform': () => import('./trainer/scheitelform/index.js'),
  'parabelgerade': () => import('./trainer/parabelgerade/index.js'),
  'skalarprodukt': () => import('./trainer/skalarprodukt/index.js'),
  'einheitskreis': () => import('./trainer/einheitskreis/index.js'),
  'formeln': () => import('./trainer/formeln/index.js'),
  'kathetensatz': () => import('./trainer/kathetensatz/index.js'),
  'streckung': () => import('./trainer/streckung/index.js'),
  'differentialquotient': () => import('./trainer/differentialquotient/index.js'),
  'newton': () => import('./trainer/newton/index.js'),
  'kreistangente': () => import('./trainer/kreistangente/index.js'),
  'kugel': () => import('./trainer/kugel/index.js'),
  'schnittgerade': () => import('./trainer/schnittgerade/index.js'),
  'grosszahlen': () => import('./trainer/grosszahlen/index.js'),
  'schriftlich': () => import('./trainer/schriftlich/index.js'),
  'ganzezahlen': () => import('./trainer/ganzezahlen/index.js'),
  'bruchteile': () => import('./trainer/bruchteile/index.js'),
  'winkelarten': () => import('./trainer/winkelarten/index.js'),
  'abbildungen': () => import('./trainer/abbildungen/index.js'),
  'dreieckskonstruktion': () => import('./trainer/dreieckskonstruktion/index.js'),
  'koerper56': () => import('./trainer/koerper56/index.js'),
  zahlbereiche: () => import('./trainer/zahlbereiche/index.js'),
  vieta: () => import('./trainer/vieta/index.js'),
  parabelformen: () => import('./trainer/parabelformen/index.js'),
  wurzelterme: () => import('./trainer/wurzelterme/index.js'),
  wurzelgleichungen: () => import('./trainer/wurzelgleichungen/index.js'),
  pythagoras2: () => import('./trainer/pythagoras2/index.js'),
  beschraenkt: () => import('./trainer/beschraenkt/index.js'),
  ereignisse: () => import('./trainer/ereignisse/index.js'),
  ganzrational: () => import('./trainer/ganzrational/index.js'),
  bruchgl2: () => import('./trainer/bruchgl2/index.js'),
  pyramidenstumpf: () => import('./trainer/pyramidenstumpf/index.js'),
  determinante: () => import('./trainer/determinante/index.js'),
  strecketeilen: () => import('./trainer/strecketeilen/index.js'),
  montecarlo: () => import('./trainer/montecarlo/index.js'),
  ungleichungen: () => import('./trainer/ungleichungen/index.js'),
  dreieckspunkte: () => import('./trainer/dreieckspunkte/index.js'),
  expneg: () => import('./trainer/expneg/index.js'),
  pascal: () => import('./trainer/pascal/index.js'),
  geradenlage: () => import('./trainer/geradenlage/index.js'),
  funktionsbegriff: () => import('./trainer/funktionsbegriff/index.js'),
  gebrochenrational: () => import('./trainer/gebrochenrational/index.js'),
  aussagen: () => import('./trainer/aussagen/index.js'),
  lgsparam: () => import('./trainer/lgsparam/index.js'),
  drehung: () => import('./trainer/drehung/index.js'),
  roemisch: () => import('./trainer/roemisch/index.js'),
  binaer: () => import('./trainer/binaer/index.js'),
  zahlenfolgen: () => import('./trainer/zahlenfolgen/index.js'),
  koordinaten: () => import('./trainer/koordinaten/index.js'),
  gemischtezahlen: () => import('./trainer/gemischtezahlen/index.js'),
  stellenwert: () => import('./trainer/stellenwert/index.js'),
  parallelogramm: () => import('./trainer/parallelogramm/index.js'),
  prisma56: () => import('./trainer/prisma56/index.js'),
  zuordnungen: () => import('./trainer/zuordnungen/index.js'),
  kreisdiagramm: () => import('./trainer/kreisdiagramm/index.js'),
  zahlenstrahl: () => import('./trainer/zahlenstrahl/index.js'),
  intervalle: () => import('./trainer/intervalle/index.js'),
  linien: () => import('./trainer/linien/index.js'),
  symmetrie: () => import('./trainer/symmetrie/index.js'),
  zufall56: () => import('./trainer/zufall56/index.js'),
  rotationsvolumen: () => import('./trainer/rotationsvolumen/index.js'),
  hypothesentest: () => import('./trainer/hypothesentest/index.js'),
  matrizen: () => import('./trainer/matrizen/index.js'),
  markow: () => import('./trainer/markow/index.js'),
  dgl: () => import('./trainer/dgl/index.js'),
  baumbedingt: () => import('./trainer/baumbedingt/index.js'),
  vierfeldziehen: () => import('./trainer/vierfeldziehen/index.js'),
  graphzuordnen: () => import('./trainer/graphzuordnen/index.js'),
  wuerfel: () => import('./trainer/wuerfel/index.js'),
  drehwinkel: () => import('./trainer/drehwinkel/index.js'),
  'fehlersuche': () => import('./trainer/fehlersuche/index.js'),
  'text-lgs2': () => import('./trainer/text-lgs2/index.js'),
  'ableitungsgraph': () => import('./trainer/ableitungsgraph/index.js'),
  'bestimmtes-integral': () => import('./trainer/bestimmtes-integral/index.js'),
  'betragsgleichungen': () => import('./trainer/betragsgleichungen/index.js'),
  'dreiecke': () => import('./trainer/dreiecke/index.js'),
  'funktionen-veraendern': () => import('./trainer/funktionen-veraendern/index.js'),
  'funktionenscharen': () => import('./trainer/funktionenscharen/index.js'),
  'geraden-raum': () => import('./trainer/geraden-raum/index.js'),
  'histogramm': () => import('./trainer/histogramm/index.js'),
  'koerperdarstellung': () => import('./trainer/koerperdarstellung/index.js'),
  'lineare-eigenschaften': () => import('./trainer/lineare-eigenschaften/index.js'),
  'schnittwinkel': () => import('./trainer/schnittwinkel/index.js'),
  'terme56': () => import('./trainer/terme56/index.js'),
  'text-brueche': () => import('./trainer/text-brueche/index.js'),
  'text-groessen': () => import('./trainer/text-groessen/index.js'),
  'text-natuerlich': () => import('./trainer/text-natuerlich/index.js'),
  'text-normalverteilung': () => import('./trainer/text-normalverteilung/index.js'),
  'text-pythagoras': () => import('./trainer/text-pythagoras/index.js'),
  'text-wahrscheinlichkeit': () => import('./trainer/text-wahrscheinlichkeit/index.js'),
  'trig-gleichungen': () => import('./trainer/trig-gleichungen/index.js'),
};

const daten = {}, real = {};
export async function laden() {
  await Promise.all(BEREICHE.map(async (b) => {
    const r = await fetch(`data/themen/${b.id}.json`);
    daten[b.id] = await r.json();
    Object.assign(b, { titel: daten[b.id].titel });
  }));
  realBauen();
  return daten;
}
// Realschulthemen: Titel der Übungen aus den Gymnasialthemen übernehmen, wenn es keinen eigenen gibt
function realBauen() {
  const titel = {};
  for (const b of BEREICHE) for (const t of daten[b.id].themen) for (const m of t.module) if (m.id) titel[m.id] ??= m.titel;
  for (const b of BEREICHE) {
    real[b.id] = { titel: daten[b.id].titel, themen: REAL_THEMEN[b.id].map((t) => ({
      ...t, module: t.module.map((m) => (m.startsWith('w:') ? { titel: m.slice(2), art: 'werkzeug' } : { titel: REAL_TITEL[m] || titel[m] || m, art: 'trainer', id: m })),
    })) };
  }
}

const liste = (d) => BEREICHE.flatMap((b) => d[b.id].themen.map((t) => ({ ...t, bereich: b.id })));
export const bereich = (id) => (istReal() ? real : daten)[id];
export const alleThemen = () => liste(istReal() ? real : daten);
export const andereThemen = () => liste(istReal() ? daten : real);
const suchThema = (p) => alleThemen().find(p) || andereThemen().find(p);
// Thema mit dieser id, auch wenn es zur anderen Schulform gehört (alte Einträge im Verlauf, geteilte Links)
export const thema = (id) => suchThema((t) => t.id === id);
// Thema, in dem eine Übung steht
export const themaMit = (uebung) => suchThema((t) => t.module.some((m) => m.id === uebung));
// Entsprechendes Thema in der gewählten Schulform (oder null)
export function themaHier(id) {
  const t = thema(id);
  if (!t || istReal() === id.startsWith('r-')) return t || null;
  return alleThemen().find((x) => (istReal() ? x.basis === id : x.id === t.basis)) || null;
}
export const istFertig = (m) => !!(m.id && TRAINER[m.id]);
