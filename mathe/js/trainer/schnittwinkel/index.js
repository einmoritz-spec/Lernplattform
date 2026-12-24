// Trainer: Schnittwinkel und Spiegeln
import * as H from '../vektoren/hilfe.js';

export const titel = 'Schnittwinkel und Spiegeln';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'gg', titel: 'Winkel zwischen zwei Geraden' },
  { id: 'ge', titel: 'Winkel zwischen Gerade und Ebene' },
  { id: 'ee', titel: 'Winkel zwischen zwei Ebenen' },
  { id: 'spiegeln', titel: 'Punkte spiegeln' },
];

const { wahl, zufall, nichtNull, add, sub, mal, dot, laenge, P, vt, kk, z, quadrate } = H;
const GRAD = 180 / Math.PI;
const zvek0 = (k) => H.zvek0(-k, k);
const wz = (v) => H.wurzelTex(dot(v, v));

// Winkel auf eine Nachkommastelle; genauere Eingaben zählen auch
function winkel({ frage, soll, tipps, loesung, falsch = [] }) {
  return H.frei({ id: 'w', titel: 'Winkel', frage: `${frage} Runde auf eine Nachkommastelle.`, felder: [{ label: '\\alpha \\approx', soll, nach: '^\\circ' }], tipps, loesung,
    pruefe: ([x]) => {
      if (Math.abs(x - soll) <= 0.0501) return true;
      const f = falsch.find(([w]) => Math.abs(x - w) <= 0.0501);
      if (f) return f[1];
      if (Math.abs(x - soll / GRAD) < 0.02) return 'Der Taschenrechner steht auf Bogenmaß. Stelle ihn auf Grad (DEG).';
      return null;
    } });
}
const cosFalsch = (w) => [[180 - w, 'Das ist der stumpfe Winkel. Der Schnittwinkel ist höchstens 90°: Nimm den Betrag im Zähler.'], [90 - w, 'Hier gehört der Kosinus hin, nicht der Sinus.']].filter(([x]) => Math.abs(x - w) > 0.2);
const sinFalsch = (w) => [[90 - w, 'Das ist der Winkel zum Normalenvektor. Bei Gerade und Ebene nimmst du den Sinus.']].filter(([x]) => Math.abs(x - w) > 0.2);
const skalar = (a, b, na = 'u', nb = 'v', frage) => H.zahl({ id: 's', titel: 'Skalarprodukt', frage: frage || `Berechne \\(\\vec{${na}} \\cdot \\vec{${nb}}\\).`, label: `\\vec{${na}} \\cdot \\vec{${nb}} =`, soll: dot(a, b),
  tipps: ['Gleiche Koordinaten malnehmen, dann alles addieren.', `\\(${H.rechnung(a, b)}\\)`], loesung: `\\(${H.rechnung(a, b)} = ${dot(a, b)}\\)` });
const cosW = (a, b) => Math.acos(Math.min(1, Math.abs(dot(a, b)) / (laenge(a) * laenge(b)))) * GRAD;
const cosTex = (a, b, w) => `\\(\\cos\\alpha = \\frac{|${dot(a, b)}|}{\\sqrt{${dot(a, a)}} \\cdot \\sqrt{${dot(b, b)}}} \\Rightarrow \\alpha \\approx ${z(w, 1)}^\\circ\\)`;
const paar = (k, gut) => { let a, b; do { a = zvek0(k); b = zvek0(k); } while (H.parallel(a, b) || !gut(a, b)); return [a, b]; };

