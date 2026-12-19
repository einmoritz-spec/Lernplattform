// Trainer: Trigonometrie – rechtwinklige Dreiecke, Sinus- und Kosinussatz

import { wahl, zufall, zahlWert, dezTex } from '../gemeinsam.js';

export const titel = 'Dreiecksberechnung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const RAD = Math.PI / 180;
const d1 = (v) => dezTex(v, 1), d2 = (v) => dezTex(v, 2);
const nahe = (e, s, tol = 0.02) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= tol + Math.abs(s) * 0.002; };
const FARBE = '#2563eb', ROT = '#e11d48', GRAU = '#475569';
const GRIECH = { alpha: '\\alpha', beta: '\\beta', gamma: '\\gamma' };
const SYM = { alpha: 'α', beta: 'β', gamma: 'γ' };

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

function rechtwinklig() {
  const c = r1(zufall(50, 130) / 10), al = zufall(22, 68);
  const a = c * Math.sin(al * RAD), b = c * Math.cos(al * RAD);
  return { a, b, c, alpha: al, beta: 90 - al, gamma: 90 };
}

const FKT = [{ id: 'sin', text: '\\(\\sin\\alpha = \\frac{\\text{Gegenkathete}}{\\text{Hypotenuse}}\\)' }, { id: 'cos', text: '\\(\\cos\\alpha = \\frac{\\text{Ankathete}}{\\text{Hypotenuse}}\\)' }, { id: 'tan', text: '\\(\\tan\\alpha = \\frac{\\text{Gegenkathete}}{\\text{Ankathete}}\\)' }];
// zu α: a Gegenkathete, b Ankathete, c Hypotenuse
const welcheFkt = (x, y) => { const s = new Set([x, y]); return s.has('a') && s.has('c') ? 'sin' : s.has('b') && s.has('c') ? 'cos' : 'tan'; };

