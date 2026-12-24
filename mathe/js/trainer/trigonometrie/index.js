// Trainer: Trigonometrie – rechtwinklige Dreiecke, Sinus- und Kosinussatz

import { wahl, zufall, zahlWert, dezTex } from '../gemeinsam.js';
import { nt } from '../koerper/teil.js';

export const titel = 'Dreiecksberechnung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const RAD = Math.PI / 180;
const d1 = (v) => dezTex(v, 1), d2 = (v) => dezTex(v, 2);
const nahe = (e, s, tol = 0.02) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= tol + Math.abs(s) * 0.002; };
const FARBE = '#2563eb', ROT = '#e11d48', GRAU = '#475569';
const GRIECH = { alpha: '\\alpha', beta: '\\beta', gamma: '\\gamma' };
const SYM = { alpha: 'α', beta: 'β', gamma: 'γ' };
const GRAD = '^\\circ';

// Dreieck aus Seiten a, b, c (gegenüber A, B, C): A = (0|0), B = (c|0)
function lage(a, b, c) {
  const al = Math.acos((b * b + c * c - a * a) / (2 * b * c));
  const C = [b * Math.cos(al), b * Math.sin(al)];
  return { A: [0, 0], B: [c, 0], C };
}

export function bild(D, bekannt, gesucht, rechtBeiC) {
  const { A, B, C } = lage(D.a, D.b, D.c);
  const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const groesse = Math.max(D.c, D.a, D.b);
  const raus = (P, k) => { const v = [P[0] - G[0], P[1] - G[1]]; const l = Math.hypot(...v) || 1; return [P[0] + (v[0] / l) * k, P[1] + (v[1] / l) * k]; };
  const mitte = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const texte = [];
  const ecke = { A, B, C };
  for (const [n, P] of Object.entries(ecke)) { const q = raus(P, groesse * 0.07); texte.push({ x: q[0], y: q[1], text: n, farbe: GRAU }); }
  const seiten = { a: [B, C], b: [A, C], c: [A, B] };
  for (const [n, [P, Q]] of Object.entries(seiten)) {
    const m = raus(mitte(P, Q), groesse * 0.07);
    const text = bekannt.includes(n) ? `${n} = ${String(+D[n].toFixed(2)).replace('.', ',')}` : gesucht.includes(n) ? `${n} = ?` : n;
    texte.push({ x: m[0], y: m[1], text, farbe: gesucht.includes(n) ? ROT : bekannt.includes(n) ? FARBE : GRAU, size: bekannt.includes(n) || gesucht.includes(n) ? 14 : 13 });
  }
  const winkel = (P, Q, R) => { const a1 = Math.atan2(Q[1] - P[1], Q[0] - P[0]), a2 = Math.atan2(R[1] - P[1], R[0] - P[0]); return [a1, a2]; };
  const boegen = [];
  const wDaten = { alpha: [A, B, C], beta: [B, C, A], gamma: [C, A, B] };
  for (const [w, [P, Q, R]] of Object.entries(wDaten)) {
    let [a1, a2] = winkel(P, Q, R);
    if (a2 < a1) a2 += 2 * Math.PI;
    if (a2 - a1 > Math.PI) [a1, a2] = [a2 - 2 * Math.PI, a1];
    const recht = w === 'gamma' && rechtBeiC;
    if (!recht && !bekannt.includes(w) && !gesucht.includes(w)) continue;
    boegen.push({ x: P[0], y: P[1], a: a1, b: a2, r: 30, farbe: gesucht.includes(w) ? ROT : FARBE, recht });
    if (!recht) {
      const m = (a1 + a2) / 2, k = groesse * (a2 - a1 < 0.75 ? 0.3 : 0.2);
      const txt = bekannt.includes(w) ? `${SYM[w]} = ${String(+D[w].toFixed(1)).replace('.', ',')}°` : `${SYM[w]} = ?`;
      texte.push({ x: P[0] + Math.cos(m) * k, y: P[1] + Math.sin(m) * k, text: txt, farbe: gesucht.includes(w) ? ROT : FARBE, size: 13 });
    }
  }
  const xs = [A[0], B[0], C[0]], ys = [A[1], B[1], C[1]];
  const breit = Math.max(...xs) - Math.min(...xs), hoch = Math.max(...ys) - Math.min(...ys);
  return {
    raster: false, funktionen: [],
    polygone: [{ punkte: [A, B, C], farbe: FARBE }],
    texte, boegen,
    mitte: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 },
    einheiten: { x: breit * 1.55 + 1, y: hoch * 1.55 + 1 },
  };
}

const r1 = (v) => Math.round(v * 10) / 10;
const grad = (x) => x / RAD;
const asin = (x) => grad(Math.asin(x)), acos = (x) => grad(Math.acos(x));
const sin = (w) => Math.sin(w * RAD), cos = (w) => Math.cos(w * RAD);
const dz = (v) => String(+(+v).toFixed(2)).replace('.', '{,}');
const dt = (k, v) => (GRIECH[k] ? `${d1(v)}${GRAD}` : d2(v));

