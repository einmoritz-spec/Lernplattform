// Elektronenkonfiguration der Elemente 1 bis 36 (Grundzustand, mit den Ausnahmen Chrom und Kupfer)
const REIHE = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]];
export function konfiguration(z) {
  const k = {}; let r = z;
  for (const [o, n] of REIHE) { if (!r) break; k[o] = Math.min(n, r); r -= k[o]; }
  if (z === 24 || z === 29) { k['4s'] = 1; k['3d'] += 1; }
  return k;
}
const GAS = [[18, 'Ar'], [10, 'Ne'], [2, 'He']];
/** kurz: „[Ne] 3s1“, sonst alle Orbitale, geordnet nach Hauptquantenzahl */
export function schreibe(k, z, kurz) {
  const g = kurz && GAS.find(([n]) => n < z), weg = g ? Object.keys(konfiguration(g[0])) : [];
  const ord = Object.entries(k).filter(([o]) => !weg.includes(o)).sort(([a], [b]) => a[0] - b[0] || 'spd'.indexOf(a[1]) - 'spd'.indexOf(b[1]));
  return { gas: g?.[1] || null, teile: ord };
}
