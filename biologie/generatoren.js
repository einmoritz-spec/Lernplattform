// Rechenaufgaben der Biologie mit immer neuen Werten. Aufruf mit Stufe, zurück kommt ein Generator.
import { de, tz, z } from '../gemeinsam/nawi/js/kern.js';
import { aminosaeure, codogen, dreier, mrna, NAMEN, partner, uebersetze } from './erbgut.js';
import { stammbaumSvg } from './schemata.js';

const zahl = (frage, wert, einheit, weg, tol = 0.02) => ({ art: 'zahl', frage, wert, einheit, tol, weg });
const rund = (x, n = 0) => Math.round(x * 10 ** n) / 10 ** n;

export const vergroesserung = (s) => () => {
  const ok = z.aus([5, 10, 15]), ob = z.aus([4, 10, 40]), v = ok * ob;
  if (s === 1) return zahl(`Auf dem Okular steht ${ok}x, auf dem Objektiv ${ob}x. Wie stark vergrößert das Mikroskop?`, v, '-fach', [`Gesamtvergrößerung = Okular · Objektiv`, `${ok} · ${ob} = ${v}`]);
  const echt = z.schritt(10, 100, 5), bild = echt * v / 1000;
  if (s === 2) return zahl(`Eine Zelle ist ${echt} µm lang. Wie viele Millimeter lang erscheint sie bei ${v}-facher Vergrößerung?`, bild, 'mm', [`${echt} µm · ${v} = ${tz(echt * v)} µm`, `${tz(echt * v)} µm : 1000 = ${de(bild)} mm`]);
  return zahl(`Auf einem Foto mit ${v}-facher Vergrößerung ist eine Zelle ${de(bild)} mm lang. Wie viele Mikrometer ist sie wirklich lang?`, echt, 'µm', [`${de(bild)} mm = ${tz(echt * v)} µm`, `${tz(echt * v)} µm : ${v} = ${echt} µm`]);
};
export const teilungen = (s) => () => {
  const n = z.ganz(3, 8), start = z.aus([1, 2, 3, 5]);
  if (s === 1) return zahl(`${start === 1 ? 'Eine Zelle teilt' : `${start} Zellen teilen`} sich ${n}-mal nacheinander. Wie viele Zellen sind es danach?`, start * 2 ** n, 'Zellen', ['Bei jeder Teilung verdoppelt sich die Zahl.', `${start} · 2${hoch(n)} = ${tz(start * 2 ** n)}`], 0.001);
  const h = z.aus([12, 18, 20, 24]);
  return zahl(`Aus ${start === 1 ? 'einer Zelle' : `${start} Zellen`} sind ${tz(start * 2 ** n)} Zellen geworden. Eine Teilungsrunde dauert ${h} Stunden. Wie viele Stunden hat das gedauert?`, n * h, 'h', [`${tz(start * 2 ** n)} : ${start} = ${2 ** n} = 2${hoch(n)}, also ${n} Teilungsrunden`, `${n} · ${h} h = ${n * h} h`], 0.001);
};
const hoch = (n) => String(n).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
export const bakterien = (s) => () => {
  const g = z.aus([20, 30, 40, 60]), n = z.ganz(3, s === 1 ? 6 : 9), start = z.aus([10, 50, 100, 200]), zeit = g * n, st = zeit % 60 ? `${zeit} Minuten` : `${zeit / 60} ${zeit === 60 ? 'Stunde' : 'Stunden'}`;
  if (s === 1) return zahl(`Bakterien verdoppeln sich alle ${g} Minuten. Am Anfang sind es ${start}. Wie viele sind es nach ${st}?`, start * 2 ** n, 'Bakterien', [`${zeit} min : ${g} min = ${n} Verdopplungen`, `${start} · 2${hoch(n)} = ${tz(start * 2 ** n)}`], 0.001);
  return zahl(`Aus ${start} Bakterien werden in ${st} ${tz(start * 2 ** n)}. Wie viele Minuten dauert eine Verdopplung?`, g, 'min', [`${tz(start * 2 ** n)} : ${start} = ${tz(2 ** n)} = 2${hoch(n)}, also ${n} Verdopplungen`, `${zeit} min : ${n} = ${g} min`], 0.001);
};
export const naehrwert = (s) => () => {
  const k = z.schritt(20, 70, 5), e = z.schritt(4, 16, 2), f = z.schritt(2, 20, 2), kj = 17 * k + 17 * e + 37 * f;
  if (s === 1) return zahl(`100 g eines Lebensmittels enthalten ${k} g Kohlenhydrate, ${e} g Eiweiß und ${f} g Fett. Berechne den Energiegehalt. (1 g Kohlenhydrate oder Eiweiß: 17 kJ, 1 g Fett: 37 kJ)`, kj, 'kJ', [`${k} · 17 kJ + ${e} · 17 kJ + ${f} · 37 kJ`, `${17 * k} kJ + ${17 * e} kJ + ${37 * f} kJ = ${tz(kj)} kJ`]);
  const p = z.schritt(40, 200, 20), b = z.schritt(8000, 11000, 500), a = kj * p / 100 / b * 100;
  return zahl(`Ein Snack hat ${tz(kj)} kJ je 100 g. Du isst ${p} g. Dein Tagesbedarf ist ${tz(b)} kJ. Wie viel Prozent davon deckt der Snack? Runde auf ganze Prozent.`, rund(a), '%', [`${tz(kj)} kJ · ${de(p / 100)} = ${tz(rund(kj * p / 100))} kJ`, `${tz(rund(kj * p / 100))} : ${tz(b)} ≈ ${de(rund(a / 100, 3))}, das sind rund ${rund(a)} %`], Math.max(0.03, 0.6 / a));
};
export const atmen = (s) => () => {
  const v = z.schritt(0.4, 0.7, 0.1), f = z.ganz(12, 20), m = rund(v * f, 2);
  if (s === 1) return zahl(`Du atmest in Ruhe ${f}-mal pro Minute und jedes Mal ${de(v)} Liter. Wie viel Liter Luft sind das pro Minute?`, m, 'l', [`${f} · ${de(v)} l = ${de(m)} l`]);
  const o = rund(m * 0.04, 3);
  return zahl(`Jemand atmet pro Minute ${de(m)} Liter Luft ein. Eingeatmete Luft enthält 21 % Sauerstoff, ausgeatmete 17 %. Wie viele Milliliter Sauerstoff nimmt der Körper pro Minute auf?`, o * 1000, 'ml', ['21 % − 17 % = 4 %', `${de(m)} l · 0,04 = ${de(o)} l = ${de(rund(o * 1000))} ml`]);
};
export const herz = (s) => () => {
  const p = z.schritt(60, 90, 5), v = z.schritt(60, 80, 10);
  if (s === 1) return zahl(`Das Herz schlägt ${p}-mal pro Minute und pumpt jedes Mal ${v} ml Blut. Wie viele Liter sind das pro Minute?`, p * v / 1000, 'l', [`${p} · ${v} ml = ${tz(p * v)} ml`, `${tz(p * v)} ml = ${de(p * v / 1000)} l`]);
  const p2 = z.schritt(150, 180, 10), v2 = z.schritt(100, 120, 10), q = p2 * v2 / (p * v);
  return zahl(`In Ruhe: ${p} Schläge pro Minute zu je ${v} ml. Beim Sport: ${p2} Schläge zu je ${v2} ml. Wievielmal so viel Blut pumpt das Herz beim Sport? Runde auf eine Stelle nach dem Komma.`, rund(q, 1), '-mal', [`Ruhe: ${de(p * v / 1000)} l pro Minute`, `Sport: ${de(p2 * v2 / 1000)} l pro Minute`, `${de(p2 * v2 / 1000)} : ${de(p * v / 1000)} ≈ ${de(rund(q, 1))}`], 0.03);
};
export const reaktion = (s) => () => {
  if (s === 1) { const m = z.schritt(0.4, 1.6, 0.1), v = z.aus([50, 80, 100]); return zahl(`Eine Erregung läuft mit ${v} Metern pro Sekunde durch einen ${de(m)} m langen Nerv. Wie viele Millisekunden braucht sie?`, rund(m / v * 1000, 1), 'ms', [`${de(m)} m : ${v} m/s = ${de(rund(m / v, 5))} s`, `${de(rund(m / v, 5))} s = ${de(rund(m / v * 1000, 1))} ms`], 0.03); }
  const kmh = z.aus([18, 36, 54, 72, 90, 108]), t = z.aus([0.8, 1, 1.2, 1.5]), w = rund(kmh / 3.6 * t, 1);
  return zahl(`Ein Auto fährt ${kmh} km/h. Die Reaktionszeit beträgt ${de(t)} s. Wie viele Meter fährt es, bevor die Bremse wirkt?`, w, 'm', [`${kmh} km/h : 3,6 = ${de(kmh / 3.6)} m/s`, `${de(kmh / 3.6)} m/s · ${de(t)} s = ${de(w)} m`]);
};
export const energie = (s) => () => {
  const start = z.aus([20000, 50000, 80000, 100000, 200000, 500000]), n = z.ganz(1, 3), ende = start / 10 ** n, wer = ['bei den Pflanzenfressern', 'bei den Fleischfressern der nächsten Stufe', 'beim Endkonsumenten der dritten Stufe'][n - 1];
  if (s === 1) return zahl(`Pflanzen speichern ${tz(start)} kJ. Je Stufe werden 10 % weitergegeben. Wie viel Energie kommt ${wer} an?`, ende, 'kJ', Array.from({ length: n }, (_, i) => `${tz(start / 10 ** i)} kJ · 0,1 = ${de(start / 10 ** (i + 1))} kJ`));
  const kg = z.ganz(2, 9), st = z.ganz(2, 3), ns = ['', '', 'Raubfisch (Pflanzen, Kleinkrebse, Raubfisch)', 'Greifvogel (Pflanzen, Raupen, Singvögel, Greifvogel)'][st];
  return zahl(`Faustregel: 10 % der Biomasse werden weitergegeben. Wie viel Kilogramm Pflanzen stecken in ${kg} kg ${ns}?`, kg * 10 ** st, 'kg', [`Es sind ${st} Stufen, also ${st}-mal mal 10.`, `${kg} kg · ${tz(10 ** st)} = ${tz(kg * 10 ** st)} kg`]);
};