// Dreieck aus zwei Seiten und eingeschlossenem Winkel bzw. aus drei Seiten
function ausSws(a, b, g) {
  const c = Math.sqrt(a * a + b * b - 2 * a * b * cos(g));
  const al = acos((b * b + c * c - a * a) / (2 * b * c));
  return { a, b, c, alpha: al, beta: 180 - al - g, gamma: g };
}
function ausSss(a, b, c) {
  const al = acos((b * b + c * c - a * a) / (2 * b * c)), g = acos((a * a + b * b - c * c) / (2 * a * b));
  return { a, b, c, alpha: al, beta: 180 - al - g, gamma: g };
}
function ausWsw(c, al, be) {
  const g = 180 - al - be;
  return { a: (c * sin(al)) / sin(g), b: (c * sin(be)) / sin(g), c, alpha: al, beta: be, gamma: g };
}
const rund = () => r1(zufall(40, 110) / 10);

// ---------- Bausteine ----------
// Auswahlfrage (Satz, Funktion, Formel, Anzahl)
function wahlSchritt(id, titel, frage, optionen, soll, tipps, hinweis = tipps[0]) {
  const o = optionen.find((x) => x.id === soll), l = o.formel ? `${o.text}: ${o.formel}` : o.text;
  return {
    id, titel, frage, _soll: soll, eingabe: { art: 'auswahl', optionen },
    pruefe: (w) => (w === soll ? { ok: true, wert: w } : { ok: false, hinweis }),
    tipps, loesung: l, loesungWert: soll, zusammenfassung: () => l,
  };
}
// Zahleneingabe: name = Größe (a, b, c, alpha, …) oder freies Symbol
function feld(id, name, wert, { titel, frage, tipps, weg, nach = '', falsch = [], zeigt }) {
  const winkel = !!GRIECH[name] || nach === GRAD, sym = GRIECH[name] || name;
  const einheit = winkel ? GRAD : nach, stellen = winkel ? 'eine Nachkommastelle' : 'zwei Nachkommastellen';
  const fname = id === 'alpha' || id === 'gamma' ? 'w' : 'x';
  const passt = (e, v) => nahe(e, v, winkel ? 0.06 : 0.02);
  const l = `\\(${sym} ${weg ? `= ${weg} ` : ''}\\approx ${winkel ? d1(wert) : nt(wert)}${einheit}\\)`;
  return {
    id, titel, frage: `${frage} Runde auf ${stellen}.`, zeigt: zeigt ?? id, _antwort: { [fname]: wert.toFixed(2) },
    eingabe: { art: 'felder', felder: [{ name: fname, label: `${sym} \\approx`, nach: einheit, vorschau: false }] },
    pruefe: (w) => {
      const e = w.x ?? w.w;
      if (passt(e, wert)) return { ok: true };
      for (const [v, h] of falsch) if (Math.abs(v - wert) > 0.3 && passt(e, v)) return { ok: false, hinweis: h };
      return { ok: false, hinweis: tipps[0] };
    },
    tipps, loesung: l, loesungWert: { x: wert.toFixed(2), w: wert.toFixed(2) }, zusammenfassung: () => l,
  };
}

// Aufgabe mit mitwachsender Skizze
function aufgabe({ T, bekannt, gesucht, schritte, text, tex, recht = false, werte = {} }) {
  const gezeigt = new Set(), fertig = [];
  const skizze = () => {
    const offen = schritte.filter((s) => gezeigt.has(s.id)).map((s) => s.zeigt).filter((k) => k in T);
    return bild(T, [...new Set([...bekannt, ...offen])], gesucht.filter((g) => !offen.includes(g)), recht);
  };
  return {
    text, tex: tex ?? bekannt.map((k) => (GRIECH[k] ? `${GRIECH[k]} = ${dz(T[k])}${GRAD}` : `${k} = ${dz(T[k])}\\,\\text{cm}`)),
    grafik: skizze(), werte: { T, bekannt, gesucht, ...werte },
    nachSchritt: (sid) => { gezeigt.add(sid); const b = skizze(); return { polygone: b.polygone, texte: b.texte, boegen: b.boegen }; },
    naechster() {
      const s = schritte.find((x) => !fertig.includes(x.id));
      if (!s) return null;
      fertig.push(s.id);
      return s;
    },
  };
}

// ---------- rechtwinkliges Dreieck ----------
const fktListe = (w) => [['sin', 'Gegenkathete', 'Hypotenuse'], ['cos', 'Ankathete', 'Hypotenuse'], ['tan', 'Gegenkathete', 'Ankathete']]
  .map(([id, z, n]) => ({ id, text: `\\(\\${id}${GRIECH[w]} = \\frac{\\text{${z}}}{\\text{${n}}}\\)` }));
// Von w aus: Gegenkathete, Ankathete, Hypotenuse
const rollen = (w) => (w === 'alpha' ? { G: 'a', A: 'b', H: 'c' } : { G: 'b', A: 'a', H: 'c' });
function fktFuer(w, x, y) {
  const r = rollen(w), s = [x, y];
  return s.includes(r.H) ? (s.includes(r.G) ? 'sin' : 'cos') : 'tan';
}
const fktSchritt = (w, x, y, frage) => wahlSchritt('fkt', 'Passende Funktion', frage, fktListe(w), fktFuer(w, x, y),
  [`Von \\(${GRIECH[w]}\\) aus gesehen: \\(${rollen(w).G}\\) ist Gegenkathete, \\(${rollen(w).A}\\) Ankathete, \\(c\\) Hypotenuse.`, 'Welche beiden Seiten kommen in der Aufgabe vor?']);

