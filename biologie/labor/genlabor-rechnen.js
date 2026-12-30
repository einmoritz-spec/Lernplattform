// Genlabor, reine Rechnung: ablesen, vergleichen, Mutation benennen, schneiden. Folgen stehen immer als Gegenstrang 5'→3'
import { partner, mrna, uebersetze, NAMEN } from '../erbgut.js';

export const MAX = 300;
export const rna = (s) => mrna(partner(s));                                     // Gegenstrang → codogener Strang → mRNA
export const gegenlauf = (s) => [...partner(s)].reverse().join('');              // Partnerstrang, ebenfalls 5'→3' gelesen
export const anticodon = (c) => [...c].map((b) => ({ A: 'U', U: 'A', G: 'C', C: 'G' })[b]).join('');  // steht 3'→5' unter dem Codon
export const pruefe = (t) => {
  const s = t.toUpperCase().replace(/[\s\d]/g, ''), falsch = [...new Set(s.replace(/[ACGT]/g, ''))];
  return { s, fehler: falsch.length ? `Erlaubt sind nur A, C, G und T. Gefunden: ${falsch.slice(0, 4).join(' ')}` : s.length < 9 ? 'Gib mindestens 9 Basen ein.' : s.length > MAX ? `Das sind ${s.length} Basen. Höchstens ${MAX} passen.` : '' };
};

const EIG = { unpolar: 'Gly Ala Val Leu Ile Met Phe Trp Pro', polar: 'Ser Thr Cys Tyr Asn Gln', sauer: 'Asp Glu', basisch: 'Lys Arg His' };
export const eigenschaft = (a) => Object.keys(EIG).find((k) => EIG[k].includes(a)) || '';

// Ablesen: ab dem ersten AUG in Dreiergruppen bis zum Stoppcodon oder bis zum Ende
export function ablesen(s) {
  const m = rna(s), start = m.indexOf('AUG'), codons = [];
  let stopp = -1;
  if (start >= 0) for (let i = start; i + 3 <= m.length; i += 3) {
    const codon = m.slice(i, i + 3), as = uebersetze(codon)[0];
    codons.push({ i, codon, as });
    if (as === 'Stopp') { stopp = i; break; }
  }
  return { m, start, codons, stopp, kette: codons.filter((c) => c.as !== 'Stopp').map((c) => c.as), ende: codons.length ? codons.at(-1).i + 3 : 0 };
}

// Kleinste Zahl von Änderungen zwischen zwei Folgen, Lücken möglichst am Stück. o: Stelle im Original, n: Stelle in der neuen Folge
// Drei Tabellen: 0 Paar, 1 Base fehlt, 2 Base dazu. auf: neue Lücke, mehr: Lücke geht weiter
export function aenderungen(a, b) {
  const auf = 1.3, mehr = 1.05, w = b.length + 1, viel = 1e6, D = [0, 1, 2].map(() => new Float64Array((a.length + 1) * w).fill(viel)), her = [0, 1, 2].map(() => new Uint8Array((a.length + 1) * w));
  D[0][0] = 0;
  const setz = (k, q, vor, kosten) => { let g = 0; for (let v = 1; v < 3; v++) if (D[v][vor] + kosten(v) < D[g][vor] + kosten(g) - 1e-9) g = v; D[k][q] = D[g][vor] + kosten(g); her[k][q] = g; };
  for (let i = 0; i <= a.length; i++) for (let j = 0; j <= b.length; j++) {
    const q = i * w + j;
    if (i && j) { const c = a[i - 1] === b[j - 1] ? 0 : 1; setz(0, q, q - w - 1, () => c); }
    if (i) setz(1, q, q - w, (v) => (v === 1 ? mehr : auf));
    if (j) setz(2, q, q - 1, (v) => (v === 2 ? mehr : auf));
  }
  const l = []; let i = a.length, j = b.length, q = i * w + j, k = [0, 1, 2].reduce((g, v) => (D[v][q] < D[g][q] - 1e-9 ? v : g), 0);
  while (i || j) {
    q = i * w + j; const v = her[k][q];
    if (k === 0) { i--; j--; if (a[i] !== b[j]) l.unshift({ art: 'ersatz', o: i, n: j }); } else if (k === 1) { i--; l.unshift({ art: 'verlust', o: i, n: j }); } else { j--; l.unshift({ art: 'einschub', o: i, n: j }); }
    k = v;
  }
  return l;
}

const n1 = (n, e, m) => `${n === 1 ? 'eine' : n} ${n === 1 ? e : m}`;
/* bewerte(original, neu) → { art, titel, satz, liste, codon?, alt, jetzt }
   art: original, stumm, missense, nonsense, rasterschub, ausgleich, imraster, startverlust, stoppverlust, neustart, aussen, keinstart */
