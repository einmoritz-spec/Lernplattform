// Formelsammlung: Einheiten, Vorsätze, Naturkonstanten (CODATA 2022) und Stofftabellen. Nur Daten.
const u = (t) => `\\text{${t}}`;
const bruch = (z, n) => `\\tfrac{${z}}{${n}}`;
// Einheit: [Schreibweise, Faktor zur SI-Einheit, TeX]. Die erste ist die SI-Einheit.
const kl = (name, liste) => ({ name, liste: liste.map(([n, f, tex]) => ({ n, f, tex: tex ?? u(n) })) });
const PI = Math.PI;
export const KLASSEN = {
  zahl: kl('Zahl', [['', 1, '']]),
  anteil: kl('Anteil', [['', 1, ''], ['%', 0.01, '\\%']]),
  laenge: kl('Länge', [['m', 1], ['km', 1e3], ['cm', 1e-2], ['mm', 1e-3], ['µm', 1e-6, '\\text{µm}'], ['nm', 1e-9], ['pm', 1e-12]]),
  flaeche: kl('Fläche', [['m²', 1, u('m') + '^2'], ['cm²', 1e-4, u('cm') + '^2'], ['mm²', 1e-6, u('mm') + '^2'], ['km²', 1e6, u('km') + '^2']]),
  volumen: kl('Volumen', [['m³', 1, u('m') + '^3'], ['L', 1e-3], ['cm³', 1e-6, u('cm') + '^3'], ['mL', 1e-6], ['mm³', 1e-9, u('mm') + '^3']]),
  masse: kl('Masse', [['kg', 1], ['g', 1e-3], ['t', 1e3], ['mg', 1e-6], ['u', 1.66053906892e-27]]),
  zeit: kl('Zeit', [['s', 1], ['ms', 1e-3], ['µs', 1e-6, '\\text{µs}'], ['ns', 1e-9], ['min', 60], ['h', 3600], ['d', 86400], ['a', 31557600]]),
  tempo: kl('Geschwindigkeit', [['m/s', 1, bruch(u('m'), u('s'))], ['km/h', 1 / 3.6, bruch(u('km'), u('h'))], ['km/s', 1e3, bruch(u('km'), u('s'))], ['cm/s', 1e-2, bruch(u('cm'), u('s'))]]),
  beschl: kl('Beschleunigung', [['m/s²', 1, bruch(u('m'), u('s') + '^2')]]),
  ortsfaktor: kl('Ortsfaktor', [['N/kg', 1, bruch(u('N'), u('kg'))], ['m/s²', 1, bruch(u('m'), u('s') + '^2')]]),
  kraft: kl('Kraft', [['N', 1], ['kN', 1e3], ['mN', 1e-3], ['µN', 1e-6, '\\text{µN}']]),
  energie: kl('Energie', [['J', 1], ['kJ', 1e3], ['MJ', 1e6], ['Wh', 3600], ['kWh', 3.6e6], ['eV', 1.602176634e-19], ['keV', 1.602176634e-16], ['MeV', 1.602176634e-13]]),
  leistung: kl('Leistung', [['W', 1], ['kW', 1e3], ['MW', 1e6], ['mW', 1e-3]]),
  druck: kl('Druck', [['Pa', 1], ['hPa', 100], ['kPa', 1e3], ['MPa', 1e6], ['bar', 1e5], ['mbar', 100]]),
  dichte: kl('Dichte', [['kg/m³', 1, bruch(u('kg'), u('m') + '^3')], ['g/cm³', 1e3, bruch(u('g'), u('cm') + '^3')], ['kg/L', 1e3, bruch(u('kg'), u('L'))]]),
  spannung: kl('Spannung', [['V', 1], ['mV', 1e-3], ['kV', 1e3], ['MV', 1e6]]),
  strom: kl('Stromstärke', [['A', 1], ['mA', 1e-3], ['µA', 1e-6, '\\text{µA}']]),
  widerstand: kl('Widerstand', [['Ω', 1, '\\Omega'], ['kΩ', 1e3, u('k') + '\\Omega'], ['MΩ', 1e6, u('M') + '\\Omega'], ['mΩ', 1e-3, u('m') + '\\Omega']]),
  ladung: kl('Ladung', [['C', 1], ['mC', 1e-3], ['µC', 1e-6, '\\text{µC}'], ['nC', 1e-9], ['pC', 1e-12], ['Ah', 3600]]),
  kapazitaet: kl('Kapazität', [['F', 1], ['mF', 1e-3], ['µF', 1e-6, '\\text{µF}'], ['nF', 1e-9], ['pF', 1e-12]]),
  induktivitaet: kl('Induktivität', [['H', 1], ['mH', 1e-3], ['µH', 1e-6, '\\text{µH}']]),
  frequenz: kl('Frequenz', [['Hz', 1], ['kHz', 1e3], ['MHz', 1e6], ['GHz', 1e9], ['THz', 1e12], ['1/s', 1, bruch('1', u('s'))]]),
  kreisfreq: kl('Kreisfrequenz', [['1/s', 1, bruch('1', u('s'))]]),
  winkel: kl('Winkel', [['°', PI / 180, '^\\circ'], ['rad', 1, u('rad')]]),
  temperatur: kl('Temperatur', [['K', 1]]),
  celsius: kl('Celsius', [['°C', 1, '^\\circ' + u('C')]]),
  dtemp: kl('Temperaturunterschied', [['K', 1]]),
  waermekap: kl('spez. Wärmekapazität', [['J/(kg·K)', 1, bruch(u('J'), u('kg') + '\\cdot' + u('K'))], ['kJ/(kg·K)', 1e3, bruch(u('kJ'), u('kg') + '\\cdot' + u('K'))]]),
  latent: kl('spez. Umwandlungswärme', [['J/kg', 1, bruch(u('J'), u('kg'))], ['kJ/kg', 1e3, bruch(u('kJ'), u('kg'))]]),
  ausdehnung: kl('Längenausdehnungszahl', [['1/K', 1, bruch('1', u('K'))], ['mm/(m·K)', 1e-3, bruch(u('mm'), u('m') + '\\cdot' + u('K'))]]),
  federk: kl('Federkonstante', [['N/m', 1, bruch(u('N'), u('m'))], ['N/cm', 100, bruch(u('N'), u('cm'))]]),
  impuls: kl('Impuls', [['kg·m/s', 1, bruch(u('kg') + '\\cdot' + u('m'), u('s'))], ['N·s', 1, u('N') + '\\cdot' + u('s')]]),
  daempfung: kl('Dämpfungskonstante', [['kg/s', 1, bruch(u('kg'), u('s'))]]),
  bfeld: kl('Flussdichte', [['T', 1], ['mT', 1e-3], ['µT', 1e-6, '\\text{µT}']]),
  fluss: kl('magn. Fluss', [['Wb', 1], ['mWb', 1e-3], ['µWb', 1e-6, '\\text{µWb}'], ['Vs', 1]]),
  efeld: kl('Feldstärke', [['V/m', 1, bruch(u('V'), u('m'))], ['N/C', 1, bruch(u('N'), u('C'))], ['kV/m', 1e3, bruch(u('kV'), u('m'))], ['kV/cm', 1e5, bruch(u('kV'), u('cm'))]]),
  intensitaet: kl('Intensität', [['W/m²', 1, bruch(u('W'), u('m') + '^2')], ['mW/m²', 1e-3, bruch(u('mW'), u('m') + '^2')], ['µW/m²', 1e-6, bruch('\\text{µW}', u('m') + '^2')]]),
  pegel: kl('Pegel', [['dB', 1]]),
  preis: kl('Preis', [['€/kWh', 1 / 3.6e6, bruch('€', u('kWh'))], ['ct/kWh', 0.01 / 3.6e6, bruch(u('ct'), u('kWh'))]]),
  kosten: kl('Kosten', [['€', 1, '€'], ['ct', 0.01]]),
  aktivitaet: kl('Aktivität', [['Bq', 1], ['kBq', 1e3], ['MBq', 1e6]]),
  dosis: kl('Energiedosis', [['Gy', 1], ['mGy', 1e-3], ['µGy', 1e-6, '\\text{µGy}']]),
  aequidosis: kl('Äquivalentdosis', [['Sv', 1], ['mSv', 1e-3], ['µSv', 1e-6, '\\text{µSv}']]),
  rhoel: kl('spez. Widerstand', [['Ω·mm²/m', 1e-6, bruch('\\Omega\\cdot' + u('mm') + '^2', u('m'))], ['Ω·m', 1, '\\Omega\\cdot' + u('m')]]),
  wirkung: kl('Wirkung', [['J·s', 1, u('J') + '\\cdot' + u('s')]]),
  gkonst: kl('Gravitationskonstante', [['N·m²/kg²', 1, bruch(u('N') + '\\cdot' + u('m') + '^2', u('kg') + '^2')]]),
  epsk: kl('elektrische Feldkonstante', [['As/(Vm)', 1, bruch(u('As'), u('Vm'))]]),
  muk: kl('magnetische Feldkonstante', [['Vs/(Am)', 1, bruch(u('Vs'), u('Am'))]]),
  sigmak: kl('Stefan-Boltzmann-Konstante', [['W/(m²·K⁴)', 1, bruch(u('W'), u('m') + '^2\\cdot' + u('K') + '^4')]]),
  jemeter: kl('je Meter', [['1/m', 1, bruch('1', u('m'))]]),
  anzahldichte: kl('Teilchendichte', [['1/m³', 1, bruch('1', u('m') + '^3')]]),
};
export const einheit = (klasse, name) => KLASSEN[klasse].liste.find((e) => e.n === name);

