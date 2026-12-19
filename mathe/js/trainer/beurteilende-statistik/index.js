// Trainer: σ-Umgebungen, Prognose- und Vertrauensintervalle (Qualifikationsphase)

import { wahl, dezTex, artZweig } from '../gemeinsam.js';
import { zahlSchritt as Z, auswahlSchritt as A, folge, z } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Beurteilende Statistik';
export const stufen = ['leicht', 'mittel', 'schwer'];

const KONTEXT = [
  { was: 'Eine Partei hat bei der letzten Wahl', p: [0.2, 0.25, 0.3, 0.35], e: 'Wählerinnen und Wähler dieser Partei' },
  { was: 'Ein Hersteller gibt an, dass der Anteil defekter Bauteile', p: [0.05, 0.08, 0.1], e: 'defekte Bauteile' },
  { was: 'Laut Studie sind Linkshänder in der Bevölkerung mit einem Anteil', p: [0.1, 0.12, 0.15], e: 'Linkshänder' },
  { was: 'Ein Saatguthersteller verspricht eine Keimquote', p: [0.8, 0.85, 0.9], e: 'keimende Samen' },
];

// typische Fehlwerte, die der richtigen Lösung nicht entsprechen dürfen
const ohne = (soll, liste, tol = 0.05) => liste.filter((f) => f.werte.some((v, i) => Math.abs(v - soll[i]) > tol));