export function bewerte(orig, neu) {
  const alt = ablesen(orig), jetzt = ablesen(neu), liste = aenderungen(orig, neu);
  const r = (art, titel, satz, codon) => ({ art, titel, satz, codon, liste, alt, jetzt });
  if (!liste.length) return alt.start < 0 ? r('keinstart', 'Kein Startcodon', 'Ohne AUG beginnt die Translation nicht. Es entsteht kein Protein.') : r('original', 'Original', '');
  if (alt.start < 0) return jetzt.start < 0 ? r('keinstart', 'Kein Startcodon', 'Ohne AUG beginnt die Translation nicht. Es entsteht kein Protein.') : r('neustart', 'Neues Startcodon', 'Jetzt gibt es ein AUG. Die Translation kann beginnen.');
  const gleich = alt.kette.join() === jetzt.kette.join() && (alt.stopp < 0) === (jetzt.stopp < 0);
  const laenge = (x) => (x.art === 'einschub' ? 1 : x.art === 'verlust' ? -1 : 0);
  const versatz = liste.filter((x) => (x.art === 'einschub' ? x.o <= alt.start : x.o < alt.start)).reduce((s, x) => s + laenge(x), 0), start = alt.start + versatz;
  if (jetzt.m.slice(start, start + 3) !== 'AUG') return r('startverlust', 'Startcodon verloren', jetzt.start < 0 ? 'Ohne AUG beginnt die Translation nicht. Es entsteht kein Protein.' : 'Das Ribosom beginnt hier erst am nächsten AUG. So entsteht ein anderes Protein.');
  if (jetzt.start < start) return r('neustart', 'Neues Startcodon', 'Vor dem alten Start liegt jetzt ein AUG. Das Ribosom beginnt in diesem Modell schon dort.');
  const drin = liste.filter((x) => (x.art === 'einschub' ? x.o > alt.start : x.o >= alt.start) && x.o < alt.ende);
  if (!drin.length) return r('aussen', 'Außerhalb des Leserasters', !gleich ? 'Die Änderung liegt ganz am Ende. Davor bleibt die Kette gleich.' : 'Die Änderung liegt vor dem Start oder hinter dem Stopp. Das Protein bleibt gleich.');
  const schub = drin.filter((x) => x.art !== 'ersatz'), netto = schub.reduce((s, x) => s + laenge(x), 0);
  const hinten = jetzt.stopp < 0 ? (alt.stopp < 0 ? '' : ' Ein Stoppcodon fehlt jetzt.') : jetzt.kette.length < alt.kette.length ? ` Nach ${n1(jetzt.kette.length, 'Aminosäure', 'Aminosäuren')} kommt ein vorzeitiges Stoppcodon.` : '';
  if (schub.length) {
    if (gleich) return r('stumm', 'Stumme Mutation', 'Die Basenfolge ist anders, das Protein bleibt gleich.');
    if (alt.stopp >= 0 && schub[0].o >= alt.stopp) return r('stoppverlust', 'Stoppcodon verloren', jetzt.stopp < 0 ? 'Es folgt kein weiteres Stoppcodon. Das Ribosom liest bis zum Ende der mRNA.' : `Das Ribosom liest weiter. Das Protein hat jetzt ${jetzt.kette.length} statt ${alt.kette.length} Aminosäuren.`);
    const einE = schub.every((x) => x.art === 'einschub'), einV = schub.every((x) => x.art === 'verlust'), wo = einE ? 'Insertion' : einV ? 'Deletion' : 'Insertion und Deletion';
    if (netto % 3) return r('rasterschub', `Rasterschub durch ${wo}`, `${einE ? `${schub.length === 1 ? 'Eine Base ist' : `${schub.length} Basen sind`} dazugekommen` : einV ? `${schub.length === 1 ? 'Eine Base fehlt' : `${schub.length} Basen fehlen`}` : 'Basen fehlen und sind dazugekommen'}. Dahinter werden alle Dreiergruppen anders gelesen.${hinten}`);
    let nr = 0; const gruppen = [];                                              // direkt benachbarte Änderungen gehören zusammen
    for (const x of schub) { if (nr && x.o - gruppen.at(-1).bis <= 1 && gruppen.at(-1).art === x.art) { gruppen.at(-1).n++; gruppen.at(-1).bis = x.o; } else gruppen.push({ art: x.art, n: 1, bis: x.o }); nr++; }
    if (gruppen.every((g) => g.n % 3 === 0)) return r('imraster', `${wo} ohne Rasterschub`, `Die Zahl der Basen ist durch drei teilbar. Das Leseraster bleibt erhalten.${hinten}`);
    return r('ausgleich', 'Raster wiederhergestellt', `Zwischen den Änderungen ist das Raster verschoben. Dahinter stimmt es wieder.${hinten}`);
  }
  const paare = [...new Set(drin.map((x) => Math.floor((x.o - alt.start) / 3)))].filter((k) => alt.codons[k]).map((k) => {
    const a = alt.codons[k], c = jetzt.m.slice(a.i + versatz, a.i + versatz + 3);
    return { nr: k + 1, alt: a.codon, neu: c, asAlt: a.as, asNeu: uebersetze(c)[0] };
  });
  const N = paare.find((p) => p.asNeu === 'Stopp' && p.asAlt !== 'Stopp'), S = paare.find((p) => p.asAlt === 'Stopp' && p.asNeu !== 'Stopp'), M = paare.find((p) => p.asAlt !== p.asNeu);
  if (N) return r('nonsense', 'Nonsense-Mutation', `Aus dem Codon für ${NAMEN[N.asAlt]} wird ein Stoppcodon. Das Protein bricht nach ${n1(jetzt.kette.length, 'Aminosäure', 'Aminosäuren')} ab.`, N);
  if (S) return r('stoppverlust', 'Stoppcodon verloren', jetzt.stopp < 0 ? 'Es folgt kein weiteres Stoppcodon. Das Ribosom liest bis zum Ende der mRNA.' : `Das Ribosom liest weiter. Das Protein hat jetzt ${jetzt.kette.length} statt ${alt.kette.length} Aminosäuren.`, S);
  if (M) {
    const mehr = paare.filter((p) => p.asAlt !== p.asNeu).length, a = eigenschaft(M.asAlt), b = eigenschaft(M.asNeu);
    return r('missense', 'Missense-Mutation', mehr > 1 ? `${mehr} Aminosäuren sind ausgetauscht.` : `${NAMEN[M.asAlt]} wird durch ${NAMEN[M.asNeu]} ersetzt. ${a === b ? `Beide sind ${a}.` : `Aus ${a} wird ${b}.`}`, M);
  }
  if (!gleich) return r('aussen', 'Änderung am Ende', 'Die Kette ist am Ende anders lang. Davor bleibt sie gleich.');
  return r('stumm', 'Stumme Mutation', 'Das Codon ist anders, die Aminosäure bleibt gleich.', paare[0]);
}