function gg(stufe) {
  const S = H.zvek(-3, 4);
  if (stufe === 'schwer') {
    // Parameter so, dass die Geraden senkrecht sind; dann Winkel von h gegen die xy-Ebene
    let u, v, a;
    do {
      u = [nichtNull(-3, 3), nichtNull(-3, 3), nichtNull(-2, 2)];
      v = [nichtNull(-4, 4), nichtNull(-4, 4)];
      a = -(u[0] * v[0] + u[1] * v[1]) / u[2];
    } while (!Number.isInteger(a) || !a || Math.abs(a) > 8);
    const h = [...v, a], w = Math.asin(Math.abs(a) / laenge(h)) * GRAD;
    return H.aufgabe({ text: 'Die Geraden \\(g\\) und \\(h\\) schneiden sich im Punkt \\(S\\) und sollen senkrecht aufeinander stehen.', tex: [H.geradeTex(S, u), `h\\colon\\ \\vec{x} = ${vt(S)} + s \\cdot ${vt([v[0], v[1], 'a'])}`],
      schritte: [
        H.zahl({ id: 'a', titel: 'Parameter', frage: 'Bestimme \\(a\\).', label: 'a =', soll: a, tipps: ['Senkrecht heißt: Das Skalarprodukt der Richtungsvektoren ist 0.', `\\(${kk(u[0])} \\cdot ${kk(v[0])} + ${kk(u[1])} \\cdot ${kk(v[1])} + ${kk(u[2])} \\cdot a = 0\\)`], loesung: `\\(a = ${a}\\)`, falsch: [{ werte: [-a], hinweis: 'Achte auf das Vorzeichen beim Umstellen.' }] }),
        winkel({ frage: 'Unter welchem Winkel schneidet \\(h\\) die \\(xy\\)-Ebene?', soll: w, tipps: ['Gerade und Ebene: Sinusformel mit dem Normalenvektor der Ebene.', `\\(\\vec{n} = ${vt([0, 0, 1])}\\), also \\(\\sin\\alpha = \\frac{|a|}{|\\vec{v}|}\\).`], loesung: `\\(\\sin\\alpha = \\frac{${Math.abs(a)}}{\\sqrt{${dot(h, h)}}} \\Rightarrow \\alpha \\approx ${z(w, 1)}^\\circ\\)`, falsch: sinFalsch(w) }),
      ] });
  }
  const [u, v] = paar(stufe === 'leicht' ? 2 : 4, (a, b) => cosW(a, b) > 5 && cosW(a, b) < 89.5);
  const w = cosW(u, v);
  const ws = winkel({ frage: 'Wie groß ist der Schnittwinkel \\(\\alpha\\)?', soll: w, tipps: ['\\(\\cos\\alpha = \\frac{|\\vec{u} \\cdot \\vec{v}|}{|\\vec{u}| \\cdot |\\vec{v}|}\\) mit den Richtungsvektoren.', `\\(|\\vec{u}| = \\sqrt{${quadrate(u)}}\\), \\(|\\vec{v}| = \\sqrt{${quadrate(v)}}\\)`], loesung: cosTex(u, v, w), falsch: cosFalsch(w) });
  const bild = (p, q) => [H.oGerade(p, u, 'g', H.BLAU), H.oGerade(q, v, 'h', H.ORANGE), H.oPunkt(S, 'S', H.ROT, stufe === 'leicht' ? undefined : 'S')];
  if (stufe === 'leicht') return H.aufgabe({ text: 'Die Geraden \\(g\\) und \\(h\\) schneiden sich. Berechne den Schnittwinkel.', tex: [H.geradeTex(S, u), H.geradeTex(S, v, 'h', 's')], objekte: bild(S, S), schritte: [skalar(u, v), ws] });
  const t = nichtNull(-3, 3), s = nichtNull(-3, 3), p = sub(S, mal(t, u)), q = sub(S, mal(s, v));
  return H.aufgabe({ text: 'Bestimme den Schnittpunkt und den Schnittwinkel der Geraden \\(g\\) und \\(h\\).', tex: [H.geradeTex(p, u), H.geradeTex(q, v, 'h', 's')], objekte: bild(p, q),
    schritte: [H.punkt({ id: 'S', titel: 'Schnittpunkt', frage: 'Berechne den Schnittpunkt \\(S\\).', soll: S, tipps: ['Setze die rechten Seiten gleich. Du erhältst drei Gleichungen für \\(t\\) und \\(s\\).', `Zum Beispiel erste Zeile: \\(${p[0]} + t \\cdot ${kk(u[0])} = ${q[0]} + s \\cdot ${kk(v[0])}\\)`], loesung: `\\(t = ${t},\\ s = ${s},\\ ${P('S', S)}\\)` }), ws] });
}