function neueAufgabeStufe(stufe) {
  const k = wahl(KONTEXT), p = wahl(k.p), n = wahl([100, 200, 400, 500, 1000]);
  const mu = n * p, s = Math.sqrt(n * p * (1 - p)), c = stufe === 'leicht' ? 2 : 1.96;
  const lo = mu - c * s, hi = mu + c * s;
  const sch = [
    Z({ id: 'kenn', titel: 'Erwartungswert und σ', frage: `Die Anzahl \\(X\\) der ${k.e} in einer Stichprobe vom Umfang \\(n = ${n}\\) ist binomialverteilt. Berechne \\(\\mu\\) und \\(\\sigma\\) (zwei Nachkommastellen).`,
      felder: [{ label: '\\mu =', soll: mu }, { label: '\\sigma \\approx', soll: s }], tipps: ['\\(\\mu = n p\\), \\(\\sigma = \\sqrt{n p (1-p)}\\)', `\\(\\mu = ${n} \\cdot ${z(p)}\\); \\(\\sigma = \\sqrt{${n} \\cdot ${z(p)} \\cdot ${z(1 - p)}}\\)`],
      falsch: ohne([mu, s], [{ werte: [mu, s * s], hinweis: 'Das ist die Varianz \\(\\sigma^2\\) – noch die Wurzel ziehen.' }, { werte: [mu, Math.sqrt(mu)], hinweis: 'Es fehlt der Faktor \\((1-p)\\) unter der Wurzel: \\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\).' }, { werte: [n * (1 - p), s], hinweis: 'Das ist \\(n \\cdot (1-p)\\), die Erwartung für das Gegenteil. \\(\\mu = n \\cdot p\\).' }, { werte: [p, Math.sqrt(p * (1 - p))], hinweis: 'Das sind Werte für den Anteil. Für die Anzahl \\(X\\) gilt \\(\\mu = n \\cdot p\\) und \\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\).' }, { werte: [mu, mu], hinweis: '\\(\\sigma\\) ist nicht \\(\\mu\\): \\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\).' }]), loesung: `\\(\\mu = ${n} \\cdot ${z(p)} = ${z(mu)},\\ \\sigma = \\sqrt{${z(mu)} \\cdot ${z(1 - p)}} \\approx ${z(+s.toFixed(2))}\\)` }),
    Z({ id: 'prog', titel: `${c === 2 ? '2σ' : '95 %'}-Prognoseintervall`, frage: `Bestimme das Intervall \\([\\mu - ${c === 2 ? '2' : '1{,}96'}\\sigma;\\ \\mu + ${c === 2 ? '2' : '1{,}96'}\\sigma]\\) (zwei Nachkommastellen).`,
      felder: [{ label: '\\text{von}', soll: lo }, { label: '\\text{bis}', soll: hi }], tol: 0.02,
      falsch: ohne([lo, hi], [{ werte: [mu - s, mu + s], hinweis: 'Das ist die 1σ-Umgebung (nur etwa 68 %). Für das Prognoseintervall wird \\(\\sigma\\) mit dem Faktor multipliziert.' }, { werte: [mu - (c === 2 ? 1.96 : 2) * s, mu + (c === 2 ? 1.96 : 2) * s], hinweis: c === 2 ? 'Hier ist mit 2σ gerechnet (nicht 1,96σ).' : 'Für 95 % gilt genau der Faktor 1,96 (nicht 2).' }, { werte: [p - c * Math.sqrt(p * (1 - p) / n), p + c * Math.sqrt(p * (1 - p) / n)], hinweis: 'Das ist das Intervall für den Anteil. Gefragt ist die Anzahl \\(X\\): \\(\\mu \\pm c \\cdot \\sigma\\).' }, { werte: [mu - c * s * s, mu + c * s * s], hinweis: 'Es wird \\(\\sigma\\) benutzt, nicht die Varianz \\(\\sigma^2\\).' }], 0.03),
      tipps: [`Prognoseintervall: \\([\\mu - c \\cdot \\sigma;\\ \\mu + c \\cdot \\sigma]\\) mit \\(c = ${c === 2 ? '2' : '1{,}96'}\\) für etwa 95 %.`, `\\(${z(mu)} \\pm ${c === 2 ? '2' : '1{,}96'} \\cdot ${z(+s.toFixed(2))}\\)`], loesung: `\\([${dezTex(lo, 2)};\\ ${dezTex(hi, 2)}]\\) – in etwa ${c === 2 ? '95,4' : '95'} % der Stichproben liegt \\(X\\) hier.` }),
  ];
  const abw = wahl([0.5, 1.2, 2.6, 3.2]) * (Math.random() < 0.5 ? -1 : 1);
  const xBeob = Math.max(1, Math.min(n - 1, Math.round(mu + abw * s)));
  const vertraeglich = xBeob >= lo && xBeob <= hi;
  if (stufe !== 'leicht') sch.push(A({ id: 'urteil', titel: 'Stichprobe beurteilen', frage: `In einer Stichprobe vom Umfang ${n} findet man ${xBeob} ${k.e}. Ist das mit \\(p = ${z(p)}\\) verträglich?`,
    optionen: [{ id: 'ja', text: 'ja, liegt im Prognoseintervall' }, { id: 'nein', text: 'nein, auffällige Abweichung' }], soll: vertraeglich ? 'ja' : 'nein',
    hinweise: vertraeglich ? { nein: `${xBeob} liegt im Prognoseintervall \\([${dezTex(lo, 1)};\\ ${dezTex(hi, 1)}]\\). Solche Abweichungen kommen durch Zufall vor – sie sind nicht auffällig.` } : { ja: `${xBeob} liegt außerhalb des Prognoseintervalls \\([${dezTex(lo, 1)};\\ ${dezTex(hi, 1)}]\\). Bei \\(p = ${z(p)}\\) wäre das sehr unwahrscheinlich – auffällig.` },
    tipps: ['Liegt die beobachtete Anzahl im Prognoseintervall? Dann ist die Abweichung durch Zufall erklärbar.', `Vergleiche \\(${xBeob}\\) mit den Grenzen \\(${dezTex(lo, 1)}\\) und \\(${dezTex(hi, 1)}\\) des Prognoseintervalls.`], loesung: `${xBeob} liegt ${vertraeglich ? 'im' : 'außerhalb des'} Intervall${vertraeglich ? '' : 's'} \\([${dezTex(lo, 1)};\\ ${dezTex(hi, 1)}]\\).` }));
  if (stufe === 'schwer') {
    const h = xBeob / n, r = 1.96 * Math.sqrt(h * (1 - h) / n);
    sch.push(Z({ id: 'vi', titel: '95 %-Vertrauensintervall', frage: `Schätze aus der Stichprobe (\\(h = \\frac{${xBeob}}{${n}}\\)) ein 95 %-Vertrauensintervall für \\(p\\) (Näherung \\(h \\pm 1{,}96\\sqrt{\\frac{h(1-h)}{n}}\\), vier Nachkommastellen).`,
      felder: [{ label: 'p_{\\text{u}} \\approx', soll: h - r }, { label: 'p_{\\text{o}} \\approx', soll: h + r }], tol: 0.0006,
      falsch: ohne([h - r, h + r], [{ werte: [h - r / 1.96, h + r / 1.96], hinweis: 'Der Faktor 1,96 fehlt.' }, ...(Math.abs(h - p) > 0.003 ? [{ werte: [h - 1.96 * Math.sqrt(p * (1 - p) / n), h + 1.96 * Math.sqrt(p * (1 - p) / n)], hinweis: 'Beim Vertrauensintervall wird mit dem Stichprobenanteil \\(h\\) gerechnet – \\(p\\) ist ja unbekannt.' }, { werte: [p - 1.96 * Math.sqrt(p * (1 - p) / n), p + 1.96 * Math.sqrt(p * (1 - p) / n)], hinweis: 'Das ist das Prognoseintervall für Anteile um \\(p\\). Das Vertrauensintervall wird um \\(h\\) gebildet.' }] : []), { werte: [h - 1.96 * Math.sqrt(h * (1 - h)), h + 1.96 * Math.sqrt(h * (1 - h))], hinweis: 'Unter der Wurzel fehlt die Division durch \\(n\\).' }, { werte: [h - 1.96 * h * (1 - h) / n, h + 1.96 * h * (1 - h) / n], hinweis: 'Die Wurzel fehlt: \\(1{,}96 \\cdot \\sqrt{\\frac{h(1-h)}{n}}\\).' }], 0.0006),
      tipps: ['Vertrauensintervall: \\(h \\pm 1{,}96 \\cdot \\sqrt{\\frac{h(1-h)}{n}}\\) – dabei ist \\(h\\) der Anteil in der Stichprobe.', `\\(h = \\frac{${xBeob}}{${n}} = ${dezTex(h, 4)}\\); setze \\(h\\) und \\(n = ${n}\\) in die Formel ein.`], loesung: `\\([${dezTex(h - r, 4)};\\ ${dezTex(h + r, 4)}]\\)` }));
  }
  const vert = Array.from({ length: n + 1 }, (_, x) => x).filter((x) => Math.abs(x - mu) <= 4 * s);
  const pmf = (x) => { let l = 0; for (let i = 1; i <= x; i++) l += Math.log(n - x + i) - Math.log(i); return Math.exp(l + x * Math.log(p) + (n - x) * Math.log(1 - p)); };
  return folge({ text: `${k.was} von ${z(p * 100)} %.`, schritte: sch,
    balken: { werte: vert.map(pmf), labels: vert.map(String), markiert: vert.map((x, i) => (x >= lo && x <= hi ? i : -1)).filter((i) => i >= 0) } });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'prognose', titel: 'Erwartungswert und 2σ-Prognoseintervall' },
  { id: 'beurteilen', titel: 'Stichprobe beurteilen' },
  { id: 'vertrauen', titel: 'Vertrauensintervall' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { prognose: 'leicht', beurteilen: 'mittel', vertrauen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