// Rechenweg für eine Seite aus Winkel w und Seite geg
function seitenWeg(T, w, geg, ges) {
  const f = fktFuer(w, geg, ges), r = rollen(w), zaehler = f === 'cos' ? r.A : r.G, ws = d1(T[w]).replace('{,}0', '');
  const fn = `\\${f}(${ws}${GRAD})`;
  return ges === zaehler ? { f, tex: `${dz(T[geg])} \\cdot ${fn}`, um: `\\(${ges} = ${geg} \\cdot \\${f}${GRIECH[w]}\\)` }
    : { f, tex: `\\frac{${dz(T[geg])}}{${fn}}`, um: `\\(${ges} = \\frac{${geg}}{\\${f}${GRIECH[w]}}\\): Die gesuchte Seite steht im Nenner.` };
}
function rechtDreieck(geg, al, wert) {
  const c = geg === 'c' ? wert : geg === 'a' ? wert / sin(al) : wert / cos(al);
  return { a: geg === 'a' ? wert : c * sin(al), b: geg === 'b' ? wert : c * cos(al), c, alpha: al, beta: 90 - al, gamma: 90 };
}
const RECHT = 'Im rechtwinkligen Dreieck \\(ABC\\) ist \\(\\gamma = 90^\\circ\\).';

function seite(stufe) {
  const w = stufe === 'schwer' ? 'beta' : 'alpha';
  const geg = stufe === 'leicht' ? 'c' : wahl(['a', 'b', 'c']);
  const ges = wahl(['a', 'b', 'c'].filter((x) => x !== geg));
  const al = zufall(22, 68), T = rechtDreieck(geg, al, rund());
  const weg = seitenWeg(T, w, geg, ges), rest = ['a', 'b', 'c'].find((x) => x !== geg && x !== ges);
  const bekannt = [w, geg], gesucht = [ges];
  const schritte = [
    fktSchritt(w, geg, ges, `Gegeben: \\(${GRIECH[w]}\\) und \\(${geg}\\), gesucht: \\(${ges}\\). Welche Beziehung hilft?`),
    feld('wert', ges, T[ges], { titel: `Seite ${ges}`, frage: `Berechne \\(${ges}\\).`, tipps: [weg.um, `\\(${ges} = ${weg.tex}\\)`], weg: weg.tex, zeigt: ges }),
  ];
  if (stufe === 'mittel') {
    schritte.push({
      id: 'rest', titel: `Seite ${rest} und Winkel β`, zeigt: rest, _antwort: { x: T[rest].toFixed(2), b: T.beta.toFixed(1) },
      frage: `Berechne die dritte Seite \\(${rest}\\) und den Winkel \\(\\beta\\). Runde die Seite auf zwei Nachkommastellen.`,
      eingabe: { art: 'felder', felder: [{ name: 'x', label: `${rest} \\approx`, vorschau: false }, { name: 'b', label: '\\beta =', nach: GRAD, vorschau: false }] },
      pruefe: (v) => (!nahe(v.x, T[rest], 0.05) ? { ok: false, hinweis: rest === 'c' ? 'Pythagoras: \\(c^2 = a^2 + b^2\\)' : 'Pythagoras oder eine weitere Winkelfunktion.' } : !nahe(v.b, T.beta, 0.01) ? { ok: false, hinweis: 'Winkelsumme: \\(\\alpha + \\beta + 90^\\circ = 180^\\circ\\)' } : { ok: true }),
      tipps: ['Die dritte Seite geht mit Pythagoras.', '\\(\\beta = 90^\\circ - \\alpha\\)'],
      loesung: `\\(${rest} \\approx ${d2(T[rest])},\\ \\beta = 90^\\circ - ${al}^\\circ = ${T.beta}^\\circ\\)`, loesungWert: true, zusammenfassung: () => `\\(${rest} \\approx ${d2(T[rest])},\\ \\beta = ${T.beta}^\\circ\\)`,
    });
  }
  if (stufe === 'schwer') {
    const A = (T.a * T.b) / 2, weg2 = seitenWeg(T, w, geg, rest);
    schritte.push(
      feld('s2', rest, T[rest], { titel: `Seite ${rest}`, frage: `Berechne auch \\(${rest}\\).`, tipps: [weg2.um, 'Nimm die gegebene Seite, dann rundest du nicht doppelt.'], weg: weg2.tex, zeigt: rest }),
      feld('A', 'A', A, { titel: 'Flächeninhalt', frage: 'Wie groß ist der Flächeninhalt (in cm²)?', tipps: ['Die beiden Katheten stehen senkrecht aufeinander.', '\\(A = \\tfrac12 \\cdot a \\cdot b\\)'], weg: `\\tfrac12 \\cdot ${d2(T.a)} \\cdot ${d2(T.b)}`, nach: '\\text{ cm}^2' }),
    );
  }
  return aufgabe({ T, bekannt, gesucht, schritte, recht: true, text: RECHT });
}

