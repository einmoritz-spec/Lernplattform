// Abschlussprüfung: Punkte, Musterantworten, Aufbau, Wahlaufgabe, Code
import { bausteine } from '../js/pruefung/aufgaben.js';
import { PLAETZE } from '../js/pruefung/teil1.js';
import { neuePruefung, nurTeil1, einzelne, gewertet, nameVon } from '../js/pruefung/form.js';
import { KOENNEN } from '../js/pruefung/index.js';
import { baue, zuCode, ausCode } from '../js/arbeit/zusammenstellen.js';
import { bewerte, empfehlungen } from '../js/arbeit/bewertung.js';
import { materialisiere } from '../js/arbeit/bausteine.js';
import { mitSamen } from '../js/core/samen.js';
import { REAL_UEBUNGEN } from '../js/schulform.js';

let n = 0, fehler = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 25) console.log('✗', was); } };
const real = new Set(Object.values(REAL_UEBUNGEN).flat());
const fmt = (v) => String(+(+v).toPrecision(12)).replace('.', ',');
const muster = (b) => Object.fromEntries(b.aufgaben.flatMap((x, i) => x.teile.map((t, j) => { const s = t.step; return [`${i}:${j}`, Array.isArray(s._soll) && s.eingabe.art === 'felder' ? Object.fromEntries(s._soll.map((v, k) => [s.eingabe.felder[k].name, fmt(v)])) : s._soll]; })));
const ohneBild = (x) => String(x ?? '').replace(/<svg[\s\S]*?<\/svg>/g, '');

for (const b of bausteine) for (let samen = 1; samen <= 120; samen++) {
  const a = await materialisiere(b.id, samen * 37);
  const soll = { 'pr:teil1': 8, 'pr:a1': 12 }[b.id] || (b.id.startsWith('pr:p-') ? 6 : 8);
  pruef(a.pt === soll, `${b.id}: ${a.pt} statt ${soll} Punkte`);
  const e = bewerte({ aufgaben: [a] }, muster({ aufgaben: [a] }));
  pruef(e.p === soll, `${b.id} (${samen}): Musterantworten geben ${e.p}`);
  for (const t of a.teile) {
    pruef(real.has(t.step.ueb) && t.step.thema, `${b.id}: Übung ${t.step.ueb} im Realschulgang`);
    const text = ohneBild(t.step.frage) + ohneBild(t.step.loesung) + JSON.stringify(t.step.eingabe);
    pruef(!/NaN|undefined|Infinity|--|\+ -/.test(text + a.text), `${b.id} (${samen}): ${text.slice(0, 160)}`);
    if (t.step.eingabe.art === 'auswahl') pruef(new Set(t.step.eingabe.optionen.map((o) => o.text)).size === t.step.eingabe.optionen.length && t.step.eingabe.optionen.length > 1, `${b.id}: doppelte Antwort`);
  }
}
for (const [i, p] of PLAETZE.entries()) pruef(new Set(p.map((f) => mitSamen(3, f).p)).size === 1, `Platz ${i + 1}: gleiche Punkte`);
pruef(PLAETZE.length === 12, 'zwölf Plätze');

for (let k = 0; k < 25; k++) {
  const plan = neuePruefung(), c = ausCode(zuCode(plan));
  pruef(c && c.x === 'pr' && JSON.stringify(c.p) === JSON.stringify(plan.p), 'Code');
  const b = await baue(c);
  pruef(b.pt === 40 && b.aufgaben.length === 7 && new Set(b.p.map((x) => x[0])).size === 7, `Aufbau ${b.pt}`);
  const a = muster(b);
  for (const w of [0, 1, 2]) {
    const g = gewertet(b, a, w), e = bewerte(g.b, g.antworten);
    pruef(e.p === 40 && e.max === 40, `Wahl ${w}: ${e.p}/${e.max}`);
    pruef(g.b.aufgaben[4].id === b.p[4 + w][0] && nameVon(g.b, 4) === 'Wahlaufgabe' && nameVon(g.b, 1) === 'Aufgabe 1', 'gewählte Aufgabe zählt');
  }
  // Antworten nur bei einer nicht gewählten Wahlaufgabe zählen nicht
  const nur = Object.fromEntries(Object.entries(a).filter(([s]) => s.startsWith('5:')));
  const g = gewertet(b, nur, 0), e = bewerte(g.b, g.antworten);
  pruef(e.p === 0 && empfehlungen(e).length === 6 && empfehlungen(e).every((x) => real.has(x.trainer)), 'nicht gewählt zählt nicht');
}
pruef((await baue(ausCode(zuCode(nurTeil1())))).pt === 8, 'nur Teil 1');
pruef((await baue(ausCode(zuCode(einzelne('pr:w-strom'))))).pt === 8, 'einzelne Aufgabe');
pruef(ausCode(zuCode({ ...neuePruefung(), p: [['pr:teil1', 1]] })) === null, 'unvollständige Prüfung wird abgelehnt');
for (const [, id] of Object.values(KOENNEN).flat()) pruef(real.has(id), `Checkliste: ${id}`);

console.log(fehler ? `${fehler} von ${n} Prüfungen falsch` : `Abschlussprüfung: ${n} Prüfungen in Ordnung`);
if (fehler) process.exitCode = 1;
