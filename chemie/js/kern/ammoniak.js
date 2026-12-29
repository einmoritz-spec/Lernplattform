// Gleichgewicht der Ammoniaksynthese N2 + 3 H2 ⇌ 2 NH3 (ideale Gase, Ausgangsgemisch 1 : 3).
// Gleichgewichtskonstante nach Gillespie und Beattie (1930) für ½ N2 + 3/2 H2 ⇌ NH3, Druck in atm. Über etwa 300 bar weicht das reale Gas merklich ab.
export function ammoniakAnteil(celsius, bar) {
  const T = celsius + 273.15, P = bar / 1.01325;
  const K = 10 ** (-2.691122 * Math.log10(T) - 5.519265e-5 * T + 1.848863e-7 * T * T + 2001.6 / T + 2.6899);
  const a = K * P * Math.sqrt(27) / 16; // x / (1 − x)² = a
  return (2 * a + 1 - Math.sqrt(4 * a + 1)) / (2 * a);
}