function winkel(stufe) {
  const w = stufe === 'schwer' ? 'beta' : 'alpha';
  const paar = stufe === 'leicht' ? [wahl(['a', 'b']), 'c'] : wahl([['a', 'c'], ['b', 'c'], ['a', 'b']]);
  const [x, y] = paar;
  let T;
  if (y === 'c') { const c = r1(zufall(60, 130) / 10), k = r1(c * zufall(35, 90) / 100); const o = Math.sqrt(c * c - k * k); const [a, b] = x === 'a' ? [k, o] : [o, k]; T = { a, b, c }; }
  else { const a = rund(), b = rund(); T = { a, b, c: Math.hypot(a, b) }; }
  Object.assign(T, { alpha: asin(T.a / T.c), gamma: 90 }); T.beta = 90 - T.alpha;
  const rest = ['a', 'b', 'c'].find((k) => !paar.includes(k));
  const f = fktFuer(w, x, y), r = rollen(w);
  const zn = f === 'sin' ? [r.G, r.H] : f === 'cos' ? [r.A, r.H] : [r.G, r.A];
  const weg = `\\${f}^{-1}\\left(\\frac{${dz(T[zn[0]])}}{${dz(T[zn[1]])}}\\right)`;
  const schritte = [
    fktSchritt(w, x, y, `Gegeben: \\(${x}\\) und \\(${y}\\), gesucht: \\(${GRIECH[w]}\\). Welche Beziehung hilft?`),
    feld(w, w, T[w], { titel: `Winkel ${SYM[w]}`, frage: `Berechne \\(${GRIECH[w]}\\) mit der Umkehrfunktion.`, tipps: [`\\(${GRIECH[w]} = \\${f}^{-1}(\\dots)\\), Zähler und Nenner wie in der Beziehung.`, `\\(${GRIECH[w]} = ${weg}\\)`], weg, falsch: [[90 - T[w], 'Das ist der andere spitze Winkel. Hast du die Seiten vertauscht?'], [T[w] * RAD, 'Ergebnis im Bogenmaß. Stell den Rechner auf DEG.']] }),
  ];
  if (stufe === 'mittel') schritte.push(feld('seite3', rest, T[rest], { titel: `Seite ${rest}`, frage: `Berechne die fehlende Seite \\(${rest}\\).`, tipps: ['Pythagoras: \\(a^2 + b^2 = c^2\\)', rest === 'c' ? '\\(c = \\sqrt{a^2 + b^2}\\)' : `\\(${rest} = \\sqrt{c^2 - ${x}^2}\\)`], weg: rest === 'c' ? `\\sqrt{${dz(T.a)}^2 + ${dz(T.b)}^2}` : `\\sqrt{${dz(T.c)}^2 - ${dz(T[x])}^2}`, zeigt: rest }));
  if (stufe === 'schwer') {
    const h = (T.a * T.b) / T.c;
    schritte.push(
      feld('seite3', rest, T[rest], { titel: `Seite ${rest}`, frage: `Berechne die fehlende Seite \\(${rest}\\).`, tipps: ['Pythagoras: \\(a^2 + b^2 = c^2\\)', 'Ist die Hypotenuse gegeben, wird subtrahiert.'], weg: rest === 'c' ? `\\sqrt{${dz(T.a)}^2 + ${dz(T.b)}^2}` : `\\sqrt{${dz(T.c)}^2 - ${dz(T[x])}^2}`, zeigt: rest }),
      feld('h', 'h', h, { titel: 'Höhe auf c', frage: 'Wie lang ist die Höhe \\(h_c\\) auf der Hypotenuse?', tipps: ['Die Höhe zerlegt das Dreieck in zwei rechtwinklige Teildreiecke.', '\\(h_c = a \\cdot \\sin\\beta\\)'], weg: `${d2(T.a)} \\cdot \\sin(${d1(T.beta)}^\\circ)`, nach: '\\text{ cm}' }),
    );
  }
  return aufgabe({ T, bekannt: paar, gesucht: [w], schritte, recht: true, text: RECHT });
}

// ---------- allgemeines Dreieck ----------
const SAETZE = [{ id: 'sin', text: 'Sinussatz', formel: '\\(\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma}\\)' }, { id: 'cos', text: 'Kosinussatz', formel: '\\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\)' }];
const satz = (soll, warum) => wahlSchritt('satz', 'Passender Satz', 'Welcher Satz hilft hier zuerst?', SAETZE, soll, ['Der Sinussatz braucht ein Paar aus Seite und gegenüberliegendem Winkel.', `Sinussatz: ${SAETZE[0].formel}, Kosinussatz: ${SAETZE[1].formel}`], warum);
const DREIECK = 'Berechne die gesuchten Größen im Dreieck \\(ABC\\).';
const gutesDreieck = (bau) => { for (;;) { const T = bau(); if (Math.min(T.alpha, T.beta, T.gamma) > 25 && Math.max(T.alpha, T.beta, T.gamma) < 130) return T; } };