// Klassen, die im Umrechner angeboten werden
export const UMRECHNER = ['tempo', 'laenge', 'flaeche', 'volumen', 'masse', 'zeit', 'energie', 'leistung', 'druck', 'dichte', 'kraft', 'temperatur', 'winkel', 'ladung', 'frequenz', 'spannung', 'strom', 'widerstand'];

export const VORSAETZE = [
  ['p', 'Piko', -12], ['n', 'Nano', -9], ['µ', 'Mikro', -6], ['m', 'Milli', -3], ['c', 'Zenti', -2], ['d', 'Dezi', -1], ['', 'ohne', 0], ['h', 'Hekto', 2], ['k', 'Kilo', 3], ['M', 'Mega', 6], ['G', 'Giga', 9], ['T', 'Tera', 12],
];
export const BEISPIEL_VORSATZ = { '-12': 'Atomdurchmesser etwa 100 pm', '-9': 'Lichtwellen 400 bis 700 nm', '-6': 'Haar etwa 70 µm dick', '-3': 'Münze etwa 2 mm dick', '-2': 'Fingerbreite etwa 1 cm', '-1': 'Handbreite etwa 1 dm', 0: 'Tisch etwa 1 m', 2: 'Luftdruck etwa 1000 hPa', 3: 'Schulweg etwa 2 km', 6: 'Kraftwerk einige 100 MW', 9: 'Prozessor etwa 3 GHz', 12: 'Rotes Licht etwa 430 THz' };

