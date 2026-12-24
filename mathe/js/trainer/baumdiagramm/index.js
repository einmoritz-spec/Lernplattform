// Trainer: Baumdiagramm und Pfadregeln

import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl } from '../gemeinsam.js';
import { teilAufgabe } from '../potenzen/gemeinsam.js';
import { T, nz, dk, gl, W_HINWEIS } from '../diagramme/teile.js';
import { baum, stufenBaum } from '../diagramme/bild.js';

export const titel = 'Baumdiagramm';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = (z, n) => new Bruch(z, n);
const txt = (b) => (b.n === 1 ? `${b.z}` : `${b.z}/${b.n}`);
const loes = (x) => `${x.tex()} ${gl(x.wert)}`;
const W = (titel2, frage, tex, soll, tipps, loesung, falsch = []) => T({ titel: titel2, frage, tex, soll, tipps, loesung, falsch: falsch.filter((f) => Math.abs(f.wert - soll) > 0.002) });

// Einkleidungen: Behälter, Gegenstand (weiblich, Plural/Singular), zwei Farben mit verschiedenen Anfangsbuchstaben
const THEMEN = [
  { ort: 'In einer Urne liegen', pl: 'Kugeln', sg: 'Kugel', f: [['rot', 'rote', 'R'], ['blau', 'blaue', 'B']] },
  { ort: 'In einem Beutel sind', pl: 'Murmeln', sg: 'Murmel', f: [['gelb', 'gelbe', 'G'], ['blau', 'blaue', 'B']] },
  { ort: 'In einer Schachtel liegen', pl: 'Perlen', sg: 'Perle', f: [['schwarz', 'schwarze', 'S'], ['weiß', 'weiße', 'W']] },
  { ort: 'In einer Urne liegen', pl: 'Kugeln', sg: 'Kugel', f: [['grün', 'grüne', 'G'], ['weiß', 'weiße', 'W']] },
  { ort: 'In einem Säckchen sind', pl: 'Murmeln', sg: 'Murmel', f: [['rot', 'rote', 'R'], ['gelb', 'gelbe', 'G']] },
];
const cap = (w) => w[0].toUpperCase() + w.slice(1);

export const arten = [
  { id: 'mit', titel: 'Ziehen mit Zurücklegen' },
  { id: 'ohne', titel: 'Ziehen ohne Zurücklegen' },
  { id: 'mindestens', titel: 'Mindestens einmal' },
  { id: 'ungleich', titel: 'Verschiedene Wahrscheinlichkeiten' },
];

