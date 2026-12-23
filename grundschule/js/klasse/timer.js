/* Klassenwerkzeug Timer: Zifferblatt wie ein Time Timer (Restzeit als Fläche, feine Skala, Ziehgriff) + große Ziffern, Stoppuhr.
   Zustand liegt in KL.T, damit der Timer beim Seitenwechsel weiterläuft (Chip in der Kopfzeile, im Vollbild kleine Uhr oben rechts). */
(() => {
  const { $, $$, ic, T, zeit, einst, speichern, gong } = KL;
  const SKALEN = [5, 10, 15, 20, 30, 45, 60, 90, 120];
  const VOR = [1, 2, 3, 5, 10, 15, 20, 30, 45, 60];
  const FARBEN = { blau: ["Blau", "#3d7be0"], rot: ["Rot", "#e2574a"], gruen: ["Grün", "#2f9e66"], lila: ["Lila", "#8a5fd6"], orange: ["Orange", "#e98a1f"] };
  let el, hoerer, taste, ziehSkala = 0, ziehAbbruch = null;
  const E = () => { const e = einst("timer", { ton: true, dauer: 5, farbe: "blau", anzeige: "uhr", warnen: true, form: "rund", rand: false, perlen: true, richtung: "hoch" }); delete e.waehrend; delete e.danach; delete e.ziffern; return e; }; // Bilder werden nicht gespeichert
  /* Anzeige: nur die Uhr (Standard), Uhr und Ziffern, nur die Ziffern, nur am Rand der Tafel (die Mitte bleibt frei, solange die Zeit läuft).
     Gilt auch für die Stoppuhr: bei „Uhr“ nur das Zifferblatt (volle Minuten als Zahl in der Mitte), ohne Ziffern. */
  const ANZEIGEN = [["uhr", "Uhr", '<circle cx="12" cy="12" r="8.5"/><path d="M12 12V6.5"/>'], ["beides", "Uhr + Zeit", '<circle cx="12" cy="8.6" r="6"/><path d="M12 5.8v2.8l1.8 1.2"/><text x="12" y="22.4" text-anchor="middle" font-size="7.6" font-weight="800" font-family="Nunito,sans-serif" fill="currentColor" stroke="none">0:00</text>'], ["zeit", "Zeit", '<text x="12" y="15.6" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Nunito,sans-serif" fill="currentColor" stroke="none">0:00</text>'], ["rand", "Rand", '<rect x="3.5" y="5.5" width="17" height="13" rx="3" opacity=".35"/><path d="M12 5.5h5.5a3 3 0 0 1 3 3V13"/>']];
  /* Richtung: „hoch“ (Standard) – die Fläche füllt sich, die Ziffern zählen hoch; „ab“ – die Restzeit wird weniger (wie ein Time Timer) */
  const hoch = () => E().richtung !== "ab";
  KL.timerHoch = hoch;
  KL.timerBedienen = { startPause: () => startPause(), plus: m => plus(m), zurueck: () => zurueck() };   // Steuerung vom zweiten Bildschirm (js/bildschirm.js)
  const zeitAuf = ms => zeit(Math.floor(ms / 1000) * 1000);
  const anzeige = () => ANZEIGEN.some(([k]) => k === E().anzeige) ? E().anzeige : "uhr";
  /* Farbe: einer der Töne oder eine eigene (#rrggbb) */
  const farbeHex = () => FARBEN[E().farbe]?.[1] || (/^#[0-9a-f]{6}$/i.test(E().farbe) ? E().farbe : FARBEN.blau[1]);
  const form = () => ["eckig", "balken"].includes(E().form) ? E().form : "rund";
  /* Bilder: „Währenddessen“ (wie sich die Kinder verhalten, solange die Zeit läuft) und „Danach“ (was nach Ablauf kommt).
     Ist die Zeit um, steht „Danach“ groß als Karte neben dem Timer (0:00). */
  /* Form, Farbe, Ziffern, Rand usw. werden (pro Klasse) gespeichert; die Bilder nicht – sie gehören zur jeweiligen Aktivität
     und gelten nur bis zum Zurücksetzen nach Ablauf bzw. bis die Seite neu geladen wird. */
  T.bilder ||= { waehrend: "", danach: "" };
  const bildVon = k => window.KL_BILDER?.[T.bilder[k]] || null;
  const mitteBild = () => T.fertig ? null : bildVon("waehrend");

  const skala = () => ziehSkala || SKALEN.find(s => s * 60e3 >= T.dauer) || 120;
  /* Maße im 240er-Raster: Rand 116, Zahlenring 101, Striche 86–92, Spur/Fläche 80 */
  const C = 120, R_FL = 80, R_ST = 86;
  const pt = (r, a) => { a = (a - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  /* Eckige Form: Squircle (abgerundetes Quadrat); EK gilt beim Zeichnen der Scheibe, S verkleinert, damit Zahlen in den Ecken Platz haben */
  let EK = false;
  const S_EK = .86, N_EK = 4.2;
  const kq = t => { const c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t)); return 1 / Math.pow(Math.pow(c, N_EK) + Math.pow(s, N_EK), 1 / N_EK); };
  const ptK = (r, g) => { if (!EK) return pt(r, g); const t = (g - 90) * Math.PI / 180, k = kq(t) * S_EK; return [C + r * k * Math.cos(t), C + r * k * Math.sin(t)]; };
  const squircle = r => { let d = ""; for (let g = 0; g < 360; g += 2) { const [x, y] = ptK(r, g); d += (g ? "L" : "M") + f1(x) + " " + f1(y); } return d + "Z"; };
  const f1 = n => n.toFixed(2);
  /* Kreisausschnitt von a0 bis a1 (Anteile, 0 = oben, im Uhrzeigersinn) */
  function teil(a0, a1, kl, r = R_FL) {
    if (a1 - a0 <= 0.0005) return "";
    if (a0 <= 0 && a1 >= .9995) return EK ? `<path d="${squircle(r)}" class="${kl}"/>` : `<circle cx="${C}" cy="${C}" r="${r}" class="${kl}"/>`;
    const clip = EK ? ' clip-path="url(#kwTClip)"' : ""; if (EK) r = 200;
    const [x0, y0] = pt(r, a0 * 360), [x1, y1] = pt(r, Math.min(.9999, a1) * 360);
    return `<path class="${kl}"${clip} d="M${C} ${C}L${f1(x0)} ${f1(y0)}A${r} ${r} 0 ${a1 - a0 > .5 ? 1 : 0} 1 ${f1(x1)} ${f1(y1)}Z"/>`;
  }
  const sektor = (anteil, r = R_FL) => teil(0, anteil, "kw-t-rest", r);
  /* Skala: Zahlen alle L Minuten (höchstens 15), Striche je Minute und feiner (höchstens 120).
     Bis 30 Minuten steht jede Minute als Zahl am Rand – die Zwischenzahlen kleiner und grau, damit niemand raten muss.
     Läuft der Timer über die ganze Skala (z. B. 20 von 20), steht oben statt 0 das Ende – dort ist die Uhr voll.
     Ist die Zeit kürzer als die Skala (z. B. 2 von 5), bleibt oben die 0. */
  const alleZahlen = (n, L) => L > 1 && n <= 30;
  function skalaSvg(minuten, sekundenSkala, frei = null, obenEnde = false) {
    const n = sekundenSkala ? 60 : minuten;
    const L = sekundenSkala ? 5 : [1, 2, 5, 10, 15, 30].find(l => n % l === 0 && n / l <= 15);
    const schritt = !sekundenSkala && alleZahlen(n, L) ? 1 : L;
    const fein = sekundenSkala ? 1 : [10, 15, 30, 60, 120, 300].find(m => minuten * 60 / m <= 120); // Sekunden
    const gesamt = sekundenSkala ? 60 : minuten * 60;
    let striche = "", zahlen = "";
    for (let s = 0; s < gesamt; s += fein) {
      const a = s / gesamt * 360, einheit = sekundenSkala ? s : s / 60;
      const art = einheit % L === 0 ? "gross" : (!sekundenSkala && s % 60 === 0) ? "mittel" : "klein";
      const [x1, y1] = ptK(R_ST, a), [x2, y2] = ptK(R_ST + (art === "gross" ? 8 : art === "mittel" ? 6 : 3.5), a);
      striche += `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" class="${art}"/>`;
    }
    /* frei: Winkel, an dem das Danach-Bild sitzt – dort keine Zahl */
    const belegt = a => frei != null && Math.abs(((a - frei) % 360 + 540) % 360 - 180) < 15;
    for (let v = 0; v < n; v += schritt) {
      const a = v / n * 360; if (belegt(a)) continue;
      const [x, y] = ptK(104.5, a), zw = v % L !== 0;
      zahlen += `<text x="${f1(x)}" y="${f1(y)}" dy=".35em"${zw ? ' class="zw"' : ""}>${v === 0 && obenEnde ? n : v}</text>`;
    }
    return `<g class="kw-t-striche">${striche}</g><g class="kw-t-zahlen">${zahlen}</g>`;
  }
  /* Warnzonen am Ende: gelb (letzte 25 %, 30 s bis 5 min), rot (letzte 10 %, 15 s bis 2 min) */
  const zonen = () => { const rot = Math.min(120e3, Math.max(15e3, T.dauer * .1)); return { rot, gelb: Math.max(rot + 10e3, Math.min(300e3, Math.max(30e3, T.dauer * .25))) }; };
  function zone() {
    if (T.modus !== "ab" || !E().warnen || T.fertig || (!T.laeuft && T.rest === T.dauer)) return "";
    const z = zonen(), r = restMs(); return r <= z.rot ? "rot" : r <= z.gelb ? "gelb" : "";
  }
  function restMs() { return T.laeuft || T.fertig || T.rest !== T.dauer ? T.rest : T.dauer; }
  /* Zeiger: schlanker Strich von der Mitte bis an die Kante der Fläche (ohne Gegengewicht), bleibt innerhalb der Fläche,
     damit er nie über die Striche ragt. Zum Einstellen wird das Ende der eingestellten Zeit zu einem schmalen Griff
     (der Zeiger wird dort dicker) – keine Kugel. Ziehen geht ohnehin auf dem ganzen Zifferblatt. */
  function zeiger(grad, griffGrad = null) {
    let s = "";
    if (grad != null) { const [x, y] = ptK(R_FL - 1, grad); s += `<line x1="${C}" y1="${C}" x2="${f1(x)}" y2="${f1(y)}" class="kw-t-zeiger"/>`; }
    if (griffGrad != null) { const [ax, ay] = ptK(R_FL - 19, griffGrad), [bx, by] = ptK(R_FL - 4.5, griffGrad); s += `<line x1="${f1(ax)}" y1="${f1(ay)}" x2="${f1(bx)}" y2="${f1(by)}" class="kw-t-griff"/>`; }
    return s;
  }
  /* Bild „Danach“ in einem Kreis (Mitte des Zifferblatts bzw. neben dem Balken) */
  function bildKreis(cx, cy, r, b, kl = "") {
    if (!b) return "";
    const g = r * .9;
    return `<g class="kw-t-danach ${kl}"><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" class="kw-t-danach-kreis"/>${b[2].replace("<svg ", `<svg x="${f1(cx - g)}" y="${f1(cy - g)}" width="${f1(2 * g)}" height="${f1(2 * g)}" `)}</g>`;
  }
  const DEFS = `<radialGradient id="kwTVerlauf" cx="50%" cy="50%" r="50%"><stop offset="0" class="kw-t-v1"/><stop offset="1" class="kw-t-v2"/></radialGradient>
        <radialGradient id="kwTSpur" cx="50%" cy="50%" r="50%"><stop offset=".86" class="kw-t-s1"/><stop offset="1" class="kw-t-s2"/></radialGradient>
        <linearGradient id="kwTRand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="kw-t-r1"/><stop offset="1" class="kw-t-r2"/></linearGradient>
        <radialGradient id="kwTGelb" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f9d982"/><stop offset="1" stop-color="#f2b52b"/></radialGradient>
        <radialGradient id="kwTRot" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f7a092"/><stop offset="1" stop-color="#ec5a48"/></radialGradient>
        <radialGradient id="kwTKappe" cx="40%" cy="35%" r="70%"><stop offset="0" class="kw-t-k1"/><stop offset="1" class="kw-t-k2"/></radialGradient>
        <linearGradient id="kwTBalken" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="kw-t-v1"/><stop offset="1" class="kw-t-v2"/></linearGradient>
        <linearGradient id="kwTBalkenGelb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9d982"/><stop offset="1" stop-color="#f2b52b"/></linearGradient>
        <linearGradient id="kwTBalkenRot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a092"/><stop offset="1" stop-color="#ec5a48"/></linearGradient>`;
  /* Balken: leer am Anfang, füllt sich von links bis zur eingestellten Zeit (getönter Bereich); Skala 0 … Maximum von links nach rechts */
  const BW = 900, BH = 120;
  function balken() {
    const ab = T.modus === "ab", max = ab ? skala() : 1;
    const g = max * 60e3, zn = zone(), wb = mitteBild(), db = ab && !T.fertig ? bildVon("danach") : null;
    const ziel = ab ? Math.min(1, T.dauer / g) : 1;
    const voll = ab ? Math.max(0, Math.min(ziel, (T.dauer - restMs()) / g)) : ((T.gelaufen / 1000) % 60) / 60;
    const gestartet = !ab || T.laeuft || T.rest !== T.dauer;
    const stueck = (a0, a1, fill, kl = "") => a1 - a0 > 0.0005 ? `<rect clip-path="url(#kwTBClip)" x="${f1(a0 * BW)}" y="0" width="${f1((a1 - a0) * BW)}" height="${BH}"${fill ? ` fill="url(#${fill})"` : ""}${kl ? ` class="${kl}"` : ""}/>` : "";
    let fl, x, gx, endeX;
    if (ab && !hoch()) {
      /* Ablaufen: die Restzeit liegt links und schrumpft nach links (in den Warnzonen gelb, das letzte Stück rot) */
      const rest = Math.min(1, restMs() / g);
      if (zn) { const z = zonen(); fl = stueck(0, Math.min(rest, z.rot / g), "kwTBalkenRot") + stueck(z.rot / g, rest, "kwTBalkenGelb"); }
      else fl = stueck(0, rest, "kwTBalken");
      x = gx = rest * BW; endeX = 0;
    } else {
      fl = ab ? stueck(0, ziel, "", "kw-t-ziel") : "";
      if (ab && ziel < .999) fl += `<line x1="${f1(ziel * BW)}" y1="0" x2="${f1(ziel * BW)}" y2="${BH}" class="kw-t-zielstrich"/>`;
      fl += stueck(0, voll, zn === "rot" ? "kwTBalkenRot" : zn === "gelb" ? "kwTBalkenGelb" : "kwTBalken");
      x = (gestartet ? voll : ziel) * BW; gx = endeX = ziel * BW;
    }
    const griff = ab && !T.laeuft && !T.fertig;
    /* Zeiger bleibt im Balken (abgeschnitten an den runden Enden); Griff als schmaler senkrechter Steg an der eingestellten Zeit */
    const gxS = Math.max(14, Math.min(BW - 14, gx));
    const zeigerB = T.fertig ? "" : `<line clip-path="url(#kwTBClip)" x1="${f1(x)}" y1="0" x2="${f1(x)}" y2="${BH}" class="kw-t-zeiger" style="stroke-width:3.5"/>` + (griff ? `<line x1="${f1(gxS)}" y1="${BH / 2 - 22}" x2="${f1(gxS)}" y2="${BH / 2 + 22}" class="kw-t-griff" style="stroke-width:10"/>` : "");
    /* Skala: wie am Zifferblatt Zahlen alle L Minuten, feine Striche */
    const n = ab ? max : 60, L = ab ? [1, 2, 5, 10, 15, 30].find(l => n % l === 0 && n / l <= 12) : 10;
    const fein = ab ? [15, 30, 60, 120, 300].find(m => max * 60 / m <= 60) : 5, gesamt = ab ? max * 60 : 60;
    let st = "", zl = "";
    for (let s = 0; s <= gesamt; s += fein) {
      const px = s / gesamt * BW, einheit = ab ? s / 60 : s, gross = einheit % L === 0;
      st += `<line x1="${f1(px)}" y1="${BH + 12}" x2="${f1(px)}" y2="${BH + (gross ? 26 : 18)}" class="${gross ? "gross" : "klein"}"/>`;
      const zw = !gross && ab && s % 60 === 0 && alleZahlen(n, L);
      if ((gross || zw) && !(db && Math.abs(px - endeX) < 46)) zl += `<text x="${f1(px)}" y="${BH + 50}"${zw ? ' class="zw"' : ""}>${einheit}</text>`;
    }
    const links = db && endeX < 45 ? -44 : -20, rechts = db && endeX > BW - 45 ? BW + 44 : BW + 20, oben = wb ? -170 : -16, unten = db ? BH + 92 : BH + 60;
    return `<svg viewBox="${links} ${oben} ${rechts - links} ${unten - oben}" class="kw-t-balken ${T.fertig ? "fertig" : ""} ${zn ? "zone-" + zn : ""}" role="img" aria-label="Zeitbalken">
      <defs>${DEFS}<clipPath id="kwTBClip"><rect x="0" y="0" width="${BW}" height="${BH}" rx="${BH / 2 - 6}"/></clipPath></defs>
      <rect x="-10" y="-10" width="${BW + 20}" height="${BH + 20}" rx="${BH / 2 + 4}" class="kw-t-rand"/>
      <rect x="0" y="0" width="${BW}" height="${BH}" rx="${BH / 2 - 6}" class="kw-t-spur kw-t-spur-b"/>${fl}${zeigerB}
      <g class="kw-t-striche">${st}</g><g class="kw-t-zahlen kw-t-zahlen-b">${zl}</g>${bildKreis(BW / 2, -92, 66, wb, "waehrend")}${bildKreis(endeX, BH + 50, 38, db, "ziel")}</svg>`;
  }
  function scheibe() {
    if (form() === "balken") return balken();
    EK = form() === "eckig";
    try { return scheibeZeichnen(); } finally { EK = false; }
  }
  function scheibeZeichnen() {
    const ab = T.modus === "ab", max = skala(), bild = mitteBild(), zielBild = ab && !T.fertig ? bildVon("danach") : null;
    let innen = "", zielGrad = null;
    if (ab && !hoch()) {
      /* Ablaufen: die Restzeit ist die Fläche und wird weniger; in den Warnzonen gelb, das letzte Stück rot */
      const g = max * 60e3, rest = Math.min(1, restMs() / g), zn = zone();
      zielGrad = 0;
      if (zn) { const z = zonen(); innen = teil(0, Math.min(rest, z.rot / g), "kw-t-rest rot") + teil(z.rot / g, rest, "kw-t-rest gelb"); }
      else innen = teil(0, rest, "kw-t-rest");
      if (!T.fertig) innen += zeiger(bild && T.laeuft ? null : rest * 360, T.laeuft ? null : rest * 360);
    } else if (ab) {
      /* leer am Anfang: getönt ist der Bereich der eingestellten Zeit, die Farbe füllt ihn nach und nach (im Uhrzeigersinn) */
      const g = max * 60e3, ziel = Math.min(1, T.dauer / g), voll = Math.max(0, Math.min(ziel, (T.dauer - restMs()) / g));
      const gestartet = T.laeuft || T.rest !== T.dauer, zn = zone();
      zielGrad = ziel * 360 % 360;
      innen = teil(0, ziel, "kw-t-ziel") + teil(0, voll, "kw-t-rest" + (zn ? " " + zn : ""));
      if (ziel < .999) { const [zx, zy] = ptK(R_FL - 1, ziel * 360); innen += `<line x1="${C}" y1="${C}" x2="${f1(zx)}" y2="${f1(zy)}" class="kw-t-zielstrich"/>`; }
      if (!T.fertig) innen += zeiger(bild && T.laeuft ? null : (gestartet ? voll : ziel) * 360, T.laeuft ? null : ziel * 360);
    } else {
      const s = (T.gelaufen / 1000) % 60;
      innen = sektor(s / 60) + zeiger(s * 6);
    }
    const zn = zone();
    const rahmen = EK ? `<path d="${squircle(117)}" class="kw-t-rand"/><path d="${squircle(113)}" class="kw-t-gesicht"/><path d="${squircle(R_FL)}" class="kw-t-spur"/>`
      : `<circle cx="${C}" cy="${C}" r="117" class="kw-t-rand"/><circle cx="${C}" cy="${C}" r="113" class="kw-t-gesicht"/><circle cx="${C}" cy="${C}" r="${R_FL}" class="kw-t-spur"/>`;
    /* Stoppuhr: in der Mitte ein freies Feld, darin die Zahl der vollen Minuten (ab der ersten) */
    const mf = !ab && !bild && E().perlen !== false, min = Math.floor(T.gelaufen / 60e3);
    if (mf) return svgUhr(rahmen, innen, max, ab, zielBild, zielGrad, zn, `<circle cx="${C}" cy="${C}" r="27" class="kw-t-minfeld"/>`
      + (min ? `<text x="${C}" y="${C + 1}" class="kw-t-minzahl${min > 99 ? " lang" : ""}">${min}</text><text x="${C}" y="${C + 15.5}" class="kw-t-minwort">Min.</text>` : ""));
    const mitte = bild ? bildKreis(C, C, 38 * (EK ? S_EK : 1), bild, "waehrend") : `<circle cx="${C}" cy="${C}" r="5.4" class="kw-t-kappe"/><circle cx="${C}" cy="${C}" r="3.6" class="kw-t-kappe-punkt"/>`;
    return svgUhr(rahmen, innen, max, ab, zielBild, zielGrad, zn, mitte);
  }
  function svgUhr(rahmen, innen, max, ab, zielBild, zielGrad, zn, mitte) {
    return `<svg viewBox="0 0 240 240" class="${T.fertig ? "fertig" : ""} ${zn ? "zone-" + zn : ""}" role="img" aria-label="Zifferblatt">
      <defs>${DEFS}${EK ? `<clipPath id="kwTClip"><path d="${squircle(R_FL)}"/></clipPath>` : ""}</defs>
      ${rahmen}${innen}
      ${skalaSvg(max, !ab, zielBild ? zielGrad : null, ab && hoch() && T.dauer >= max * 60e3 - 500 && (T.laeuft || T.fertig || T.rest !== T.dauer))}
      ${mitte}${zielBild ? bildKreis(...ptK(103, zielGrad), 20, zielBild, "ziel") : ""}</svg>`;
  }
  /* Hochzählen: vergangene Zeit (nach Ablauf die ganze Dauer); Ablaufen: Restzeit (nach Ablauf 0:00) */
  const gelaufenAb = () => T.fertig ? T.dauer : Math.max(0, T.dauer - restMs());
  const ziffern = () => T.modus !== "ab" ? zeitAuf(T.gelaufen) : hoch() ? zeitAuf(gelaufenAb()) : T.fertig ? "0:00" : zeit(restMs());
  function info() {
    if (T.modus !== "ab") return T.laeuft || !T.gelaufen ? "" : "angehalten";
    if (T.fertig) return "Die Zeit ist um!";
    const von = hoch() ? "von " + zeit(T.dauer) : "", mit = t => [von, t].filter(Boolean).join(" · ");
    if (T.laeuft) return mit("bis " + new Date(T.ende + 500).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) + " Uhr");
    return mit(T.rest !== T.dauer ? "pausiert" : "");
  }

  function zeichne() {
    if (!el) return;
    $(".kw-t-uhr", el).innerHTML = scheibe();
    const z = $(".kw-t-zahl", el); if (z && !z.querySelector("input")) z.textContent = ziffern();
    z?.classList.toggle("fertig", T.fertig);
    const i = $(".kw-t-info", el); i.textContent = info(); i.classList.toggle("fertig", T.fertig);
    /* Zeit um und ein Danach-Bild gewählt: groß als Karte, daneben 0:00 und „Die Zeit ist um!“.
       Nur Ziffern: das Währenddessen-Bild (sonst in der Mitte der Uhr) steht als Karte neben der Zeit. */
    const ab = T.modus === "ab", wk = T.fertig ? "danach" : ["zeit", "rand"].includes(anzeige()) ? "waehrend" : "";
    const jetzt = ab && wk ? bildVon(wk) : null, jk = $(".kw-t-jetzt", el), schl = wk + ":" + T.bilder[wk];
    el.querySelector(".kw-timer").classList.toggle("danach-gross", !!jetzt);
    if (jetzt && jk.dataset.k !== schl) { jk.dataset.k = schl; jk.innerHTML = `<div class="kw-t-jetzt-bild">${jetzt[2]}</div><b>${jetzt[0]}</b>`; }
    if (!jetzt) { jk.innerHTML = ""; jk.dataset.k = ""; }
    const s = $("#kwTStart", el);
    s.innerHTML = T.fertig ? ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4") + "Neu"
      : T.laeuft ? ic('<rect x="6.5" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>') + "Pause"
      : ic('<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>') + (T.rest !== T.dauer || T.gelaufen ? "Weiter" : "Start");
    $$(".kw-t-vor button", el).forEach(b => b.classList.toggle("an", T.modus === "ab" && +b.dataset.m * 60e3 === T.dauer));
    $$(".kw-t-modus button", el).forEach(b => b.classList.toggle("an", b.dataset.modus === T.modus));
    const w = el.querySelector(".kw-timer");
    w.classList.toggle("stoppuhr", T.modus === "auf"); w.classList.toggle("laeuft", T.laeuft);
    w.style.setProperty("--tf", farbeHex());
    w.classList.toggle("form-balken", form() === "balken"); w.classList.toggle("form-eckig", form() === "eckig");
    ANZEIGEN.forEach(([k]) => w.classList.toggle("anz-" + k, anzeige() === k)); w.classList.toggle("ist-fertig", T.fertig);
    const zn = zone(); w.classList.toggle("zone-gelb", zn === "gelb"); w.classList.toggle("zone-rot", zn === "rot");
  }

  /* Bedienung */
  function setzeDauer(ms) {
    ms = Math.max(5e3, Math.min(120 * 60e3, Math.round(ms / 1000) * 1000));
    if (T.fertig) T.bilder.waehrend = T.bilder.danach = ""; // neue Runde nach Ablauf: Bilder der alten Aktivität weg
    T.dauer = ms; T.rest = ms; T.laeuft = false; T.fertig = false; E().dauer = ms / 60e3; speichern(); zeichne(); KL.timerChip();
  }
  function startPause() {
    if (T.modus === "ab") {
      if (T.fertig) { T.fertig = false; T.rest = T.dauer; T.bilder.waehrend = T.bilder.danach = ""; zeichne(); KL.timerChip(); return; }
      if (T.laeuft) { T.laeuft = false; T.rest = Math.max(0, T.ende - Date.now()); }
      else { T.ende = Date.now() + T.rest; T.laeuft = true; }
    } else {
      if (T.laeuft) { T.laeuft = false; T.gelaufen = Date.now() - T.start; }
      else { T.start = Date.now() - T.gelaufen; T.laeuft = true; }
    }
    zeichne(); KL.timerChip();
  }
  function zurueck() { if (T.fertig) T.bilder.waehrend = T.bilder.danach = ""; T.laeuft = false; T.fertig = false; T.rest = T.dauer; T.gelaufen = 0; zeichne(); KL.timerChip(); }
  function plus(min) {
    if (T.modus !== "ab") return;
    /* läuft: die schon gefüllte Fläche bleibt, nur das Ende rückt weiter bzw. näher */
    if (T.laeuft) { const jetzt = Date.now(), alt = T.ende; T.ende = Math.min(jetzt + 120 * 60e3, Math.max(jetzt + 1000, T.ende + min * 60e3)); T.dauer += T.ende - alt; T.rest = T.ende - jetzt; zeichne(); }
    else if (T.fertig) { // nach Ablauf: eine Minute dazu und weiter (hochzählend geht es von der vollen Zeit aus weiter)
      if (min < 0) return; T.fertig = false; T.rest = min * 60e3; T.dauer = hoch() ? T.dauer + T.rest : T.rest; T.ende = Date.now() + T.rest; T.laeuft = true; zeichne();
    }
    else if (T.rest < T.dauer) { const rest = Math.max(1000, T.rest + min * 60e3); T.dauer += rest - T.rest; T.rest = rest; zeichne(); } // pausiert: Vergangenes bleibt
    else setzeDauer(Math.max(60e3, T.rest + min * 60e3));
    KL.timerChip();
  }
  /* Ziffern antippen → Zeit eintippen (5 = 5 Min., 2:30, 90s) */
  function eintippen() {
    if (T.modus !== "ab" || T.laeuft) return;
    const z = $(".kw-t-zahl", el);
    z.innerHTML = `<input value="${zeit(T.dauer)}" inputmode="numeric" aria-label="Zeit">`;
    const i = $("input", z); i.select();
    const fertig = ok => {
      const v = i.value.trim().replace(",", ".");
      if (ok && v) {
        let ms = NaN;
        if (/^\d+:\d{1,2}$/.test(v)) { const [m, s] = v.split(":").map(Number); ms = (m * 60 + s) * 1000; }
        else if (/^\d+(\.\d+)?\s*s$/i.test(v)) ms = parseFloat(v) * 1000;
        else if (/^\d+(\.\d+)?$/.test(v)) ms = parseFloat(v) * 60e3;
        if (ms > 0) { z.textContent = ""; setzeDauer(ms); return; }
      }
      z.textContent = ziffern();
    };
    i.onkeydown = e => { if (e.key === "Enter") fertig(true); if (e.key === "Escape") { e.stopPropagation(); fertig(false); } };
    i.onblur = () => fertig(true);
  }
  /* Zifferblatt ziehen = Zeit einstellen (wie am echten Time Timer); die Skala bleibt beim Ziehen stehen */
  function ziehen(e) {
    if (!(e.button > 0) && (e.ctrlKey || Date.now() < festBis)) { schieben(e); return; } // Strg + Ziehen (bzw. nach „Größe und Platz“ im Menü) verschiebt die Uhr
    if (T.modus !== "ab" || T.laeuft) return;
    e.preventDefault();
    if (e.button > 0) return; // Rechtsklick öffnet das Menü
    const vorher = { dauer: T.dauer, rest: T.rest, fertig: T.fertig };
    if (T.fertig) { T.fertig = false; }
    const svg = $(".kw-t-uhr svg", el), r = svg.getBoundingClientRect(), max = skala(); ziehSkala = max;
    const vb = svg.viewBox.baseVal, istBalken = form() === "balken";
    const schritt = max <= 15 ? 15e3 : max <= 60 ? 60e3 : 5 * 60e3;
    let letzterWinkel = null;
    const setze = ev => {
      let a;
      if (istBalken) { const k = r.width / vb.width, links = r.left + (0 - vb.x) * k; a = Math.max(0.1, Math.min(359.9, (ev.clientX - links) / (BW * k) * 360)); }
      else {
        const x = ev.clientX - (r.left + r.width / 2), y = ev.clientY - (r.top + r.height / 2);
        a = Math.atan2(x, -y) * 180 / Math.PI; if (a < 0) a += 360;
      }
      if (letzterWinkel != null && letzterWinkel > 300 && a < 60) a = 359.9; // über die 0 hinaus = voll
      if (letzterWinkel != null && letzterWinkel < 60 && a > 300 && T.dauer <= schritt) a = 0.1;
      letzterWinkel = a;
      const ms = Math.max(schritt, Math.min(max * 60e3, Math.round(a / 360 * max * 60e3 / schritt) * schritt));
      T.dauer = ms; T.rest = ms; zeichne();
    };
    setze(e);
    const ende = () => { removeEventListener("pointermove", setze); removeEventListener("pointerup", los); removeEventListener("pointercancel", los); ziehSkala = 0; ziehAbbruch = null; };
    const los = () => { ende(); setzeDauer(T.dauer); };
    /* langes Drücken (Menü) nimmt das Einstellen zurück */
    ziehAbbruch = () => { ende(); Object.assign(T, vorher); zeichne(); };
    addEventListener("pointermove", setze); addEventListener("pointerup", los); addEventListener("pointercancel", los);
  }
  /* ---------- Größe und Platz: die Uhr (mit Ziffern und Bild) lässt sich an den Ecken kleiner ziehen und am Griff verschieben,
     damit daneben Platz zum Schreiben bleibt. Gespeichert (pro Klasse) als Größe s und Platz px/py (0 = ganz links/oben,
     .5 = Mitte, 1 = ganz rechts/unten) – so passt es auf jedem Bildschirm und bleibt immer ganz im Feld. ---------- */
  let lageBeob = null, greifT = 0, ueber = false, festBis = 0;
  const lage = () => { const l = E().lage; return l && l.s > 0 ? l : { s: 1, px: .5, py: .5 }; };
  const zw01 = v => Math.max(0, Math.min(1, v));
  function lageMessen() {
    const b = el && $(".kw-buehne", el); if (!b) return null;
    let l = 1e9, t = 1e9, r = -1e9, u = -1e9;
    for (const k of b.children) {
      if (k.classList.contains("kw-t-rahmen") || !k.offsetWidth || !k.offsetHeight) continue;
      l = Math.min(l, k.offsetLeft); t = Math.min(t, k.offsetTop); r = Math.max(r, k.offsetLeft + k.offsetWidth); u = Math.max(u, k.offsetTop + k.offsetHeight);
    }
    return r > l && b.offsetWidth ? { b, W: b.offsetWidth, H: b.offsetHeight, l, t, w: r - l, h: u - t } : null;
  }
  /* Mitte des (verkleinerten) Inhalts im Feld */
  const lageMitte = (m, L) => { const sw = m.w * L.s, sh = m.h * L.s; return [m.W - sw > 1 ? sw / 2 + L.px * (m.W - sw) : m.W / 2, m.H - sh > 1 ? sh / 2 + L.py * (m.H - sh) : m.H / 2]; };
  function lageAnwenden() {
    const m = lageMessen(); if (!m) return;
    const L = lage(), s = L.s, [zx, zy] = lageMitte(m, L);
    const tx = zx - (m.W / 2 + s * (m.l + m.w / 2 - m.W / 2)), ty = zy - (m.H / 2 + s * (m.t + m.h / 2 - m.H / 2));
    m.b.style.transform = s === 1 && Math.abs(tx) < 1 && Math.abs(ty) < 1 ? "" : `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
    m.b.style.setProperty("--ls", s.toFixed(4));
    const ra = $(".kw-t-rahmen", m.b), P = 12 / s;
    Object.assign(ra.style, { left: m.l - P + "px", top: m.t - P + "px", width: m.w + 2 * P + "px", height: m.h + 2 * P + "px" });
    ra.classList.toggle("greif-unten", zy - m.h * s / 2 < 64 && zy + m.h * s / 2 < m.H - 8); // oben liegt die Werkzeugleiste: Griff dann unten
    el.querySelector(".kw-timer").classList.toggle("verlegt", s < 1 || Math.abs(L.px - .5) > .002 || Math.abs(L.py - .5) > .002);
  }
  const lageSetzen = L => { E().lage = { s: +L.s.toFixed(4), px: +L.px.toFixed(4), py: +L.py.toFixed(4) }; lageAnwenden(); };
  /* Bildschirm-Pixel je Layout-Pixel (falls die Tafel selbst skaliert ist) */
  const lageFaktor = m => (m.b.getBoundingClientRect().width / (m.W * lage().s)) || 1;
  function lageZug(e, bewege, kl) {
    e.preventDefault(); e.stopPropagation();
    const w = el.querySelector(".kw-timer"), vorher = { ...lage() }, hatte = !!E().lage;
    w.classList.add("zieht", kl); clearTimeout(greifT); w.classList.add("greifbar");
    const zug = ev => bewege(ev.clientX - e.clientX, ev.clientY - e.clientY);
    const ende = () => { removeEventListener("pointermove", zug); removeEventListener("pointerup", los); removeEventListener("pointercancel", los); w.classList.remove("zieht", kl); ziehAbbruch = null; if (festBis) festBis = Date.now() + 4000; greifAus(e.ctrlKey ? 200 : 0); };
    const los = () => { ende(); const L = lage(); if (L.s === 1 && L.px === .5 && L.py === .5) delete E().lage; speichern(); };
    ziehAbbruch = () => { ende(); if (hatte) E().lage = vorher; else delete E().lage; lageAnwenden(); };
    addEventListener("pointermove", zug); addEventListener("pointerup", los); addEventListener("pointercancel", los);
  }
  /* verschieben: rastet in der Mitte ein */
  function schieben(e) {
    const m = lageMessen(); if (!m) return;
    const L0 = { ...lage() }, f = lageFaktor(m), rx = m.W - m.w * L0.s, ry = m.H - m.h * L0.s;
    const achse = (p0, d, r) => { if (r <= 1) return .5; const p = zw01(p0 + d / f / r); return Math.abs(p - .5) * r < 10 ? .5 : p; };
    lageZug(e, (dx, dy) => lageSetzen({ s: L0.s, px: achse(L0.px, dx, rx), py: achse(L0.py, dy, ry) }), "schiebt");
  }
  /* an einer Ecke ziehen: die gegenüberliegende Ecke bleibt stehen */
  function groesse(e, ecke) {
    const m = lageMessen(); if (!m) return;
    const L0 = { ...lage() }, f = lageFaktor(m), [zx, zy] = lageMitte(m, L0);
    const hx = ecke[1] === "o" ? 1 : -1, hy = ecke[0] === "s" ? 1 : -1;            // Richtung der gezogenen Ecke
    const fx = zx - hx * m.w * L0.s / 2, fy = zy - hy * m.h * L0.s / 2;            // feste Ecke
    const vx = hx * m.w * L0.s, vy = hy * m.h * L0.s, v2 = vx * vx + vy * vy;
    const max = Math.min(1, (hx > 0 ? m.W - fx : fx) / m.w, (hy > 0 ? m.H - fy : fy) / m.h), min = Math.min(max, Math.max(.15, 96 / Math.min(m.w, m.h)));
    lageZug(e, (dx, dy) => {
      let s = L0.s * ((vx + dx / f) * vx + (vy + dy / f) * vy) / v2;
      s = Math.max(min, Math.min(max, s)); if (s > .97 && max >= 1) s = 1;
      const sw = m.w * s, sh = m.h * s, cx = fx + hx * sw / 2, cy = fy + hy * sh / 2;
      lageSetzen({ s, px: m.W - sw > 1 ? zw01((cx - sw / 2) / (m.W - sw)) : .5, py: m.H - sh > 1 ? zw01((cy - sh / 2) / (m.H - sh)) : .5 });
    }, "skaliert");
  }
  /* Rahmen mit Griffen: erscheint nur, wenn Strg gedrückt ist und die Maus auf der Uhr steht.
     Ohne Tastatur (Finger an der Tafel): Menü (lange drücken) › „Größe und Platz“ zeigt ihn für ein paar Sekunden. */
  function greifAus(ms) { clearTimeout(greifT); greifT = setTimeout(() => { festBis = 0; el?.querySelector(".kw-timer")?.classList.remove("greifbar"); }, Math.max(ms, festBis - Date.now())); }
  const greifAn = () => { clearTimeout(greifT); el?.querySelector(".kw-timer")?.classList.add("greifbar"); };
  const zieht = () => !!el?.querySelector(".kw-timer.zieht");
  function lageZeigen() { if (!el) return; festBis = Date.now() + 6000; greifAn(); greifAus(0); }
  document.addEventListener("keydown", e => { if (e.key === "Control" && el && ueber) greifAn(); });
  document.addEventListener("keyup", e => { if (e.key === "Control" && el && !zieht()) greifAus(0); });
  function lageBinden() {
    const b = $(".kw-buehne", el), ra = $(".kw-t-rahmen", el), w = el.querySelector(".kw-timer");
    ueber = false;
    b.addEventListener("pointerover", e => { ueber = e.target !== b && e.pointerType !== "touch"; if (ueber && e.ctrlKey) greifAn(); else if (!zieht()) greifAus(0); });
    b.addEventListener("pointerleave", () => { ueber = false; if (!zieht()) greifAus(0); });
    ra.onpointerdown = e => {
      if (e.button > 0) return;
      const ecke = e.target.closest("[data-e]"), greif = e.target.closest(".kw-t-greif");
      if (ecke) groesse(e, ecke.dataset.e); else if (greif) schieben(e);
    };
    $(".kw-t-greif", ra).ondblclick = () => { delete E().lage; speichern(); w.classList.add("zurueck"); lageAnwenden(); setTimeout(() => w.classList.remove("zurueck"), 320); };
    lageBeob?.disconnect();
    lageBeob = new ResizeObserver(() => lageAnwenden());
    [b, ...b.children].forEach(k => k.classList.contains("kw-t-rahmen") || lageBeob.observe(k));
    lageAnwenden();
  }

  function einstellungen(knopf) {
    KL.pop(knopf, `<div class="kw-pop-titel">Timer</div>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="ton" ${E().ton ? "checked" : ""}><span></span>Gong am Ende</label>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="warnen" ${E().warnen ? "checked" : ""}><span></span>Gegen Ende gelb, zum Schluss rot</label>
      ${aussehenHtml()}`, p => { const unten = p.getBoundingClientRect().bottom; p.classList.add("kw-tm-pop"); imBild(p, unten); aussehenBinden(p); });
  }

  /* das Menü wird erst nach dem Platzieren breiter: wieder ganz in den Bildschirm rücken */
  function imBild(p, unten) {
    /* über dem Knopf geöffnet: die (jetzt höhere) Liste wächst nach oben, damit sie den Knopf nicht verdeckt */
    if (p.classList.contains("oben")) p.style.top = Math.max(8, unten - p.offsetHeight) + "px";
    const r = p.getBoundingClientRect();
    if (r.right > innerWidth - 8) p.style.left = Math.max(8, innerWidth - r.width - 8) + "px";
    if (r.bottom > innerHeight - 8) p.style.top = Math.max(8, innerHeight - r.height - 8) + "px";
  }
  /* ---------- Aussehen: Form, Farbe, Danach, Rand (Rechtsklick-Menü und Zahnrad) ---------- */
  const FORMEN = [["rund", "Rund", '<circle cx="12" cy="12" r="8.5"/>'], ["eckig", "Eckig", '<rect x="3.5" y="3.5" width="17" height="17" rx="5.5"/>'], ["balken", "Balken", '<rect x="2.5" y="8" width="19" height="8" rx="4"/>']];
  const BILDWAHL = ["stille", "fluestern", "leise", "normal", "einzel", "partner", "gruppe", "kreis", "plenum", "melden", "zuhoeren", "schauen", "aufraeumen"];
  let slot = "waehrend"; // welcher Platz im Menü gerade gewählt wird
  function bildwahlHtml() {
    const B = window.KL_BILDER || {};
    return `<button data-d="" class="kein ${!bildVon(slot) ? "an" : ""}" data-tip="Kein Bild">${ic("M6 6l12 12")}</button>${BILDWAHL.filter(k => B[k]).map(k => `<button data-d="${k}" class="${T.bilder[slot] === k ? "an" : ""}" data-tip="${B[k][0].replace(/\u00ad/g, "")}">${B[k][2]}</button>`).join("")}`;
  }
  const slotKnopf = (k, n) => { const b = bildVon(k); return `<button data-slot="${k}" class="${slot === k ? "an" : ""}">${n}${b ? `<i class="kw-tm-mini">${b[2]}</i>` : ""}</button>`; };
  const RICHTUNGEN = [["hoch", "Hochzählen", '<path d="M4 18h16"/><path d="M6 14V12M10 14V9M14 14V7M18 14V5"/>'], ["ab", "Ablaufen", '<path d="M4 18h16"/><path d="M6 14V5M10 14V7M14 14V9M18 14V12"/>']];
  function aussehenHtml() {
    const e = E(), eigen = !FARBEN[e.farbe] && /^#/.test(e.farbe);
    return `<div class="kw-pop-zeile"><span>Anzeige</span><div class="kw-seg kw-tm-form kw-tm-anz">${ANZEIGEN.map(([k, n, i]) => `<button data-anz="${k}" class="${anzeige() === k ? "an" : ""}">${ic(i)}${n}</button>`).join("")}</div></div>
      <div class="kw-pop-zeile"><span>Zeit</span><div class="kw-seg kw-tm-form kw-tm-richtung">${RICHTUNGEN.map(([k, n, i]) => `<button data-ri="${k}" class="${(hoch() ? "hoch" : "ab") === k ? "an" : ""}">${ic(i)}${n}</button>`).join("")}</div></div>
      <div class="kw-pop-zeile kw-tm-formzeile ${["zeit", "rand"].includes(anzeige()) ? "aus" : ""}"><span>Form</span><div class="kw-seg kw-tm-form">${FORMEN.map(([k, n, i]) => `<button data-form="${k}" class="${form() === k ? "an" : ""}">${ic(i)}${n}</button>`).join("")}</div></div>
      <div class="kw-pop-zeile"><span>Farbe</span><div class="kw-farbwahl">${Object.entries(FARBEN).map(([k, [n, f]]) => `<button data-f="${k}" class="${e.farbe === k ? "an" : ""}" style="--f:${f}" aria-label="${n}" data-tip="${n}"></button>`).join("")}<label class="kw-tm-eigen ${eigen ? "an" : ""}" style="${eigen ? `--f:${e.farbe}` : ""}" data-tip="Eigene Farbe"><input type="color" value="${eigen ? e.farbe : farbeHex()}" aria-label="Eigene Farbe"></label></div></div>
      <div class="kw-pop-zeile"><span>Bilder</span><div class="kw-seg kw-tm-slot">${slotKnopf("waehrend", "Währenddessen")}${slotKnopf("danach", "Danach")}</div><div class="kw-tm-danach">${bildwahlHtml()}</div></div>
      <label class="kw-pop-schalter kw-tm-randzeile ${anzeige() === "rand" ? "aus" : ""}"><input type="checkbox" data-k="rand" ${e.rand ? "checked" : ""}><span></span>Zeit auch am Rand der Tafel zeigen</label>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="perlen" ${e.perlen !== false ? "checked" : ""}><span></span>Stoppuhr: volle Minuten in der Mitte zählen</label>`;
  }
  function aussehenBinden(p) {
    const neu = () => { speichern(); zeichne(); KL.timerChip(); };
    p.onchange = ev => {
      if (ev.target.type === "color") return;
      const k = ev.target.dataset.k; if (k) { E()[k] = ev.target.checked; neu(); }
    };
    p.oninput = ev => {
      if (ev.target.type !== "color") return;
      E().farbe = ev.target.value; const l = ev.target.closest("label"); l.classList.add("an"); l.style.setProperty("--f", ev.target.value);
      $$("[data-f]", p).forEach(x => x.classList.remove("an")); neu();
    };
    p.onclick = ev => {
      const fo = ev.target.closest("[data-form]"), fa = ev.target.closest("[data-f]"), d = ev.target.closest("[data-d]"), an = ev.target.closest("[data-anz]");
      const ri = ev.target.closest("[data-ri]");
      if (ri) { E().richtung = ri.dataset.ri; $$("[data-ri]", p).forEach(x => x.classList.toggle("an", x === ri)); }
      else if (an) { E().anzeige = an.dataset.anz; $$("[data-anz]", p).forEach(x => x.classList.toggle("an", x === an)); $(".kw-tm-formzeile", p)?.classList.toggle("aus", ["zeit", "rand"].includes(an.dataset.anz)); $(".kw-tm-randzeile", p)?.classList.toggle("aus", an.dataset.anz === "rand"); }
      else if (fo) { E().form = fo.dataset.form; $$("[data-form]", p).forEach(x => x.classList.toggle("an", x === fo)); }
      else if (fa) { E().farbe = fa.dataset.f; $$("[data-f]", p).forEach(x => x.classList.toggle("an", x === fa)); $(".kw-tm-eigen", p)?.classList.remove("an"); }
      else if (d) { T.bilder[slot] = d.dataset.d; $$("[data-d]", p).forEach(x => x.classList.toggle("an", x === d)); $(".kw-tm-slot", p).innerHTML = slotKnopf("waehrend", "Währenddessen") + slotKnopf("danach", "Danach"); }
      else if (ev.target.closest("[data-slot]")) { slot = ev.target.closest("[data-slot]").dataset.slot; $(".kw-tm-slot", p).innerHTML = slotKnopf("waehrend", "Währenddessen") + slotKnopf("danach", "Danach"); $(".kw-tm-danach", p).innerHTML = bildwahlHtml(); return; }
      else return;
      neu();
    };
  }
  /* Menü an der Mausposition (bzw. am Finger) */
  function menue(x, y) {
    $(".kw-pop")?.remove();
    const anker = { id: "kwTMenue", getBoundingClientRect: () => ({ left: x, right: x, top: y, bottom: y, width: 0, height: 0 }), contains: () => false };
    const lageKnopf = el && KL.sichtbar("timer") ? `<button class="kw-knopf kw-tm-lage">${ic('<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>')}Größe und Platz</button>` : "";
    KL.pop(anker, aussehenHtml() + lageKnopf, p => { const unten = p.getBoundingClientRect().bottom; p.classList.add("kw-tm-pop"); imBild(p, unten); aussehenBinden(p); const k = $(".kw-tm-lage", p); if (k) k.onclick = () => { p.remove(); lageZeigen(); }; });
  }
  const ZIEL = ".kw-t-uhr, .kw-t-anzeige, #kwMini";
  document.addEventListener("contextmenu", ev => {
    if (!ev.target.closest?.(ZIEL) || !KL.aktiv) return;
    ev.preventDefault(); menue(ev.clientX, ev.clientY);
  });
  /* Touch: langes Drücken (550 ms, Finger bleibt ruhig) */
  document.addEventListener("pointerdown", ev => {
    if (ev.pointerType !== "touch" || !ev.target.closest?.(ZIEL) || !KL.aktiv) return;
    const x0 = ev.clientX, y0 = ev.clientY;
    const weg = () => { clearTimeout(t); removeEventListener("pointermove", zug); removeEventListener("pointerup", weg); removeEventListener("pointercancel", weg); };
    const zug = e => { if (Math.hypot(e.clientX - x0, e.clientY - y0) > 10) weg(); };
    const t = setTimeout(() => {
      weg(); ziehAbbruch?.();
      const kl = e => { e.stopPropagation(); e.preventDefault(); }; // das Loslassen soll die kleine Uhr nicht noch öffnen
      document.addEventListener("click", kl, { capture: true, once: true }); setTimeout(() => document.removeEventListener("click", kl, true), 600);
      menue(x0, y0);
    }, 550);
    addEventListener("pointermove", zug); addEventListener("pointerup", weg); addEventListener("pointercancel", weg);
  }, true);

  /* ---------- Rand-Timer und kleine Uhr (läuft bei jedem Takt über KL.timerExtra) ---------- */
  /* Die Linie läuft ab der Mitte oben im Uhrzeigersinn um die Tafel. Damit sie auch bei kurzen Timern flüssig läuft,
     ist sie in fünf Stücke auf vier schmalen Streifen (oben, rechts, unten, links) geteilt: je Bildschirmbild ändert sich
     nur das gerade laufende Stück, und nur sein schmaler Streifen wird neu gezeichnet (nicht der ganze Bildschirm). */
  const RB = 34; // Streifenbreite
  let randMass = "", randTeile = [], randRaf = 0;
  function randAufbauen(r, w, h) {
    const o = 5, q = 22, m = w / 2, bogen = Math.PI * q / 2;
    const streifen = { oben: [0, 0, w, RB], rechts: [w - RB, 0, RB, h], unten: [0, h - RB, w, RB], links: [0, 0, RB, h] };
    const teile = [
      ["oben", `M${m} ${o}H${w - o - q}A${q} ${q} 0 0 1 ${w - o} ${o + q}`, w - o - q - m + bogen],
      ["rechts", `M${w - o} ${o + q}V${h - o - q}A${q} ${q} 0 0 1 ${w - o - q} ${h - o}`, h - 2 * (o + q) + bogen],
      ["unten", `M${w - o - q} ${h - o}H${o + q}A${q} ${q} 0 0 1 ${o} ${h - o - q}`, w - 2 * (o + q) + bogen],
      ["links", `M${o} ${h - o - q}V${o + q}A${q} ${q} 0 0 1 ${o + q} ${o}`, h - 2 * (o + q) + bogen],
      ["oben", `M${o + q} ${o}H${m}`, m - o - q]];
    r.innerHTML = Object.entries(streifen).map(([k, [x, y, sw, sh]]) =>
      `<svg data-s="${k}" viewBox="${x} ${y} ${sw} ${sh}" style="left:${x}px;top:${y}px;width:${sw}px;height:${sh}px"></svg>`).join("");
    let start = 0;
    const L = teile.reduce((a, t) => a + t[2], 0);
    randTeile = teile.map(([k, d, len]) => {
      const svg = r.querySelector(`[data-s="${k}"]`);
      svg.insertAdjacentHTML("beforeend", `<path class="spur" d="${d}"/><path class="rest" d="${d}" pathLength="1" visibility="hidden"/>`);
      const t = { el: svg.lastElementChild, von: start / L, bis: (start + len) / L, wert: -1 };
      start += len; return t;
    });
  }
  function randZeichnen() {
    randRaf = 0;
    const r = $("#kwRand"); if (!r || r.hidden) return;
    const rest = T.laeuft ? Math.max(0, T.ende - Date.now()) : restMs();
    const anteil = Math.max(0, Math.min(1, rest / T.dauer)), voll = hoch() ? (T.fertig ? 1 : 1 - anteil) : (T.fertig ? 0 : anteil);
    r.classList.toggle("ablauf", !hoch());
    for (const t of randTeile) {
      const a = Math.max(0, Math.min(1, (voll - t.von) / (t.bis - t.von))), w = Math.round(a * 1e5) / 1e5;
      if (w === t.wert) continue; // unverändert: nichts neu zeichnen
      if ((w > 0) !== (t.wert > 0)) t.el.setAttribute("visibility", w > 0 ? "visible" : "hidden");
      if (w > 0) t.el.setAttribute("stroke-dasharray", `${w} 2`);
      t.wert = w;
    }
    if (T.laeuft) randRaf = requestAnimationFrame(randZeichnen);
  }
  KL.timerExtra = () => {
    const m = $("#kwMini");
    if (m) { m.dataset.form = form(); m.style.setProperty("--tf", farbeHex()); }
    let r = $("#kwRand");
    const angefangen = T.laeuft || T.fertig || T.rest < T.dauer;
    // Rand nur, solange ein Timer läuft, pausiert oder gerade abgelaufen ist – ohne Timer bleibt die Tafel frei
    const zeigen = KL.aktiv && T.modus === "ab" && angefangen && (anzeige() === "rand" || E().rand);
    if (!zeigen) { if (r) r.hidden = true; cancelAnimationFrame(randRaf); randRaf = 0; return; }
    if (!r) {
      r = document.createElement("div"); r.id = "kwRand"; r.className = "kw-rand"; r.setAttribute("aria-hidden", "true"); document.body.append(r);
      addEventListener("resize", () => { randMass = ""; KL.timerExtra(); });
    }
    r.hidden = false;
    const w = innerWidth, h = innerHeight;
    if (randMass !== w + "x" + h) { randMass = w + "x" + h; randAufbauen(r, w, h); }
    if (!randRaf) randZeichnen();
    r.style.setProperty("--tf", farbeHex());
    const zn = zone(); r.classList.toggle("gelb", zn === "gelb"); r.classList.toggle("rot", zn === "rot"); r.classList.toggle("fertig", T.fertig);
  };

  /* Timer neben einem anderen Werkzeug: Popover an der kleinen Uhr oben links.
     Ein Tipp auf eine Dauer startet sofort; Pause, ±1 Min., zurück, zum großen Timer, ausblenden. */
  const MINI_VOR = [1, 2, 3, 5, 10, 15, 20, 30];
  KL.miniTimer = anker => {
    const html = () => {
      const laeuftAb = T.modus === "ab";
      return `<div class="kw-mt-vor">${MINI_VOR.map(m => `<button data-m="${m}" class="${laeuftAb && T.dauer === m * 60e3 ? "an" : ""}">${m}<small>Min.</small></button>`).join("")}</div>
      <div class="kw-mt-leiste">
        ${laeuftAb ? `<button class="kw-rund" data-t="minus" data-tip="1 Minute weniger">${ic("M5 12h14")}</button>` : ""}
        <button class="kw-knopf haupt" data-t="start">${T.laeuft ? ic('<rect x="6.5" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>') + "Pause" : ic('<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>') + (T.fertig ? "Neu" : T.rest !== T.dauer || T.gelaufen ? "Weiter" : "Start")}</button>
        ${laeuftAb ? `<button class="kw-rund" data-t="plus" data-tip="1 Minute mehr">${ic("M12 5v14M5 12h14")}</button>` : ""}
        <button class="kw-rund" data-t="zurueck" data-tip="Zurücksetzen">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>
      </div>
      <div class="kw-mt-unten"><a href="#/klasse/timer">${ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>')}Großer Timer</a>
        <button data-t="weg">${ic(KL.AUGE_ZU)}Ausblenden</button></div>`;
    };
    KL.pop(anker, html(), p => {
      p.classList.add("kw-mt-pop");
      const neu = () => { p.innerHTML = html(); KL.timerChip(); };
      p.onclick = e => {
        const m = e.target.closest("[data-m]");
        if (m) { T.modus = "ab"; setzeDauer(+m.dataset.m * 60e3); startPause(); p.remove(); KL.timerChip(); return; }
        const b = e.target.closest("[data-t]"); if (!b) { if (e.target.closest("a")) p.remove(); return; }
        const t = b.dataset.t;
        if (t === "start") { if (T.fertig) { zurueck(); } startPause(); }
        else if (t === "plus") plus(1);
        else if (t === "minus") plus(-1);
        else if (t === "zurueck") zurueck();
        else if (t === "weg") { zurueck(); T.mini = false; p.remove(); KL.timerChip(); return; }
        neu();
      };
    });
  };

  KL.werkzeug("timer", {
    name: "Timer", tasten: [["Leertaste", "Start / Pause"], ["r", "Zurücksetzen"], ["+ −", "1 Minute mehr / weniger"]], ic: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>',
    zeige(seite) {
      el = seite;
      if (!T.laeuft && !T.fertig && T.rest === T.dauer && !T.gelaufen) { T.dauer = T.rest = E().dauer * 60e3; }
      el.innerHTML = `<div class="kw-werk kw-timer">
        <div class="kw-buehne">
          <div class="kw-t-jetzt"></div>
          <div class="kw-t-uhr"></div>
          <div class="kw-t-anzeige"><div class="kw-t-zahl"></div><div class="kw-t-info"></div></div>
          <div class="kw-t-rahmen" aria-hidden="true"><b class="kw-t-greif">${ic('<circle cx="9" cy="7" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="7" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="17" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="1.3" fill="currentColor" stroke="none"/>')}</b><i data-e="nw"></i><i data-e="no"></i><i data-e="sw"></i><i data-e="so"></i></div>
        </div>
        <div class="kw-dock">
          <div class="kw-seg kw-t-modus"><button data-modus="ab">Timer</button><button data-modus="auf">Stoppuhr</button></div>
          <div class="kw-t-vor">${VOR.map(m => `<button data-m="${m}">${m}<small>Min.</small></button>`).join("")}</div>
          <div class="kw-dock-gruppe">
            <button class="kw-rund kw-t-nur-ab" id="kwTMinus" data-tip="1 Minute weniger (−)">${ic("M5 12h14")}</button>
            <button class="kw-knopf haupt gross" id="kwTStart"></button>
            <button class="kw-rund kw-t-nur-ab" id="kwTPlus" data-tip="1 Minute mehr (+)">${ic("M12 5v14M5 12h14")}</button>
            <button class="kw-rund" id="kwTZurueck" data-tip="Zurücksetzen (r)">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>
          </div>
          <button class="kw-rund leise" id="kwTEinst" data-tip="Einstellungen">${ic(KL.ICON_EINST)}</button>
        </div></div>`;
      $(".kw-t-modus", el).onclick = e => { const b = e.target.closest("button"); if (!b || b.dataset.modus === T.modus) return; T.modus = b.dataset.modus; T.laeuft = false; T.fertig = false; T.gelaufen = 0; T.rest = T.dauer; zeichne(); KL.timerChip(); };
      $(".kw-t-vor", el).onclick = e => { const b = e.target.closest("button"); if (b) { if (T.modus !== "ab") T.modus = "ab"; setzeDauer(+b.dataset.m * 60e3); } };
      $("#kwTStart", el).onclick = startPause;
      $("#kwTZurueck", el).onclick = zurueck;
      $("#kwTPlus", el).onclick = () => plus(1);
      $("#kwTMinus", el).onclick = () => plus(-1);
      $("#kwTEinst", el).onclick = ev => einstellungen(ev.currentTarget);
      $(".kw-t-zahl", el).onclick = eintippen;
      $(".kw-t-uhr", el).onpointerdown = ziehen;
      lageBinden();
      hoerer = was => { zeichne(); if (was === "ende" && E().ton) KL.gong(); };
      T.hoerer.add(hoerer);
      taste = e => {
        if (e.target.matches("input, textarea, select") || e.target.isContentEditable || e.ctrlKey || e.altKey || e.metaKey || !KL.tastenFuer("timer")) return;
        if (e.key === " ") { e.preventDefault(); startPause(); }
        else if (e.key === "r") zurueck();
        else if (e.key === "+") plus(1);
        else if (e.key === "-") plus(-1);
      };
      document.addEventListener("keydown", taste);
      zeichne();
    },
    weg() { lageBeob?.disconnect(); lageBeob = null; clearTimeout(greifT); T.hoerer.delete(hoerer); document.removeEventListener("keydown", taste); el = null; },
  });
  /* Ende auch hören, wenn man gerade woanders ist */
  T.hoerer.add(was => { if (was === "ende" && !KL.sichtbar("timer") && E().ton) gong(); });
})();
