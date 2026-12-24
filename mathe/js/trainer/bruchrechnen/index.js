// Trainer: Bruchrechnen – Kürzen, Erweitern, Vergleichen, Grundrechenarten (auch mit gemischten Zahlen), Anteile
import { B, bt, gem, gemTex, mitGem, ggt, kgv, teil, mehrTeil, wahlTeil, baue, wahl, zufall, mischen } from './teile.js';

export const titel = 'Bruchrechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'kuerzen', titel: 'Kürzen und erweitern' },
  { id: 'addieren', titel: 'Addieren und subtrahieren' },
  { id: 'multiplizieren', titel: 'Multiplizieren und dividieren' },
  { id: 'anteile', titel: 'Anteile berechnen' },
  { id: 'gemischt', titel: 'Gemischte Aufgaben' },
  { id: 'vergleichen', titel: 'Vergleichen und ordnen' },
];

// echter Bruch, schon gekürzt
const echt = (maxN = 9, minN = 2) => { let z, n; do { n = zufall(minN, maxN); z = zufall(1, n - 1); } while (ggt(z, n) > 1); return [z, n]; };
const t = (p) => bt(p[0], p[1]);
const br = (p) => B(p[0], p[1]);
// zwei Brüche mit verschiedenen Nennern
const zwei = (bed = () => true, maxN = 9) => { let p, q; do { p = echt(maxN); q = echt(maxN); } while (p[1] === q[1] || !bed(p, q)); return [p, q]; };
const erw = (p, h) => bt(p[0] * (h / p[1]), h);
const HN = (p, q) => `Der Hauptnenner von \\(${p[1]}\\) und \\(${q[1]}\\) ist \\(${kgv(p[1], q[1])}\\).`;

// Rechnung „p ± q“ mit verschiedenen Nennern
function summe(p, q, minus = false) {
  const h = kgv(p[1], q[1]), r = minus ? br(p).sub(br(q)) : br(p).add(br(q)), z = minus ? '-' : '+';
  const roh = minus ? p[0] * (h / p[1]) - q[0] * (h / q[1]) : p[0] * (h / p[1]) + q[0] * (h / q[1]);
  return teil({
    tex: `${t(p)} ${z} ${t(q)}`, soll: r,
    tipps: ['Bringe beide Brüche zuerst auf denselben Nenner.', `${HN(p, q)} Erweitere beide Brüche darauf.`],
    loesung: `${t(p)} ${z} ${t(q)} = ${erw(p, h)} ${z} ${erw(q, h)} = ${bt(roh, h)}${r.z !== roh || r.n !== h ? ` = ${r.tex()}` : ''}`,
    falsch: minus ? [] : [{ wert: (p[0] + q[0]) / (p[1] + q[1]), hinweis: 'Die Nenner darfst du nicht addieren. Erst gleichnamig machen.' }],
  });
}
const produkt = (p, q) => {
  const r = br(p).mul(br(q));
  return teil({ tex: `${t(p)} \\cdot ${t(q)}`, soll: r, tipps: ['Zähler mal Zähler, Nenner mal Nenner.', 'Du kannst vor dem Ausrechnen über Kreuz kürzen.'], loesung: `${t(p)} \\cdot ${t(q)} = ${bt(`${p[0]} \\cdot ${q[0]}`, `${p[1]} \\cdot ${q[1]}`)} = ${r.tex()}` });
};
const quotient = (p, q) => {
  const r = br(p).div(br(q));
  return teil({ tex: `${t(p)} : ${t(q)}`, soll: r, tipps: ['Durch einen Bruch teilen heißt: mit dem Kehrwert malnehmen.', `Rechne \\(${t(p)} \\cdot ${bt(q[1], q[0])}\\).`], loesung: `${t(p)} : ${t(q)} = ${t(p)} \\cdot ${bt(q[1], q[0])} = ${r.tex()}`, falsch: [{ wert: br(p).mul(br(q)).wert, hinweis: 'Beim Dividieren nimmst du mit dem Kehrwert mal.' }] });
};
// gemischte Zahl als [g, z, n]
const gz = (gMin = 1, gMax = 4, maxN = 6) => { const p = echt(maxN); return [zufall(gMin, gMax), p[0], p[1]]; };
const gw = (a) => B(a[0] * a[2] + a[1], a[2]);
const gt = (a) => gem(a[0], a[1], a[2]);
const gu = (a) => bt(a[0] * a[2] + a[1], a[2]);