export const arten = [
  { id: 'seite', titel: 'Rechtwinklig: Seite berechnen' },
  { id: 'winkel', titel: 'Rechtwinklig: Winkel berechnen' },
  { id: 'allgemein', titel: 'Sinussatz und Kosinussatz' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['seite', 'winkel', 'allgemein']);
  if (art === 'allgemein') return allgemein();
  if (art === 'seite') stufe = 'leicht';
  else if (art === 'winkel') stufe = 'mittel';
  if (stufe === 'schwer') return allgemein();
  const T = rechtwinklig();
  const fertig = [];
  let bekannt, gesucht, S, reihe;
  if (stufe === 'leicht') {
    const geg = wahl(['a', 'b', 'c']);
    const ges = wahl(['a', 'b', 'c'].filter((x) => x !== geg));
    T[geg] = r1(T[geg]);
    // übrige Seiten aus der gerundeten gegebenen Seite neu berechnen
    const al = T.alpha * RAD;
    const c = geg === 'c' ? T.c : geg === 'a' ? T.a / Math.sin(al) : T.b / Math.cos(al);
    Object.assign(T, { c: geg === 'c' ? T.c : c, a: geg === 'a' ? T.a : c * Math.sin(al), b: geg === 'b' ? T.b : c * Math.cos(al) });
    bekannt = ['alpha', geg]; gesucht = [ges];
    const f = welcheFkt(geg, ges);
    const rest = ['a', 'b', 'c'].find((x) => x !== geg && x !== ges);
    S = {
      fkt: () => ({
        id: 'fkt', titel: 'Passende Funktion',
        frage: `Gegeben: \\(\\alpha\\) und \\(${geg}\\), gesucht: \\(${ges}\\). Welche Beziehung hilft?`,
        eingabe: { art: 'auswahl', optionen: FKT },
        pruefe: (w) => (w === f ? { ok: true, wert: w } : { ok: false, hinweis: `Von \\(\\alpha\\) aus gesehen: \\(a\\) ist Gegenkathete, \\(b\\) Ankathete, \\(c\\) Hypotenuse.` }),
        tipps: ['Hypotenuse liegt gegenüber dem rechten Winkel.', 'Gegenkathete liegt gegenüber von \\(\\alpha\\).'],
        loesung: FKT.find((x) => x.id === f).text, loesungWert: f, zusammenfassung: () => FKT.find((x) => x.id === f).text,
      }),
      wert: () => ({
        id: 'wert', titel: `Seite ${ges}`,
        frage: `Berechne \\(${ges}\\) (auf zwei Nachkommastellen).`,
        eingabe: { art: 'felder', felder: [{ name: 'x', label: `${ges} \\approx`, vorschau: false }] },
        pruefe: (w) => {
          if (nahe(w.x, T[ges])) return { ok: true };
return { ok: false, hinweis: 'Gleichung nach der gesuchten Seite umstellen.' };
        },
        tipps: [`\\(${f}(${T.alpha}^\\circ) = \\dots\\) nach \\(${ges}\\) umstellen.`],
        loesung: `\\(${ges} \\approx ${d2(T[ges])}\\)`, loesungWert: true, zusammenfassung: () => `\\(${ges} \\approx ${d2(T[ges])}\\)`,
      }),
      rest: () => ({
        id: 'rest', titel: `Seite ${rest} und Winkel β`,
        frage: `Berechne die dritte Seite \\(${rest}\\) und den Winkel \\(\\beta\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'x', label: `${rest} \\approx`, vorschau: false }, { name: 'b', label: '\\beta =', nach: '^\\circ', vorschau: false }] },
        pruefe: (w) => (!nahe(w.x, T[rest], 0.05) ? { ok: false, hinweis: rest === 'c' ? 'Pythagoras: \\(c^2 = a^2 + b^2\\)' : 'Pythagoras oder eine weitere Winkelfunktion.' } : !nahe(w.b, T.beta, 0.01) ? { ok: false, hinweis: 'Winkelsumme: \\(\\alpha + \\beta + 90^\\circ = 180^\\circ\\)' } : { ok: true }),
        tipps: ['Pythagoras', '\\(\\beta = 90^\\circ - \\alpha\\)'],
        loesung: `\\(${rest} \\approx ${d2(T[rest])},\\ \\beta = ${T.beta}^\\circ\\)`, loesungWert: true, zusammenfassung: () => `\\(${rest} \\approx ${d2(T[rest])},\\ \\beta = ${T.beta}^\\circ\\)`,
      }),
    };
    reihe = ['fkt', 'wert', 'rest'];
  } else {
    // zwei Seiten gegeben, α gesucht
    const paar = wahl([['a', 'c'], ['b', 'c'], ['a', 'b']]);
    paar.forEach((k) => { T[k] = r1(T[k]); });
    if (paar.includes('c') && T[paar[0]] >= T.c) T.c = r1(T[paar[0]] + 1);
    const [x, y] = paar;
    const al = x === 'a' && y === 'c' ? Math.asin(T.a / T.c) : x === 'b' ? Math.acos(T.b / T.c) : Math.atan(T.a / T.b);
    T.alpha = al / RAD; T.beta = 90 - T.alpha;
    const rest = ['a', 'b', 'c'].find((k) => !paar.includes(k));
    T[rest] = rest === 'c' ? Math.hypot(T.a, T.b) : Math.sqrt(T.c ** 2 - T[paar.find((k) => k !== 'c')] ** 2);
    bekannt = [...paar]; gesucht = ['alpha'];
    const f = welcheFkt(x, y);
    S = {
      fkt: () => ({
        id: 'fkt', titel: 'Passende Funktion',
        frage: `Gegeben: \\(${x}\\) und \\(${y}\\), gesucht: \\(\\alpha\\). Welche Beziehung hilft?`,
        eingabe: { art: 'auswahl', optionen: FKT },
        pruefe: (w) => (w === f ? { ok: true, wert: w } : { ok: false, hinweis: 'Von \\(\\alpha\\) aus: \\(a\\) Gegenkathete, \\(b\\) Ankathete, \\(c\\) Hypotenuse.' }),
        tipps: ['Welche beiden Seiten kennst du – von \\(\\alpha\\) aus gesehen?'],
        loesung: FKT.find((z) => z.id === f).text, loesungWert: f, zusammenfassung: () => FKT.find((z) => z.id === f).text,
      }),
      alpha: () => ({
        id: 'alpha', titel: 'Winkel α',
        frage: 'Berechne \\(\\alpha\\) mit der Umkehrfunktion (auf eine Nachkommastelle).',
        eingabe: { art: 'felder', felder: [{ name: 'w', label: '\\alpha \\approx', nach: '^\\circ', vorschau: false }] },
        pruefe: (w) => (nahe(w.w, T.alpha, 0.06) ? { ok: true } : nahe(w.w, 90 - T.alpha, 0.06) ? { ok: false, hinweis: 'Das ist \\(\\beta\\). Seiten vertauscht?' } : nahe(w.w, al, 0.01) ? { ok: false, hinweis: 'Ergebnis im Bogenmaß – Rechner auf DEG.' } : { ok: false, hinweis: `\\(\\alpha = ${f}^{-1}(\\dots)\\)` }),
        tipps: [`\\(\\alpha = ${f}^{-1}\\left(\\frac{${f === 'cos' ? 'b' : 'a'}}{${f === 'tan' ? 'b' : 'c'}}\\right)\\)`],
        loesung: `\\(\\alpha \\approx ${d1(T.alpha)}^\\circ\\)`, loesungWert: true, zusammenfassung: () => `\\(\\alpha \\approx ${d1(T.alpha)}^\\circ\\)`,
      }),
      rest: () => ({
        id: 'rest', titel: `Seite ${rest}`,
        frage: `Berechne die fehlende Seite \\(${rest}\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'x', label: `${rest} \\approx`, vorschau: false }] },
        pruefe: (w) => (nahe(w.x, T[rest], 0.03) ? { ok: true } : { ok: false, hinweis: rest === 'c' ? '\\(c^2 = a^2 + b^2\\)' : `\\(${rest}^2 = c^2 - \\dots\\)` }),
        tipps: ['Pythagoras: \\(a^2 + b^2 = c^2\\)'],
        loesung: `\\(${rest} \\approx ${d2(T[rest])}\\)`, loesungWert: true, zusammenfassung: () => `\\(${rest} \\approx ${d2(T[rest])}\\)`,
      }),
    };
    reihe = ['fkt', 'alpha', 'rest'];
  }
  const gezeigt = new Set();
  const neuBild = () => bild(T, [...bekannt, ...(gezeigt.has('wert') ? gesucht : []), ...(gezeigt.has('alpha') ? ['alpha'] : [])].filter((v, i, l) => l.indexOf(v) === i), gesucht.filter((g) => !(gezeigt.has('wert') || gezeigt.has('alpha'))), true);
  return {
    text: 'Im rechtwinkligen Dreieck \\(ABC\\) ist \\(\\gamma = 90^\\circ\\).',
    tex: [...bekannt.map((k) => (GRIECH[k] ? `${GRIECH[k]} = ${String(T[k]).replace('.', '{,}')}^\\circ` : `${k} = ${String(T[k]).replace('.', '{,}')}\\,\\text{cm}`))],
    grafik: bild(T, bekannt, gesucht, true), werte: { T, bekannt, gesucht },
    nachSchritt: (sid) => { gezeigt.add(sid); const b = neuBild(); return { polygone: b.polygone, texte: b.texte, boegen: b.boegen }; },
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

// ---------- allgemeines Dreieck ----------
function allgemein() {
  const fall = wahl(['sws', 'sss', 'wsw']);
  let D;
  for (;;) {
    const a = r1(zufall(40, 110) / 10), b = r1(zufall(40, 110) / 10), g = zufall(35, 120);
    const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * RAD));
    const al = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / RAD;
    D = { a, b, c, alpha: al, beta: 180 - al - g, gamma: g };
    if (Math.min(D.alpha, D.beta) > 20) break;
  }
  let bekannt, gesucht, S, reihe;
  const fertig = [];
  if (fall === 'sss') D.c = r1(D.c);
  if (fall === 'sss') {
    // Winkel neu aus gerundeten Seiten
    D.gamma = Math.acos((D.a ** 2 + D.b ** 2 - D.c ** 2) / (2 * D.a * D.b)) / RAD;
    D.alpha = Math.acos((D.b ** 2 + D.c ** 2 - D.a ** 2) / (2 * D.b * D.c)) / RAD;
    D.beta = 180 - D.alpha - D.gamma;
  }
  if (fall === 'wsw') {
    // c, α, β gegeben
    D.c = r1(D.c); D.alpha = Math.round(D.alpha); D.beta = Math.round(D.beta); D.gamma = 180 - D.alpha - D.beta;
    D.a = (D.c * Math.sin(D.alpha * RAD)) / Math.sin(D.gamma * RAD);
    D.b = (D.c * Math.sin(D.beta * RAD)) / Math.sin(D.gamma * RAD);
  }
  const SAETZE = [{ id: 'sin', text: 'Sinussatz', formel: '\\(\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma}\\)' }, { id: 'cos', text: 'Kosinussatz', formel: '\\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\)' }];
  const satzSchritt = (soll, warum) => ({
    id: 'satz', titel: 'Passender Satz',
    frage: 'Welcher Satz hilft hier zuerst?',
    eingabe: { art: 'auswahl', optionen: SAETZE },
    pruefe: (w) => (w === soll ? { ok: true, wert: w } : { ok: false, hinweis: warum }),
    tipps: ['Sinussatz braucht ein Paar aus Seite und gegenüberliegendem Winkel.', `Sinussatz: ${SAETZE[0].formel}, Kosinussatz: ${SAETZE[1].formel}`],
    loesung: `${SAETZE.find((x) => x.id === soll).text}: ${SAETZE.find((x) => x.id === soll).formel}`, loesungWert: soll, zusammenfassung: () => `${SAETZE.find((x) => x.id === soll).text}: ${SAETZE.find((x) => x.id === soll).formel}`,
  });
  const wertSchritt = (id, k, titel2, tipp, tol = 0.03) => ({
    id, titel: titel2,
    frage: `Berechne \\(${GRIECH[k] || k}\\)${GRIECH[k] ? ' (auf eine Nachkommastelle)' : ' (auf zwei Nachkommastellen)'}.`,
    eingabe: { art: 'felder', felder: [{ name: 'x', label: `${GRIECH[k] || k} \\approx`, nach: GRIECH[k] ? '^\\circ' : '', vorschau: false }] },
    pruefe: (w) => (nahe(w.x, D[k], GRIECH[k] ? 0.06 : tol) ? { ok: true } : { ok: false, hinweis: tipp }),
    tipps: [tipp],
    loesung: `\\(${GRIECH[k] || k} \\approx ${GRIECH[k] ? `${d1(D[k])}^\\circ` : d2(D[k])}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(${GRIECH[k] || k} \\approx ${GRIECH[k] ? `${d1(D[k])}^\\circ` : d2(D[k])}\\)`,
  });
  if (fall === 'sws') {
    bekannt = ['a', 'b', 'gamma']; gesucht = ['c'];
    S = {
      satz: () => satzSchritt('cos', 'Kein Paar aus Seite und Gegenwinkel bekannt – also Kosinussatz.'),
      c: () => wertSchritt('c', 'c', 'Seite c', '\\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\), dann Wurzel ziehen.'),
      alpha: () => wertSchritt('alpha', 'alpha', 'Winkel α', '\\(\\sin\\alpha = \\frac{a \\cdot \\sin\\gamma}{c}\\) – oder Kosinussatz nach \\(\\cos\\alpha\\) umstellen.'),
    };
    reihe = ['satz', 'c', 'alpha'];
  } else if (fall === 'sss') {
    bekannt = ['a', 'b', 'c']; gesucht = ['gamma'];
    S = {
      satz: () => satzSchritt('cos', 'Nur Seiten bekannt – Kosinussatz nach dem Winkel umstellen.'),
      gamma: () => wertSchritt('gamma', 'gamma', 'Winkel γ', '\\(\\cos\\gamma = \\frac{a^2 + b^2 - c^2}{2ab}\\)'),
      alpha: () => wertSchritt('alpha', 'alpha', 'Winkel α', '\\(\\cos\\alpha = \\frac{b^2 + c^2 - a^2}{2bc}\\) oder Sinussatz.'),
    };
    reihe = ['satz', 'gamma', 'alpha'];
  } else {
    bekannt = ['c', 'alpha', 'beta']; gesucht = ['a'];
    S = {
      gamma: () => wertSchritt('gamma', 'gamma', 'Winkel γ', 'Winkelsumme im Dreieck: \\(180^\\circ\\).'),
      satz: () => satzSchritt('sin', 'Mit \\(\\gamma\\) kennst du ein Paar aus Seite \\(c\\) und Gegenwinkel – Sinussatz.'),
      a: () => wertSchritt('a', 'a', 'Seite a', '\\(a = \\frac{c \\cdot \\sin\\alpha}{\\sin\\gamma}\\)'),
    };
    reihe = ['gamma', 'satz', 'a'];
  }
  const gezeigt = new Set();
  const fmt = (k) => (GRIECH[k] ? `${GRIECH[k]} = ${String(+D[k].toFixed(1)).replace('.', '{,}')}^\\circ` : `${k} = ${String(+D[k].toFixed(1)).replace('.', '{,}')}\\,\\text{cm}`);
  const Dr = { ...D };
  for (const k of bekannt) Dr[k] = +D[k].toFixed(1);
  const neuBild = () => { const b = bild(Dr, [...bekannt, ...reihe.filter((r) => gezeigt.has(r) && r !== 'satz').map((r) => r)].filter((k) => k in D), gesucht.filter((g) => !gezeigt.has(g)), false); return b; };
  for (const k of ['a', 'b', 'c', 'alpha', 'beta', 'gamma']) if (!bekannt.includes(k)) Dr[k] = +D[k].toFixed(GRIECH[k] ? 1 : 2);
  return {
    text: 'Berechne die fehlenden Größen im Dreieck \\(ABC\\).',
    tex: bekannt.map(fmt),
    grafik: bild(Dr, bekannt, gesucht, false), werte: { D, fall, bekannt },
    nachSchritt: (sid) => { gezeigt.add(sid); const b = neuBild(); return { polygone: b.polygone, texte: b.texte, boegen: b.boegen }; },
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
