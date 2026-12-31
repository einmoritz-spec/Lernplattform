/* Der Fang: Vögel, die Fische fressen, tragen beim Heranzoomen einen Fisch (js/fisch3d.js) im Schnabel. Gehört zu nah-vogel3d.js, geladen nur für diese Arten.
   Hat der Vogel auf der Startseite schon einen Fisch (Bilder y0 bis y4, F, A), hält er denselben auch von Nahem. Sonst holt er sich beim Tauchen oder Zustoßen oft selbst einen.
   Ablauf: quer halten und schütteln, hochwerfen und mit dem Kopf voran drehen, in Schüben schlucken.
     VogelFang.kann(id)     frisst diese Art Fische?
     VogelFang.neu(g, o)    → { vorn(dt, H, leben, heim) vor dem Zeichnen, vorher(V, auge, linie), nachher(), weg() }
       o: { B Vogelbild, id, fr Bild der Startseite, nass, wat, luft, satt() Fisch der Startseite ist gefressen }
   Arten mit eigenem Modell (art.greif3d) schließt js/greif3d-app.js an: art.KIEFER, art.SPITZE, B.letzte, dazu art.gelenk (Mundwinkel bis Kiefergelenk) und art.mundmitte.
   Zugestoßen (Watvögel) meldet das Verhalten mit H.stoss 0 bis 1, beim alten Modell die Haltung H.posen.stoss. */