const EB = (n, d, name = 'E') => H.ebeneTex(n, d, name);
const nvek = (n, name = 'n', titelN = 'Normalenvektor', frage) => H.vektor({ id: 'n', titel: titelN, frage: frage || 'Lies einen Normalenvektor der Ebene ab.', name, soll: n, vielfach: true, tipps: ['Die Zahlen vor \\(x, y, z\\).', 'Fehlt eine Variable, ist die Koordinate 0.'], loesung: `\\(\\vec{n} = ${vt(n)}\\)` });

function ge(stufe) {
  let u, n;
  const gut = (a, b) => { const c = cosW(a, b); return c > 3 && c < 87; };
  if (stufe === 'leicht') { n = wahl([[0, 0, 1], [0, 1, 0], [1, 0, 0]]); do u = zvek0(4); while (!gut(u, n)); }
  else [u, n] = paar(stufe === 'mittel' ? 3 : 4, gut);
  const w = 90 - cosW(u, n), S = H.zvek(-3, 3), d = dot(n, S);
  const t = nichtNull(-3, 3), p = sub(S, mal(t, u));
  const ws = winkel({ frage: 'Wie groß ist der Winkel \\(\\alpha\\) zwischen \\(g\\) und \\(E\\)?', soll: w, tipps: ['\\(\\sin\\alpha = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| \\cdot |\\vec{n}|}\\)', `\\(|\\vec{u}| = ${wz(u)}\\), \\(|\\vec{n}| = ${wz(n)}\\)`], loesung: `\\(\\sin\\alpha = \\frac{|${dot(u, n)}|}{\\sqrt{${dot(u, u)}} \\cdot \\sqrt{${dot(n, n)}}} \\Rightarrow \\alpha \\approx ${z(w, 1)}^\\circ\\)`, falsch: sinFalsch(w) });
  const objekte = [H.oGerade(p, u, 'g'), H.oEbene(n, d), H.oPunkt(S, 'S', H.ROT, stufe === 'schwer' ? 'S' : 'w')];
  const sk = skalar(u, n, 'u', 'n', 'Berechne \\(\\vec{u} \\cdot \\vec{n}\\) (Richtungsvektor mal Normalenvektor \\(\\vec{n}\\), so wie er in der Gleichung steht).');
  const schritte = stufe === 'leicht' ? [sk, ws] : stufe === 'mittel' ? [nvek(n), ws] : [
    H.punkt({ id: 'S', titel: 'Durchstoßpunkt', frage: 'Wo durchstößt \\(g\\) die Ebene?', soll: S, tipps: ['Setze die drei Zeilen der Geraden in die Ebenengleichung ein.', `\\(${n.map((c, i) => `${kk(c)} \\cdot (${p[i]} + t \\cdot ${kk(u[i])})`).join(' + ')} = ${d}\\)`], loesung: `\\(t = ${t},\\ ${P('S', S)}\\)` }), ws];
  return H.aufgabe({ text: stufe === 'schwer' ? 'Bestimme den Durchstoßpunkt und den Schnittwinkel.' : 'Bestimme den Winkel, unter dem die Gerade \\(g\\) die Ebene \\(E\\) schneidet.', tex: [H.geradeTex(p, u), EB(n, d)], objekte, schritte });
}