// ---------- Kürzen und erweitern ----------
const erweitern = (kMax) => () => {
  const [z, n] = echt(), k = zufall(2, kMax);
  return mehrTeil({ titel: 'Erweitern', frage: `Erweitere \\(${bt(z, n)}\\) mit \\(${k}\\). Gib Zähler und Nenner an.`,
    felder: [{ label: '\\text{Zähler} =', soll: z * k }, { label: '\\text{Nenner} =', soll: n * k }],
    tipps: ['Erweitern heißt: Zähler und Nenner mit derselben Zahl malnehmen.'], loesung: `${bt(z, n)} = ${bt(`${z} \\cdot ${k}`, `${n} \\cdot ${k}`)} = ${bt(z * k, n * k)}`,
    falsch: [{ werte: [z + k, n + k], hinweis: 'Beim Erweitern multiplizierst du, du addierst nicht.' }] });
};
const kuerzen = (kl) => () => {
  const [z, n] = echt(), k = wahl(kl);
  return teil({ titel: 'Kürzen', frage: 'Kürze vollständig.', tex: bt(z * k, n * k), soll: B(z, n), form: 'bruch',
    tipps: ['Suche eine Zahl, durch die Zähler und Nenner beide teilbar sind.', 'Höre erst auf, wenn es keinen gemeinsamen Teiler mehr gibt.'],
    loesung: `${bt(z * k, n * k)} = ${bt(`${z * k} : ${k}`, `${n * k} : ${k}`)} = ${bt(z, n)}` });
};
const luecke = () => {
  const [z, n] = echt(), k = zufall(3, 9), oben = Math.random() < 0.5;
  const gl = `${bt(z, n)} = ${oben ? bt('\\square', n * k) : bt(z * k, '\\square')}`;
  return teil({ titel: 'Lücke', frage: `Welche Zahl gehört in das Kästchen? \\(${gl}\\)`, tex: gl, label: '\\square =', soll: oben ? z * k : n * k, form: 'zahl',
    tipps: [`Womit wurde der ${oben ? 'Nenner' : 'Zähler'} malgenommen?`, `Es wurde mit \\(${k}\\) erweitert.`], loesung: `${bt(z, n)} = ${bt(z * k, n * k)}` });
};
const produktKuerzen = () => {
  let a, b, c, e;
  do { a = zufall(2, 9); b = zufall(2, 9); c = zufall(2, 9); e = zufall(2, 9); } while (a === c || b === e || ggt(a * b, c * e) < 4 || (a * b) % (c * e) === 0);
  const r = B(a * b, c * e);
  return teil({ titel: 'Geschickt kürzen', frage: 'Kürze vollständig. Rechne nicht zuerst alles aus.', tex: bt(`${a} \\cdot ${b}`, `${c} \\cdot ${e}`), soll: r, form: 'bruch',
    tipps: ['Kürze einzelne Faktoren oben gegen Faktoren unten.'], loesung: `${bt(`${a} \\cdot ${b}`, `${c} \\cdot ${e}`)} = ${r.tex()}` });
};
const ausSumme = () => {
  const [z, n] = echt(9, 3), k = zufall(3, 8);
  return mehrTeil({ titel: 'Rückwärts', frage: `Ein Bruch lässt sich zu \\(${bt(z, n)}\\) kürzen. Zähler und Nenner zusammen ergeben \\(${(z + n) * k}\\). Wie heißt der Bruch vor dem Kürzen?`,
    felder: [{ label: '\\text{Zähler} =', soll: z * k }, { label: '\\text{Nenner} =', soll: n * k }],
    tipps: ['Beim Erweitern mit einer Zahl wird auch die Summe aus Zähler und Nenner mit dieser Zahl malgenommen.', `\\(${z} + ${n} = ${z + n}\\). Wie oft passt das in \\(${(z + n) * k}\\)?`],
    loesung: `${(z + n) * k} : ${z + n} = ${k}, \\quad ${bt(z, n)} = ${bt(z * k, n * k)}` });
};

