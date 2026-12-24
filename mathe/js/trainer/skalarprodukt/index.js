// Trainer: Skalarprodukt – Berechnung, Orthogonalität, Winkel, Parameter

import * as H from '../vektoren/hilfe.js';
const { wahl, zufall, nichtNull, vt, P, z, kk, sub, dot, laenge, zahl, vektor, auswahlSchritt, aufgabe, rechnung, oVektor, BLAU, ROT, GRUEN } = H;

export const titel = 'Skalarprodukt und Winkel';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'winkel', titel: 'Winkel zwischen Vektoren' },
  { id: 'orthogonal', titel: 'Orthogonalität prüfen' },
  { id: 'parameter', titel: 'Parameter und rechter Winkel' },
];

const uv = (u, v) => [`\\vec{u} = ${vt(u)}`, `\\vec{v} = ${vt(v)}`];
const dotSchritt = (u, v, id = 'sp', a = 'u', b = 'v') => zahl({
  id, titel: 'Skalarprodukt', frage: `Berechne \\(\\vec{${a}} \\cdot \\vec{${b}}\\).`, label: `\\vec{${a}} \\cdot \\vec{${b}} =`, soll: dot(u, v),
  tipps: [`Komponentenweise multiplizieren, dann addieren: \\(${a}_1${b}_1 + ${a}_2${b}_2 + ${a}_3${b}_3\\).`, `\\(${rechnung(u, v)}\\)`], loesung: `\\(${rechnung(u, v)} = ${dot(u, v)}\\)`,
});
const janein = (id, frage, ja, tipps, loesung) => auswahlSchritt({ id, titel: 'Senkrecht?', frage, optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: ja ? 'ja' : 'nein', tipps, loesung });

