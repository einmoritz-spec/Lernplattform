/* Lernziel-Werkstatt: Lernziele aus Bausteinen formulieren, prüfen, einordnen und aus dem Lehrplan ableiten – je Fach eigen.
   Grundlagen (daten/lernziele.json):
   - Blumberg in Tänzer et al. (2020), Kap. 11: Inhalts- und Verhaltenskomponente, „indem“, Mager, Lernzielebenen, Taxonomie,
     Kompetenzfaktoren nach Lauterbach (Sachunterricht, Schulgarten; so auch im Hinweisblatt Fachpraktikum der Uni Erfurt),
     Zielebenen Bildungs-, Unterrichts-, Lehr- und Lernziel.
   - Thüringer Lehrpläne 2026: Thüringer Kompetenzmodell (Sach-, Methoden-, Selbst-, Sozialkompetenz), Querschnittsaufgaben,
     Mathe (Leitideen, prozessbezogene Kompetenzen mit ihren Verben, Fachwortschatz), Deutsch (Lernbereiche), Heimat- und Sachkunde
     (lernbereichsübergreifende Kompetenzen), Schulgarten (fachspezifische Operatoren, auch affektiv), Werken (technische Denk- und
     Arbeitsweisen, Tätigkeiten), Lernkompetenzen als überfachliche Ziele.
   - KMK-Bildungsstandards Primarbereich (Anforderungsbereiche), Operatoren Grundschule (LI Hamburg 2012).
   Satzform: „können + Infinitiv“ (Lehrplan) oder Indikativ (Blumberg) – Mathe, Deutsch, Werken standardmäßig „können“,
   Sachunterricht und Schulgarten Indikativ (Kompetenzfaktoren wie „wollen“, „empfinden“ vertragen kein „können“).
   Genutzt in der Stunde (Stundenziel, Teilziele) und in der Einheit (Phase 2, Lernziele). */