// ---------- Anteile ----------
const anteilVon = () => {
  const [z, n] = echt(8, 3), e = zufall(3, 12);
  const [was, einheit] = wahl([['€', '\\text{ €}'], ['kg', '\\text{ kg}'], ['m', '\\text{ m}'], ['Minuten', '\\text{ min}']]);
  return teil({ titel: 'Anteil von einer Größe', frage: `Wie viel sind \\(${bt(z, n)}\\) von \\(${n * e}\\) ${was}?`, label: '=', einheit, soll: z * e, form: 'zahl',
    tipps: ['Teile zuerst durch den Nenner. Dann nimm mal den Zähler.'], loesung: `${n * e} : ${n} \\cdot ${z} = ${z * e}`,
    falsch: [{ wert: e, hinweis: 'Das ist erst ein Teil. Nimm noch mal den Zähler.' }] });
};
const anteilAls = () => {
  const [z, n] = echt(6, 3), k = zufall(3, 6);
  const [satz] = wahl([[(a, g) => `Von ${g} Kindern einer Klasse spielen ${a} ein Instrument.`], [(a, g) => `Von ${g} Losen sind ${a} Gewinne.`], [(a, g) => `Von ${g} Äpfeln in einer Kiste haben ${a} eine Druckstelle.`], [(a, g) => `Eine Tafel Schokolade hat ${g} Stücke. Lina isst ${a} davon.`]]);
  return teil({ titel: 'Anteil als Bruch', frage: `${satz(z * k, n * k)} Welcher Anteil ist das? Gib ihn gekürzt an.`, soll: B(z, n), form: 'bruch',
    tipps: ['Anteil = Teil : Ganzes. Schreibe das als Bruch und kürze.'], loesung: `${bt(z * k, n * k)} = ${bt(z, n)}` });
};
const UHR = [['h', 'min', 60, [2, 3, 4, 5, 6, 10, 12]], ['m', 'cm', 100, [2, 4, 5, 10, 20]], ['kg', 'g', 1000, [2, 4, 5, 8, 10]], ['km', 'm', 1000, [2, 4, 5, 8]], ['€', 'ct', 100, [4, 5, 10, 20]]];
const bruchteilEinheit = () => {
  const [gr, kl, f, ns] = wahl(UHR), n = wahl(ns); let z; do z = zufall(1, n - 1); while (ggt(z, n) > 1);
  return teil({ titel: 'In kleiner Einheit', frage: `Wie viel ${kl === 'min' ? 'Minuten' : kl === 'ct' ? 'Cent' : kl} sind \\(${bt(z, n)}\\) ${gr}?`, einheit: `\\text{ ${kl}}`, soll: (f / n) * z, form: 'zahl',
    tipps: [`Wandle zuerst um: \\(1\\) ${gr} \\(= ${f}\\) ${kl}.`, `Rechne \\(${f} : ${n} \\cdot ${z}\\).`], loesung: `${f} : ${n} \\cdot ${z} = ${(f / n) * z}` });
};
const anteilEinheit = () => {
  const [gr, kl, f, ns] = wahl(UHR), n = wahl(ns); let z; do z = zufall(1, n - 1); while (ggt(z, n) > 1);
  return teil({ titel: 'Anteil einer Einheit', frage: `Welcher Anteil von 1 ${gr} sind ${(f / n) * z} ${kl}? Gib ihn gekürzt an.`, soll: B(z, n), form: 'bruch',
    tipps: [`Wandle zuerst um: \\(1\\) ${gr} \\(= ${f}\\) ${kl}.`, 'Schreibe Teil durch Ganzes als Bruch und kürze.'], loesung: `${bt((f / n) * z, f)} = ${bt(z, n)}` });
};
const rest = () => {
  const n = wahl([3, 4, 5, 8]); let z; do z = zufall(1, n - 1); while (ggt(z, n) > 1);
  const m = wahl([2, 3, 4]), r = m * zufall(2, 6) * (n - z), ges = (r / (n - z)) * n;
  return teil({ titel: 'Anteil vom Rest', frage: `Von ${ges} Kindern kommen \\(${bt(z, n)}\\) mit dem Rad. Vom Rest kommt \\(${bt(1, m)}\\) mit dem Bus, alle anderen gehen zu Fuß. Wie viele Kinder gehen zu Fuß?`, soll: r - r / m, form: 'zahl',
    tipps: ['Berechne zuerst, wie viele Kinder nicht mit dem Rad kommen.', `Vom Rest nimmst du \\(${bt(1, m)}\\) für den Bus. Die anderen gehen.`],
    loesung: `${ges} - ${ges} : ${n} \\cdot ${z} = ${r}, \\quad ${r} - ${r} : ${m} = ${r - r / m}`,
    falsch: [{ wert: r / m, hinweis: 'So viele fahren mit dem Bus. Gefragt ist, wie viele zu Fuß gehen.' }] });
};
const ganzesGesucht = () => {
  const [z, n] = echt(8, 3), e = zufall(4, 15);
  return teil({ titel: 'Das Ganze gesucht', frage: `\\(${bt(z, n)}\\) einer Strecke sind ${z * e} km. Wie lang ist die ganze Strecke?`, einheit: '\\text{ km}', soll: n * e, form: 'zahl',
    tipps: [`Wie lang ist \\(${bt(1, n)}\\) der Strecke?`, `Teile durch \\(${z}\\) und nimm mal \\(${n}\\).`], loesung: `${z * e} : ${z} \\cdot ${n} = ${n * e}` });
};

