// Formelsammlung: alle Formeln. Jede Umstellung ist ein Ausdruck, aus dem Rechnung und Schreibweise entstehen.
// Nachgeprüft mit /tmp-Skript: Zufallswerte in jede Umstellung, Ausgangsgleichung muss erfüllt sein (auch nach Umrechnen in SI).
import { lese } from './formeln-kern.js';

// Größe: Zeichen (TeX), Name, Klasse, Beispielwert mit Einheit, Wertebereich
const G = (s, n, k, b, o = {}) => ({ s, n, k, b, ...o });
const P = (s, n, k, b, o) => G(s, n, k, b, { gt: 0, ...o });   // größer als null
const N = (s, n, k, b, o) => G(s, n, k, b, { min: 0, ...o });  // nicht negativ
const W = (s, n, b, o) => G(s, n, 'winkel', b, { min: 0, max: 90, anzeigeMax: '90°', ...o });
const K = (s, n, k, b, o) => G(s, n, k, b, { fest: true, ...o }); // Konstante

const C0 = K('c', 'Lichtgeschwindigkeit', 'tempo', '299792458 m/s');
const H = K('h', 'Planck-Konstante', 'wirkung', '6,62607015·10^-34 J·s');
const E = K('e', 'Elementarladung', 'ladung', '1,602176634·10^-19 C');
const ME = K('m_e', 'Masse des Elektrons', 'masse', '9,1093837139·10^-31 kg');
const GAM = K('\\gamma', 'Gravitationskonstante', 'gkonst', '6,6743·10^-11 N·m²/kg²');
const EPS = K('\\varepsilon_0', 'elektrische Feldkonstante', 'epsk', '8,8541878188·10^-12 As/(Vm)');
const MU = K('\\mu_0', 'magnetische Feldkonstante', 'muk', '1,25663706127·10^-6 Vs/(Am)');
const g = (b = '9,81 m/s²') => P('g', 'Fallbeschleunigung', 'beschl', b, { wahl: 'g' });
const go = (b = '9,81 N/kg') => P('g', 'Ortsfaktor', 'ortsfaktor', b, { wahl: 'g' });

export const FORMELN = [];
// f(id, thema, name, 'links = rechts', größen, { umstellungen }, extra)
function f(id, t, name, eq, v, sol, o = {}) {
  const [l, r] = eq.split('=');
  FORMELN.push({ id, t, name, eq: [lese(l), lese(r)], v, sol: Object.fromEntries(Object.entries(sol).map(([k, x]) => [k, lese(x)])), ...o });
}
const info = (id, t, name, tex, text, o = {}) => FORMELN.push({ id, t, name, tex, text, info: true, ...o });

/* ---------- Klasse 6 ---------- */
f('dichte', 'dichte', 'Dichte', 'rho = m/V', { rho: P('\\rho', 'Dichte', 'dichte', '2,7 g/cm³', { wahl: 'dichte' }), m: P('m', 'Masse', 'masse', '54 g'), V: P('V', 'Volumen', 'volumen', '20 cm³') },
  { rho: 'm/V', m: 'rho*V', V: 'm/rho' }, { sys: [{ rho: 'g/cm³', m: 'g', V: 'cm³' }], kw: 'rho masse volumen' });
f('geschwindigkeit', 'geschwindigkeit', 'Geschwindigkeit', 'v = s/t', { v: N('v', 'Geschwindigkeit', 'tempo', '18 km/h'), s: N('s', 'Weg', 'laenge', '100 m'), t: P('t', 'Zeit', 'zeit', '20 s') },
  { v: 's/t', s: 'v*t', t: 's/v' }, { sys: [{ v: 'km/h', s: 'km', t: 'h' }], kw: 'tempo schnell weg zeit' });

/* ---------- Klasse 7/8: Kräfte und Energie ---------- */
f('hooke', 'kraefte', 'Hookesches Gesetz', 'F = D*s', { F: N('F', 'Kraft', 'kraft', '2 N'), D: P('D', 'Federkonstante', 'federk', '0,5 N/cm'), s: N('s', 'Verlängerung', 'laenge', '4 cm') },
  { F: 'D*s', D: 'F/s', s: 'F/D' }, { sys: [{ D: 'N/cm', s: 'cm' }], kw: 'feder federkraftmesser' });
f('gewichtskraft', 'gewichtskraft', 'Gewichtskraft', 'F = m*g', { F: N('F_G', 'Gewichtskraft', 'kraft', '58,9 N'), m: P('m', 'Masse', 'masse', '6 kg'), g: go() },
  { F: 'm*g', m: 'F/g', g: 'F/m' }, { kw: 'fg gewicht ortsfaktor mond' });
f('hebel', 'hebel', 'Hebelgesetz', 'F1*a1 = F2*a2', { F1: P('F_1', 'Kraft links', 'kraft', '30 N'), a1: P('a_1', 'Hebelarm links', 'laenge', '40 cm'), F2: P('F_2', 'Kraft rechts', 'kraft', '60 N'), a2: P('a_2', 'Hebelarm rechts', 'laenge', '20 cm') },
  { F1: 'F2*a2/a1', a1: 'F2*a2/F1', F2: 'F1*a1/a2', a2: 'F1*a1/F2' }, { sys: [{ a1: 'cm', a2: 'cm' }], kw: 'drehmoment wippe' });
f('flaschenzug', 'hebel', 'Flaschenzug: Zugkraft', 'Fz = Fg/n', { Fz: P('F_Z', 'Zugkraft', 'kraft', '150 N'), Fg: P('F_G', 'Gewichtskraft der Last', 'kraft', '600 N'), n: G('n', 'Zahl der tragenden Seile', 'zahl', '4', { min: 1 }) },
  { Fz: 'Fg/n', Fg: 'Fz*n', n: 'Fg/Fz' }, { kw: 'rolle goldene regel' });
f('flaschenzug-weg', 'hebel', 'Flaschenzug: Zugweg', 's = n*h', { s: P('s_Z', 'Zugweg', 'laenge', '8 m'), n: G('n', 'Zahl der tragenden Seile', 'zahl', '4', { min: 1 }), h: P('h', 'Hubhöhe', 'laenge', '2 m') },
  { s: 'n*h', n: 's/h', h: 's/n' }, { kw: 'rolle goldene regel' });
f('arbeit', 'arbeit-energie', 'Arbeit', 'W = F*s', { W: N('W', 'Arbeit', 'energie', '600 J'), F: N('F', 'Kraft in Wegrichtung', 'kraft', '200 N'), s: N('s', 'Weg', 'laenge', '3 m') },
  { W: 'F*s', F: 'W/s', s: 'W/F' }, { kw: 'energie joule hubarbeit' });
f('leistung', 'arbeit-energie', 'Leistung', 'P = W/t', { P: N('P', 'Leistung', 'leistung', '200 W'), W: N('W', 'Arbeit', 'energie', '600 J'), t: P('t', 'Zeit', 'zeit', '3 s') },
  { P: 'W/t', W: 'P*t', t: 'W/P' }, { kw: 'watt' });
f('wirkungsgrad', 'arbeit-energie', 'Wirkungsgrad (Arbeit)', 'eta = Wn/Wa', { eta: N('\\eta', 'Wirkungsgrad', 'anteil', '75 %', { max: 1, anzeigeMax: '1 (100 %)' }), Wn: N('W_\\text{nutz}', 'nutzbare Arbeit', 'energie', '450 J'), Wa: P('W_\\text{auf}', 'aufgewandte Arbeit', 'energie', '600 J') },
  { eta: 'Wn/Wa', Wn: 'eta*Wa', Wa: 'Wn/eta' }, { kw: 'eta prozent verlust' });

/* Elektrizität */
f('ladung-elektronen', 'ladung', 'Ladung aus Elektronen', 'Q = n*e', { Q: N('Q', 'Ladung', 'ladung', '1,6 nC'), n: N('N', 'Zahl der Elektronen', 'zahl', '1·10^10'), e: E },
  { Q: 'n*e', n: 'Q/e' }, { kw: 'elementarladung' });
f('stromstaerke', 'stromkreis', 'Stromstärke', 'I = Q/t', { I: N('I', 'Stromstärke', 'strom', '0,5 A'), Q: N('Q', 'geflossene Ladung', 'ladung', '30 C'), t: P('t', 'Zeit', 'zeit', '60 s') },
  { I: 'Q/t', Q: 'I*t', t: 'Q/I' }, { kw: 'ampere' });
f('widerstand', 'widerstand', 'Widerstand', 'R = U/I', { R: P('R', 'Widerstand', 'widerstand', '115 Ω'), U: P('U', 'Spannung', 'spannung', '230 V'), I: P('I', 'Stromstärke', 'strom', '2 A') },
  { R: 'U/I', U: 'R*I', I: 'U/R' }, { kw: 'ohm ohmsches gesetz uri' });
f('widerstand-draht', 'widerstand', 'Widerstandsgesetz (Draht)', 'R = rho*l/A', { R: P('R', 'Widerstand', 'widerstand', '0,34 Ω'), rho: P('\\rho', 'spez. Widerstand', 'rhoel', '0,017 Ω·mm²/m', { wahl: 'rhoel', rein: 'Ω·mm²/m' }), l: P('l', 'Länge', 'laenge', '30 m'), A: P('A', 'Querschnittsfläche', 'flaeche', '1,5 mm²', { rein: 'mm²' }) },
  { R: 'rho*l/A', rho: 'R*A/l', l: 'R*A/rho', A: 'rho*l/R' }, { kw: 'leiter kabel kupfer' });
f('spannungsteiler', 'schaltungen', 'Spannungsteiler', 'U2 = U*R2/(R1+R2)', { U2: N('U_2', 'abgegriffene Spannung', 'spannung', '8 V'), U: P('U', 'Quellenspannung', 'spannung', '12 V'), R1: P('R_1', 'Widerstand 1', 'widerstand', '100 Ω'), R2: P('R_2', 'Widerstand 2', 'widerstand', '200 Ω') },
  { U2: 'U*R2/(R1+R2)', U: 'U2*(R1+R2)/R2', R1: 'R2*(U-U2)/U2', R2: 'U2*R1/(U-U2)' }, { kw: 'potenziometer', meld: { ergebnis: 'Das geht nicht: Die abgegriffene Spannung muss kleiner als die Quellenspannung sein.' } });
f('reihe', 'schaltungen', 'Reihenschaltung: Ersatzwiderstand', 'R = R1+R2', { R: P('R', 'Gesamtwiderstand', 'widerstand', '300 Ω'), R1: P('R_1', 'Widerstand 1', 'widerstand', '100 Ω'), R2: P('R_2', 'Widerstand 2', 'widerstand', '200 Ω') },
  { R: 'R1+R2', R1: 'R-R2', R2: 'R-R1' }, { kw: 'serie' });
f('parallel', 'schaltungen', 'Parallelschaltung: Ersatzwiderstand', '1/R = 1/R1+1/R2', { R: P('R', 'Gesamtwiderstand', 'widerstand', '66,7 Ω'), R1: P('R_1', 'Widerstand 1', 'widerstand', '100 Ω'), R2: P('R_2', 'Widerstand 2', 'widerstand', '200 Ω') },
  { R: 'R1*R2/(R1+R2)', R1: 'R*R2/(R2-R)', R2: 'R*R1/(R1-R)' }, { kw: 'ersatzwiderstand', meld: { ergebnis: 'Bei der Parallelschaltung ist der Gesamtwiderstand kleiner als jeder einzelne Widerstand. Prüfe die Werte.' } });
f('leistung-energie', 'elektrische-leistung', 'Leistung aus Energie', 'P = W/t', { P: N('P', 'Leistung', 'leistung', '2000 W'), W: N('E', 'umgewandelte Energie', 'energie', '360 kJ'), t: P('t', 'Zeit', 'zeit', '3 min') },
  { P: 'W/t', W: 'P*t', t: 'W/P' }, { sys: [{ P: 'kW', W: 'kWh', t: 'h' }], kw: 'watt' });
f('leistung-el', 'elektrische-leistung', 'Elektrische Leistung', 'P = U*I', { P: N('P', 'Leistung', 'leistung', '1150 W'), U: N('U', 'Spannung', 'spannung', '230 V'), I: N('I', 'Stromstärke', 'strom', '5 A') },
  { P: 'U*I', U: 'P/I', I: 'P/U' }, { kw: 'watt volt ampere' });
f('arbeit-el', 'elektrische-leistung', 'Elektrische Energie', 'W = P*t', { W: N('W', 'Energie', 'energie', '1,5 kWh'), P: N('P', 'Leistung', 'leistung', '2 kW'), t: P('t', 'Zeit', 'zeit', '45 min') },
  { W: 'P*t', P: 'W/t', t: 'W/P' }, { sys: [{ W: 'kWh', P: 'kW', t: 'h' }, { W: 'Wh', P: 'W', t: 'h' }], kw: 'kilowattstunde kwh arbeit' });
f('arbeit-uit', 'elektrische-leistung', 'Elektrische Arbeit', 'W = U*I*t', { W: N('W', 'Energie', 'energie', '69 kJ'), U: N('U', 'Spannung', 'spannung', '230 V'), I: N('I', 'Stromstärke', 'strom', '5 A'), t: P('t', 'Zeit', 'zeit', '60 s') },
  { W: 'U*I*t', U: 'W/(I*t)', I: 'W/(U*t)', t: 'W/(U*I)' }, {});
f('kosten', 'elektrische-leistung', 'Stromkosten', 'Ko = W*p', { Ko: N('K', 'Kosten', 'kosten', '45 €'), W: N('W', 'Energie', 'energie', '150 kWh', { rein: 'kWh' }), p: P('p', 'Preis je kWh', 'preis', '0,30 €/kWh', { rein: '€/kWh' }) },
  { Ko: 'W*p', W: 'Ko/p', p: 'Ko/W' }, { kw: 'euro geld strom kosten preis' });

/* Wärme */
f('waerme', 'waermemenge', 'Grundgleichung der Wärmelehre', 'Q = c*m*dT', { Q: G('Q', 'Wärme', 'energie', '503 kJ'), c: P('c', 'spez. Wärmekapazität', 'waermekap', '4,19 kJ/(kg·K)', { wahl: 'waermekap' }), m: P('m', 'Masse', 'masse', '1,5 kg'), dT: G('\\Delta T', 'Temperaturänderung', 'dtemp', '80 K') },
  { Q: 'c*m*dT', c: 'Q/(m*dT)', m: 'Q/(c*dT)', dT: 'Q/(c*m)' }, { sys: [{ Q: 'kJ', c: 'kJ/(kg·K)' }], kw: 'erwärmen kapazität' });
