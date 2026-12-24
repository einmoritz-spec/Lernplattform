// Trainer: σ-Umgebungen, Prognose- und Vertrauensintervalle (Qualifikationsphase)
import { wahl, zufall } from '../gemeinsam.js';
import { bin } from '../binomial/index.js';
import { zahl, auswahlSchritt, folge, zt, gl, TOL_2, TOL_P } from '../binomial/hilfe.js';

export const titel = 'Beurteilende Statistik';
export const stufen = ['leicht', 'mittel', 'schwer'];
const prz = (p) => `${zt(p * 100, 1).replace('{,}', ',')} %`;

const KONTEXT = [
  { satz: (p) => `Eine Partei hatte bei der letzten Wahl ${p} der Stimmen.`, e: 'Wählerinnen und Wähler dieser Partei', p: [0.2, 0.25, 0.3, 0.35] },
  { satz: (p) => `Ein Hersteller gibt an, dass ${p} seiner Bauteile defekt sind.`, e: 'defekte Bauteile', p: [0.05, 0.08, 0.1] },
  { satz: (p) => `Etwa ${p} aller Menschen sind linkshändig.`, e: 'Linkshänder', p: [0.1] },
  { satz: (p) => `Ein Saatguthersteller verspricht eine Keimquote von ${p}.`, e: 'keimende Samen', p: [0.8, 0.85, 0.9] },
  { satz: (p) => `Erfahrungsgemäß erscheinen ${p} der gebuchten Gäste eines Kinos.`, e: 'erscheinende Gäste', p: [0.85, 0.9] },
];
// nur Stichproben mit σ > 3 (Laplace-Bedingung), sonst passt die Näherung nicht
function stichprobe() {
  for (;;) {
    const k = wahl(KONTEXT), p = wahl(k.p), n = wahl([100, 200, 400, 500, 1000]);
    if (n * p * (1 - p) > 9) return { k, p, n, mu: n * p, s: Math.sqrt(n * p * (1 - p)), text: k.satz(prz(p)) };
  }
}
const GLATT = [[100, 0.5], [400, 0.5], [100, 0.2], [400, 0.2], [625, 0.2], [900, 0.1], [144, 0.5], [225, 0.2], [400, 0.1], [2500, 0.2]];
function glatt() {
  const [n, p] = wahl(GLATT), k = wahl(KONTEXT.filter((x) => x.e !== 'Linkshänder'));
  return { k, p, n, mu: Math.round(n * p * 1e6) / 1e6, s: Math.round(Math.sqrt(n * p * (1 - p)) * 1e6) / 1e6, text: `Die Anzahl \\(X\\) ist binomialverteilt mit \\(n = ${n}\\) und \\(p = ${zt(p)}\\).` };
}

const sKenn = (S) => zahl({ id: 'kenn', titel: 'Erwartungswert und σ', frage: `Berechne \\(\\mu\\) und \\(\\sigma\\) für die Anzahl \\(X\\) in einer Stichprobe vom Umfang \\(n = ${S.n}\\) (zwei Nachkommastellen).`,
  felder: [{ label: '\\mu =', soll: S.mu }, { label: '\\sigma \\approx', soll: S.s }], tipps: ['\\(\\mu = n p\\) und \\(\\sigma = \\sqrt{n p (1-p)}\\)', `\\(\\mu = ${S.n} \\cdot ${zt(S.p)}\\), \\(\\sigma = \\sqrt{${S.n} \\cdot ${zt(S.p)} \\cdot ${zt(1 - S.p)}}\\)`],
  falsch: [[[S.mu, S.s * S.s], 'Das ist die Varianz. Zieh noch die Wurzel.'], [[S.mu, Math.sqrt(S.mu)], 'Unter der Wurzel fehlt der Faktor \\((1-p)\\).']],
  loesung: `\\(\\mu = ${zt(S.mu, 2)},\\quad \\sigma ${gl(S.s, 2)}\\)` });