// ---------- Urne ----------
function urne(stufe, mit) {
  let r, b;
  if (stufe === 'leicht') { const N = wahl([5, 10]); r = zufall(2, N - 2); b = N - r; } else { r = zufall(stufe === 'schwer' ? 3 : 2, 7); b = zufall(stufe === 'schwer' ? 3 : 2, 7); }
  const N = r + b, th = wahl(THEMEN), [[c1, a1, k1], [c2, a2, k2]] = th.f;
  const text = (z) => `${th.ort} ${r} ${a1} und ${b} ${a2} ${th.pl}. Es werden nacheinander ${z} ${th.pl} ${mit ? 'mit' : 'ohne'} Zurücklegen gezogen. ${W_HINWEIS}`;

  if (stufe === 'schwer') {
    const nach = (i, rot) => (mit ? B(rot ? r : b, N) : B((rot ? r : b), N - i));
    // alle acht Pfade
    const pfade = [];
    for (let m = 0; m < 8; m++) {
      let rr = r, bb = b, p = B(1, 1), rot = 0;
      for (let i = 0; i < 3; i++) { const istRot = !(m & (1 << i)); p = p.mul(B(istRot ? rr : bb, rr + bb)); if (istRot) { rot++; if (!mit) rr--; } else if (!mit) bb--; }
      pfade.push({ p, rot });
    }
    const sum = (f) => pfade.filter(f).reduce((a, x) => a.add(x.p), B(0, 1));
    const drei = sum((x) => x.rot === 3), zwei = sum((x) => x.rot === 2), mind = sum((x) => x.rot > 0), keine = sum((x) => x.rot === 0);
    const eins = pfade.filter((x) => x.rot === 2)[0].p;
    const lege = (i) => (i === 3 ? undefined : [k1, k2].map((name, j) => ({ name, p: i === 0 ? txt(nach(0, j === 0)) : '?', kinder: lege(i + 1) })));
    return teilAufgabe(`${text('drei')}${baum(lege(0), 'Dreistufiges Baumdiagramm')}<span style="display:block;text-align:center;font-size:12px;color:#64748b">${k1} = ${c1}, ${k2} = ${c2}</span>`, [
      W(`Dreimal ${c1}`, `Wie wahrscheinlich ist es, dreimal ${cap(c1)} zu ziehen?`, `P(${k1}${k1}${k1})`, drei.wert, ['Multipliziere entlang des Pfades.', mit ? 'Die Wahrscheinlichkeit bleibt bei jedem Zug gleich.' : 'Nach jedem Zug ist eine Kugel weniger da.'], `P = ${loes(drei)}`, mit ? [] : [{ wert: B(r, N).wert ** 3, hinweis: 'Ohne Zurücklegen ändern sich die Wahrscheinlichkeiten.' }]),
      W(`Genau zweimal ${c1}`, `Wie wahrscheinlich ist genau zweimal ${cap(c1)}?`, 'P', zwei.wert, ['Suche alle Pfade mit genau zwei Zügen dieser Farbe.', `Es sind drei Pfade: ${k1}${k1}${k2}, ${k1}${k2}${k1}, ${k2}${k1}${k1}.`], `3 \\cdot ${eins.tex()} = ${loes(zwei)}`, [{ wert: eins.wert, hinweis: 'Es gibt drei passende Pfade, nicht nur einen.' }]),
      W(`Mindestens einmal ${c1}`, `Wie wahrscheinlich ist mindestens einmal ${cap(c1)}?`, 'P', mind.wert, [`Gegenereignis: dreimal ${cap(c2)}.`, `\\(1 - P(${k2}${k2}${k2})\\)`], `1 - ${keine.tex()} = ${loes(mind)}`),
    ]);
  }

  const KURZ = { r: k1, b: k2 };
  const p1 = { r: B(r, N), b: B(b, N) };
  const p2 = mit ? { rr: B(r, N), rb: B(b, N), br: B(r, N), bb: B(b, N) } : { rr: B(r - 1, N - 1), rb: B(b, N - 1), br: B(r, N - 1), bb: B(b - 1, N - 1) };
  const pfad = { rr: p1.r.mul(p2.rr), rb: p1.r.mul(p2.rb), br: p1.b.mul(p2.br), bb: p1.b.mul(p2.bb) };
  const genauEine = pfad.rb.add(pfad.br), mindEine = B(1, 1).sub(pfad.bb), gleich = pfad.rr.add(pfad.bb);
  const zweimal = W(`Zweimal ${c1}`, `Wie wahrscheinlich ist es, zweimal ${cap(c1)} zu ziehen?`, `P(${k1}${k1})`, pfad.rr.wert, ['1. Pfadregel: entlang des Pfades multiplizieren.', `\\(${p1.r.tex()} \\cdot ${p2.rr.tex()}\\)`], `${p1.r.tex()} \\cdot ${p2.rr.tex()} = ${loes(pfad.rr)}`, mit ? [] : [{ wert: p1.r.mul(p1.r).wert, hinweis: `Ohne Zurücklegen: Beim zweiten Zug ist eine ${a1} ${th.sg} weniger drin.` }]);
  const teile = stufe === 'leicht' ? [
    W('Zweiter Zug', `Beim ersten Zug kam ${cap(c1)}. Wie wahrscheinlich ist dann beim zweiten Zug wieder ${cap(c1)}?`, 'P', p2.rr.wert, [mit ? 'Die Kugel liegt wieder drin.' : 'Eine Kugel fehlt jetzt.', 'Günstige durch alle vorhandenen.'], `P = ${p2.rr.tex()}`),
    zweimal,
    W('Gleiche Farbe', `Wie wahrscheinlich sind beide ${th.pl} gleichfarbig?`, 'P', gleich.wert, [`Addiere die Pfade ${k1}${k1} und ${k2}${k2}.`, 'Multipliziere entlang jedes Pfades und addiere dann.'], `${pfad.rr.tex()} + ${pfad.bb.tex()} = ${loes(gleich)}`),
  ] : [
    zweimal,
    W(`Genau eine ${a1}`, `Wie wahrscheinlich ist genau eine ${a1} ${th.sg}?`, 'P', genauEine.wert, ['Welche Pfade passen?', `Zwei Pfade: ${c1}, dann ${c2} und ${c2}, dann ${c1}. 2. Pfadregel: addieren.`], `${pfad.rb.tex()} + ${pfad.br.tex()} = ${loes(genauEine)}`, [{ wert: pfad.rb.wert, hinweis: 'Es gibt zwei passende Pfade.' }]),
    W(`Mindestens eine ${a1}`, `Wie wahrscheinlich ist mindestens eine ${a1} ${th.sg}?`, 'P', mindEine.wert, [`Gegenereignis: keine ${a1} ${th.sg}, also zweimal ${cap(c2)}.`, `\\(1 - P(${k2}${k2})\\)`], `1 - ${pfad.bb.tex()} = ${loes(mindEine)}`, [{ wert: genauEine.wert, hinweis: `„Mindestens eine“ schließt auch zweimal ${cap(c1)} ein.` }]),
  ];
  const A = teilAufgabe(text('zwei'), teile);

  // Baumdiagramm (wird beim Lösen ergänzt)
  const gez = new Set();
  const K = { w: [0, 0], r: [4, 3], b: [4, -3], rr: [9, 4.5], rb: [9, 1.5], br: [9, -1.5], bb: [9, -4.5] };
  const farbe = (k) => (k.endsWith('r') ? FARBEN[1] : FARBEN[0]);
  const bild = () => {
    const sichtbar = mit || stufe === 'leicht' || gez.size > 0;
    const polygone = [], texte = [];
    const kante = (a, z, wkt, zeigen) => {
      polygone.push({ punkte: [K[a], K[z]], farbe: '#94a3b8', fuellen: false, breite: 1.8 });
      const m = [(K[a][0] + K[z][0]) / 2, (K[a][1] + K[z][1]) / 2 + 0.55];
      texte.push({ x: m[0], y: m[1], text: zeigen ? txt(wkt) : '?', farbe: zeigen ? '#334155' : '#e11d48', size: 13 });
    };
    kante('w', 'r', p1.r, true); kante('w', 'b', p1.b, true);
    for (const k of ['rr', 'rb', 'br', 'bb']) kante(k[0], k, p2[k], sichtbar);
    for (const k of ['r', 'b']) texte.push({ x: K[k][0], y: K[k][1], text: k === 'r' ? c1 : c2, farbe: farbe(k), size: 13 });
    for (const k of ['rr', 'rb', 'br', 'bb']) texte.push({ x: K[k][0] + 0.9, y: K[k][1], text: [...k].map((c) => KURZ[c]).join(''), farbe: '#0f172a', size: 13 });
    // Pfadwahrscheinlichkeiten erst einblenden, nachdem der Schritt dazu beantwortet ist
    const fertig = stufe === 'leicht' ? { rr: 't1', rb: null, br: null, bb: 't2' } : { rr: 't0', rb: 't1', br: 't1', bb: 't2' };
    for (const k of ['rr', 'rb', 'br', 'bb']) if (gez.has(fertig[k])) texte.push({ x: K[k][0] + 3, y: K[k][1], text: txt(pfad[k]), farbe: '#475569', size: 12 });
    return { polygone, texte, raster: false, funktionen: [] };
  };
  return {
    ...A,
    grafik: { ...bild(), mitte: { x: 6.3, y: 0 }, einheiten: { x: 16.5, y: 11 } },
    nachSchritt: (sid) => { gez.add(sid); const x = bild(); return { polygone: x.polygone, texte: x.texte }; },
    werte: { ...A.werte, r, b, pfad },
  };
}