f('mischen', 'waermemenge', 'Mischungstemperatur', 'c1*m1*(T1-Tm) = c2*m2*(Tm-T2)', { Tm: G('T_\\text{M}', 'Mischungstemperatur', 'celsius', '35 °C'), c1: P('c_1', 'c des warmen Körpers', 'waermekap', '4,19 kJ/(kg·K)', { wahl: 'waermekap' }), m1: P('m_1', 'Masse warm', 'masse', '1 kg'), T1: G('T_1', 'Temperatur warm', 'celsius', '80 °C'), c2: P('c_2', 'c des kalten Körpers', 'waermekap', '4,19 kJ/(kg·K)', { wahl: 'waermekap' }), m2: P('m_2', 'Masse kalt', 'masse', '3 kg'), T2: G('T_2', 'Temperatur kalt', 'celsius', '20 °C') },
  { Tm: '(c1*m1*T1+c2*m2*T2)/(c1*m1+c2*m2)', m1: 'c2*m2*(Tm-T2)/(c1*(T1-Tm))', m2: 'c1*m1*(T1-Tm)/(c2*(Tm-T2))', T1: 'Tm+c2*m2*(Tm-T2)/(c1*m1)', T2: 'Tm-c1*m1*(T1-Tm)/(c2*m2)' }, { sys: [{ c1: 'kJ/(kg·K)', c2: 'kJ/(kg·K)' }], kw: 'mischungsregel wärmeaustausch qab qauf', tex: 'c_1 \\cdot m_1 \\cdot (T_1 - T_\\text{M}) = c_2 \\cdot m_2 \\cdot (T_\\text{M} - T_2)' });
f('schmelzen', 'aggregatzustand', 'Schmelzwärme', 'Q = m*q', { Q: N('Q', 'Wärme', 'energie', '167 kJ'), m: P('m', 'Masse', 'masse', '0,5 kg'), q: P('q_\\text{S}', 'spez. Schmelzwärme', 'latent', '334 kJ/kg') },
  { Q: 'm*q', m: 'Q/q', q: 'Q/m' }, { sys: [{ Q: 'kJ', q: 'kJ/kg' }], kw: 'eis schmelzen erstarren', hinweis: 'Für Wasser: 334 kJ/kg.' });
f('verdampfen', 'aggregatzustand', 'Verdampfungswärme', 'Q = m*q', { Q: N('Q', 'Wärme', 'energie', '1128,5 kJ'), m: P('m', 'Masse', 'masse', '0,5 kg'), q: P('q_\\text{V}', 'spez. Verdampfungswärme', 'latent', '2257 kJ/kg') },
  { Q: 'm*q', m: 'Q/q', q: 'Q/m' }, { sys: [{ Q: 'kJ', q: 'kJ/kg' }], kw: 'sieden kondensieren dampf', hinweis: 'Für Wasser: 2257 kJ/kg.' });
f('laengenausdehnung', 'temperatur', 'Längenausdehnung', 'dl = a*l0*dT', { dl: G('\\Delta l', 'Längenänderung', 'laenge', '3,6 mm'), a: P('\\alpha', 'Längenausdehnungszahl', 'ausdehnung', '0,012 mm/(m·K)', { wahl: 'ausdehnung' }), l0: P('l_0', 'Länge am Anfang', 'laenge', '10 m'), dT: G('\\Delta T', 'Temperaturänderung', 'dtemp', '30 K') },
  { dl: 'a*l0*dT', a: 'dl/(l0*dT)', l0: 'dl/(a*dT)', dT: 'dl/(a*l0)' }, { sys: [{ dl: 'mm', a: 'mm/(m·K)' }], kw: 'ausdehnung brücke dehnungsfuge' });
f('kelvin', 'gase', 'Kelvin und Celsius', 'T = th+273.15', { T: N('T', 'Temperatur in Kelvin', 'temperatur', '293,15 K'), th: G('\\vartheta', 'Temperatur in °C', 'celsius', '20 °C', { min: -273.15 }) },
  { T: 'th+273.15', th: 'T-273.15' }, { kw: 'celsius absoluter nullpunkt', hinweis: 'In vielen Aufgaben rechnet man mit 273 statt 273,15.' });
f('gasgesetz', 'gase', 'Allgemeine Gasgleichung', 'p1*V1/T1 = p2*V2/T2', { p1: P('p_1', 'Druck vorher', 'druck', '1 bar'), V1: P('V_1', 'Volumen vorher', 'volumen', '2 L'), T1: P('T_1', 'Temperatur vorher', 'temperatur', '293 K'), p2: P('p_2', 'Druck nachher', 'druck', '2 bar'), V2: P('V_2', 'Volumen nachher', 'volumen', '1,2 L'), T2: P('T_2', 'Temperatur nachher', 'temperatur', '351,6 K') },
  { p1: 'p2*V2*T1/(T2*V1)', V1: 'p2*V2*T1/(T2*p1)', T1: 'p1*V1*T2/(p2*V2)', p2: 'p1*V1*T2/(T1*V2)', V2: 'p1*V1*T2/(T1*p2)', T2: 'p2*V2*T1/(p1*V1)' }, { sys: [{ p1: 'bar', p2: 'bar', V1: 'L', V2: 'L' }], kw: 'boyle gay lussac amontons zustand kelvin' });
f('boyle', 'gase', 'Boyle und Mariotte (T gleich)', 'p1*V1 = p2*V2', { p1: P('p_1', 'Druck vorher', 'druck', '1 bar'), V1: P('V_1', 'Volumen vorher', 'volumen', '6 L'), p2: P('p_2', 'Druck nachher', 'druck', '3 bar'), V2: P('V_2', 'Volumen nachher', 'volumen', '2 L') },
  { p1: 'p2*V2/V1', V1: 'p2*V2/p1', p2: 'p1*V1/V2', V2: 'p1*V1/p2' }, { sys: [{ p1: 'bar', p2: 'bar', V1: 'L', V2: 'L' }], kw: 'isotherm kompression' });
f('volumenarbeit', 'gase', 'Volumenarbeit', 'W = p*dV', { W: G('W', 'Volumenarbeit', 'energie', '200 J'), p: P('p', 'Druck (konstant)', 'druck', '100 kPa'), dV: G('\\Delta V', 'Volumenänderung', 'volumen', '2 L') },
  { W: 'p*dV', p: 'W/dV', dV: 'W/p' }, {});
f('hauptsatz', 'gase', 'Erster Hauptsatz', 'dU = Q+W', { dU: G('\\Delta U', 'Änderung der inneren Energie', 'energie', '150 J'), Q: G('Q', 'zugeführte Wärme', 'energie', '200 J'), W: G('W', 'am Gas verrichtete Arbeit', 'energie', '-50 J') },
  { dU: 'Q+W', Q: 'dU-W', W: 'dU-Q' }, { kw: 'innere energie' });
f('wirkungsgrad-motor', 'waermemotoren', 'Wirkungsgrad (Motor)', 'eta = En/Ez', { eta: N('\\eta', 'Wirkungsgrad', 'anteil', '35 %', { max: 1, anzeigeMax: '1 (100 %)' }), En: N('E_\\text{nutz}', 'nutzbare Energie', 'energie', '350 J'), Ez: P('E_\\text{zu}', 'zugeführte Energie', 'energie', '1000 J') },
  { eta: 'En/Ez', En: 'eta*Ez', Ez: 'En/eta' }, { kw: 'eta motor' });
f('waermepumpe', 'waermemotoren', 'Wärmepumpe und Kühlschrank', 'Qa = Qz+W', { Qa: N('Q_\\text{ab}', 'abgegebene Wärme (warm)', 'energie', '4 kWh'), Qz: N('Q_\\text{auf}', 'aufgenommene Wärme (kalt)', 'energie', '3 kWh'), W: N('W', 'elektrische Energie', 'energie', '1 kWh') },
  { Qa: 'Qz+W', Qz: 'Qa-W', W: 'Qa-Qz' }, { sys: [{ Qa: 'kWh', Qz: 'kWh', W: 'kWh' }] });

/* Druck und Auftrieb */
f('druck', 'druck', 'Druck', 'p = F/A', { p: N('p', 'Druck', 'druck', '20 kPa'), F: N('F', 'Kraft', 'kraft', '600 N'), A: P('A', 'Fläche', 'flaeche', '300 cm²') },
  { p: 'F/A', F: 'p*A', A: 'F/p' }, { kw: 'pascal bar auflagedruck' });
f('hydraulik', 'druck', 'Hydraulik', 'F1/A1 = F2/A2', { F1: P('F_1', 'Kraft Kolben 1', 'kraft', '100 N'), A1: P('A_1', 'Fläche Kolben 1', 'flaeche', '10 cm²'), F2: P('F_2', 'Kraft Kolben 2', 'kraft', '2000 N'), A2: P('A_2', 'Fläche Kolben 2', 'flaeche', '200 cm²') },
  { F1: 'F2*A1/A2', A1: 'F1*A2/F2', F2: 'F1*A2/A1', A2: 'F2*A1/F1' }, { sys: [{ A1: 'cm²', A2: 'cm²' }], kw: 'hebebühne kolben presse' });
f('schweredruck', 'schweredruck', 'Schweredruck', 'p = rho*g*h', { p: N('p', 'Schweredruck', 'druck', '98,1 kPa'), rho: P('\\rho', 'Dichte der Flüssigkeit', 'dichte', '1000 kg/m³', { wahl: 'dichte' }), g: go(), h: N('h', 'Tiefe', 'laenge', '10 m') },
  { p: 'rho*g*h', rho: 'p/(g*h)', g: 'p/(rho*h)', h: 'p/(rho*g)' }, { kw: 'tauchen wassertiefe hydrostatisch' });
f('gesamtdruck', 'schweredruck', 'Gesamtdruck unter Wasser', 'pg = pl+rho*g*h', { pg: P('p_\\text{ges}', 'Gesamtdruck', 'druck', '1,98 bar'), pl: P('p_\\text{Luft}', 'Luftdruck', 'druck', '1 bar'), rho: P('\\rho', 'Dichte der Flüssigkeit', 'dichte', '1000 kg/m³', { wahl: 'dichte' }), g: go(), h: N('h', 'Tiefe', 'laenge', '10 m') },
  { pg: 'pl+rho*g*h', pl: 'pg-rho*g*h', rho: '(pg-pl)/(g*h)', h: '(pg-pl)/(rho*g)' }, { kw: 'tauchen luftdruck' });
f('auftrieb-messen', 'auftrieb', 'Auftrieb aus zwei Messungen', 'Fa = Fl-Fw', { Fa: N('F_\\text{A}', 'Auftriebskraft', 'kraft', '1,5 N'), Fl: N('F_\\text{Luft}', 'Anzeige in Luft', 'kraft', '4,2 N'), Fw: N('F_\\text{Wasser}', 'Anzeige im Wasser', 'kraft', '2,7 N') },
  { Fa: 'Fl-Fw', Fl: 'Fa+Fw', Fw: 'Fl-Fa' }, {});
f('auftrieb', 'auftrieb', 'Auftriebskraft (Archimedes)', 'Fa = rho*V*g', { Fa: N('F_\\text{A}', 'Auftriebskraft', 'kraft', '9,81 N'), rho: P('\\rho_\\text{Fl}', 'Dichte der Flüssigkeit', 'dichte', '1000 kg/m³', { wahl: 'dichte' }), V: N('V', 'verdrängtes Volumen', 'volumen', '1 L'), g: go() },
  { Fa: 'rho*V*g', rho: 'Fa/(V*g)', V: 'Fa/(rho*g)', g: 'Fa/(rho*V)' }, { kw: 'schwimmen sinken boot' });

/* ---------- Klasse 9 ---------- */
f('induktion', 'induktion', 'Induktionsspannung', 'U = n*dPhi/dt', { U: G('U', 'Induktionsspannung', 'spannung', '6 V'), n: G('N', 'Windungszahl', 'zahl', '600', { min: 1 }), dPhi: G('\\Delta\\Phi', 'Änderung des magn. Flusses', 'fluss', '2 mWb'), dt: P('\\Delta t', 'Zeit der Änderung', 'zeit', '0,2 s') },
  { U: 'n*dPhi/dt', n: 'U*dt/dPhi', dPhi: 'U*dt/n', dt: 'n*dPhi/U' }, { kw: 'spule magnet' });
f('frequenz', 'generator', 'Frequenz und Periodendauer', 'f = 1/T', { f: P('f', 'Frequenz', 'frequenz', '50 Hz'), T: P('T', 'Periodendauer', 'zeit', '20 ms') },
  { f: '1/T', T: '1/f' }, { kw: 'hertz drehzahl' });
f('eff-spannung', 'generator', 'Effektivwert der Spannung', 'U = us/sqrt(2)', { U: N('U', 'Effektivwert', 'spannung', '230 V'), us: N('\\hat u', 'Scheitelwert', 'spannung', '325 V') },
  { U: 'us/sqrt(2)', us: 'U*sqrt(2)' }, { kw: 'wechselstrom steckdose' });
f('eff-strom', 'generator', 'Effektivwert der Stromstärke', 'I = is/sqrt(2)', { I: N('I', 'Effektivwert', 'strom', '1 A'), is: N('\\hat\\imath', 'Scheitelwert', 'strom', '1,41 A') },
  { I: 'is/sqrt(2)', is: 'I*sqrt(2)' }, { kw: 'wechselstrom' });
const N1 = G('N_1', 'Windungen Primärspule', 'zahl', '1000', { min: 1 }), N2 = G('N_2', 'Windungen Sekundärspule', 'zahl', '50', { min: 1 });
const U1 = P('U_1', 'Primärspannung', 'spannung', '230 V'), U2 = P('U_2', 'Sekundärspannung', 'spannung', '11,5 V');
const I1 = P('I_1', 'Primärstrom', 'strom', '0,1 A'), I2 = P('I_2', 'Sekundärstrom', 'strom', '2 A');
f('trafo-u', 'transformator', 'Transformator: Spannungen', 'U1/U2 = N1/N2', { U1, U2, N1, N2 }, { U1: 'U2*N1/N2', U2: 'U1*N2/N1', N1: 'N2*U1/U2', N2: 'N1*U2/U1' }, { kw: 'übersetzung ladegerät' });
f('trafo-i', 'transformator', 'Transformator: Stromstärken', 'I1/I2 = N2/N1', { I1, I2, N1, N2 }, { I1: 'I2*N2/N1', I2: 'I1*N1/N2', N1: 'N2*I2/I1', N2: 'N1*I1/I2' }, { kw: 'übersetzung' });
f('trafo-p', 'transformator', 'Idealer Transformator: Leistung', 'U1*I1 = U2*I2', { U1, I1, U2, I2 }, { U1: 'U2*I2/I1', I1: 'U2*I2/U1', U2: 'U1*I1/I2', I2: 'U1*I1/U2' }, {});
f('verlustleistung', 'transformator', 'Verlustleistung in Leitungen', 'P = R*I^2', { P: N('P_\\text{V}', 'Verlustleistung', 'leistung', '500 W'), R: P('R', 'Widerstand der Leitung', 'widerstand', '5 Ω'), I: N('I', 'Stromstärke', 'strom', '10 A') },
  { P: 'R*I^2', R: 'P/I^2', I: 'sqrt(P/R)' }, { kw: 'fernleitung hochspannung' });

f('weg-gleichf', 'bezugssystem', 'Gleichförmige Bewegung', 's = v*t', { s: G('s', 'Weg', 'laenge', '150 m'), v: G('v', 'Geschwindigkeit', 'tempo', '54 km/h'), t: P('t', 'Zeit', 'zeit', '10 s') },
  { s: 'v*t', v: 's/t', t: 's/v' }, { sys: [{ v: 'km/h', s: 'km', t: 'h' }] });
f('durchschnitt', 'bezugssystem', 'Durchschnittsgeschwindigkeit', 'v = s/t', { v: N('\\bar v', 'Durchschnittsgeschwindigkeit', 'tempo', '60 km/h'), s: N('s_\\text{ges}', 'gesamter Weg', 'laenge', '150 km'), t: P('t_\\text{ges}', 'gesamte Zeit', 'zeit', '2,5 h') },
  { v: 's/t', s: 'v*t', t: 's/v' }, { sys: [{ v: 'km/h', s: 'km', t: 'h' }] });