const aSin = (T, k, w, s0, w0) => `\\frac{${dz(T[s0])} \\cdot \\sin(${d1(T[w])}^\\circ)}{\\sin(${d1(T[w0])}^\\circ)}`;
const cCos = (T) => `\\sqrt{${dz(T.a)}^2 + ${dz(T.b)}^2 - 2 \\cdot ${dz(T.a)} \\cdot ${dz(T.b)} \\cdot \\cos(${dz(T.gamma)}^\\circ)}`;
// Winkel immer mit dem Kosinussatz: nur er unterscheidet spitz und stumpf eindeutig
const wCos = (T, w) => {
  const [g, x, y] = w === 'alpha' ? ['a', 'b', 'c'] : w === 'beta' ? ['b', 'a', 'c'] : ['c', 'a', 'b'];
  return { g, x, y, weg: `\\cos^{-1}\\left(\\frac{${d2(T[x])}^2 + ${d2(T[y])}^2 - ${d2(T[g])}^2}{2 \\cdot ${d2(T[x])} \\cdot ${d2(T[y])}}\\right)` };
};
const winkelFeld = (T, w, id = w) => {
  const k = wCos(T, w);
  return feld(id, w, T[w], { titel: `Winkel ${SYM[w]}`, frage: `Berechne \\(${GRIECH[w]}\\).`, tipps: [`Kosinussatz nach \\(\\cos${GRIECH[w]}\\) umstellen. So erkennst du auch stumpfe Winkel.`, `\\(\\cos${GRIECH[w]} = \\frac{${k.x}^2 + ${k.y}^2 - ${k.g}^2}{2 ${k.x}${k.y}}\\)`], weg: k.weg, falsch: [[180 - T[w], 'Prüfe das Vorzeichen: Ein negativer Kosinus gehört zu einem stumpfen Winkel.']], zeigt: w });
};

function sinussatz(stufe) {
  if (stufe === 'leicht') {
    const T = gutesDreieck(() => ausWsw(rund(), zufall(35, 75), zufall(35, 75)));
    return aufgabe({ T, bekannt: ['c', 'alpha', 'gamma'], gesucht: ['a'], text: DREIECK, schritte: [
      satz('sin', 'Du kennst \\(c\\) und den gegenüberliegenden Winkel \\(\\gamma\\): Sinussatz.'),
      feld('a', 'a', T.a, { titel: 'Seite a', frage: 'Berechne \\(a\\).', tipps: ['\\(\\frac{a}{\\sin\\alpha} = \\frac{c}{\\sin\\gamma}\\)', '\\(a = \\frac{c \\cdot \\sin\\alpha}{\\sin\\gamma}\\)'], weg: aSin(T, 'a', 'alpha', 'c', 'gamma'), nach: '' }),
    ] });
  }
  if (stufe === 'mittel') {
    const T = gutesDreieck(() => ausWsw(rund(), zufall(30, 85), zufall(30, 85)));
    return aufgabe({ T, bekannt: ['c', 'alpha', 'beta'], gesucht: ['a', 'b'], text: DREIECK, schritte: [
      feld('gamma', 'gamma', T.gamma, { titel: 'Winkel γ', frage: 'Berechne zuerst \\(\\gamma\\).', tipps: ['Winkelsumme im Dreieck: \\(180^\\circ\\).'], weg: `180^\\circ - ${T.alpha}^\\circ - ${T.beta}^\\circ` }),
      satz('sin', 'Mit \\(\\gamma\\) kennst du ein Paar aus Seite und Gegenwinkel: Sinussatz.'),
      feld('a', 'a', T.a, { titel: 'Seite a', frage: 'Berechne \\(a\\).', tipps: ['\\(a = \\frac{c \\cdot \\sin\\alpha}{\\sin\\gamma}\\)'], weg: aSin(T, 'a', 'alpha', 'c', 'gamma') }),
      feld('b', 'b', T.b, { titel: 'Seite b', frage: 'Berechne \\(b\\).', tipps: ['\\(b = \\frac{c \\cdot \\sin\\beta}{\\sin\\gamma}\\)'], weg: aSin(T, 'b', 'beta', 'c', 'gamma') }),
    ] });
  }
  // zwei Seiten und ein Gegenwinkel: eine oder zwei Lösungen
  const zwei = wahl([true, true, false]);
  let a, b, al, be;
  for (;;) {
    al = zufall(28, 55); b = rund(); a = zwei ? r1(b * zufall(62, 90) / 100) : r1(b * zufall(110, 145) / 100);
    const q = (b * sin(al)) / a;
    if (q >= 0.98) continue;
    be = asin(q);
    if (!zwei || (be - al > 8 && be < 80)) break;
  }
  const g = 180 - al - be, c = (a * sin(g)) / sin(al), T = { a, b, c, alpha: al, beta: be, gamma: g };
  const be2 = 180 - be, c2 = (a * sin(180 - al - be2)) / sin(al);
  const bWeg = `\\sin^{-1}\\left(\\frac{${dz(b)} \\cdot \\sin(${al}^\\circ)}{${dz(a)}}\\right)`;
  const schritte = [
    wahlSchritt('anzahl', 'Wie viele Dreiecke?', 'Gegeben sind zwei Seiten und ein Winkel, der einer davon gegenüberliegt. Wie viele verschiedene Dreiecke passen dazu?', [{ id: '1', text: 'genau eines' }, { id: '2', text: 'zwei' }], zwei ? '2' : '1', ['Liegt der gegebene Winkel der längeren oder der kürzeren Seite gegenüber?', 'Gegenüber der längeren Seite: eindeutig. Gegenüber der kürzeren: oft zwei Lösungen (ein spitzer und ein stumpfer Winkel haben den gleichen Sinus).']),
    feld('beta', 'beta', be, { titel: zwei ? 'Spitzer Winkel β₁' : 'Winkel β', frage: zwei ? 'Berechne den spitzen Winkel \\(\\beta_1\\).' : 'Berechne \\(\\beta\\).', tipps: ['\\(\\frac{\\sin\\beta}{b} = \\frac{\\sin\\alpha}{a}\\)', `\\(\\beta = ${bWeg}\\)`], weg: bWeg, zeigt: 'beta' }),
  ];
  if (zwei) schritte.push(feld('beta2', 'beta', be2, { titel: 'Stumpfer Winkel β₂', frage: 'Welchen Winkel \\(\\beta_2\\) hat das zweite Dreieck?', tipps: ['Zwei Winkel mit gleichem Sinus ergänzen sich zu \\(180^\\circ\\).', '\\(\\beta_2 = 180^\\circ - \\beta_1\\)'], weg: `180^\\circ - ${d1(be)}^\\circ`, zeigt: '' }));
  schritte.push(feld('c', 'c', c, { titel: zwei ? 'Seite c zum spitzen Winkel' : 'Seite c', frage: zwei ? 'Berechne \\(c\\) im Dreieck mit \\(\\beta_1\\).' : 'Berechne \\(c\\).', tipps: ['Erst \\(\\gamma = 180^\\circ - \\alpha - \\beta\\), dann Sinussatz.', '\\(c = \\frac{a \\cdot \\sin\\gamma}{\\sin\\alpha}\\)'], weg: `\\frac{${dz(a)} \\cdot \\sin(${d1(g)}^\\circ)}{\\sin(${al}^\\circ)}` }));
  if (zwei) schritte.push(feld('c2', 'c_2', c2, { titel: 'Seite c zum stumpfen Winkel', frage: 'Wie lang ist \\(c_2\\) im zweiten Dreieck?', tipps: ['Gleiche Rechnung mit \\(\\beta_2\\).', '\\(\\gamma_2 = 180^\\circ - \\alpha - \\beta_2\\)'], weg: `\\frac{${dz(a)} \\cdot \\sin(${d1(180 - al - be2)}^\\circ)}{\\sin(${al}^\\circ)}`, zeigt: '' }));
  return aufgabe({ T, bekannt: ['a', 'b', 'alpha'], gesucht: ['beta', 'c'], text: DREIECK, schritte });
}