// ---------- Mindestens einmal ----------
const VERSUCHE = [
  { text: (p) => `Ein Glücksrad bleibt mit ${p} % Wahrscheinlichkeit auf „Gewinn“ stehen.`, k: ['G', 'N'],
    zwei: 'Du drehst zweimal.', mehr: (n) => `Du drehst ${n}-mal.`, nie: 'Wie wahrscheinlich gewinnst du kein einziges Mal?', mind: 'Wie wahrscheinlich gewinnst du mindestens einmal?', immer: (n) => `Wie wahrscheinlich gewinnst du alle ${n} Male?`,
    wieoft: (z) => `Wie oft muss man mindestens drehen, um mit mindestens ${z} % Wahrscheinlichkeit wenigstens einmal zu gewinnen?` },
  { text: (p) => `Ein Blumensamen keimt mit ${p} % Wahrscheinlichkeit nicht.`, k: ['K̄', 'K'],
    zwei: 'Du säst zwei Samen aus.', mehr: (n) => `Du säst ${n} Samen aus.`, nie: 'Wie wahrscheinlich keimen alle diese Samen?', mind: 'Wie wahrscheinlich keimt mindestens einer dieser Samen nicht?', immer: (n) => `Wie wahrscheinlich keimt keiner der ${n} Samen?`,
    wieoft: (z) => `Wie viele Samen muss man mindestens aussäen, damit mit mindestens ${z} % Wahrscheinlichkeit wenigstens einer nicht keimt?` },
  { text: (p) => `Eine Basketballerin trifft von der Dreierlinie mit ${p} % Wahrscheinlichkeit.`, k: ['T', 'F'],
    zwei: 'Sie wirft zweimal.', mehr: (n) => `Sie wirft ${n}-mal.`, nie: 'Wie wahrscheinlich trifft sie kein einziges Mal?', mind: 'Wie wahrscheinlich trifft sie mindestens einmal?', immer: (n) => `Wie wahrscheinlich trifft sie alle ${n} Male?`,
    wieoft: (z) => `Wie oft muss sie mindestens werfen, um mit mindestens ${z} % Wahrscheinlichkeit wenigstens einmal zu treffen?` },
  { text: (p) => `In jeder Packung steckt mit ${p} % Wahrscheinlichkeit ein Glitzersticker.`, k: ['G', 'N'],
    zwei: 'Du öffnest zwei Packungen.', mehr: (n) => `Du öffnest ${n} Packungen.`, nie: 'Wie wahrscheinlich findest du keinen einzigen Glitzersticker?', mind: 'Wie wahrscheinlich findest du mindestens einen Glitzersticker?', immer: (n) => `Wie wahrscheinlich steckt in allen ${n} Packungen ein Glitzersticker?`,
    wieoft: (z) => `Wie viele Packungen muss man mindestens öffnen, um mit mindestens ${z} % Wahrscheinlichkeit wenigstens einen Glitzersticker zu finden?` },
];
function mindestens(stufe) {
  const v = wahl(VERSUCHE);
  if (stufe === 'leicht') {
    const p = 10 * zufall(1, 6), q = 100 - p;
    return teilAufgabe(`${v.text(p)} ${v.zwei} Die Versuche sind unabhängig. ${W_HINWEIS}${stufenBaum([[[v.k[0], dk(p / 100)], [v.k[1], dk(q / 100)]], [[v.k[0], dk(p / 100)], [v.k[1], dk(q / 100)]]])}`, [
      W('Gar nicht', v.nie, 'P', (q / 100) ** 2, ['Nur ein Pfad passt.', `Zweimal ${v.k[1]}: multiplizieren.`], `${nz(q / 100)} \\cdot ${nz(q / 100)} = ${nz((q / 100) ** 2)}`),
      W('Mindestens einmal', v.mind, 'P', 1 - (q / 100) ** 2, ['Das ist das Gegenereignis zur vorigen Frage.', '\\(1 - P(\\text{nie})\\)'], `1 - ${nz((q / 100) ** 2)} = ${nz(1 - (q / 100) ** 2)}`, [{ wert: (2 * p) / 100, hinweis: 'Du darfst die Wahrscheinlichkeiten nicht einfach addieren. Nutze das Gegenereignis.' }]),
    ]);
  }
  if (stufe === 'mittel') {
    const p = 5 * zufall(4, 9), n = wahl([3, 4]), q = 1 - p / 100, nie = q ** n;
    return teilAufgabe(`${v.text(p)} ${v.mehr(n)} Die Versuche sind unabhängig. ${W_HINWEIS}`, [
      W('Nie', v.nie, 'P', nie, [`Ein einziger Pfad mit ${n} Ästen „nicht“.`, `\\(${nz(q)}^{${n}}\\)`], `${nz(q)}^{${n}} ${gl(nie, 4)}`),
      W('Mindestens einmal', v.mind, 'P', 1 - nie, ['Gegenereignis.', '\\(1 - P(\\text{nie})\\)'], `1 - ${nz(q)}^{${n}} ${gl(1 - nie, 4)}`, [{ wert: (n * p) / 100, hinweis: 'Addieren geht hier nicht. Nutze das Gegenereignis.' }]),
      W('Immer', v.immer(n), 'P', (p / 100) ** n, ['Wieder nur ein Pfad.', `\\(${nz(p / 100)}^{${n}}\\)`], `${nz(p / 100)}^{${n}} ${gl((p / 100) ** n, 5)}`),
    ]);
  }
  // rückwärts: wie oft braucht man mindestens?
  let p, ziel, n;
  do { p = wahl([10, 15, 20, 25, 30, 40]); ziel = wahl([80, 90, 95, 99]); n = Math.ceil(Math.log(1 - ziel / 100) / Math.log(1 - p / 100)); } while (n > 30 || Math.abs(1 - (1 - p / 100) ** n - ziel / 100) < 0.002);
  const q = 1 - p / 100;
  return teilAufgabe(`${v.text(p)} Die Versuche sind unabhängig.`, [
    T({ titel: 'Nie', frage: `${v.mehr(5)} ${v.nie} Runde auf drei Nachkommastellen.`, soll: q ** 5, tipps: [`Ein Pfad mit 5 Ästen der Wahrscheinlichkeit ${dk(q)}.`], loesung: `${nz(q)}^5 ${gl(q ** 5, 4)}` }),
    T({ titel: 'Wie oft?', frage: v.wieoft(ziel), tex: 'n', soll: n, typ: 'anzahl', tipps: [`Gesucht ist das kleinste \\(n\\) mit \\(1 - ${nz(q)}^n \\ge ${nz(ziel / 100)}\\).`, `Das heißt \\(${nz(q)}^n \\le ${nz(1 - ziel / 100)}\\). Probiere mit dem Taschenrechner.`], loesung: `${nz(q)}^{${n - 1}} ${gl(q ** (n - 1), 4)} > ${nz(1 - ziel / 100)},\\quad ${nz(q)}^{${n}} ${gl(q ** n, 4)} \\le ${nz(1 - ziel / 100)},\\quad n = ${n}`, falsch: [{ wert: n - 1, hinweis: 'Ein Versuch fehlt noch: Prüfe, ob die Grenze wirklich erreicht ist.' }] }),
  ]);
}