function ee(stufe) {
  const gut = (a, b) => { const c = cosW(a, b); return c > 3 && c < 89.5; };
  const winkelEE = (a, b, w, na = 'n_1', nb = 'n_2') => winkel({ frage: 'Wie groß ist der Schnittwinkel \\(\\alpha\\)?', soll: w, tipps: ['Der Winkel zwischen zwei Ebenen ist der Winkel zwischen ihren Normalenvektoren (mit Betrag, Kosinus).', `\\(|\\vec{${na}}| = ${wz(a)}\\), \\(|\\vec{${nb}}| = ${wz(b)}\\)`], loesung: cosTex(a, b, w), falsch: cosFalsch(w) });
  if (stufe === 'schwer') {
    // Hang durch drei Punkte gegen den waagerechten Boden
    const a = wahl([4, 5, 6, 8]), b = wahl([4, 6, 8, 10]), h1 = zufall(1, 4), h2 = zufall(0, 4);
    const A = [0, 0, 0], B = [a, 0, h2], C = [0, b, h1];
    const n = H.kuerze(H.kreuz(sub(B, A), sub(C, A))), n0 = [0, 0, 1], w = cosW(n, n0);
    const ort = wahl(['Ein Hang', 'Eine Dachfläche', 'Eine Rampe']);
    return H.aufgabe({ text: `${ort} liegt in der Ebene durch die Punkte \\(A\\), \\(B\\) und \\(C\\). Der Boden ist die \\(xy\\)-Ebene. Wie steil ist die Fläche?`, tex: [P('A', A), P('B', B), P('C', C)],
      objekte: [{ art: 'dreieck', ecken: [A, B, C], farbe: H.TUERKIS }, H.oPunkt(A, 'A'), H.oPunkt(B, 'B'), H.oPunkt(C, 'C')],
      schritte: [
        H.vektor({ id: 'n', titel: 'Normalenvektor', frage: 'Bestimme einen Normalenvektor der Fläche.', name: 'n', soll: n, vielfach: true, tipps: ['Kreuzprodukt von \\(\\overrightarrow{AB}\\) und \\(\\overrightarrow{AC}\\).', `\\(\\overrightarrow{AB} = ${vt(sub(B, A))}\\), \\(\\overrightarrow{AC} = ${vt(sub(C, A))}\\)`], loesung: `\\(\\vec{n} = ${vt(n)}\\) (oder ein Vielfaches)` }),
        winkelEE(n, n0, w, 'n', 'n_0'),
      ] });
  }
  let n1, n2;
  if (stufe === 'leicht') { n2 = wahl([[0, 0, 1], [0, 1, 0], [1, 0, 0]]); do n1 = zvek0(3); while (!gut(n1, n2)); }
  else [n1, n2] = paar(4, gut);
  const P0 = H.zvek(-3, 3), d1 = dot(n1, P0), d2 = stufe === 'leicht' ? 0 : dot(n2, P0), w = cosW(n1, n2);
  const eb = [H.oEbene(n1, d1, 'E_1'), H.oEbene(n2, d2, 'E_2', H.ORANGE)];
  const zweite = stufe === 'leicht' ? EB(n2, 0, 'E_2') : EB(n2, d2, 'E_2');
  return H.aufgabe({ text: stufe === 'leicht' ? 'Unter welchem Winkel schneidet die Ebene \\(E_1\\) die Koordinatenebene \\(E_2\\)?' : 'Bestimme den Schnittwinkel der beiden Ebenen.', tex: [EB(n1, d1, 'E_1'), zweite], objekte: eb,
    schritte: [skalar(n1, n2, 'n_1', 'n_2', 'Lies die Normalenvektoren ab und berechne \\(\\vec{n}_1 \\cdot \\vec{n}_2\\).'), winkelEE(n1, n2, w)] });
}