export const ENZYME = {
  EcoRI: { stelle: 'GAATTC', nach: 1 }, BamHI: { stelle: 'GGATCC', nach: 1 }, HindIII: { stelle: 'AAGCTT', nach: 1 }, SmaI: { stelle: 'CCCGGG', nach: 3 },
};
// Schnittstellen auf beiden Strängen. oben und unten: vor welcher Spalte der jeweilige Strang getrennt wird
export function schnitte(s, name) {
  const { stelle, nach } = ENZYME[name], n = stelle.length, gegen = gegenlauf(s), l = new Map();
  for (let i = s.indexOf(stelle); i >= 0; i = s.indexOf(stelle, i + 1)) l.set(i, { i, oben: i + nach });
  for (let k = gegen.indexOf(stelle); k >= 0; k = gegen.indexOf(stelle, k + 1)) { const i = s.length - k - n; l.set(i, { i, ...l.get(i), unten: s.length - (k + nach) }); }
  return [...l.values()].filter((x) => x.oben >= 0 && x.unten >= 0).sort((a, b) => a.i - b.i);
}
export const stuecke = (s, name) => { const g = [0, ...schnitte(s, name).map((x) => x.oben), s.length]; return g.slice(1).map((x, i) => ({ von: g[i], bis: x, n: x - g[i] })); };

// Beispiele. HBB: NCBI RefSeq NM_000518.5, Anfang der codierenden Sequenz (20 Codons)
const HBB = 'ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAAC';
const tausch = (s, i, b) => s.slice(0, i) + b + s.slice(i + 1);
const schub = 'ATGGCTAAAGTTCTGGATTACGGTCGTAACGAACTGTGGTCCTAA';
const stopp = 'ATGAAACTGTCTGTTCAGGCTGACTGGATCCGTTTCTAA';
export const BEISPIELE = {
  klein: { name: 'Kleines Protein', orig: 'ACATGGCTTTCAAAGATCTGTCTGTACGTGAAATCTGGAACTAAGC' },
  sichel: { name: 'Sichelzellanämie', orig: HBB, neu: tausch(HBB, 19, 'T'), wahl: ['Gesund', 'Krank'], blick: 19, offen: true },
  schub: { name: 'Rasterschub', orig: schub, neu: `${schub.slice(0, 11)}C${schub.slice(11)}`, wahl: ['Original', 'Verändert'], blick: 11 },
  stopp: { name: 'Stoppsignal', orig: stopp, neu: tausch(stopp, 15, 'T'), wahl: ['Original', 'Verändert'], blick: 15 },
  schere: { name: 'Genschere', orig: 'ACATGGCTTCAGGAATTCTGACCTGATCGTACGGATCCTTGCATGACTGGTCAAGCTTACGATTGCCTGTTCAGACGTGAATTCGGTACCTAGTCACCCGGGATTGCAGTCGATACTGAGCTAA', schnitt: true },
};
