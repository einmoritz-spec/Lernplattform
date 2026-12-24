// Trainer: Ebenenformen umwandeln (Parameterform, drei Punkte, Koordinatenform, Spurpunkte)

import { zahlGleich, zahlWert, nichtNull } from '../gemeinsam.js';
import * as H from '../vektoren/hilfe.js';
import { merke } from '../../core/diagnose.js';
import { R, wahl, zufall, zv, zvNicht0, parallel, vTex, pTex, koordTex, liesVektor, gleich, pruefeVektor, koordFeld, pruefeKoord } from '../raum-gemeinsam.js';

export const titel = 'Ebenenformen umwandeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

const TUERKIS = '#0891b2', DUNKEL = '#0f172a', BLAU = '#2563eb', ROT = '#e11d48', LILA = '#7c3aed';
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const co = (v) => (v === 1 ? '' : v === -1 ? '-' : `${v}`);
const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
const kgv = (a, b) => Math.abs(a * b) / ggt(a, b);

function ablauf(reihe, S, info) {
  const fertig = [], gezeigt = new Set();
  const bild = () => info.bild(gezeigt);
  return {
    ...info.kopf, grafik: null,
    raum: { objekte: bild(), bereich: info.bereich || 6 },
    nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

const nSchritt = (u, v, n) => ({ _soll: n,
  id: 'n', titel: 'Normalenvektor',
  frage: 'Bestimme einen Normalenvektor – er steht senkrecht auf beiden Spannvektoren.',
  eingabe: { art: 'vektoren', vektoren: [{ name: 'n', label: '\\vec{n} =' }] },
  pruefe: (a) => {
    const ist = liesVektor(a, 'n');
    const r = pruefeVektor(ist, n, { vielfach: true });
    if (r.ok || ist.some((x) => !Number.isFinite(x))) return r;
    const k = R.kreuz(u, v);
    if (!R.istNull(ist) && parallel(ist, [k[0], -k[1], k[2]])) return { ok: false, hinweis: 'Die mittlere Koordinate des Kreuzprodukts hat das falsche Vorzeichen: \\(n_2 = u_3 v_1 - u_1 v_3\\).' };
    if (gleich(ist, u.map((x, i) => x * v[i]))) return { ok: false, hinweis: 'Das Kreuzprodukt ist nicht das Produkt der Koordinaten – jede Koordinate ist eine Differenz zweier Produkte.' };
    if (!R.istNull(ist) && (parallel(ist, u) || parallel(ist, v))) return { ok: false, hinweis: 'Das ist ein Spannvektor – er liegt in der Ebene. Der Normalenvektor steht senkrecht dazu.' };
    if (!R.istNull(ist) && Math.abs(R.skalar(ist, n)) < 1e-9) return { ok: false, hinweis: 'Dieser Vektor liegt in der Ebene (er lässt sich aus \\(\\vec{u}\\) und \\(\\vec{v}\\) kombinieren). Der Normalenvektor steht senkrecht zu beiden.' };
    const s1 = R.skalar(ist, u), s2 = R.skalar(ist, v);
    return { ok: false, hinweis: s1 && s2 ? 'Der Vektor steht auf keinem der beiden senkrecht.' : `Er steht nur auf ${s1 ? '\\(\\vec{v}\\)' : '\\(\\vec{u}\\)'} senkrecht.` };
  },
  tipps: ['Vektorprodukt \\(\\vec{u} \\times \\vec{v}\\)', '\\(\\begin{pmatrix} u_2v_3 - u_3v_2 \\\\ u_3v_1 - u_1v_3 \\\\ u_1v_2 - u_2v_1 \\end{pmatrix}\\)', `Erste Koordinate: \\(n_1 = ${kk(u[1])} \\cdot ${kk(v[2])} - ${kk(u[2])} \\cdot ${kk(v[1])}\\), dann zyklisch weiter.`],
  loesung: `\\(\\vec{u} \\times \\vec{v} = ${vTex(R.kreuz(u, v))}${R.betrag(R.sub(R.kreuz(u, v), n)) > 1e-9 ? ` \\;\\Rightarrow\\; \\vec{n} = ${vTex(n)}` : ''}\\)`,
  loesungWert: true, zusammenfassung: () => `\\(\\vec{n} = ${vTex(n)}\\)`,
});

const kSchritt = (n, d, A) => ({ _soll: [...n, d],
  id: 'koord', titel: 'Koordinatenform',
  frage: `Stelle die Koordinatenform auf. Setze dazu \\(${pTex(A, 'A')}\\) ein.`,
  eingabe: koordFeld(),
  pruefe: (w) => pruefeKoord(w, n, d),
  tipps: ['\\(n_1 x + n_2 y + n_3 z = d\\)', `\\(d = \\vec{n} \\cdot \\vec{a} = ${n[0]} \\cdot ${kk(A[0])} + ${kk(n[1])} \\cdot ${kk(A[1])} + ${kk(n[2])} \\cdot ${kk(A[2])}\\) (mit \\(\\vec{n} = ${vTex(n)}\\))`],
  loesung: `\\(E\\colon\\ ${koordTex(n, d)}\\)`, loesungWert: true, zusammenfassung: () => `\\(E\\colon\\ ${koordTex(n, d)}\\)`,
});

export const arten = [
  { id: 'parameter', titel: 'Parameterform → Koordinatenform' },
  { id: 'dreipunkte', titel: 'Ebene durch drei Punkte' },
  { id: 'spurpunkte', titel: 'Spurpunkte' },
  { id: 'zurueck', titel: 'Koordinatenform → Parameterform' },
  { id: 'normalenform', titel: 'Normalenform und Hesse-Form' },
];
export function neueAufgabe(stufe, art) {
  const ohne = !arten.some((x) => x.id === art) && art !== 'mix';
  const [a, st] = H.waehle(stufe, art, arten, ['parameter', 'dreipunkte', 'spurpunkte']);
  if (a === 'spurpunkte') return spurpunkte(ohne ? 'mittel' : st);
  if (a === 'zurueck') return zurueck(st);
  if (a === 'normalenform') return normalenform(st);
  return a === 'parameter' ? koordinaten('parameter', st) : koordinaten('dreipunkte', st);
}

function koordinaten(art, stufe) {
  if (art === 'parameter' && stufe === 'schwer') return geradeUndPunkt();
  for (;;) {
    const A = zv(-3, 3);
    let u = zvNicht0(-3, 3), v = zvNicht0(-3, 3);
    if (parallel(u, v)) continue;
    // leicht: Spannvektoren mit je einer Null bzw. Punkte auf den Koordinatenachsen
    if (stufe === 'leicht' && art === 'parameter' && (u.every(Boolean) || v.every(Boolean))) continue;
    let B = R.add(A, u), C = R.add(A, v);
    let P0 = A;
    if (stufe === 'leicht' && art === 'dreipunkte') {
      const [a, b, c] = [0, 1, 2].map(() => wahl([1, 2, 3, 4, -2, -3]));
      P0 = [a, 0, 0]; B = [0, b, 0]; C = [0, 0, c]; u = R.sub(B, P0); v = R.sub(C, P0);
    }
    const n = R.kuerzeVektor(R.kreuz(u, v));
    if (n.some((x) => Math.abs(x) > 16)) continue;
    const d = R.skalar(n, P0);
    if ([...B, ...C].some((x) => Math.abs(x) > 6)) continue;
    const punkte = art === 'dreipunkte';
    const S = {
      uv: () => spann(P0, B, C, u, v),
      n: () => nSchritt(u, v, n),
      koord: () => kSchritt(n, d, P0),
    };
    const reihe = punkte ? ['uv', 'n', 'koord'] : ['n', 'koord'];
    let D = null, drin = false;
    if (punkte && stufe === 'schwer') {
      drin = Math.random() < 0.5;
      D = R.add(R.add(P0, R.mal(u, wahl([-1, 2]))), R.mal(v, wahl([1, -1, 2])));
      if (!drin) D = R.add(D, [0, 1, 2].map((i) => (i === n.findIndex((x) => x) ? wahl([1, -1, 2]) : 0)));
      reihe.push('viert');
      S.viert = () => H.auswahlSchritt({ id: 'viert', titel: 'Vierter Punkt', frage: `Liegt auch \\(${pTex(D, 'D')}\\) in der Ebene?`, optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: drin ? 'ja' : 'nein',
        tipps: ['Punktprobe: Setze \\(D\\) in die Koordinatenform ein.', `Links kommt \\(${H.rechnung(n, D)}\\) heraus. Vergleiche mit \\(${d}\\).`], loesung: `\\(${H.rechnung(n, D)} ${drin ? '=' : `= ${R.skalar(n, D)} \\neq`} ${d}\\): ${drin ? 'Ja, die vier Punkte liegen in einer Ebene.' : 'Nein.'}` });
    }
    return ablauf(reihe, S, {
      kopf: {
        text: punkte ? 'Bestimme die Koordinatenform der Ebene durch die Punkte \\(A, B, C\\).' : 'Wandle die Ebene in Koordinatenform um.',
        tex: punkte ? [pTex(P0, 'A'), pTex(B, 'B'), pTex(C, 'C')] : `E\\colon\\ \\vec{x} = ${vTex(P0)} + r \\cdot ${vTex(u)} + s \\cdot ${vTex(v)}`,
        werte: { A: P0, u, v, n, d },
      },
      bild: (g) => [
        ...(g.has('koord') ? [{ art: 'ebene', n, d, farbe: TUERKIS, name: 'E' }] : []),
        { art: 'punkt', p: P0, farbe: DUNKEL, name: 'A' },
        ...(!punkte ? [{ art: 'vektor', von: P0, v: u, farbe: BLAU, name: 'u' }, { art: 'vektor', von: P0, v, farbe: ROT, name: 'v' }]
          : [{ art: 'punkt', p: B, farbe: DUNKEL, name: 'B' }, { art: 'punkt', p: C, farbe: DUNKEL, name: 'C' }, ...(g.has('uv') ? [{ art: 'vektor', von: P0, v: u, farbe: BLAU }, { art: 'vektor', von: P0, v, farbe: ROT }] : [])]),
        ...(g.has('n') ? [{ art: 'vektor', von: P0, v: R.mal(n, 2.5 / R.betrag(n)), farbe: LILA, name: 'n' }] : []),
      ],
    });
  }
}

// schwer: Ebene aus einer Geraden und einem Punkt
function geradeUndPunkt() {
  for (;;) {
    const A = zv(-3, 3), u = zvNicht0(-3, 3), Q = zv(-4, 4), v = R.sub(Q, A);
    if (R.istNull(v) || parallel(u, v)) continue;
    const n = R.kuerzeVektor(R.kreuz(u, v)), d = R.skalar(n, A);
    if (n.some((x) => Math.abs(x) > 12) || Math.abs(d) > 40) continue;
    return H.aufgabe({ text: 'Die Ebene \\(E\\) enthält die Gerade \\(g\\) und den Punkt \\(Q\\). Bestimme eine Koordinatenform.', tex: [`g\\colon\\ \\vec{x} = ${vTex(A)} + t \\cdot ${vTex(u)}`, pTex(Q, 'Q')],
      schritte: [
        H.vektoren({ id: 'v', titel: 'Zweiter Spannvektor', frage: 'Ein Spannvektor ist der Richtungsvektor von \\(g\\). Bestimme einen zweiten.', namen: [['v', '\\vec{v} =']], soll: [v], pruefe: (x) => (!R.istNull(x) && !parallel(x, u) && Math.abs(R.skalar(x, n)) < 1e-9 ? true : 'Verbinde einen Punkt von \\(g\\) mit \\(Q\\).'),
          tipps: ['Er führt von einem Punkt der Geraden zum Punkt \\(Q\\).', `\\(\\vec{v} = \\vec{q} - ${vTex(A)}\\)`], loesung: `z. B. \\(\\vec{v} = ${vTex(v)}\\)` }),
        nSchritt(u, v, n), kSchritt(n, d, A),
      ], objekte: [H.oGerade(A, u, 'g'), H.oPunkt(Q, 'Q'), H.oEbene(n, d, 'E', TUERKIS, 'koord')], werte: { A, u, v, n, d } });
  }
}

function spann(A, B, C, u, v) {
  return H.vektoren({ id: 'uv', titel: 'Spannvektoren', frage: 'Bestimme zwei Spannvektoren der Ebene.', namen: [['u', '\\vec{u} ='], ['v', '\\vec{v} =']], soll: [u, v],
    pruefe: (x, y) => {
      const n = R.kreuz(u, v);
      if (R.istNull(x) || R.istNull(y) || Math.abs(R.skalar(x, n)) > 1e-9 || Math.abs(R.skalar(y, n)) > 1e-9) return 'Spannvektoren sind Verbindungsvektoren der Punkte, z. B. \\(B - A\\) und \\(C - A\\).';
      return parallel(x, y) ? 'Die beiden Spannvektoren dürfen nicht parallel sein.' : true;
    },
    tipps: ['\\(\\overrightarrow{AB} = B - A\\)', `\\(\\overrightarrow{AB} = ${vTex(B)} - ${vTex(A)}\\), entsprechend \\(\\overrightarrow{AC} = C - A\\).`], loesung: `z. B. \\(\\vec{u} = ${vTex(u)},\\ \\vec{v} = ${vTex(v)}\\)` });
}

// Parametergleichung: jeder Punkt der Ebene und zwei nicht parallele Vektoren in der Ebene zählen
function paramSchritt(n, d, P0, u, v) {
  return H.vektoren({ id: 'param', titel: 'Parameterform', frage: 'Gib eine Parameterform \\(\\vec{x} = \\vec{a} + r\\vec{u} + s\\vec{v}\\) an.', namen: [['a', '\\vec{a} ='], ['u', '\\vec{u} ='], ['v', '\\vec{v} =']], soll: [P0, u, v],
    pruefe: (a, x, y) => {
      if (Math.abs(R.skalar(n, a) - d) > 1e-6) return 'Der Stützpunkt erfüllt die Ebenengleichung noch nicht.';
      if (R.istNull(x) || R.istNull(y) || Math.abs(R.skalar(n, x)) > 1e-6 || Math.abs(R.skalar(n, y)) > 1e-6) return 'Jeder Spannvektor muss senkrecht zum Normalenvektor sein (Skalarprodukt 0).';
      return parallel(x, y) ? 'Die beiden Spannvektoren dürfen nicht parallel sein.' : true;
    },
    tipps: ['Du brauchst drei Punkte der Ebene, die nicht auf einer Geraden liegen.', 'Wähle zwei Koordinaten frei und berechne die dritte. Die Spannvektoren sind die Verbindungsvektoren.'],
    loesung: `z. B. \\(\\vec{x} = ${vTex(P0)} + r ${vTex(u)} + s ${vTex(v)}\\) (viele andere Parameterformen sind auch richtig)` });
}

function zurueck(stufe) {
  let n, d, P0, u, v;
  if (stufe === 'schwer') {
    // eine Variable fehlt: Ebene parallel zu einer Achse
    const a = nichtNull(-4, 4), b = nichtNull(-4, 4), i = zufall(0, 2), j = (i + 1) % 3, k = (i + 2) % 3;
    n = [0, 0, 0]; n[j] = a; n[k] = b; P0 = [0, 0, 0]; P0[j] = zufall(-3, 3); d = a * P0[j];
    u = [0, 0, 0]; u[i] = 1; v = [0, 0, 0]; v[j] = b; v[k] = -a; v = R.kuerzeVektor(v);
  } else {
    // ganzzahlige Spurpunkte
    const s = [0, 1, 2].map(() => wahl([2, 3, 4, -2, -3, 6])), L = s.reduce((m, x) => kgv(m, x), 1);
    n = s.map((x) => L / x); d = L;
    const g = [...n, d].reduce((m, x) => ggt(m, x), 0); n = n.map((x) => x / g); d /= g;
    P0 = [s[0], 0, 0]; u = [-s[0], s[1], 0]; v = [-s[0], 0, s[2]];
  }
  const E = `E\\colon\\ ${koordTex(n, d)}`;
  const schritte = [paramSchritt(n, d, P0, u, v)];
  if (stufe === 'leicht') {
    const pts = [P0, R.add(P0, u), R.add(P0, v)];
    schritte.unshift(H.schritt({ id: 'sp', titel: 'Drei Punkte', frage: 'Bestimme die Spurpunkte: Wo schneidet \\(E\\) die \\(x\\)-, \\(y\\)- und \\(z\\)-Achse?', felder: ['x', 'y', 'z'].map((x, i) => ({ label: `${x} =`, soll: pts[i][i] })), tipps: ['Auf der \\(x\\)-Achse sind \\(y = z = 0\\).', `Setze jeweils die anderen beiden Variablen 0 in \\(${koordTex(n, d)}\\) ein.`], loesung: `\\(${pTex(pts[0], 'S_x')},\\ ${pTex(pts[1], 'S_y')},\\ ${pTex(pts[2], 'S_z')}\\)` }));
  }
  return H.aufgabe({ text: stufe === 'schwer' ? 'In der Gleichung fehlt eine Variable. Stelle trotzdem eine Parameterform auf.' : 'Wandle die Ebene in Parameterform um.', tex: E, schritte, objekte: [H.oEbene(n, d)], bereich: 7, werte: { n, d, P0, u, v } });
}

const NL = [[1, 2, 2, 3], [2, 1, 2, 3], [2, 2, 1, 3], [2, 3, 6, 7], [6, 2, 3, 7], [3, 6, 2, 7], [3, 4, 0, 5], [0, 3, 4, 5]];
function normalenform(stufe) {
  const [a, b, c, l] = wahl(NL);
  const n = [a, b, c].map((x) => x * wahl([1, -1]) + 0), A = zv(-3, 3), d = R.skalar(n, A);
  const NF = `E\\colon\\ \\left[\\vec{x} - ${vTex(A)}\\right] \\cdot ${vTex(n)} = 0`;
  const E = `E\\colon\\ ${koordTex(n, d)}`;
  const betrag = () => H.zahl({ id: 'betrag', titel: 'Länge des Normalenvektors', frage: 'Berechne \\(|\\vec{n}|\\).', label: '|\\vec{n}| =', soll: l, tipps: [`\\(\\vec{n} = ${vTex(n)}\\)`, `\\(\\sqrt{${H.quadrate(n)}}\\)`], loesung: `\\(|\\vec{n}| = ${l}\\)`, falsch: [{ werte: [l * l], hinweis: 'Noch die Wurzel ziehen.' }] });
  const hesse = () => {
    const soll = [...n, d].map((x) => x / l);
    return H.frei({ id: 'hesse', titel: 'Hessesche Normalform', frage: 'Gib die Hessesche Normalform \\(ax + by + cz = e\\) an (Brüche oder zwei Nachkommastellen).', felder: ['a', 'b', 'c', 'e'].map((x, i) => ({ label: `${x} =`, soll: soll[i] })),
      pruefe: (w) => (H.gleich(w, soll, 0.006) || H.gleich(w, soll.map((x) => -x), 0.006) ? true : H.parallel(w.slice(0, 3), n) ? 'Die Richtung passt. Teile die ganze Gleichung, auch die rechte Seite, durch \\(|\\vec{n}|\\).' : null),
      tipps: ['Die Koordinatenform wird durch die Länge des Normalenvektors geteilt.', `Teile \\(${koordTex(n, d)}\\) durch \\(${l}\\).`], loesung: `\\(\\frac{1}{${l}}\\left(${H.linear(n)} - ${H.kk(d)}\\right) = 0\\)` });
  };
  const obj = [H.oEbene(n, d), H.oPunkt(A, 'A')];
  if (stufe === 'leicht') {
    return H.aufgabe({ text: 'Die Ebene ist in Normalenform gegeben. Wandle sie in Koordinatenform um.', tex: NF, schritte: [
      H.zahl({ id: 'd', titel: 'Rechte Seite', frage: `\\(E\\colon\\ ${H.linear(n)} = d\\). Bestimme \\(d\\).`, label: 'd =', soll: d, tipps: ['Ausmultiplizieren: \\(\\vec{x} \\cdot \\vec{n} - \\vec{a} \\cdot \\vec{n} = 0\\).', `\\(d = ${H.rechnung(A, n)}\\)`], loesung: `\\(d = \\vec{a} \\cdot \\vec{n} = ${d}\\)` }),
      H.auswahlSchritt({ id: 'p', titel: 'Punktprobe', frage: `Liegt \\(${pTex(R.add(A, n), 'P')}\\) in \\(E\\)?`, optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: 'nein', tipps: ['Setze \\(P\\) in die Koordinatenform ein.', 'Rechne die linke Seite mit den Koordinaten von \\(P\\) aus und vergleiche mit der rechten.'], loesung: `Nein: links ergibt sich \\(${R.skalar(n, R.add(A, n))} \\neq ${d}\\).` }),
    ], objekte: obj, werte: { n, d } });
  }
  if (stufe === 'mittel') {
    return H.aufgabe({ text: 'Bringe die Ebene in die Hessesche Normalform.', tex: E, schritte: [betrag(), hesse()], objekte: obj, werte: { n, d } });
  }
  let u, v;
  do { u = R.kuerzeVektor(R.kreuz(n, zvNicht0(-2, 2))); v = R.kuerzeVektor(R.kreuz(n, zvNicht0(-2, 2))); } while (R.istNull(u) || R.istNull(v) || parallel(u, v) || [...u, ...v].some((x) => Math.abs(x) > 9));
  const Q = zv(-4, 4), dist = Math.abs(R.skalar(n, Q) - d) / l;
  return H.aufgabe({ text: 'Bestimme die Hessesche Normalform und damit den Abstand des Punktes \\(Q\\) von \\(E\\).', tex: [`E\\colon\\ \\vec{x} = ${vTex(A)} + r \\cdot ${vTex(u)} + s \\cdot ${vTex(v)}`, pTex(Q, 'Q')], schritte: [
    nSchritt(u, v, R.kuerzeVektor(n)), kSchritt(n, d, A), hesse(),
    H.zahl({ id: 'dist', titel: 'Abstand', frage: `Wie weit ist \\(Q\\) von \\(E\\) entfernt?${Number.isInteger(dist) ? '' : ' Runde auf zwei Nachkommastellen.'}`, label: 'd =', soll: dist, tipps: ['Setze \\(Q\\) in die linke Seite der Hesse-Form ein und bilde den Betrag der Differenz zur rechten.', `\\(\\frac{|${R.skalar(n, Q)} - ${H.kk(d)}|}{${l}}\\)`], loesung: `\\(d = \\frac{|${R.skalar(n, Q)} - ${H.kk(d)}|}{${l}} ${R.ungefaehr(dist)} ${H.z(dist, 2)}\\)` }),
  ], objekte: [...obj, H.oPunkt(Q, 'Q', ROT)], werte: { n, d } });
}

function spurpunkte(stufe) {
  if (stufe === 'schwer') return spurSchwer();
  const werte = stufe === 'leicht' ? [2, 3, 4, 6] : [-6, -4, -3, -2, 2, 3, 4, 6];
  const a = wahl(werte), b = wahl(werte), c = wahl(werte);
  const L = kgv(kgv(a, b), c);
  const n = [L / a, L / b, L / c], d = L;
  const g = Math.abs([...n, d].reduce((x, y) => ggt(x, y), 0)) || 1;
  const nn = n.map((x) => x / g), dd = d / g;
  const achsen = [['x', a, [a, 0, 0]], ['y', b, [0, b, 0]], ['z', c, [0, 0, c]]];
  const S = {
    sp: () => ({ _soll: [a, b, c],
      id: 'sp', titel: 'Spurpunkte',
      frage: 'Wo schneidet die Ebene die Koordinatenachsen? Setze jeweils zwei Koordinaten 0.',
      eingabe: { art: 'felder', felder: achsen.map(([x]) => ({ name: x, label: `S_${x}\\colon\\ ${x} =`, vorschau: false })) },
      pruefe: (w) => {
        const falsch = achsen.filter(([x, wert]) => !zahlGleich(w[x], wert)).map(([x]) => x);
        if (falsch.length) {
          const f = falsch[0], idx = 'xyz'.indexOf(f), val = zahlWert(w[f]), c = nn[idx];
          if (Math.abs(c) !== 1 && Math.abs(val - dd) < 0.011) return { ok: false, hinweis: `\\(S_${f}\\): Das ist die rechte Seite. Noch durch den Koeffizienten \\(${c}\\) teilen.` };
          if (Math.abs(c) !== 1 && Math.abs(val - c) < 0.011) return { ok: false, hinweis: `\\(S_${f}\\): Das ist der Koeffizient. Gesucht ist die Lösung von \\(${co(c)}${f} = ${dd}\\).` };
          const wert = achsen[idx][1];
          const andere = achsen.filter(([x]) => x !== f).some(([, wv]) => Math.abs(val - wv) < 0.011);
          if (andere) return { ok: false, hinweis: `\\(S_${f}\\): Das ist der Wert einer anderen Achse. Für \\(S_${f}\\) setzt du die anderen beiden Koordinaten 0 und löst nach \\(${f}\\).` };
          merke({ art: 'zahl', a: val, b: wert });
        }
        return falsch.length ? { ok: false, hinweis: `\\(S_${falsch[0]}\\): Setze die anderen beiden Koordinaten 0 und löse nach \\(${falsch[0]}\\).` } : { ok: true };
      },
      tipps: [`Für \\(S_x\\): \\(y = z = 0 \\Rightarrow ${co(nn[0])}x = ${dd}\\)`, `Entsprechend \\(S_y\\): \\(${co(nn[1])}y = ${dd}\\) und \\(S_z\\): \\(${co(nn[2])}z = ${dd}\\) – jeweils durch den Koeffizienten teilen.`],
      loesung: `\\(${achsen.map(([x, , p]) => pTex(p, `S_${x}`)).join(',\\ ')}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${achsen.map(([x, , p]) => pTex(p, `S_${x}`)).join(',\\ ')}\\)`,
    }),
    n: () => ({ _soll: nn,
      id: 'n', titel: 'Normalenvektor ablesen',
      frage: 'Lies einen Normalenvektor ab.',
      eingabe: { art: 'vektoren', vektoren: [{ name: 'n', label: '\\vec{n} =' }] },
      pruefe: (w) => pruefeVektor(liesVektor(w, 'n'), nn, { vielfach: true }),
      tipps: ['Die Zahlen vor \\(x, y, z\\).', `In \\(${koordTex(nn, dd)}\\) gehört jeder Koeffizient zu einer Variablen: ohne Zahl davor steht eine 1, mit Minus davor eine −1. Die rechte Seite gehört nicht zu \\(\\vec{n}\\).`],
      loesung: `\\(\\vec{n} = ${vTex(nn)}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\vec{n} = ${vTex(nn)}\\)`,
    }),
  };
  return ablauf(['n', 'sp'], S, {
    kopf: { text: 'Bestimme Normalenvektor und Spurpunkte der Ebene.', tex: `E\\colon\\ ${koordTex(nn, dd)}`, werte: { n: nn, d: dd, achsen } },
    bild: (gz) => [
      ...(gz.has('sp') ? [{ art: 'dreieck', ecken: achsen.map((x) => x[2]), farbe: LILA }] : [{ art: 'ebene', n: nn, d: dd, farbe: TUERKIS, name: 'E' }]),
      ...(gz.has('sp') ? achsen.map(([x, , p]) => ({ art: 'punkt', p, farbe: DUNKEL, name: `S${x}`, lot: false })) : []),
    ],
    bereich: 7,
  });
}

// schwer: Spurpunkte mit Brüchen, dazu eine Spurgerade
function spurSchwer() {
  const n = [0, 1, 2].map(() => wahl([2, 3, 4, 5, -2, -3, -4])), d = nichtNull(-12, 12);
  const w = n.map((k) => d / k);
  if (w.every(Number.isInteger)) return spurSchwer();
  const Sx = [w[0], 0, 0], v = R.kuerzeVektor([-n[1], n[0], 0]);
  return H.aufgabe({ text: 'Bestimme die Spurpunkte und die Spurgerade in der \\(xy\\)-Ebene.', tex: `E\\colon\\ ${koordTex(n, d)}`, schritte: [
    H.schritt({ id: 'sp', titel: 'Spurpunkte', frage: 'Wo schneidet \\(E\\) die Koordinatenachsen? Gib Brüche oder zwei Nachkommastellen an.', felder: ['x', 'y', 'z'].map((x, i) => ({ label: `S_${x}\\colon\\ ${x} =`, soll: w[i] })), tipps: ['Setze jeweils die anderen beiden Koordinaten 0.', `\\(${H.linear([n[0]], ['x'])} = ${d}\\), entsprechend für \\(y\\) und \\(z\\).`], loesung: `\\(x = ${H.bruch(d, n[0])},\\ y = ${H.bruch(d, n[1])},\\ z = ${H.bruch(d, n[2])}\\)` }),
    H.geradeSchritt({ id: 'spg', titel: 'Spurgerade', frage: 'Gib eine Gleichung der Spurgeraden an, in der \\(E\\) die \\(xy\\)-Ebene schneidet.', p: Sx, v, name: 's', tipps: ['Die Spurgerade verläuft durch \\(S_x\\) und \\(S_y\\).', `Stützpunkt \\(S_x\\), Richtung von \\(S_x\\) nach \\(S_y\\). Die \\(z\\)-Koordinaten sind 0.`] }),
  ], objekte: [H.oEbene(n, d), H.oGerade(Sx, v, 's', ROT, 'spg')], bereich: 7, werte: { n, d } });
}

export { zufall };
