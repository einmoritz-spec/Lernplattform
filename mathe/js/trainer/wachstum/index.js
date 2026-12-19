// Trainer: Exponentielles Wachstum und exponentielle Abnahme

import { wahl, zufall, zahlGleich, zahlWert, termGleich, dezTex } from '../gemeinsam.js';

export const titel = 'Wachstum';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { art: '+', text: (a, p) => `In einer Nährlösung leben zu Beginn ${a} Bakterien. Ihre Anzahl wächst pro Stunde um ${p} %.`, a: [200, 500, 800, 1000, 1500, 2000], p: [10, 15, 20, 25, 30, 40], einheit: ['Stunde', 'Stunden'], groesse: 'Bakterien', rund: 0 },
  { art: '+', text: (a, p) => `Auf ein Sparkonto werden ${a} € eingezahlt. Das Guthaben wird jährlich mit ${dezText(p)} % verzinst.`, a: [1000, 2000, 2500, 5000, 8000, 10000], p: [1.5, 2, 2.5, 3, 4, 5], einheit: ['Jahr', 'Jahren'], groesse: '€', rund: 2 },
  { art: '+', text: (a, p) => `Eine Stadt hat ${a} Einwohner. Die Einwohnerzahl wächst jährlich um ${dezText(p)} %.`, a: [12000, 25000, 40000, 80000], p: [1, 1.5, 2, 3], einheit: ['Jahr', 'Jahren'], groesse: 'Einwohner', rund: 0 },
  { art: '+', text: (a, p) => `Ein Video hat am ersten Tag ${a} Aufrufe. Die Aufrufe pro Tag steigen täglich um ${p} %.`, a: [300, 500, 1200, 2000], p: [20, 25, 30, 50], einheit: ['Tag', 'Tagen'], groesse: 'Aufrufe', rund: 0 },
  { art: '-', text: (a, p) => `Ein Patient nimmt ${a} mg eines Medikaments ein. Pro Stunde baut der Körper ${p} % des noch vorhandenen Wirkstoffs ab.`, a: [100, 200, 400, 500, 800], p: [10, 15, 20, 25, 30], einheit: ['Stunde', 'Stunden'], groesse: 'mg', rund: 2 },
  { art: '-', text: (a, p) => `Ein Auto kostet neu ${a} €. Sein Wert sinkt jedes Jahr um ${p} %.`, a: [15000, 20000, 28000, 36000], p: [10, 12, 15, 20], einheit: ['Jahr', 'Jahren'], groesse: '€', rund: 2 },
  { art: '-', text: (a, p) => `Ein Teich ist mit ${a} m² Algen bedeckt. Nach einer Behandlung nimmt die Fläche täglich um ${p} % ab.`, a: [120, 200, 300, 450], p: [8, 10, 15, 20], einheit: ['Tag', 'Tagen'], groesse: 'm²', rund: 2 },
];

function dezText(v) { return String(v).replace('.', ','); }
const zahlTex = (v, n = 2) => dezTex(v, n);