f('beschleunigung', 'beschleunigung', 'Beschleunigung', 'a = dv/dt', { a: G('a', 'Beschleunigung', 'beschl', '2,8 m/s²'), dv: G('\\Delta v', 'Änderung der Geschwindigkeit', 'tempo', '100 km/h'), dt: P('\\Delta t', 'Zeit', 'zeit', '10 s') },
  { a: 'dv/dt', dv: 'a*dt', dt: 'dv/a' }, {});
f('v-at', 'beschleunigung', 'Geschwindigkeit beim Anfahren', 'v = a*t', { v: N('v', 'Geschwindigkeit', 'tempo', '54 km/h'), a: P('a', 'Beschleunigung', 'beschl', '2,5 m/s²'), t: N('t', 'Zeit', 'zeit', '6 s') },
  { v: 'a*t', a: 'v/t', t: 'v/a' }, {});
f('s-at2', 'beschleunigung', 'Weg beim Anfahren', 's = a/2*t^2', { s: N('s', 'Weg', 'laenge', '45 m'), a: P('a', 'Beschleunigung', 'beschl', '2,5 m/s²'), t: N('t', 'Zeit', 'zeit', '6 s') },
  { s: 'a/2*t^2', a: '2*s/t^2', t: 'sqrt(2*s/a)' }, {});
f('v2-2as', 'beschleunigung', 'Geschwindigkeit nach Weg', 'v^2 = 2*a*s', { v: N('v', 'Geschwindigkeit', 'tempo', '15 m/s'), a: P('a', 'Beschleunigung', 'beschl', '2,5 m/s²'), s: N('s', 'Weg', 'laenge', '45 m') },
  { v: 'sqrt(2*a*s)', a: 'v^2/(2*s)', s: 'v^2/(2*a)' }, {});
f('v-v0', 'beschleunigung', 'Geschwindigkeit mit Anfangstempo', 'v = v0+a*t', { v: G('v', 'Geschwindigkeit', 'tempo', '72 km/h'), v0: G('v_0', 'Anfangsgeschwindigkeit', 'tempo', '36 km/h'), a: G('a', 'Beschleunigung (Bremsen negativ)', 'beschl', '2 m/s²'), t: N('t', 'Zeit', 'zeit', '5 s') },
  { v: 'v0+a*t', v0: 'v-a*t', a: '(v-v0)/t', t: '(v-v0)/a' }, {});
f('s-v0', 'beschleunigung', 'Weg mit Anfangstempo', 's = v0*t+a/2*t^2', { s: G('s', 'Weg', 'laenge', '75 m'), v0: G('v_0', 'Anfangsgeschwindigkeit', 'tempo', '36 km/h'), a: G('a', 'Beschleunigung (Bremsen negativ)', 'beschl', '2 m/s²'), t: P('t', 'Zeit', 'zeit', '5 s') },
  { s: 'v0*t+a/2*t^2', v0: '(s-a/2*t^2)/t', a: '2*(s-v0*t)/t^2', t: '(sqrt(v0^2+2*a*s)-v0)/a' }, { meld: { wurzel: 'Unter der Wurzel steht eine negative Zahl: Der Körper kommt vorher zum Stehen und erreicht diesen Weg nie.' } });
f('reaktionsweg', 'beschleunigung', 'Reaktionsweg', 's = v*t', { s: N('s_\\text{R}', 'Reaktionsweg', 'laenge', '13,9 m'), v: N('v_0', 'Geschwindigkeit', 'tempo', '50 km/h'), t: P('t_\\text{R}', 'Reaktionszeit', 'zeit', '1 s') },
  { s: 'v*t', v: 's/t', t: 's/v' }, { kw: 'schrecksekunde auto' });
f('bremsweg', 'beschleunigung', 'Bremsweg', 's = v^2/(2*a)', { s: N('s_\\text{B}', 'Bremsweg', 'laenge', '12,1 m'), v: N('v_0', 'Geschwindigkeit', 'tempo', '50 km/h'), a: P('a_\\text{B}', 'Bremsverzögerung', 'beschl', '8 m/s²') },
  { s: 'v^2/(2*a)', v: 'sqrt(2*a*s)', a: 'v^2/(2*s)' }, { kw: 'auto bremsen' });
f('anhalteweg', 'beschleunigung', 'Anhalteweg', 's = v*tr+v^2/(2*a)', { s: N('s_\\text{A}', 'Anhalteweg', 'laenge', '26 m'), v: N('v_0', 'Geschwindigkeit', 'tempo', '50 km/h'), tr: N('t_\\text{R}', 'Reaktionszeit', 'zeit', '1 s'), a: P('a_\\text{B}', 'Bremsverzögerung', 'beschl', '8 m/s²') },
  { s: 'v*tr+v^2/(2*a)', tr: '(s-v^2/(2*a))/v', a: 'v^2/(2*(s-v*tr))', v: 'a*(sqrt(tr^2+2*s/a)-tr)' }, { kw: 'auto bremsen gefahr' });

f('fall-v', 'freier-fall', 'Fallgeschwindigkeit', 'v = g*t', { v: N('v', 'Fallgeschwindigkeit', 'tempo', '29,4 m/s'), g: g(), t: N('t', 'Fallzeit', 'zeit', '3 s') }, { v: 'g*t', g: 'v/t', t: 'v/g' }, {});
f('fall-s', 'freier-fall', 'Fallstrecke', 's = g/2*t^2', { s: N('s', 'Fallstrecke', 'laenge', '44,1 m'), g: g(), t: N('t', 'Fallzeit', 'zeit', '3 s') }, { s: 'g/2*t^2', g: '2*s/t^2', t: 'sqrt(2*s/g)' }, { kw: 'brunnen turm' });
f('fall-vs', 'freier-fall', 'Aufprallgeschwindigkeit', 'v = sqrt(2*g*s)', { v: N('v', 'Geschwindigkeit', 'tempo', '14 m/s'), g: g(), s: N('s', 'Fallstrecke', 'laenge', '10 m') }, { v: 'sqrt(2*g*s)', g: 'v^2/(2*s)', s: 'v^2/(2*g)' }, {});
f('newton', 'newton', 'Newtonsches Grundgesetz', 'F = m*a', { F: G('F', 'resultierende Kraft', 'kraft', '3 kN'), m: P('m', 'Masse', 'masse', '1200 kg'), a: G('a', 'Beschleunigung', 'beschl', '2,5 m/s²') },
  { F: 'm*a', m: 'F/a', a: 'F/m' }, { kw: 'kraft masse beschleunigung' });
f('hangabtrieb', 'geneigte-ebene', 'Hangabtriebskraft', 'Fh = Fg*h/l', { Fh: N('F_\\text{H}', 'Hangabtriebskraft', 'kraft', '98,1 N'), Fg: P('F_\\text{G}', 'Gewichtskraft', 'kraft', '490,5 N'), h: N('h', 'Höhe der Ebene', 'laenge', '1 m'), l: P('l', 'Länge der Ebene', 'laenge', '5 m') },
  { Fh: 'Fg*h/l', Fg: 'Fh*l/h', h: 'Fh*l/Fg', l: 'Fg*h/Fh' }, { kw: 'rampe schiefe ebene' });
f('normalkraft', 'geneigte-ebene', 'Normalkraft', 'Fn = Fg*b/l', { Fn: N('F_\\text{N}', 'Normalkraft', 'kraft', '480,6 N'), Fg: P('F_\\text{G}', 'Gewichtskraft', 'kraft', '490,5 N'), b: N('b', 'Basis der Ebene', 'laenge', '4,9 m'), l: P('l', 'Länge der Ebene', 'laenge', '5 m') },
  { Fn: 'Fg*b/l', Fg: 'Fn*l/b', b: 'Fn*l/Fg', l: 'Fg*b/Fn' }, { kw: 'rampe schiefe ebene' });
f('haftreibung', 'geneigte-ebene', 'Haftreibungskraft (höchstens)', 'F = mu*Fn', { F: N('F_\\text{Haft,max}', 'maximale Haftreibung', 'kraft', '240 N'), mu: N('\\mu_\\text{H}', 'Haftreibungszahl', 'zahl', '0,5'), Fn: N('F_\\text{N}', 'Normalkraft', 'kraft', '480 N') },
  { F: 'mu*Fn', mu: 'F/Fn', Fn: 'F/mu' }, { kw: 'reibung my' });
f('gleitreibung', 'geneigte-ebene', 'Gleitreibungskraft', 'F = mu*Fn', { F: N('F_\\text{Gl}', 'Gleitreibungskraft', 'kraft', '144 N'), mu: N('\\mu_\\text{Gl}', 'Gleitreibungszahl', 'zahl', '0,3'), Fn: N('F_\\text{N}', 'Normalkraft', 'kraft', '480 N') },
  { F: 'mu*Fn', mu: 'F/Fn', Fn: 'F/mu' }, { kw: 'reibung my' });
f('bahngeschwindigkeit', 'kreisbewegung', 'Bahngeschwindigkeit', 'v = 2*pi*r/T', { v: N('v', 'Bahngeschwindigkeit', 'tempo', '6,28 m/s'), r: P('r', 'Radius', 'laenge', '2 m'), T: P('T', 'Umlaufzeit', 'zeit', '2 s') },
  { v: '2*pi*r/T', r: 'v*T/(2*pi)', T: '2*pi*r/v' }, { kw: 'karussell umfang' });
f('radialbeschl', 'kreisbewegung', 'Radialbeschleunigung', 'a = v^2/r', { a: N('a_r', 'Radialbeschleunigung', 'beschl', '4,5 m/s²'), v: N('v', 'Bahngeschwindigkeit', 'tempo', '54 km/h'), r: P('r', 'Radius', 'laenge', '50 m') },
  { a: 'v^2/r', v: 'sqrt(a*r)', r: 'v^2/a' }, { kw: 'zentripetal' });
f('radialkraft', 'kreisbewegung', 'Radialkraft', 'F = m*v^2/r', { F: N('F_r', 'Radialkraft', 'kraft', '5,4 kN'), m: P('m', 'Masse', 'masse', '1200 kg'), v: N('v', 'Bahngeschwindigkeit', 'tempo', '54 km/h'), r: P('r', 'Radius', 'laenge', '50 m') },
  { F: 'm*v^2/r', m: 'F*r/v^2', v: 'sqrt(F*r/m)', r: 'm*v^2/F' }, { kw: 'zentripetalkraft kurve' });
f('kurventempo', 'kreisbewegung', 'Höchstes Tempo in der Kurve', 'v = sqrt(mu*g*r)', { v: N('v_\\text{max}', 'höchste Geschwindigkeit', 'tempo', '71 km/h'), mu: P('\\mu_\\text{H}', 'Haftreibungszahl', 'zahl', '0,8'), g: go(), r: P('r', 'Kurvenradius', 'laenge', '50 m') },
  { v: 'sqrt(mu*g*r)', mu: 'v^2/(g*r)', r: 'v^2/(mu*g)' }, { kw: 'auto rutschen' });
f('wurf-v', 'wurf', 'Senkrechter Wurf: Geschwindigkeit', 'v = v0-g*t', { v: G('v', 'Geschwindigkeit', 'tempo', '5,19 m/s'), v0: N('v_0', 'Abwurfgeschwindigkeit', 'tempo', '15 m/s'), g: g(), t: N('t', 'Zeit', 'zeit', '1 s') },
  { v: 'v0-g*t', v0: 'v+g*t', t: '(v0-v)/g' }, {});
f('wurf-h', 'wurf', 'Senkrechter Wurf: Höhe', 'h = v0*t-g/2*t^2', { h: G('h', 'Höhe über dem Abwurfort', 'laenge', '10,1 m'), v0: N('v_0', 'Abwurfgeschwindigkeit', 'tempo', '15 m/s'), g: g(), t: P('t', 'Zeit', 'zeit', '1 s') },
  { h: 'v0*t-g/2*t^2', v0: '(h+g/2*t^2)/t', g: '2*(v0*t-h)/t^2' }, {});
f('ort-zeit', 'wurf', 'Ort bei konstanter Beschleunigung', 's = s0+v0*t+a/2*t^2', { s: G('s', 'Ort', 'laenge', '80 m'), s0: G('s_0', 'Anfangsort', 'laenge', '5 m'), v0: G('v_0', 'Anfangsgeschwindigkeit', 'tempo', '10 m/s'), a: G('a', 'Beschleunigung', 'beschl', '2 m/s²'), t: P('t', 'Zeit', 'zeit', '5 s') },
  { s: 's0+v0*t+a/2*t^2', s0: 's-v0*t-a/2*t^2', v0: '(s-s0-a/2*t^2)/t', a: '2*(s-s0-v0*t)/t^2' }, {});
f('reibungsarbeit', 'energieerhaltung', 'Reibungsarbeit', 'W = F*s', { W: N('W_\\text{R}', 'Reibungsarbeit', 'energie', '720 J'), F: N('F_\\text{R}', 'Reibungskraft', 'kraft', '144 N'), s: N('s', 'Weg', 'laenge', '5 m') },
  { W: 'F*s', F: 'W/s', s: 'W/F' }, {});
f('leistung-fv', 'energieerhaltung', 'Leistung bei gleichem Tempo', 'P = F*v', { P: N('P', 'Leistung', 'leistung', '15 kW'), F: N('F', 'Kraft in Wegrichtung', 'kraft', '600 N'), v: N('v', 'Geschwindigkeit', 'tempo', '90 km/h') },
  { P: 'F*v', F: 'P/v', v: 'P/F' }, { kw: 'auto watt' });
f('wirkungsgrad-p', 'energieerhaltung', 'Wirkungsgrad (Leistung)', 'eta = Pn/Pa', { eta: N('\\eta', 'Wirkungsgrad', 'anteil', '80 %', { max: 1, anzeigeMax: '1 (100 %)' }), Pn: N('P_\\text{nutz}', 'nutzbare Leistung', 'leistung', '800 W'), Pa: P('P_\\text{auf}', 'aufgewandte Leistung', 'leistung', '1000 W') },
  { eta: 'Pn/Pa', Pn: 'eta*Pa', Pa: 'Pn/eta' }, {});

/* ---------- Klasse 10 ---------- */
f('unsicherheit', 'experimentieren', 'Messunsicherheit', 'dx = (xmax-xmin)/2', { dx: N('\\Delta x', 'Messunsicherheit', 'zahl', '0,15'), xmax: G('x_\\text{max}', 'größter Messwert', 'zahl', '12,5'), xmin: G('x_\\text{min}', 'kleinster Messwert', 'zahl', '12,2') },
  { dx: '(xmax-xmin)/2', xmax: 'xmin+2*dx', xmin: 'xmax-2*dx' }, { kw: 'fehler streuung', hinweis: 'x_max und x_min in derselben Einheit, das Ergebnis hat diese Einheit auch.' });
f('brechzahl', 'brechungsgesetz', 'Brechzahl', 'n = c0/c', { n: G('n', 'Brechzahl', 'zahl', '1,33', { min: 1, wahl: 'brechzahl' }), c0: K('c_0', 'Lichtgeschwindigkeit im Vakuum', 'tempo', '299792458 m/s'), c: P('c', 'Lichtgeschwindigkeit im Stoff', 'tempo', '225000 km/s') },
  { n: 'c0/c', c: 'c0/n' }, {});