// ---------- Vergleichen und ordnen ----------
const ZEICHEN = [['<', '\\(<\\)'], ['=', '\\(=\\)'], ['>', '\\(>\\)']];
const vgl = (p, q, tipps) => {
  const h = kgv(p[1], q[1]), a = p[0] * (h / p[1]), b = q[0] * (h / q[1]), s = a < b ? '<' : a > b ? '>' : '=';
  return wahlTeil({ titel: 'Vergleichen', frage: `Welches Zeichen passt? \\(${t(p)} \\;\\square\\; ${t(q)}\\)`, optionen: ZEICHEN, soll: s, tipps,
    loesung: `\\(${p[1] === q[1] ? '' : `${t(p)} = ${bt(a, h)},\\ ${t(q)} = ${bt(b, h)} \\Rightarrow `}${t(p)} ${s} ${t(q)}\\)` });
};
const vglGleich = () => { const n = zufall(5, 12); let a, b; do { a = zufall(1, n - 1); b = zufall(1, n - 1); } while (a === b); return vgl([a, n], [b, n], ['Gleiche Nenner: Vergleiche nur die Zähler.']); };
const vglZaehler = () => { const z = zufall(1, 5); let a, b; do { a = zufall(z + 1, 12); b = zufall(z + 1, 12); } while (a === b); return vgl([z, a], [z, b], ['Gleiche Zähler: Stell dir eine Pizza vor. In wie viele Stücke wird sie geteilt?', 'Je größer der Nenner, desto kleiner sind die Stücke.']); };
const vglHaupt = () => {
  if (Math.random() < 0.2) { const p = echt(5), k = zufall(2, 4); return vgl([p[0] * k, p[1] * k], p, ['Kürze oder erweitere, bis beide Nenner gleich sind.']); }
  const [p, q] = zwei((a, b) => Math.abs(a[0] / a[1] - b[0] / b[1]) < 0.2, 10);
  return vgl(p, q, ['Mache die Brüche gleichnamig.', HN(p, q)]);
};
const ordnen = () => {
  let l;
  do { l = [echt(8), echt(8), echt(8)]; } while (new Set(l.map((p) => p[0] / p[1])).size < 3 || new Set(l.map((p) => p[1])).size < 3);
  const sort = [...l].sort((a, b) => a[0] / a[1] - b[0] / b[1]);
  const kette = (x) => x.map(t).join(' < ');
  const [a, b, c] = sort;
  const opts = [[a, b, c], [a, c, b], [b, a, c], [c, b, a]].map((x, i) => [String(i), `\\(${kette(x)}\\)`]);
  const h = kgv(kgv(a[1], b[1]), c[1]);
  return wahlTeil({ titel: 'Ordnen', frage: `Ordne der Größe nach: \\(${l.map(t).join(',\\ ')}\\). Welche Kette stimmt?`, optionen: opts, soll: '0', mischeln: true,
    tipps: ['Bringe alle drei Brüche auf denselben Nenner.', `Ein gemeinsamer Nenner ist \\(${h}\\).`], loesung: `\\(${sort.map((p) => erw(p, h)).join(' < ')}\\), also \\(${kette(sort)}\\)` });
};
const mitte = () => {
  const [p, q] = zwei((a, b) => a[0] / a[1] < b[0] / b[1], 8);
  const r = br(p).add(br(q)).div(2);
  return teil({ titel: 'Genau dazwischen', frage: `Welcher Bruch liegt auf dem Zahlenstrahl genau in der Mitte zwischen \\(${t(p)}\\) und \\(${t(q)}\\)?`, soll: r, form: 'bruch',
    tipps: ['Die Mitte ist die Hälfte der Summe.', `Addiere \\(${t(p)} + ${t(q)}\\) und teile durch 2.`], loesung: `\\left(${t(p)} + ${t(q)}\\right) : 2 = ${br(p).add(br(q)).tex()} : 2 = ${r.tex()}` });
};

