// Trainer: Tangente und Normale an einen Graphen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, T, zahlGleich, zahlWert, termGleich, alsFn } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

const alsSicher = (e) => { const f = alsFn(e); return (x) => { try { return f(x); } catch { return NaN; } }; };

export const titel = 'Tangente und Normale';
export const stufen = ['leicht', 'mittel', 'schwer'];

const gerade = (m, n) => new Polynom([n, m]);
const geradeTex = (m, n) => `${gerade(m, n).tex()}`;

function erzeuge(stufe) {
  for (;;) {
    let p;
    if (stufe === 'leicht') p = new Polynom([zufall(-4, 4), zufall(-4, 4), wahl([-2, -1, 1, 2])]);
    else if (stufe === 'mittel') p = new Polynom([zufall(-3, 3), zufall(-4, 4), zufall(-2, 2), wahl([-1, 1])]);
    else p = new Polynom([zufall(-3, 3), zufall(-3, 3), new Bruch(zufall(-3, 3), 2), new Bruch(wahl([-1, 1]), 2)]);
    const x0 = zufall(-2, 2);
    const m = p.ableitung().wertExakt(x0), y0 = p.wertExakt(x0);
    if (m.null || Math.abs(y0.wert) > 9 || Math.abs(m.wert) > 12) continue;
    if (stufe !== 'leicht' && m.abs().eq(1) && Math.random() < 0.7) continue;
    return { p, x0: new Bruch(x0), m, y0 };
  }
}

export const arten = [
  { id: 'tangente', titel: 'Tangente aufstellen' },
  { id: 'normale', titel: 'Tangente und Normale' },
  { id: 'schnitt', titel: 'Tangente und Schnitt mit der x-Achse' },
  { id: 'steigung', titel: 'Tangente mit vorgegebener Steigung' },
  { id: 'punkt', titel: 'Tangente durch einen Punkt außerhalb' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten.map((a) => a.id));
  if (art === 'steigung') return stufe === 'schwer' ? zweiTangenten() : steigung(stufe);
  if (art === 'punkt') return vonAussen(stufe);
  return aufbau(erzeuge(stufe), stufe, art);
}