function kosinussatz(stufe) {
  if (stufe === 'leicht') {
    const T = gutesDreieck(() => ausSws(zufall(4, 11), zufall(4, 11), wahl([60, 60, 120, 40, 50, 70, 80])));
    return aufgabe({ T, bekannt: ['a', 'b', 'gamma'], gesucht: ['c'], text: DREIECK, schritte: [
      satz('cos', 'Zwei Seiten und der eingeschlossene Winkel: Kosinussatz.'),
      feld('c', 'c', T.c, { titel: 'Seite c', frage: 'Berechne \\(c\\).', tipps: ['\\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\)', 'Zum Schluss die Wurzel ziehen.'], weg: cCos(T), falsch: [[Math.hypot(T.a, T.b), 'Der Teil \\(-2ab\\cos\\gamma\\) fehlt. Pythagoras gilt nur bei \\(90^\\circ\\).']] }),
    ] });
  }
  if (stufe === 'mittel') {
    if (wahl([true, false])) {
      const T = gutesDreieck(() => ausSws(rund(), rund(), zufall(35, 120)));
      return aufgabe({ T, bekannt: ['a', 'b', 'gamma'], gesucht: ['c', 'alpha'], text: DREIECK, schritte: [
        satz('cos', 'Kein Paar aus Seite und Gegenwinkel bekannt: Kosinussatz.'),
        feld('c', 'c', T.c, { titel: 'Seite c', frage: 'Berechne \\(c\\).', tipps: ['\\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\)', 'Zum Schluss die Wurzel ziehen.'], weg: cCos(T) }),
        winkelFeld(T, 'alpha'),
      ] });
    }
    const T = gutesDreieck(() => { const a = rund(), b = rund(), c = rund(); return c < a + b && a < b + c && b < a + c ? ausSss(a, b, c) : { alpha: 0, beta: 0, gamma: 0 }; });
    return aufgabe({ T, bekannt: ['a', 'b', 'c'], gesucht: ['gamma', 'alpha'], text: DREIECK, schritte: [
      satz('cos', 'Nur Seiten bekannt: Kosinussatz nach dem Winkel umstellen.'),
      winkelFeld(T, 'gamma'), winkelFeld(T, 'alpha'),
    ] });
  }
  if (wahl([true, false])) {
    // stumpfwinkliges Dreieck: größten Winkel zuerst
    let T;
    for (;;) { const a = rund(), b = rund(), c = r1(zufall(70, 160) / 10); if (c < a + b - 0.5 && c * c > a * a + b * b + 5) { T = ausSss(a, b, c); if (Math.min(T.alpha, T.beta) > 15) break; } }
    return aufgabe({ T, bekannt: ['a', 'b', 'c'], gesucht: ['gamma', 'alpha', 'beta'], text: 'Berechne alle Winkel im Dreieck \\(ABC\\).', schritte: [
      wahlSchritt('art', 'Vorüberlegung', 'Vergleiche \\(c^2\\) mit \\(a^2 + b^2\\). Wie groß ist \\(\\gamma\\)?', [{ id: 's', text: 'spitz' }, { id: 'r', text: 'genau 90°' }, { id: 'st', text: 'stumpf' }], 'st', ['\\(c^2 > a^2 + b^2\\) bedeutet \\(\\cos\\gamma < 0\\).', 'Rechne die Quadrate aus und vergleiche.']),
      winkelFeld(T, 'gamma'), winkelFeld(T, 'alpha'),
      feld('beta', 'beta', T.beta, { titel: 'Winkel β', frage: 'Berechne \\(\\beta\\).', tipps: ['Winkelsumme im Dreieck.'], weg: `180^\\circ - ${d1(T.alpha)}^\\circ - ${d1(T.gamma)}^\\circ`, zeigt: 'beta' }),
    ] });
  }
  // Parallelogramm: beide Diagonalen
  const a = rund(), b = rund(), g = zufall(45, 80), T = ausSws(a, b, g);
  const f = Math.sqrt(a * a + b * b + 2 * a * b * cos(g));
  return aufgabe({ T, bekannt: ['a', 'b', 'gamma'], gesucht: ['c'], text: `Ein Parallelogramm hat die Seiten \\(a = ${dz(a)}\\) cm und \\(b = ${dz(b)}\\) cm. Ein Innenwinkel ist \\(\\gamma = ${g}^\\circ\\). Die Skizze zeigt das Teildreieck mit der kürzeren Diagonale \\(c\\).`, schritte: [
    feld('c', 'c', T.c, { titel: 'Kürzere Diagonale', frage: 'Wie lang ist die kürzere Diagonale \\(c\\) (in cm)?', tipps: ['Sie liegt dem spitzen Winkel gegenüber.', 'Kosinussatz mit \\(\\gamma\\).'], weg: cCos(T) }),
    feld('nachbar', '\\delta', 180 - g, { titel: 'Nachbarwinkel', frage: 'Wie groß ist der Nachbarwinkel \\(\\delta\\) im Parallelogramm?', tipps: ['Benachbarte Winkel ergänzen sich zu \\(180^\\circ\\).'], weg: `180^\\circ - ${g}^\\circ`, nach: GRAD, zeigt: '' }),
    feld('f', 'f', f, { titel: 'Längere Diagonale', frage: 'Wie lang ist die längere Diagonale \\(f\\) (in cm)?', tipps: ['Kosinussatz mit dem Winkel \\(\\delta\\).', 'Beachte: \\(\\cos\\delta\\) ist negativ.'], weg: `\\sqrt{${dz(a)}^2 + ${dz(b)}^2 - 2 \\cdot ${dz(a)} \\cdot ${dz(b)} \\cdot \\cos(${180 - g}^\\circ)}`, zeigt: '' }),
  ] });
}