const V = {
  kuerzen: {
    leicht: [erweitern(5), kuerzen([2, 3, 5])],
    mittel: [kuerzen([6, 8, 9, 12, 15]), luecke],
    schwer: [produktKuerzen, ausSumme, kuerzen([14, 18, 24, 36])],
  },
  addieren: {
    leicht: [
      () => { const n = zufall(5, 13), a = zufall(1, n - 2), b = zufall(1, n - 1 - a), r = B(a + b, n); return teil({ tex: `${bt(a, n)} + ${bt(b, n)}`, soll: r, tipps: ['Gleiche Nenner: Addiere die Zähler, der Nenner bleibt.'], loesung: `${bt(a, n)} + ${bt(b, n)} = ${bt(a + b, n)}${r.n !== n ? ` = ${r.tex()}` : ''}`, falsch: [{ wert: (a + b) / (2 * n), hinweis: 'Den Nenner addierst du nicht mit.' }] }); },
      () => { const n = zufall(5, 13), a = zufall(3, n - 1), b = zufall(1, a - 1), r = B(a - b, n); return teil({ tex: `${bt(a, n)} - ${bt(b, n)}`, soll: r, tipps: ['Gleiche Nenner: Subtrahiere die Zähler, der Nenner bleibt.'], loesung: `${bt(a, n)} - ${bt(b, n)} = ${bt(a - b, n)}${r.n !== n ? ` = ${r.tex()}` : ''}` }); },
    ],
    mittel: [
      () => summe(...zwei()),
      () => summe(...zwei((p, q) => p[0] / p[1] > q[0] / q[1]), true),
    ],
    schwer: [
      () => { const a = gz(1, 3), b = gz(1, 3); const r = gw(a).add(gw(b)); return teil({ titel: 'Gemischte Zahlen addieren', tex: `${gt(a)} + ${gt(b)}`, soll: r, tipps: ['Wandle beide in unechte Brüche um. Oder addiere erst die Ganzen, dann die Brüche.', `\\(${gt(a)} = ${gu(a)}\\) und \\(${gt(b)} = ${gu(b)}\\)`], loesung: `${gt(a)} + ${gt(b)} = ${gu(a)} + ${gu(b)} = ${mitGem(r)}` }); },
      () => { let a, b; do { a = gz(3, 6); b = gz(1, 2); } while (a[1] / a[2] >= b[1] / b[2]); const r = gw(a).sub(gw(b)); return teil({ titel: 'Gemischte Zahlen subtrahieren', tex: `${gt(a)} - ${gt(b)}`, soll: r, tipps: ['Der Bruchteil vorne ist kleiner als hinten. Wandle deshalb in unechte Brüche um.', `\\(${gt(a)} = ${gu(a)}\\) und \\(${gt(b)} = ${gu(b)}\\)`], loesung: `${gt(a)} - ${gt(b)} = ${gu(a)} - ${gu(b)} = ${mitGem(r)}` }); },
      () => { const [p, q] = zwei((a, b) => a[0] / a[1] < b[0] / b[1]); const x = br(q).sub(br(p)); return teil({ titel: 'Lücke', frage: `Welcher Bruch gehört in das Kästchen? \\(${t(p)} + \\square = ${t(q)}\\)`, tex: `${t(p)} + \\square = ${t(q)}`, label: '\\square =', soll: x, form: 'bruch', tipps: ['Rechne rückwärts: Was musst du subtrahieren?', `Rechne \\(${t(q)} - ${t(p)}\\).`], loesung: `\\square = ${t(q)} - ${t(p)} = ${x.tex()}` }); },
      () => { const [p, q] = zwei(undefined, 6), s = echt(6); const r = br(p).add(br(q)).sub(br(s)); if (r.z <= 0) return summe(p, q); return teil({ titel: 'Drei Brüche', tex: `${t(p)} + ${t(q)} - ${t(s)}`, soll: r, tipps: ['Suche einen Nenner, in den alle drei Nenner passen.'], loesung: `${t(p)} + ${t(q)} - ${t(s)} = ${mitGem(r)}` }); },
    ],
  },
  multiplizieren: {
    leicht: [
      () => { const p = echt(9, 3), k = zufall(2, 6), r = br(p).mul(k); return teil({ tex: `${t(p)} \\cdot ${k}`, soll: r, tipps: ['Nur der Zähler wird mit der Zahl malgenommen.'], loesung: `${t(p)} \\cdot ${k} = ${bt(p[0] * k, p[1])}${r.n !== p[1] ? ` = ${r.tex()}` : ''}`, falsch: [{ wert: br(p).wert, hinweis: 'Zähler und Nenner mit derselben Zahl malnehmen ist Erweitern, nicht Multiplizieren.' }] }); },
      () => { const p = echt(7, 3), k = zufall(2, 5), r = br(p).div(k); return teil({ tex: `${t(p)} : ${k}`, soll: r, tipps: ['Teile den Zähler durch die Zahl. Geht das nicht, nimm den Nenner mit der Zahl mal.'], loesung: `${t(p)} : ${k} = ${bt(p[0], `${p[1]} \\cdot ${k}`)} = ${r.tex()}` }); },
      () => produkt([1, zufall(2, 6)], [1, zufall(2, 6)]),
    ],
    mittel: [() => produkt(echt(), echt()), () => quotient(echt(), echt())],
    schwer: [
      () => { const a = gz(1, 3), p = echt(8, 3), r = gw(a).mul(br(p)); return teil({ titel: 'Gemischte Zahl mal Bruch', tex: `${gt(a)} \\cdot ${t(p)}`, soll: r, tipps: ['Wandle die gemischte Zahl zuerst in einen unechten Bruch um.', `\\(${gt(a)} = ${gu(a)}\\)`], loesung: `${gt(a)} \\cdot ${t(p)} = ${gu(a)} \\cdot ${t(p)} = ${mitGem(r)}`, falsch: [{ wert: a[0] + (a[1] * p[0]) / (a[2] * p[1]), hinweis: 'Die Ganzen müssen auch mit dem Bruch malgenommen werden.' }] }); },
      () => { const a = gz(1, 5), b = gz(1, 2), r = gw(a).div(gw(b)); return teil({ titel: 'Gemischte Zahlen teilen', tex: `${gt(a)} : ${gt(b)}`, soll: r, tipps: ['Wandle beide in unechte Brüche um.', `Rechne \\(${gu(a)} : ${gu(b)}\\) mit dem Kehrwert.`], loesung: `${gu(a)} : ${gu(b)} = ${gu(a)} \\cdot ${bt(b[2], b[0] * b[2] + b[1])} = ${mitGem(r)}` }); },
      () => { const p = echt(), x = echt(), r = br(p).mul(br(x)); return teil({ titel: 'Lücke', frage: `Welcher Bruch gehört in das Kästchen? \\(${t(p)} \\cdot \\square = ${r.tex()}\\)`, tex: `${t(p)} \\cdot \\square = ${r.tex()}`, label: '\\square =', soll: br(x), form: 'bruch', tipps: ['Die Umkehrung von „mal“ ist „geteilt“.', `Rechne \\(${r.tex()} : ${t(p)}\\).`], loesung: `\\square = ${r.tex()} : ${t(p)} = ${br(x).tex()}` }); },
    ],
  },
  anteile: {
    leicht: [anteilVon, anteilAls],
    mittel: [bruchteilEinheit, anteilEinheit],
    schwer: [rest, ganzesGesucht],
  },
  gemischt: {
    leicht: [
      () => { const n = zufall(7, 13), a = zufall(3, n - 2), b = zufall(1, 3), c = zufall(1, a - 1), r = B(a + b - c, n); return teil({ tex: `${bt(a, n)} + ${bt(b, n)} - ${bt(c, n)}`, soll: r, tipps: ['Alle Nenner sind gleich. Rechne mit den Zählern von links nach rechts.'], loesung: `${bt(`${a} + ${b} - ${c}`, n)} = ${mitGem(r)}` }); },
      () => { const n = zufall(5, 11), a = zufall(1, n - 1), k = zufall(2, 4), r = B(a * k, n).add(B(1, n)); return teil({ tex: `${bt(a, n)} \\cdot ${k} + ${bt(1, n)}`, soll: r, tipps: ['Punkt vor Strich.'], loesung: `${bt(a * k, n)} + ${bt(1, n)} = ${mitGem(r)}` }); },
    ],
    mittel: [
      () => { const p = echt(6), q = echt(6), s = echt(6), m = br(q).mul(br(s)), r = br(p).add(m); return teil({ tex: `${t(p)} + ${t(q)} \\cdot ${t(s)}`, soll: r, tipps: ['Punkt vor Strich.', `Rechne zuerst \\(${t(q)} \\cdot ${t(s)}\\).`], loesung: `${t(p)} + ${m.tex()} = ${mitGem(r)}`, falsch: [{ wert: br(p).add(br(q)).mul(br(s)).wert, hinweis: 'Punkt vor Strich: Erst multiplizieren.' }] }); },
      () => { const [p, q] = zwei(undefined, 6), s = echt(6), sum = br(p).add(br(q)), r = sum.mul(br(s)); return teil({ tex: `\\left(${t(p)} + ${t(q)}\\right) \\cdot ${t(s)}`, soll: r, tipps: ['Die Klammer kommt zuerst.', HN(p, q)], loesung: `${sum.tex()} \\cdot ${t(s)} = ${mitGem(r)}`, falsch: [{ wert: br(p).add(br(q).mul(br(s))).wert, hinweis: 'Die Klammer musst du zuerst ausrechnen.' }] }); },
    ],
    schwer: [
      () => { const s = echt(8, 3), p = echt(9, 4), n = p[1], a = zufall(1, n - 1), c = n - a, r = br(s); return teil({ titel: 'Vorteilhaft rechnen', tex: `${t(s)} \\cdot ${bt(a, n)} + ${t(s)} \\cdot ${bt(c, n)}`, soll: r, tipps: ['Beide Produkte haben denselben Faktor. Klammere ihn aus.', `\\(${bt(a, n)} + ${bt(c, n)}\\) ergibt etwas Einfaches.`], loesung: `${t(s)} \\cdot \\left(${bt(a, n)} + ${bt(c, n)}\\right) = ${t(s)} \\cdot 1 = ${r.tex()}` }); },
      () => { const a = gz(1, 3, 4), p = echt(5), q = echt(5); const m = br(p).div(br(q)), r = gw(a).add(m); return teil({ tex: `${gt(a)} + ${t(p)} : ${t(q)}`, soll: r, tipps: ['Punkt vor Strich: Erst die Division.', 'Durch einen Bruch teilen heißt: mit dem Kehrwert malnehmen.'], loesung: `${gt(a)} + ${m.tex()} = ${mitGem(r)}` }); },
      () => { const s = echt(5), a = gz(2, 4, 4), p = echt(4), diff = gw(a).sub(br(p)), r = diff.div(br(s)); return teil({ tex: `\\left(${gt(a)} - ${t(p)}\\right) : ${t(s)}`, soll: r, tipps: ['Zuerst die Klammer. Wandle die gemischte Zahl um.', `\\(${gt(a)} = ${gu(a)}\\)`], loesung: `${diff.tex()} : ${t(s)} = ${mitGem(r)}` }); },
    ],
  },
  vergleichen: {
    leicht: [vglGleich, vglZaehler],
    mittel: [vglHaupt, vglHaupt],
    schwer: [ordnen, mitte],
  },
};

const TEXT = 'Berechne. Gib Ergebnisse als gekürzten Bruch an, zum Beispiel 7/12 oder 1 3/4.';
export function neueAufgabe(stufe, art) {
  return baue(V, stufe, art, { n: 4, text: (a) => (a === 'vergleichen' ? 'Vergleiche die Brüche.' : a === 'anteile' ? 'Berechne die Anteile.' : TEXT) });
}
export const bruchrechnen = Object.assign(neueAufgabe, { arten });