export const arten = [
  { id: 'wert', titel: 'Funktionsterm und Wert' },
  { id: 'zeit', titel: 'Zeit berechnen (Logarithmus)' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['wert', 'zeit']);
  const sz = wahl(SZENEN);
  const a = wahl(sz.a), p = wahl(sz.p);
  const b = +(sz.art === '+' ? 1 + p / 100 : 1 - p / 100).toFixed(4);
  const t1 = zufall(2, stufe === 'leicht' ? 5 : 10);
  const wert = a * b ** t1;
  const ziel = sz.art === '+' ? wahl([2, 3, 5]) * a : wahl([0.5, 0.25, 0.1]) * a;
  const tZiel = Math.log(ziel / a) / Math.log(b);
  const zielText = sz.art === '+' ? (ziel === 2 * a ? 'verdoppelt' : `auf ${ziel.toLocaleString('de-DE')} ${sz.groesse} gestiegen`) : (ziel === 0.5 * a ? 'halbiert' : `auf ${ziel.toLocaleString('de-DE')} ${sz.groesse} gesunken`);
  const [ein, mehr] = sz.einheit;
  const aufgaben = [];

  const S = {
    a: () => ({
      id: 'a', titel: 'Startwert',
      frage: 'Wie groß ist der Anfangswert \\(a\\) (zum Zeitpunkt \\(t = 0\\))?',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }] },
      pruefe: (w) => (zahlGleich(w.a, a) ? { ok: true } : { ok: false, hinweis: 'Der Wert zu Beginn steht im Text.' }),
      tipps: ['„Zu Beginn“ bedeutet \\(t = 0\\).', 'Es ist die erste Zahl im Text – noch ohne Prozente.'],
      loesung: `\\(a = ${a}\\)`, loesungWert: true, zusammenfassung: () => `\\(a = ${a}\\)`,
    }),
    b: () => ({
      id: 'b', titel: 'Wachstumsfaktor',
      frage: `Mit welchem Faktor \\(b\\) wird der Bestand pro ${ein} multipliziert?`,
      eingabe: { art: 'felder', felder: [{ name: 'b', label: 'b =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.b, b)) return { ok: true };
        const v = zahlWert(w.b);
        if (Math.abs(v - p) < 1e-9) return { ok: false, hinweis: `${dezText(p)} % sind \\(${zahlTex(p / 100, 4)}\\) – und das kommt zu den 100 % ${sz.art === '+' ? 'dazu' : 'weg'}.` };
        if (Math.abs(v - p / 100) < 1e-9) return { ok: false, hinweis: `Der Bestand bleibt ja erhalten (100 %) – ${sz.art === '+' ? 'plus' : 'minus'} ${dezText(p)} %.` };
        if (Math.abs(v - (2 - b)) < 1e-9) return { ok: false, hinweis: sz.art === '+' ? 'Es wird mehr – der Faktor ist größer als 1.' : 'Es wird weniger – der Faktor ist kleiner als 1.' };
        return { ok: false, hinweis: `\\(b = 1 ${sz.art === '+' ? '+' : '-'} \\frac{p}{100}\\)` };
      },
      tipps: [`${sz.art === '+' ? 'Zunahme' : 'Abnahme'} um ${dezText(p)} % heißt: Es bleiben \\(100\\,\\% ${sz.art} ${dezText(p)}\\,\\%\\).`, `\\(b = 1 ${sz.art} ${zahlTex(p / 100, 4)}\\)`],
      loesung: `\\(b = ${zahlTex(b, 4)}\\)`, loesungWert: true, zusammenfassung: () => `\\(b = ${zahlTex(b, 4)}\\)`,
    }),
    term: () => ({
      id: 'term', titel: 'Funktionsterm',
      frage: `Gib die Funktion \\(f(t)\\) an (\\(t\\) in ${mehr}).`,
      eingabe: { art: 'felder', felder: [{ name: 't', label: 'f(t) =', breit: true, platzhalter: 'Term mit t' }] },
      pruefe: (w) => {
        const t = w.t.replace(/x/g, 't');
        if (termGleich(t, `${a}*${b}^t`, ['t'])) return { ok: true };
        if (termGleich(t, `${a}*${b}*t`, ['t']) || termGleich(t, `${a}+${a * (b - 1)}*t`, ['t'])) return { ok: false, hinweis: 'Das wäre lineares Wachstum. Bei exponentiellem Wachstum steht \\(t\\) im Exponenten.' };
        if (termGleich(t, `${b}^t`, ['t'])) return { ok: false, hinweis: `Der Startwert fehlt: Vorne steht \\(a = ${a}\\) als Faktor.` };
        if (termGleich(t, `${a}*t^${b}`, ['t'])) return { ok: false, hinweis: '\\(t\\) gehört in den Exponenten, \\(b\\) ist die Basis: \\(a \\cdot b^t\\).' };
        if (termGleich(t, `${a}*${1 + p}^t`, ['t']) || termGleich(t, `${a}*${p}^t`, ['t']) || termGleich(t, `${a}*${p / 100}^t`, ['t'])) return { ok: false, hinweis: `Als Basis steht der Wachstumsfaktor \\(b = ${zahlTex(b, 4)}\\), nicht die Prozentzahl.` };
        return { ok: false, hinweis: 'Form: \\(f(t) = a \\cdot b^t\\)' };
      },
      tipps: ['\\(f(t) = a \\cdot b^t\\)', `Setze \\(a = ${a}\\) und \\(b = ${zahlTex(b, 4)}\\) ein.`],
      loesung: `\\(f(t) = ${a} \\cdot ${zahlTex(b, 4)}^t\\)`, loesungWert: true, zusammenfassung: () => `\\(f(t) = ${a} \\cdot ${zahlTex(b, 4)}^t\\)`,
    }),
    wert: () => ({
      id: 'wert', titel: `Wert nach ${t1} ${mehr}`,
      frage: `Berechne den Bestand nach ${t1} ${mehr} (gerundet auf ${sz.rund ? '2 Nachkommastellen' : 'ganze Zahlen'}).`,
      eingabe: { art: 'felder', felder: [{ name: 'w', label: `f(${t1}) \\approx` }] },
      pruefe: (w) => {
        const v = zahlWert(w.w);
        if (Math.abs(v - wert) <= Math.max(0.51 * 10 ** -sz.rund, wert * 0.001)) return { ok: true };
        if (Math.abs(v - a * b * t1) < wert * 0.01) return { ok: false, hinweis: `Nicht mal ${t1}, sondern „hoch ${t1}“.` };
        if (Math.abs(v - a * b ** (t1 - 1)) < wert * 0.002) return { ok: false, hinweis: 'Ein Schritt zu wenig – setze genau \\(t = ' + t1 + '\\) ein.' };
        if (Math.abs(v - (a * b) ** t1) < Math.abs((a * b) ** t1) * 0.002) return { ok: false, hinweis: `Erst \\(${zahlTex(b, 4)}^{${t1}}\\) ausrechnen, dann mal ${a} – nicht \\((${a} \\cdot ${zahlTex(b, 4)})^{${t1}}\\).` };
        if (Math.abs(v - a * (1 + (sz.art === '+' ? 1 : -1) * p / 100 * t1)) < wert * 0.002) return { ok: false, hinweis: `Die ${dezText(p)} % beziehen sich jedes Mal auf den neuen Bestand – das ist kein lineares Wachstum.` };
        return { ok: false, hinweis: `Setze \\(t = ${t1}\\) in \\(f(t)\\) ein.` };
      },
      tipps: [`\\(f(${t1}) = ${a} \\cdot ${zahlTex(b, 4)}^{${t1}}\\)`, `Erst \\(${zahlTex(b, 4)}^{${t1}}\\) mit dem Taschenrechner, dann mal ${a}. Runde erst ganz am Ende.`],
      loesung: `\\(f(${t1}) \\approx ${zahlTex(wert, sz.rund)}\\)`, loesungWert: true, zusammenfassung: () => `\\(f(${t1}) \\approx ${zahlTex(wert, sz.rund)}\\)`,
    }),
    zeit: () => ({
      id: 'zeit', titel: 'Zeit berechnen',
      frage: `Nach wie vielen ${mehr} hat sich der Bestand ${zielText}? (auf 2 Nachkommastellen)`,
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't \\approx' }] },
      pruefe: (w) => {
        const v = zahlWert(w.t);
        if (Math.abs(v - tZiel) <= 0.011) return { ok: true };
        if (Math.abs(v - Math.ceil(tZiel)) < 1e-9 || Math.abs(v - Math.floor(tZiel)) < 1e-9) return { ok: false, hinweis: 'Nicht runden auf ganze Zahlen – auf 2 Nachkommastellen.' };
        if (Math.abs(v - (ziel / a) / b) < 0.05 || Math.abs(v - Math.log(ziel) / Math.log(b)) < 0.05) return { ok: false, hinweis: 'Erst durch \\(a\\) teilen, dann logarithmieren.' };
        return { ok: false, hinweis: 'Löse \\(a \\cdot b^t = \\text{Ziel}\\) mit dem Logarithmus.' };
      },
      tipps: [`\\(${a} \\cdot ${zahlTex(b, 4)}^t = ${ziel}\\;\\Rightarrow\\; ${zahlTex(b, 4)}^t = ${zahlTex(ziel / a, 4)}\\)`, `\\(t = \\frac{\\ln(${zahlTex(ziel / a, 4)})}{\\ln(${zahlTex(b, 4)})}\\)`],
      loesung: `\\(t = \\frac{\\ln(${zahlTex(ziel / a, 4)})}{\\ln(${zahlTex(b, 4)})} \\approx ${zahlTex(tZiel, 2)}\\) ${mehr}`, loesungWert: true,
      zusammenfassung: () => `\\(t \\approx ${zahlTex(tZiel, 2)}\\) ${mehr}`,
    }),
  };
  const reihe = art === 'wert' ? ['a', 'b', 'term', 'wert'] : art === 'zeit' ? ['a', 'b', 'term', 'zeit'] : stufe === 'leicht' ? ['a', 'b', 'term', 'wert'] : ['a', 'b', 'term', 'wert', 'zeit'];
  return {
    text: sz.text(a.toLocaleString('de-DE'), p),
    tex: null,
    grafik: null,
    werte: { a, b, t1, wert, tZiel, rund: sz.rund },
    naechster() {
      const n = reihe.find((x) => !aufgaben.includes(x));
      if (!n) return null;
      aufgaben.push(n);
      return S[n]();
    },
  };
}