// ---------- Flächeninhalt mit Sinus ----------
const FORMELN = [{ id: 'sin', text: '\\(A = \\frac12 \\cdot a \\cdot b \\cdot \\sin\\gamma\\)' }, { id: 'cos', text: '\\(A = \\frac12 \\cdot a \\cdot b \\cdot \\cos\\gamma\\)' }, { id: 'ab', text: '\\(A = a \\cdot b \\cdot \\sin\\gamma\\)' }];
const formel = () => wahlSchritt('formel', 'Formel wählen', 'Welche Formel liefert den Flächeninhalt aus zwei Seiten und dem eingeschlossenen Winkel?', FORMELN, 'sin', ['Die Höhe auf \\(a\\) ist \\(h_a = b \\cdot \\sin\\gamma\\).', 'Dreieck: Grundseite mal Höhe durch 2.']);
const flaecheAus = (T) => (T.a * T.b * sin(T.gamma)) / 2;
const aFeld = (T) => feld('A', 'A', flaecheAus(T), { titel: 'Flächeninhalt', frage: 'Wie groß ist der Flächeninhalt (in cm²)?', tipps: ['\\(A = \\tfrac12 \\cdot a \\cdot b \\cdot \\sin\\gamma\\)', 'Der Winkel muss zwischen den beiden Seiten liegen.'], weg: `\\tfrac12 \\cdot ${dz(T.a)} \\cdot ${dz(T.b)} \\cdot \\sin(${d1(T.gamma)}^\\circ)`, nach: '\\text{ cm}^2', falsch: [[T.a * T.b * sin(T.gamma), 'Der Faktor \\(\\tfrac12\\) fehlt.'], [(T.a * T.b) / 2, 'So geht es nur, wenn \\(\\gamma = 90^\\circ\\) ist.']] });