function spiegeln(stufe) {
  if (stufe === 'leicht') {
    const Z = H.zvek(-3, 4), d = H.zvek0(-4, 4), A = sub(Z, d), B = add(Z, d);
    return H.aufgabe({ text: 'Der Punkt \\(A\\) wird am Punkt \\(Z\\) gespiegelt.', tex: [P('A', A), P('Z', Z)],
      objekte: [H.oPunkt(A, 'A'), H.oPunkt(Z, 'Z', H.GRUEN), H.oPunkt(B, "A'", H.ROT, 'B'), H.oStrecke(A, B, H.LILA, 'B')],
      schritte: [
        H.vektor({ id: 'u', titel: 'Verbindungsvektor', frage: 'Berechne \\(\\overrightarrow{AZ}\\).', name: 'v', soll: d, tipps: ['\\(\\overrightarrow{AZ} = Z - A\\)', `Erste Koordinate: \\(${Z[0]} - ${kk(A[0])}\\)`], loesung: `\\(\\overrightarrow{AZ} = ${vt(d)}\\)`, falsch: [{ werte: mal(-1, d), hinweis: 'Richtung beachten: Ziel minus Start.' }] }),
        H.punkt({ id: 'B', titel: 'Spiegelpunkt', frage: "Wo liegt der Spiegelpunkt \\(A'\\)?", soll: B, tipps: ['Gehe von \\(Z\\) noch einmal denselben Weg weiter.', "\\(\\vec{a'} = \\vec{z} + \\overrightarrow{AZ}\\)"], loesung: `\\(${P("A'", B)}\\)`, falsch: [{ werte: A, hinweis: 'Das ist wieder der Punkt \\(A\\).' }] }),
      ] });
  }
  const n = wahl([[1, 2, 2], [2, -1, 2], [1, 1, 1], [1, -2, 1], [2, 1, 0], [1, 0, -2], [0, 1, 1], [2, -2, 1]]);
  const k = wahl([-2, -1, 1, 2]), F = H.zvek(-3, 3), d = dot(n, F);
  const A = add(F, mal(k, n)), B = sub(F, mal(k, n));
  const fuss = H.punkt({ id: 'F', titel: 'Lotfußpunkt', frage: 'Bestimme den Fußpunkt \\(F\\) des Lots von \\(A\\) auf \\(E\\).', soll: F, tipps: ['Lotgerade: \\(\\vec{x} = \\vec{a} + t \\cdot \\vec{n}\\). Schneide sie mit \\(E\\).', `\\(${n.map((c, i) => `${kk(c)} \\cdot (${A[i]} + t \\cdot ${kk(c)})`).join(' + ')} = ${d}\\)`], loesung: `\\(t = ${-k},\\ ${P('F', F)}\\)` });
  const bild = H.punkt({ id: 'B', titel: 'Spiegelpunkt', frage: "Bestimme den Spiegelpunkt \\(A'\\).", soll: B, tipps: ['\\(F\\) liegt genau in der Mitte zwischen \\(A\\) und \\(A\'\\).', "\\(\\vec{a'} = \\vec{f} + \\overrightarrow{AF}\\)"], loesung: `\\(${P("A'", B)}\\)`, falsch: [{ werte: A, hinweis: 'Das ist wieder der Punkt \\(A\\).' }] });
  if (stufe === 'mittel') return H.aufgabe({ text: 'Spiegle den Punkt \\(A\\) an der Ebene \\(E\\).', tex: [P('A', A), EB(n, d)],
    objekte: [H.oEbene(n, d), H.oPunkt(A, 'A'), H.oPunkt(F, 'F', H.GRUEN, 'F'), H.oPunkt(B, "A'", H.ROT, 'B'), H.oStrecke(A, B, H.LILA, 'B')], schritte: [fuss, bild] });
  // schwer: Gerade an Ebene spiegeln
  let S, u;
  do { S = add(F, H.kuerze(H.kreuz(n, zvek0(2)))); u = sub(A, S); } while (H.nullv(sub(S, F)) || H.parallel(u, n));
  const u2 = sub(B, S);
  return H.aufgabe({ text: 'Die Gerade \\(g\\) geht durch \\(A\\) und trifft die Ebene \\(E\\) im Punkt \\(S\\). Spiegle \\(g\\) an \\(E\\).', tex: [P('A', A), P('S', S), EB(n, d)],
    objekte: [H.oEbene(n, d), H.oGerade(S, u, 'g'), H.oPunkt(A, 'A'), H.oPunkt(S, 'S', H.DUNKEL), H.oPunkt(B, "A'", H.ROT, 'B'), H.oGerade(S, u2, "g'", H.ROT, 'gl')],
    schritte: [fuss, bild, H.geradeSchritt({ name: "g'", frage: "Stelle eine Gleichung der gespiegelten Geraden \\(g'\\) auf.", p: S, v: u2, tipps: ['\\(S\\) liegt auf der Ebene und bleibt beim Spiegeln, wo er ist.', "\\(g'\\) geht durch \\(S\\) und \\(A'\\)."] })] });
}

const BAU = { gg, ge, ee, spiegeln };
export function neueAufgabe(stufe, art) {
  const [a, s] = H.waehle(stufe, art, arten, ['gg', 'ge', 'spiegeln']);
  return BAU[a](s);
}