f('brechung', 'brechungsgesetz', 'Brechungsgesetz', 'sin(a)/sin(b) = n2/n1', { a: W('\\alpha', 'Einfallswinkel', '45 °'), b: W('\\beta', 'Brechungswinkel', '32,12 °'), n1: G('n_1', 'Brechzahl Stoff 1', 'zahl', '1', { min: 1, wahl: 'brechzahl' }), n2: G('n_2', 'Brechzahl Stoff 2', 'zahl', '1,33', { min: 1, wahl: 'brechzahl' }) },
  { b: 'asin(n1/n2*sin(a))', a: 'asin(n2/n1*sin(b))', n2: 'n1*sin(a)/sin(b)', n1: 'n2*sin(b)/sin(a)' }, { erst: 'b', kw: 'snellius sinus lot', meld: { bogen: 'Der Sinus wäre größer als 1. Es gibt keinen gebrochenen Strahl: Das Licht wird total reflektiert.' } });
f('grenzwinkel', 'brechungsgesetz', 'Grenzwinkel der Totalreflexion', 'sin(a) = n2/n1', { a: W('\\alpha_\\text{G}', 'Grenzwinkel', '48,8 °'), n1: G('n_1', 'Brechzahl dichter Stoff', 'zahl', '1,33', { min: 1, wahl: 'brechzahl' }), n2: G('n_2', 'Brechzahl dünner Stoff', 'zahl', '1', { min: 1, wahl: 'brechzahl' }) },
  { a: 'asin(n2/n1)', n1: 'n2/sin(a)', n2: 'n1*sin(a)' }, { kw: 'glasfaser lichtleiter', meld: { bogen: 'n₂ muss kleiner als n₁ sein, sonst gibt es keine Totalreflexion.' } });
f('abbildung-g', 'linsengleichung', 'Abbildungsmaßstab (Größen)', 'A = B/G', { A: N('A', 'Abbildungsmaßstab', 'zahl', '0,5'), B: N('B', 'Bildhöhe', 'laenge', '2 cm'), G: P('G', 'Gegenstandshöhe', 'laenge', '4 cm') },
  { A: 'B/G', B: 'A*G', G: 'B/A' }, { sys: [{ B: 'cm', G: 'cm' }] });
f('abbildung-w', 'linsengleichung', 'Abbildungsgesetz', 'B/G = b/g', { B: P('B', 'Bildhöhe', 'laenge', '2 cm'), G: P('G', 'Gegenstandshöhe', 'laenge', '4 cm'), b: P('b', 'Bildweite', 'laenge', '15 cm'), g: P('g', 'Gegenstandsweite', 'laenge', '30 cm') },
  { B: 'G*b/g', G: 'B*g/b', b: 'g*B/G', g: 'b*G/B' }, { sys: [{ B: 'cm', G: 'cm', b: 'cm', g: 'cm' }], kw: 'lochkamera' });
f('linse', 'linsengleichung', 'Linsengleichung', '1/f = 1/g+1/b', { f: G('f', 'Brennweite', 'laenge', '10 cm'), g: P('g', 'Gegenstandsweite', 'laenge', '30 cm'), b: G('b', 'Bildweite', 'laenge', '15 cm') },
  { f: 'g*b/(g+b)', g: 'b*f/(b-f)', b: 'g*f/(g-f)' }, { sys: [{ f: 'cm', g: 'cm', b: 'cm' }], kw: 'sammellinse lupe brennweite', erst: 'b', meld: { null: 'Steht der Gegenstand genau in der Brennweite (g = f), verlaufen die Strahlen parallel: Es entsteht kein Bild.' }, hinweis: 'Negative Bildweite bedeutet virtuelles Bild (Lupe). Zerstreuungslinsen haben negative Brennweite.' });
f('fernrohr', 'linsengleichung', 'Vergrößerung des Fernrohrs', 'V = fo/fk', { V: P('V', 'Vergrößerung', 'zahl', '20'), fo: P('f_\\text{Ob}', 'Brennweite Objektiv', 'laenge', '100 cm'), fk: P('f_\\text{Ok}', 'Brennweite Okular', 'laenge', '5 cm') },
  { V: 'fo/fk', fo: 'V*fk', fk: 'fo/V' }, { sys: [{ fo: 'cm', fk: 'cm' }], kw: 'teleskop' });
f('massenzahl', 'atomkern', 'Massenzahl', 'A = Z+Nn', { A: G('A', 'Massenzahl', 'zahl', '235', { min: 1 }), Z: G('Z', 'Kernladungszahl', 'zahl', '92', { min: 1 }), Nn: N('N', 'Neutronenzahl', 'zahl', '143') },
  { A: 'Z+Nn', Z: 'A-Nn', Nn: 'A-Z' }, { kw: 'proton neutron isotop' });
info('alpha', 'strahlung', 'Alpha-Zerfall', '^{A}_{Z}\\text{X} \\to \\;^{A-4}_{Z-2}\\text{Y} + \\;^{4}_{2}\\text{He}', 'Der Kern gibt einen Heliumkern ab: Massenzahl minus 4, Kernladungszahl minus 2.');
info('beta', 'strahlung', 'Beta-minus-Zerfall', '^{A}_{Z}\\text{X} \\to \\;^{A}_{Z+1}\\text{Y} + \\;^{0}_{-1}\\text{e} + \\bar\\nu_e', 'Ein Neutron wird zu Proton, Elektron und Antineutrino. Die Massenzahl bleibt, die Kernladungszahl steigt um 1.');
f('zerfall', 'halbwertszeit', 'Zerfallsgesetz', 'N = N0*(1/2)^(t/Th)', { N: N('N(t)', 'noch nicht zerfallene Kerne', 'zahl', '250'), N0: P('N_0', 'Kerne am Anfang', 'zahl', '1000'), t: N('t', 'vergangene Zeit', 'zeit', '11460 a'), Th: P('T_{1/2}', 'Halbwertszeit', 'zeit', '5730 a') },
  { N: 'N0*(1/2)^(t/Th)', N0: 'N*2^(t/Th)', t: 'Th*ln(N0/N)/ln(2)', Th: 't*ln(2)/ln(N0/N)' }, { sys: [{ t: 'a', Th: 'a' }, { t: 'd', Th: 'd' }, { t: 'h', Th: 'h' }, { t: 'min', Th: 'min' }], kw: 'c14 radiokarbon halbwertzeit alter', meld: { ergebnis: 'Es können nicht mehr Kerne übrig sein als am Anfang.', null: 'Es muss mindestens ein Teil zerfallen sein: N kleiner als N₀.' } });
f('aktivitaet', 'halbwertszeit', 'Aktivität', 'A = dN/dt', { A: N('A', 'Aktivität', 'aktivitaet', '200 Bq'), dN: N('\\Delta N', 'Zahl der Zerfälle', 'zahl', '12000'), dt: P('\\Delta t', 'Zeitspanne', 'zeit', '60 s') },
  { A: 'dN/dt', dN: 'A*dt', dt: 'dN/A' }, { kw: 'becquerel' });
f('energiedosis', 'strahlenschutz', 'Energiedosis', 'D = E/m', { D: N('D', 'Energiedosis', 'dosis', '2 mGy'), E: N('E', 'aufgenommene Energie', 'energie', '0,14 J'), m: P('m', 'Masse des Gewebes', 'masse', '70 kg') },
  { D: 'E/m', E: 'D*m', m: 'E/D' }, { kw: 'gray' });
f('aequivalentdosis', 'strahlenschutz', 'Äquivalentdosis', 'Hd = w*D', { Hd: N('H', 'Äquivalentdosis', 'aequidosis', '40 mSv'), w: P('w_R', 'Wichtungsfaktor', 'zahl', '20'), D: N('D', 'Energiedosis', 'dosis', '2 mGy') },
  { Hd: 'w*D', w: 'Hd/D', D: 'Hd/w' }, { kw: 'sievert alpha', hinweis: 'Gamma und Beta: 1. Alpha: 20.' });
info('spaltung', 'kernenergie', 'Kernspaltung von Uran', '{}^{235}_{92}\\text{U} + {}^{1}_{0}\\text{n} \\rightarrow {}^{144}_{56}\\text{Ba} + {}^{89}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n}', 'Ein Beispiel von vielen möglichen Spaltungen. Die frei werdenden Neutronen können weitere Kerne spalten.');
f('massendefekt', 'kernenergie', 'Masse und Energie', 'E = dm*c^2', { E: N('E', 'Energie', 'energie', '89875518 MJ'), dm: N('\\Delta m', 'Massenänderung', 'masse', '1 g'), c: C0 },
  { E: 'dm*c^2', dm: 'E/c^2' }, { kw: 'einstein emc2 massendefekt' });
info('fusion', 'kernenergie', 'Kernfusion', '{}^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\rightarrow {}^{4}_{2}\\text{He} + {}^{1}_{0}\\text{n}', 'Deuterium und Tritium verschmelzen. Dabei werden etwa 17,6 MeV frei.');
f('gravitation', 'gravitation', 'Gravitationsgesetz', 'F = gam*m1*m2/r^2', { F: N('F_\\text{G}', 'Gravitationskraft', 'kraft', '1,98·10^20 N'), gam: GAM, m1: P('m_1', 'Masse 1', 'masse', '5,972·10^24 kg'), m2: P('m_2', 'Masse 2', 'masse', '7,35·10^22 kg'), r: P('r', 'Abstand der Mittelpunkte', 'laenge', '384400 km') },
  { F: 'gam*m1*m2/r^2', m1: 'F*r^2/(gam*m2)', m2: 'F*r^2/(gam*m1)', r: 'sqrt(gam*m1*m2/F)' }, { kw: 'anziehung mond erde' });
f('feldstaerke-g', 'gravitation', 'Ortsfaktor eines Himmelskörpers', 'g = gam*M/r^2', { g: P('g', 'Gravitationsfeldstärke', 'ortsfaktor', '9,82 N/kg'), gam: GAM, M: P('M', 'Masse des Körpers', 'masse', '5,972·10^24 kg'), r: P('r', 'Abstand vom Mittelpunkt', 'laenge', '6371 km') },
  { g: 'gam*M/r^2', M: 'g*r^2/gam', r: 'sqrt(gam*M/g)' }, {});
f('kreisbahn-v', 'kepler', 'Geschwindigkeit auf der Kreisbahn', 'v = sqrt(gam*M/r)', { v: P('v', 'Bahngeschwindigkeit', 'tempo', '7,67 km/s'), gam: GAM, M: P('M', 'Masse des Zentralkörpers', 'masse', '5,972·10^24 kg'), r: P('r', 'Bahnradius ab Mittelpunkt', 'laenge', '6771 km') },
  { v: 'sqrt(gam*M/r)', M: 'v^2*r/gam', r: 'gam*M/v^2' }, { kw: 'satellit iss', tex: 'v = \\sqrt{\\dfrac{\\gamma M}{r}}' });
f('kepler3', 'kepler', 'Drittes Keplersches Gesetz', 'T^2/r^3 = 4*pi^2/(gam*M)', { T: P('T', 'Umlaufzeit', 'zeit', '23,93 h'), r: P('r', 'Bahnradius (große Halbachse)', 'laenge', '42164 km'), gam: GAM, M: P('M', 'Masse des Zentralkörpers', 'masse', '5,972·10^24 kg') },
  { T: '2*pi*sqrt(r^3/(gam*M))', r: 'cbrt(gam*M*T^2/(4*pi^2))', M: '4*pi^2*r^3/(gam*T^2)' }, { erst: 'r', kw: 'planet geostationär umlauf' });
f('erste-kosm', 'kepler', 'Erste kosmische Geschwindigkeit', 'v = sqrt(g*R)', { v: P('v_1', 'Kreisbahngeschwindigkeit', 'tempo', '7,91 km/s'), g: g(), R: P('R', 'Erdradius', 'laenge', '6371 km') },
  { v: 'sqrt(g*R)', g: 'v^2/R', R: 'v^2/g' }, { kw: 'satellit' });
const SIG = K('\\sigma', 'Stefan-Boltzmann-Konstante', 'sigmak', '5,670374419·10^-8 W/(m²·K⁴)');
f('stefan', 'strahlungsbilanz', 'Stefan-Boltzmann-Gesetz', 'P/A = sig*T^4', { P: N('P', 'abgestrahlte Leistung', 'leistung', '390 W'), A: P('A', 'Oberfläche', 'flaeche', '1 m²'), sig: SIG, T: N('T', 'absolute Temperatur', 'temperatur', '288 K') },
  { P: 'sig*A*T^4', A: 'P/(sig*T^4)', T: '(P/(sig*A))^(1/4)' }, { kw: 'wärmestrahlung schwarzer strahler' });
f('gleichgewicht', 'strahlungsbilanz', 'Gleichgewichtstemperatur', 'S/4*(1-al) = sig*T^4', { S: P('S', 'Solarkonstante', 'intensitaet', '1361 W/m²'), al: N('\\alpha', 'Albedo', 'zahl', '0,3', { max: 1 }), sig: SIG, T: P('T', 'Gleichgewichtstemperatur', 'temperatur', '255 K') },
  { T: '(S*(1-al)/(4*sig))^(1/4)', S: '4*sig*T^4/(1-al)', al: '1-4*sig*T^4/S' }, { erst: 'T', kw: 'treibhauseffekt albedo' });

/* ---------- Klasse 11/12 ---------- */
info('vektor', 'kinematik', 'Geschwindigkeit und Beschleunigung als Vektoren', '\\vec v = \\dfrac{\\Delta \\vec s}{\\Delta t} \\qquad \\vec a = \\dfrac{\\Delta \\vec v}{\\Delta t}', 'Auch eine reine Richtungsänderung ist eine Beschleunigung.');
f('wurf-x', 'kinematik', 'Waagerechter Wurf: Weite', 'x = v0*sqrt(2*h/g)', { x: N('x_\\text{W}', 'Wurfweite', 'laenge', '14,3 m'), v0: P('v_0', 'Abwurfgeschwindigkeit', 'tempo', '10 m/s'), h: P('h', 'Abwurfhöhe', 'laenge', '10 m'), g: g() },
  { x: 'v0*sqrt(2*h/g)', v0: 'x*sqrt(g/(2*h))', h: 'g*x^2/(2*v0^2)' }, {});
f('wurf-xt', 'kinematik', 'Waagerechter Wurf: x-Ort', 'x = v0*t', { x: N('x', 'Ort waagerecht', 'laenge', '10 m'), v0: P('v_0', 'Abwurfgeschwindigkeit', 'tempo', '10 m/s'), t: N('t', 'Zeit', 'zeit', '1 s') },
  { x: 'v0*t', v0: 'x/t', t: 'x/v0' }, {});
f('wurf-vy', 'kinematik', 'Waagerechter Wurf: senkrechte Geschwindigkeit', 'v = -g*t', { v: G('v_y', 'Geschwindigkeit nach oben', 'tempo', '-9,81 m/s'), g: g(), t: N('t', 'Zeit', 'zeit', '1 s') },
  { v: '-g*t', t: '-v/g' }, { kw: 'fallen', hinweis: 'Das Minus zeigt: Die Geschwindigkeit zeigt nach unten.' });