// ---------- Verschiedene Wahrscheinlichkeiten ----------
const PAARE = [
  { text: (p, q) => `Lina kommt morgens mit Bus und Zug zur Schule. Der Bus ist mit ${p} % pünktlich, der Zug unabhängig davon mit ${q} %.`, was: 'pünktlich', k: [['B', 'b'], ['Z', 'z']], e: ['der Bus pünktlich', 'der Zug pünktlich'] },
  { text: (p, q) => `Beim Elfmeter trifft Kaan mit ${p} % und Jule mit ${q} %. Beide schießen einmal.`, was: 'ein Treffer', k: [['T', 't'], ['T', 't']], e: ['Kaan trifft', 'Jule trifft'] },
  { text: (p, q) => `Ein Gerät hat zwei Sensoren. Der erste funktioniert mit ${p} %, der zweite unabhängig davon mit ${q} %.`, was: 'funktioniert', k: [['F', 'D'], ['F', 'D']], e: ['der erste funktioniert', 'der zweite funktioniert'] },
];
function ungleich(stufe) {
  if (stufe === 'schwer') {
    // zweite Stufe hängt von der ersten ab
    const s = 10 * zufall(2, 5), r = 10 * zufall(5, 8), t = 10 * zufall(1, 4);
    const [a, na, b, nb] = wahl([['Regen', 'trocken', 'Bus', 'Rad'], ['verschlafen', 'wach', 'zu spät', 'pünktlich'], ['heiß', 'normal', 'Ausschuss', 'gut']]);
    const szene = b === 'Bus' ? `An ${s} % der Tage regnet es morgens. Bei Regen fährt Ben mit ${r} % Wahrscheinlichkeit mit dem Bus, sonst nimmt er ihn nur mit ${t} %.`
      : b === 'zu spät' ? `Tom verschläft an ${s} % der Tage. Hat er verschlafen, kommt er mit ${r} % zu spät, sonst nur mit ${t} %.`
        : `Eine Maschine ist in ${s} % der Zeit überhitzt. Dann ist ein Teil mit ${r} % Wahrscheinlichkeit Ausschuss, sonst nur mit ${t} %.`;
    const ps = s / 100, pr = r / 100, pt = t / 100, ges = ps * pr + (1 - ps) * pt;
    const bild = baum([{ name: a, p: dk(ps), kinder: [{ name: b, p: dk(pr) }, { name: nb, p: '?' }] }, { name: na, p: '?', kinder: [{ name: b, p: dk(pt) }, { name: nb, p: '?' }] }]);
    return teilAufgabe(`${szene} ${W_HINWEIS}${bild}`, [
      W('Ein Pfad', `Wie wahrscheinlich ist „${a}“ und „${b}“ zugleich?`, 'P', ps * pr, ['Multipliziere entlang des oberen Pfades.'], `${nz(ps)} \\cdot ${nz(pr)} = ${nz(ps * pr)}`),
      W('Summe zweier Pfade', `Wie wahrscheinlich ist „${b}“ insgesamt?`, 'P', ges, ['Zwei Pfade enden bei diesem Ereignis.', 'Berechne beide und addiere.'], `${nz(ps)} \\cdot ${nz(pr)} + ${nz(1 - ps)} \\cdot ${nz(pt)} = ${nz(ges)}`, [{ wert: (pr + pt) / 2, hinweis: 'Die beiden Fälle sind nicht gleich häufig. Rechne mit den Pfaden.' }]),
      W('Gegenteil', `Wie wahrscheinlich ist „${nb}“?`, 'P', 1 - ges, ['Gegenereignis.'], `1 - ${nz(ges)} = ${nz(1 - ges)}`),
    ]);
  }
  const c = wahl(PAARE);
  let p, q;
  do { p = 10 * zufall(5, 9); q = 5 * zufall(8, 19); } while (p === q);
  const a = p / 100, b = q / 100;
  const bild = stufe === 'leicht' ? stufenBaum([[[c.k[0][0], dk(a)], [c.k[0][1] === c.k[0][0].toLowerCase() ? `nicht ${c.k[0][0]}` : c.k[0][1], dk(1 - a)]], [[c.k[1][0], dk(b)], [c.k[1][1] === c.k[1][0].toLowerCase() ? `nicht ${c.k[1][0]}` : c.k[1][1], dk(1 - b)]]]) : '';
  const beide = W('Beide', `Wie wahrscheinlich trifft beides zu: ${c.e[0]} und ${c.e[1]}?`, 'P', a * b, ['Ein Pfad: multiplizieren.'], `${nz(a)} \\cdot ${nz(b)} = ${nz(a * b)}`, [{ wert: (a + b) / 2, hinweis: 'Entlang eines Pfades wird multipliziert.' }]);
  const keins = W('Keines', 'Wie wahrscheinlich tritt keines von beiden ein?', 'P', (1 - a) * (1 - b), ['Nimm für beide Stufen die Gegenwahrscheinlichkeit.'], `${nz(1 - a)} \\cdot ${nz(1 - b)} = ${nz((1 - a) * (1 - b))}`);
  const genau = W('Genau eines', 'Wie wahrscheinlich tritt genau eines von beiden ein?', 'P', a * (1 - b) + (1 - a) * b, ['Zwei Pfade passen.', 'Erst multiplizieren, dann addieren.'], `${nz(a)} \\cdot ${nz(1 - b)} + ${nz(1 - a)} \\cdot ${nz(b)} = ${nz(a * (1 - b) + (1 - a) * b)}`, [{ wert: a * (1 - b), hinweis: 'Es gibt zwei solche Pfade.' }]);
  return teilAufgabe(`${c.text(p, q)} ${W_HINWEIS}${bild}`, stufe === 'leicht' ? [beide, keins] : [beide, genau, W('Mindestens eines', 'Wie wahrscheinlich tritt mindestens eines ein?', 'P', 1 - (1 - a) * (1 - b), ['Gegenereignis zu „keines“.'], `1 - ${nz(1 - a)} \\cdot ${nz(1 - b)} = ${nz(1 - (1 - a) * (1 - b))}`, [{ wert: a * b, hinweis: '„Mindestens eines“ enthält auch die Fälle, in denen nur eines eintritt.' }])]);
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix' || !art) {
    // ohne Art (Klassenarbeit): leicht meist mit, sonst meist ohne Zurücklegen
    art = art === 'mix' ? wahl(arten).id : Math.random() < 0.6 ? (stufe === 'leicht' ? 'mit' : 'ohne') : wahl(arten).id;
  }
  if (art === 'mindestens') return mindestens(stufe);
  if (art === 'ungleich') return ungleich(stufe);
  return urne(stufe, art === 'mit');
}
