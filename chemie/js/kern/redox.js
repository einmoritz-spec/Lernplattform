// Standardpotentiale in V bei 25 °C (CRC Handbook of Chemistry and Physics, gerundet)
export const POTENTIALE = [['Mg', 2, -2.37, 'Magnesium'], ['Al', 3, -1.66, 'Aluminium'], ['Zn', 2, -.76, 'Zink'], ['Fe', 2, -.45, 'Eisen'], ['Ni', 2, -.26, 'Nickel'], ['Sn', 2, -.14, 'Zinn'], ['Pb', 2, -.13, 'Blei'], ['Cu', 2, .34, 'Kupfer'], ['Ag', 1, .80, 'Silber']].map(([m, z, e, name]) => ({ m, z, e, name, ion: `${m}^${z > 1 ? z : ''}+` }));
export const paar = (m) => POTENTIALE.find((x) => x.m === m);
/** Nernst-Gleichung für Metall/Metall-Ion bei 25 °C */
export const nernst = (x, c) => x.e + (.059 / x.z) * Math.log10(c);