// Paare mit bekanntem Winkel, danach Koordinaten vertauschen, Vorzeichen drehen, strecken
const BASIS = [[[1, 1, 0], [1, 0, 0], 45], [[1, 1, 0], [1, 0, 1], 60], [[1, 1, 0], [-1, 1, 0], 90], [[1, 1, 0], [-1, 0, 1], 120], [[1, 0, 0], [-1, 1, 0], 135], [[1, 1, 1], [1, 1, -2], 90], [[2, 1, 1], [1, -1, 2], 60], [[2, 1, -1], [-1, 1, 2], 120]];
function winkelPaar() {
  const [u0, v0, w] = wahl(BASIS), p = [0, 1, 2].map((i) => [Math.random(), i]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const s = [wahl([1, -1]), wahl([1, -1]), wahl([1, -1])], a = zufall(1, 3), b = zufall(1, 3);
  const um = (x, f) => p.map((i, j) => f * x[i] * s[j] + 0);
  return { u: um(u0, a), v: um(v0, b), w };
}

function winkel(stufe) {
  if (stufe === 'leicht') {
    const typ = wahl(['spitz', 'recht', 'stumpf']);
    let u, v;
    do {
      u = [zufall(-4, 4), zufall(-4, 4), zufall(-2, 2)]; v = [zufall(-4, 4), zufall(-4, 4), zufall(-2, 2)];
      if (typ === 'recht') v = [-u[1], u[0], 0];
    } while (H.nullv(u) || H.nullv(v) || (typ === 'spitz' && dot(u, v) <= 0) || (typ === 'stumpf' && dot(u, v) >= 0) || H.parallel(u, v));
    return aufgabe({ text: 'Welche Art von Winkel schließen die Vektoren ein?', tex: uv(u, v), objekte: [oVektor(u, 'u'), oVektor(v, 'v', ROT)], schritte: [dotSchritt(u, v),
      auswahlSchritt({ id: 'art', titel: 'Art des Winkels', frage: 'Ist der Winkel zwischen \\(\\vec{u}\\) und \\(\\vec{v}\\) spitz, recht oder stumpf?', optionen: [{ id: 'spitz', text: 'spitz' }, { id: 'recht', text: 'recht' }, { id: 'stumpf', text: 'stumpf' }], soll: typ,
        tipps: ['Entscheidend ist das Vorzeichen des Skalarprodukts.', 'Positiv: spitz. Null: rechter Winkel. Negativ: stumpf.'], loesung: `\\(\\vec{u} \\cdot \\vec{v} = ${dot(u, v)}\\): Der Winkel ist ${typ === 'recht' ? 'ein rechter' : typ}.` })] });
  }
  if (stufe === 'mittel') {
    const { u, v, w } = winkelPaar();
    const opt = [45, 60, 90, 120, 135];
    return aufgabe({ text: 'Berechne den Winkel zwischen den Vektoren.', tex: uv(u, v), objekte: [oVektor(u, 'u'), oVektor(v, 'v', ROT)], schritte: [dotSchritt(u, v),
      auswahlSchritt({ id: 'w', titel: 'Winkel', frage: 'Wie groß ist der Winkel \\(\\varphi\\) zwischen den Vektoren?', optionen: opt.map((x) => ({ id: String(x), text: `\\(${x}^\\circ\\)` })), soll: String(w),
        tipps: ['\\(\\cos\\varphi = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|}\\)', `\\(|\\vec{u}| = \\sqrt{${dot(u, u)}}\\), \\(|\\vec{v}| = \\sqrt{${dot(v, v)}}\\)`], loesung: `\\(\\cos\\varphi = \\frac{${dot(u, v)}}{\\sqrt{${dot(u, u)}} \\cdot \\sqrt{${dot(v, v)}}} \\Rightarrow \\varphi = ${w}^\\circ\\)` })] });
  }
  let u, v;
  do { u = H.zvek0(-4, 5); v = H.zvek0(-4, 5); } while (H.parallel(u, v) || dot(u, v) === 0);
  const w = (Math.acos(dot(u, v) / laenge(u) / laenge(v)) * 180) / Math.PI;
  return aufgabe({ text: 'Berechne den Winkel zwischen den Vektoren.', tex: uv(u, v), objekte: [oVektor(u, 'u'), oVektor(v, 'v', ROT)], schritte: [dotSchritt(u, v),
    H.schritt({ id: 'betr', titel: 'Beträge', frage: 'Berechne die Längen beider Vektoren. Runde auf zwei Nachkommastellen.', felder: [{ label: '|\\vec{u}| \\approx', soll: laenge(u) }, { label: '|\\vec{v}| \\approx', soll: laenge(v) }],
      tipps: ['\\(|\\vec{u}| = \\sqrt{u_1^2 + u_2^2 + u_3^2}\\)', `\\(\\sqrt{${H.quadrate(u)}}\\) und \\(\\sqrt{${H.quadrate(v)}}\\)`], loesung: `\\(|\\vec{u}| = ${H.wurzelTex(dot(u, u))},\\quad |\\vec{v}| = ${H.wurzelTex(dot(v, v))}\\)`, falsch: [{ werte: [dot(u, u), dot(v, v)], hinweis: 'Noch die Wurzel ziehen.' }] }),
    zahl({ id: 'w', titel: 'Winkel', frage: 'Wie groß ist der Winkel \\(\\varphi\\)? Runde auf eine Nachkommastelle (Grad).', label: '\\varphi \\approx', soll: w, tol: 0.11,
      tipps: ['\\(\\cos\\varphi = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|}\\)', 'Rechne mit den ungerundeten Wurzeln und nimm \\(\\cos^{-1}\\) (Rechner auf DEG).'], loesung: `\\(\\cos\\varphi = \\frac{${dot(u, v)}}{\\sqrt{${dot(u, u)}} \\cdot \\sqrt{${dot(v, v)}}} \\Rightarrow \\varphi \\approx ${z(w, 1)}^\\circ\\)`,
      falsch: [{ werte: [180 - w], hinweis: 'Prüfe das Vorzeichen des Skalarprodukts.' }, { werte: [(w * Math.PI) / 180], hinweis: 'Das ist das Bogenmaß. Stelle den Rechner auf DEG.' }] })] });
}

// ein zu u senkrechter ganzzahliger Vektor
const senkrechtZu = (u) => { let v; do v = H.kreuz(u, H.zvek(-2, 2)); while (H.nullv(v) || v.some((x) => Math.abs(x) > 9)); return H.kuerze(v); };

function orthogonal(stufe) {
  if (stufe === 'leicht') {
    const orth = Math.random() < 0.5;
    const u = [nichtNull(-4, 4), nichtNull(-4, 4), zufall(-3, 3)];
    let v = [-u[1], u[0], 0].map((x) => x * wahl([1, 2]) + 0);
    if (!orth) do v = [zufall(-4, 4), zufall(-4, 4), zufall(-2, 2)]; while (dot(u, v) === 0);
    return aufgabe({ text: 'Gegeben sind zwei Vektoren.', tex: uv(u, v), schritte: [dotSchritt(u, v),
      janein('o', 'Stehen die Vektoren senkrecht aufeinander?', orth, ['Senkrecht genau dann, wenn das Skalarprodukt \\(0\\) ist.', `Eben berechnet: \\(\\vec{u} \\cdot \\vec{v} = ${dot(u, v)}\\).`], orth ? 'Das Skalarprodukt ist \\(0\\): orthogonal.' : 'Das Skalarprodukt ist nicht \\(0\\): nicht orthogonal.')] });
  }
  if (stufe === 'mittel') {
    const rechts = Math.random() < 0.6, ecke = wahl(['A', 'B', 'C']);
    const X = H.zvek(-3, 3); let u, v;
    do { u = H.zvek0(-3, 3); v = rechts ? senkrechtZu(u) : H.zvek0(-3, 3); } while (H.parallel(u, v) || (!rechts && dot(u, v) === 0));
    const rest = ['A', 'B', 'C'].filter((x) => x !== ecke), p = { [ecke]: X, [rest[0]]: H.add(X, u), [rest[1]]: H.add(X, v) };
    const [a, b] = [`${ecke}${rest[0]}`, `${ecke}${rest[1]}`];
    return aufgabe({ text: `Hat das Dreieck \\(ABC\\) bei \\(${ecke}\\) einen rechten Winkel?`, tex: ['A', 'B', 'C'].map((n) => P(n, p[n])),
      objekte: ['A', 'B', 'C'].map((n) => H.oPunkt(p[n], n)),
      schritte: [
        H.schritt({ id: 'vek', titel: 'Vektoren', frage: `Berechne \\(\\overrightarrow{${a}}\\) und \\(\\overrightarrow{${b}}\\).`, felder: [...u.map((x, i) => ({ label: `${a}_${i + 1} =`, soll: x })), ...v.map((x, i) => ({ label: `${b}_${i + 1} =`, soll: x }))],
          tipps: ['Beide Vektoren starten an der fraglichen Ecke: Spitze minus Fuß.', `\\(\\overrightarrow{${a}} = ${rest[0]} - ${ecke}\\), \\(\\overrightarrow{${b}} = ${rest[1]} - ${ecke}\\)`], loesung: `\\(\\overrightarrow{${a}} = ${vt(u)},\\ \\overrightarrow{${b}} = ${vt(v)}\\)` }),
        zahl({ id: 'sp', titel: 'Skalarprodukt', frage: `Berechne \\(\\overrightarrow{${a}} \\cdot \\overrightarrow{${b}}\\).`, label: `\\overrightarrow{${a}} \\cdot \\overrightarrow{${b}} =`, soll: dot(u, v), tipps: ['Paarweise multiplizieren und addieren.', `\\(${rechnung(u, v)}\\)`], loesung: `\\(${rechnung(u, v)} = ${dot(u, v)}\\)` }),
        janein('r', `Hat das Dreieck bei \\(${ecke}\\) einen rechten Winkel?`, rechts, ['Skalarprodukt \\(= 0\\) heißt rechter Winkel.', `Das Skalarprodukt ist \\(${dot(u, v)}\\).`], rechts ? 'Ja, das Skalarprodukt ist \\(0\\).' : 'Nein, das Skalarprodukt ist nicht \\(0\\).'),
      ] });
  }
  let a, b, n;
  do { a = H.zvek0(-3, 3); b = H.zvek0(-3, 3); n = H.kuerze(H.kreuz(a, b)); } while (H.nullv(n) || n.some((x) => Math.abs(x) > 9) || !n[2]);
  return aufgabe({ text: 'Gesucht ist ein Vektor, der auf beiden Vektoren senkrecht steht.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`], objekte: [oVektor(a, 'a'), oVektor(b, 'b', ROT), oVektor(n, 'n', GRUEN, [0, 0, 0], 'n')],
    schritte: [vektor({ id: 'n', titel: 'Senkrechter Vektor', frage: 'Gib einen Vektor \\(\\vec{n} \\neq \\vec{0}\\) an, der zu \\(\\vec{a}\\) und \\(\\vec{b}\\) orthogonal ist.', name: 'n', soll: n, vielfach: true,
      tipps: ['Beide Skalarprodukte \\(\\vec{a} \\cdot \\vec{n}\\) und \\(\\vec{b} \\cdot \\vec{n}\\) müssen \\(0\\) sein.', `\\(${H.linear(a, ['n_1', 'n_2', 'n_3'])} = 0\\) und \\(${H.linear(b, ['n_1', 'n_2', 'n_3'])} = 0\\). Wähle eine Koordinate frei und löse, oder nimm das Vektorprodukt.`],
      loesung: `z. B. \\(\\vec{n} = ${vt(n)}\\) (jedes Vielfache ist auch richtig)` }),
    zahl({ id: 'probe', titel: 'Länge', frage: `Ein senkrechter Vektor ist zum Beispiel \\(${vt(n)}\\). Welche Länge hat er? Runde auf zwei Nachkommastellen.`, label: '|\\vec{n}| \\approx', soll: laenge(n), tipps: ['\\(|\\vec{n}| = \\sqrt{n_1^2 + n_2^2 + n_3^2}\\)', `\\(\\sqrt{${H.quadrate(n)}}\\)`], loesung: `\\(|\\vec{n}| = ${H.wurzelTex(dot(n, n))}\\)` })] });
}

function parameter(stufe) {
  if (stufe === 'schwer') {
    // t² + c = 0 mit zwei Lösungen
    const k = zufall(1, 4), a = nichtNull(-4, 4), b = nichtNull(-3, 3), c = -k * k - a * b;
    const d = nichtNull(-3, 3), rest = c % d === 0 ? [d, c / d] : [1, c];
    return aufgabe({ text: 'Für welche Werte von \\(t\\) stehen die Vektoren senkrecht aufeinander?', tex: [`\\vec{u} = ${vt(['t', a, rest[0]])}`, `\\vec{v} = ${vt(['t', b, rest[1]])}`],
      schritte: [zahl({ id: 'c0', titel: 'Skalarprodukt ansetzen', frage: '\\(\\vec{u} \\cdot \\vec{v}\\) hat die Form \\(t^2 + c\\). Bestimme \\(c\\).', label: 'c =', soll: -k * k,
        tipps: ['Die erste Koordinate liefert \\(t \\cdot t = t^2\\), die anderen beiden nur Zahlen.', `\\(c = ${kk(a)} \\cdot ${kk(b)} + ${kk(rest[0])} \\cdot ${kk(rest[1])}\\)`], loesung: `\\(\\vec{u} \\cdot \\vec{v} = t^2 ${H.vz(-k * k)}\\)` }),
      H.zweiZahlen({ id: 't', titel: 'Parameter', frage: 'Setze das Skalarprodukt gleich 0. Gib beide Lösungen an.', namen: ['t_1', 't_2'], soll: [k, -k], tipps: ['Senkrecht heißt \\(\\vec{u} \\cdot \\vec{v} = 0\\).', `\\(t^2 = ${k * k}\\). Denk an beide Vorzeichen.`], loesung: `\\(t^2 = ${k * k} \\Rightarrow t_1 = ${k},\\ t_2 = ${-k}\\)` })] });
  }
  const u = [nichtNull(-4, 4), nichtNull(-4, 4), stufe === 'leicht' ? 1 : wahl([-3, -2, 2, 3])];
  let p, q;
  do { p = nichtNull(-4, 4); q = stufe === 'leicht' ? 0 : nichtNull(-4, 4); } while ((p * u[0] + q * u[1]) % u[2] !== 0 || p * u[0] + q * u[1] === 0);
  const s = u[0] * p + u[1] * q, t = -s / u[2];
  return aufgabe({ text: 'Für welchen Wert von \\(t\\) stehen die Vektoren senkrecht aufeinander?', tex: [`\\vec{u} = ${vt(u)}`, `\\vec{v} = ${vt([p, q, 't'])}`],
    schritte: [
      zahl({ id: 'c0', titel: 'Skalarprodukt ansetzen', frage: '\\(\\vec{u} \\cdot \\vec{v}\\) hat die Form „Zahl \\(+\\) Zahl \\(\\cdot\\, t\\)“. Welche Zahl steht ohne \\(t\\)?', label: '\\text{Zahl ohne } t =', soll: s,
        tipps: ['Multipliziere die ersten beiden Koordinaten und addiere.', `\\(${kk(u[0])} \\cdot ${kk(p)} + ${kk(u[1])} \\cdot ${kk(q)}\\)`], loesung: `\\(\\vec{u} \\cdot \\vec{v} = ${s} ${u[2] === 1 ? '+ t' : `${H.vz(u[2])}t`}\\)` }),
      zahl({ id: 't', titel: 'Parameter', frage: 'Setze \\(\\vec{u} \\cdot \\vec{v} = 0\\) und löse nach \\(t\\).', label: 't =', soll: t,
        tipps: ['Senkrecht heißt Skalarprodukt \\(0\\).', `\\(${s} ${u[2] === 1 ? '+ t' : `${H.vz(u[2])}t`} = 0\\)`], loesung: `\\(${s} ${u[2] === 1 ? '+ t' : `${H.vz(u[2])}t`} = 0 \\Rightarrow t = ${t}\\)`, falsch: [{ werte: [-t], hinweis: 'Achte beim Umstellen auf das Vorzeichen.' }] }),
    ] });
}

const BAU = { winkel, orthogonal, parameter };
export function neueAufgabe(stufe, art) {
  const [a, s] = H.waehle(stufe, art, arten, ['winkel', 'orthogonal', 'parameter']);
  return BAU[a](s);
}