window.VogelFang = (() => {
"use strict";
const { v, q } = Vogel3D, PI = Math.PI, sin = Math.sin, klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), weich = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mi = (a, b, t) => a + (b - a) * t;
/* cm: Länge des Fischs, wie FISCHT in tools/voegel/bilder.js. fern: silbrige Arten, so wie der Fisch auf der Startseite aussieht. nah: selbst gefangen */
const FANG = {
  kormoran: { cm: 15, fern: ["rotauge", "ukelei"], nah: ["barsch", "rotauge", "forelle"], meer: ["hering"] },
  haubentaucher: { cm: 10, fern: ["ukelei", "rotauge"], nah: ["barsch", "rotauge", "ukelei"], meer: ["hering"] },
  rothalstaucher: { cm: 8, fern: ["ukelei", "rotauge"], nah: ["barsch", "rotauge", "stichling"], meer: ["hering"] },
  zwergtaucher: { cm: 4.5, fern: ["stichling", "ukelei"], nah: ["stichling", "elritze"] },
  sterntaucher: { cm: 12, fern: ["hering"], nah: ["hering", "ukelei"], meer: ["hering", "sandaal"] },
  gaensesaeger: { cm: 11, fern: ["ukelei"], nah: ["forelle", "ukelei", "barsch"], meer: ["hering"] },
  mittelsaeger: { cm: 11, fern: ["hering"], nah: ["stichling", "ukelei"], meer: ["sandaal", "hering"] },
  zwergsaeger: { cm: 7, fern: ["ukelei"], nah: ["stichling", "elritze", "ukelei"] },
  graureiher: { cm: 15, fern: ["rotauge", "ukelei"], nah: ["barsch", "rotauge", "forelle"] },
  silberreiher: { cm: 13, fern: ["rotauge", "ukelei"], nah: ["rotauge", "barsch", "ukelei"] },
  rohrdommel: { cm: 9, fern: ["rotauge", "ukelei"], nah: ["rotauge", "barsch", "stichling"] },
  eisvogel: { cm: 5.6, fern: ["ukelei"], nah: ["elritze", "stichling", "ukelei"] }
};
const art = id => FANG[id.replace(/-.*$/, "")], kann = id => !!art(id), fisch = fr => /^(y\d|[FA]\d)/.test(fr || "");
const QUER = v.e([-.42, .72, -.55]), LANG = v.e([-1, .04, 0]), kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function neu(g, { B, id, fr, nass, wat, luft, meer, satt }) {
  const a = B.art, D = art(id), vogel = id.replace(/-.*$/, ""), aus = l => l[Math.random() * l.length | 0], KS = v.p(a.SPITZE, a.KIEFER, -1), len = v.l(KS), X = v.e(KS), Y = [-X[1], X[0], 0], eis = vogel === "eisvogel", reiher = /reiher|dommel/.test(vogel), da = fisch(fr);
  let F = null, mass = 0, st = "", u = 0, dauer = 0, erster = false, gefressen = false, getaucht = false, gestossen = false, T = 0, L = null, los = nass && !da ? 4 + Math.random() * 4 : 1e9, zapp = 0, leer = false;
  /* Mal geht er leer aus, aber nie zweimal hintereinander. Dann taucht er bald noch einmal */ const glueck = () => { leer = !leer && Math.random() > .75; if (leer && nass) los = T + 9 + Math.random() * 6; return !leer; };
  /* Lage: w 0 quer bis 1 längs, s wie weit er im Schlund ist (0 bis 1), h Wurf */ const P = { w: 0, s: 0, h: 0, auf: 0 };
  const nimm = (l, cm) => { F?.weg(); F = Fisch3D.neu(g, aus(l)); mass = cm * a.mcm; Object.assign(P, { w: 0, s: 0, h: 0 }); }, geh = (n, d) => { st = n; u = 0; dauer = d; }, fertig = () => { F?.weg(); F = null; geh("", 0); if (erster) { erster = false; gefressen = true; satt?.(); } };
  if (da) { nimm(meer && D.meer || D.fern, D.cm); erster = true; if (/^y3/.test(fr)) { P.w = 1; geh("laengs", 1.8); } else if (/^y4/.test(fr)) { P.w = 1; P.s = .45; geh("schluck", 1); u = .45; } else geh("quer", 4 + Math.random() * 1.5); }
  /* Wo der Fisch längs im Schnabel liegt: Abstand der Schnauze vom Mundwinkel */ const LG = .46, bei = () => mi(reiher ? .72 : .66, .60, P.w), griff = () => mi(.40, LG, P.w);
  const dicke = () => { const t = klemm(griff() + P.s * (1 - LG) * 1.15, .02, .98); if (P.s > 0 && griff() + P.s * .8 > 1) return 0; const s = Fisch3D.schnitt(F.id, t), d = richtung(), o = oben(d), z = kreuz(d, o); return Math.hypot(s.h * o[1], s.b * z[1]) / Math.max(.55, Math.sqrt(1 - d[1] * d[1])) * mass; };
  function richtung() { return v.e(QUER.map((x, i) => mi(x, LANG[i], P.w))); }
  /* längs etwas auf die Seite gekippt, so passt er besser in den Schnabel */ function oben(d) { const o = v.e(kreuz(d, [0, 0, 1])), z = kreuz(d, o), k = .75 * P.w; return o.map((x, i) => x * Math.cos(k) + z[i] * sin(k)); }
  return {
    get fisch() { return F ? F.id : ""; }, get stand() { return st; },
    /* ändert die Haltung H, bevor der Vogel gezeichnet wird */
    vorn(dt, H, leben, heim) {
      T += dt; u += dt; const tat = leben?.tat, stoss = H.stoss ?? H.posen?.stoss ?? 0, wl = a.greif3d && a.wl || 0 /* eigene Schwimmer sinken um wl ein: Tiefe und Höhe über Wasser ab da */; /* Hier schluckt er den echten Fisch, nicht die Haltung dazu */ if (H.posen?.schlucken) H.posen = { ...H.posen, schlucken: 0 };
      if (leben && !F && !heim) {
        if (T > los) { los = 1e9; leben.tu("tauchen"); }
        if (tat === "tauchen") { if (!getaucht) los = 1e9; if (H.y + wl < -(a.box[1][1] - wl) * .8 && !getaucht) { getaucht = true; if (glueck()) { nimm(meer && D.meer || D.nah, D.cm * (.85 + Math.random() * .25)); geh("unten", 1e9); } } } else getaucht = false;
        if (wat && stoss > .7) { if (!gestossen && glueck()) { nimm(D.nah, D.cm * (.85 + Math.random() * .25)); geh("unten", 1e9); } gestossen = true; } else if (!stoss) gestossen = false;
      }
      if (!F) return;
      if (st === "unten") { if (nass ? H.y + wl > -.25 * (a.box[1][1] - wl) : !(stoss > .3)) geh("quer", 2.6 + Math.random() * 1.6); }
      /* zurück zur Startseite: Den Fisch von dort hält er wieder so wie dort. Einen eigenen schluckt er schnell */
      if (heim && st !== "unten") { if (erster) { const w = /^y[34]/.test(fr) ? 1 : 0; if (P.s <= .46) { P.w += (w - P.w) * Math.min(1, dt * 7); P.s += ((/^y4/.test(fr) ? .45 : 0) - P.s) * Math.min(1, dt * 7); P.h *= Math.max(0, 1 - dt * 8); geh("heim", 1e9); } } else if (st === "quer") geh("wurf", .3); else if (st === "laengs") geh("schluck", .7); else if (st === "schluck") dauer = Math.min(dauer, .7); }
      if (st === "heim" && !heim) geh(P.w > .5 ? "laengs" : "quer", 1);
      if (u >= dauer) { if (st === "quer" && !luft) geh("wurf", .5); else if (st === "wurf") geh("laengs", heim ? .1 : .35 + Math.random() * .3); else if (st === "laengs") geh("schluck", heim ? .7 : 1.5); else if (st === "schluck") return fertig(); }
      const k = klemm(u / dauer); let heb = 0;
      if (st === "wurf") { P.w = weich(.1, .85, k); P.h = sin(PI * k); heb = .5 * weich(0, .6, k); } else if (st === "laengs") { P.w = 1; P.h = 0; heb = .5; } else if (st === "schluck") { P.w = 1; P.h = 0; const n = 3, i = Math.floor(k * n), r = k * n - i; P.s = Math.max(P.s, k >= 1 ? 1 : (i + weich(.15, .75, r)) / n); heb = .55 * (1 - weich(.8, 1, k)); H.kehle = Math.max(H.kehle || 0, .4 * sin(PI * k)); H.kn = (H.kn || 0) + .07 * sin(k * n * 2 * PI); }
      /* Nach oben schauen, damit der Fisch rutscht */ if (!(H.flug > .5)) { H.kn = (H.kn || 0) + heb * (reiher ? .8 : .7); if (a.greif3d) H.hh = (H.hh || 0) + heb * 2.5; /* dort heißt hals: nach vorn gestreckt. Also den Kopf heben (Bauplan-cm) */ else H.hals = (H.hals || 0) + heb * .3; }
      /* Schütteln: Eisvögel schlagen den Fisch auf den Ast, andere rütteln ihn kurz */ if (st === "quer" && !luft && !heim) { const y = u % (eis ? 1.5 : 2.2), e = weich(.55, .7, y) * (1 - weich(1.15, 1.3, y)); H.kd = (H.kd || 0) + e * (eis ? .75 : .28) * sin(T * (eis ? 17 : 26)); if (eis) H.kn -= .3 * e; zapp = Math.max(zapp, e); }
      zapp = Math.max(0, zapp - dt * 1.3); if (Math.random() < dt * .7) zapp = 1;
      /* So weit offen, wie der Fisch dick ist */ const ab = bei() * len + (a.gelenk || 0); P.auf = klemm(1.2 * dicke() / ab, 0, .75) + P.h * .22; H.schnabel = P.auf;
    },
    /* L.klemm schneidet ab, was schon im Schlund steckt */
    vorher(V, auge, linie) {
      if (!F) return; const G = B.letzte, [K7, E, lok] = [G.P[1], G.E[1], G.Q[1]], hi = p => Vogel3D.M.punkt(G.K, v.p(v.p(q.dreh(lok, v.p(p, K7, -1)), K7), E)), ri = d => q.dreh(G.rk, q.dreh(lok, d));
      const w = -(a.mundmitte || .28) * P.auf, aus = ([x, y, z]) => [0, 1, 2].map(i => X[i] * x + Y[i] * y + (i === 2 ? z : 0)), dreh = ([x, y, z]) => [x * Math.cos(w) - y * sin(w), x * sin(w) + y * Math.cos(w), z], d0 = richtung(), o0 = oben(d0), d = v.e(ri(aus(dreh(d0)))), o = v.e(ri(aus(dreh(o0)))), z = kreuz(d, o), rein = P.s * (mass * (1 - LG) + bei() * len), ort = v.p(v.p(a.KIEFER, aus([-(a.gelenk || 0), 0, 0])) /* um diesen Punkt öffnet der Schnabel */, aus(dreh([(a.gelenk || 0) + bei() * len - rein, 0, 0]))), p = v.p(hi(ort), [0, P.h * len * .35, 0]);
      const n = v.e(ri(X)), m = hi(a.KIEFER), schnitt = P.w > .4 ? v.k(m, n) : -1e9;
      const lebt = st === "schluck" ? .4 : 1; L = { M: [...d, 0, ...o, 0, ...z, 0, ...p, 1], mass, V, auge, uL: B.uL, griff: griff(), bieg: [mi(-.55, 0, P.w) + .35 * zapp * sin(T * 9) * (1 - P.w), (.012 + .05 * zapp) * lebt, T * (5 + 16 * zapp), .35 * zapp * lebt], klemm: [...n, schnitt + len * .04], wasser: linie, licht: B };
      F.zeichne(L, "koerper");
    },
    nachher() { if (F && L) F.zeichne(L, "flossen"); }, weg() { F?.weg(); F = null; }
  };
}
return { kann, neu, fisch, FANG };
})();