f('wurf-y', 'kinematik', 'Waagerechter Wurf: Höhe', 'y = h-g/2*t^2', { y: G('y', 'Höhe', 'laenge', '5,1 m'), h: N('h', 'Abwurfhöhe', 'laenge', '10 m'), g: g(), t: P('t', 'Zeit', 'zeit', '1 s') },
  { y: 'h-g/2*t^2', h: 'y+g/2*t^2', t: 'sqrt(2*(h-y)/g)' }, {});
f('arbeit-winkel', 'kraftbilanz', 'Arbeit mit Winkel', 'W = F*s*cos(a)', { W: G('W', 'Arbeit', 'energie', '433 J'), F: N('F', 'Kraft', 'kraft', '100 N'), s: N('s', 'Weg', 'laenge', '5 m'), a: W('\\alpha', 'Winkel zwischen Kraft und Weg', '30 °', { max: 180, anzeigeMax: '180°' }) },
  { W: 'F*s*cos(a)', F: 'W/(s*cos(a))', s: 'W/(F*cos(a))', a: 'acos(W/(F*s))' }, {});
f('epot', 'kraftbilanz', 'Lageenergie', 'E = m*g*h', { E: G('E_\\text{pot}', 'Lageenergie', 'energie', '98,1 J'), m: P('m', 'Masse', 'masse', '2 kg'), g: g(), h: G('h', 'Höhe über dem Nullniveau', 'laenge', '5 m') },
  { E: 'm*g*h', m: 'E/(g*h)', h: 'E/(m*g)' }, { kw: 'potentielle energie epot' });
f('ekin', 'kraftbilanz', 'Bewegungsenergie', 'E = m/2*v^2', { E: N('E_\\text{kin}', 'Bewegungsenergie', 'energie', '115,7 kJ'), m: P('m', 'Masse', 'masse', '1200 kg'), v: N('v', 'Geschwindigkeit', 'tempo', '50 km/h') },
  { E: 'm/2*v^2', m: '2*E/v^2', v: 'sqrt(2*E/m)' }, { kw: 'kinetische energie ekin' });
f('espann', 'kraftbilanz', 'Spannenergie', 'E = D/2*s^2', { E: N('E_\\text{Sp}', 'Spannenergie', 'energie', '1 J'), D: P('D', 'Federkonstante', 'federk', '200 N/m'), s: N('s', 'Verlängerung', 'laenge', '10 cm') },
  { E: 'D/2*s^2', D: '2*E/s^2', s: 'sqrt(2*E/D)' }, { kw: 'feder' });
f('impuls', 'impuls', 'Impuls', 'p = m*v', { p: G('p', 'Impuls', 'impuls', '20000 kg·m/s'), m: P('m', 'Masse', 'masse', '1200 kg'), v: G('v', 'Geschwindigkeit', 'tempo', '60 km/h') },
  { p: 'm*v', m: 'p/v', v: 'p/m' }, {});
const m1 = P('m_1', 'Masse 1', 'masse', '2 kg'), m2 = P('m_2', 'Masse 2', 'masse', '1 kg');
const v1 = G('v_1', 'Geschwindigkeit 1 vorher', 'tempo', '3 m/s'), v2 = G('v_2', 'Geschwindigkeit 2 vorher', 'tempo', '0 m/s');
f('stoss-un', 'impuls', 'Unelastischer Stoß', 'u = (m1*v1+m2*v2)/(m1+m2)', { u: G('u', 'gemeinsame Geschwindigkeit', 'tempo', '2 m/s'), m1, v1, m2, v2 },
  { u: '(m1*v1+m2*v2)/(m1+m2)', v1: '(u*(m1+m2)-m2*v2)/m1', v2: '(u*(m1+m2)-m1*v1)/m2' }, { kw: 'crash' });
f('stoss-el1', 'impuls', 'Elastischer Stoß: erster Körper', 'u = ((m1-m2)*v1+2*m2*v2)/(m1+m2)', { u: G('u_1', 'Geschwindigkeit 1 nachher', 'tempo', '1 m/s'), m1, v1, m2, v2 },
  { u: '((m1-m2)*v1+2*m2*v2)/(m1+m2)' }, { kw: 'billard' });
f('stoss-el2', 'impuls', 'Elastischer Stoß: zweiter Körper', 'u = ((m2-m1)*v2+2*m1*v1)/(m1+m2)', { u: G('u_2', 'Geschwindigkeit 2 nachher', 'tempo', '4 m/s'), m1, v1, m2, v2 },
  { u: '((m2-m1)*v2+2*m1*v1)/(m1+m2)' }, { kw: 'billard' });
info('kinematik-ort', 'kreisbewegung-ea', 'Ortsvektor, Geschwindigkeit, Beschleunigung', '\\vec v(t) = \\dot{\\vec r}(t) \\qquad \\vec a(t) = \\dot{\\vec v}(t) = \\ddot{\\vec r}(t)', 'Die Ableitung nach der Zeit liefert Geschwindigkeit und Beschleunigung.', { ea: true });
f('a-omega', 'kreisbewegung-ea', 'Radialbeschleunigung mit Winkelgeschwindigkeit', 'a = om^2*r', { a: N('a_r', 'Radialbeschleunigung', 'beschl', '18 m/s²'), om: N('\\omega', 'Winkelgeschwindigkeit', 'kreisfreq', '3 1/s'), r: P('r', 'Radius', 'laenge', '2 m') },
  { a: 'om^2*r', om: 'sqrt(a/r)', r: 'a/om^2' }, { kw: 'omega' });
f('schraeg-w', 'kreisbewegung-ea', 'Schiefer Wurf: Weite', 'x = v0^2*sin(2*a)/g', { x: N('x_\\text{W}', 'Wurfweite (gleiche Höhe)', 'laenge', '40,2 m'), v0: P('v_0', 'Abwurfgeschwindigkeit', 'tempo', '20 m/s'), a: W('\\alpha', 'Abwurfwinkel', '40 °'), g: g() },
  { x: 'v0^2*sin(2*a)/g', v0: 'sqrt(x*g/sin(2*a))', a: 'asin(x*g/v0^2)/2' }, { meld: { bogen: 'So weit kommt man mit diesem Tempo nicht, auch nicht mit 45°.' } });
f('schraeg-x', 'kreisbewegung-ea', 'Schiefer Wurf: x-Ort', 'x = v0*cos(a)*t', { x: N('x', 'Ort waagerecht', 'laenge', '14,1 m'), v0: P('v_0', 'Abwurfgeschwindigkeit', 'tempo', '20 m/s'), a: W('\\alpha', 'Abwurfwinkel', '45 °'), t: N('t', 'Zeit', 'zeit', '1 s') },
  { x: 'v0*cos(a)*t', v0: 'x/(cos(a)*t)', t: 'x/(v0*cos(a))', a: 'acos(x/(v0*t))' }, {});
f('schraeg-y', 'kreisbewegung-ea', 'Schiefer Wurf: Höhe', 'y = h+v0*sin(a)*t-g/2*t^2', { y: G('y', 'Höhe', 'laenge', '10,237 m'), h: N('h', 'Abwurfhöhe', 'laenge', '1 m'), v0: P('v_0', 'Abwurfgeschwindigkeit', 'tempo', '20 m/s'), a: W('\\alpha', 'Abwurfwinkel', '45 °'), t: P('t', 'Zeit', 'zeit', '1 s'), g: g() },
  { y: 'h+v0*sin(a)*t-g/2*t^2', h: 'y-v0*sin(a)*t+g/2*t^2', v0: '(y-h+g/2*t^2)/(sin(a)*t)' }, {});
const om = (b) => P('\\omega', 'Kreisfrequenz', 'kreisfreq', b);
f('harmonisch', 'schwingungen', 'Harmonische Schwingung', 'y = ym*sin(om*t)', { y: G('y', 'Auslenkung', 'laenge', '4,2 cm'), ym: P('y_\\text{max}', 'Amplitude', 'laenge', '5 cm'), om: om('2 1/s'), t: N('t', 'Zeit', 'zeit', '0,5 s') },
  { y: 'ym*sin(om*t)', ym: 'y/sin(om*t)' }, { sys: [{ y: 'cm', ym: 'cm' }], rad: true, kw: 'sinus amplitude', hinweis: 'Taschenrechner auf Bogenmaß (RAD) stellen.' });
f('federpendel', 'schwingungen', 'Federschwinger', 'T = 2*pi*sqrt(m/D)', { T: P('T', 'Periodendauer', 'zeit', '0,89 s'), m: P('m', 'Masse', 'masse', '1 kg'), D: P('D', 'Federkonstante', 'federk', '50 N/m') },
  { T: '2*pi*sqrt(m/D)', m: 'D*T^2/(4*pi^2)', D: '4*pi^2*m/T^2' }, { kw: 'periode' });
f('fadenpendel', 'schwingungen', 'Fadenpendel', 'T = 2*pi*sqrt(l/g)', { T: P('T', 'Periodendauer', 'zeit', '2,0 s'), l: P('l', 'Pendellänge', 'laenge', '1 m'), g: g() },
  { T: '2*pi*sqrt(l/g)', l: 'g*T^2/(4*pi^2)', g: '4*pi^2*l/T^2' }, { kw: 'pendel uhr' });
f('gedaempft', 'resonanz', 'Gedämpfte Schwingung', 'y = ym*exp(-d*t)*sin(om*t)', { y: G('y', 'Auslenkung', 'laenge', '3,88 cm'), ym: P('y_\\text{max}', 'Amplitude am Anfang', 'laenge', '5 cm'), d: N('\\delta', 'Abklingkonstante', 'frequenz', '0,5 1/s'), om: om('3 1/s'), t: N('t', 'Zeit', 'zeit', '0,5 s') },
  { y: 'ym*exp(-d*t)*sin(om*t)', ym: 'y/(exp(-d*t)*sin(om*t))' }, { sys: [{ y: 'cm', ym: 'cm' }], rad: true, hinweis: 'Taschenrechner auf Bogenmaß (RAD) stellen.' });
f('abkling', 'resonanz', 'Abklingkonstante', 'd = b/(2*m)', { d: N('\\delta', 'Abklingkonstante', 'frequenz', '0,5 1/s'), b: N('b', 'Dämpfungskonstante', 'daempfung', '1 kg/s'), m: P('m', 'Masse', 'masse', '1 kg') },
  { d: 'b/(2*m)', b: '2*m*d', m: 'b/(2*d)' }, {});
f('omega0', 'resonanz', 'Eigenkreisfrequenz', 'w0 = sqrt(D/m)', { w0: om('7,07 1/s'), D: P('D', 'Federkonstante', 'federk', '50 N/m'), m: P('m', 'Masse', 'masse', '1 kg') },
  { w0: 'sqrt(D/m)', D: 'm*w0^2', m: 'D/w0^2' }, {});
FORMELN.at(-1).v.w0 = { ...FORMELN.at(-1).v.w0, s: '\\omega_0', n: 'Kreisfrequenz ohne Dämpfung' };
f('omegad', 'resonanz', 'Kreisfrequenz mit Dämpfung', 'w = sqrt(w0^2-d^2)', { w: om('7,0523 1/s'), w0: P('\\omega_0', 'Kreisfrequenz ohne Dämpfung', 'kreisfreq', '7,07 1/s'), d: N('\\delta', 'Abklingkonstante', 'frequenz', '0,5 1/s') },
  { w: 'sqrt(w0^2-d^2)', w0: 'sqrt(w^2+d^2)', d: 'sqrt(w0^2-w^2)' }, { meld: { wurzel: 'Ist die Dämpfung so groß wie ω₀ oder größer, gibt es keine Schwingung mehr.' } });
f('welle-c', 'wellen', 'Wellengleichung', 'c = lam*f', { c: P('c', 'Ausbreitungsgeschwindigkeit', 'tempo', '340 m/s'), lam: P('\\lambda', 'Wellenlänge', 'laenge', '0,773 m'), f: P('f', 'Frequenz', 'frequenz', '440 Hz') },
  { c: 'lam*f', lam: 'c/f', f: 'c/lam' }, { kw: 'schall lambda frequenz' });
f('welle-ct', 'wellen', 'Wellenlänge und Periodendauer', 'c = lam/T', { c: P('c', 'Ausbreitungsgeschwindigkeit', 'tempo', '2 m/s'), lam: P('\\lambda', 'Wellenlänge', 'laenge', '40 cm'), T: P('T', 'Periodendauer', 'zeit', '0,2 s') },
  { c: 'lam/T', lam: 'c*T', T: 'lam/c' }, {});
f('wellenfunktion', 'wellen', 'Wellenfunktion', 'y = ym*sin(2*pi*(t/T-x/lam))', { y: G('y', 'Auslenkung am Ort x', 'laenge', '0,927 cm'), ym: P('y_\\text{max}', 'Amplitude', 'laenge', '3 cm'), t: N('t', 'Zeit', 'zeit', '0,6 s'), T: P('T', 'Periodendauer', 'zeit', '2 s'), x: G('x', 'Ort', 'laenge', '10 cm'), lam: P('\\lambda', 'Wellenlänge', 'laenge', '40 cm') },
  { y: 'ym*sin(2*pi*(t/T-x/lam))' }, { sys: [{ y: 'cm', ym: 'cm', x: 'cm', lam: 'cm' }], rad: true, hinweis: 'Taschenrechner auf Bogenmaß (RAD) stellen.' });
f('brechung-welle', 'wellen', 'Brechung von Wellen', 'sin(a)/sin(b) = c1/c2', { a: W('\\alpha', 'Einfallswinkel', '45 °'), b: W('\\beta', 'Brechungswinkel', '28 °'), c1: P('c_1', 'Geschwindigkeit in Medium 1', 'tempo', '3 m/s'), c2: P('c_2', 'Geschwindigkeit in Medium 2', 'tempo', '2 m/s') },
  { b: 'asin(c2/c1*sin(a))', a: 'asin(c1/c2*sin(b))', c1: 'c2*sin(a)/sin(b)', c2: 'c1*sin(b)/sin(a)' }, { erst: 'b', meld: { bogen: 'Es gibt keine gebrochene Welle: Sie wird vollständig reflektiert.' } });
f('phase', 'interferenz', 'Gangunterschied und Phase', 'ds/lam = dphi/(2*pi)', { ds: N('\\Delta s', 'Gangunterschied', 'laenge', '20 cm'), lam: P('\\lambda', 'Wellenlänge', 'laenge', '40 cm'), dphi: N('\\Delta\\varphi', 'Phasendifferenz (Bogenmaß)', 'zahl', '3,14159') },
  { ds: 'lam*dphi/(2*pi)', lam: '2*pi*ds/dphi', dphi: '2*pi*ds/lam' }, { sys: [{ ds: 'cm', lam: 'cm' }] });
const nn = G('n', 'Nummer der Eigenschwingung', 'zahl', '2', { min: 1 });
f('saite-l', 'interferenz', 'Stehende Welle, zwei gleiche Enden', 'l = n*lam/2', { l: P('l', 'Länge', 'laenge', '65 cm'), n: nn, lam: P('\\lambda_n', 'Wellenlänge', 'laenge', '65 cm') },
  { l: 'n*lam/2', lam: '2*l/n', n: '2*l/lam' }, { sys: [{ l: 'cm', lam: 'cm' }], kw: 'saite eigenschwingung' });
f('saite-f', 'interferenz', 'Eigenfrequenz einer Saite', 'f = n*c/(2*l)', { f: P('f_n', 'Eigenfrequenz', 'frequenz', '440 Hz'), n: nn, c: P('c', 'Wellengeschwindigkeit', 'tempo', '286 m/s'), l: P('l', 'Länge', 'laenge', '65 cm') },
  { f: 'n*c/(2*l)', c: '2*l*f/n', l: 'n*c/(2*f)', n: '2*l*f/c' }, { kw: 'saite ton' });
