// Linearer Term als TeX: linTerm([2, -1], ['x', 'y']) → "2x - y"
export function linTerm(ko, vars) {
  let s = '';
  ko.forEach((c, i) => {
    if (!c) return;
    const a = Math.abs(c), z = `${a === 1 && vars[i] ? '' : String(a).replace('.', '{,}')}${vars[i]}`;
    s += s ? ` ${c < 0 ? '-' : '+'} ${z}` : `${c < 0 ? '-' : ''}${z}`;
  });
  return s || '0';
}
export const gl = (ko, vars, rechts) => `${linTerm(ko, vars)} = ${String(rechts).replace('.', '{,}')}`;