// [Name, Zeichen (TeX), Wert als Text, Zehnerpotenz, Einheit (TeX), exakt, Unsicherheit]
export const KONSTANTEN = [
  ['Lichtgeschwindigkeit im Vakuum', 'c', '299792458', 0, bruch(u('m'), u('s')), true],
  ['Planck-Konstante', 'h', '6,62607015', -34, u('J') + '\\cdot' + u('s'), true],
  ['Elementarladung', 'e', '1,602176634', -19, u('C'), true],
  ['Boltzmann-Konstante', 'k_B', '1,380649', -23, bruch(u('J'), u('K')), true],
  ['Avogadro-Konstante', 'N_A', '6,02214076', 23, bruch('1', u('mol')), true],
  ['Gaskonstante', 'R', '8,314462618', 0, bruch(u('J'), u('mol') + '\\cdot' + u('K')), true],
  ['Gravitationskonstante', '\\gamma', '6,67430', -11, bruch(u('N') + '\\cdot' + u('m') + '^2', u('kg') + '^2'), false, '±0,00015'],
  ['Elektrische Feldkonstante', '\\varepsilon_0', '8,8541878188', -12, bruch(u('As'), u('Vm')), false, '±0,0000000014'],
  ['Magnetische Feldkonstante', '\\mu_0', '1,25663706127', -6, bruch(u('Vs'), u('Am')), false, '±0,00000000020'],
  ['Masse des Elektrons', 'm_e', '9,1093837139', -31, u('kg'), false, '±0,0000000028'],
  ['Masse des Protons', 'm_p', '1,67262192595', -27, u('kg'), false, '±0,00000000052'],
  ['Masse des Neutrons', 'm_n', '1,67492750056', -27, u('kg'), false, '±0,00000000085'],
  ['Atomare Masseneinheit', 'u', '1,66053906892', -27, u('kg'), false, '±0,00000000052'],
  ['Stefan-Boltzmann-Konstante', '\\sigma', '5,670374419', -8, bruch(u('W'), u('m') + '^2\\cdot' + u('K') + '^4'), true],
  ['Rydberg-Konstante', 'R_\\infty', '10973731,568157', 0, bruch('1', u('m')), false, '±0,000012'],
  ['Feinstrukturkonstante', '\\alpha', '7,2973525643', -3, '', false, '±0,0000000011'],
  ['Normfallbeschleunigung', 'g_n', '9,80665', 0, bruch(u('m'), u('s') + '^2'), true],
  ['Normdruck', 'p_n', '101325', 0, u('Pa'), true],
];
// Keine Naturkonstanten, sondern gemessene Richtwerte
export const RICHTWERTE = [
  ['Solarkonstante', 'S', '1361', 0, bruch(u('W'), u('m') + '^2')],
  ['Masse der Erde', 'M_E', '5,972', 24, u('kg')],
  ['Mittlerer Erdradius', 'R_E', '6,371', 6, u('m')],
  ['Masse der Sonne', 'M_S', '1,989', 30, u('kg')],
  ['Masse des Mondes', 'M_M', '7,35', 22, u('kg')],
  ['Abstand Erde bis Sonne', 'r_{ES}', '1,496', 11, u('m')],
  ['Abstand Erde bis Mond', 'r_{EM}', '3,844', 8, u('m')],
];