f('rohr-l', 'interferenz', 'Stehende Welle, ein offenes Ende', 'l = (2*n-1)*lam/4', { l: P('l', 'Länge', 'laenge', '48,75 cm'), n: nn, lam: P('\\lambda_n', 'Wellenlänge', 'laenge', '65 cm') },
  { l: '(2*n-1)*lam/4', lam: '4*l/(2*n-1)', n: '(4*l/lam+1)/2' }, { sys: [{ l: 'cm', lam: 'cm' }], kw: 'pfeife rohr' });
f('rohr-f', 'interferenz', 'Eigenfrequenz im einseitig offenen Rohr', 'f = (2*n-1)*c/(4*l)', { f: P('f_n', 'Eigenfrequenz', 'frequenz', '523 Hz'), n: nn, c: P('c', 'Schallgeschwindigkeit', 'tempo', '340 m/s'), l: P('l', 'Länge', 'laenge', '48,75 cm') },
  { f: '(2*n-1)*c/(4*l)', c: '4*l*f/(2*n-1)', l: '(2*n-1)*c/(4*f)' }, { kw: 'pfeife' });
f('stehende-welle', 'interferenz', 'Stehende Welle', 'y = 2*ym*cos(2*pi*x/lam)*sin(2*pi*t/T)', { y: G('y', 'Auslenkung', 'laenge', '1,345 cm'), ym: P('y_\\text{max}', 'Amplitude jeder Welle', 'laenge', '1 cm'), x: G('x', 'Ort', 'laenge', '5 cm'), lam: P('\\lambda', 'Wellenlänge', 'laenge', '40 cm'), t: N('t', 'Zeit', 'zeit', '0,4 s'), T: P('T', 'Periodendauer', 'zeit', '2 s') },
  { y: '2*ym*cos(2*pi*x/lam)*sin(2*pi*t/T)' }, { sys: [{ y: 'cm', ym: 'cm', x: 'cm', lam: 'cm' }], rad: true, hinweis: 'Taschenrechner auf Bogenmaß (RAD) stellen.' });
f('intensitaet', 'schall', 'Intensität', 'I = Pw/A', { I: N('I', 'Schallintensität', 'intensitaet', '0,1 W/m²'), Pw: N('P', 'Schallleistung', 'leistung', '1 W'), A: P('A', 'Fläche', 'flaeche', '10 m²') },
  { I: 'Pw/A', Pw: 'I*A', A: 'Pw/I' }, { ea: true });
f('punktquelle', 'schall', 'Intensität einer Punktquelle', 'I = Pw/(4*pi*r^2)', { I: N('I', 'Schallintensität', 'intensitaet', '3,18 mW/m²'), Pw: N('P', 'Schallleistung', 'leistung', '1 W'), r: P('r', 'Abstand', 'laenge', '5 m') },
  { I: 'Pw/(4*pi*r^2)', Pw: 'I*4*pi*r^2', r: 'sqrt(Pw/(4*pi*I))' }, { ea: true, kw: 'abstandsgesetz' });
f('pegel', 'schall', 'Schallpegel', 'L = 10*lg(I/I0)', { L: G('L', 'Pegel', 'pegel', '95 dB'), I: P('I', 'Schallintensität', 'intensitaet', '3,18 mW/m²'), I0: K('I_0', 'Bezugsintensität', 'intensitaet', '1·10^-12 W/m²') },
  { L: '10*lg(I/I0)', I: 'I0*10^(L/10)' }, { ea: true, kw: 'dezibel db lärm laut' });
f('echo', 'schall', 'Echolot', 's = c*t/2', { s: N('s', 'Entfernung', 'laenge', '170 m'), c: P('c', 'Schallgeschwindigkeit', 'tempo', '340 m/s'), t: N('t', 'Zeit bis zum Echo', 'zeit', '1 s') },
  { s: 'c*t/2', c: '2*s/t', t: '2*s/c' }, { ea: true, kw: 'ultraschall sonar gewitter' });
f('doppler-nah', 'schall', 'Dopplereffekt: Quelle kommt näher', 'fs = f/(1-v/c)', { fs: P("f'", 'gehörte Frequenz', 'frequenz', '467 Hz'), f: P('f', 'Frequenz der Quelle', 'frequenz', '440 Hz'), v: N('v', 'Geschwindigkeit der Quelle', 'tempo', '20 m/s'), c: P('c', 'Schallgeschwindigkeit', 'tempo', '340 m/s') },
  { fs: 'f/(1-v/c)', f: 'fs*(1-v/c)', v: 'c*(1-f/fs)' }, { ea: true, kw: 'sirene' });
f('doppler-fern', 'schall', 'Dopplereffekt: Quelle entfernt sich', 'fs = f/(1+v/c)', { fs: P("f'", 'gehörte Frequenz', 'frequenz', '415,6 Hz'), f: P('f', 'Frequenz der Quelle', 'frequenz', '440 Hz'), v: N('v', 'Geschwindigkeit der Quelle', 'tempo', '20 m/s'), c: P('c', 'Schallgeschwindigkeit', 'tempo', '340 m/s') },
  { fs: 'f/(1+v/c)', f: 'fs*(1+v/c)', v: 'c*(f/fs-1)' }, { ea: true, kw: 'sirene' });
f('licht-stoff', 'licht-welle', 'Lichtgeschwindigkeit im Stoff', 'cn = c/n', { cn: P('c_n', 'Geschwindigkeit im Stoff', 'tempo', '225408 km/s'), c: C0, n: G('n', 'Brechzahl', 'zahl', '1,33', { min: 1, wahl: 'brechzahl' }) },
  { cn: 'c/n', n: 'c/cn' }, {});
f('licht-lf', 'licht-welle', 'Lichtwellenlänge und Frequenz', 'c = lam*f', { c: C0, lam: P('\\lambda', 'Wellenlänge im Vakuum', 'laenge', '550 nm'), f: P('f', 'Frequenz', 'frequenz', '545 THz') },
  { lam: 'c/f', f: 'c/lam' }, { erst: 'f', kw: 'spektrum farbe' });
f('malus', 'licht-welle', 'Zwei Polarisationsfilter', 'I = I1*cos(a)^2', { I: N('I', 'Intensität dahinter', 'intensitaet', '50 W/m²'), I1: P('I_1', 'Intensität davor (polarisiert)', 'intensitaet', '100 W/m²'), a: W('\\varphi', 'Winkel der Filter', '45 °') },
  { I: 'I1*cos(a)^2', I1: 'I/cos(a)^2', a: 'acos(sqrt(I/I1))' }, { kw: 'malus polarisation', meld: { bogen: 'Hinter dem Filter kann nicht mehr Licht ankommen als davor.' } });
const lam = (b = '633 nm') => P('\\lambda', 'Wellenlänge', 'laenge', b);
f('gitter', 'doppelspalt', 'Doppelspalt und Gitter: Maxima', 'd*sin(a) = k*lam', { d: P('d', 'Spaltabstand', 'laenge', '2 µm'), a: W('\\alpha_k', 'Winkel zum Maximum', '39,3 °'), k: N('k', 'Ordnung', 'zahl', '2'), lam: lam() },
  { a: 'asin(k*lam/d)', lam: 'd*sin(a)/k', d: 'k*lam/sin(a)', k: 'd*sin(a)/lam' }, { erst: 'a', kw: 'beugung interferenz', meld: { bogen: 'Dieses Maximum gibt es nicht: k·λ ist größer als der Spaltabstand.' } });
f('schirm', 'doppelspalt', 'Winkel am Schirm', 'tan(a) = ak/e', { a: W('\\alpha_k', 'Winkel zum Maximum', '18,4 °', { max: 89.999, anzeigeMax: '90°' }), ak: N('a_k', 'Abstand von der Mitte', 'laenge', '50 cm'), e: P('e', 'Abstand zum Schirm', 'laenge', '150 cm') },
  { a: 'atan(ak/e)', ak: 'e*tan(a)', e: 'ak/tan(a)' }, { sys: [{ ak: 'cm', e: 'cm' }] });
f('maxima-lage', 'doppelspalt', 'Lage der Maxima (kleine Winkel)', 'ak = k*lam*e/d', { ak: N('a_k', 'Lage des Maximums', 'laenge', '2,53 cm'), k: N('k', 'Ordnung', 'zahl', '1'), lam: lam(), e: P('e', 'Abstand zum Schirm', 'laenge', '2 m'), d: P('d', 'Spaltabstand', 'laenge', '50 µm') },
  { ak: 'k*lam*e/d', lam: 'ak*d/(k*e)', d: 'k*lam*e/ak', e: 'ak*d/(k*lam)', k: 'ak*d/(lam*e)' }, { hinweis: 'Die Näherung gilt nur, wenn a_k viel kleiner als e ist.' });
f('seifenhaut', 'duenne-schichten', 'Gangunterschied einer dünnen Schicht', 'ds = 2*d*sqrt(n^2-sin(a)^2)', { ds: P('\\Delta s_\\text{opt}', 'optischer Gangunterschied', 'laenge', '798 nm'), d: P('d', 'Schichtdicke', 'laenge', '300 nm'), n: G('n', 'Brechzahl der Schicht', 'zahl', '1,33', { min: 1, wahl: 'brechzahl' }), a: W('\\alpha', 'Einfallswinkel', '0 °') },
  { ds: '2*d*sqrt(n^2-sin(a)^2)', d: 'ds/(2*sqrt(n^2-sin(a)^2))', n: 'sqrt((ds/(2*d))^2+sin(a)^2)' }, { kw: 'seifenblase ölfilm' });
f('verguetung', 'duenne-schichten', 'Vergütung einer Linse', 'd = lam/(4*n)', { d: P('d', 'kleinste Schichtdicke', 'laenge', '99,6 nm'), lam: lam('550 nm'), n: G('n', 'Brechzahl der Schicht', 'zahl', '1,38', { min: 1 }) },
  { d: 'lam/(4*n)', lam: '4*n*d', n: 'lam/(4*d)' }, { sys: [{ d: 'nm', lam: 'nm' }], kw: 'entspiegeln' });
f('michelson', 'duenne-schichten', 'Michelson-Interferometer', '2*dx = z*lam', { dx: P('\\Delta x', 'Verschiebung des Spiegels', 'laenge', '31,65 µm'), z: N('N', 'Zahl der Hell-Dunkel-Wechsel', 'zahl', '100'), lam: lam() },
  { dx: 'z*lam/2', z: '2*dx/lam', lam: '2*dx/z' }, { kw: 'interferometer' });
f('efeld', 'e-feld', 'Elektrische Feldstärke', 'E = F/q', { E: G('E', 'Feldstärke', 'efeld', '500 N/C'), F: G('F', 'Kraft auf Probeladung', 'kraft', '1 µN'), q: G('q', 'Probeladung', 'ladung', '2 nC') },
  { E: 'F/q', F: 'E*q', q: 'F/E' }, {});
f('coulomb', 'e-feld', 'Coulombsches Gesetz', 'F = 1/(4*pi*eps)*abs(Q1*Q2)/r^2', { F: N('F', 'Kraft', 'kraft', '899 µN'), eps: EPS, Q1: G('Q_1', 'Ladung 1', 'ladung', '1 nC'), Q2: G('Q_2', 'Ladung 2', 'ladung', '-1 µC'), r: P('r', 'Abstand der Mittelpunkte', 'laenge', '10 cm') },
  { F: '1/(4*pi*eps)*abs(Q1*Q2)/r^2', r: 'sqrt(abs(Q1*Q2)/(4*pi*eps*F))' }, { kw: 'ladung anziehung' });
f('arbeit-feld', 'e-feld', 'Arbeit im homogenen Feld', 'W = q*E*s', { W: G('W', 'Arbeit des Feldes', 'energie', '0,1 J'), q: G('q', 'Ladung', 'ladung', '2 µC'), E: G('E', 'Feldstärke', 'efeld', '10 kV/m'), s: G('s', 'Weg in Feldrichtung', 'laenge', '5 m') },
  { W: 'q*E*s', q: 'W/(E*s)', E: 'W/(q*s)', s: 'W/(q*E)' }, {});
f('spannung-w', 'e-feld', 'Spannung und Arbeit', 'U = W/q', { U: G('U', 'Spannung', 'spannung', '50 V'), W: G('W', 'Arbeit', 'energie', '0,0001 J'), q: G('q', 'Ladung', 'ladung', '2 µC') },
  { U: 'W/q', W: 'U*q', q: 'W/U' }, {});
f('plattenfeld', 'e-feld', 'Feld im Plattenkondensator', 'E = U/d', { E: G('E', 'Feldstärke', 'efeld', '25 kV/m'), U: G('U', 'Spannung', 'spannung', '500 V'), d: P('d', 'Plattenabstand', 'laenge', '2 cm') },
  { E: 'U/d', U: 'E*d', d: 'U/E' }, {});
f('potential', 'e-feld', 'Arbeit im Radialfeld', 'W = Q*q/(4*pi*eps)*(1/r1-1/r2)', { W: G('W', 'Arbeit des Feldes', 'energie', '0,009 J'), Q: G('Q', 'Ladung im Zentrum', 'ladung', '1 µC'), q: G('q', 'verschobene Ladung', 'ladung', '2 µC'), eps: EPS, r1: P('r_1', 'Anfangsabstand', 'laenge', '1 m'), r2: P('r_2', 'Endabstand', 'laenge', '2 m') },
  { W: 'Q*q/(4*pi*eps)*(1/r1-1/r2)', Q: '4*pi*eps*W/(q*(1/r1-1/r2))', q: '4*pi*eps*W/(Q*(1/r1-1/r2))' }, { kw: 'potenzial' });
f('kapazitaet', 'kondensator', 'Kapazität', 'C = Q/U', { C: P('C', 'Kapazität', 'kapazitaet', '100 µF'), Q: G('Q', 'Ladung', 'ladung', '1,2 mC'), U: G('U', 'Spannung', 'spannung', '12 V') },
  { C: 'Q/U', Q: 'C*U', U: 'Q/C' }, {});
f('plattenkondensator', 'kondensator', 'Plattenkondensator', 'C = eps*er*A/d', { C: P('C', 'Kapazität', 'kapazitaet', '17,71 pF'), eps: EPS, er: G('\\varepsilon_r', 'Dielektrizitätszahl', 'zahl', '1', { min: 1 }), A: P('A', 'Plattenfläche', 'flaeche', '200 cm²'), d: P('d', 'Plattenabstand', 'laenge', '1 cm') },
  { C: 'eps*er*A/d', er: 'C*d/(eps*A)', A: 'C*d/(eps*er)', d: 'eps*er*A/C' }, {});
const Wk = N('W', 'gespeicherte Energie', 'energie', '0,0072 J');
f('kond-w', 'kondensator', 'Energie des Kondensators', 'W = 1/2*C*U^2', { W: Wk, C: P('C', 'Kapazität', 'kapazitaet', '100 µF'), U: N('U', 'Spannung', 'spannung', '12 V') },
  { W: '1/2*C*U^2', C: '2*W/U^2', U: 'sqrt(2*W/C)' }, {});