/* ---------- Genetik ---------- */
const kette = (n, l = 'ATGC') => Array.from({ length: n }, () => z.aus([...l])).join('');
const andere = (s, l) => { const i = z.ganz(0, s.length - 1); return s.slice(0, i) + z.aus([...l].filter((b) => b !== s[i])) + s.slice(i + 1); };
const falscheKetten = (ok, l, dazu = []) => { const m = new Set(dazu.filter((x) => x !== ok)); while (m.size < 3) { const x = andere(ok, l); if (x !== ok) m.add(x); } return [...m].slice(0, 3); };
export const basen = (s) => () => {
  if (s === 1) { const a = kette(6), ok = partner(a); return { frage: `Welcher Strang ist komplementär zu **${dreier(a)}**?`, richtig: dreier(ok), falsch: falscheKetten(ok, 'ATGC', [a]).map(dreier), erkl: 'A paart mit T, G paart mit C.' }; }
  const p = z.ganz(12, 38);
  if (s === 2) { const w = z.aus(['C', 'T', 'A']), e = w === 'C' ? p : 50 - p; return zahl(`In einer doppelsträngigen DNA sind ${p} % der Basen Guanin. Wie viel Prozent sind ${{ C: 'Cytosin', T: 'Thymin', A: 'Adenin' }[w]}?`, e, '%', w === 'C' ? ['G und C paaren, sind also gleich häufig.', `C = ${p} %`] : [`G und C zusammen: 2 · ${p} % = ${2 * p} %`, `A und T teilen sich den Rest: (100 − ${2 * p}) : 2 = ${e} %`], 0.001); }
  const n = z.schritt(200, 900, 100), a = z.schritt(20, 80, 10) / 100, at = Math.round(n * a), h = at * 2 + (n - at) * 3;
  return zahl(`Ein DNA-Abschnitt hat ${n} Basenpaare, davon ${at} A-T-Paare. Wie viele Wasserstoffbrücken halten die Stränge zusammen?`, h, 'Brücken', [`${at} A-T-Paare · 2 = ${2 * at}`, `${n - at} G-C-Paare · 3 = ${3 * (n - at)}`, `zusammen ${tz(h)}`], 0.001);
};
const TIERE = [['Fruchtfliege', 8], ['Hauskatze', 38], ['Hausschwein', 38], ['Rind', 60], ['Pferd', 64], ['Hund', 78], ['Honigbiene (Königin)', 32], ['Erbse', 14], ['Küchenzwiebel', 16], ['Kaninchen', 44], ['Zebrafisch', 50]];
export const chromosomen = (s) => () => {
  const [n, c] = z.aus(TIERE), f = s === 1 ? z.ganz(0, 1) : z.ganz(2, 3);
  if (f < 2) return zahl(f ? `Körperzellen (${n}): ${c} Chromosomen. Wie viele enthält eine Keimzelle?` : `Keimzelle (${n}): ${c / 2} Chromosomen. Wie viele enthält eine Körperzelle nach der Mitose?`, f ? c / 2 : c, 'Chromosomen', [f ? `Die Meiose halbiert den Satz: ${c} : 2 = ${c / 2}` : `Keimzellen sind haploid, Körperzellen diploid: 2 · ${c / 2} = ${c}`], 0.001);
  return zahl(f === 2 ? `Körperzellen (${n}) haben ${c} Chromosomen. Wie viele Chromatiden liegen in der Metaphase der Mitose vor?` : `Körperzellen (${n}) haben ${c} Chromosomen. Wie viele Chromatiden enthält jede Zelle nach der ersten Reifeteilung der Meiose?`, f === 2 ? 2 * c : c, 'Chromatiden', f === 2 ? ['Jedes Chromosom besteht aus zwei Chromatiden.', `${c} · 2 = ${2 * c}`] : [`Nach der ersten Reifeteilung: ${c / 2} Chromosomen`, `Jedes hat noch zwei Chromatiden: ${c / 2} · 2 = ${c}`], 0.001);
};
const codon = () => { let c; do c = kette(3, 'AUGC'); while (aminosaeure(c) === 'Stopp' || c === 'AUG'); return c; };
export const code = (s) => () => {
  if (s === 1) { const d = kette(6), ok = mrna(d); return { frage: `Der codogene Strang lautet **${dreier(d)}**. Wie heißt die mRNA?`, richtig: dreier(ok), falsch: falscheKetten(ok, 'AUGC', [partner(d), d]).map(dreier), erkl: 'Aus A wird U, aus T wird A, aus G wird C, aus C wird G.' }; }
  const c = [codon(), codon()], wort = (l) => l.map((x) => NAMEN[x]).join(', '), ok = c.map(aminosaeure);
  const f = new Set(); while (f.size < 3) { const w = wort([aminosaeure(codon()), z.aus([ok[1], aminosaeure(codon())])]); if (w !== wort(ok)) f.add(w); }
  if (s === 2) return { frage: `Welche Aminosäuren codiert die mRNA **${c.join(' ')}**? Nutze die Codesonne.`, richtig: wort(ok), falsch: [...f], erkl: c.map((x, i) => `${x} = ${NAMEN[ok[i]]}`).join(', ') + '.' };
  return { frage: `Der codogene Strang lautet **${c.map(codogen).join(' ')}**. Welche Aminosäuren entstehen? Nutze die Codesonne.`, richtig: wort(ok), falsch: [...f], erkl: `mRNA: ${c.join(' ')}. ${c.map((x, i) => `${x} = ${NAMEN[ok[i]]}`).join(', ')}.` };
};
const MERKMALE = [['Erbse', 'gelbe Samen', 'grüne Samen', 'A'], ['Meerschweinchen', 'schwarzes Fell', 'weißes Fell', 'S'], ['Hund', 'kurzes Fell', 'langes Fell', 'K'], ['Erbse', 'violette Blüten', 'weiße Blüten', 'V'], ['Maus', 'graues Fell', 'weißes Fell', 'G'], ['Rind', 'schwarzes Fell', 'rotes Fell', 'B']];
export const mendel = (s) => () => {
  const [wer, d, r, G] = z.aus(MERKMALE), g = G.toLowerCase(), AA = G + G, Aa = G + g, aa = g + g, K = [[AA, aa, 100, 0], [Aa, Aa, 75, 25], [Aa, aa, 50, 50], [AA, Aa, 100, 0]];
  if (s === 1) { const [p, q, x] = z.aus(K); return { frage: `${wer}: ${d} (${G}) ist dominant über ${r} (${g}). Kreuzung ${p} x ${q}. Welcher Anteil der Nachkommen zeigt das Merkmal „${d}“?`, richtig: `${x} %`, falsch: ['100 %', '75 %', '50 %', '25 %'].filter((y) => y !== `${x} %`), reihenfolge: ['25 %', '50 %', '75 %', '100 %'], erkl: `Kreuzungsquadrat: ${x === 100 ? `Alle Nachkommen besitzen mindestens ein ${G}.` : `${x} % besitzen mindestens ein ${G}, ${100 - x} % sind ${aa}.`}` }; }
  if (s === 2) { const [p, q, x, y] = z.aus([K[1], K[2]]), n = z.schritt(80, 400, 40); return zahl(`${wer}: ${d} (${G}) ist dominant über ${r} (${g}). Aus der Kreuzung ${p} x ${q} entstehen ${n} Nachkommen. Wie viele mit dem Merkmal „${r}“ erwartest du?`, n * y / 100, 'Nachkommen', [`Anteil ${aa}: ${y} %`, `${n} · ${de(y / 100)} = ${de(n * y / 100)}`], 0.001); }
  if (z.ganz(0, 1)) { const v = z.aus([[AA, aa, `nur „${d}“`], [Aa, aa, `je zur Hälfte „${d}“ und „${r}“`], [Aa, Aa, `„${d}“ und „${r}“ im Verhältnis 3 : 1`]]), alle = [`${AA} x ${aa}`, `${Aa} x ${aa}`, `${Aa} x ${Aa}`, `${aa} x ${aa}`]; const ok = `${v[0]} x ${v[1]}`; return { frage: `${wer}, ${d} (${G}) ist dominant über ${r} (${g}). Unter vielen Nachkommen findest du ${v[2]}. Welche Eltern passen dazu?`, richtig: ok, falsch: alle.filter((x) => x !== ok), erkl: `${ok} liefert genau dieses Verhältnis.` }; }
  const n = z.schritt(160, 960, 160), T = [['beide dominanten Merkmale', 9], ['nur das erste dominante Merkmal', 3], ['beide rezessiven Merkmale', 1]], [t, k] = z.aus(T);
  return zahl(`Zwei Merkmale werden unabhängig vererbt. Die Kreuzung AaBb x AaBb liefert ${n} Nachkommen. Wie viele zeigen ${t}?`, n * k / 16, 'Nachkommen', ['Verhältnis 9 : 3 : 3 : 1, zusammen 16 Teile', `${n} : 16 · ${k} = ${n * k / 16}`], 0.001);
};
const GT = { A: ['AA', 'A0'], B: ['BB', 'B0'], AB: ['AB'], 0: ['00'] }, gruppe = (g) => g.includes('A') && g.includes('B') ? 'AB' : g.includes('A') ? 'A' : g.includes('B') ? 'B' : '0';
const kinder = (p, q) => new Set([...p].flatMap((a) => [...q].map((b) => gruppe(a + b))));
export const blut = (s) => () => {
  const alle = ['A', 'B', 'AB', '0'], g = () => z.aus(['AA', 'A0', 'BB', 'B0', 'AB', '00']);
  if (s === 1) { const p = g(), q = g(), k = kinder(p, q); if (k.size === 4) return blut(1)(); return { frage: `Eltern mit den Genotypen ${p} und ${q}: Welche Blutgruppen sind bei Kindern möglich?`, richtig: alle.filter((x) => k.has(x)), falsch: alle.filter((x) => !k.has(x)), reihenfolge: alle, mehrere: true, erkl: `Kombiniere jedes Allel von ${p} mit jedem von ${q}.` }; }
  const p = z.aus(alle), q = z.aus(alle), k = new Set(GT[p].flatMap((a) => GT[q].flatMap((b) => [...kinder(a, b)])));
  if (s === 2) { if (k.size === 4) return blut(2)(); return { frage: `Mutter Blutgruppe ${p}, Vater Blutgruppe ${q}. Welche Blutgruppen sind bei Kindern **ausgeschlossen**?`, richtig: alle.filter((x) => !k.has(x)), falsch: alle.filter((x) => k.has(x)), reihenfolge: alle, mehrere: true, erkl: `Mögliche Genotypen: ${GT[p].join(' oder ')} und ${GT[q].join(' oder ')}. Möglich sind Kinder mit ${alle.filter((x) => k.has(x)).join(', ')}.` }; }
  // Vaterschaft: Welche Männer sind ausgeschlossen?
  const kind = z.aus([...k]), aus = alle.filter((v) => !GT[p].some((a) => GT[v].some((b) => kinder(a, b).has(kind)))); if (!aus.length) return blut(3)();
  return { frage: `Mutter Blutgruppe ${p}, Kind Blutgruppe ${kind}. Männer mit welcher Blutgruppe sind als leiblicher Vater ausgeschlossen?`, richtig: aus, falsch: alle.filter((x) => !aus.includes(x)), reihenfolge: alle, mehrere: true, erkl: `Das Kind hat ${GT[kind].join(' oder ')}. Prüfe, welches Allel es nicht von der Mutter (${GT[p].join(' oder ')}) haben kann.` };
};
export const punktmutation = (s) => () => {
  const c = Array.from({ length: 3 }, codon), m = c.join('');
  if (s === 1) { let i, n; do { i = z.ganz(0, 8); n = m.slice(0, i) + z.aus([...'AUGC'].filter((b) => b !== m[i])) + m.slice(i + 1); } while (false);
    const a = uebersetze(m), b = uebersetze(n), k = Math.floor(i / 3), t = b[k] === 'Stopp' ? 'Die Kette bricht vorzeitig ab.' : a[k] === b[k] ? 'Das Protein bleibt gleich.' : 'Eine Aminosäure wird ausgetauscht.', alle = ['Das Protein bleibt gleich.', 'Eine Aminosäure wird ausgetauscht.', 'Die Kette bricht vorzeitig ab.', 'Alle Aminosäuren ab dieser Stelle ändern sich.'];
    return { frage: `mRNA vorher: **${dreier(m)}**, nach der Mutation: **${dreier(n)}**. Was ist die Folge? Nutze die Codesonne.`, richtig: t, falsch: alle.filter((x) => x !== t), erkl: `${c[k]} = ${NAMEN[a[k]]}, ${dreier(n).split(' ')[k]} = ${NAMEN[b[k]]}.` }; }
  const i = z.ganz(1, 4), n = (m.slice(0, i) + m.slice(i + 1)), l = uebersetze(n.slice(0, 6)), w = (x) => x.map((y) => NAMEN[y]).join(', '), ok = w(l), f = new Set([w(uebersetze(m.slice(0, 6)))].filter((x) => x !== ok)); while (f.size < 3) { const x = w([aminosaeure(codon()), aminosaeure(codon())]); if (x !== ok) f.add(x); }
  return { frage: `Aus der mRNA **${dreier(m)}** geht die ${i + 1}. Base verloren. Wie lauten jetzt die ersten beiden Aminosäuren? Nutze die Codesonne.`, richtig: ok, falsch: [...f], erkl: `Das Leseraster verschiebt sich: ${dreier(n)}. Daraus wird ${ok}.` };
};
// Stammbaum mit zufälligen Erbanlagen; nur eindeutige Fälle werden gestellt
const ELTERN = { 3: [1, 2], 5: [1, 2], 6: [3, 4], 7: [3, 4], 8: [3, 4] }, ORT = { 1: [90, 34], 2: [180, 34], 3: [90, 122], 4: [180, 122], 5: [270, 122], 6: [55, 210], 7: [135, 210], 8: [215, 210] };
const krank = (g, dom) => dom ? g > 0 : g === 2; // g: Zahl der Krankheitsallele
const passt = (ph, dom) => { // alle möglichen Erbanlagen durchprobieren
  const W = {}; for (let i = 1; i <= 8; i++) W[i] = [0, 1, 2].filter((g) => krank(g, dom) === ph[i]); const aus = {}; for (let i = 1; i <= 8; i++) aus[i] = new Set();
  const kannKind = (a, b, k) => (a > 0 || b > 0 || k === 0) && k <= (a > 0) + (b > 0) && k >= (a === 2) + (b === 2);
  for (const a of W[1]) for (const b of W[2]) for (const c of W[3]) if (kannKind(a, b, c)) for (const e of W[5]) if (kannKind(a, b, e)) for (const d of W[4]) { const kk = [6, 7, 8].map((i) => W[i].filter((k) => kannKind(c, d, k))); if (kk.some((x) => !x.length)) continue; [a, b, c, d, e].forEach((v, i) => aus[i + 1].add(v)); kk.forEach((l, i) => l.forEach((v) => aus[i + 6].add(v))); }
  return aus;
};
const zufallsbaum = () => {
  for (;;) {
    const dom = Math.random() < 0.5, p = [0, 1, 1, 2], g = { 1: z.aus(p), 2: z.aus(p), 4: z.aus(p) }, all = (x) => x === 2 ? 1 : x === 1 ? +(Math.random() < 0.5) : 0;
    for (const k of [3, 5, 6, 7, 8]) g[k] = all(g[ELTERN[k][0]]) + all(g[ELTERN[k][1]]);
    const ph = {}, m = { 1: true, 2: false, 3: false, 4: true }; for (let i = 1; i <= 8; i++) { ph[i] = krank(g[i], dom); m[i] ??= Math.random() < 0.5; }
    const r = passt(ph, false), d = passt(ph, true); if (r[1].size && d[1].size || !Object.values(ph).some(Boolean)) continue; // beide Erbgänge möglich: neu
    return { dom, ph, m, moeglich: dom ? d : r, bild: { alt: 'Stammbaum einer Familie', svg: stammbaumSvg(Object.entries(ORT).map(([n, [x, y]]) => ({ n: +n, x, y, m: m[n], k: ph[n] })), [[1, 2, [3, 5]], [3, 4, [6, 7, 8]]], 240) } };
  }
};
export const stammbaum = (s) => () => {
  const b = zufallsbaum(), trio = [[1, 2, 3], [1, 2, 5], [3, 4, 6], [3, 4, 7], [3, 4, 8]].find(([x, y, k]) => b.ph[x] === b.dom && b.ph[y] === b.dom && b.ph[k] !== b.dom), grund = `${trio[0]} und ${trio[1]} sind beide ${b.dom ? 'betroffen' : 'gesund'}, ihr Kind ${trio[2]} ist ${b.dom ? 'gesund' : 'betroffen'}. Das geht nur bei ${b.dom ? 'dominantem' : 'rezessivem'} Erbgang.`;
  if (s === 1) { const p = [[1, 2], [3, 4]].find((x) => x[0] !== trio[0]); return { frage: 'Ist die Krankheit dominant oder rezessiv? Woran erkennst du das? (ausgefüllt = betroffen)', bild: b.bild, richtig: `${b.dom ? 'dominant' : 'rezessiv'}, wegen ${trio[0]}, ${trio[1]} und ${trio[2]}`, falsch: [`${b.dom ? 'rezessiv' : 'dominant'}, wegen ${trio[0]}, ${trio[1]} und ${trio[2]}`, `${b.dom ? 'rezessiv' : 'dominant'}, weil ${Object.values(b.ph).filter(Boolean).length} von 8 betroffen sind`], erkl: grund }; }
  const ein = Object.entries(b.moeglich).filter(([, v]) => v.size === 1), nm = (g) => ['aa', 'Aa', 'AA'][b.dom ? g : 2 - g], mehr = Object.entries(b.moeglich).filter(([, v]) => v.size === 2), offen = mehr.length && Math.random() < 0.3, [n, v] = z.aus(offen ? mehr : ein), ok = offen ? 'nicht sicher zu sagen' : nm([...v][0]);
  return { frage: `Autosomaler Erbgang, ausgefüllt = betroffen. Bestimme zuerst, ob er dominant oder rezessiv ist. Welchen Genotyp hat Person ${n}? (A ist das dominante Allel)`, bild: b.bild, richtig: ok, falsch: ['AA', 'Aa', 'aa', 'nicht sicher zu sagen'].filter((x) => x !== ok), reihenfolge: ['AA', 'Aa', 'aa', 'nicht sicher zu sagen'], erkl: `${grund} ${offen ? `Für Person ${n} passen ${[...v].map(nm).join(' und ')}.` : `Für Person ${n} passt nur ${ok}.`}` };
};
export const risiko = (s) => () => {
  const K = z.aus(['Mukoviszidose', 'Phenylketonurie', 'Sichelzellkrankheit']);
  if (s === 1) { const [t, w, e] = z.aus([['Beide Eltern sind gesunde Überträger (Aa)', 25, 'Aa x Aa ergibt 1 AA : 2 Aa : 1 aa.'], ['Ein Elternteil ist erkrankt (aa), der andere gesunder Überträger (Aa)', 50, 'aa x Aa ergibt 1 Aa : 1 aa.'], ['Ein Elternteil ist erkrankt (aa), der andere trägt das Allel sicher nicht (AA)', 0, 'aa x AA ergibt nur Aa.']]); return { frage: `${K} wird autosomal-rezessiv vererbt. ${t}. Wie wahrscheinlich erkrankt ein Kind?`, richtig: `${w} %`, falsch: ['0 %', '25 %', '50 %', '75 %'].filter((x) => x !== `${w} %`), reihenfolge: ['0 %', '25 %', '50 %', '75 %'], erkl: e }; }
  const [n, d] = z.aus([[1, 25], [1, 40], [1, 50], [1, 100]]), p = 1 / d / 4 * 100 * (2 / 3);
  return z.ganz(0, 1) ? zahl(`${K} (autosomal-rezessiv): In der Bevölkerung ist etwa jede ${d}. Person Überträger. Eine Überträgerin bekommt ein Kind mit einem gesunden Mann, über dessen Familie nichts bekannt ist. Wie hoch ist das Risiko für das Kind in Prozent?`, rund(100 / d / 4, 3), '%', [`Der Mann ist mit 1 : ${d} Überträger.`, 'Sind beide Überträger, erkrankt das Kind mit 1/4.', `1/${d} · 1/4 = 1/${d * 4} = ${de(rund(100 / d / 4, 3))} %`], 0.03)
    : zahl(`${K} (autosomal-rezessiv): Die Schwester eines Mannes ist erkrankt, er und die Eltern sind gesund. Seine Partnerin ist mit einer Wahrscheinlichkeit von 1 : ${d} Überträgerin. Wie hoch ist das Risiko für ein Kind in Prozent?`, rund(p, 3), '%', ['Die Eltern des Mannes sind Aa. Er ist gesund, also mit 2/3 Überträger.', `2/3 · 1/${d} · 1/4 = 1/${d * 6}`, `1/${d * 6} ≈ ${de(rund(p, 3))} %`], 0.04);
};

