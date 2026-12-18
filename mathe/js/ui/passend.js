// „So geht’s“ passend zum Schritt: Aus den Merkpunkten eines Trainers die heraussuchen, die zum aktuellen
// Schritt gehören (gleiche Fachwörter und Formelzeichen in Titel, Frage und Tipps). Die übrigen bleiben aufklappbar.

const STOPP = new Set('dann denn dass dies diese dieser dieses durch eine einem einen einer eines erst hier immer jede jeder jedes kann keine mehr muss noch nicht oder ohne also auch alle alles beim bitte sind sich sein seine wird werden wenn wird wird wie viel viele welche welcher welches weil wobei zwei drei zahl zahlen gibt geht heißt steht stehen einsetzen setze rechne berechne bestimme gilt aber bleibt bleiben selbe gleich gleiche gleichen beide beiden deine dein deinen deiner erste ersten zweite zweiten noch zuerst schritt schritte aufgabe'.split(' '));
const FORMEL = ['sin', 'cos', 'tan', 'ln', 'log', 'sqrt', 'binom', 'le', 'ge', 'infty', 'int', 'cap', 'cup', 'overline', 'times', 'cdot', 'frac', 'lim', 'sigma', 'mu', 'pi', 'vec'];

const stamm = (w) => w.slice(0, Math.min(w.length, 6));
function merkmale(text) {
  const t = String(text || '');
  const m = new Set();
  const roh = t.replace(/\\\(|\\\)/g, ' ');
  for (const w of roh.toLowerCase().match(/[a-zäöüß]{4,}/g) || []) if (!STOPP.has(w) && !FORMEL.includes(w)) m.add(stamm(w));
  for (const f of FORMEL) if (new RegExp(`\\\\${f}(?![a-z])`).test(t)) m.add('\\' + f);
  if (/f''|f''|f\^\{\(2\)\}/.test(t)) m.add("f''"); else if (/f'|f′/.test(t)) m.add("f'");
  if (/\^\{?-?\d|\^\{?[a-z]/.test(t)) m.add('^');
  return m;
}

// liefert { passend: [Index], rest: [Index] } oder null (dann alles zeigen)
export function passendePunkte(punkte, schritt) {
  if (!punkte?.length || punkte.length < 2) return null;
  const titel = merkmale(schritt.titel);
  const s = merkmale([schritt.titel, schritt.frage, ...(schritt.tipps || []).slice(0, 2)].join(' '));
  if (!s.size) return null;
  // Wörter aus dem Schritt-Titel zählen doppelt, Formelzeichen halb
  const werte = punkte.map((p) => { const m = merkmale(p); let n = 0; for (const x of s) if (m.has(x)) n += x.startsWith('\\') || x === '^' ? 0.5 : titel.has(x) ? 2 : 1; return n; });
  const max = Math.max(...werte);
  if (max < 1) return null;
  const passend = werte.map((w, i) => (w >= max - 0.5 && w >= 1 ? i : -1)).filter((i) => i >= 0);
  if (passend.length === punkte.length) return null;
  return { passend, rest: punkte.map((_, i) => i).filter((i) => !passend.includes(i)) };
}