f('kond-wq', 'kondensator', 'Energie aus Ladung und Spannung', 'W = 1/2*Q*U', { W: Wk, Q: N('Q', 'Ladung', 'ladung', '1,2 mC'), U: N('U', 'Spannung', 'spannung', '12 V') },
  { W: '1/2*Q*U', Q: '2*W/U', U: '2*W/Q' }, {});
f('kond-wqc', 'kondensator', 'Energie aus Ladung und Kapazität', 'W = Q^2/(2*C)', { W: Wk, Q: N('Q', 'Ladung', 'ladung', '1,2 mC'), C: P('C', 'Kapazität', 'kapazitaet', '100 µF') },
  { W: 'Q^2/(2*C)', Q: 'sqrt(2*W*C)', C: 'Q^2/(2*W)' }, {});
const Rk = P('R', 'Widerstand', 'widerstand', '100 kΩ'), Ck = P('C', 'Kapazität', 'kapazitaet', '100 µF'), tk = N('t', 'Zeit', 'zeit', '10 s');
f('entladen-u', 'kondensator', 'Entladen: Spannung', 'U = U0*exp(-t/(R*C))', { U: P('U(t)', 'Spannung nach der Zeit t', 'spannung', '4,41 V'), U0: P('U_0', 'Spannung zu Beginn', 'spannung', '12 V'), t: tk, R: Rk, C: Ck },
  { U: 'U0*exp(-t/(R*C))', U0: 'U*exp(t/(R*C))', t: 'R*C*ln(U0/U)', R: 't/(C*ln(U0/U))', C: 't/(R*ln(U0/U))' }, { kw: 'kondensator entladekurve' });
f('entladen-q', 'kondensator', 'Entladen: Ladung', 'Q = Q0*exp(-t/(R*C))', { Q: P('Q(t)', 'Ladung nach der Zeit t', 'ladung', '441 µC'), Q0: P('Q_0', 'Ladung zu Beginn', 'ladung', '1,2 mC'), t: tk, R: Rk, C: Ck },
  { Q: 'Q0*exp(-t/(R*C))', Q0: 'Q*exp(t/(R*C))', t: 'R*C*ln(Q0/Q)' }, { kw: 'differentialgleichung' });
f('beschl-spannung', 'teilchen-e-feld', 'Geschwindigkeit aus Beschleunigungsspannung', 'v = sqrt(2*q*U/m)', { v: P('v', 'Endgeschwindigkeit', 'tempo', '1,87·10^7 m/s'), q: K('q', 'Ladung (Elektron)', 'ladung', '1,602176634·10^-19 C'), U: N('U', 'Beschleunigungsspannung', 'spannung', '1 kV'), m: K('m_e', 'Masse des Elektrons', 'masse', '9,1093837139·10^-31 kg') },
  { v: 'sqrt(2*q*U/m)', U: 'm*v^2/(2*q)' }, { kw: 'elektronenkanone elektronvolt', hinweis: 'Gilt, solange v deutlich kleiner als die Lichtgeschwindigkeit ist.' });
f('ablenkung', 'teilchen-e-feld', 'Ablenkung im Querfeld', 'y = Uy*x^2/(4*d*Ub)', { y: N('y', 'Ablenkung', 'laenge', '1,0 cm'), Uy: N('U_y', 'Ablenkspannung', 'spannung', '100 V'), x: N('x', 'Weg zwischen den Platten', 'laenge', '10 cm'), d: P('d', 'Plattenabstand', 'laenge', '5 cm'), Ub: P('U_B', 'Beschleunigungsspannung', 'spannung', '500 V') },
  { y: 'Uy*x^2/(4*d*Ub)', Uy: '4*d*Ub*y/x^2', x: 'sqrt(4*d*Ub*y/Uy)', Ub: 'Uy*x^2/(4*d*y)' }, { sys: [{ y: 'cm', x: 'cm', d: 'cm' }], kw: 'elektronenstrahlröhre braun' });
f('millikan', 'teilchen-e-feld', 'Millikan-Versuch', 'q = m*g*d/U', { q: P('q', 'Ladung des Tröpfchens', 'ladung', '4,8·10^-19 C'), m: P('m', 'Masse', 'masse', '2,45·10^-15 kg'), g: g(), d: P('d', 'Plattenabstand', 'laenge', '6 mm'), U: P('U', 'Spannung', 'spannung', '300 V') },
  { q: 'm*g*d/U', m: 'q*U/(g*d)', U: 'm*g*d/q', d: 'q*U/(m*g)' }, {});
f('flussdichte', 'b-feld', 'Magnetische Flussdichte', 'B = F/(I*l)', { B: N('B', 'Flussdichte', 'bfeld', '50 mT'), F: N('F', 'Kraft auf den Leiter', 'kraft', '10 mN'), I: P('I', 'Stromstärke', 'strom', '4 A'), l: P('l', 'Länge im Feld', 'laenge', '5 cm') },
  { B: 'F/(I*l)', F: 'B*I*l', I: 'F/(B*l)', l: 'F/(B*I)' }, { kw: 'leiterschaukel tesla' });
f('spulenfeld', 'b-feld', 'Feld einer langen Spule', 'B = mu*mr*n*I/l', { B: N('B', 'Flussdichte', 'bfeld', '5,03 mT'), mu: MU, mr: G('\\mu_r', 'Permeabilitätszahl', 'zahl', '1', { min: 0 }), n: G('N', 'Windungszahl', 'zahl', '1000', { min: 1 }), I: N('I', 'Stromstärke', 'strom', '1 A'), l: P('l', 'Spulenlänge', 'laenge', '25 cm') },
  { B: 'mu*mr*n*I/l', n: 'B*l/(mu*mr*I)', I: 'B*l/(mu*mr*n)', l: 'mu*mr*n*I/B', mr: 'B*l/(mu*n*I)' }, {});
f('erdfeld', 'b-feld', 'Erdfeld mit dem Kompass messen', 'tan(a) = Bs/Bh', { a: W('\\alpha', 'Ablenkwinkel der Nadel', '45 °', { max: 89.999, anzeigeMax: '90°' }), Bs: N('B_S', 'Feld der Spule', 'bfeld', '20 µT'), Bh: P('B_h', 'Horizontalfeld der Erde', 'bfeld', '20 µT') },
  { a: 'atan(Bs/Bh)', Bs: 'Bh*tan(a)', Bh: 'Bs/tan(a)' }, { erst: 'Bh', sys: [{ Bs: 'µT', Bh: 'µT' }], kw: 'tangentenbussole' });
f('lorentz', 'lorentzkraft', 'Lorentzkraft', 'F = q*v*B', { F: N('F_L', 'Lorentzkraft', 'kraft', '1,6·10^-13 N'), q: P('|q|', 'Ladung', 'ladung', '1,602·10^-19 C'), v: N('v', 'Geschwindigkeit senkrecht zum Feld', 'tempo', '1·10^7 m/s'), B: N('B', 'Flussdichte', 'bfeld', '100 mT') },
  { F: 'q*v*B', q: 'F/(v*B)', v: 'F/(q*B)', B: 'F/(q*v)' }, {});
info('lorentz-vek', 'lorentzkraft', 'Lorentzkraft als Vektor', '\\vec F_L = q \\cdot (\\vec v \\times \\vec B)', 'Die Kraft steht senkrecht auf v und B. Für positive Ladungen gilt die rechte Hand, für negative ist die Richtung umgekehrt.');
f('kreisbahn-b', 'lorentzkraft', 'Kreisbahn im Magnetfeld', 'r = m*v/(q*B)', { r: P('r', 'Bahnradius', 'laenge', '5,7 cm'), m: P('m', 'Masse', 'masse', '9,109·10^-31 kg'), v: P('v', 'Geschwindigkeit', 'tempo', '1·10^7 m/s'), q: P('|q|', 'Ladung', 'ladung', '1,602·10^-19 C'), B: P('B', 'Flussdichte', 'bfeld', '1 mT') },
  { r: 'm*v/(q*B)', v: 'r*q*B/m', B: 'm*v/(q*r)', m: 'r*q*B/v', q: 'm*v/(r*B)' }, { kw: 'massenspektrometer zyklotron' });
f('spezifische-ladung', 'lorentzkraft', 'Spezifische Ladung (Fadenstrahlrohr)', 'x = 2*U/(B^2*r^2)', { x: P('\\tfrac{e}{m_e}', 'spezifische Ladung (C/kg)', 'zahl', '1,76·10^11'), U: P('U', 'Beschleunigungsspannung', 'spannung', '200 V'), B: P('B', 'Flussdichte', 'bfeld', '1 mT'), r: P('r', 'Bahnradius', 'laenge', '4,77 cm') },
  { x: '2*U/(B^2*r^2)', U: 'x*B^2*r^2/2', B: 'sqrt(2*U/x)/r', r: 'sqrt(2*U/x)/B' }, { hinweis: 'e/m wird in C/kg angegeben.' });
f('hall', 'lorentzkraft', 'Hall-Spannung', 'U = I*B/(n*e*d)', { U: N('U_H', 'Hall-Spannung', 'spannung', '0,0007 V'), I: N('I', 'Stromstärke', 'strom', '1 A'), B: N('B', 'Flussdichte', 'bfeld', '0,5 T'), n: P('n', 'Ladungsträger je Volumen', 'anzahldichte', '4,5·10^25 1/m³'), e: E, d: P('d', 'Dicke in Feldrichtung', 'laenge', '0,1 mm') },
  { U: 'I*B/(n*e*d)', B: 'U*n*e*d/I', n: 'I*B/(U*e*d)', I: 'U*n*e*d/B', d: 'I*B/(n*e*U)' }, {});
f('leiter-ind', 'induktionsgesetz', 'Induktion im bewegten Leiter', 'U = B*l*v', { U: N('|U_\\text{ind}|', 'Betrag der Induktionsspannung', 'spannung', '0,1 V'), B: N('B', 'Flussdichte', 'bfeld', '0,5 T'), l: P('l', 'Länge im Feld', 'laenge', '10 cm'), v: N('v', 'Geschwindigkeit', 'tempo', '2 m/s') },
  { U: 'B*l*v', B: 'U/(l*v)', l: 'U/(B*v)', v: 'U/(B*l)' }, { hinweis: 'Das Vorzeichen (Minus) gibt nach Lenz die Richtung an. Hier wird der Betrag berechnet.' });
f('mag-fluss', 'induktionsgesetz', 'Magnetischer Fluss', 'Phi = B*A*cos(a)', { Phi: G('\\Phi', 'magnetischer Fluss', 'fluss', '1,25 mWb'), B: N('B', 'Flussdichte', 'bfeld', '0,5 T'), A: P('A', 'Fläche', 'flaeche', '25 cm²'), a: W('\\alpha', 'Winkel zur Flächennormale', '0 °', { max: 180, anzeigeMax: '180°' }) },
  { Phi: 'B*A*cos(a)', B: 'Phi/(A*cos(a))', A: 'Phi/(B*cos(a))', a: 'acos(Phi/(B*A))' }, {});
f('induktivitaet', 'induktionsgesetz', 'Induktivität einer Spule', 'L = mu*mr*n^2*A/l', { L: P('L', 'Induktivität', 'induktivitaet', '10,05 mH'), mu: MU, mr: G('\\mu_r', 'Permeabilitätszahl', 'zahl', '1', { min: 0 }), n: G('N', 'Windungszahl', 'zahl', '1000', { min: 1 }), A: P('A', 'Querschnitt', 'flaeche', '20 cm²'), l: P('l', 'Spulenlänge', 'laenge', '25 cm') },
  { L: 'mu*mr*n^2*A/l', n: 'sqrt(L*l/(mu*mr*A))', A: 'L*l/(mu*mr*n^2)', l: 'mu*mr*n^2*A/L', mr: 'L*l/(mu*n^2*A)' }, {});
f('selbstinduktion', 'induktionsgesetz', 'Selbstinduktion', 'U = -L*dI/dt', { U: G('U_\\text{ind}', 'Induktionsspannung', 'spannung', '-5 V'), L: P('L', 'Induktivität', 'induktivitaet', '0,5 H'), dI: G('\\Delta I', 'Stromänderung', 'strom', '1 A'), dt: P('\\Delta t', 'Zeit', 'zeit', '0,1 s') },
  { U: '-L*dI/dt', L: '-U*dt/dI', dI: '-U*dt/L', dt: '-L*dI/U' }, {});
f('wechsel-u', 'wechselstrom', 'Wechselspannung: Momentanwert', 'u = us*sin(om*t)', { u: G('u(t)', 'Momentanwert', 'spannung', '296 V'), us: P('\\hat u', 'Scheitelwert', 'spannung', '325 V'), om: om('314 1/s'), t: N('t', 'Zeit', 'zeit', '0,0036 s') },
  { u: 'us*sin(om*t)' }, { ea: true, rad: true, hinweis: 'Taschenrechner auf Bogenmaß (RAD) stellen.' });
f('wechsel-i', 'wechselstrom', 'Wechselstrom: Momentanwert', 'i = is*sin(om*t-ph)', { i: G('i(t)', 'Momentanwert', 'strom', '0,9 A'), is: P('\\hat\\imath', 'Scheitelwert', 'strom', '1 A'), om: om('314 1/s'), t: N('t', 'Zeit', 'zeit', '0,006 s'), ph: G('\\varphi', 'Phasenverschiebung', 'winkel', '45 °') },
  { i: 'is*sin(om*t-ph)' }, { ea: true, rad: true, hinweis: 'Taschenrechner auf Bogenmaß (RAD) stellen.' });
f('omega-f', 'wechselstrom', 'Kreisfrequenz', 'om = 2*pi*f', { om: om('314 1/s'), f: P('f', 'Frequenz', 'frequenz', '50 Hz') }, { om: '2*pi*f', f: 'om/(2*pi)' }, { ea: true, kw: 'omega' });
f('xl', 'wechselstrom', 'Induktiver Widerstand', 'X = 2*pi*f*L', { X: P('X_L', 'induktiver Widerstand', 'widerstand', '157 Ω'), f: P('f', 'Frequenz', 'frequenz', '50 Hz'), L: P('L', 'Induktivität', 'induktivitaet', '0,5 H') },
  { X: '2*pi*f*L', f: 'X/(2*pi*L)', L: 'X/(2*pi*f)' }, { ea: true, kw: 'blindwiderstand spule' });
f('xc', 'wechselstrom', 'Kapazitiver Widerstand', 'X = 1/(2*pi*f*C)', { X: P('X_C', 'kapazitiver Widerstand', 'widerstand', '31,8 Ω'), f: P('f', 'Frequenz', 'frequenz', '50 Hz'), C: P('C', 'Kapazität', 'kapazitaet', '100 µF') },
  { X: '1/(2*pi*f*C)', f: '1/(2*pi*X*C)', C: '1/(2*pi*f*X)' }, { ea: true, kw: 'blindwiderstand kondensator' });
f('impedanz', 'wechselstrom', 'Scheinwiderstand (Reihe RLC)', 'Z = sqrt(R^2+(Xl-Xc)^2)', { Z: P('Z', 'Scheinwiderstand', 'widerstand', '160,4 Ω'), R: N('R', 'Widerstand', 'widerstand', '100 Ω'), Xl: N('X_L', 'induktiver Widerstand', 'widerstand', '157 Ω'), Xc: N('X_C', 'kapazitiver Widerstand', 'widerstand', '31,8 Ω') },
  { Z: 'sqrt(R^2+(Xl-Xc)^2)', R: 'sqrt(Z^2-(Xl-Xc)^2)' }, { ea: true, kw: 'impedanz', meld: { wurzel: 'Z kann nie kleiner sein als der Unterschied von X_L und X_C.' } });