function flaeche(stufe) {
  if (stufe === 'leicht') {
    const T = ausSws(2 * zufall(3, 9), 2 * zufall(2, 8), wahl([30, 30, 150, 45, 60]));
    return aufgabe({ T, bekannt: ['a', 'b', 'gamma'], gesucht: [], text: 'Berechne den Flächeninhalt des Dreiecks \\(ABC\\).', schritte: [formel(), aFeld(T)] });
  }
  if (stufe === 'mittel') {
    const [wer, was] = wahl([['Ein dreieckiges Grundstück', 'Grundstück'], ['Ein dreieckiges Blumenbeet', 'Beet'], ['Ein dreieckiges Segel', 'Segel']]);
    const k = was === 'Grundstück' ? 4 : 1, T = ausSws(r1(rund() * k), r1(rund() * k), zufall(40, 140));
    const preis = wahl(was === 'Segel' ? [18, 24, 32] : was === 'Beet' ? [6, 8, 12] : [120, 150, 210]);
    const A = flaecheAus(T), einheit = was === 'Beet' || was === 'Grundstück' || was === 'Segel' ? 'm' : 'cm';
    const s1 = aFeld(T);
    s1.frage = `Wie groß ist die Fläche (in ${einheit}²)? Runde auf zwei Nachkommastellen.`;
    s1.loesung = s1.loesung.replace('\\text{ cm}^2', '\\text{ m}^2');
    s1.zusammenfassung = () => s1.loesung;
    s1.eingabe.felder[0].nach = '\\text{ m}^2';
    const K = (Math.round(A * 100) / 100) * preis; // mit der gerundeten Fläche, wie im Lösungsweg
    const s2 = feld('preis', 'K', K, { titel: 'Kosten', frage: `1 m² kostet ${preis} €. Was kostet das ganze ${was} (in €)?`, tipps: ['Fläche mal Preis pro Quadratmeter.'], weg: `${d2(A)} \\cdot ${preis}`, zeigt: '' });
    s2.pruefe = (v) => (nahe(v.x, A * preis, 0.01 * preis + 0.02) ? { ok: true } : { ok: false, hinweis: 'Fläche mal Preis pro Quadratmeter.' });
    return aufgabe({ T, bekannt: ['a', 'b', 'gamma'], gesucht: [], text: `${wer} hat zwei Seiten von \\(${dz(T.a)}\\) m und \\(${dz(T.b)}\\) m. Sie schließen den Winkel \\(\\gamma = ${T.gamma}^\\circ\\) ein.`, tex: `a = ${dz(T.a)}\\,\\text{m},\\quad b = ${dz(T.b)}\\,\\text{m},\\quad \\gamma = ${T.gamma}^\\circ`, schritte: [formel(), s1, s2] });
  }
  if (wahl([true, false])) {
    // rückwärts: aus Fläche und zwei Seiten den Winkel
    const stumpf = wahl([true, false]), g = stumpf ? zufall(100, 140) : zufall(40, 80), a = zufall(5, 12), b = zufall(4, 11), T = ausSws(a, b, g);
    const A = r1(flaecheAus(T)), g0 = asin((2 * A) / (a * b)), gEx = stumpf ? 180 - g0 : g0, T2 = ausSws(a, b, gEx);
    return aufgabe({ T: T2, bekannt: ['a', 'b'], gesucht: ['gamma', 'c'], text: `Ein Dreieck hat die Seiten \\(a = ${a}\\) cm und \\(b = ${b}\\) cm und den Flächeninhalt \\(A = ${dz(A)}\\) cm². Der Winkel \\(\\gamma\\) zwischen den Seiten ist ${stumpf ? 'stumpf' : 'spitz'}.`, tex: `a = ${a}\\,\\text{cm},\\quad b = ${b}\\,\\text{cm},\\quad A = ${dz(A)}\\,\\text{cm}^2`, schritte: [
      feld('gamma', 'gamma', gEx, { titel: 'Winkel γ', frage: 'Berechne \\(\\gamma\\).', tipps: ['\\(\\sin\\gamma = \\frac{2A}{a \\cdot b}\\)', stumpf ? 'Der Rechner liefert den spitzen Winkel. Gesucht ist \\(180^\\circ\\) minus diesen Wert.' : 'Wende \\(\\sin^{-1}\\) an.'], weg: `${stumpf ? '180^\\circ - ' : ''}\\sin^{-1}\\left(\\frac{2 \\cdot ${dz(A)}}{${a} \\cdot ${b}}\\right)`, falsch: [[180 - gEx, stumpf ? '\\(\\gamma\\) ist stumpf: \\(180^\\circ\\) minus dein Wert.' : '\\(\\gamma\\) ist spitz.']] }),
      feld('c', 'c', T2.c, { titel: 'Seite c', frage: 'Wie lang ist die dritte Seite \\(c\\) (in cm)?', tipps: ['Kosinussatz mit \\(\\gamma\\).'], weg: cCos(T2) }),
    ] });
  }
  // aus drei Seiten
  const T = gutesDreieck(() => { const a = rund(), b = rund(), c = rund(); return c < a + b && a < b + c && b < a + c ? ausSss(a, b, c) : { alpha: 0, beta: 0, gamma: 0 }; });
  return aufgabe({ T, bekannt: ['a', 'b', 'c'], gesucht: ['gamma'], text: 'Von einem Dreieck sind alle drei Seiten bekannt. Berechne den Flächeninhalt.', schritte: [winkelFeld(T, 'gamma'), aFeld(T)] });
}

// ---------- Auswahl ----------
const allgemein = (stufe) => wahl([sinussatz, kosinussatz])(stufe);
const BAU = { seite, winkel, allgemein, sinussatz, kosinussatz, flaeche };
export const arten = [
  { id: 'seite', titel: 'Rechtwinklig: Seite berechnen' },
  { id: 'winkel', titel: 'Rechtwinklig: Winkel berechnen' },
  { id: 'allgemein', titel: 'Sinussatz und Kosinussatz' },
  { id: 'sinussatz', titel: 'Sinussatz' },
  { id: 'kosinussatz', titel: 'Kosinussatz' },
  { id: 'flaeche', titel: 'Flächeninhalt mit Sinus' },
];
const OHNE_ART = { leicht: [seite, winkel], mittel: [seite, winkel, allgemein], schwer: [allgemein, flaeche] };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(BAU));
  return (BAU[art] ?? wahl(OHNE_ART[stufe]))(stufe);
}
