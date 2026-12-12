// Typische Fehler beim Umformen erkennen: nur eine Seite, Vorzeichen, falsche Zahl, Klammern

import { einlesen, alsPoly, polyTex } from '../../core/symbolik.js';
import { Bruch } from '../../core/bruch.js';

const plus = (d) => { const t = polyTex(d); return t.startsWith('-') ? `- ${t.slice(1).trim()}` : `+ ${t}`; };
const mal = (k) => {
  const b = new Bruch(k.z, k.n);
  if (b.ganz) return b.z < 0 ? `mit \\((${b.tex()})\\) multipliziert` : `mit \\(${b.tex()}\\) multipliziert`;
  if (Math.abs(b.z) === 1) return `durch \\(${b.n}\\) geteilt`;
  return `mit \\(${b.tex()}\\) multipliziert`;
};
const SEITE = { l: 'links', r: 'rechts' };

// Faktor k mit neu = k·alt (oder null)
function faktor(alt, neu) {
  if (alt.null || neu.null) return null;
  const t0 = alt.terme[0];
  const g = neu.terme.find((t) => JSON.stringify(t.e) === JSON.stringify(t0.e));
  if (!g) return null;
  const k = g.c.div(t0.c);
  const schoen = k.ganz || Math.abs(k.z) === 1; // ganze Zahl oder 1/n
  return schoen && alt.skal(k).gleich(neu) ? k : null;
}

// Wurde nur ein Teil der Summanden mit k verändert?
function gemischt(alt, neu, k) {
  if (alt.terme.length < 2 || neu.terme.length !== alt.terme.length) return false;
  let skaliert = 0, gleich = 0;
  for (const t of alt.terme) {
    const g = neu.terme.find((x) => JSON.stringify(x.e) === JSON.stringify(t.e));
    if (!g) return false;
    if (g.c.eq(t.c.mul(k))) skaliert++; else if (g.c.eq(t.c)) gleich++; else return false;
  }
  return skaliert > 0 && gleich > 0;
}

export function diagnose(vorher, eingabe) {
  try {
    const A = einlesen(vorher), B = einlesen(eingabe);
    if (A.t !== 'gl' || B.t !== 'gl' || A.rel || B.rel) return null;
    const [Lp, Rp, Ln, Rn] = [A.l, A.r, B.l, B.r].map(alsPoly);
    if (!Lp || !Rp || !Ln || !Rn) return null;
    const dl = Ln.sub(Lp), dr = Rn.sub(Rp);
    const klVorher = /\(/.test(vorher), klNeu = /\(/.test(eingabe);

    // Klammern falsch aufgelöst: genau eine Seite stimmt nicht mehr
    if (klVorher && !klNeu && dl.null !== dr.null) {
      const s = dl.null ? 'r' : 'l';
      const roh = (s === 'l' ? vorher.split('=')[0] : vorher.split('=')[1]) || '';
      if (/-\s*\d*\s*\(/.test(roh)) return `Auf der ${s === 'l' ? 'linken' : 'rechten'} Seite stimmt das Auflösen der Klammer nicht. Steht vor der Klammer ein Minus, drehen sich <b>alle</b> Vorzeichen in der Klammer um.`;
      if (/\d\s*\(/.test(roh)) return `Auf der ${s === 'l' ? 'linken' : 'rechten'} Seite stimmt das Auflösen der Klammer nicht. Die Zahl vor der Klammer muss mit <b>jedem</b> Summanden in der Klammer multipliziert werden.`;
    }

    // nur eine Seite verändert (Addition/Subtraktion)
    if (dl.null !== dr.null) {
      const [s, d] = dl.null ? ['r', dr] : ['l', dl];
      const k = faktor(s === 'l' ? Lp : Rp, s === 'l' ? Ln : Rn);
      if (k && !k.eq(1)) return `Du hast nur die ${s === 'l' ? 'linke' : 'rechte'} Seite ${mal(k)}. Auch die ${s === 'l' ? 'rechte' : 'linke'} Seite muss mit.`;
      return `Du hast nur ${SEITE[s]} etwas gerechnet (\\(${plus(d)}\\)). Eine Umformung muss auf <b>beiden</b> Seiten stehen.`;
    }

    // links und rechts das Gegenteil
    if (!dl.null && dl.gleich(dr.neg())) return `Links hast du \\(${plus(dl)}\\) gerechnet, rechts \\(${plus(dr)}\\) – das ist das Gegenteil. Auf beiden Seiten muss dieselbe Rechnung stehen.`;

    // Multiplizieren / Dividieren
    const kl = faktor(Lp, Ln), kr = faktor(Rp, Rn);
    if (kl && kr && !kl.eq(kr)) return `Links hast du ${mal(kl)}, rechts ${mal(kr)}. Es muss auf beiden Seiten <b>dieselbe</b> Zahl sein.`;
    if (kl && !kl.eq(1) && !kr) {
      if (gemischt(Rp, Rn, kl)) return `Rechts hast du nicht jeden Summanden ${mal(kl)}. Jeder Summand muss mit.`;
      return `Links hast du ${mal(kl)}, rechts stimmt das nicht. Jeder Summand auf der rechten Seite muss genauso behandelt werden.`;
    }
    if (kr && !kr.eq(1) && !kl) {
      if (gemischt(Lp, Ln, kr)) return `Links hast du nicht jeden Summanden ${mal(kr)}. Jeder Summand muss mit.`;
      return `Rechts hast du ${mal(kr)}, links stimmt das nicht. Jeder Summand auf der linken Seite muss genauso behandelt werden.`;
    }
    for (const [alt, neu, s, k] of [[Lp, Ln, 'Links', kr], [Rp, Rn, 'Rechts', kl]]) if (k && !k.eq(1) && gemischt(alt, neu, k)) return `${s} hast du nicht jeden Summanden ${mal(k)}. Jeder Summand muss mit.`;
  } catch { /* keine Diagnose */ }
  return null;
}