const sProg = (S, c, id = 'prog') => {
  const lo = S.mu - c * S.s, hi = S.mu + c * S.s;
  const name = c === 2 ? '2σ' : `${c === 1.96 ? 95 : c === 2.58 ? 99 : 90} %`;
  return zahl({ id, titel: `${name}-Prognoseintervall`, frage: `Bestimme das Intervall \\([\\mu - ${zt(c)}\\sigma;\\ \\mu + ${zt(c)}\\sigma]\\) (zwei Nachkommastellen).`,
    felder: [{ label: '\\text{von}', soll: lo, auch: [S.mu - c * +S.s.toFixed(2)] }, { label: '\\text{bis}', soll: hi, auch: [S.mu + c * +S.s.toFixed(2)] }], tol: 0.011,
    falsch: [[[S.mu - S.s, S.mu + S.s], 'Das ist nur die 1σ-Umgebung.'], [[S.mu - c * S.s * S.s, S.mu + c * S.s * S.s], 'Hier gehört \\(\\sigma\\) hin, nicht die Varianz.']],
    tipps: [`Vom Erwartungswert \\(${zt(c)}\\) Standardabweichungen nach beiden Seiten.`, `\\(${zt(S.mu, 2)} \\pm ${zt(c)} \\cdot ${zt(S.s, 2)}\\)`],
    loesung: `\\([${zt(lo, 2)};\\ ${zt(hi, 2)}]\\)` });
};
// beobachtete Anzahl mit deutlichem Abstand zu den Grenzen
const beobachtet = (S, c) => {
  for (;;) {
    const x = Math.round(S.mu + wahl([0.5, 1.2, 1.5, 2.5, 3, 3.5]) * wahl([-1, 1]) * S.s);
    if (x > 0 && x < S.n && Math.abs(Math.abs(x - S.mu) - c * S.s) > 0.6) return x;
  }
};
const sUrteil = (S, x, c) => {
  const lo = S.mu - c * S.s, hi = S.mu + c * S.s, ok = x >= lo && x <= hi;
  return auswahlSchritt({ id: 'urteil', titel: 'Stichprobe beurteilen', frage: `Man findet \\(${x}\\) ${S.k.e} in der Stichprobe. Ist das mit \\(p = ${zt(S.p)}\\) verträglich?`,
    optionen: [{ id: 'ja', text: 'ja, der Wert liegt im Prognoseintervall' }, { id: 'nein', text: 'nein, die Abweichung ist auffällig' }], soll: ok ? 'ja' : 'nein',
    tipps: ['Liegt die beobachtete Anzahl im Intervall, kann Zufall die Abweichung erklären.', `Vergleiche \\(${x}\\) mit den Grenzen \\(${zt(lo, 1)}\\) und \\(${zt(hi, 1)}\\).`],
    loesung: `\\(${x}\\) liegt ${ok ? 'im' : 'außerhalb des'} Intervall${ok ? '' : 's'} \\([${zt(lo, 1)};\\ ${zt(hi, 1)}]\\).` });
};

// Säulendiagramm; das Intervall wird erst nach dem Lösen gefärbt
function mitSaeulen(S, c, schritte, sid, text = S.text) {
  const xs = Array.from({ length: S.n + 1 }, (_, x) => x).filter((x) => Math.abs(x - S.mu) <= 4 * S.s);
  const werte = xs.map((x) => logBin(S.n, S.p, x)), labels = xs.map(String);
  const a = folge({ text, schritte, balken: { werte, labels, markiert: [] } });
  const mark = xs.map((x, i) => (Math.abs(x - S.mu) <= c * S.s ? i : -1)).filter((i) => i >= 0);
  a.nachSchritt = (id) => (id === sid ? { balken: { werte, labels, markiert: mark } } : null);
  return a;
}
// Binomialwahrscheinlichkeit für große n über Logarithmen
function logBin(n, p, x) {
  if (n <= 60) return bin(n, p, x);
  let l = 0; for (let i = 1; i <= x; i++) l += Math.log(n - x + i) - Math.log(i);
  return Math.exp(l + x * Math.log(p) + (n - x) * Math.log(1 - p));
}