(() => {
  const L = () => window.PL;
  let LZ = null;
  const laden = () => LZ ? Promise.resolve(LZ) : fetch("daten/lernziele.json").then(r => r.json()).then(d => (LZ = d));
  const FAECHER = Faecher.ids;
  const FACH = f => FAECHER.includes(f) ? f : "sachunterricht";
  const PRF = f => LZ.faecher[FACH(f)];
  const MITFAKTOR = f => ["sachunterricht", "schulgarten"].includes(FACH(f));
  const SUBJ = /^(die kinder|die schülerinnen und schüler|die schüler\*innen|die schüler:innen|die sus|die schüler|der schüler|die schülerin|das kind|jedes kind|einige kinder|alle kinder|sie)\b(\s+der\s+klasse\s+[1-4]\b)?(\s+(?:können|kann))?\s*/i;
  /* Jahrgangsgemischte Klasse: „Die Schüler der Klasse 1 können …“ – Zusatz am Satzanfang, nur schlicht angehängt (die Studienseminar-Unterlagen
     enthalten dazu keine eigene Vorgabe). Plan: plan/JAHRGANG_PLAN.md, Etappe 4. */
  const KL_ZUSATZ = /\s+der\s+klasse\s+([1-4])\b/i;
  const ohneKl = s => norm(s).replace(/\s+(können|kann)$/i, "").replace(KL_ZUSATZ, "");
  const EINZAHL = s => /^(der schüler|die schülerin|das kind|jedes kind)$/i.test(ohneKl(s));
  const PRON = s => !EINZAHL(s) ? "sie" : /^der /i.test(norm(s)) ? "er" : /^die /i.test(norm(s)) ? "sie" : "es";
  /* Modus der Zielformulierung: Studienseminar (Standard) oder Uni (Blumberg); Lehrplanfassung für die Auswahl „Aus dem Lehrplan“ */
  const lsLies = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };
  const lsSetz = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
  const modus = () => lsLies("gsp.planung.zielmodus", "sem"), SEM = () => modus() === "sem";
  const lpAlt = () => lsLies("gsp.planung.lpfassung", "neu") === "alt";
  const fuerFach = (liste, fach) => liste.filter(x => { const fa = x.find(Array.isArray); return !fa || fa.includes(FACH(fach)); });
  const norm = s => String(s || "").replace(/\s+/g, " ").trim();
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const enthaelt = (t, w) => new RegExp(`(^|[\\s,(„"])${reEsc(w)}(?=$|[\\s,.;:!?)“"])`, "i").test(t);
  const gross = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  let weiterAuf = false, opsModus = "pk", semAlle = {}, opsAuf = {}; // „Weitere Einordnung“ offen? Mathe-Operatoren nach Kompetenz oder Anforderungsbereich

  /* ---------- Verben: Indikativ bilden (3. Person Plural = Infinitiv, trennbare Vorsilbe ans Satzende) ---------- */
  const TRENN = ["zusammen", "zurück", "heraus", "herein", "hinein", "hervor", "weiter", "wieder", "vorbei", "voraus", "nach", "fest", "dar", "her", "hin", "mit", "vor", "weg", "ab", "an", "auf", "aus", "bei", "ein", "los", "zu", "um", "durch"];
  const STAMM = new Set(("ordnen zählen schreiben füllen setzen tragen suchen schlagen zeichnen stellen geben wenden führen nehmen probieren bauen legen sehen gehen halten finden " +
    "decken ziehen bringen lesen wählen teilen rechnen messen schneiden sortieren arbeiten denken drücken malen kleben fassen werten bereiten räumen rufen sprechen hören " +
    "schauen lösen fügen bilden sagen holen richten spielen stecken packen laufen kommen treten tauschen sammeln säen pflanzen stimmen machen leiten weisen vollziehen passen " +
    "zeigen merken heben versetzen bewahren gießen hacken graben streuen lockern sieben lassen tauchen kennen erkennen beziehen wägen greifen entwickeln kreuzen schätzen " +
    "gestalten bestimmen fallen lernen nennen zählen formen frieren kochen brennen").split(" "));
  const VERBISCH = w => /^[a-zäöüß][a-zäöüß-]*(en|ern|eln|un|in)$/.test(w) && !/^(und|oder|in|an|von|zum|zur)$/.test(w);
  function finit(v) {
    if (v === "sein") return { fin: "sind", teil: "" };
    for (const p of TRENN) if (v.startsWith(p) && STAMM.has(v.slice(p.length))) return { fin: v.slice(p.length), teil: p };
    return { fin: v, teil: "" };
  }
  /* „Vermutungen aufstellen“ → Objekt + Verb; „beobachten und dokumentieren“ → zwei Verben; „sich engagieren“ → reflexiv */
  function opZerlegen(op) {
    let w = norm(op).split(" ").filter(Boolean), sich = false;
    if (w.includes("sich")) { sich = true; w = w.filter(x => x !== "sich"); }
    const verben = [];
    let konj = "";
    if (w.length && VERBISCH(w[w.length - 1])) {
      verben.unshift(w.pop());
      if (w.length >= 2 && /^(und|oder)$/.test(w[w.length - 1]) && VERBISCH(w[w.length - 2])) { konj = w.pop(); verben.unshift(w.pop()); }
    }
    return { obj: w.join(" "), sich, verben, konj: konj || "und" };
  }

  /* ---------- Zerlegen und Zusammensetzen ---------- */
  function zerlegen(text, stich) {
    let t = norm(text).replace(/[.!]$/, "");
    const teile = { subj: "Die Kinder", bed: "", mass: "", inhalt: "", op: "", nach: "", indem: "", form: "k" };
    const m = t.match(SUBJ);
    if (m) { teile.subj = gross(m[1]) + (m[2] || "").replace(/\s+/g, " "); t = t.slice(m[0].length); if (!m[3] && !/^sie$/i.test(m[1])) teile.form = "i"; }
    else if (stich) { teile.subj = ""; teile.form = "s"; } // Hauptziel als Stichpunkt (Studienseminar)
    const i = t.search(/,?\s+indem\s+(sie|er|es)\s+/i);
    if (i >= 0) { teile.indem = t.slice(i).replace(/^,?\s+indem\s+(sie|er|es)\s+/i, ""); t = t.slice(0, i); }
    const ns = t.search(/,\s+(warum|wer|wem|wen|(?:auf|an|in|aus|mit|für|zu|von|bei|nach) welche[rsnm]?|wie|dass|was|welche[rsnm]?|woher|wohin|wo|weshalb|wieso|ob|wofür|womit|wozu|wora[nu]f?s?|worin|worum|worüber|wodurch|wovon|wonach|wovor|wobei|wann)\s/i);
    if (ns > 0) { teile.nach = t.slice(ns + 1).trim(); t = t.slice(0, ns); }
    const w = t.split(" ").filter(Boolean);
    if (teile.form === "i") {
      /* Indikativ: finites Verb vorn, ggf. zweites Verb, „sich“, trennbare Vorsilbe am Ende */
      let k = 1; const v1 = w[0] || ""; let v2 = "", konj = "";
      if (/^(und|oder)$/.test(w[1] || "") && VERBISCH(w[2] || "")) { konj = w[1]; v2 = w[2]; k = 3; }
      let sich = false; if (w[k] === "sich") { sich = true; k++; }
      const rest = w.slice(k);
      let teil = ""; if (!v2 && rest.length && TRENN.includes(rest[rest.length - 1])) teil = rest.pop();
      const inf = v => v === "sind" ? "sein" : v;
      teile.op = v2 ? `${inf(v1)} ${konj} ${inf(v2)}` : teil + inf(v1);
      teile.inhalt = (sich ? "sich " : "") + rest.join(" ");
      return teile;
    }
    /* können-Form: Operator ist das letzte Verb; was danach steht („in Bezug auf …“, „z. B. …“), bleibt hinter dem Operator */
    const ohne = x => String(x || "").replace(/[,;:]$/, "");
    let v = w.length - 1; while (v > 0 && !VERBISCH(ohne(w[v]))) v--;
    if (v <= 0 || !VERBISCH(ohne(w[v]))) v = w.length - 1;
    const danach = w.slice(v + 1).join(" "), komma = /[,;:]$/.test(w[v]);
    w[v] = ohne(w[v]);
    const zwei = v >= 3 && /^(und|oder)$/.test(w[v - 1]) && VERBISCH(ohne(w[v - 2]));
    const n = zwei ? 3 : 1;
    teile.op = w.slice(v - n + 1, v + 1).map(ohne).join(" "); teile.inhalt = w.slice(0, v - n + 1).join(" ");
    if (danach) teile.nach = (komma ? ", " : "") + danach + (teile.nach ? ", " + teile.nach : "");
    return teile;
  }
  const KONJ = /^(warum|wer|wem|wen|(?:auf|an|in|aus|mit|für|zu|von|bei|nach) welche[rsnm]?|wie|dass|was|welche[rsnm]?|woher|wohin|wo|weshalb|wieso|ob|wofür|womit|wozu|wora[nu]f?s?|worin|worum|worüber|wodurch|wovon|wonach|wovor|wobei|wann)\b/i;
  const nachTeil = n => { n = norm(n); if (!n) return ""; if (/^,/.test(n)) return ", " + n.replace(/^,\s*/, ""); return (KONJ.test(n) || /^z\. ?B\./.test(n) ? ", " : " ") + n; };
  const indemKopf = t => "indem " + (t.form === "s" ? "sie" : PRON(t.subj)) + " ";
  const nachUndIndem = t => nachTeil(t.nach) + (norm(t.indem) ? ", " + indemKopf(t) + norm(t.indem).replace(/[.]$/, "") : "");
  const satzStich = t => [t.bed, t.mass, t.inhalt, t.op].map(norm).filter(Boolean).join(" ") + nachUndIndem(t);
  function satzKoennen(t) {
    const kopf = /(können|kann)$/i.test(t.subj) ? t.subj : (norm(t.subj) || "Die Kinder") + (EINZAHL(t.subj) ? " kann" : " können");
    return [kopf, t.bed, t.mass, t.inhalt, t.op].map(norm).filter(Boolean).join(" ") + nachUndIndem(t) + ".";
  }
  /* Indikativ: „Die Kinder ordnen … zu“; null, wenn sich die Form nicht sicher bilden lässt (z. B. zwei trennbare Verben) */
  function satzIndikativ(t) {
    const o = opZerlegen(t.op); if (!o.verben.length) return null;
    let inhalt = norm(t.inhalt), sich = o.sich;
    if (/^sich\s/i.test(inhalt)) { sich = true; inhalt = inhalt.slice(5); }
    const f = o.verben.map(finit);
    if (f.length > 1 && f.some(x => x.teil)) return null;
    /* zwei getrennte Verben („benennen und sachgerecht mit ihnen umgehen“) gehen nur in der können-Form; Modalverben dürfen ein Infinitiv-Objekt haben */
    if (!/^(wollen|können|sollen|mögen|möchten)$/.test(o.verben[0]) && /\b[a-zäöüß]+(en|ern|eln)\s+(und|oder|sowie)\s/.test(inhalt)) return null;
    const subj = norm(t.subj).replace(/\s+können$/i, "") || "Die Kinder";
    return [subj, f.map(x => x.fin).join(` ${o.konj} `), sich ? "sich" : "", t.bed, t.mass, inhalt, o.obj, f.length === 1 ? f[0].teil : ""].map(norm).filter(Boolean).join(" ") + nachUndIndem(t) + ".";
  }
  const satz = t => t.form === "s" ? satzStich(t) : (t.form === "i" && satzIndikativ(t)) || satzKoennen(t);

  /* ---------- Einordnung aus dem Operator (Vorschlag) ---------- */
  const opListe = () => [...(LZ.operatoren.I || []), ...(LZ.operatoren.II || []), ...(LZ.operatoren.III || [])].map(o => o[0]);
  const endetMit = (o, v) => new RegExp(`(^|\\s)${reEsc(v.toLowerCase())}$`).test(o);
  const sgOps = () => LZ.schulgarten.operatoren.gruppen.flatMap(g => g.verben.map(([v, f]) => ({ v, f, g: g.name })));
  function einordnen(op, fach) {
    const o = norm(op).toLowerCase(), erg = {}; if (!o) return erg;
    for (const s of ["I", "II", "III"]) if ((LZ.operatoren[s] || []).some(x => enthaelt(o, x[0].toLowerCase()))) erg.ab = s;
    const sg = FACH(fach) === "schulgarten" ? sgOps().find(x => endetMit(o, x.v)) : null;
    const f = sg ? { id: sg.f } : LZ.faktoren.liste.find(f => f.verbenIntern.some(v => enthaelt(o, v.toLowerCase())));
    if (f) erg.faktor = f.id;
    if (FACH(fach) === "mathe") { const pk = LZ.mathe.pk.liste.filter(k => k.verben.some(v => endetMit(o, v))); if (pk.length === 1) erg.pk = [pk[0].name]; }
    erg.dim = sg?.g === "affektiv" || sg?.g === "motivational-volitional" || /äußern|wollen|empfinden|achtung|einsetzen|beteiligen|freude|stolz|interesse|bereit/.test(o) ? "affektiv"
      : /(^|\s)(ab|auf|aus|nach|ein|an|zu|ver)?(bauen|herstellen|zeichnen|skizzieren|schneiden|säen|pflanzen|jäten|hacken|gießen|messen|sägen|feilen|bohren|nageln|leimen|falten|nähen|montieren|schreiben)(\s|$)/.test(o) ? "psychomotorisch" : "kognitiv";
    return erg;
  }

  /* ---------- Prüfung (Heuristik; ersetzt kein eigenes Urteil) ---------- */
  function pruefen(text, fach, o = {}) {
    const P = LZ?.pruefung; if (!P || !norm(text)) return [];
    const sem = SEM(), haupt = o.art === "haupt";
    /* aus Bausteinen gebaut und nicht umgeschrieben: die Teile gelten, statt den Satz neu zu zerlegen (Zitate und Nebensätze im Inhalt) */
    const roh = o.meta?.teile, t = norm(text), tl = roh && norm(roh.op) && norm(satz({ form: "k", ...roh })) === t ? { inhalt: "", nach: "", indem: "", ...roh } : zerlegen(t, sem && haupt), op = norm(tl.op).toLowerCase(), prf = PRF(fach);
    if (!op && !norm(tl.inhalt) && !norm(tl.nach)) return [];
    const m = t.match(SUBJ), lehr = /^(die lehrkraft|die lehrerin|der lehrer|die lehrperson|l\b|ich\b)/i.test(t);
    const indem = !!norm(tl.indem);
    const verb = !!op && (opListe().some(o => endetMit(op, o)) || opZerlegen(op).verben.length > 0);
    const unbeob = P.unbeobachtbar.some(u => endetMit(op, u));
    const taetig = P.taetigkeit.some(u => enthaelt(t, u)) && !/\bkönnen\b/i.test(t) && !(unbeob && indem);
    const inhaltWorte = norm(tl.inhalt + " " + tl.nach + " " + opZerlegen(op).obj).split(" ").filter(Boolean).length;
    const S = LZ.mager.seite, sg = FACH(fach) === "schulgarten";
    const sgOp = sg && sgOps().some(x => endetMit(norm(tl.inhalt + " " + op).toLowerCase(), x.v.toLowerCase()));
    if (sem) {
      /* Studienseminar: vier Komponenten (Verhalten, Bedingung, Inhalt, Qualität) + Kompetenz; Hauptziel mit mittlerer Präzision */
      const S2 = LZ.seminar, NT = S2.nt, K = S2.komponenten, mt = o.meta || {};
      const nicht = NT.nicht.find(u => endetMit(op, u.toLowerCase()));
      const drin = l => l.some(x => t.toLowerCase().includes(x[0].toLowerCase()));
      const l2 = [];
      if (!haupt) l2.push({ id: "lern", name: "Aus Sicht der Kinder", ok: !!m && !lehr, tip: lehr ? "Das ist ein Lehrziel (Absicht der Lehrperson), kein Lernziel" : "Teilziele: „Der Schüler kann …“ bzw. „Die Schülerinnen und Schüler können …“" });
      l2.push({ id: "verhalten", name: "Operator", ok: verb, tip: "Verhalten (Verb, Tätigkeit, Operatoren)" });
      if (!haupt) l2.push({ id: "abrechenbar", name: "abrechenbar", ok: !nicht || indem, tip: nicht && !indem ? `„${nicht}“ ist nicht abrechenbar – ${NT.name}, S. ${NT.nichtSeite}: nicht ${NT.nicht.join(", ")}` : nicht ? `„${nicht}“ wird durch „indem …“ abrechenbar (wie im Beispiel des Startseminars Deutsch, S. ${S2.indem.seite})` : "Operator ist abrechenbar" });
      l2.push({ id: "inhalt", name: "Inhalt", ok: inhaltWorte >= 1, tip: "Inhalt (was?)" });
      if (haupt) l2.push({ id: "lehrplan", name: "Lehrplanbezug", ok: !!mt.quelle, opt: true, tip: FACH(fach) === "deutsch" ? S2.deutsch.hz.tip : "Hauptziel mit Bezug zum Lehrplan (übernommen aus „Aus dem Lehrplan“)" });
      else {
        l2.push({ id: "bedingung", name: "Bedingung", ok: !!norm(mt.teile?.bed) || drin(NT.bed) || P.bedingung.some(b => enthaelt(t, b)) || /\bim zahlenraum\b/i.test(t), opt: true, tip: "Bedingungen (womit?, wodurch?)" });
        l2.push({ id: "massstab", name: "Qualität", ok: !!norm(mt.teile?.mass) || drin(NT.qual) || P.massstab.some(b => enthaelt(t, b)), opt: true, tip: "Qualität (wie?)" });
        if (o.meta) l2.push({ id: "kompetenz", name: "Kompetenz", ok: (mt.th || []).length > 0, tip: S2.kompetenz.tip });
      }
      return l2;
    }
    const liste = [
      { id: "lern", name: "Aus Sicht der Kinder", ok: !!m && !lehr, tip: lehr ? "Das ist ein Lehrziel (Absicht der Lehrperson), kein Lernziel" : "Lernziele beziehen sich auf die Ebene der Schüler*innen", seite: "166" },
      { id: "inhalt", name: "Inhalt", ok: inhaltWorte >= 1, tip: "Inhaltskomponente: was gelernt werden soll", seite: "177" },
    ];
    if (prf.pruef === "faktor") {
      liste.push({ id: "verhalten", name: "Zielverb", ok: verb, tip: "Verb im Infinitiv bzw. Indikativ, das die angestrebte Entwicklung im Wissen, Verstehen, Können, Empfinden, Wollen, Urteilen oder Handeln ausdrückt", seite: "171" });
      liste.push({ id: "ergebnis", name: "Lernergebnis", ok: !taetig, tip: taetig ? "Beschreibt eine Tätigkeit im Unterricht, keinen Soll-Zustand" : "Soll-Zustand des Lernzuwachses, keine bloße Handlungsbeschreibung", seite: "178" });
      liste.push({ id: "praezise", name: "Präzisiert", ok: !unbeob || indem, opt: true, seite: "178",
        tip: sgOp && unbeob ? "Laut Lehrplan Schulgarten zulässiger Operator (auch langfristig überprüfbar) – mit „indem“ wird sichtbar, woran man die Zielerreichung erkennt"
          : unbeob ? "„kennen“, „verstehen“, „wollen“, „empfinden“ sind Kompetenzfaktoren, aber weit formuliert – mit „indem“ zeigen, woran man es erkennt (die Lehrperson entscheidet, wie präzise)" : "Verhalten ist beobachtbar" });
    } else {
      liste.push({ id: "verhalten", name: "Beobachtbar", ok: verb && (!unbeob || indem), tip: unbeob && !indem ? "„verstehen“, „kennen“ o. Ä. sind nicht direkt beobachtbar – mit „indem“ zeigen, woran man es erkennt" : "Verhaltenskomponente: beobachtbares Verhalten, aktives Verb", seite: "178" });
      liste.push({ id: "ergebnis", name: "Lernergebnis", ok: !taetig, tip: taetig ? "Beschreibt eine Tätigkeit im Unterricht, keinen Soll-Zustand" : "Soll-Zustand des Lernzuwachses, keine bloße Handlungsbeschreibung", seite: "178" });
    }
    liste.push({ id: "bedingung", name: "Bedingung", ok: P.bedingung.some(b => enthaelt(t, b)) || /\bim zahlenraum\b/i.test(t), opt: true, tip: LZ.mager.fragen[1], seite: S });
    liste.push({ id: "massstab", name: "Maßstab", ok: P.massstab.some(b => enthaelt(t, b)) || /\b\d+\b/.test(t.replace(/zahlenraum bis [\d .]+/i, "")), opt: true, tip: LZ.mager.fragen[2], seite: S });
    return liste;
  }
  const kernOk = c => c.filter(x => !x.opt).every(x => x.ok);
  /* kleiner Prüfring: Kernkriterien innen, optionale als äußerer Ring */
  function ring(text, fach, o) {
    const c = pruefen(text, fach, o); if (!c.length) return "";
    const kern = c.filter(x => !x.opt), n = kern.filter(x => x.ok).length, optAlle = c.filter(x => x.opt), opt = optAlle.filter(x => x.ok).length;
    const fehlt = c.filter(x => !x.ok).map(x => x.name + (x.opt ? " (optional)" : "")).join(", ");
    const r = 7, u = 2 * Math.PI * r, anteil = n / kern.length;
    return `<span class="zw-ring ${n === kern.length ? "gut" : n >= Math.min(2, kern.length - 1) ? "mittel" : "schwach"}" data-tip="${fehlt ? "Fehlt: " + L().esc(fehlt) : "Vollständig formuliert"}">
      <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="${r}" class="bg"/><circle cx="10" cy="10" r="${r}" class="v" stroke-dasharray="${u * anteil} ${u}" transform="rotate(-90 10 10)"/>
      ${opt ? `<circle cx="10" cy="10" r="9.3" class="o" stroke-dasharray="${2 * Math.PI * 9.3 * opt / optAlle.length} 99" transform="rotate(-90 10 10)"/>` : ""}</svg></span>`;
  }

  /* ---------- Lehrplan: Kompetenzen des Themas, aufbereitet ---------- */
  const QA = /\s*\((DS|MB|DB|KB|BO|BNE)\)/g;
  function thAusTitel(t, knotenTitel, land, fach) {
    const s = `${t} ${knotenTitel}`;
    if (/Selbst- und Sozialkompetenz/.test(s)) return ["selbst", "sozial"];
    if (/Sach- und Methodenkompetenz/.test(s)) return ["sach", "methode"];
    if (/Methodenkompetenz/.test(s)) return ["methode"];
    if (/Sachkompetenz/.test(s)) return ["sach"];
    /* Schulgarten fasst Sach- und Methodenkompetenz je Lernbereich zusammen (Lehrplan S. 9); Mathe: Leitideen = Sachkompetenz */
    return land !== "th" ? [] : FACH(fach) === "mathe" ? ["sach"] : ["sach", "methode"];
  }
  function dawAusTitel(t) {
    const tt = t.toLowerCase(), tech = /technisch|modell/.test(tt);
    if (/erkunden|erproben/.test(tt)) return tech ? "erkundenT" : "erkunden";
    if (/konstruieren|montieren/.test(tt)) return "konstruieren";
    if (/präsentieren|beurteilen|bewerten/.test(tt)) return tech ? "praesentierenT" : "praesentieren";
    if (/planen/.test(tt)) return "planen";
    if (/ausführen/.test(tt)) return "ausfuehren";
    return "";
  }
  const stufeAus = t => /Schuleingangsphase und Klassenstufe|Klassenstufe 3\/4 und|gesamte/.test(t) ? "beide" : /Schuleingangsphase/.test(t) ? "sep" : /Klassenstufe/.test(t) ? "k4" : "";
  const stufenVon = s => window.PlanKlassen?.stufenVon(s) || ((String(s || "").match(/[1-4]/) || [])[0] ? [+(String(s).match(/[1-4]/)[0])] : []);
  /* Jahrgangsmischung (z. B. 1–3): passt, wenn eine der Stufen passt */
  const passtStufe = (st, klasse) => { const l = stufenVon(klasse); return !st || st === "beide" || !l.length || (st === "sep" ? l.some(k => k <= 2) : l.some(k => k >= 3)); };
  function lehrplan(td, C, fach, klasse) {
    const gruppen = [], fw = [], bed = [];
    const alt = lpAlt() && (td?.lehrplan || []).some(id => { const r = C.Z.knoten[id]; return r && r.land === "th" && String(r.key).includes("~"); });
    for (const id of td?.lehrplan || []) {
      const r = C.Z.knoten[id];
      if (!r || !((r.land === "th" && String(r.key).includes("~") === alt) || r.land === "kmk" || r.land === "pr")) continue;
      if (/Lernausgangslage|^Ziel und|Querschnitt/.test(r.k.titel)) continue; // Leitfragen und Querschnittsbeschreibungen sind keine Ziele
      const leitidee = FACH(fach) === "mathe" && r.land === "th" && !alt ? String(r.bereich || "").replace(/^Leitidee\s+/, "") : "";
      const kb = FACH(fach) === "deutsch" && r.land === "th" ? (alt ? String(r.bereich || "") : LZ.deutsch.kb.gruppen.flatMap(g => g.liste).find(x => String(r.bereich || "").includes(x)) || "") : "";
      const lb = alt && r.land === "th" && FACH(fach) !== "deutsch" ? String(r.bereich || "").replace(/^Lernbereich:?\s+/, "") : "";
      const bloecke = [];
      for (const b of r.k.bloecke || []) {
        const items = (b.l || []).map(x => String(x)); if (!items.length) continue;
        if (/^Fachwortschatz/.test(b.t)) { fw.push(...items.map(x => ({ t: norm(x), stufe: stufeAus(b.t) }))); continue; }
        /* Zeilenumbrüche aus dem PDF und Aufzählungen nach „:“ zusammenführen */
        const verbVorn = x => VERBISCH(norm(x).split(" ")[0] || ""), ohneVerb = x => !norm(x).replace(/\(.*?\)/g, "").split(" ").some(y => VERBISCH(y.replace(/[,;:.]$/, "")));
        for (let i = 0; i < items.length - 1; i++) {
          const a = items[i].replace(/^\t+/, "");
          if (/:\s*$/.test(a)) { let j = i + 1; const unter = []; while (j < items.length && /^\t/.test(items[j]) && ohneVerb(items[j])) unter.push(norm(items[j]).replace(/[,;.]$/, "")), j++;
            if (unter.length) { items.splice(i, j - i, a.replace(/:\s*$/, "") + " " + (unter.length > 1 ? unter.slice(0, -1).join(", ") + " und " + unter[unter.length - 1] : unter[0])); } }
          else if (!/^\t/.test(items[i]) && ohneVerb(a) && verbVorn(items[i + 1])) items.splice(i, 2, norm(a) + " " + norm(items[i + 1]));
        }
        const ziele = [];
        for (const roh of items) {
          let x = roh.replace(/^\t+/, ""); const unter = /^\t/.test(roh), fak = /^~\s*/.test(x);
          x = x.replace(/^~\s*/, ""); const qa = [...x.matchAll(QA)].map(z => z[1]);
          x = norm(x.replace(QA, "")).replace(/[,;.:]$/, "");
          if (/^im Zahlenraum/i.test(x)) { bed.push({ t: x, stufe: stufeAus(b.t) }); continue; }
          if (x.split(" ").length < 2 || /\?$/.test(x) || /^(DS|MB|DB|KB|BO|BNE):/.test(x)) continue;
          ziele.push({ t: x, unter, fak, qa });
        }
        if (ziele.length) bloecke.push({ t: b.t, stufe: stufeAus(b.t), passt: passtStufe(stufeAus(b.t), klasse), th: thAusTitel(b.t, r.k.titel, r.land, fach), daw: FACH(fach) === "werken" ? dawAusTitel(b.t) : "", ziele });
      }
      const titel = /^Kompetenzen$/.test(r.k.titel) ? String(r.bereich || r.k.titel) : /^(Sach- und Methodenkompetenz|Sachkompetenz|Selbst- und Sozialkompetenz)$/.test(r.k.titel) && r.bereich ? `${r.bereich} · ${r.k.titel}` : r.k.titel;
      if (bloecke.length) gruppen.push({ id, art: r.land, titel, seite: r.k.seite, lp: `${r.land}|${r.key}`, leitidee, kb, lb, bloecke });
    }
    /* überfachliche Ziele: Lernkompetenzen des Fachs (Thüringer Lehrplan) */
    const lk = LZ.lernkompetenzen[FACH(fach)];
    if (lk && !alt) gruppen.push({ id: "lk-" + FACH(fach), art: "lk", titel: "Lernkompetenzen (überfachlich)", seite: lk.seite, lp: lk.lp.replace("/", "|"),
      bloecke: lk.gruppen.map(g => ({ t: g.t, stufe: "", passt: true, th: g.th, qa: g.qa || [], ziele: g.l.map(t => ({ t, qa: g.qa || [] })) })) });
    const einmal = l => l.filter((x, i) => l.findIndex(y => y.t === x.t) === i);
    const fassungen = [...new Set((td?.lehrplan || []).map(id => C.Z.knoten[id]).filter(r => r && r.land === "th").map(r => String(r.key).includes("~") ? "alt" : "neu"))];
    const name = k => { const r = (td?.lehrplan || []).map(id => C.Z.knoten[id]).find(r => r && r.land === "th" && String(r.key).includes("~") === (k === "alt")); return r?.plan?.fassung || (k === "alt" ? "alt" : "neu"); };
    return { gruppen, fw: einmal(fw), bed: einmal(bed), alt, fassungen: fassungen.length > 1 ? [["alt", name("alt")], ["neu", name("neu")]] : [] };
  }

  /* ---------- Werkstatt (Seitenfenster) ---------- */
  async function oeffnen(o) {
    await laden();
    const { esc, IC, $, $$, sLink, C } = L();
    document.querySelector(".zw")?.remove();
    const fach = FACH(o.fach || "sachunterricht"), prf = PRF(fach), haupt = o.art === "haupt", modusStart = modus();
    const SM = LZ.seminar;
    const meta = structuredClone(o.meta || {});
    /* gespeicherte Bausteine nur nutzen, wenn der Text seitdem nicht von Hand geändert wurde */
    const teile = meta.teile && (!norm(o.text) || satz({ form: "k", ...meta.teile }) === norm(o.text)) ? { form: "k", ...meta.teile } : zerlegen(o.text || "", SEM() && haupt && !!norm(o.text));
    const semSubj = () => { try { return JSON.parse(localStorage.getItem("gsp.planung.subjSem") || "{}")[fach] || SM.subj.fach[fach]; } catch { return SM.subj.fach[fach]; } };
    const merkForm = (() => { try { return JSON.parse(localStorage.getItem("gsp.planung.form") || "{}")[fach]; } catch { return null; } })();
    if (!o.text && !meta.teile) {
      Object.assign(teile, { subj: (() => { try { return JSON.parse(localStorage.getItem("gsp.planung.subj")) || "Die Kinder"; } catch { return "Die Kinder"; } })() });
      teile.form = merkForm || prf.form;
      if (SEM()) { teile.subj = semSubj(); teile.form = haupt && fach === "mathe" ? "s" : "k"; }
    }
    meta.diff ||= {};
    if (fach === "mathe" && meta.kb && !meta.pk) meta.pk = [meta.kb]; // ältere Einordnung (KMK-Kompetenzbereich) übernehmen
    let LP = lehrplan(o.td, C, fach, o.klasse);
    if (fach === "mathe" && !meta.leitidee) { const li = LP.gruppen.find(g => g.leitidee)?.leitidee; if (li && LZ.mathe.leitideen.liste.includes(li)) meta.leitidee = li; }
    if (fach === "deutsch" && !meta.kb) { const kb = LP.gruppen.find(g => g.kb)?.kb; if (kb) meta.kb = kb; }
    const lpUebernehmen = (g, b, x) => {
      Object.assign(meta, einordnen(zerlegen("Die Kinder können " + x.t).op, fach));
      if (b.th?.length) meta.th = [...b.th];
      meta.qa = [...new Set([...(x.qa || []), ...(b.qa || [])])];
      if (b.daw) meta.daw = b.daw;
      if (g.leitidee && LZ.mathe.leitideen.liste.includes(g.leitidee)) meta.leitidee = g.leitidee;
      if (g.kb) meta.kb = g.kb;
      if (g.lb) meta.lb = g.lb; else delete meta.lb;
      meta.quelle = { id: g.id, t: x.t };
    };
    /* Ziel ohne Einordnung: Vorschlag aus dem Verb; stammt der Text wörtlich aus dem Lehrplan, auch Bezug und Kompetenzbereich */
    if (norm(o.text) && !meta.teile) {
      for (const [k, v] of Object.entries(einordnen(teile.op, fach))) if (meta[k] == null || meta[k] === "") meta[k] = v;
      const vergleich = x => satzKoennen(zerlegen("Die Kinder können " + x)).replace(/^\S+ \S+ /, "").toLowerCase();
      const ziel = satzKoennen({ ...teile, form: "k" }).replace(/^.*?können /, "").toLowerCase();
      for (const g of LP.gruppen) for (const b of g.bloecke) for (const x of b.ziele) if (!meta.quelle && vergleich(x.t).replace(/^können /, "") === ziel) lpUebernehmen(g, b, x);
    }
    const el = document.createElement("div"); el.className = "zw"; el.style.setProperty("--f", `var(--${fach})`);
    el.innerHTML = `<div class="zw-grund"></div><aside class="zw-feld" role="dialog" aria-label="Lernziel-Werkstatt"><div class="zw-kopf"><b>${esc(o.titel || "Lernziel")}</b>${SM.beispiele[fach] ? `<button class="zw-bsp-k" data-bsp ${SEM() ? "" : "hidden"}>Beispiele</button>` : ""}<button class="zw-x" data-tip="Schließen">${IC.weg}</button></div><div class="zw-rumpf"></div>
      <div class="zw-fuss"><button class="pl-knopf" data-zu>Abbrechen</button><button class="pl-knopf haupt" data-ok>Übernehmen</button></div></aside>`;
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add("auf"));
    const rumpf = $(".zw-rumpf", el);
    const lpLink = (lp, seite, tip) => `<a class="pl-s" href="#" data-pdf="${esc(lp.replace("/", "|"))}|${esc(seite)}" data-tip="${esc(tip)}">S. ${esc(seite)}</a>`;
    /* „?“-Knopf und Erklärungen: nur wörtliche Stellen aus den Quellen, jeweils mit Seitenangabe */
    const infoKnopf = k => `<button type="button" class="zw-info" data-info="${k}" aria-label="Erklärung">?</button>`;
    const infoHtml = k => {
      const zit = (t, link) => `<p>${esc(t)} ${link}</p>`;
      const def = (n, t, link = "", unter = "") => `<b>${esc(n)}${unter ? `<small>${esc(unter)}</small>` : ""}</b><span>${t}${link ? " " + link : ""}</span>`;
      const defs = l => `<div class="zw-info-dl">${l.join("")}</div>`;
      const kmkM = (sei, tip) => lpLink("kmk/mathe", sei, "KMK-Bildungsstandards Mathematik Primarbereich: " + tip);
      const teil = (h, inhalt) => `<section><h5>${esc(h)}</h5>${inhalt}</section>`;
      const abTeil = f => teil("Anforderungsbereiche", (f === "mathe"
          ? zit("Beim Erwerb prozess- und inhaltsbezogener Kompetenzen lassen sich drei Anforderungsbereiche unterscheiden, die für alle Schülerinnen und Schüler in der aktiven Auseinandersetzung mit mathematischen Anforderungen bedeutsam sind und unterschiedliche kognitive Ansprüche mathematischer Aktivitäten beschreiben.", kmkM("7", "Anforderungsbereiche"))
            + zit("Im Allgemeinen nehmen Anspruch und kognitive Komplexität von Anforderungsbereich I bis Anforderungsbereich III zu. Die Auseinandersetzung mit Aufgabenstellungen zu allen drei Anforderungsbereichen ist für alle Schülerinnen und Schüler – unabhängig vom mathematischen Leistungsvermögen – von zentraler Bedeutung, um erfolgreich und nachhaltig prozessbezogene und inhaltsbezogene Kompetenzen auf- und auszubauen.", kmkM("9", "Anforderungsbereiche"))
          : zit("Aufgaben können auch mehrere Anforderungsbereiche abdecken.", lpLink("kmk/deutsch", "10", "KMK-Bildungsstandards Deutsch Primarbereich: Anforderungsbereiche")))
        + defs(LZ.ab[f].liste.map(a => def(a.id, esc(a.t), "", f === "mathe" ? a.name : "")))
        + `<p class="zw-info-q">Zuordnung der Operatoren: ${esc(LZ.operatoren.hinweis)}.</p>`);
      const pkTeil = () => teil("Prozessbezogene Kompetenzen",
          zit("Prozessbezogene Kompetenzen zeigen sich in der lebendigen Auseinandersetzung mit Mathematik und auf die gleiche Weise – in der tätigen Auseinandersetzung – werden sie erworben. Die angestrebten Formen der Nutzung von Mathematik müssen daher auch regelmäßig genutzte Formen des Mathematiklernens sein.", kmkM("9", "Prozessbezogene Kompetenzen"))
          + zit("Die prozessbezogenen Kompetenzen verdeutlichen, dass die Art und Weise der Auseinandersetzung mit mathematischen Fragen ein wesentlicher Teil der Entwicklung mathematischer Grundbildung ist.", kmkM("7", "Prozessbezogene Kompetenzen"))
          + `<div class="zw-info-chips">${LZ.mathe.pk.liste.map(x => `<span>${esc(x.name)}</span>`).join("")}${lpLink(LZ.mathe.pk.lp, "8", "Thüringer Lehrplan Mathematik: prozessbezogene mathematische Kompetenzen (S. 8–9)")}</div>`
          + `<p class="zw-info-q">${esc(LZ.mathe.pk.hinweis)}.</p>`);
      if (k === "ops") return opsModus === "ab" ? abTeil("mathe") + pkTeil() : pkTeil() + abTeil("mathe");
      if (k === "abd") return abTeil("deutsch");
      if (k === "diff") return teil("Zielgleich oder zieldifferent",
          zit("Je homogener eine Lerngruppe ist, umso eher ist ein zielgleicher Unterricht realisierbar. Bei sehr heterogenen Lernvoraussetzungen ist ein zieldifferenter Unterricht und eine Differenzierung der Lernziele entsprechend der individuellen Lernvoraussetzungen indiziert.", sLink("tlgus", "175", "Blumberg: zielgleich/zieldifferent"))
          + zit("Entscheidend ist, dass mit dem festgelegten Lernziel ein individueller Lernfortschritt verbunden ist.", sLink("tlgus", "175", "Blumberg: zielgleich/zieldifferent")))
        + teil("Basis und Erweitert", zit("Zur inneren Differenzierung sind dazu Ziele zur Förderung leistungsschwächerer Schüler*innen ebenso wichtig wie Ziele zum Fordern leistungsstärkerer Schüler*innen.", sLink("tlgus", "175", "Blumberg: innere Differenzierung"))
          + defs([def("Basis", "Ziele zur Förderung leistungsschwächerer Schüler*innen"), def("Erweitert", "Ziele zum Fordern leistungsstärkerer Schüler*innen")]));
      if (k === "dim") return teil("Dimensionen von Lernzielen",
          zit("Eine weitere Differenzierung von Lernzielen betrifft ihre Dimensionierung, womit ursprünglich die Unterscheidung in kognitive, affektive und psychomotorische Lernziele gemeint ist, die auf die in den 1960er Jahren im US-amerikanischen Raum entwickelten Taxonomien von Lernzielen, klassischerweise auf die Lernziel-Taxonomie von Bloom, zurückgeht.", sLink("tlgus", "170", "Blumberg: Dimensionierung von Lernzielen"))
          + defs(LZ.taxonomie.bereiche.map(b => def(b.name, `<i>${esc(b.kriterium)}</i><ol>${b.stufen.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`)))
          + `<p class="zw-info-q">Taxonomie nach Keck (2004), Tab. 2 bei Blumberg ${sLink("tlgus", LZ.taxonomie.seite, "Taxonomie von Lernzielen (Tab. 2)")}</p>`);
      if (k === "qa") return teil("Querschnittsaufgaben",
          zit("Zentrale Bildungsaufgaben, die sich als gemeinsame Aufgabe aller Fächer verstehen, werden als Querschnittsaufgaben definiert.", lpLink(qaLp[0], fach === "werken" ? "4" : "3", "Thüringer Lehrplan: Querschnittsaufgaben"))
          + defs(LZ.querschnitt.liste.map(([a, n]) => def(a, esc(n))))
          + `<p class="zw-info-q">Was das Fach dazu beiträgt: ${lpLink(qaLp[0], qaLp[1], "Thüringer Lehrplan: Beitrag des Faches zu den Querschnittsaufgaben")}</p>`);
      return "";
    };
    const chip = (id, n, an, attr, tip = "") => `<button class="zw-chip ${an ? "an" : ""}" data-${attr}="${esc(id)}" ${tip ? `data-tip="${esc(tip)}"` : ""}>${esc(n)}</button>`;
    const chips = (liste, wert, attr) => liste.map(([id, n, tip]) => chip(id, n, Array.isArray(wert) ? wert.includes(id) : wert === id, attr, tip)).join("");
    const zeile = (name, inhalt, link = "", tip = "", info = "") => `<div class="zw-ein-z"><span ${tip ? `data-tip="${esc(tip)}"` : ""}>${esc(name)}${info ? infoKnopf(info) : ""}</span><div class="zw-chips">${inhalt}</div>${link}</div>`;
    const feld = (key, ph) => `<div contenteditable="plaintext-only" class="zw-ein" data-k="${key}" data-leer="${esc(ph)}">${esc(teile[key] || "")}</div>`;
    const quelleChip = () => {
      if (!meta.quelle) return "";
      const r = C.Z.knoten[meta.quelle.id], lk = String(meta.quelle.id).startsWith("lk-") ? LZ.lernkompetenzen[meta.quelle.id.slice(3)] : null;
      const txt = r ? `${r.land === "th" ? "Lehrplan Thüringen" : r.land === "kmk" ? "KMK" : "Perspektivrahmen"} · S. ${r.k.seite}` : lk ? `Lehrplan Thüringen · Lernkompetenzen · S. ${lk.seite}` : "";
      return txt ? `<span class="zw-quelle">${IC.buch}${esc(txt)}<button data-qweg data-tip="Bezug lösen">${IC.weg}</button></span>` : "";
    };
    const thLp = LZ.thModell.lp[fach], qaLp = LZ.querschnitt.lp[fach];

    /* Operatoren je Fach */
    /* Mathe: Erläuterung aus der Thillm-Liste „Operatoren Mathematik“ beim Überfahren, nur bei wortgleichem Operator */
    const thOp = v => fach === "mathe" && LZ.mathe.thillmOps ? LZ.mathe.thillmOps.liste.find(([n]) => n.includes(v)) : null;
    const opKnopf = (v, extra = "", un = false) => { const t = !/data-tip=/.test(extra) && thOp(v);
      return `<button class="zw-op ${un ? "un" : ""}" data-op="${esc(v)}" ${extra}${t ? ` data-tip="${esc(t[1] + " (" + LZ.mathe.thillmOps.quelle + ")")}"` : ""}>${esc(v)}</button>`; };
    const unb = v => LZ.pruefung.unbeobachtbar.some(u => endetMit(v.toLowerCase(), u));
    const hh = () => [...LZ.operatoren.I, ...LZ.operatoren.II, ...LZ.operatoren.III].map(([v]) => opKnopf(v)).join("");
    /* Operatoren in Zeilen: Name links in fester Spalte, Operatoren rechts umbrechend */
    const opZeile = (kopf, unter, tip, knoepfe) => `<div class="zw-op-z"><span class="zw-op-n" ${tip ? `data-tip="${esc(tip)}"` : ""}><b>${esc(kopf)}</b>${unter ? `<small>${esc(unter)}</small>` : ""}</span><div class="zw-op-r">${knoepfe}</div></div>`;
    const abZeilen = f => `<div class="zw-op-tab">${["I", "II", "III"].map(s => { const a = LZ.ab[f].liste.find(x => x.id === s);
      return opZeile(s, f === "mathe" ? a.name : ["Wiedergeben", "Zusammenhänge herstellen", "Reflektieren"][["I", "II", "III"].indexOf(s)], a.t, LZ.operatoren[s].map(([v]) => opKnopf(v)).join("")); }).join("")}</div>`;
    const ops = () => {
      if (fach === "mathe") return `<div class="zw-op-kopf"><div class="pl-seg zw-seg zw-opmodus"><button data-opm="pk" class="${opsModus === "pk" ? "an" : ""}">Prozessbezogene Kompetenzen</button><button data-opm="ab" class="${opsModus === "ab" ? "an" : ""}">Anforderungsbereiche</button></div>${infoKnopf("ops")}</div>
        ${opsModus === "pk" ? `<div class="zw-op-tab">${LZ.mathe.pk.liste.map(k => opZeile(k.kurz, "", `${k.name} (Thüringer Lehrplan Mathematik, S. ${k.seite})`, k.verben.map(v => opKnopf(v, `data-pkz="${esc(k.name)}"`)).join(""))).join("")}</div>` : abZeilen("mathe")}`;
      if (fach === "deutsch") return `<div class="zw-op-kopf"><span class="zw-op-titel">Anforderungsbereiche</span>${infoKnopf("abd")}</div>${abZeilen("deutsch")}`;
      const weitere = `<details class="zw-weitere-ops" data-auf="weitere" ${opsAuf.weitere ? "open" : ""}><summary>Weitere Operatoren</summary><div class="zw-op-g"><span data-tip="${esc(LZ.operatoren.hinweis)}">Tun</span>${hh()}</div></details>`;
      if (fach === "schulgarten") return LZ.schulgarten.operatoren.gruppen.map(g => `<div class="zw-op-g"><span data-tip="${esc(LZ.schulgarten.operatoren.tip)} (Thüringer Lehrplan Schulgarten, S. 6–7)">${esc(g.name)}</span>${g.verben.map(([v, f]) => opKnopf(v, `data-fk="${f}"`)).join("")}</div>`).join("") + weitere;
      if (fach === "werken") return `<div class="zw-op-g"><span data-tip="Tätigkeiten der technischen Denk- und Arbeitsweisen (Thüringer Lehrplan Werken, S. ${LZ.werken.taetigkeiten.seite})">Tätigkeiten</span>${LZ.werken.taetigkeiten.liste.map(v => opKnopf(v)).join("")}</div>` + weitere;
      if (fach === "kunst") return LZ.kunst.operatoren.gruppen.map(g => `<div class="zw-op-g"><span data-tip="${esc(g.tip)} (Thüringer Lehrplan Kunsterziehung, S. ${LZ.kunst.operatoren.seite})">${esc(g.name)}</span>${g.verben.map(v => opKnopf(v)).join("")}</div>`).join("") + weitere;
      if (["musik", "englisch"].includes(fach)) return `<div class="zw-op-g"><span data-tip="${esc(LZ.operatoren.hinweis)}">Tun</span>${hh()}</div>`;
      return `<div class="zw-op-g"><span data-tip="Verben der Kompetenzfaktoren in den Beispielen bei Blumberg (S. ${LZ.blumbergVerben.seite})">Faktor</span>${LZ.blumbergVerben.liste.map(v => opKnopf(v, `data-fk="${LZ.faktoren.liste.find(f => f.verbenIntern.includes(v))?.id || ""}"`, unb(v))).join("")}</div>`
        + `<div class="zw-op-g"><span data-tip="${esc(LZ.operatoren.hinweis)}">Tun</span>${hh()}</div>`;
    };

    /* Bausteine der Seminare: im Fach passende zuerst, der Rest unter „alle“ (Zuordnung zu Fächern: eigene Sortierung, Wortlaut der Quelle) */
    const semChips = (liste, art, knopf) => { const pass = fuerFach(liste, fach), da = [...pass.filter(x => x.some(Array.isArray)), ...pass.filter(x => !x.some(Array.isArray))], rest = liste.filter(x => !pass.includes(x));
      return da.map(knopf).join("") + (rest.length ? (semAlle[art] ? rest.map(knopf).join("") : "") + `<button class="zw-chip zw-alle" data-semalle="${art}">${semAlle[art] ? "weniger" : `alle ${liste.length}`}</button>` : ""); };
    const semOps = () => `<div class="zw-op-g sem"><span data-tip="${esc(SM.erfurt.name)}: Mögliche Operatoren für Zielformulierungen">Erfurt</span>${semChips(SM.erfurt.op, "eop", ([v, t]) => opKnopf(v, `data-tip="${esc(t)}"`))}${sLink(SM.erfurt.buch, SM.erfurt.seite, SM.erfurt.name + ": Mögliche Operatoren für Zielformulierungen")}</div>
      <div class="zw-op-g sem"><span data-tip="${esc(SM.nt.name)}: mögliche Verhaltenskomponenten (Operatoren)">Nordthür.</span>${semChips(SM.nt.op, "nop", ([v]) => opKnopf(v))}${sLink(SM.nt.buch, SM.nt.seite, SM.nt.name + ": mögliche Verhaltenskomponenten (Operatoren), S. " + SM.nt.seiteOp)}</div>`;
    const opsBlock = () => !SEM() ? ops() : semOps() + (["schulgarten", "werken"].includes(fach) ? ops() : `<details class="zw-weitere-ops" data-auf="lp" ${opsAuf.lp ? "open" : ""}><summary>${fach === "sachunterricht" ? "Weitere Operatoren" : "Lehrplan und Bildungsstandards"}</summary>${ops()}</details>`);
    const kompAn = id => id === "sesoko" ? (meta.th || []).some(x => x === "selbst" || x === "sozial") : (meta.th || []).includes(id);

    /* Einordnung je Fach: wichtige Zeilen offen, der Rest unter „Weitere Einordnung“ */
    const einordnung = () => {
      /* Lernbereiche der älteren Lehrplanfassung (z. B. Deutsch 2010: fünf Lernbereiche) */
      const lbZeile = () => { const k = fach === "deutsch" ? "kb" : "lb", l = [...new Set(Object.values(C.Z.knoten).filter(r => r.land === "th" && r.fach === fach && String(r.key).includes("~") && !/Kompetenzentwicklung/.test(r.bereich || "")).map(r => String(r.bereich || "").replace(/^Lernbereich:?\s+/, "")))];
        return zeile("Lernbereich", chips(l.map(x => [x, x]), meta[k], k), ""); };
      const th = SEM() ? "" : zeile("Kompetenzmodell", chips(LZ.thModell.liste, meta.th || [], "th"), lpLink(thLp[0], thLp[1], "Thüringer Lehrplan: Lernkompetenzen"), LZ.thModell.tip);
      const dim = zeile("Dimension", chips(LZ.taxonomie.bereiche.map(b => [b.id, b.name, b.kriterium + ": " + b.stufen.join(" · ")]), meta.dim, "dim"), sLink("tlgus", LZ.taxonomie.seite, "Taxonomie von Lernzielen (Tab. 2)"), "", "dim");
      const qa = !qaLp ? "" : zeile("Querschnitt", chips(LZ.querschnitt.liste.map(([k, n]) => [k, k, n]), meta.qa || [], "qa"), lpLink(qaLp[0], qaLp[1], "Thüringer Lehrplan: Beitrag des Faches zu den Querschnittsaufgaben"), "", "qa");
      const abZ = f => zeile("Anforderungsbereich", chips(LZ.ab[f].liste.map(a => [a.id, a.id + " · " + (f === "mathe" ? a.name : ["Wiedergeben", "Zusammenhänge", "Reflektieren"][["I", "II", "III"].indexOf(a.id)]), a.t]), meta.ab, "ab"), lpLink(LZ.ab[f].lp, LZ.ab[f].seite, "KMK-Bildungsstandards"));
      const faktor = () => SEM() ? "" : zeile("Kompetenzfaktor", chips(LZ.faktoren.liste.map(f => [f.id, f.name, f.t]), meta.faktor, "faktor"), sLink("tlgus", LZ.faktoren.seite, "Kompetenzfaktoren nach Lauterbach"));
      let oben = "", mehr = "";
      if (fach === "mathe") {
        oben = (LP.alt ? lbZeile() : zeile("Leitidee", chips(LZ.mathe.leitideen.liste.map(x => [x, x]), meta.leitidee, "leitidee"), lpLink(LZ.mathe.leitideen.lp, LZ.mathe.leitideen.seite, "Thüringer Lehrplan: Leitideen (Sachkompetenz)")))
          + zeile("Prozessbezogen", chips(LZ.mathe.pk.liste.map(k => [k.name, k.kurz, k.name]), meta.pk || [], "pk"), lpLink(LZ.mathe.pk.lp, "8", "Thüringer Lehrplan: prozessbezogene mathematische Kompetenzen (S. 8–9)"))
          + abZ("mathe") + th;
        mehr = dim + qa;
      } else if (fach === "deutsch") {
        const kb = LZ.deutsch.kb;
        oben = (LP.alt ? lbZeile() : zeile("Lernbereich", kb.gruppen.map(g => `<span class="zw-chip-g">${esc(g.name)}</span>${chips(g.liste.map(x => [x, x]), meta.kb, "kb")}`).join(""), lpLink(kb.lp, kb.seite, "Thüringer Lehrplan Deutsch: prozessbezogene und domänenspezifische Lernbereiche")))
          + abZ("deutsch") + th;
        mehr = dim + qa;
      } else if (fach === "werken") {
        const d = LZ.werken.daw;
        oben = zeile("Denk- und Arbeitsweise", d.gruppen.map(g => `<span class="zw-chip-g">${esc(g.name)}</span>${chips(g.liste.map(([id, n]) => [id, n]), meta.daw, "daw")}`).join(""), lpLink(d.lp, d.seite, "Thüringer Lehrplan Werken: technische Denk- und Arbeitsweisen")) + th + dim;
        mehr = qa;
      } else if (["musik", "kunst", "englisch"].includes(fach)) {
        oben = th + dim;
        mehr = qa;
      } else {
        oben = faktor() + th;
        mehr = fach === "sachunterricht"
          ? zeile("Lernbereichsübergreifend", chips(LZ.sachunterricht.lbue.liste.map(x => [x, x]), meta.lbue, "lbue"), lpLink(LZ.sachunterricht.lbue.lp, LZ.sachunterricht.lbue.seite, "Thüringer Lehrplan HSK: lernbereichsübergreifende Kompetenzen (S. 9–10)"), LZ.sachunterricht.lbue.tip)
            + zeile("DAH (Perspektivrahmen)", chips(LZ.kompetenzbereiche.sachunterricht.knoten.map(id => C.Z.knoten[id]).filter(Boolean).map(r => [r.k.id, r.k.titel.replace("/ ", "/")]), meta.dah, "dah"), `<a class="pl-s" href="#" data-pdf="pr|sachunterricht|20" data-tip="Perspektivrahmen: perspektivenübergreifende Denk-, Arbeits- und Handlungsweisen">S. 20</a>`)
            + dim + qa
          : dim + qa;
      }
      const zahl = ["dim", "qa", "lbue", "dah"].filter(k => mehr.includes(`data-${k}=`) && (Array.isArray(meta[k]) ? meta[k].length : meta[k]) && !(k === "dim" && !meta.dimFest)).length;
      return `<section class="zw-b"><h4>Einordnung</h4>${oben}
        ${mehr ? `<details class="zw-weiter" ${weiterAuf ? "open" : ""}><summary>Weitere Einordnung${zahl ? ` <i>${zahl}</i>` : ""}</summary>${mehr}</details>` : ""}
        ${meta.faktor && MITFAKTOR(fach) && !SEM() ? `<div class="zw-bsp"><i>Beispiel bei Blumberg:</i> ${esc(LZ.faktoren.liste.find(f => f.id === meta.faktor).bsp)}</div>` : ""}
      </section>`;
    };

    const lehrplanHtml = () => {
      if (!LP.gruppen.length) return "";
      const badge = a => a === "th" ? "TH" : a === "kmk" ? "KMK" : a === "pr" ? "PR" : "TH";
      return `<section class="zw-b"><h4>Aus dem Lehrplan${o.klasse ? ` <small>Klasse ${esc(o.klasse)}</small>` : ""}${LP.fassungen.length ? `<span class="pl-seg zw-seg zw-rechts">${LP.fassungen.map(([k, n]) => `<button data-lpf="${k}" class="${(LP.alt ? "alt" : "neu") === k ? "an" : ""}">${esc(n)}</button>`).join("")}</span>` : ""}</h4><div class="zw-lp">${LP.gruppen.map((g, gi) => `<details ${g.art === "lk" ? 'class="lk"' : ""}><summary><i>${badge(g.art)}</i>${esc(g.titel)}<small>S. ${esc(g.seite)}</small></summary>
        ${g.bloecke.map((b, bi) => `<div class="zw-lp-b ${b.passt ? "" : "anders"}">${b.t ? `<div class="zw-lp-t">${esc(b.t)}</div>` : ""}
          ${b.ziele.map((x, j) => `<button class="zw-lp-e ${x.unter ? "unter" : ""}" data-lp="${gi}|${bi}|${j}">${esc(x.t)}${x.fak ? ` <em class="zw-tag" data-tip="fakultativ">fak.</em>` : ""}${(x.qa || []).map(q => ` <em class="zw-tag">${esc(q)}</em>`).join("")}</button>`).join("")}</div>`).join("")}</details>`).join("")}</div></section>`;
    };

    const pr = () => pruefen(satz(teile), fach, { art: o.art, meta: { ...meta, teile } });
    const pruefHtml = c => c.map(x => `<span class="zw-p ${x.ok ? "ok" : ""} ${x.opt ? "opt" : ""}" data-tip="${esc(x.tip)}">${x.ok ? "✓" : x.opt ? "○" : "!"} ${esc(x.name)}</span>`).join("")
      + (SEM() ? sLink(SM.komponenten.buch, SM.komponenten.seite, SM.komponenten.tip) : sLink("tlgus", MITFAKTOR(fach) ? "177" : "176", MITFAKTOR(fach) ? "Blumberg: Lernzielformulierung im Sachunterricht" : "Mager: Tätigkeit, Bedingungen, Beurteilungsmaßstab"));
    const zeichne = () => {
      const c = pr(), sem = SEM();
      const PZ = sem ? SM.platz[fach] || {} : {}; // Platzhalter: wörtliche Teile aus den Seminar-Beispielen
      const lpBed = LP.bed.filter(x => passtStufe(x.stufe, o.klasse));
      const modusSeg = `<span class="pl-seg zw-seg zw-rechts">${["sem", "uni"].map(k => `<button data-modus="${k}" class="${modus() === k ? "an" : ""}" data-tip="${esc(SM.modus[k].tip)}">${esc(SM.modus[k].name)}</button>`).join("")}</span>`;
      const subjJetzt = ohneKl(teile.subj), jgAn = (norm(teile.subj).match(KL_ZUSATZ) || [])[1] || "";
      /* Jahrgang des Ziels (nur bei gemischter Klasse): hängt „der Klasse 1“ an den Satzanfang */
      const jgL = teile.form === "s" ? [] : (window.PlanKlassen?.stufenVon(o.klasse) || []), jgChips = jgL.length > 1 ? `<div class="zw-chips klein zw-jg"><button class="zw-chip ${jgAn ? "" : "an"}" data-jg="">alle</button>${jgL.map(n => `<button class="zw-chip ${jgAn === String(n) ? "an" : ""}" data-jg="${n}">Kl. ${n}</button>`).join("")}</div>` : "";
      const wer = sem
        ? `<section class="zw-b"><h4>${haupt ? "Form" : "Wer"}${modusSeg}</h4><div class="zw-chips">${haupt ? `<button class="zw-chip ${teile.form === "s" ? "an" : ""}" data-form="s">Stichpunkt</button>` : ""}${SM.subj.liste.map(x => `<button class="zw-chip ${teile.form !== "s" && subjJetzt === x ? "an" : ""}" data-subj="${esc(x)}">${esc(x)} ${EINZAHL(x) ? "kann" : "können"}</button>`).join("")}</div>${jgChips}</section>`
        : `<section class="zw-b"><h4>Wer${modusSeg}</h4><div class="zw-wer"><div class="zw-chips">${chips(LZ.satzanfang.map(x => [x.replace(/ können$/, ""), x.replace(/ können$/, "")]), subjJetzt, "subj")}</div>${jgChips}
          <div class="pl-seg zw-seg zw-form">${["k", "i"].map(k => `<button data-form="${k}" class="${(teile.form || "k") === k ? "an" : ""}" data-tip="${esc(LZ.satzform[k].tip)}">${esc(LZ.satzform[k].name)}</button>`).join("")}</div></div></section>`;
      const ntLink = n => sLink(SM.nt.buch, SM.nt.seite, `${SM.nt.name}: mögliche ${n}`);
      const plusKnopf = (k, b) => `<button class="zw-chip" data-plus="${k}" data-wert="${esc(b)}">${esc(b)}</button>`;
      const bedQual = sem
        ? `<div class="zw-zwei">
          <section class="zw-b"><h4>Bedingung <small>womit? wodurch?</small>${ntLink("Bedingungskomponenten")}</h4>${feld("bed", PZ.bed || "")}
            <div class="zw-chips klein">${lpBed.map(x => plusKnopf("bed", x.t)).join("")}${semChips(SM.nt.bed, "bed", ([b]) => plusKnopf("bed", b))}</div></section>
          <section class="zw-b"><h4>Qualität <small>wie?</small>${ntLink("Qualitätskomponenten")}</h4>${feld("mass", PZ.mass || "")}
            <div class="zw-chips klein">${semChips(SM.nt.qual, "qual", ([b]) => plusKnopf("mass", b))}</div></section>
        </div>` : null;
      const indemBsp = sem ? (SM.indem.bsp[fach] ? "z. B. " + SM.indem.bsp[fach] : "") : "z. B. die Tiere den Formen zuordnen und ihre Wahl begründen";
      const kompetenz = sem && !haupt ? `<section class="zw-b"><h4>Kompetenz${sLink(SM.kompetenz.buch, SM.kompetenz.seite, SM.kompetenz.tip)}</h4><div class="zw-chips">${SM.kompetenz.liste.map(([id, k, n]) => `<button class="zw-chip ${kompAn(id) ? "an" : ""}" data-komp="${id}" data-tip="${esc(n)}">${esc(k)}</button>`).join("")}</div></section>` : "";
      const fw = fach === "mathe" ? LP.fw.filter(x => passtStufe(x.stufe, o.klasse)) : [];
      const was = `<section class="zw-b"><h4>Was <small>Inhalt</small></h4>${feld("inhalt", PZ.inhalt || (fach === "mathe" ? "z. B. Einmaleinsaufgaben" : "z. B. drei Überwinterungsformen"))}${norm(teile.nach) ? `<div class="zw-nach"><span>nach dem Operator</span>${feld("nach", ", warum …")}</div>` : ""}
          ${fw.length ? `<div class="zw-fw"><span data-tip="${esc(LZ.mathe.fachwortschatz.tip)}">Fachwortschatz</span>${fw.map(x => `<button class="zw-chip" data-fw="${esc(x.t)}">${esc(x.t)}</button>`).join("")}</div>` : ""}</section>`;
      const tun = `<section class="zw-b"><h4>Tun <small>Operator</small></h4>${feld("op", PZ.op || (fach === "schulgarten" ? "z. B. Freude empfinden" : "z. B. unterscheiden"))}<div class="zw-ops">${sem && haupt ? "" : opsBlock()}</div></section>`;
      const indem = `<section class="zw-b"><h4>Woran man es sieht <small>, ${esc(indemKopf(teile))}…</small>${sem ? sLink(SM.indem.buch, SM.indem.seite, "Beispiel einer Zielformulierung mit „indem“ (Startseminar Deutsch)") : MITFAKTOR(fach) ? sLink("tlgus", "178", "„indem“ als Formulierungshilfe") : ""}</h4>${feld("indem", indemBsp)}</section>`;
      const diff = `<section class="zw-b"><h4>Differenzierung${infoKnopf("diff")}${sLink("tlgus", "175", "zielgleich/zieldifferent")}</h4>
          <div class="pl-seg zw-seg"><button data-diff="0" class="${meta.diff.an ? "" : "an"}">zielgleich</button><button data-diff="1" class="${meta.diff.an ? "an" : ""}">zieldifferent</button></div>
          ${meta.diff.an ? `<div class="zw-diff"><span>Basis</span><div contenteditable="plaintext-only" class="zw-ein" data-d="basis" data-leer="${esc(platzhalter(fach))}">${esc(meta.diff.basis || "")}</div>
            <span>Erweitert</span><div contenteditable="plaintext-only" class="zw-ein" data-d="erw" data-leer="${esc(platzhalter(fach))}">${esc(meta.diff.erw || "")}</div></div>` : ""}
        </section>`;
      const kopf = `<div class="zw-satz">${vorschau(teile)}</div>
        <div class="zw-pruef">${pruefHtml(c)}</div>
        ${quelleChip()}`;
      /* Studienseminar, Hauptziel: Hauptanliegen mit Lehrplanbezug – Lehrplan direkt oben, ohne Bedingung/Qualität/indem */
      rumpf.innerHTML = sem && haupt ? `${kopf}${wer}${lehrplanHtml()}${was}${tun}${einordnung()}`
        : `${kopf}${wer}${was}${tun}${indem}
        ${bedQual || `<div class="zw-zwei">
          <section class="zw-b"><h4>Bedingung <small>Mager</small></h4>${feld("bed", fach === "mathe" ? "z. B. im Zahlenraum bis 100" : "z. B. mithilfe von Bildkarten")}
            <div class="zw-chips klein">${[...lpBed.map(x => x.t), "mithilfe von", "anhand", "in Partnerarbeit", "ohne Hilfe", "nach Anleitung"].map(b => plusKnopf("bed", b)).join("")}</div></section>
          <section class="zw-b"><h4>Maßstab <small>Mager</small></h4>${feld("mass", "z. B. mindestens drei")}
            <div class="zw-chips klein">${["mindestens", "fehlerfrei", "vollständig", "selbstständig", "in eigenen Worten"].map(b => plusKnopf("mass", b)).join("")}</div></section>
        </div>`}
        ${kompetenz}${einordnung()}${diff}${lehrplanHtml()}`;
    };
    const vorschau = t => {
      const s = satz(t), leer = k => `<span class="t-${k} leer">${{ inhalt: "Inhalt", op: "Operator" }[k]}</span>`;
      if (t.form === "s" && !norm(t.inhalt) && !norm(t.op)) return `${leer("inhalt")} ${leer("op")}`;
      if (!norm(t.inhalt) && !norm(t.op)) return t.form === "i" ? `${esc(norm(t.subj).replace(/\s+können$/i, "") || "Die Kinder")} ${leer("op")} ${leer("inhalt")}.` : `${esc(s.replace(/\.$/, ""))} ${leer("inhalt")} ${leer("op")}.`;
      /* Teile im fertigen Satz einfärben: Bedingung, Maßstab, Inhalt, Operatorwörter, Nachsatz, „indem“ */
      let h = esc(s);
      const mark = (txt, k, hinten) => { const x = esc(norm(txt)); if (!x) return; const i = hinten ? h.lastIndexOf(x) : h.indexOf(x); if (i >= 0) h = h.slice(0, i) + `<span class="t-${k}">${x}</span>` + h.slice(i + x.length); };
      mark(t.indem ? indemKopf(t) + norm(t.indem).replace(/[.]$/, "") : "", "indem");
      mark(t.bed, "bed"); mark(t.mass, "mass");
      mark(norm(t.inhalt).replace(/^sich\s+/i, ""), "inhalt"); mark(norm(t.nach).replace(/^,\s*/, ""), "inhalt");
      if (t.form === "i" && satzIndikativ(t)) { const oz = opZerlegen(t.op); const f = oz.verben.map(finit); mark(f.map(x => x.fin).join(` ${oz.konj} `), "op"); mark(oz.obj, "op"); if (f.length === 1 && f[0].teil) { const tl = esc(f[0].teil) + "."; if (h.endsWith(tl)) h = h.slice(0, -tl.length) + `<span class="t-op">${esc(f[0].teil)}</span>.`; } }
      else mark(t.op, "op", true);
      if (t.form === "s") { if (!norm(t.inhalt)) h = leer("inhalt") + " " + h; if (!norm(t.op)) h += " " + leer("op"); return h; }
      if (!norm(t.inhalt)) h = h.replace(/(können|kann|kinder|schüler)(\s)/i, `$1$2${leer("inhalt")} `);
      if (!norm(t.op)) h = h.replace(/\.$/, ` ${leer("op")}.`);
      return h;
    };
    /* Beispiele der Seminare (wörtlich, nur zum Ansehen) */
    const beispiele = knopf => {
      const B = SM.beispiele[fach]; if (!B) return;
      const altP = document.querySelector(".zw-bsp"); if (altP) { altP.remove(); knopf.classList.remove("an"); return; }
      knopf.classList.add("an");
      const p = document.createElement("div"); p.className = "zw-bsp";
      p.innerHTML = B.map(b => `<section><h5>${esc(b.titel)}${b.lb ? `<small>${esc(b.lb)}</small>` : ""}${sLink(b.buch, b.seite, b.q)}</h5>
        ${b.hz.map(h => `<p class="hz">${esc(h)}</p>`).join("")}${b.zusatz ? `<p class="zs">${esc(b.zusatz)}</p>` : ""}${b.tz.map(t => `<p>${esc(t)}</p>`).join("")}</section>`).join("");
      $(".zw-kopf", el).after(p);
    };
    const vorschauNeu = () => { $(".zw-satz", el).innerHTML = vorschau(teile); $(".zw-pruef", el).innerHTML = pruefHtml(pr()); };
    zeichne();
    const zu = () => { if (modus() !== modusStart) o.beiModus?.(); el.classList.remove("auf"); setTimeout(() => el.remove(), 180); document.removeEventListener("keydown", taste, true); };
    const taste = e => { if (e.key === "Escape" && !document.querySelector(".pdl-pop")) { e.stopPropagation(); if (infoPop) infoZu(); else zu(); } };
    document.addEventListener("keydown", taste, true);
    el.addEventListener("toggle", e => { if (e.target.matches?.(".zw-weiter")) weiterAuf = e.target.open; if (e.target.matches?.(".zw-weitere-ops[data-auf]")) opsAuf[e.target.dataset.auf] = e.target.open; }, true);
    /* „?“-Erklärungen: kleines Fenster unter dem Knopf, schließt bei Klick daneben, Esc oder Scrollen */
    let infoPop = null;
    const infoZu = () => { infoPop?.remove(); infoPop = null; $$(".zw-info.an", el).forEach(b => b.classList.remove("an")); };
    el.addEventListener("click", e => {
      const k = e.target.closest("[data-info]");
      if (!k) { if (infoPop && !e.target.closest(".zw-info-pop")) infoZu(); return; }
      e.preventDefault(); e.stopPropagation();
      const war = infoPop?.dataset.k === k.dataset.info; infoZu(); if (war) return;
      infoPop = document.createElement("div"); infoPop.className = "zw-info-pop"; infoPop.dataset.k = k.dataset.info;
      infoPop.innerHTML = infoHtml(k.dataset.info); el.append(infoPop); k.classList.add("an"); infoPop._k = k;
      infoLage();
    }, true);
    /* unter dem Knopf, sonst darüber – nie über dem Knopf selbst; folgt beim Scrollen */
    const infoLage = () => {
      if (!infoPop) return; const k = infoPop._k;
      if (!k.isConnected) { infoZu(); return; }
      const feldR = $(".zw-feld", el).getBoundingClientRect(), r = k.getBoundingClientRect(), w = Math.min(540, feldR.width - 24);
      if (r.bottom < feldR.top || r.top > innerHeight) { infoZu(); return; }
      infoPop.style.width = w + "px"; infoPop.style.maxHeight = "none";
      infoPop.style.left = Math.max(feldR.left + 12, Math.min(r.left - 14, feldR.right - 12 - w)) + "px";
      const h = infoPop.scrollHeight, unten = innerHeight - r.bottom - 16, oben = r.top - 16, nachUnten = unten >= Math.min(h, 280) || unten >= oben;
      const max = Math.min(h, nachUnten ? unten : oben, 560);
      infoPop.style.maxHeight = max + "px";
      infoPop.style.top = (nachUnten ? r.bottom + 8 : r.top - 8 - max) + "px";
    };
    rumpf.addEventListener("scroll", infoLage, { passive: true });
    el.addEventListener("input", e => {
      const k = e.target.closest("[data-k]"); if (k) { teile[k.dataset.k] = k.innerText.trim(); if (k.dataset.k === "op" && !meta.dimFest) Object.assign(meta, einordnen(teile.op, fach)); vorschauNeu(); return; }
      const d = e.target.closest("[data-d]"); if (d) meta.diff[d.dataset.d] = d.innerText.trim();
    });
    const umschalten = (feldName, wert) => { const l = meta[feldName] || []; meta[feldName] = l.includes(wert) ? l.filter(x => x !== wert) : [...l, wert]; };
    el.addEventListener("click", e => {
      const z = e.target.closest("[data-bsp],[data-subj],[data-jg],[data-form],[data-modus],[data-komp],[data-semalle],[data-lpf],[data-lb],[data-op],[data-opm],[data-plus],[data-fw],[data-dim],[data-ab],[data-kb],[data-pk],[data-leitidee],[data-faktor],[data-dah],[data-lbue],[data-daw],[data-th],[data-qa],[data-diff],[data-lp],[data-qweg],[data-zu],[data-ok],.zw-x,.zw-grund");
      if (!z) return;
      const d = z.dataset;
      if (z.matches(".zw-x,.zw-grund,[data-zu]")) { zu(); return; }
      if ("bsp" in d) { beispiele(z); return; }
      if ("ok" in d) {
        const s = norm(teile.inhalt) || norm(teile.op) || norm(teile.nach) ? satz(teile) : ""; meta.teile = { ...teile };
        try {
          if (SEM()) { if (teile.form !== "s" && SM.subj.liste.includes(ohneKl(teile.subj))) { const f = JSON.parse(localStorage.getItem("gsp.planung.subjSem") || "{}"); f[fach] = ohneKl(teile.subj); localStorage.setItem("gsp.planung.subjSem", JSON.stringify(f)); } }
          else { localStorage.setItem("gsp.planung.subj", JSON.stringify(ohneKl(teile.subj))); const f = JSON.parse(localStorage.getItem("gsp.planung.form") || "{}"); f[fach] = teile.form; localStorage.setItem("gsp.planung.form", JSON.stringify(f)); }
        } catch { }
        o.speichern(s, meta); zu(); return;
      }
      if (d.subj) { teile.subj = d.subj + (norm(teile.subj).match(KL_ZUSATZ) || [""])[0]; if (SEM()) teile.form = "k"; }
      else if ("jg" in d) teile.subj = ohneKl(teile.subj) + (d.jg ? " der Klasse " + d.jg : "");
      else if (d.form) { teile.form = d.form; if (d.form !== "s" && !norm(teile.subj)) teile.subj = semSubj(); }
      else if (d.modus) {
        lsSetz("gsp.planung.zielmodus", d.modus); const bk = $("[data-bsp]", el); if (bk) { bk.hidden = d.modus !== "sem"; if (bk.hidden) { document.querySelector(".zw-bsp")?.remove(); bk.classList.remove("an"); } }
        if (d.modus === "sem") { if (teile.form === "i") teile.form = "k"; if (!SM.subj.liste.includes(ohneKl(teile.subj))) teile.subj = semSubj() + (norm(teile.subj).match(KL_ZUSATZ) || [""])[0]; }
        else { if (teile.form === "s") teile.form = "k"; if (EINZAHL(teile.subj) || !norm(teile.subj)) teile.subj = "Die Kinder" + (norm(teile.subj).match(KL_ZUSATZ) || [""])[0]; }
      }
      else if (d.komp) { const l = new Set(meta.th || []); const ids = d.komp === "sesoko" ? ["selbst", "sozial"] : [d.komp]; const an = ids.some(x => l.has(x)); ids.forEach(x => an ? l.delete(x) : l.add(x)); meta.th = [...l]; }
      else if (d.semalle) semAlle[d.semalle] = !semAlle[d.semalle];
      else if (d.lpf) { lsSetz("gsp.planung.lpfassung", d.lpf); LP = lehrplan(o.td, C, fach, o.klasse); }
      else if (d.lb) meta.lb = meta.lb === d.lb ? "" : d.lb;
      else if (d.opm) opsModus = d.opm;
      else if (d.op) {
        teile.op = d.op; Object.assign(meta, einordnen(d.op, fach));
        if (d.pkz) meta.pk = [d.pkz];
        if (d.fk) meta.faktor = d.fk;
      }
      else if (d.plus) { const feldK = d.plus; teile[feldK] = norm((teile[feldK] ? teile[feldK] + " " : "") + d.wert); }
      else if (d.fw) { teile.inhalt = norm((teile.inhalt ? teile.inhalt + " " : "") + d.fw.replace(/\s*…\s*$/, "")); }
      else if (d.dim) { meta.dim = meta.dim === d.dim ? "" : d.dim; meta.dimFest = true; }
      else if (d.ab) meta.ab = meta.ab === d.ab ? "" : d.ab;
      else if (d.kb) meta.kb = meta.kb === d.kb ? "" : d.kb;
      else if (d.pk) umschalten("pk", d.pk);
      else if (d.leitidee) meta.leitidee = meta.leitidee === d.leitidee ? "" : d.leitidee;
      else if (d.faktor) meta.faktor = meta.faktor === d.faktor ? "" : d.faktor;
      else if (d.dah) meta.dah = meta.dah === d.dah ? "" : d.dah;
      else if (d.lbue) meta.lbue = meta.lbue === d.lbue ? "" : d.lbue;
      else if (d.daw) meta.daw = meta.daw === d.daw ? "" : d.daw;
      else if (d.th) umschalten("th", d.th);
      else if (d.qa) umschalten("qa", d.qa);
      else if (d.diff) meta.diff.an = d.diff === "1";
      else if ("qweg" in d) delete meta.quelle;
      else if (d.lp) {
        const [gi, bi, j] = d.lp.split("|").map(Number), g = LP.gruppen[gi], b = g.bloecke[bi], x = b.ziele[j];
        const zt = zerlegen("Die Kinder können " + x.t);
        Object.assign(teile, { inhalt: zt.inhalt, op: zt.op, nach: zt.nach, bed: teile.bed, mass: teile.mass });
        lpUebernehmen(g, b, x);
      }
      else return;
      const scroll = rumpf.scrollTop; zeichne(); rumpf.scrollTop = scroll;
      if (d.plus || d.fw) { const f = $(`[data-k="${d.plus || "inhalt"}"]`, el); f?.focus(); const r = document.createRange(); r.selectNodeContents(f); r.collapse(false); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    });
    if (!o.text) setTimeout(() => $('[data-k="inhalt"]', el)?.focus(), 200);
  }

  /* ---------- Studienseminar: Platzhalter, Kürzel, Lernbereich ---------- */
  const platzhalter = fach => { if (!LZ || !SEM()) return "Die Kinder können …"; let s2 = LZ.seminar.subj.fach[FACH(fach)]; try { s2 = JSON.parse(localStorage.getItem("gsp.planung.subjSem") || "{}")[FACH(fach)] || s2; } catch { } return `${s2} ${EINZAHL(s2) ? "kann" : "können"} …`; };
  const kuerzel = meta => { const th = new Set(meta?.th || []), k = []; if (th.has("sach")) k.push("SaKo"); if (th.has("methode")) k.push("MeKo"); if (th.has("selbst") || th.has("sozial")) k.push("SeSoKo"); return k.join(", "); };
  /* Lernbereich bzw. Leitidee eines Ziels mit Lehrplanseite; „zitat“: Wortlaut des Lehrplans steht noch im Ziel */
  function bereich(meta, text, fach) {
    const C = L().C, f = FACH(fach), r = meta?.quelle ? C?.Z.knoten[meta.quelle.id] : null;
    const name = f === "mathe" ? (meta?.lb || (meta?.leitidee ? "Leitidee " + meta.leitidee : "")) : f === "deutsch" ? (meta?.kb || "") : (meta?.lb || (r && r.land === "th" ? String(r.bereich || "") : ""));
    const zitat = !!meta?.quelle?.t && norm(text).toLowerCase().includes(norm(meta.quelle.t).toLowerCase());
    return { name, seite: r && r.land === "th" ? r.k.seite : "", lp: r && r.land === "th" ? `${r.land}|${r.key}` : "", zitat };
  }

  /* ---------- Kurzform der Einordnung für Exporte ---------- */
  const thName = th => {
    if (!th?.length) return "";
    const s = new Set(th), out = [];
    if (s.has("sach") && s.has("methode")) out.push("Sach- und Methodenkompetenz"); else { if (s.has("sach")) out.push("Sachkompetenz"); if (s.has("methode")) out.push("Methodenkompetenz"); }
    if (s.has("selbst") && s.has("sozial")) out.push("Selbst- und Sozialkompetenz"); else { if (s.has("selbst")) out.push("Selbstkompetenz"); if (s.has("sozial")) out.push("Sozialkompetenz"); }
    return out.join(", ");
  };
  function etikett(meta, fach) {
    if (!LZ || !meta) return "";
    const f = FACH(fach), t = [];
    if (f === "mathe") { if (meta.ab) t.push("AB " + meta.ab); if (meta.leitidee) t.push("Leitidee " + meta.leitidee); const pk = meta.pk || (meta.kb ? [meta.kb] : []); if (pk.length) t.push(pk.join(", ")); }
    else if (f === "deutsch") { if (meta.ab) t.push("AB " + meta.ab); if (meta.kb) t.push(meta.kb); }
    else if (f === "werken") { const d = LZ.werken.daw.gruppen.flatMap(g => g.liste).find(([id]) => id === meta.daw); if (d) t.push(d[1]); }
    else { const fk = LZ.faktoren.liste.find(x => x.id === meta.faktor); if (fk) t.push(fk.name); }
    const th = thName(meta.th); if (th) t.push(th);
    if (meta.qa?.length) t.push(meta.qa.join(", "));
    return t.join(" · ");
  }

  /* ---------- Abdeckung: welche Kompetenzbereiche die Ziele zusammen ansprechen (Blumberg S. 173: nicht immer alle) ---------- */
  function abdeckung(ziele, fach, x = {}) {
    if (!LZ) return "";
    const f = FACH(fach), { esc } = L();
    if (SEM()) {
      /* Studienseminar: SaKo-Pflicht bei den Teilzielen; Mathe: i. d. R. zwei allgemeine mathematische Kompetenzen; Deutsch: beide Lernbereiche auf Teilzielebene */
      const SM = LZ.seminar, tz = ziele.slice(x.haupt ?? 1).filter(z => norm(z.text)), out = [];
      const p = (ok, opt, name, tip) => `<span class="zw-p ${ok ? "ok" : ""} ${opt ? "opt" : ""}" data-tip="${esc(tip)}">${ok ? "✓" : opt ? "○" : "!"} ${esc(name)}</span>`;
      if (tz.length) out.push(p(tz.some(z => (z.meta?.th || []).includes("sach")), false, "SaKo", SM.kompetenz.tip));
      if (f === "mathe" && x.amk) out.push(p(x.amk.length >= 2, true, `${Math.min(x.amk.length, 2)} von 2 Kompetenzen`, SM.mathe.amk.tip));
      if (f === "deutsch" && x.lb?.filter(Boolean).length === 2 && tz.length) out.push(p(x.lb.every(b => tz.some(z => z.meta?.kb === b)), false, "beide Lernbereiche in Teilzielen", SM.deutsch.hz.tz));
      return out.length ? `<div class="zw-abd sem">${out.join("")}</div>` : "";
    }
    const da = ziele.filter(z => norm(z.text));
    if (!da.length) return "";
    const metas = da.map(z => { const m = { ...(z.meta || {}) }; if (!m.faktor && !m.pk && !m.kb && !m.daw) Object.assign(m, Object.fromEntries(Object.entries(einordnen(zerlegen(z.text).op, f)).filter(([k]) => !(k in m)))); return m; });
    let gruppe = [], tip = "";
    if (MITFAKTOR(f)) { gruppe = LZ.faktoren.liste.map(x => [x.name, metas.some(m => m.faktor === x.id)]); tip = `Kompetenzfaktoren nach Lauterbach – ${LZ.abdeckung.faktorTip} (Blumberg, S. ${LZ.abdeckung.faktorSeite})`; }
    else if (f === "mathe") { gruppe = LZ.mathe.pk.liste.map(k => [k.kurz, metas.some(m => (m.pk || (m.kb ? [m.kb] : [])).includes(k.name))]); tip = "Prozessbezogene mathematische Kompetenzen (Thüringer Lehrplan)"; }
    else if (f === "deutsch") { const kurz = { "Sich mit Texten und anderen Medien auseinandersetzen": "Texte und Medien", "Sprache und Sprachgebrauch untersuchen": "Sprache untersuchen" }; gruppe = LZ.deutsch.kb.gruppen.flatMap(g => g.liste).map(x => [kurz[x] || x, metas.some(m => m.kb === x)]); tip = "Lernbereiche (Thüringer Lehrplan Deutsch)"; }
    else if (f === "werken") { gruppe = LZ.werken.daw.gruppen[0].liste.map(([id, n]) => [n.split(" ")[0].replace(/,$/, ""), metas.some(m => m.daw === id || m.daw === id + "T")]); tip = "Technische Denk- und Arbeitsweisen (Thüringer Lehrplan Werken)"; }
    const th = LZ.thModell.liste.map(([id, n], i, l) => [i < l.length - 1 ? n.replace("kompetenz", "-") : n, metas.some(m => (m.th || []).includes(id))]);
    const pills = l => l.map(([n, an]) => `<i class="${an ? "an" : ""}">${esc(n)}</i>`).join("");
    /* Studienseminar Erfurt: „eine SaKo muss zwingend enthalten sein“ – nur bei dieser Gliederung als Hinweis */
    let seminar = false; try { seminar = (JSON.parse(localStorage.getItem("gsp.planung.entwurf"))?.vorlage || "th") === "th"; } catch { seminar = true; }
    const ohneSach = seminar && metas.some(m => (m.th || []).length) && !metas.some(m => (m.th || []).includes("sach"));
    const thHtml = th.map(([n, an], i) => `<i class="${an ? "an" : ""}${i === 0 && ohneSach ? " fehlt" : ""}">${esc(n)}</i>`).join("");
    return `<div class="zw-abd">${gruppe.length ? `<span class="zw-abd-g" data-tip="${esc(tip)}">${pills(gruppe)}</span>` : ""}<span class="zw-abd-g" data-tip="${esc(ohneSach ? "Studienseminar: Eine Sachkompetenz muss bei den Teilzielen enthalten sein" : LZ.thModell.tip)}">${thHtml}</span>${ohneSach ? L().sLink("ref-ma-hinweise-unterrichtsplanung", "4", "Hinweise zur Unterrichtsplanung: eine SaKo muss zwingend enthalten sein") : ""}</div>`;
  }

  window.ZielWerkstatt = { laden, oeffnen, pruefen, ring, kernOk, zerlegen, satz, etikett, abdeckung, thName, sem: SEM, platzhalter, kuerzel, bereich, get LZ() { return LZ; } };
})();
