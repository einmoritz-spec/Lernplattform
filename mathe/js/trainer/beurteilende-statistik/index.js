// Trainer: σ-Umgebungen, Prognose- und Vertrauensintervalle (Qualifikationsphase)

import { wahl, dezTex } from '../gemeinsam.js';
import { zahlSchritt as Z, auswahlSchritt as A, folge, z } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Beurteilende Statistik';
export const stufen = ['leicht', 'mittel', 'schwer'];

const KONTEXT = [
  { was: 'Eine Partei hat bei der letzten Wahl', p: [0.2, 0.25, 0.3, 0.35], e: 'Wählerinnen und Wähler dieser Partei' },
  { was: 'Ein Hersteller gibt an, dass der Anteil defekter Bauteile', p: [0.05, 0.08, 0.1], e: 'defekte Bauteile' },
  { was: 'Laut Studie sind Linkshänder in der Bevölkerung mit einem Anteil', p: [0.1, 0.12, 0.15], e: 'Linkshänder' },
  { was: 'Ein Saatguthersteller verspricht eine Keimquote', p: [0.8, 0.85, 0.9], e: 'keimende Samen' },
];

export function neueAufgabe(stufe) {
  const k = wahl(KONTEXT), p = wahl(k.p), n = wahl([100, 200, 400, 500, 1000]);
  const mu = n * p, s = Math.sqrt(n * p * (1 - p)), c = stufe === 'leicht' ? 2 : 1.96;
  const lo = mu - c * s, hi = mu + c * s;
  const sch = [
    Z({ id: 'kenn', titel: 'Erwartungswert und σ', frage: `Die Anzahl \\(X\\) der ${k.e} in einer Stichprobe vom Umfang \\(n = ${n}\\) ist binomialverteilt. Berechne \\(\\mu\\) und \\(\\sigma\\) (zwei Nachkommastellen).`,
      felder: [{ label: '\\mu =', soll: mu }, { label: '\\sigma \\approx', soll: s }], tipps: ['\\(\\mu = n p\\), \\(\\sigma = \\sqrt{n p (1-p)}\\)'], loesung: `\\(\\mu = ${n} \\cdot ${z(p)} = ${z(mu)},\\ \\sigma = \\sqrt{${z(mu)} \\cdot ${z(1 - p)}} \\approx ${z(+s.toFixed(2))}\\)` }),
    Z({ id: 'prog', titel: `${c === 2 ? '2σ' : '95 %'}-Prognoseintervall`, frage: `Bestimme das Intervall \\([\\mu - ${c === 2 ? '2' : '1{,}96'}\\sigma;\\ \\mu + ${c === 2 ? '2' : '1{,}96'}\\sigma]\\) (zwei Nachkommastellen).`,
      felder: [{ label: '\\text{von}', soll: lo }, { label: '\\text{bis}', soll: hi }], tol: 0.02,
      tipps: [`\\(${z(mu)} \\pm ${c === 2 ? '2' : '1{,}96'} \\cdot ${z(+s.toFixed(2))}\\)`], loesung: `\\([${dezTex(lo, 2)};\\ ${dezTex(hi, 2)}]\\) – in etwa ${c === 2 ? '95,4' : '95'} % der Stichproben liegt \\(X\\) hier.` }),
  ];
  const abw = wahl([0.5, 1.2, 2.6, 3.2]) * (Math.random() < 0.5 ? -1 : 1);
  const xBeob = Math.max(1, Math.min(n - 1, Math.round(mu + abw * s)));
  const vertraeglich = xBeob >= lo && xBeob <= hi;
  if (stufe !== 'leicht') sch.push(A({ id: 'urteil', titel: 'Stichprobe beurteilen', frage: `In einer Stichprobe vom Umfang ${n} findet man ${xBeob} ${k.e}. Ist das mit \\(p = ${z(p)}\\) verträglich?`,
    optionen: [{ id: 'ja', text: 'ja, liegt im Prognoseintervall' }, { id: 'nein', text: 'nein, auffällige Abweichung' }], soll: vertraeglich ? 'ja' : 'nein',
    tipps: ['Liegt die beobachtete Anzahl im Prognoseintervall?'], loesung: `${xBeob} liegt ${vertraeglich ? 'im' : 'außerhalb des'} Intervall${vertraeglich ? '' : 's'} \\([${dezTex(lo, 1)};\\ ${dezTex(hi, 1)}]\\).` }));
  if (stufe === 'schwer') {
    const h = xBeob / n, r = 1.96 * Math.sqrt(h * (1 - h) / n);
    sch.push(Z({ id: 'vi', titel: '95 %-Vertrauensintervall', frage: `Schätze aus der Stichprobe (\\(h = \\frac{${xBeob}}{${n}}\\)) ein 95 %-Vertrauensintervall für \\(p\\) (Näherung \\(h \\pm 1{,}96\\sqrt{\\frac{h(1-h)}{n}}\\), vier Nachkommastellen).`,
      felder: [{ label: 'p_{\\text{u}} \\approx', soll: h - r }, { label: 'p_{\\text{o}} \\approx', soll: h + r }], tol: 0.0006,
      tipps: [`\\(h = ${dezTex(h, 4)}\\)`], loesung: `\\([${dezTex(h - r, 4)};\\ ${dezTex(h + r, 4)}]\\)` }));
  }
  const vert = Array.from({ length: n + 1 }, (_, x) => x).filter((x) => Math.abs(x - mu) <= 4 * s);
  const pmf = (x) => { let l = 0; for (let i = 1; i <= x; i++) l += Math.log(n - x + i) - Math.log(i); return Math.exp(l + x * Math.log(p) + (n - x) * Math.log(1 - p)); };
  return folge({ text: `${k.was} von ${z(p * 100)} %.`, schritte: sch,
    balken: { werte: vert.map(pmf), labels: vert.map(String), markiert: vert.map((x, i) => (x >= lo && x <= hi ? i : -1)).filter((i) => i >= 0) } });
}