function aufbau({ p, x0, m, y0 }, stufe, art, extra) {
  const n = y0.sub(m.mul(x0));
  const mN = new Bruch(-1).div(m), nN = y0.sub(mN.mul(x0));
  const fTex = p.tex(), d = p.ableitung();
  const xT = n.neg().div(m); // Nullstelle der Tangente
  const glatt = Number.isInteger(+(xT.wert * 100).toFixed(9));
  const P = `P\\left(${T(x0)} \\mid ${T(y0)}\\right)`;
  const fertig = [];
  const gezeigt = new Set();

  const S = {
    y0: () => ({
      id: 'y0', titel: 'Berührpunkt',
      frage: `Berechne den Punkt auf dem Graphen an der Stelle \\(x_0 = ${T(x0)}\\).${reihe.includes('normale') ? ' Bestimme dort auch die Normale.' : ''}${reihe.includes('xs') ? ' Berechne außerdem, wo die Tangente die x-Achse schneidet.' : ''}`,
      eingabe: { art: 'felder', felder: [{ name: 'y', label: `f(${T(x0)}) =` }] },
      pruefe: (w) => {
        if (zahlGleich(w.y, y0.wert)) return { ok: true };
        if (!m.null && zahlGleich(w.y, m.wert)) return { ok: false, hinweis: 'Das ist die Steigung \\(f\'(x_0)\\). Hier suchst du den Funktionswert \\(f(x_0)\\) – setze in \\(f\\) ein, nicht in \\(f\'\\).' };
        if (x0.wert !== 0 && Math.abs(zahlWert(w.y) - p.wert(-x0.wert)) < 1e-9) return { ok: false, hinweis: `Du hast \\(x = ${T(x0.neg())}\\) eingesetzt. Gegeben ist \\(x_0 = ${T(x0)}\\).` };
        return { ok: false, hinweis: `Setze \\(x = ${T(x0)}\\) in \\(f(x)\\) ein. Achte auf Klammern bei negativen Zahlen: \\((-2)^2 = 4\\), aber \\(-2^2 = -4\\).` };
      },
      tipps: ['Der Berührpunkt liegt auf dem Graphen: \\(y_0 = f(x_0)\\).', `Ersetze in \\(f(x) = ${fTex}\\) jedes \\(x\\) durch ${x0.wert < 0 ? `\\((${T(x0)})\\)` : `\\(${T(x0)}\\)`} und rechne Punkt vor Strich.`],
      loesung: `\\(f(${T(x0)}) = ${T(y0)} \\Rightarrow ${P}\\)`, loesungWert: true, zusammenfassung: () => `\\(${P}\\)`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitung',
      frage: 'Bilde die Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: "f'(x) =", breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.a, d.toString())) return { ok: true };
        if (termGleich(w.a, p.toString())) return { ok: false, hinweis: 'Das ist noch \\(f(x)\\) selbst. Leite jeden Summanden ab.' };
        if (termGleich(w.a, d.ableitung().toString())) return { ok: false, hinweis: 'Das ist schon \\(f\'\'\\). Für die Tangentensteigung brauchst du nur die erste Ableitung.' };
        if (Number.isFinite(zahlWert(w.a)) && /^[-+\d.,\s/()]+$/.test(String(w.a))) return { ok: false, hinweis: 'Das ist eine Zahl. Hier suchst du erst die Funktion \\(f\'(x)\\); den Wert bei \\(x_0\\) setzt du danach ein.' };
        return { ok: false, hinweis: 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), Zahlen ohne \\(x\\) fallen weg. Vergiss nicht, den Faktor vor \\(x\\) mit dem Exponenten zu multiplizieren.' };
      },
      tipps: ['Summand für Summand ableiten: \\((x^n)\' = n \\cdot x^{n-1}\\), ein Summand ohne \\(x\\) wird 0.', `Zum Beispiel wird das höchste Glied \\(${p.leit.eq(1) ? '' : p.leit.eq(-1) ? '-' : T(p.leit)}x^{${p.grad}}\\) zu \\(${T(d.leit)}${p.grad === 2 ? 'x' : `x^{${p.grad - 1}}`}\\).`],
      loesung: `\\(f'(x) = ${d.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(f'(x) = ${d.tex()}\\)`,
    }),
    m: () => ({
      id: 'm', titel: 'Steigung',
      frage: `Wie groß ist die Steigung der Tangente in \\(${P}\\)?`,
      eingabe: { art: 'felder', felder: [{ name: 'm', label: 'm =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.m, m.wert)) return { ok: true };
        if (zahlGleich(w.m, y0.wert)) return { ok: false, hinweis: 'Das ist der Funktionswert. Die Steigung liefert \\(f\'\\).' };
        if (x0.wert !== 0 && Math.abs(zahlWert(w.m) - d.wert(-x0.wert)) < 1e-9) return { ok: false, hinweis: `Du hast \\(x = ${T(x0.neg())}\\) in \\(f'\\) eingesetzt. Gegeben ist \\(x_0 = ${T(x0)}\\).` };
        if (x0.wert !== 0 && zahlGleich(w.m, y0.wert / x0.wert)) return { ok: false, hinweis: 'Das ist \\(\\frac{y_0}{x_0}\\), die Steigung der Geraden durch den Ursprung. Die Tangentensteigung ist \\(f\'(x_0)\\).' };
        if (zahlGleich(w.m, mN.wert)) return { ok: false, hinweis: 'Das ist die Steigung der Normalen (\\(-\\frac{1}{m}\\)). Die Tangente hat die Steigung \\(f\'(x_0)\\).' };
        merke({ art: 'zahl', a: zahlWert(w.m), b: m.wert });
        return { ok: false, hinweis: `Setze \\(x_0 = ${T(x0)}\\) in die Ableitung \\(f'(x)\\) ein, nicht in \\(f\\).` };
      },
      tipps: [`Die Steigung der Tangente ist \\(f'(x_0)\\).`, `Setze \\(x = ${x0.wert < 0 ? `(${T(x0)})` : T(x0)}\\) in \\(f'(x) = ${d.tex()}\\) ein.`],
      loesung: `\\(m = f'(${T(x0)}) = ${T(m)}\\)`, loesungWert: true, zusammenfassung: () => `\\(m = ${T(m)}\\)`,
    }),
    n: () => ({
      id: 'n', titel: 'y-Achsenabschnitt',
      frage: `Setze \\(${P}\\) und \\(m\\) in \\(y = m \\cdot x + n\\) ein.`,
      eingabe: { art: 'felder', felder: [{ name: 'n', label: 'n =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.n, n.wert)) return { ok: true };
        const v = zahlWert(w.n);
        if (Math.abs(v - y0.add(m.mul(x0)).wert) < 1e-9) return { ok: false, hinweis: 'Vorzeichen: \\(n = y_0 - m \\cdot x_0\\).' };
        if (Math.abs(v - y0.wert) < 1e-9) return { ok: false, hinweis: `Nur wenn \\(x_0 = 0\\) ist, gilt \\(n = y_0\\).` };
        if (Math.abs(v - (y0.wert - m.wert)) < 1e-9) return { ok: false, hinweis: 'Du hast \\(m\\) abgezogen, aber \\(m \\cdot x_0\\) ist gemeint: \\(n = y_0 - m \\cdot x_0\\).' };
        if (Math.abs(v - m.wert) < 1e-9) return { ok: false, hinweis: '\\(m\\) ist die Steigung, \\(n\\) der Achsenabschnitt – das ist etwas anderes.' };
        merke({ art: 'zahl', a: v, b: n.wert });
        return { ok: false, hinweis: `\\(${T(y0)} = ${T(m)} \\cdot ${x0.wert < 0 ? `(${T(x0)})` : T(x0)} + n\\) nach \\(n\\) auflösen.` };
      },
      tipps: ['Die Tangente geht durch den Berührpunkt: Setze seine Koordinaten für \\(x\\) und \\(y\\) in \\(y = m \\cdot x + n\\) ein und löse nach \\(n\\) auf.', `\\(${T(y0)} = ${T(m)} \\cdot ${x0.wert < 0 ? `(${T(x0)})` : T(x0)} + n\\)`],
      loesung: `\\(n = ${T(n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(n = ${T(n)}\\)`,
    }),
    t: () => ({
      id: 't', titel: 'Tangentengleichung',
      frage: 'Gib die Gleichung der Tangente an.',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.t, gerade(m, n).toString())) return { ok: true };
        const g = alsSicher(w.t), s = g(1) - g(0);
        if (!Number.isFinite(s)) return { ok: false, hinweis: 'Gib die Gleichung als Term mit \\(x\\) an, z. B. \\(m \\cdot x + n\\) mit deinen Zahlen für \\(m\\) und \\(n\\).' };
        if (Math.abs(g(2) - g(1) - s) > 1e-6) return { ok: false, hinweis: 'Eine Tangente ist eine Gerade: \\(t(x) = m \\cdot x + n\\) ohne höhere Potenzen von \\(x\\).' };
        const durchP = Math.abs(g(x0.wert) - y0.wert) < 1e-6, stOk = Math.abs(s - m.wert) < 1e-6;
        if (stOk && !durchP) return { ok: false, hinweis: 'Die Steigung stimmt, aber die Gerade geht nicht durch den Berührpunkt: Prüfe \\(n\\).' };
        if (durchP && Math.abs(s - mN.wert) < 1e-6) return { ok: false, hinweis: 'Das ist die Normale (senkrecht zur Tangente). Die Tangente hat die Steigung \\(f\'(x_0)\\).' };
        if (durchP) return { ok: false, hinweis: 'Die Gerade geht durch den Berührpunkt, aber die Steigung ist nicht \\(m = f\'(x_0)\\).' };
        return { ok: false, hinweis: 'Die Tangente muss durch den Berührpunkt gehen und die Steigung \\(m = f\'(x_0)\\) haben.' };
      },
      tipps: ['\\(t(x) = m \\cdot x + n\\)', 'Setze das \\(m\\) aus dem Steigungsschritt und das \\(n\\) aus dem letzten Schritt ein. Beachte das Vorzeichen von \\(n\\): \\(+\\,(-3)\\) schreibt man \\(-3\\).'],
      loesung: `\\(t(x) = ${geradeTex(m, n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(t(x) = ${geradeTex(m, n)}\\)`,
    }),
    normale: () => ({
      id: 'normale', titel: 'Normale',
      frage: `Die Normale steht in \\(P\\) senkrecht auf der Tangente. Gib ihre Gleichung an.`,
      eingabe: { art: 'felder', felder: [{ name: 'g', label: 'n(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.g, gerade(mN, nN).toString())) return { ok: true };
        const g = alsSicher(w.g), s = g(1) - g(0);
        if (Math.abs(g(x0.wert) - y0.wert) > 1e-6) return { ok: false, hinweis: 'Auch die Normale geht durch \\(P\\).' };
        if (Math.abs(s - m.wert) < 1e-6) return { ok: false, hinweis: 'Das ist die Tangente. Senkrecht heißt: \\(m_n = -\\frac{1}{m}\\).' };
        if (Math.abs(s + m.wert) < 1e-6 || Math.abs(s - 1 / m.wert) < 1e-6) return { ok: false, hinweis: 'Fast: \\(m_n = -\\frac{1}{m}\\) – Kehrwert und Vorzeichen.' };
        return { ok: false, hinweis: '\\(m_n = -\\frac{1}{m}\\), dann \\(n\\) wie bei der Tangente.' };
      },
      tipps: ['Die Normale steht senkrecht auf der Tangente: \\(m_t \\cdot m_n = -1\\). Sie geht ebenfalls durch \\(P\\).', `\\(m_n = -\\frac{1}{${m.wert < 0 ? `(${T(m)})` : T(m)}}\\)`, 'Danach \\(P\\) einsetzen und \\(n\\) bestimmen.'],
      loesung: `\\(n(x) = ${geradeTex(mN, nN)}\\)`, loesungWert: true, zusammenfassung: () => `\\(n(x) = ${geradeTex(mN, nN)}\\)`,
    }),
    xs: () => ({
      id: 'xs', titel: 'Schnitt mit der x-Achse',
      frage: `Wo schneidet die Tangente die x-Achse?${glatt ? '' : ' Gib den Wert als Bruch oder auf zwei Nachkommastellen an.'}`,
      eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.x, xT.wert, glatt ? 1e-3 : 0.0051)) return { ok: true };
        if (zahlGleich(w.x, n.wert)) return { ok: false, hinweis: 'Das ist der \\(y\\)-Achsenabschnitt \\(n\\) (Schnitt mit der \\(y\\)-Achse). Für die \\(x\\)-Achse setzt du \\(y = 0\\).' };
        if (zahlGleich(w.x, x0.wert)) return { ok: false, hinweis: 'Das ist die Berührstelle \\(x_0\\). Gesucht ist die Stelle, an der die Tangente die \\(x\\)-Achse schneidet: \\(t(x) = 0\\).' };
        if (Math.abs(zahlWert(w.x) - (-n.wert * m.wert)) < 1e-3) return { ok: false, hinweis: 'Du hast mit \\(m\\) multipliziert statt geteilt: \\(m \\cdot x + n = 0\\) ergibt \\(x = -\\frac{n}{m}\\).' };
        merke({ art: 'zahl', a: zahlWert(w.x), b: xT.wert });
        return { ok: false, hinweis: 'Setze \\(t(x) = 0\\) und löse nach \\(x\\).' };
      },
      tipps: ['Auf der \\(x\\)-Achse ist \\(y = 0\\): Setze \\(t(x) = 0\\) und löse nach \\(x\\).', `\\(${geradeTex(m, n).replace('y = ', '')} = 0\\)`],
      loesung: `\\(x = ${T(xT)}\\)`, loesungWert: true, zusammenfassung: () => `\\(N\\left(${T(xT)} \\mid 0\\right)\\)`,
    }),
  };

  const reihe = art === 'tangente' ? ['y0', 'abl', 'm', 'n', 't'] : art === 'normale' ? ['y0', 'abl', 'm', 'n', 't', 'normale'] : art === 'schnitt' ? ['y0', 'abl', 'm', 'n', 't', 'xs']
    : stufe === 'leicht' ? ['y0', 'abl', 'm', 'n', 't'] : stufe === 'mittel' ? ['y0', 'abl', 'm', 'n', 't', 'normale'] : ['y0', 'abl', 'm', 'n', 't', 'normale', 'xs'];

  const bild = () => ({
    funktionen: [
      { f: (x) => p.wert(x), farbe: FARBEN[0] },
      ...(extra?.gerade ? [{ f: extra.gerade, farbe: FARBEN[3], breite: 1.6, gestrichelt: true }] : []),
      ...(gezeigt.has('t') ? [{ f: (x) => m.wert * x + n.wert, farbe: FARBEN[1], breite: 2.2 }] : []),
      ...(gezeigt.has('normale') ? [{ f: (x) => mN.wert * x + nN.wert, farbe: FARBEN[2], breite: 2.2, gestrichelt: true }] : []),
    ],
    punkte: [...(extra?.punkte ?? []), ...(gezeigt.has('y0') ? [{ x: x0.wert, y: y0.wert, farbe: FARBEN[5], label: 'P' }] : [])],
    kreuze: gezeigt.has('xs') ? [{ x: xT.wert, y: 0 }] : [],
  });

  if (extra) Object.assign(S, extra.schritte(S));
  return {
    text: extra?.text ?? `Bestimme die Tangente an den Graphen von \\(f\\) an der Stelle \\(x_0 = ${T(x0)}\\).${reihe.includes('normale') ? ' Bestimme dort auch die Normale.' : ''}${reihe.includes('xs') ? ' Berechne außerdem, wo die Tangente die \\(x\\)-Achse schneidet.' : ''}`,
    tex: `f(x) = ${fTex}`,
    werte: { p, x0, y0, m, n, mN, nN, xT, d, antworten: extra?.antworten },
    grafik: { ...bild(), mitte: extra?.mitte ?? { x: x0.wert, y: y0.wert }, einheiten: { x: 12, y: 10 } },
    nachSchritt: (sid) => { gezeigt.add(sid); return bild(); },
    naechster() {
      const id = (extra?.reihe ?? reihe).find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

// ---------- Tangente mit vorgegebener Steigung und Tangenten durch einen Punkt außerhalb ----------

const kl = (z) => (z.wert < 0 ? `(${T(z)})` : T(z));
const zahlAus = (b) => b.text().replace(/−/g, '-');
const linTerm = (m, n) => `${zahlAus(m)}*x+(${zahlAus(n)})`;

function ablSchritt(p) {
  const d = p.ableitung();
  return {
    id: 'abl', titel: 'Ableitung', frage: 'Bilde die Ableitung.',
    eingabe: { art: 'felder', felder: [{ name: 'a', label: "f'(x) =", breit: true }] },
    pruefe: (w) => (termGleich(w.a, d.toString()) ? { ok: true } : { ok: false, hinweis: termGleich(w.a, p.toString()) ? 'Das ist noch \\(f(x)\\) selbst. Leite jeden Summanden ab.' : 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), Zahlen ohne \\(x\\) fallen weg.' }),
    tipps: ['Leite Summand für Summand ab.', 'Faktor mal Exponent, Exponent um 1 kleiner. Eine Zahl ohne \\(x\\) wird 0.'],
    loesung: `\\(f'(x) = ${d.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(f'(x) = ${d.tex()}\\)`,
  };
}

// zwei Stellen, Reihenfolge egal
function stellenSchritt({ id, titel, frage, namen, werte, tipps, loesung, falsch = () => null }) {
  return {
    id, titel, frage,
    eingabe: { art: 'felder', felder: namen.map(([name, label]) => ({ name, label })) },
    pruefe: (w) => {
      const ist = namen.map(([name]) => zahlWert(w[name]));
      const soll = werte.map((b) => b.wert);
      const passt = (v, s) => Math.abs(v - s) < 1e-6;
      if (ist.length === 1 ? passt(ist[0], soll[0]) : (passt(ist[0], soll[0]) && passt(ist[1], soll[1])) || (passt(ist[0], soll[1]) && passt(ist[1], soll[0]))) return { ok: true };
      const h = falsch(ist);
      return { ok: false, hinweis: h || (ist.some((v) => soll.some((s) => passt(v, s))) ? 'Eine Stelle stimmt. Die quadratische Gleichung hat zwei verschiedene Lösungen.' : tipps[0]) };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

function tangenteSchritt(id, titel, p, u) {
  const m = p.ableitung().wertExakt(u), y = p.wertExakt(u), n = y.sub(m.mul(u));
  return {
    id, titel,
    frage: `Gib die Gleichung der Tangente an der Stelle \\(x = ${T(u)}\\) an.`,
    eingabe: { art: 'felder', felder: [{ name: 't', label: 't(x) =', breit: true }] },
    pruefe: (w) => {
      if (termGleich(w.t, gerade(m, n).toString())) return { ok: true };
      const g = alsSicher(w.t);
      if (Math.abs(g(u.wert) - y.wert) > 1e-6) return { ok: false, hinweis: `Die Gerade muss durch \\(B\\left(${T(u)} \\mid ${T(y)}\\right)\\) auf dem Graphen gehen.` };
      return { ok: false, hinweis: `Die Steigung ist \\(f'(${T(u)})\\).` };
    },
    tipps: [`Berechne \\(f(${T(u)})\\) und \\(f'(${T(u)})\\).`, `Setze beides in \\(y = m \\cdot x + n\\) ein: \\(${T(y)} = ${T(m)} \\cdot ${kl(u)} + n\\).`],
    loesung: `\\(f(${T(u)}) = ${T(y)},\\ f'(${T(u)}) = ${T(m)}\\), also \\(t(x) = ${geradeTex(m, n)}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(t(x) = ${geradeTex(m, n)}\\)`,
  };
}
const tangentenAntwort = (p, u) => { const m = p.ableitung().wertExakt(u); return { t: linTerm(m, p.wertExakt(u).sub(m.mul(u))) }; };

// leicht: Steigung gegeben, mittel: parallel zu einer Geraden
function steigung(stufe) {
  let p, x0, m, y0, k;
  do {
    const a = stufe === 'leicht' ? wahl([-1, 1]) : wahl([-2, -0.5, 0.5, 2]);
    p = new Polynom([zufall(-4, 4), zufall(-4, 4), a]);
    x0 = new Bruch(stufe === 'leicht' ? zufall(-3, 3) : nichtNull(-4, 4));
    m = p.ableitung().wertExakt(x0); y0 = p.wertExakt(x0);
    k = zufall(-5, 5);
  } while (m.null || Math.abs(y0.wert) > 10 || Math.abs(m.wert) > 10 || !Number.isInteger(y0.wert) || y0.sub(m.mul(x0)).wert === k);
  const d = p.ableitung(), leicht = stufe === 'leicht';
  const xb = () => stellenSchritt({
    id: 'xb', titel: 'Berührstelle',
    frage: leicht ? `An welcher Stelle hat der Graph die Steigung \\(${T(m)}\\)?` : 'An welcher Stelle ist die Tangente parallel zu \\(g\\)?',
    namen: [['x', 'x_0 =']], werte: [x0],
    tipps: [leicht ? `Löse \\(f'(x) = ${T(m)}\\).` : `Parallel heißt gleiche Steigung: Löse \\(f'(x) = m_g\\).`, `\\(${d.tex()} = ${T(m)}\\)`],
    loesung: `\\(${d.tex()} = ${T(m)} \\Rightarrow x_0 = ${T(x0)}\\)`,
    falsch: ([v]) => (Math.abs(v - d.wert(m.wert)) < 1e-6 ? `Du hast \\(${T(m)}\\) für \\(x\\) eingesetzt. Die Steigung ist der Wert von \\(f'\\): \\(f'(x) = ${T(m)}\\).` : Math.abs(p.wert(v) - m.wert) < 1e-6 ? 'Du hast \\(f(x) = m\\) gelöst. Die Steigung liefert \\(f\'\\).' : null),
  });
  const n = y0.sub(m.mul(x0));
  return aufbau({ p, x0, m, y0 }, stufe, 'steigung', {
    text: leicht
      ? `Der Graph von \\(f\\) hat an einer Stelle eine Tangente mit der Steigung \\(${T(m)}\\). Bestimme diese Tangente.`
      : `Bestimme die Tangente an den Graphen von \\(f\\), die parallel zur Geraden \\(g(x) = ${geradeTex(m, new Bruch(k))}\\) ist.`,
    reihe: ['abl', 'xb', 'y0', 'n', 't'],
    gerade: leicht ? null : (x) => m.wert * x + k,
    mitte: { x: x0.wert, y: y0.wert },
    schritte: () => ({ xb }),
    antworten: { abl: { a: d.toString() }, xb: { x: zahlAus(x0) }, y0: { y: zahlAus(y0) }, n: { n: zahlAus(n) }, t: { t: linTerm(m, n) } },
  });
}

// schwer: senkrecht zu einer Geraden, Graph 3. Grades, zwei Tangenten
function zweiTangenten() {
  let p, u, v, m;
  do {
    m = wahl([new Bruch(1), new Bruch(-1), new Bruch(2), new Bruch(-2), new Bruch(4), new Bruch(-4), new Bruch(1, 2), new Bruch(-1, 2)]);
    const s = wahl([-1, 1]), a = zufall(-3, 2), b = a + wahl([2, 3, 4]);
    u = new Bruch(a); v = new Bruch(b);
    p = new Polynom([new Bruch(zufall(-3, 3)), m.add(new Bruch(s * a * b)), new Bruch(-s * (a + b), 2), new Bruch(s, 3)]);
  } while (Math.abs(p.wert(u.wert)) > 12 || Math.abs(p.wert(v.wert)) > 12);
  const mg = new Bruch(-1).div(m), k = zufall(-4, 4), d = p.ableitung();
  const punkte = [];
  const fertig = [];
  const S = {
    mg: () => ({
      id: 'mg', titel: 'Gesuchte Steigung', frage: 'Welche Steigung müssen die Tangenten haben?',
      eingabe: { art: 'felder', felder: [{ name: 'm', label: 'm =' }] },
      pruefe: (w) => (zahlGleich(w.m, m.wert) ? { ok: true } : { ok: false, hinweis: zahlGleich(w.m, mg.wert) ? 'Das ist die Steigung von \\(g\\). Senkrecht heißt \\(m \\cdot m_g = -1\\).' : 'Kehrwert von \\(m_g\\) und Vorzeichen wechseln.' }),
      tipps: ['Für senkrechte Geraden gilt \\(m \\cdot m_g = -1\\).', `\\(m = -\\frac{1}{m_g}\\) mit \\(m_g = ${T(mg)}\\)`],
      loesung: `\\(m = -\\frac{1}{m_g} = ${T(m)}\\)`, loesungWert: true, zusammenfassung: () => `\\(m = ${T(m)}\\)`,
    }),
    abl: () => ablSchritt(p),
    xb: () => stellenSchritt({
      id: 'xb', titel: 'Berührstellen', frage: `An welchen beiden Stellen ist \\(f'(x) = ${T(m)}\\)?`,
      namen: [['x1', 'x_1 ='], ['x2', 'x_2 =']], werte: [u, v],
      tipps: [`Löse \\(${d.tex()} = ${T(m)}\\).`, 'Bringe alles auf eine Seite und nutze die pq-Formel.'],
      loesung: `\\(${d.tex()} = ${T(m)} \\Rightarrow x_1 = ${T(u)},\\ x_2 = ${T(v)}\\)`,
    }),
    t1: () => tangenteSchritt('t1', 'Erste Tangente', p, u),
    t2: () => tangenteSchritt('t2', 'Zweite Tangente', p, v),
  };
  const bild = () => ({
    funktionen: [
      { f: (x) => p.wert(x), farbe: FARBEN[0] },
      { f: (x) => mg.wert * x + k, farbe: FARBEN[3], breite: 1.6, gestrichelt: true },
      ...[u, v].filter((_, i) => fertig.includes(`g${i}`)).map((z) => ({ f: (x) => d.wert(z.wert) * (x - z.wert) + p.wert(z.wert), farbe: FARBEN[1], breite: 2.2 })),
    ],
    punkte,
  });
  return {
    text: `Bestimme alle Tangenten an den Graphen von \\(f\\), die senkrecht auf der Geraden \\(g(x) = ${geradeTex(mg, new Bruch(k))}\\) stehen.`,
    tex: `f(x) = ${p.tex()}`,
    werte: { p, x0: u, y0: p.wertExakt(u), m, n: p.wertExakt(u).sub(m.mul(u)), mN: mg, nN: new Bruch(k), xT: new Bruch(0), d,
      antworten: { mg: { m: zahlAus(m) }, abl: { a: d.toString() }, xb: { x1: zahlAus(u), x2: zahlAus(v) }, t1: tangentenAntwort(p, u), t2: tangentenAntwort(p, v) } },
    grafik: { ...bild(), mitte: { x: (u.wert + v.wert) / 2, y: (p.wert(u.wert) + p.wert(v.wert)) / 2 }, einheiten: { x: 12, y: 12 } },
    nachSchritt: (sid) => { if (sid === 't1') fertig.push('g0'); if (sid === 't2') fertig.push('g1'); return bild(); },
    naechster() {
      const id = ['mg', 'abl', 'xb', 't1', 't2'].find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

// Tangenten durch einen Punkt Q, der nicht auf dem Graphen liegt
function vonAussen(stufe) {
  let p, qx, qy, us;
  for (;;) {
    if (stufe === 'schwer') {
      // 3. Grades, Q auf der y-Achse: genau eine Tangente
      const a = wahl([-1, 1]), c = zufall(-4, 4), e = zufall(-4, 4), u = wahl([-2, -1, 1, 2]);
      p = new Polynom([e, c, 0, a]); qx = 0; qy = e - 2 * a * u ** 3; us = [u];
    } else {
      const a = stufe === 'leicht' ? wahl([-1, 1]) : wahl([-1, -0.5, 0.5, 1]);
      const b = stufe === 'leicht' ? 0 : nichtNull(-4, 4), c = zufall(-4, 4), r = wahl([1, 2, 3]);
      qx = stufe === 'leicht' ? 0 : nichtNull(-3, 3);
      p = new Polynom([c, b, a]); qy = p.wert(qx) - a * r * r; us = [qx - r, qx + r];
    }
    if (Math.abs(qy) <= 14 && Number.isInteger(qy) && us.every((u) => Math.abs(p.wert(u)) <= 14)) break;
  }
  const u = us.map((z) => new Bruch(z)), d = p.ableitung(), Q = `Q\\left(${qx} \\mid ${qy}\\right)`;
  const mitU = (q) => q.toString().replace(/x/g, 'u');
  const rechts = `(${mitU(p)})+(${mitU(d)})*(${qx}-u)`;
  const rechtsTex = `${p.tex().replace(/x/g, 'u')} + \\left(${d.tex().replace(/x/g, 'u')}\\right) \\cdot ${qx === 0 ? '(-u)' : `(${qx} - u)`}`;
  const fertig = [], da = [];
  const S = {
    abl: () => ablSchritt(p),
    gl: () => ({
      id: 'gl', titel: 'Ansatz',
      frage: `Die Tangente im unbekannten Punkt \\(B(u \\mid f(u))\\) ist \\(t(x) = f(u) + f'(u) \\cdot (x - u)\\). Sie soll durch \\(${Q}\\) gehen. Gib \\(t(${qx})\\) als Term mit \\(u\\) an.`,
      eingabe: { art: 'felder', felder: [{ name: 'g', label: `t(${qx}) =`, breit: true, nach: `= ${qy}` }] },
      pruefe: (w) => (termGleich(w.g, rechts, ['u']) ? { ok: true } : { ok: false, hinweis: termGleich(w.g, mitU(p), ['u']) ? 'Das ist nur \\(f(u)\\). Dazu kommt \\(f\'(u)\\) mal der Abstand in \\(x\\)-Richtung.' : `Setze \\(f(u)\\), \\(f'(u)\\) und \\(x = ${qx}\\) ein. Klammern nicht vergessen.` }),
      tipps: [`Ersetze in \\(f(u) + f'(u) \\cdot (x - u)\\) das \\(x\\) durch \\(${qx}\\).`, 'Für \\(f(u)\\) und \\(f\'(u)\\) setzt du die Terme mit \\(u\\) statt \\(x\\) ein.'],
      loesung: `\\(${rechtsTex} = ${qy}\\)`, loesungWert: true, zusammenfassung: () => `\\(t(${qx}) = ${qy}\\)`,
    }),
    xb: () => stellenSchritt({
      id: 'xb', titel: 'Berührstellen',
      frage: u.length === 2 ? `Löse die Gleichung \\(t(${qx}) = ${qy}\\) nach \\(u\\).` : `Löse die Gleichung \\(t(0) = ${qy}\\) nach \\(u\\). Es gibt genau eine Lösung.`,
      namen: u.length === 2 ? [['u1', 'u_1 ='], ['u2', 'u_2 =']] : [['u1', 'u =']], werte: u,
      tipps: [u.length === 2 ? 'Klammern ausmultiplizieren und zusammenfassen. Es bleibt eine quadratische Gleichung in \\(u\\).' : 'Klammern ausmultiplizieren: \\(u\\) ohne Potenz fällt weg. Es bleibt eine Gleichung mit \\(u^3\\).', `\\(${rechtsTex} = ${qy}\\)`],
      loesung: u.length === 2 ? `\\((u ${qx < 0 ? '+' : '-'} ${Math.abs(qx)})^2 = ${(us[1] - qx) ** 2}\\), also \\(u_1 = ${us[0]},\\ u_2 = ${us[1]}\\)`.replace('(u - 0)^2', 'u^2') : `\\(u^3 = ${us[0] ** 3} \\Rightarrow u = ${us[0]}\\)`,
    }),
    ...(u.length === 2 ? { t1: () => tangenteSchritt('t1', 'Erste Tangente', p, u[0]), t2: () => tangenteSchritt('t2', 'Zweite Tangente', p, u[1]) } : { t1: () => tangenteSchritt('t1', 'Tangente', p, u[0]) }),
  };
  const bild = () => ({
    funktionen: [
      { f: (x) => p.wert(x), farbe: FARBEN[0] },
      ...u.filter((_, i) => da.includes(i)).map((z) => ({ f: (x) => d.wert(z.wert) * (x - z.wert) + p.wert(z.wert), farbe: FARBEN[1], breite: 2.2 })),
    ],
    punkte: [{ x: qx, y: qy, farbe: FARBEN[5], label: 'Q' }, ...u.filter((_, i) => da.includes(i)).map((z) => ({ x: z.wert, y: p.wert(z.wert), farbe: FARBEN[5] }))],
  });
  const reihe = ['abl', 'gl', 'xb', 't1', ...(u.length === 2 ? ['t2'] : [])];
  const m = d.wertExakt(u[0]);
  return {
    text: `Der Punkt \\(${Q}\\) liegt nicht auf dem Graphen von \\(f\\). Bestimme ${u.length === 2 ? 'die beiden Tangenten' : 'die Tangente'} an den Graphen, die durch \\(Q\\) ${u.length === 2 ? 'gehen' : 'geht'}.`,
    tex: `f(x) = ${p.tex()}`,
    werte: { p, x0: u[0], y0: p.wertExakt(u[0]), m, n: p.wertExakt(u[0]).sub(m.mul(u[0])), mN: m, nN: new Bruch(0), xT: new Bruch(0), d, q: [qx, qy],
      antworten: { abl: { a: d.toString() }, gl: { g: rechts }, xb: u.length === 2 ? { u1: String(us[0]), u2: String(us[1]) } : { u1: String(us[0]) }, t1: tangentenAntwort(p, u[0]), ...(u.length === 2 ? { t2: tangentenAntwort(p, u[1]) } : {}) } },
    grafik: { ...bild(), mitte: { x: qx, y: (qy + p.wert(qx)) / 2 }, einheiten: { x: 12, y: 12 } },
    nachSchritt: (sid) => { if (sid === 't1') da.push(0); if (sid === 't2') da.push(1); return bild(); },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
