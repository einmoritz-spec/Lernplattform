// Genetischer Code und kleine Helfer für Basenfolgen
const AS = { UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu', CU: 'Leu', AUU: 'Ile', AUC: 'Ile', AUA: 'Ile', AUG: 'Met', GU: 'Val', UC: 'Ser', CC: 'Pro', AC: 'Thr', GC: 'Ala', UAU: 'Tyr', UAC: 'Tyr', UAA: 'Stopp', UAG: 'Stopp', CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln', AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys', GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu', UGU: 'Cys', UGC: 'Cys', UGA: 'Stopp', UGG: 'Trp', CG: 'Arg', AGU: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg', GG: 'Gly' };
export const NAMEN = { Phe: 'Phenylalanin', Leu: 'Leucin', Ile: 'Isoleucin', Met: 'Methionin', Val: 'Valin', Ser: 'Serin', Pro: 'Prolin', Thr: 'Threonin', Ala: 'Alanin', Tyr: 'Tyrosin', His: 'Histidin', Gln: 'Glutamin', Asn: 'Asparagin', Lys: 'Lysin', Asp: 'Asparaginsäure', Glu: 'Glutaminsäure', Cys: 'Cystein', Trp: 'Tryptophan', Arg: 'Arginin', Gly: 'Glycin', Stopp: 'Stopp' };
export const aminosaeure = (codon) => AS[codon] || AS[codon.slice(0, 2)];
const T = (von, zu) => (s) => [...s].map((b) => zu[von.indexOf(b)] ?? b).join('');
export const partner = T('ATGC', 'TACG'), mrna = T('ATGC', 'UACG'), codogen = T('AUGC', 'TACG');
export const dreier = (s) => s.match(/.{1,3}/g).join(' ');
export const uebersetze = (m) => m.match(/.{3}/g).map(aminosaeure);
