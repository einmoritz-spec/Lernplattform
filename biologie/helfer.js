// Bausteine für die Themendateien: Bilder mit Punkten, Begriffe und Aussagen mit immer neuen Aufgaben
import { BILDER } from './bilder.js';
import { mische, z } from '../gemeinsam/nawi/js/kern.js';

const n = (l, k) => mische(l).slice(0, k);

// Bild im Text; hat es Punkte, kann man sie antippen
export function bild(id, unterschrift) {
  const { punkte, ...b } = BILDER[id];
  return { art: punkte ? 'punkte' : 'bild', ...b, ...(unterschrift ? { unterschrift } : {}), ...(punkte ? { punkte } : {}) };
}
// Dasselbe Bild zum Beschriften: k Punkte, dazu f Begriffe zu viel
export const besch = (id, k = 6, f = 0) => () => {
  const { punkte, ...b } = BILDER[id], p = n(punkte, k), rest = punkte.filter((x) => !p.includes(x)).map((x) => x.name);
  return { art: 'beschriften', frage: `Beschrifte: ${b.alt}.`, beschriftung: b, punkte: p.map(({ x, y, name }) => ({ x, y, name })), dazu: n(rest, f) };
};

// liste: [[Begriff, Bedeutung], …]
export function begriffe(liste) {
  const gross = (t) => t[0].toUpperCase() + t.slice(1);
  return {
    tabelle: { art: 'tabelle', kopf: ['Begriff', 'Bedeutung'], zeilen: liste.map(([b, t]) => [b, gross(t)]) },
    welcher: () => { const [a, ...r] = n(liste, 4); return { frage: `Welcher Begriff passt? „${gross(a[1])}“`, richtig: a[0], falsch: r.map((x) => x[0]), erkl: `**${a[0]}**: ${a[1]}.` }; },
    bedeutung: () => { const [a, ...r] = n(liste, 4); return { frage: `Was bedeutet **${a[0]}**?`, richtig: gross(a[1]), falsch: r.map((x) => gross(x[1])), warum: Object.fromEntries(r.map((x) => [gross(x[1]), `Das ist die Erklärung für: ${x[0]}.`])) }; },
    zuordnen: () => ({ art: 'zuordnen', frage: 'Ordne jeder Erklärung den Begriff zu.', paare: n(liste, 3).map(([b, t]) => [gross(t), b]) }),
    zuordnen6: () => { const l = n(liste, 6); return { art: 'zuordnen', frage: 'Ordne jeder Erklärung den Begriff zu. Ein Begriff kann übrig bleiben.', paare: l.slice(0, Math.min(5, l.length - 1)).map(([b, t]) => [gross(t), b]), dazu: [l.at(-1)[0]] }; },
    erklaere: () => { const a = z.aus(liste); return { art: 'offen', frage: `Erkläre den Begriff **${a[0]}** in eigenen Worten.`, muster: `${gross(a[1])}.`, zeilen: 3 }; },
    // zwei Paare stimmen nicht: Begriff und Erklärung vertauscht
    paar: () => { const l = n(liste, 5), s = [...l.slice(0, 3).map(([b, t]) => [`${b}: ${t}`, true]), [`${l[3][0]}: ${l[4][1]}`, false], [`${l[4][0]}: ${l[3][1]}`, false]]; return { frage: 'Bei welchen beiden Begriffen sind die Erklärungen vertauscht?', richtig: s.filter((x) => !x[1]).map((x) => x[0]), falsch: s.filter((x) => x[1]).map((x) => x[0]), erkl: `**${l[3][0]}**: ${l[3][1]}. **${l[4][0]}**: ${l[4][1]}.` }; },
  };
}

// wahr: [Aussage, …], falsch: [[Aussage, Berichtigung], …]
export function aussagen(wahr, falsch) {
  const warum = (l) => Object.fromEntries(l.map(([f, r]) => [f, r]));
  return {
    eine: () => { const f = n(falsch, 3); return { frage: 'Welche Aussage stimmt?', richtig: z.aus(wahr), falsch: f.map((x) => x[0]), warum: warum(f) }; },
    mehrere: () => { const k = z.ganz(2, 3), f = n(falsch, 5 - k); return { frage: 'Welche Aussagen stimmen?', richtig: n(wahr, k), falsch: f.map((x) => x[0]), warum: warum(f) }; },
    fehler: () => { const [f, r] = z.aus(falsch); return { frage: 'Eine Aussage ist falsch. Welche?', richtig: f, falsch: n(wahr, 3), erkl: r }; },
    berichtige: () => { const [f, r] = z.aus(falsch); return { art: 'offen', frage: `Jemand behauptet: „${f}“ Erkläre, was daran nicht stimmt.`, muster: r, zeilen: 3 }; },
  };
}