const ART = {
  prognose(stufe) {
    if (stufe === 'leicht') { const S = glatt(); return mitSaeulen(S, 2, [sKenn(S), sProg(S, 2)], 'prog'); }
    const S = stichprobe();
    if (stufe === 'mittel') { const c = wahl([1.96, 2.58, 1.64]); return mitSaeulen(S, c, [sKenn(S), sProg(S, c)], 'prog'); }
    // schwer: Prognoseintervall für den Anteil und nötiger Stichprobenumfang
    const c = wahl([1.96, 2.58]), se = Math.sqrt(S.p * (1 - S.p) / S.n), name = c === 1.96 ? 95 : 99;
    const d = wahl([0.01, 0.02, 0.03]), nMin = Math.ceil((c / d) ** 2 * S.p * (1 - S.p) - 1e-9);
    return folge({ text: `${S.text} Es wird eine Stichprobe vom Umfang \\(n = ${S.n}\\) gezogen.`, schritte: [
      zahl({ id: 'anteil', titel: 'Intervall für den Anteil', frage: `In welchem Intervall liegt der Anteil \\(h\\) in der Stichprobe mit etwa ${name} %? Nutze \\(p \\pm ${zt(c)} \\cdot \\sqrt{\\frac{p(1-p)}{n}}\\) (vier Nachkommastellen).`, felder: [{ label: '\\text{von}', soll: S.p - c * se }, { label: '\\text{bis}', soll: S.p + c * se }], tol: TOL_P, prozent: true, tipps: ['Gerechnet wird mit dem Anteil, nicht mit der Anzahl.', `\\(${zt(S.p)} \\pm ${zt(c)} \\cdot \\sqrt{\\frac{${zt(S.p)} \\cdot ${zt(1 - S.p)}}{${S.n}}}\\)`], falsch: [[[S.mu - c * S.s, S.mu + c * S.s], 'Das ist das Intervall für die Anzahl. Gefragt ist der Anteil.'], [[S.p - se, S.p + se], 'Der Faktor vor der Wurzel fehlt.']], loesung: `\\([${zt(S.p - c * se)};\\ ${zt(S.p + c * se)}]\\)` }),
      zahl({ id: 'nmin', titel: 'Nötiger Umfang', frage: `Wie groß muss \\(n\\) mindestens sein, damit das Intervall höchstens \\(\\pm ${zt(d)}\\) um \\(p\\) reicht?`, felder: [{ label: 'n =', soll: nMin }], tol: 0, tipps: [`\\(${zt(c)} \\cdot \\sqrt{\\frac{p(1-p)}{n}} \\le ${zt(d)}\\)`, `Nach \\(n\\) auflösen: \\(n \\ge \\left(\\frac{${zt(c)}}{${zt(d)}}\\right)^2 \\cdot ${zt(S.p)} \\cdot ${zt(1 - S.p)}\\), dann aufrunden.`], falsch: [[nMin - 1, 'Aufrunden: Sonst ist das Intervall noch etwas zu breit.']], loesung: `\\(n \\ge ${zt((c / d) ** 2 * S.p * (1 - S.p), 1)}\\), also \\(n = ${zt(nMin, 0)}\\)` }),
    ] });
  },

  beurteilen(stufe) {
    const S = stichprobe();
    if (stufe === 'leicht') {
      const x = beobachtet(S, 1.96), abw = Math.abs(x - S.mu) / S.s;
      return mitSaeulen(S, 1.96, [
        zahl({ id: 'abw', titel: 'Abstand in σ', frage: `Man findet \\(${x}\\) ${S.k.e}. Um wie viele Standardabweichungen weicht das vom Erwartungswert ab (zwei Nachkommastellen)?`, felder: [{ label: '\\frac{|X - \\mu|}{\\sigma} \\approx', soll: abw, auch: [Math.abs(x - S.mu) / +S.s.toFixed(2)] }], tol: 0.011, tipps: ['Erst der Abstand zu \\(\\mu\\), dann durch \\(\\sigma\\) teilen.', `\\(\\frac{|${x} - ${zt(S.mu, 2)}|}{${zt(S.s, 2)}}\\)`], falsch: [[Math.abs(x - S.mu), 'Das ist der Abstand. Teile noch durch \\(\\sigma\\).']], loesung: `\\(\\frac{${zt(Math.abs(x - S.mu), 2)}}{${zt(S.s, 2)}} ${gl(abw, 2)}\\)` }),
        sUrteil(S, x, 1.96),
      ], 'urteil', `${S.text} In einer Stichprobe mit \\(n = ${S.n}\\) ist \\(\\mu = ${zt(S.mu, 2)}\\) und \\(\\sigma \\approx ${zt(S.s, 2)}\\). Als verträglich gilt ein Abstand von höchstens \\(1{,}96\\sigma\\).`);
    }
    if (stufe === 'mittel') { const x = beobachtet(S, 1.96); return mitSaeulen(S, 1.96, [sKenn(S), sProg(S, 1.96), sUrteil(S, x, 1.96)], 'prog'); }
    let x, abw;
    do { x = Math.round(S.mu + wahl([1, 1.5, 2.25, 2.4, 3, 3.5]) * wahl([-1, 1]) * S.s); abw = Math.abs(x - S.mu) / S.s; } while (x <= 0 || x >= S.n || Math.abs(abw - 1.96) < 0.1 || Math.abs(abw - 2.58) < 0.1);
    const soll = abw <= 1.96 ? 'a' : abw <= 2.58 ? 'b' : 'c';
    return mitSaeulen(S, 1.96, [sProg(S, 1.96, 'p95'), sProg(S, 2.58, 'p99'),
      auswahlSchritt({ id: 'stufe', titel: 'Wie auffällig?', frage: `Man findet \\(${x}\\) ${S.k.e}. Wie ist das zu bewerten?`, optionen: [{ id: 'a', text: 'verträglich (im 95 %-Intervall)' }, { id: 'b', text: 'auffällig (außerhalb 95 %, aber im 99 %-Intervall)' }, { id: 'c', text: 'sehr auffällig (außerhalb 99 %)' }], soll, tipps: ['Prüfe zuerst das engere, dann das weitere Intervall.', `Vergleiche \\(${x}\\) mit den Grenzen aus beiden Teilen.`], loesung: `Der Abstand ist \\(${zt(abw, 2)}\\sigma\\).` }),
    ], 'p95', `${S.text} In einer Stichprobe mit \\(n = ${S.n}\\) ist \\(\\mu = ${zt(S.mu, 2)}\\) und \\(\\sigma \\approx ${zt(S.s, 2)}\\).`);
  },

  vertrauen(stufe) {
    const o = wahl([
      { satz: (x, n) => `Von ${n} zufällig befragten Personen nutzen ${x} täglich das Fahrrad.`, was: 'den Anteil der täglichen Radfahrenden' },
      { satz: (x, n) => `In einer Stichprobe von ${n} Glühbirnen waren ${x} nach einem Dauertest noch heil.`, was: 'den Anteil haltbarer Glühbirnen' },
      { satz: (x, n) => `Von ${n} zufällig ausgewählten Jugendlichen haben ${x} schon einmal ein Instrument gelernt.`, was: 'den Anteil aller Jugendlichen mit Instrumentalunterricht' },
    ]);
    const n = wahl([100, 200, 400, 500, 1000]), x = Math.round(n * wahl([0.15, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8])) + zufall(-4, 4);
    const h = x / n, se = Math.sqrt(h * (1 - h) / n);
    const text = `${o.satz(x, n)} Gesucht ist ein Vertrauensintervall für ${o.was}, berechnet mit der Näherung \\(h \\pm c \\cdot \\sqrt{\\frac{h(1-h)}{n}}\\).`;
    const sVI = (c) => {
      const name = c === 1.96 ? 95 : c === 2.58 ? 99 : 90;
      return zahl({ id: 'vi', titel: `${name} %-Vertrauensintervall`, frage: `Bestimme das ${name} %-Vertrauensintervall für \\(p\\) mit \\(c = ${zt(c)}\\) (vier Nachkommastellen).`, felder: [{ label: 'p_{\\text{u}} \\approx', soll: h - c * se }, { label: 'p_{\\text{o}} \\approx', soll: h + c * se }], tol: TOL_P, prozent: true,
        falsch: [[[h - se, h + se], 'Der Faktor \\(c\\) fehlt.'], [[h - c * Math.sqrt(h * (1 - h)), h + c * Math.sqrt(h * (1 - h))], 'Unter der Wurzel fehlt die Division durch \\(n\\).'], [[h - c * h * (1 - h) / n, h + c * h * (1 - h) / n], 'Die Wurzel fehlt.']],
        tipps: [`Verwende den Stichprobenanteil \\(h = \\frac{${x}}{${n}}\\).`, `\\(${zt(h)} \\pm ${zt(c)} \\cdot \\sqrt{\\frac{${zt(h)} \\cdot ${zt(1 - h)}}{${n}}}\\)`], loesung: `\\([${zt(h - c * se)};\\ ${zt(h + c * se)}]\\)` });
    };
    const sH = zahl({ id: 'h', titel: 'Stichprobenanteil', frage: 'Berechne die relative Häufigkeit \\(h\\) (vier Nachkommastellen, falls nötig).', felder: [{ label: 'h =', soll: h }], tol: TOL_P, prozent: true, tipps: ['Anzahl geteilt durch Stichprobenumfang.', `\\(\\frac{${x}}{${n}}\\)`], loesung: `\\(h = \\frac{${x}}{${n}} ${gl(h)}\\)` });
    if (stufe === 'leicht') return folge({ text, schritte: [sH, sVI(1.96)] });
    if (stufe === 'mittel') {
      const c = wahl([1.96, 2.58, 1.64]);
      let p0, ok;
      do { p0 = Math.round((h + wahl([-3.5, -1, -0.5, 0.5, 1, 3.5]) * se) * 100) / 100; ok = Math.abs(p0 - h) <= c * se; } while (Math.abs(Math.abs(p0 - h) - c * se) < 0.002 || p0 <= 0 || p0 >= 1);
      return folge({ text, schritte: [sVI(c), auswahlSchritt({ id: 'deuten', titel: 'Deuten', frage: `Passt die Vermutung \\(p = ${zt(p0)}\\) zu diesem Ergebnis?`, optionen: [{ id: 'ja', text: 'ja, sie liegt im Vertrauensintervall' }, { id: 'nein', text: 'nein, sie liegt außerhalb' }], soll: ok ? 'ja' : 'nein', tipps: ['Alle Werte im Intervall sind mit der Stichprobe verträglich.', 'Vergleiche den Wert mit beiden Grenzen.'], loesung: `\\(${zt(p0)}\\) liegt ${ok ? 'im' : 'außerhalb des'} Intervall${ok ? '' : 's'}.` })] });
    }
    const d = wahl([0.01, 0.02, 0.025, 0.03]), nMin = Math.ceil((1.96 / d) ** 2 * h * (1 - h) - 1e-9), nSchlecht = Math.ceil((1.96 / d) ** 2 * 0.25 - 1e-9);
    return folge({ text, schritte: [sVI(1.96),
      zahl({ id: 'nplan', titel: 'Genauere Schätzung', frage: `Das 95 %-Intervall soll nur noch \\(\\pm ${zt(d)}\\) um \\(h\\) reichen. Wie groß muss \\(n\\) mindestens sein, wenn \\(h\\) ungefähr so bleibt (rechne mit \\(h = \\frac{${x}}{${n}}\\))?`, felder: [{ label: 'n =', soll: nMin }], tol: 0, tipps: [`\\(1{,}96 \\cdot \\sqrt{\\frac{h(1-h)}{n}} \\le ${zt(d)}\\)`, `\\(n \\ge \\left(\\frac{1{,}96}{${zt(d)}}\\right)^2 \\cdot h(1-h)\\), dann aufrunden.`], falsch: [[nMin - 1, 'Aufrunden.'], [nSchlecht, 'Das ist die Abschätzung für \\(h = 0{,}5\\). Nutze den bekannten Anteil.']], loesung: `\\(n \\ge ${zt((1.96 / d) ** 2 * h * (1 - h), 1)}\\), also \\(n = ${zt(nMin, 0)}\\)` }),
    ] });
  },
};

export const arten = [
  { id: 'prognose', titel: 'Erwartungswert und Prognoseintervall' },
  { id: 'beurteilen', titel: 'Stichprobe beurteilen' },
  { id: 'vertrauen', titel: 'Vertrauensintervall' },
];
export function neueAufgabe(stufe, art) {
  return (ART[art] || ART[wahl(Object.keys(ART))])(stufe);
}