// Stofftabellen mit denselben Werten wie in den Themen. werte: [Stoff, Anzeige, Zahl]
const st = (id, titel, thema, klasse, einh, werte) => ({ id, titel, thema, klasse, einh, werte: werte.map(([n, a]) => [n, a, +a.replace('etwa ', '').replace('−', '-').replace(',', '.')]) });
export const TABELLEN = [
  st('dichte', 'Dichte', 'dichte', 'dichte', 'g/cm³', [['Luft', '0,0012'], ['Fichtenholz (trocken)', 'etwa 0,5'], ['Speiseöl', 'etwa 0,9'], ['Eis', '0,92'], ['Wasser', '1,0'], ['Glas', 'etwa 2,5'], ['Aluminium', '2,7'], ['Eisen', '7,9'], ['Kupfer', '8,9'], ['Blei', '11,3'], ['Gold', '19,3']]),
  st('waermekap', 'Spezifische Wärmekapazität', 'waermemenge', 'waermekap', 'kJ/(kg·K)', [['Wasser', '4,19'], ['Ethanol', '2,4'], ['Speiseöl', 'etwa 2,0'], ['Aluminium', '0,90'], ['Glas', 'etwa 0,8'], ['Eisen', '0,45'], ['Kupfer', '0,39'], ['Blei', '0,13']]),
  st('brechzahl', 'Brechzahl', 'brechungsgesetz', 'zahl', '', [['Vakuum', '1'], ['Luft', '1,0003'], ['Wasser', '1,33'], ['Plexiglas', '1,49'], ['Kronglas', 'etwa 1,52'], ['Diamant', '2,42']]),
  st('rhoel', 'Spezifischer Widerstand bei 20 °C', 'widerstand', 'rhoel', 'Ω·mm²/m', [['Silber', '0,016'], ['Kupfer', '0,017'], ['Aluminium', '0,028'], ['Wolfram', '0,055'], ['Eisen', '0,10'], ['Konstantan', '0,50']]),
  st('ausdehnung', 'Längenausdehnung', 'temperatur', 'ausdehnung', 'mm/(m·K)', [['Stahl', '0,012'], ['Kupfer', '0,017'], ['Aluminium', '0,023']]),
  st('ortsfaktor', 'Ortsfaktor', 'gewichtskraft', 'ortsfaktor', 'N/kg', [['Erde, Pol', '9,83'], ['Erde, Mitteleuropa', '9,81'], ['Erde, Äquator', '9,78'], ['Mond', '1,62'], ['Mars', '3,71'], ['Jupiter', '24,8']]),
];
