// Kleine Helfer für Polynom-Terme in TeX
export const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
// Koeffizienten [a_n, …, a_0] → TeX, z. B. [1, -3, 2] → x^2 - 3x + 2
export function polyTex(k, v = 'x') {
  const n = k.length - 1;
  let s = '';
  k.forEach((c, i) => {
    if (!c) return;
    const e = n - i, b = Math.abs(c);
    const z = e === 0 ? String(b) : `${b === 1 ? '' : b}${v}${e > 1 ? `^${e}` : ''}`;
    s += s ? ` ${c < 0 ? '-' : '+'} ${z}` : `${c < 0 ? '-' : ''}${z}`;
  });
  return s || '0';
}
export const linf = (r, v = 'x') => (r === 0 ? v : `(${v} ${vz(-r)})`);
