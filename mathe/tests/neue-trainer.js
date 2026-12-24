// Neue Trainer (Kreise, Grenzwerte, Stetigkeit, lineare Abhängigkeit, Vektorprodukt, LGS mit zwei Variablen):
// jede Aufgabe mit den Sollwerten durchlaufen, Rückmeldungen und Texte prüfen
import { mitSamen } from '../js/core/samen.js';

const IDS = ['drehwinkel', 'wuerfel', 'baumbedingt', 'vierfeldziehen', 'graphzuordnen', 'rotationsvolumen', 'hypothesentest', 'matrizen', 'markow', 'dgl', 'intervalle', 'linien', 'symmetrie', 'zufall56', 'zahlenstrahl', 'stellenwert', 'parallelogramm', 'prisma56', 'zuordnungen', 'kreisdiagramm', 'roemisch', 'binaer', 'zahlenfolgen', 'koordinaten', 'gemischtezahlen', 'funktionsbegriff', 'gebrochenrational', 'aussagen', 'lgsparam', 'drehung', 'ungleichungen', 'dreieckspunkte', 'expneg', 'pascal', 'geradenlage', 'bruchgl2', 'pyramidenstumpf', 'determinante', 'strecketeilen', 'montecarlo', 'vieta', 'parabelformen', 'wurzelterme', 'wurzelgleichungen', 'pythagoras2', 'beschraenkt', 'ereignisse', 'ganzrational', 'zahlbereiche', 'grosszahlen', 'schriftlich', 'ganzezahlen', 'bruchteile', 'winkelarten', 'abbildungen', 'dreieckskonstruktion', 'koerper56', 'differentialquotient', 'newton', 'kreistangente', 'kugel', 'schnittgerade', 'formeln', 'kathetensatz', 'streckung', 'einheitskreis', 'scheitelform', 'parabelgerade', 'skalarprodukt', 'fehlersuche', 'kreiswinkel', 'kreistangenten', 'kreisteile', 'grenzwerte', 'stetigkeit', 'linabh', 'vektorprodukt', 'lgs2', 'text-lgs2'];
let fehler = 0, n = 0;
const melde = (...x) => { fehler++; if (fehler < 15) console.log('✗', ...x); };
const kaputt = (s) => /NaN|undefined|Infinity|\[object|e[+-]\d/.test(String(s ?? ''));

function antwort(s) {
  const e = s.eingabe;
  if (e.art === 'auswahl') return s._soll;
  if (e.art === 'reihen') return s._soll;
  if (e.art === 'ziehen') return s._soll;
  if (s._term) return { t: s._term };
  if (e.art === 'felder') return Object.fromEntries(e.felder.map((f, i) => [f.name, String(+(+s._soll[i]).toFixed(4)).replace('.', ',')]));
  throw new Error(`Eingabe ${e.art}`);
}
function falsch(s) {
  const e = s.eingabe;
  if (e.art === 'auswahl') return e.optionen.find((o) => o.id !== s._soll)?.id;
  if (e.art === 'reihen') return null;
  if (e.art === 'ziehen') { const k = e.karten[0].id; return { ...s._soll, [k]: e.bereiche.find((b) => b.id !== s._soll[k]).id }; }
  if (s._term) return { t: `${s._term}+1` };
  return Object.fromEntries(e.felder.map((f, i) => [f.name, String(+s._soll[i] + (i ? 3.1 : 7.3))]));
}

for (const id of IDS.filter((x) => !process.env.NUR || process.env.NUR.split(',').includes(x))) {
  const mod = await import(`../js/trainer/${id}/index.js`);
  if (!mod.titel || mod.stufen?.length !== 3) melde(id, 'titel/stufen');
  if (mod.arten && !mod.arten.every((x) => x.id && x.titel)) melde(id, 'arten');
  for (const art of [undefined, ...(mod.arten || []).map((x) => x.id), ...(mod.arten ? ['mix'] : [])]) for (const stufe of mod.stufen) for (let i = 0; i < (art ? 40 : 250); i++) {
    const samen = 1000 + i;
    const a = mitSamen(samen, () => mod.neueAufgabe(stufe, art));
    const b = mitSamen(samen, () => mod.neueAufgabe(stufe, art));
    if (JSON.stringify([a.text, a.tex]) !== JSON.stringify([b.text, b.tex])) melde(id, stufe, 'nicht reproduzierbar');
    if (kaputt(a.text) || kaputt(JSON.stringify(a.tex))) melde(id, stufe, 'Text', a.text, a.tex);
    const ctx = { antworten: {}, nr: 0 };
    let s, k = 0;
    while ((s = a.naechster(ctx))) {
      n++; k++;
      if (!s.tipps?.length || !s.loesung) melde(id, stufe, s.id, 'Tipp/Lösung fehlt');
      if (kaputt(s.loesung) || kaputt(s.frage) || s.tipps.some(kaputt)) melde(id, stufe, s.id, 'Text', s.loesung, s.frage);
      const f = falsch(s);
      if (f != null && s.pruefe(f, ctx).ok) melde(id, stufe, s.id, 'falsche Antwort akzeptiert', JSON.stringify(f));
      const w = antwort(s), r = s.pruefe(w, ctx);
      if (!r.ok) { melde(id, stufe, s.id, JSON.stringify(w), r.hinweis, a.tex); break; }
      ctx.antworten[s.id] = r.wert ?? s.loesungWert; ctx.nr++;
      const g = a.nachSchritt?.(s.id, ctx);
      if (g && kaputt(JSON.stringify((g.texte || []).map((t) => t.text)))) melde(id, stufe, s.id, 'Skizze', JSON.stringify(g.texte));
    }
    if (k < (id === 'fehlersuche' ? 1 : 2)) melde(id, stufe, 'zu wenige Schritte', k);
  }
}
// Klassenarbeit nur aus den neuen Unterthemen: zusammenstellen und mit Musterantworten voll bewerten
const { plane, baue } = await import('../js/arbeit/zusammenstellen.js');
const { bewerte } = await import('../js/arbeit/bewertung.js');
const { unterthemen } = await import('../js/arbeit/bausteine.js');
const fmt = (v) => String(+(+v).toFixed(6)).replace('.', ',');
const UNTER = { 'quadratische-gleichungen-und-funktionen': ['bruchgl2', 'vieta', 'parabelformen', 'scheitelform', 'parabelgerade'], 'potenzen-und-logarithmen': ['expneg', 'wurzelterme', 'wurzelgleichungen'], 'satzgruppe-des-pythagoras': ['pythagoras2', 'kathetensatz'], 'funktionsklassen': ['graphzuordnen', 'funktionsbegriff', 'gebrochenrational', 'beschraenkt', 'ganzrational'], 'wahrscheinlichkeit': ['ereignisse', 'montecarlo'], 'rationale-zahlen-und-wurzeln': ['zahlbereiche'], 'kreise': ['kreiswinkel', 'kreistangenten', 'kreisteile'], 'grenzwerte-und-aenderungsraten': ['grenzwerte', 'stetigkeit', 'differentialquotient'], 'vektoren': ['matrizen', 'determinante', 'strecketeilen', 'linabh', 'vektorprodukt', 'skalarprodukt'], 'trigonometrie': ['drehwinkel', 'einheitskreis'], 'natuerliche-zahlen': ['roemisch', 'binaer', 'zahlenfolgen', 'grosszahlen', 'schriftlich', 'ganzezahlen'], 'brueche': ['bruchteile', 'gemischtezahlen', 'zahlenstrahl'], 'grundbegriffe-und-abbildungen': ['linien', 'symmetrie', 'koordinaten', 'drehung', 'winkelarten', 'abbildungen'], 'dreiecke-und-vierecke': ['dreieckskonstruktion', 'dreieckspunkte'], 'umfang-flaeche-volumen': ['wuerfel', 'koerper56', 'parallelogramm', 'prisma56'], 'dezimalbrueche': ['stellenwert'], 'proportionalitaet': ['zuordnungen'], 'daten-darstellen': ['kreisdiagramm', 'zufall56'], 'koerper': ['pyramidenstumpf'], 'differentialrechnung': ['newton', 'dgl'], 'integralrechnung': ['rotationsvolumen'], 'normalverteilung-und-intervalle': ['hypothesentest'], 'bedingte-wahrscheinlichkeit': ['baumbedingt', 'vierfeldziehen', 'markow'], 'kreise-in-koordinaten': ['kreistangente', 'kugel'], 'geraden-und-ebenen': ['schnittgerade'], 'gleichungen-und-ungleichungen': ['formeln', 'ungleichungen', 'intervalle'], 'lineare-funktionen': ['geradenlage'], 'arbeiten-mit-variablen': ['pascal', 'aussagen'], 'aehnlichkeit': ['streckung'], 'gleichungssysteme-zwei-variablen': ['lgsparam', 'lgs2', 'text-lgs2'] };
let nArbeit = 0;
for (const [thema, ids] of Object.entries(UNTER)) for (const tid of ids) {
  if (!unterthemen(thema).includes(tid)) melde(thema, tid, 'fehlt als Unterthema');
  for (const seed of [1, 2, 3]) {
    const b = await baue(await plane({ themen: [thema], d: 45, n: 'standard', h: 'tr', m: 'arbeit', teile: { [thema]: [tid] } }, seed));
    const ant = {};
    b.aufgaben.forEach((x, i) => x.teile.forEach((t, j) => { const st = t.step; const f = st.eingabe?.felder; ant[`${i}:${j}`] = Array.isArray(st._soll) ? Object.fromEntries(st._soll.map((v, k) => [f?.[k]?.name ?? `v${k}`, fmt(v)])) : st._soll; }));
    const r = bewerte(b, ant);
    nArbeit++;
    if (!b.aufgaben.some((x) => x.typ !== 'kurz')) melde(thema, tid, 'keine Aufgaben');
    if (r.p !== b.pt) melde(thema, tid, seed, `Muster ${r.p}/${b.pt}`);
  }
}
console.log(`Neue Unterthemen in Klassenarbeiten: ${nArbeit} Arbeiten gebaut`);
console.log(fehler ? `Neue Trainer: ${fehler} Fehler` : `Neue Trainer: alles richtig (${IDS.length} Trainer, ${n} Schritte)`);
if (fehler) process.exitCode = 1;
