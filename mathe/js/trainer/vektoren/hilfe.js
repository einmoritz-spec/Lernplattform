// Helfer für die Übungen zu Vektoren und analytischer Geometrie
import { wahl, zufall, nichtNull, zahlWert, dezTex } from '../gemeinsam.js';
import { zahlSchritt, auswahlSchritt, folge } from '../funktionsklassen/gemeinsam.js';

export { wahl, zufall, nichtNull, zahlWert, auswahlSchritt, folge };

// ---------- Rechnen ----------
export const add = (a, b) => a.map((x, i) => x + b[i]);
export const sub = (a, b) => a.map((x, i) => x - b[i]);
export const mal = (k, a) => a.map((x) => k * x + 0);
export const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
export const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1] + 0, a[2] * b[0] - a[0] * b[2] + 0, a[0] * b[1] - a[1] * b[0] + 0];
export const laenge = (a) => Math.sqrt(dot(a, a));
export const nullv = (a) => a.every((x) => Math.abs(x) < 1e-9);
export const parallel = (a, b) => (a.length === 2 ? Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-6 : laenge(kreuz(a, b)) < 1e-6);
export const gleich = (a, b, tol = 1e-6) => a.every((x, i) => Number.isFinite(x) && Math.abs(x - b[i]) <= tol);
export const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
export const kuerze = (v) => { const g = v.reduce((x, y) => ggt(x, y), 0) || 1; const s = v.find((x) => x) < 0 ? -1 : 1; return v.map((x) => (s * x) / g + 0); };
export const zvek = (a, b) => [zufall(a, b), zufall(a, b), zufall(a, b)];
export const zvek0 = (a, b) => { let v; do v = zvek(a, b); while (nullv(v)); return v; };
// ganzzahlige Vektoren mit ganzzahliger Länge: [a, b, c, Länge]
export const QUADRUPEL = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [3, 4, 0, 5], [0, 6, 8, 10]];
export function ganzVektor(liste = QUADRUPEL) {
  const q = wahl(liste), p = [0, 1, 2].map((i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return { v: p.map((i) => q[i] * wahl([1, -1]) + 0), l: q[3] };
}

// ---------- TeX ----------
export const z = (v, n = 3) => dezTex(v, n);
export const kk = (v) => (v < 0 ? `(${z(v)})` : z(v));
export const vz = (v) => (v < 0 ? `- ${z(-v)}` : `+ ${z(v)}`);
export const vt = (u) => `\\begin{pmatrix} ${u.map((x) => (typeof x === 'string' ? x : z(x))).join(' \\\\ ')} \\end{pmatrix}`;
export const P = (name, p) => `${name}\\left(${p.map((x) => (typeof x === 'string' ? x : z(x))).join(' \\mid ')}\\right)`;
export const rechnung = (u, v) => u.map((x, i) => `${kk(x)} \\cdot ${kk(v[i])}`).join(' + ');
export const quadrate = (u) => u.map((x) => `${kk(x)}^2`).join(' + ');
export const wurzelTex = (q) => {
  q = Math.round(q * 1e6) / 1e6;
  const r = Math.sqrt(q);
  if (Math.abs(r - Math.round(r)) < 1e-9) return `${Math.round(r)}`;
  return `\\sqrt{${z(q)}} \\approx ${z(r, 2)}`;
};
export const bruch = (zaehler, nenner) => {
  const g = ggt(zaehler, nenner) || 1, s = nenner < 0 ? -1 : 1;
  const a = (s * zaehler) / g, b = (s * nenner) / g;
  return b === 1 ? `${a}` : `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`;
};
// linearer Term "2x - y + 3z"
export const linear = (n, vars = ['x', 'y', 'z']) => {
  let s = '';
  n.forEach((c, i) => {
    if (!c) return;
    const b = Math.abs(c) === 1 ? '' : z(Math.abs(c));
    s += s ? ` ${c < 0 ? '-' : '+'} ${b}${vars[i]}` : `${c < 0 ? '-' : ''}${b}${vars[i]}`;
  });
  return s || '0';
};
export const ebeneTex = (n, d, name = 'E') => `${name}\\colon\\ ${linear(n)} = ${z(d)}`;
export const geradeTex = (p, v, name = 'g', t = 't') => `${name}\\colon\\ \\vec{x} = ${vt(p)} + ${t} \\cdot ${vt(v)}`;

// ---------- Schritte ----------
// Zahlenfelder; typische Fehler, die zufällig mit der Lösung übereinstimmen, fallen weg
export function schritt({ felder, falsch = [], ...rest }) {
  const soll = felder.map((f) => f.soll);
  const f = falsch.filter((x) => x.werte.every(Number.isFinite) && !gleich(x.werte, soll, 0.02));
  return zahlSchritt({ ...rest, felder, falsch: f });
}
export const zahl = ({ label, soll, ...rest }) => schritt({ ...rest, felder: [{ label, soll }] });
// Koordinaten als einzelne Felder
export const koord = ({ namen, soll, ...rest }) => schritt({ ...rest, felder: soll.map((s, i) => ({ label: `${namen[i]} =`, soll: s })) });
export const punkt = (o) => koord({ namen: ['x', 'y', 'z'].slice(0, o.soll.length), ...o });
export function vektor({ name, soll, vielfach = false, ...rest }) {
  const s = koord({ namen: soll.map((_, i) => `${name}_${i + 1}`), soll, ...rest });
  if (vielfach) {
    const alt = s.pruefe;
    s.pruefe = (w) => {
      const v = soll.map((_, i) => zahlWert(w[`v${i}`]));
      if (v.every(Number.isFinite) && !nullv(v) && parallel(v, soll)) return { ok: true, hinweis: gleich(v, soll) ? '' : 'Richtig – jedes Vielfache passt.' };
      return alt(w);
    };
  }
  return s;
}
// eigene Prüfung über Zahlenfelder (alle Werte als Liste)
export function frei({ felder, pruefe, ...rest }) {
  const s = zahlSchritt({ ...rest, felder });
  const soll = felder.map((f) => f.soll), alt = s.pruefe;
  s.pruefe = (w) => {
    const v = felder.map((_, i) => zahlWert(w[`v${i}`]));
    if (!v.every(Number.isFinite)) return alt(w);
    const r = pruefe(v, soll);
    return r === true ? { ok: true } : { ok: false, hinweis: r || rest.tipps[0] };
  };
  return s;
}
// zwei Zahlen in beliebiger Reihenfolge
export const zweiZahlen = ({ namen, soll, tol = 0.011, ...rest }) => frei({
  ...rest, felder: soll.map((s, i) => ({ label: `${namen[i]} =`, soll: s })),
  pruefe: (v) => (gleich(v, soll, tol) || gleich(v, [soll[1], soll[0]], tol) ? true
    : v.some((x) => soll.some((s) => Math.abs(x - s) <= tol)) ? 'Ein Wert stimmt. Gesucht sind zwei verschiedene Werte.' : null),
});

// ---------- Spaltenvektor-Eingaben (alle gleichwertigen Antworten zählen) ----------
export function vektoren({ id, titel, frage, namen, soll, pruefe, tipps, loesung }) {
  return {
    id, titel, frage, _soll: soll.flat(),
    eingabe: { art: 'vektoren', vektoren: namen.map(([name, label]) => ({ name, label })) },
    pruefe: (w) => {
      const v = namen.map(([n]) => [0, 1, 2].map((i) => zahlWert(w[`${n}${i}`])));
      if (v.flat().some((x) => !Number.isFinite(x))) return { ok: false, hinweis: 'Bitte alle Koordinaten als Zahlen eintragen.' };
      const r = pruefe(...v);
      return r === true ? { ok: true } : { ok: false, hinweis: r || tipps[0] };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}
export const aufGerade = (X, p, v) => parallel(sub(X, p), v);
// Parametergleichung der Geraden durch p mit Richtung v
export function geradeSchritt({ id = 'gl', titel = 'Geradengleichung', frage, p, v, tipps, loesung, name = 'g' }) {
  return vektoren({
    id, titel, frage, namen: [['p', '\\text{Stützvektor}'], ['u', '\\text{Richtungsvektor}']], soll: [p, v], tipps,
    loesung: loesung || `\\(${geradeTex(p, v, name)}\\) (auch andere Stützpunkte auf der Geraden und Vielfache des Richtungsvektors sind richtig)`,
    pruefe: (q, u) => {
      if (nullv(u)) return 'Der Richtungsvektor darf nicht der Nullvektor sein.';
      if (!parallel(u, v)) return aufGerade(q, p, v) ? 'Der Stützpunkt passt. Der Richtungsvektor stimmt noch nicht.' : 'Der Richtungsvektor stimmt noch nicht: Er ist der Verbindungsvektor zweier Geradenpunkte.';
      return aufGerade(q, p, v) ? true : 'Der Richtungsvektor passt. Der Stützpunkt liegt aber nicht auf der Geraden.';
    },
  });
}

// ---------- Aufgabe zusammenbauen ----------
// objekte: Liste für das 3D-Bild; { nach: 'id' } erscheint erst, wenn der Schritt gelöst ist
export function aufgabe({ text, tex = null, schritte, objekte = null, bereich, werte = {}, grafik = null }) {
  const a = folge({ text, tex, grafik, schritte });
  Object.assign(a.werte, werte);
  if (objekte) {
    const gez = new Set();
    const bild = () => objekte.filter((o) => !o.nach || gez.has(o.nach)).map(({ nach, ...o }) => o);
    a.raum = { objekte: bild(), ...(bereich ? { bereich } : {}) };
    a.nachSchritt = (s) => { gez.add(s); return { raum: bild() }; };
  }
  return a;
}
export const BLAU = '#2563eb', ROT = '#e11d48', TUERKIS = '#0891b2', GRUEN = '#0d9488', LILA = '#7c3aed', DUNKEL = '#0f172a', ORANGE = '#d97706';
export const oPunkt = (p, name, farbe = DUNKEL, nach) => ({ art: 'punkt', p, name, farbe, nach });
export const oVektor = (v, name, farbe = BLAU, von = [0, 0, 0], nach) => ({ art: 'vektor', von, v, name, farbe, nach });
export const oGerade = (p, v, name, farbe = BLAU, nach) => ({ art: 'gerade', p, v, name, farbe, nach });
export const oEbene = (n, d, name = 'E', farbe = TUERKIS, nach) => ({ art: 'ebene', n, d, name, farbe, nach });
export const oStrecke = (a, b, farbe = ROT, nach, gestrichelt = true) => ({ art: 'strecke', a, b, farbe, gestrichelt, nach });

// Aufgabenart und Stufe bestimmen; ohne Art gehört zu jeder Stufe eine Art (ohne: [leicht, mittel, schwer])
export function waehle(stufe, art, arten, ohne) {
  if (art === 'mix') return [wahl(arten).id, stufe];
  if (arten.some((x) => x.id === art)) return [art, stufe];
  return [ohne[['leicht', 'mittel', 'schwer'].indexOf(stufe)] || ohne[1], stufe];
}
