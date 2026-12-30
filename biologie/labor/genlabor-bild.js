// Genlabor, Zeichnung: Doppelstrang mit mRNA und Kette, gefaltetes Modell, Gelbild. Alle Farben kommen aus F
import { NAMEN } from '../erbgut.js';
import { eigenschaft, anticodon } from './genlabor-rechnen.js';

export const W = 34, HOCH = 334, HOCH_SCHNITT = 220;
const OBEN = 40, B0 = 47, H = 92, B1 = B0 + H, RNA = 190, KETTE = 272;           // Rücken oben, Basen, Rücken unten, mRNA, Mitte der Perlen
const LANG = { A: 50, G: 50, T: 38, C: 38, U: 38 };
const mit = (a, b, p) => a + (b - a) * p, eng = (x) => Math.max(0, Math.min(1, x)), weich = (x) => { x = eng(x); return x * x * (3 - 2 * x); };
const hex = (f) => { f = f.replace('#', ''); if (f.length === 3) f = [...f].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
export const misch = (a, b, p) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mit(v, y[i], p))).join(',')})`; };
const EF = { unpolar: 'gelb', polar: 'tuerkis', sauer: 'rot', basisch: 'blau' }, BF = { A: 'gruen', T: 'rot', G: 'gelb', C: 'blau', U: 'orange' };
export const farbeAS = (F, a) => F[EF[eigenschaft(a)]] || F.grau;
const schrift = (F, f) => (!F.dunkel && f === F.gelb ? F.text : F.karte);
const S = (px, fett = 600) => `${fett} ${px}px Inter, system-ui, sans-serif`;

function rund(x, l, o, b, h, r) { x.beginPath(); x.roundRect(l, o, b, h, r); }
function schild(x, t, mx, my, grund, vorn, px = 11) { x.font = S(px, 750); const b = x.measureText(t).width + 12; x.fillStyle = grund; rund(x, mx - b / 2, my - 8, b, 16, 8); x.fill(); x.fillStyle = vorn; x.textAlign = 'center'; x.fillText(t, mx, my + 0.5); }

// Eine Base: sitzt am Rücken (y), zeigt nach d (1 unten, -1 oben). A und T passen spitz, G und C rund ineinander
function base(x, F, b, mx, y, d, lang, matt = 0) {
  const q = Math.abs(d), s = d < 0 ? -1 : 1, l = Math.max(3, lang * q), h = W / 2 - 1.8, z = 7 * q, f = F[BF[b]];
  x.beginPath(); x.moveTo(mx - h, y); x.lineTo(mx - h, y + s * (l - ('TUC'.includes(b) ? z : 0)));
  if (b === 'T' || b === 'U') x.lineTo(mx, y + s * l);
  if (b === 'A') x.lineTo(mx, y + s * (l - z));
  if (b === 'C') x.quadraticCurveTo(mx, y + s * (l + z), mx + h, y + s * (l - z));
  if (b === 'G') x.quadraticCurveTo(mx, y + s * (l - 2 * z), mx + h, y + s * l);
  x.lineTo(mx + h, y + s * (l - ('TUC'.includes(b) ? z : 0))); x.lineTo(mx + h, y); x.closePath();
  x.fillStyle = matt ? misch(f, F.karte, matt) : f; x.fill();
  if (q > 0.45) { x.globalAlpha *= (q - 0.45) / 0.55; x.fillStyle = matt > 0.4 ? F.text : schrift(F, f); x.font = S(15, 750); x.textAlign = 'center'; x.fillText(b, mx, y + s * (l * 0.44) + 0.5); x.globalAlpha = 1; }
}
// Wasserstoffbrücken in der Fuge: zwei bei A und T, drei bei G und C
function bruecken(x, F, b, mx, y, a) {
  if (a <= 0) return;
  const n = b === 'G' || b === 'C' ? 3 : 2; x.strokeStyle = F.text; x.globalAlpha = a * 0.7; x.lineWidth = 1.6; x.beginPath();
  for (let k = 0; k < n; k++) { const px = mx + (k - (n - 1) / 2) * 7; x.moveTo(px, y - 3.4); x.lineTo(px, y + 3.4); }
  x.stroke(); x.globalAlpha = 1;
}
export function perle(x, F, a, mx, my, r, { ring = 0, name = true, tief = 0 } = {}) {
  const f = tief ? misch(farbeAS(F, a), F.karte, tief) : farbeAS(F, a), g = x.createRadialGradient(mx - r * 0.35, my - r * 0.4, r * 0.1, mx, my, r * 1.05);
  g.addColorStop(0, misch(farbeAS(F, a), F.dunkel ? F.text : F.karte, 0.34 + tief * 0.4)); g.addColorStop(0.6, f); g.addColorStop(1, misch(farbeAS(F, a), F.dunkel ? F.karte : F.text, 0.14 - tief * 0.1));
  x.fillStyle = g; x.beginPath(); x.arc(mx, my, r, 0, 7); x.fill();
  if (ring) { x.strokeStyle = F.violett; x.lineWidth = Math.max(2, r * 0.14); x.beginPath(); x.arc(mx, my, r + x.lineWidth, 0, 7); x.stroke(); }
  if (name && r >= 11) { x.fillStyle = schrift(F, farbeAS(F, a)); x.font = S(Math.min(14, r * 0.72), 750); x.textAlign = 'center'; x.fillText(a, mx, my + 0.5); }
}

/* z: { s, partner, m, lese, gewaehlt, rand, start(Element), marken:{ersatz:Set, einschub:Set, luecken:[]}, neueAS:Map(k→alt), anim:{i,art,p},
   spiel:{phase:'schreiben'|'lesen', p}, schnitte, offen(0..1), schnitt(bool), stuecke } */
export function malStrang({ x, b, h }, F, z, scroll) {
  const n = z.s.length, X0 = z.rand - scroll;
  x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineCap = 'round';
  const spalt = (z.spalt || 0) * (z.offen || 0), weit = (i, art) => { let v = 0; for (const c of z.schnitte) if (c[art] <= i) v += spalt; return v; };
  const rutsch = (i) => (z.anim && z.anim.art !== 'ersatz' && i >= z.anim.i + (z.anim.art === 'einschub') ? (z.anim.art === 'einschub' ? -W : W) * (1 - weich(z.anim.p)) : 0);
  const mx = (i, art = 'oben') => X0 + (i + 0.5) * W + rutsch(i) + (z.schnitt ? weit(i, art) : 0);
  const von = Math.max(0, Math.floor((scroll - z.rand) / W) - 1 - (z.schnitt ? Math.ceil(z.schnitte.length * 2) : 0)), bis = Math.min(n - 1, Math.ceil((scroll + b - z.rand) / W) + 1);
  const sp = z.spiel, kopf = sp?.phase === 'schreiben' ? sp.p : -1, fertig = sp?.phase === 'schreiben' ? Math.floor(sp.p + 0.5) : n;
  const blase = (i) => (kopf < 0 ? 0 : weich((3.6 - Math.abs(i + 0.5 - kopf + 0.6)) / 1.6));          // 1: Strang offen
  const L = z.lese, ges = (i) => L.start >= 0 && i >= L.start && i < L.ende;

  // Leseraster: getönte Dreiergruppen hinter der mRNA
  if (!z.schnitt) for (const [k, c] of L.codons.entries()) {
    if (c.i > bis || c.i + 3 < von || (sp?.phase === 'schreiben' && c.i + 3 > fertig)) continue;
    const l = mx(c.i) - W / 2, r = mx(c.i + 2) + W / 2, start = k === 0, ende = c.as === 'Stopp', f = start ? F.gruen : ende ? F.rot : null;
    x.fillStyle = f ? misch(F.karte, f, 0.2) : k % 2 ? F.karte : F.hell; rund(x, l + 1, RNA - 9, r - l - 2, 62, 9); x.fill();
    x.strokeStyle = f || F.stark; x.lineWidth = f ? 2.5 : 1.5; x.beginPath(); x.moveTo(l + 5, RNA + 43); x.lineTo(l + 5, RNA + 48); x.lineTo(r - 5, RNA + 48); x.lineTo(r - 5, RNA + 43); x.stroke();
    if (f) schild(x, start ? 'Start' : 'Stopp', (l + r) / 2, RNA + 48, f, schrift(F, f));
  }
  // Geänderte Stellen und Auswahl
  for (let i = von; i <= bis; i++) if (!z.schnitt && (z.marken.ersatz.has(i) || z.marken.einschub.has(i))) {
    x.fillStyle = misch(F.karte, F.violett, 0.3); rund(x, mx(i) - W / 2, OBEN - 12, W, 124, 8); x.fill();
    schild(x, z.marken.ersatz.has(i) ? '≠' : '+', mx(i), OBEN - 14, F.violett, F.karte, 13);
  }
  if (z.schnitt) for (const c of z.schnitte) { if (z.offen > 0.02) continue; x.fillStyle = misch(F.karte, F.violett, 0.26); rund(x, mx(c.i) - W / 2 - 1, OBEN - 9, 6 * W + 2, H + 32, 10); x.fill(); }

  if (kopf >= 0) polymerase(x, F, X0 + (kopf - 0.6) * W);
  // Rücken der Stränge
  const ruecken = (y, art, dy = () => 0) => {
    x.strokeStyle = F.dunkel ? F.stark : misch(F.grau, F.karte, 0.25); x.lineWidth = 7;
    const g = z.schnitt && spalt > 0.5 ? [0, ...z.schnitte.map((c) => c[art]), n] : [0, n];
    for (let k = 0; k + 1 < g.length; k++) { const a = Math.max(von, g[k]), e = Math.min(bis, g[k + 1] - 1); if (a > e) continue; x.beginPath(); x.moveTo(mx(a, art) - W / 2 + (a === g[k] ? 2 : 0), y + dy(a)); for (let i = a; i <= e; i++) x.lineTo(mx(i, art) + (i === e ? W / 2 - (e === g[k + 1] - 1 ? 2 : 0) : 0), y + dy(i)); x.stroke(); }
  };
  const hebt = (i) => -9 * blase(i);
  ruecken(OBEN + 3.5, 'oben', hebt); ruecken(B1 + 3.5, 'unten');
  for (let i = von; i <= bis; i++) {
    const o = z.s[i], u = z.partner[i], g = blase(i), neu = z.anim && z.anim.i === i && z.anim.art !== 'verlust' ? weich(z.anim.p) : 1, ab = (1 - neu) * 15, d = 1 - 2 * g;
    const matt = !z.schnitt && L.start >= 0 && !ges(i) ? 0.45 : 0;
    x.globalAlpha = 0.3 + 0.7 * neu; base(x, F, o, mx(i), B0 + hebt(i) - ab, 1, LANG[o], matt);
    x.globalAlpha = 0.3 + 0.7 * neu; base(x, F, u, mx(i, 'unten'), g > 0.5 ? B1 + 7 : B1 + ab, -d, LANG[u], matt); x.globalAlpha = 1;
    if (Math.abs(mx(i) - mx(i, 'unten')) < 1) bruecken(x, F, o, mx(i), B0 + LANG[o] + 2 + (LANG[o] > 40 ? -1 : 1), z.anim?.i === i ? neu - 0.4 : 1 - g * 2);
  }
  if (!z.schnitt) for (const l of z.marken.luecken) { const px = mx(l) - W / 2; x.strokeStyle = F.violett; x.lineWidth = 3; x.beginPath(); x.moveTo(px, OBEN - 10); x.lineTo(px, B1 + 10); x.stroke(); schild(x, '−', px, OBEN - 14, F.violett, F.karte, 13); }

  if (z.schnitt) return schnittBild(x, F, z, mx, b, von, bis);
  const lk = sp?.phase === 'lesen' ? sp.p : sp ? 0 : 1e9, gross = 20, kx = (k) => mx(L.codons[k].i + 1);
  if (sp?.phase === 'lesen') ribosom(x, F, mit(kx(Math.min(Math.floor(lk), L.codons.length - 1)), kx(Math.min(Math.floor(lk) + 1, L.codons.length - 1)), weich((lk % 1 - 0.7) / 0.3)));
  // mRNA
  const p1 = Math.min(bis, fertig - 1), lage = (i) => weich(blase(i));
  if (p1 >= von) {
    x.strokeStyle = misch(F.orange, F.karte, 0.25); x.lineWidth = 6; x.beginPath();
    for (let i = von; i <= p1; i++) { const y = mit(RNA, B1 + 7 + H + 3, lage(i)); if (i === von) x.moveTo(mx(i) - W / 2 + 2, y); x.lineTo(mx(i), y); if (i === p1) x.lineTo(mx(i) + W / 2 - 2, y); } x.stroke();
    for (let i = von; i <= p1; i++) { const p = lage(i), y = mit(RNA + 3, B1 + 7 + H, p), c = z.m[i]; base(x, F, c, mx(i), y, 1 - 2 * p, mit(36, LANG[c], p), L.start >= 0 && !ges(i) ? 0.5 : 0); }
  }
  if (z.gewaehlt != null && !sp) { const px = mx(z.gewaehlt); x.strokeStyle = F.text; x.lineWidth = 2.5; rund(x, px - W / 2 - 1, OBEN - 4, W + 2, B1 + 7 - OBEN + 8, 7); x.stroke(); }

  // Aminosäuren
  const N = L.kette.length, da = Math.min(N, Math.floor(lk + 0.35));
  if (da > 1) { x.strokeStyle = F.stark; x.lineWidth = 6; x.beginPath(); for (let k = 0; k < da; k++) { const px = eng2(kx(k), -W * 5, b + W * 5); if (k) x.lineTo(px, KETTE); else x.moveTo(px, KETTE); } x.stroke(); }
  for (let k = 0; k < da; k++) {
    const px = kx(k); if (px < -60 || px > b + 60) continue;
    const alt = z.neueAS.get(k); perle(x, F, L.kette[k], px, KETTE, gross, { ring: alt });
    x.textAlign = 'center'; x.font = S(12, 600); x.fillStyle = F.grau; if (lk > k + 1.4) x.fillText(NAMEN[L.kette[k]], px, KETTE + 33);
    if (alt && lk > k + 1.4) { x.fillStyle = F.violett; x.font = S(12, 700); x.fillText(alt === 'neu' ? 'neu' : `statt ${alt}`, px, KETTE + 50); }
  }
  if (sp?.phase === 'lesen') for (const k of [Math.floor(lk) - 1, Math.floor(lk)]) if (k >= 0 && k < N) {
    const t = lk - k, rein = weich(t / 0.35), raus = weich((t - 0.95) / 0.45); if (raus >= 1) continue;
    trna(x, F, L.codons[k], L.kette[k], kx(k) + (1 - rein) * 70 - raus * 60, (1 - rein) * 60 + raus * 60, rein * (1 - raus), t < 0.65);
  } else if (k === N && L.stopp >= 0 && lk >= N) { const a = weich((lk - N) / 0.4); x.globalAlpha = a; schild(x, 'Release-Faktor', kx(N), KETTE, F.rot, F.karte, 12); x.globalAlpha = 1; }
  if (!sp && !N) { x.font = S(14); x.fillStyle = F.grau; x.textAlign = 'center'; x.fillText('Kein AUG, also kein Protein', Math.min(b / 2, X0 + n * W / 2), KETTE); }
  if (!sp && L.stopp < 0 && N) { const px = mx(L.ende - 1) + 28; x.font = S(13); x.fillStyle = z.weiter ? F.grau : F.rot; x.textAlign = 'left'; x.strokeStyle = F.stark; x.lineWidth = 4; x.setLineDash([1, 8]); x.beginPath(); x.moveTo(px - 32, KETTE); x.lineTo(px + 20, KETTE); x.stroke(); x.setLineDash([]); x.fillText(z.weiter ? 'geht weiter' : 'kein Stopp', px + 30, KETTE); }

  enden(x, F, mx(0) - W / 2 - 15, mx(n - 1) + W / 2 + 15, z, fertig, mx);
  const px = X0 + (kopf - 0.6) * W, a = kopf < 0 ? 1 : Math.max(eng((px - W * 4 - 165) / 30), eng((-px - W * 4.2) / 30));   // Platz machen für die Polymerase
  legende(x, F, [["Gegenstrang 5' → 3'", 13, 1], ["Codogener Strang 3' → 5'", B1 + 18, a], ["mRNA 5' → 3'", B1 + 34, a]]);
}
const eng2 = (v, a, b) => Math.max(a, Math.min(b, v));
// Beschriftung bleibt beim Schieben links stehen
function legende(x, F, l) { for (const [t, y, a] of l) { if (a <= 0) continue; x.font = S(12, 700); x.textAlign = 'left'; const w = x.measureText(t).width; x.globalAlpha = a; x.fillStyle = F.karte; rund(x, 6, y - 8, w + 10, 16, 6); x.fill(); x.fillStyle = F.grau; x.fillText(t, 11, y + 0.5); x.globalAlpha = 1; } }
function enden(x, F, l, r, z, fertig, mx) {
  x.font = S(14, 750); x.fillStyle = F.text; x.textAlign = 'center';
  for (const [t, y] of [["5'", B0 + 14], ["3'", B1 - 12]]) x.fillText(t, l, y);
  for (const [t, y] of [["3'", B0 + 14], ["5'", B1 - 12]]) x.fillText(t, r, y);
  if (!z.schnitt && fertig > 0) { x.fillText("5'", l, RNA + 20); if (!z.spiel || z.spiel.phase === 'lesen') x.fillText("3'", r, RNA + 20); }
}
function polymerase(x, F, px) {
  x.fillStyle = misch(F.karte, F.tuerkis, F.dunkel ? 0.34 : 0.26); x.strokeStyle = misch(F.karte, F.tuerkis, 0.6); x.lineWidth = 2;
  x.beginPath(); x.ellipse(px, 136, W * 4.1, 112, 0, 0, 7); x.fill(); x.stroke();
}
function ribosom(x, F, px) {
  x.strokeStyle = misch(F.karte, F.violett, 0.55); x.lineWidth = 2;
  x.fillStyle = misch(F.karte, F.violett, F.dunkel ? 0.36 : 0.22); x.globalAlpha = 0.55; rund(x, px - W * 4, RNA + 26, W * 8, HOCH - RNA - 30, 46); x.fill(); x.globalAlpha = 0.8; x.stroke();
  x.fillStyle = misch(F.karte, F.violett, F.dunkel ? 0.26 : 0.14); x.globalAlpha = 0.45; rund(x, px - W * 3.2, RNA - 22, W * 6.4, 50, 22); x.fill(); x.globalAlpha = 0.8; x.stroke(); x.globalAlpha = 1;
}
function trna(x, F, c, as, px, dy, a, traegt) {
  const o = RNA + 41 + dy, anti = anticodon(c.codon), f = misch(F.grau, F.karte, 0.35);
  x.globalAlpha = a; x.strokeStyle = f; x.lineWidth = 7; x.beginPath(); x.moveTo(px - 24, o + 27); x.lineTo(px + 24, o + 27); x.moveTo(px, o + 27); x.lineTo(px, o + 58); x.stroke();
  [...anti].forEach((b, i) => { const g = F[BF[b]], l = px + (i - 1) * W - 12; x.globalAlpha = a; x.fillStyle = g; rund(x, l, o + 2, 24, 21, 5); x.fill(); x.fillStyle = schrift(F, g); x.font = S(13, 750); x.textAlign = 'center'; x.fillText(b, l + 12, o + 13); });
  x.globalAlpha = a; if (traegt) perle(x, F, as, px, o + 70, 18); x.globalAlpha = 1;
}
function schnittBild(x, F, z, mx, b, von, bis) {
  x.lineWidth = 3; x.strokeStyle = F.violett;
  if (z.offen < 0.02) for (const c of z.schnitte) {
    const o = mx(c.oben) - W / 2, u = mx(c.unten) - W / 2, m = B0 + H / 2; x.setLineDash([7, 6]); x.beginPath(); x.moveTo(o, OBEN - 14); x.lineTo(o, m); x.lineTo(u, m); x.lineTo(u, B1 + 22); x.stroke(); x.setLineDash([]);
    x.fillStyle = F.violett; for (const [px, y, d] of [[o, OBEN - 6, 1], [u, B1 + 13, -1]]) { x.beginPath(); x.moveTo(px - 7, y - 9 * d); x.lineTo(px + 7, y - 9 * d); x.lineTo(px, y); x.fill(); }
  }
  const y = 186;
  z.stuecke.forEach((s, k) => {
    const l = mx(s.von) - W / 2 + 4, r = mx(s.bis - 1) + W / 2 - 4; if (r < -20 || l > b + 20) return;
    x.strokeStyle = F.grau; x.lineWidth = 2; x.beginPath(); x.moveTo(l, y - 7); x.lineTo(l, y); x.lineTo(r, y); x.lineTo(r, y - 7); x.stroke();
    const t = `${s.n} Basenpaare`, w = 96, m = eng2((l + r) / 2, Math.min(r - w / 2, w / 2 + 8), Math.max(l + w / 2, b - w / 2 - 8)); schild(x, t, r - l < w ? (l + r) / 2 : m, y, F.text, F.karte, 12);
  });
  const n = z.s.length; enden(x, F, mx(0) - W / 2 - 15, mx(n - 1) + W / 2 + 15, z, 0, mx);
  legende(x, F, [["Gegenstrang 5' → 3'", 13, 1], ["Codogener Strang 3' → 5'", B1 + 20, 1]]);
}

// Gel: kleine Stücke wandern weiter (nach unten). Marker mit bekannten Längen
export function malGel({ x, b, h }, F, stuecke, ganz) {
  const o = 34, u = h - 14, y = (n) => o + 14 + (u - o - 26) * (1 - Math.log(Math.max(n, 8) / 8) / Math.log(320 / 8)), l = 46, sp = Math.min(92, (b - l - 14) / 3), dunkel = F.dunkel ? F.hell : misch(F.blau, F.text, 0.55), hell = F.dunkel ? F.tuerkis : F.karte;
  x.textBaseline = 'middle'; x.fillStyle = dunkel; rund(x, l, o - 8, sp * 3, u - o + 14, 12); x.fill();
  const bande = (k, n, a) => { const mx = l + sp * (k + 0.5), w = sp * 0.62; x.globalAlpha = a * 0.28; x.fillStyle = hell; rund(x, mx - w / 2 - 3, y(n) - 5, w + 6, 10, 5); x.fill(); x.globalAlpha = a; rund(x, mx - w / 2, y(n) - 2.5, w, 5, 2.5); x.fill(); x.globalAlpha = 1; };
  x.textAlign = 'center'; x.font = S(12, 700); x.fillStyle = F.grau; ['Marker', 'vorher', 'nachher'].forEach((t, k) => x.fillText(t, l + sp * (k + 0.5), 13));
  for (let k = 0; k < 3; k++) { x.globalAlpha = 0.35; x.fillStyle = F.dunkel ? F.karte : F.text; rund(x, l + sp * k + sp * 0.19, o - 2, sp * 0.62, 5, 2); x.fill(); x.globalAlpha = 1; }
  for (const n of [300, 150, 75, 40, 20, 10]) { bande(0, n, 0.75); x.textAlign = 'right'; x.font = S(12); x.fillStyle = F.grau; x.fillText(n, l - 7, y(n)); }
  bande(1, ganz, 1); const zahl = new Map(); for (const s of stuecke) zahl.set(s.n, (zahl.get(s.n) || 0) + 1); for (const [n, k] of zahl) bande(2, n, Math.min(1, 0.8 + k * 0.1));
}

// Gefaltete Perlenkette: einfaches Kräftemodell in drei Dimensionen. Unpolare Perlen suchen die Mitte, gegensätzliche Ladungen ziehen sich an
export function faltung() {
  const P = []; let hitze = 0, wx = 0.4, wy = 0.3, sicht = 5;
  const zufall = (k) => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) - 0.5; };
  const setz = (kette, neu) => {
    if (neu) P.length = 0;
    while (P.length > kette.length) P.pop();
    let anders = neu;
    kette.forEach((a, k) => {
      if (!P[k]) { const q = P[k - 1] || { x: -1, y: 0, z: 0 }; P[k] = { x: q.x + 0.8 + zufall(k), y: q.y + zufall(k + 50) * 1.4, z: q.z + zufall(k + 90) * 1.4, vx: 0, vy: 0, vz: 0, a: '' }; }
      if (P[k].a !== a) { P[k].a = a; P[k].e = eigenschaft(a); anders = true; P[k].vx += zufall(k + 7) * 0.5; P[k].vy += zufall(k + 8) * 0.5; }
    });
    if (anders) hitze = 1;
  };
  const schritt = () => {
    const n = P.length;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const p = P[i], q = P[j]; let dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z; const d = Math.hypot(dx, dy, dz) || 0.01; let f = 0;
      if (j === i + 1) f = (d - 1) * 0.5; else {
        if (d < 1.6) f -= (1.6 - d) * 0.35;
        if (j === i + 2 && d < 1.8) f -= (1.8 - d) * 0.12;
        const l = p.e === 'sauer' ? -1 : p.e === 'basisch' ? 1 : 0, m = q.e === 'sauer' ? -1 : q.e === 'basisch' ? 1 : 0;
        if (p.e === 'unpolar' && q.e === 'unpolar' && d > 1.6) f += 0.045 / d; else if (l * m && d > 1.5) f -= l * m * 0.07 / d; else if ((l || m) && d < 3) f -= 0.02;
      }
      f /= d; dx *= f; dy *= f; dz *= f; p.vx += dx; p.vy += dy; p.vz += dz; q.vx -= dx; q.vy -= dy; q.vz -= dz;
    }
    let mx = 0, my = 0, mz = 0; for (const p of P) { mx += p.x / n; my += p.y / n; mz += p.z / n; }
    for (const p of P) { const k = p.e === 'unpolar' ? 0.012 : 0.002; p.x -= mx; p.y -= my; p.z -= mz; p.vx = (p.vx - p.x * k) * 0.82; p.vy = (p.vy - p.y * k) * 0.82; p.vz = (p.vz - p.z * k) * 0.82; p.x += p.vx; p.y += p.vy; p.z += p.vz; }
  };
  const ziel = () => { let r = 2; for (const p of P) r = Math.max(r, Math.hypot(p.x, p.y, p.z)); return r + 0.65; };
  return {
    setz, dreh(a, b) { wy += a; wx = eng2(wx + b, -1.4, 1.4); },
    sofort() { for (let i = 0; i < 700; i++) schritt(); sicht = ziel(); hitze = 0; },
    takt(dt) { if (hitze <= 0) return false; for (let i = 0; i < 2; i++) schritt(); hitze -= dt / 6; wy += dt * 0.25 * eng(hitze * 2); sicht += (ziel() - sicht) * Math.min(1, dt * 4); return true; },
    mal({ x, b, h }, F, marken) {
      x.textBaseline = 'middle';
      if (!P.length) { x.font = S(14); x.fillStyle = F.grau; x.textAlign = 'center'; x.fillText('Noch keine Kette', b / 2, h / 2); return; }
      const m = Math.min(Math.min(b, h) / 2 / sicht, 46), r = m * 0.5, cy = Math.cos(wy), sy = Math.sin(wy), cx = Math.cos(wx), sx = Math.sin(wx);
      const Q = P.map((p, k) => { const a = p.x * cy + p.z * sy, c = p.z * cy - p.x * sy, y = p.y * cx - c * sx, z = c * cx + p.y * sx; return { k, a: p.a, x: b / 2 + a * m, y: h / 2 + y * m, z }; });
      const teile = [...Q.map((q) => ({ z: q.z, q })), ...Q.slice(1).map((q, i) => ({ z: Math.min(q.z, Q[i].z) - 0.01, l: [Q[i], q] }))].sort((p, q) => p.z - q.z), tief = (z) => eng(0.24 - z / sicht * 0.3) * 0.9;
      x.lineCap = 'round';
      for (const t of teile) if (t.l) { x.strokeStyle = misch(F.grau, F.karte, eng(0.25 + tief(t.z))); x.lineWidth = r * 0.5; x.beginPath(); x.moveTo(t.l[0].x, t.l[0].y); x.lineTo(t.l[1].x, t.l[1].y); x.stroke(); } else perle(x, F, t.q.a, t.q.x, t.q.y, r * (1 + t.z / sicht * 0.12), { ring: marken.has(t.q.k), tief: tief(t.z) });
    },
  };
}