f('phasenwinkel', 'wechselstrom', 'Phasenwinkel', 'tan(a) = (Xl-Xc)/R', { a: G('\\varphi', 'Phasenwinkel', 'winkel', '51,4 °', { min: -89.999, max: 89.999 }), Xl: N('X_L', 'induktiver Widerstand', 'widerstand', '157 Ω'), Xc: N('X_C', 'kapazitiver Widerstand', 'widerstand', '31,8 Ω'), R: P('R', 'Widerstand', 'widerstand', '100 Ω') },
  { a: 'atan((Xl-Xc)/R)', R: '(Xl-Xc)/tan(a)', Xl: 'Xc+R*tan(a)', Xc: 'Xl-R*tan(a)' }, { ea: true });
f('thomson', 'schwingkreis', 'Thomsonsche Schwingungsgleichung', 'T = 2*pi*sqrt(L*C)', { T: P('T', 'Periodendauer', 'zeit', '199 µs'), L: P('L', 'Induktivität', 'induktivitaet', '1 mH'), C: P('C', 'Kapazität', 'kapazitaet', '1 µF') },
  { T: '2*pi*sqrt(L*C)', L: 'T^2/(4*pi^2*C)', C: 'T^2/(4*pi^2*L)' }, { kw: 'schwingkreis' });
f('eigenfrequenz', 'schwingkreis', 'Eigenfrequenz des Schwingkreises', 'f = 1/(2*pi*sqrt(L*C))', { f: P('f_0', 'Eigenfrequenz', 'frequenz', '5,03 kHz'), L: P('L', 'Induktivität', 'induktivitaet', '1 mH'), C: P('C', 'Kapazität', 'kapazitaet', '1 µF') },
  { f: '1/(2*pi*sqrt(L*C))', L: '1/(4*pi^2*f^2*C)', C: '1/(4*pi^2*f^2*L)' }, { kw: 'sender radio' });
f('photon-f', 'photoeffekt', 'Energie eines Photons', 'E = h*f', { E: P('E', 'Energie eines Photons', 'energie', '2,25 eV'), h: H, f: P('f', 'Frequenz', 'frequenz', '545 THz') },
  { E: 'h*f', f: 'E/h' }, { kw: 'quant licht' });
f('photon-l', 'photoeffekt', 'Photonenenergie aus der Wellenlänge', 'E = h*c/lam', { E: P('E', 'Energie eines Photons', 'energie', '2,33 eV'), h: H, c: C0, lam: lam('532 nm') },
  { E: 'h*c/lam', lam: 'h*c/E' }, { kw: 'quant licht grün' });
f('einstein', 'photoeffekt', 'Einsteinsche Gleichung', 'h*f = Ek+Wa', { Ek: N('E_\\text{kin,max}', 'größte Bewegungsenergie', 'energie', '0,63 eV'), h: H, f: P('f', 'Frequenz', 'frequenz', '700 THz'), Wa: P('W_A', 'Austrittsarbeit', 'energie', '2,27 eV') },
  { Ek: 'h*f-Wa', Wa: 'h*f-Ek', f: '(Ek+Wa)/h' }, { kw: 'photoeffekt gegenfeld', tex: 'h \\cdot f = E_\\text{kin,max} + W_A', meld: { ergebnis: 'Die Frequenz liegt unter der Grenzfrequenz: Es werden keine Elektronen ausgelöst.' } });
f('grenzfrequenz', 'photoeffekt', 'Grenzfrequenz', 'fg = Wa/h', { fg: P('f_G', 'Grenzfrequenz', 'frequenz', '549 THz'), Wa: P('W_A', 'Austrittsarbeit', 'energie', '2,27 eV'), h: H }, { fg: 'Wa/h', Wa: 'h*fg' }, {});
f('photon-p', 'photoeffekt', 'Impuls eines Photons', 'p = h/lam', { p: P('p', 'Impuls', 'impuls', '1,25·10^-27 kg·m/s'), h: H, lam: lam('532 nm') },
  { p: 'h/lam', lam: 'h/p' }, {});
f('compton', 'photoeffekt', 'Compton-Effekt', 'dl = h/(m*c)*(1-cos(a))', { dl: N('\\Delta\\lambda', 'Änderung der Wellenlänge', 'laenge', '2,43 pm'), h: H, m: ME, c: C0, a: W('\\vartheta', 'Streuwinkel', '90 °', { max: 180, anzeigeMax: '180°' }) },
  { dl: 'h/(m*c)*(1-cos(a))', a: 'acos(1-dl*m*c/h)' }, { meld: { bogen: 'Die Änderung kann höchstens 4,85 pm betragen (Streuung nach hinten).' } });
f('debroglie', 'quantenobjekte', 'de-Broglie-Wellenlänge', 'lam = h/(m*v)', { lam: P('\\lambda', 'de-Broglie-Wellenlänge', 'laenge', '727 pm'), h: H, m: P('m', 'Masse', 'masse', '9,109·10^-31 kg'), v: P('v', 'Geschwindigkeit', 'tempo', '1·10^6 m/s') },
  { lam: 'h/(m*v)', m: 'h/(lam*v)', v: 'h/(lam*m)' }, { kw: 'materiewelle' });
f('elektronenbeugung', 'quantenobjekte', 'Wellenlänge beschleunigter Elektronen', 'lam = h/sqrt(2*m*e*U)', { lam: P('\\lambda', 'Wellenlänge', 'laenge', '38,8 pm'), h: H, m: ME, e: E, U: P('U', 'Beschleunigungsspannung', 'spannung', '1 kV') },
  { lam: 'h/sqrt(2*m*e*U)', U: 'h^2/(2*m*e*lam^2)' }, { kw: 'elektronenbeugung' });
f('doppelspalt-i', 'quantenobjekte', 'Intensität am Doppelspalt', 'I = 4*I1*cos(pi*g*sin(a)/lam)^2', { I: N('I', 'Intensität', 'intensitaet', '0,259 W/m²'), I1: P('I_1', 'Intensität durch einen Spalt', 'intensitaet', '1 W/m²'), g: P('g', 'Spaltabstand', 'laenge', '2 µm'), a: G('\\alpha', 'Winkel zur Mittelachse', 'winkel', '6 °', { min: -90, max: 90 }), lam: lam('500 nm') },
  { I: '4*I1*cos(pi*g*sin(a)/lam)^2' }, { rad: true, hinweis: 'Taschenrechner auf Bogenmaß (RAD) stellen.' });
info('heisenberg', 'quantenobjekte', 'Unbestimmtheitsrelation', '\\Delta x \\cdot \\Delta p_x \\geq h', 'Ort und Impuls in derselben Richtung lassen sich nicht beide beliebig genau festlegen.');
const E13 = K('13{,}6\\,\\text{eV}', 'Ionisierungsenergie von Wasserstoff', 'energie', '13,6 eV', { rein: 'eV', ohneName: true });
f('wasserstoff', 'atommodell', 'Energiestufen des Wasserstoffatoms', 'E = -E1/n^2', { E: G('E_n', 'Energie der Stufe', 'energie', '-3,4 eV', { rein: 'eV' }), E1: E13, n: G('n', 'Hauptquantenzahl', 'zahl', '2', { min: 1 }) },
  { E: '-E1/n^2', n: 'sqrt(-E1/E)' }, { kw: 'bohr balmer', meld: { wurzel: 'Gebundene Zustände haben eine negative Energie.' } });
f('spektrallinie', 'atommodell', 'Wellenlänge einer Spektrallinie', 'Eo-Eu = h*c/lam', { lam: P('\\lambda', 'Wellenlänge', 'laenge', '656 nm'), Eo: G('E_\\text{oben}', 'obere Energie', 'energie', '-1,511 eV'), Eu: G('E_\\text{unten}', 'untere Energie', 'energie', '-3,4 eV'), h: H, c: C0 },
  { lam: 'h*c/(Eo-Eu)', Eo: 'Eu+h*c/lam', Eu: 'Eo-h*c/lam' }, { kw: 'balmer franck hertz laser', tex: 'E_\\text{oben} - E_\\text{unten} = \\dfrac{h \\cdot c}{\\lambda}', meld: { ergebnis: 'Die obere Energie muss größer als die untere sein.' } });
f('potentialtopf', 'atommodell', 'Elektron im Potentialtopf', 'E = h^2/(8*m*L^2)*n^2', { E: P('E_n', 'Energie', 'energie', '1,505 eV'), h: H, m: ME, L: P('L', 'Breite des Topfs', 'laenge', '500 pm'), n: G('n', 'Quantenzahl', 'zahl', '1', { min: 1 }) },
  { E: 'h^2/(8*m*L^2)*n^2', L: 'h*n/sqrt(8*m*E)', n: 'L*sqrt(8*m*E)/h' }, { kw: 'orbital' });
f('grenzwellenlaenge', 'roentgen', 'Grenzwellenlänge der Röntgenröhre', 'lam = h*c/(e*U)', { lam: P('\\lambda_\\text{min}', 'Grenzwellenlänge', 'laenge', '41,3 pm'), h: H, c: C0, e: E, U: P('U', 'Anodenspannung', 'spannung', '30 kV') },
  { lam: 'h*c/(e*U)', U: 'h*c/(e*lam)' }, { ea: true, kw: 'duane hunt' });
f('moseley', 'roentgen', 'Moseleysches Gesetz (K-alpha)', 'f = R*c*(Z-1)^2*(1/1^2-1/2^2)', { f: P('f_{K_\\alpha}', 'Frequenz', 'frequenz', '1,94·10^6 THz'), R: K('R', 'Rydberg-Konstante', 'jemeter', '10973731,568 1/m'), c: C0, Z: G('Z', 'Ordnungszahl der Anode', 'zahl', '29', { min: 2 }) },
  { f: 'R*c*(Z-1)^2*(1/1^2-1/2^2)', Z: '1+sqrt(f/(R*c*(1/1^2-1/2^2)))' }, { ea: true, kw: 'charakteristisch' });
f('bragg', 'roentgen', 'Bragg-Bedingung', 'n*lam = 2*d*sin(a)', { n: G('n', 'Ordnung', 'zahl', '1', { min: 1 }), lam: lam('154 pm'), d: P('d', 'Netzebenenabstand', 'laenge', '282 pm'), a: W('\\vartheta', 'Glanzwinkel', '15,85 °') },
  { a: 'asin(n*lam/(2*d))', lam: '2*d*sin(a)/n', d: 'n*lam/(2*sin(a))', n: '2*d*sin(a)/lam' }, { ea: true, erst: 'a', sys: [{ lam: 'pm', d: 'pm' }], meld: { bogen: 'Diese Ordnung gibt es nicht: n·λ ist größer als 2d.' } });
info('galilei', 'relativitaet', 'Galilei-Transformation', "x' = x - v t \\qquad t' = t \\qquad u' = u - v", 'Gilt nur, wenn v klein gegen die Lichtgeschwindigkeit ist.', { ea: true });
const vc = N('v', 'Relativgeschwindigkeit', 'tempo', '150000 km/s', { lt: 299792458, anzeigeMax: 'c' });
f('lorentzfaktor', 'relativitaet', 'Lorentzfaktor', 'ga = 1/sqrt(1-v^2/c^2)', { ga: G('\\gamma', 'Lorentzfaktor', 'zahl', '1,155', { min: 1 }), v: vc, c: C0 },
  { ga: '1/sqrt(1-v^2/c^2)', v: 'c*sqrt(1-1/ga^2)' }, { ea: true, kw: 'gamma' });
f('zeitdilatation', 'relativitaet', 'Zeitdilatation', 'dt = dt0/sqrt(1-v^2/c^2)', { dt: P('\\Delta t', 'Zeit im bewegten Vergleich', 'zeit', '11,55 s'), dt0: P('\\Delta t_0', 'Eigenzeit', 'zeit', '10 s'), v: vc, c: C0 },
  { dt: 'dt0/sqrt(1-v^2/c^2)', dt0: 'dt*sqrt(1-v^2/c^2)', v: 'c*sqrt(1-dt0^2/dt^2)' }, { ea: true, kw: 'lichtuhr myonen', meld: { wurzel: 'Die bewegt gemessene Zeit ist immer mindestens so lang wie die Eigenzeit.' } });
f('laengenkontraktion', 'relativitaet', 'Längenkontraktion', 'l = l0*sqrt(1-v^2/c^2)', { l: P('l', 'Länge im bewegten Vergleich', 'laenge', '8,66 m'), l0: P('l_0', 'Eigenlänge', 'laenge', '10 m'), v: vc, c: C0 },
  { l: 'l0*sqrt(1-v^2/c^2)', l0: 'l/sqrt(1-v^2/c^2)', v: 'c*sqrt(1-l^2/l0^2)' }, { ea: true, meld: { wurzel: 'Bewegte Längen sind nie größer als die Eigenlänge.' } });
info('lorentz-trafo', 'relativitaet', 'Lorentz-Transformation', "x' = \\gamma (x - v t) \\qquad t' = \\gamma \\left(t - \\dfrac{v x}{c^2}\\right) \\qquad y' = y,\\; z' = z", 'Ersetzt die Galilei-Transformation. Für kleine v geht sie in diese über.', { ea: true });
f('dyn-masse', 'relativitaet', 'Relativistische Masse', 'm = ga*m0', { m: P('m', 'dynamische Masse', 'masse', '1,155 kg'), ga: G('\\gamma', 'Lorentzfaktor', 'zahl', '1,155', { min: 1 }), m0: P('m_0', 'Ruhemasse', 'masse', '1 kg') },
  { m: 'ga*m0', ga: 'm/m0', m0: 'm/ga' }, { ea: true });
f('rel-impuls', 'relativitaet', 'Relativistischer Impuls', 'p = ga*m0*v', { p: N('p', 'Impuls', 'impuls', '1,73·10^8 kg·m/s'), ga: G('\\gamma', 'Lorentzfaktor', 'zahl', '1,155', { min: 1 }), m0: P('m_0', 'Ruhemasse', 'masse', '1 kg'), v: N('v', 'Geschwindigkeit', 'tempo', '150000 km/s') },
  { p: 'ga*m0*v', m0: 'p/(ga*v)', v: 'p/(ga*m0)' }, { ea: true });
f('rel-ekin', 'relativitaet', 'Relativistische Bewegungsenergie', 'Ek = (ga-1)*m0*c^2', { Ek: N('E_\\text{kin}', 'Bewegungsenergie', 'energie', '79,2 keV'), ga: G('\\gamma', 'Lorentzfaktor', 'zahl', '1,155', { min: 1 }), m0: P('m_0', 'Ruhemasse', 'masse', '9,109·10^-31 kg'), c: C0 },
  { Ek: '(ga-1)*m0*c^2', ga: '1+Ek/(m0*c^2)', m0: 'Ek/((ga-1)*c^2)' }, { ea: true });
f('ruheenergie', 'relativitaet', 'Ruheenergie', 'E = m*c^2', { E: P('E_0', 'Ruheenergie', 'energie', '511 keV'), m: P('m_0', 'Ruhemasse', 'masse', '9,1093837139·10^-31 kg'), c: C0 },
  { E: 'm*c^2', m: 'E/c^2' }, { ea: true, kw: 'einstein emc2' });
