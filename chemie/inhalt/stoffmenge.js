import { thema, w, m, z, r, n, l, f, g, o, zuf } from '../js/bauen.js';
export default thema({
  id: 'stoffmenge', klasse: 8, bereich: 'reaktionen', titel: 'Masse, Stoffmenge, molare Masse', kurz: 'Zählen durch Wiegen',
  abschnitte: [
    { t: 'Das Mol', x: 'Atome sind zu klein zum Zählen. Man fasst sie zu Paketen zusammen: Ein **Mol** enthält rund $6{,}022 \\cdot 10^{23}$ Teilchen. Die Größe heißt **Stoffmenge** $n$.' },
    { t: 'Molare Masse', x: 'Die **molare Masse** $M$ gibt an, wie viel Gramm ein Mol wiegt. Für ein Element steht der Zahlenwert im Periodensystem: Die Atommasse von Kohlenstoff ist 12 u, die molare Masse 12 g/mol. Bei Verbindungen addiert man:\n\n$M(\\text{H}_2\\text{O}) = 2 \\cdot 1\\,\\frac{\\text{g}}{\\text{mol}} + 16\\,\\frac{\\text{g}}{\\text{mol}} = 18\\,\\frac{\\text{g}}{\\text{mol}}$' },
    { t: 'Die Formel', x: 'Drei Größen hängen zusammen: $M = \\frac{m}{n}$, also $m = n \\cdot M$ und $n = \\frac{m}{M}$. 36 g Wasser sind $\\frac{36\\,\\text{g}}{18\\,\\text{g/mol}} = 2\\,\\text{mol}$.' },
    { t: 'Rechnen mit Gleichungen', x: 'Die Zahlen in der Gleichung sind auch Verhältnisse von Stoffmengen. {2 Mg + O2 -> 2 MgO} heißt: 2 mol Magnesium reagieren mit 1 mol Sauerstoff zu 2 mol Magnesiumoxid. Vorgehen: Masse in Stoffmenge umrechnen, Verhältnis ablesen, zurückrechnen.' },
  ],
  merke: ['$n = \\frac{m}{M}$', 'Die Zahlen in der Reaktionsgleichung geben das Verhältnis der Stoffmengen an, nicht der Massen.'],
  fehler: [['Ein Mol Blei enthält mehr Atome als ein Mol Kohlenstoff.', 'Es sind gleich viele. Ein Mol Blei wiegt nur mehr, weil jedes Atom schwerer ist.'], ['2 g Wasserstoff reagieren mit 1 g Sauerstoff.', 'Das Verhältnis 2 : 1 gilt für die Stoffmengen. Für die Massen gilt 4 g zu 32 g, also 1 : 8.']],
  aufgaben: [
    zuf(1, (r) => { const x = r.aus(['CO2', 'H2O', 'NH3', 'CH4', 'MgO', 'SO2', 'NaCl', 'CaO']); return n(1, `Berechne die molare Masse von {${x}}.`, r.M(x), 'g/mol', `Addiere die molaren Massen aller Atome: ${r.Mweg(x)}.`, .012); }),
    zuf(1, (r) => { const x = r.aus(['H2O', 'CO2', 'NaCl', 'O2', 'CaCO3']), k = r.aus([.5, 1.5, 2, 3, 4]); return n(1, `Welche Masse haben ${r.z(k, 1)} mol {${x}}?`, k * r.M(x), 'g', `$m = n \\cdot M = ${r.t(k, 1)}\\,\\text{mol} \\cdot ${r.t(r.M(x), 1)}\\,\\frac{\\text{g}}{\\text{mol}}$`); }),
    w(1, 'Was gibt die Stoffmenge an?', 'wie viele Teilchen es sind, in Mol', ['wie schwer ein Stoff ist', 'wie viel Raum ein Stoff braucht', 'wie dicht ein Stoff ist']),
    zuf(2, (r) => { const x = r.aus(['H2O', 'CO2', 'NaOH', 'Fe', 'Al2O3', 'C6H12O6']), k = r.int(2, 30) / 10, ma = k * r.M(x); return n(2, `Welche Stoffmenge sind ${r.z(ma, 1)} g {${x}}?`, k, 'mol', `$n = \\frac{m}{M} = \\frac{${r.t(ma, 1)}\\,\\text{g}}{${r.t(r.M(x), 1)}\\,\\text{g/mol}}$`, .03); }),
    zuf(2, (r) => { const k = r.int(1, 8) / 2, ma = k * r.M('Mg'); return n(2, `${r.z(ma, 1)} g Magnesium verbrennen vollständig: {2 Mg + O2 -> 2 MgO}. Welche Masse Magnesiumoxid entsteht?`, k * r.M('MgO'), 'g', `$n(\\text{Mg}) = ${r.t(k, 1)}\\,\\text{mol}$. Es entsteht dieselbe Stoffmenge Magnesiumoxid: $m = ${r.t(k, 1)}\\,\\text{mol} \\cdot ${r.t(r.M('MgO'), 1)}\\,\\frac{\\text{g}}{\\text{mol}}$`, .03); }),
    zuf(3, (r) => { const k = r.int(1, 10), ma = k * r.M('C'); return n(3, `Wie viel Sauerstoff wird für die vollständige Verbrennung von ${r.z(ma, 0)} g Kohlenstoff gebraucht? {C + O2 -> CO2}`, k * r.M('O2'), 'g', `$n(\\text{C}) = ${k}\\,\\text{mol}$, Verhältnis 1 : 1, also $m(\\text{O}_2) = ${k}\\,\\text{mol} \\cdot 32\\,\\frac{\\text{g}}{\\text{mol}}$`, .03); }),
    zuf(3, (r) => { const t = r.int(1, 6), al = t * 1000; return n(3, `Aus ${t} t Aluminiumoxid wird durch Elektrolyse Aluminium gewonnen: {2 Al2O3 -> 4 Al + 3 O2}. Wie viele Kilogramm Aluminium entstehen höchstens?`, al * 2 * r.M('Al') / r.M('Al2O3'), 'kg', `Aluminiumanteil: $\\frac{2 \\cdot 27}{102} \\approx 0{,}529$, mal ${al} kg.`, .03); }),
    zuf(3, (r) => { const k = r.int(2, 9); return n(3, `Wie viele Moleküle sind ${k * 18} g Wasser? Gib den Faktor vor $10^{23}$ an.`, k * 6.022, '· 10²³', `$n = ${k}\\,\\text{mol}$, $N = n \\cdot N_A = ${k} \\cdot 6{,}022 \\cdot 10^{23}$`, .02); }),
  ],
});