/* ---------- Oberstufe ---------- */
export const rgt = () => () => {
  const v = z.schritt(2, 12, 1), q = z.aus([2, 3]), n = z.ganz(1, 3), t = z.aus([5, 10]);
  return zahl(`Ein Enzym setzt bei ${t} °C ${v} µmol Substrat pro Minute um. Bei 10 °C mehr wird es jeweils ${q}-mal so schnell. Wie viel setzt es bei ${t + 10 * n} °C um?`, v * q ** n, 'µmol', [`${t + 10 * n} °C − ${t} °C = ${10 * n} °C, also ${n === 1 ? 'ein Schritt' : `${n} Schritte`} zu 10 °C`, `${v} · ${q}${hoch(n)} = ${v * q ** n}`], 0.001);
};
export const michaelis = () => () => {
  const V = z.schritt(20, 120, 20), km = z.aus([1, 2, 4, 5]), f = z.aus([1, 3, 4, 9]), S = km * f, v = V * f / (f + 1);
  if (z.ganz(0, 1)) return zahl(`Ein Enzym hat v_max = ${V} µmol/min und K_M = ${km} mmol/l. Wie schnell arbeitet es bei ${S} mmol/l Substrat? Nutze v = v_max · S : (K_M + S).`, v, 'µmol/min', [`${V} · ${S} : (${km} + ${S})`, `${V * S} : ${km + S} = ${de(rund(v, 2))}`]);
  return zahl(`Mit dem Hemmstoff hat ein Enzym weiter v_max = ${V} µmol/min, aber K_M steigt von ${km} auf ${3 * km} mmol/l (kompetitive Hemmung). Bei welcher Substratkonzentration erreicht es jetzt ${V / 2} µmol/min?`, 3 * km, 'mmol/l', [`${V / 2} ist die Hälfte von v_max.`, `Die halbe Höchstgeschwindigkeit wird bei der Konzentration K_M erreicht: ${3 * km} mmol/l.`], 0.001);
};
export const atp = (s) => () => {
  if (s === 1) { const n = z.ganz(2, 12), f = z.ganz(1, 6), a = n * 2.5 + f * 1.5; return zahl(`Je NADH entstehen in der Atmungskette rund 2,5 ATP, je FADH₂ rund 1,5 ATP. Wie viel ATP liefern ${n} NADH und ${f} FADH₂?`, a, 'ATP', [`${n} · 2,5 = ${de(n * 2.5)}`, `${f} · 1,5 = ${de(f * 1.5)}`, `zusammen ${de(a)}`], 0.001); }
  const g = z.schritt(10, 50, 5), p = z.schritt(20, 80, 20), glu = g * p / 100, a = glu * 30 + (g - glu) * 2;
  return zahl(`Eine Hefezelle baut ${g} Moleküle Glucose ab, ${p} % davon durch Zellatmung (30 ATP), den Rest durch Gärung (2 ATP). Wie viel ATP entsteht?`, a, 'ATP', [`Zellatmung: ${de(glu)} · 30 = ${de(glu * 30)}`, `Gärung: ${de(g - glu)} · 2 = ${de((g - glu) * 2)}`, `zusammen ${tz(a)}`], 0.001);
};
export const summation = (s) => () => {
  const e = z.ganz(2, 7), i = s === 1 ? 0 : z.ganz(1, 4), pe = z.aus([3, 4, 5]), pi = z.aus([3, 4]), u = -70 + e * pe - i * pi;
  if (s === 1) return zahl(`Das Ruhepotenzial am Axonhügel beträgt −70 mV. ${e} erregende Synapsen senden gleichzeitig, jede hebt die Spannung dort um ${pe} mV. Welche Spannung ergibt sich?`, u, 'mV', [`${e} · ${pe} mV = ${e * pe} mV`, `−70 mV + ${e * pe} mV = ${de(u)} mV`, u >= -50 ? 'Die Schwelle von −50 mV ist erreicht.' : 'Die Schwelle von −50 mV ist nicht erreicht.'], 0.001);
  const ja = u >= -50, satz = (x, y) => `${de(x)} mV, ${y ? 'ein' : 'kein'} Aktionspotenzial`, f = [satz(u, !ja), satz(-70 + e * pe, -70 + e * pe >= -50), satz(-70 - i * pi, false), satz(u + pi, u + pi >= -50), satz(u - pe, false)], ok = satz(u, ja);
  return { frage: `Ruhepotenzial −70 mV, Schwelle −50 mV. ${e} EPSP von je +${pe} mV und ${i} IPSP von je −${pi} mV treffen gleichzeitig am Axonhügel ein. Was geschieht?`, richtig: ok, falsch: [...new Set(f)].filter((x) => x !== ok).slice(0, 3), erkl: `−70 + ${e * pe} − ${i * pi} = ${de(u)} mV. Die Schwelle ist ${ja ? 'erreicht' : 'nicht erreicht'}.` };
};
export const pcr = (s) => () => {
  const n0 = z.aus([1, 5, 10, 20, 50]), n = z.ganz(4, 10);
  if (s === 1) return zahl(`Am Anfang ${n0 === 1 ? 'ist 1 DNA-Molekül' : `sind ${n0} DNA-Moleküle`} vorhanden. Wie viele sind es nach ${n} PCR-Zyklen im Idealfall?`, n0 * 2 ** n, 'Moleküle', [`${n0} · 2${hoch(n)}`, `= ${tz(n0 * 2 ** n)}`], 0.001);
  const d = z.aus([2, 3, 4]);
  return zahl(`Eine PCR startet mit ${n0} DNA-${n0 === 1 ? 'Molekül' : 'Molekülen'} und liefert ${tz(n0 * 2 ** n)}. Ein Zyklus dauert ${d} Minuten. Wie lange lief sie?`, n * d, 'min', [`${tz(n0 * 2 ** n)} : ${n0} = ${tz(2 ** n)} = 2${hoch(n)}, also ${n} Zyklen`, `${n} · ${d} min = ${n * d} min`], 0.001);
};
export const wachstum = (s) => () => {
  const K = z.aus([500, 1000, 2000, 4000]), r = z.aus([0.2, 0.4, 0.5, 0.8]), q = z.aus([0.1, 0.25, 0.5, 0.75, 0.9]), N = K * q, d = r * N * (1 - q);
  if (s === 1) { const n0 = z.schritt(100, 800, 100), p = z.aus([10, 20, 50]), a = n0 * (1 + p / 100), b = a * (1 + p / 100); return zahl(`Eine Population mit ${n0} Tieren wächst exponentiell um ${p} % pro Jahr. Wie viele Tiere sind es nach zwei Jahren?`, rund(b), 'Tiere', [`1. Jahr: ${n0} · ${de(1 + p / 100)} = ${de(rund(a, 1))}`, `2. Jahr: ${de(rund(a, 1))} · ${de(1 + p / 100)} = ${de(rund(b, 1))}`], 0.005); }
  return zahl(`Logistisches Wachstum mit r = ${de(r)} pro Jahr und K = ${tz(K)}. Wie groß ist der Zuwachs pro Jahr bei N = ${tz(N)}? Nutze r · N · (K − N) : K.`, rund(d, 1), 'Tiere', [`(K − N) : K = ${tz(K - N)} : ${tz(K)} = ${de(1 - q)}`, `${de(r)} · ${tz(N)} · ${de(1 - q)} = ${de(rund(d, 1))}`], 0.01);
};
export const allele = (s) => () => {
  if (s === 1) { const n = z.aus([50, 100, 200]), AA = n * z.aus([0.2, 0.3, 0.4, 0.5]), Aa = n * z.aus([0.2, 0.3, 0.4]), p = (2 * AA + Aa) / (2 * n) * 100; return zahl(`Eine Population hat ${n} Tiere: ${rund(AA)} mit AA, ${rund(Aa)} mit Aa, ${rund(n - AA - Aa)} mit aa. Wie häufig ist das Allel A in Prozent?`, rund(p, 1), '%', [`Alle Allele: 2 · ${n} = ${2 * n}`, `Allel A: 2 · ${rund(AA)} + ${rund(Aa)} = ${rund(2 * AA + Aa)}`, `${rund(2 * AA + Aa)} : ${2 * n} = ${de(rund(p, 1))} %`], 0.005); }
  const q = z.aus([0.1, 0.2, 0.3, 0.4]), p = rund(1 - q, 1), w = z.ganz(0, 1);
  return zahl(`In einer großen Population ohne Selektion sind ${de(rund(q * q * 100, 1))} % der Individuen rezessiv (aa). Wie viel Prozent sind ${w ? 'mischerbig (Aa)' : 'reinerbig dominant (AA)'}? (Hardy-Weinberg: p² + 2pq + q² = 1)`, rund((w ? 2 * p * q : p * p) * 100, 1), '%', [`q² = ${de(rund(q * q, 2))}, also q = ${de(q)}`, `p = 1 − ${de(q)} = ${de(p)}`, w ? `2pq = 2 · ${de(p)} · ${de(q)} = ${de(rund(2 * p * q, 2))}` : `p² = ${de(rund(p * p, 2))}`], 0.005);
};
export const uhr = (s) => () => {
  const v = z.ganz(1, 4), t = z.ganz(2, 15), d = 2 * v * t;
  if (s === 1) return zahl(`Zwei Arten unterscheiden sich in einem Gen in ${d} Basen. In jeder Linie ändern sich im Mittel ${v} ${v === 1 ? 'Base' : 'Basen'} pro Million Jahre. Vor wie vielen Millionen Jahren trennten sie sich?`, t, 'Mio. Jahre', ['Beide Linien verändern sich, deshalb zählt die Rate doppelt.', `${d} : (2 · ${v}) = ${t}`], 0.001);
  const t2 = t + z.ganz(3, 12), d2 = 2 * v * t2;
  return zahl(`Eichung mit Fossilien: Art A und B trennten sich vor ${t} Mio. Jahren und unterscheiden sich in ${d} Basen. Art A und C unterscheiden sich in ${d2} Basen. Wann trennten sich A und C?`, t2, 'Mio. Jahre', [`${d} Basen : ${t} Mio. Jahre = ${2 * v} Basen Unterschied je Mio. Jahre`, `${d2} : ${2 * v} = ${t2}`], 0.001);
};
const VERWANDT = [['einem Vollgeschwister', 0.5], ['einem Halbgeschwister', 0.25], ['einer Nichte (Kind eines Vollgeschwisters)', 0.25], ['einem Cousin', 0.125]];
export const hamilton = (s) => () => {
  const [w, r] = z.aus(VERWANDT), B = z.schritt(2, 12, 2), C = z.aus([1, 2]), g = r * B;
  if (s === 1) { const ja = g > C, gl = g === C; if (gl) return hamilton(1)(); return { frage: `Ein Tier hilft ${w} (r = ${de(r)}). Dieses hat dadurch ${B} Nachkommen mehr, der Helfer selbst ${C} weniger. Kann sich das Helfen nach der Hamilton-Regel durchsetzen?`, richtig: `${ja ? 'Ja' : 'Nein'}, ${de(g)} ist ${ja ? 'größer' : 'kleiner'} als ${C}`, falsch: [`${ja ? 'Nein' : 'Ja'}, ${de(g)} ist ${ja ? 'kleiner' : 'größer'} als ${C}`, `Ja, ${B} ist größer als ${C}`, 'Nein, Helfen lohnt sich nie'], erkl: `r · B = ${de(r)} · ${B} = ${de(g)}, C = ${C}.` }; }
  return zahl(`Ein Tier verzichtet auf ${C} ${C === 1 ? 'eigenen Nachkommen' : 'eigene Nachkommen'} und hilft ${w} (r = ${de(r)}). Wie viele zusätzliche Nachkommen muss die Hilfe mindestens bringen, damit r · B größer als C ist?`, C / r + 1, 'Nachkommen', [`B > C : r = ${C} : ${de(r)} = ${C / r}`, `Die nächste ganze Zahl ist ${C / r + 1}.`], 0.001);
};
