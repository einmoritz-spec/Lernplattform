/* Duden „150 Rechenübungen – Regeln und Aufgaben zum Üben, 2. bis 4. Klasse“ (2. akt. Aufl. 2011): fertige Arbeitsblätter
   aus echten Bausteinen. Jede Buchseite = ein Blatt: Merkkasten (Baustein mregel) + die Übungen der Seite.
   Sie stehen in Mathe in der Sammlung „Arbeitsblätter“ des passenden Bereichs (Chips = Unterkapitel des Buchs),
   Klasse wie im Inhaltsverzeichnis des Buchs. Das Buch ist im Baustein-Verzeichnis standardmäßig ausgeblendet.
   AB.dreBlatt({ s (Buchseite), ue (Übungsnummern), titel, kl, bereich, gruppe, thema, regel, aufgaben: [{ name, typ, d }] })
   Zahlen und Aufgaben wie im Buch; Lösungen rechnen die Bausteine selbst bzw. stehen in den Daten (mit dem Lösungsteil
   des Buchs S. 140–159 abgeglichen). Abweichungen vom Buch: plan/DRE_OFFEN.md. */
(() => {
"use strict";
window.AB = window.AB || {};
const QU = "Quelle: Duden – 150 Rechenübungen, 2. bis 4. Klasse";
AB.DRE = AB.DRE || [];
AB.DRE_QUELLE = QU;
AB.dreBlatt = def => {
  def.nr = "dre-" + def.s; def.q = "dre"; def.fach = "mathe"; def.klasse = def.kl;
  def.aufgaben = def.aufgaben.filter(Boolean);
  if (def.regel) {
    const id = AB.mregel("dre-" + def.s, { titel: def.titel, ...def.regel, bereich: def.bereich, gruppe: def.gruppe, kl: def.kl, q: "dre", s: def.s });
    def.aufgaben.unshift({ name: "Merkkasten", typ: "mregel", d: { r: id } });
  }
  for (const a of def.aufgaben) a.d = { ...(a.d || {}), herkunft: QU + ", S. " + def.s };
  AB.DRE.push(def);
};

/* ---------- Hilfen für die Aufgaben ---------- */
const D = AB.DREH = {};
/* Rechenpäckchen mit eigenen Aufgaben: „765 + 229“ (Ergebnis rechnet der Baustein), „30{3} + 309 = 612“ (Lücke mit Lösung) */
D.p = (name, anw, zeilen, o = {}) => ({ name, typ: "paeckchen", d: { anw, aufbau: "zufall", art: "plus20", eigenAn: true, eigene: zeilen.join("\n"), n: zeilen.length, sp: o.sp ?? (zeilen.length > 5 ? 2 : 1), form: o.form || "linie", reihe: 0 } });
/* schriftlich: Aufgaben als Zahlenlisten; Kommazahlen als Text („2,48“) – k Nachkommastellen, e Einheit */
D.s = (name, anw, op, aufgaben, o = {}) => {
  const items = aufgaben.map(a0 => {
    const a = Array.isArray(a0) ? a0 : a0.z, zs = a.map(String);
    /* Plus/Minus: alle Zahlen mit gleich vielen Nachkommastellen; Mal/Geteilt: nur die erste Zahl hat ein Komma */
    const mitK = op === "+" || op === "−" ? zs : zs.slice(0, 1);
    const k = Math.max(0, ...mitK.map(z => (z.split(",")[1] || "").length));
    const it = { zs: zs.map((z, i) => i && !(op === "+" || op === "−") ? +z.replace(/\s/g, "") : +((z.split(",")[0] || "0").replace(/\s/g, "") + (z.split(",")[1] || "").padEnd(k, "0"))) };
    if (k) it.k = k;
    if (a0.e || o.e) it.e = a0.e || o.e;
    return it;
  });
  return { name, typ: "schriftlich", d: { anw, aufbau: "zufall", op, n: items.length, items, stellen: 5, summanden: 2, plusZ: o.plusZ ?? 0, buch: true } };
};
/* Tabelle: Zellen mit [Lösung]; erste Zeile Kopf */
D.t = (name, anw, zellen, o = {}) => ({ name, typ: "tabelle", d: { anw, zellen, zl: zellen.length, sp: zellen[0].length, kopf: o.kopf ?? true, kopfSp: !!o.kopfSp, zh: o.zh ?? 9, align: "mitte", breiten: o.breiten || "gleich", linien: "alle", farbe: o.farbe || "blau", senk: "mitte" } });
/* Aufgabe mit Schreibzeilen und Lösung */
D.a = (name, anw, loesung, z = 2) => ({ name, typ: "aufgabe", d: { anw, loesung, z, niveau: 0, lin: "" } });
/* Ankreuzen (Ja/Nein …): Zeilen „Frage|richtig|falsch|…“ (erste Antwort richtig, Reihenfolge wie angegeben über „+“) */
D.x = (name, anw, text, o = {}) => ({ name, typ: "auswahl", d: { anw, text, nebeneinander: o.neben ?? true } });
D.v = (name, anw, paare) => ({ name, typ: "zuordnen", d: { anw, text: paare.map(([a, b]) => a + " = " + b).join("\n"), reihe: [] } });
/* Textaufgabe mit Rechenweg und Antwort (Lösung): eigene Daten in AB.DRE_TEXT */
AB.DRE_TEXT = AB.DRE_TEXT || [];
AB.DRE_RECHNUNG = AB.DRE_RECHNUNG || {};
D.ta = (id, kap, titel, text, antwort, rechnung = [], o = {}) => {
  AB.DRE_TEXT.push([id, kap, titel, text, o.feld || "karo", o.hoehe || 30, antwort, "", 0]);
  if (rechnung.length) AB.DRE_RECHNUNG[id] = rechnung;
  return { name: titel, typ: "textaufgabe", d: { aufgabe: id, rechnen: "auto", antwort: true, az: o.az || 2, gliederung: "satz", ...(o.anw ? { anw: o.anw } : {}) } };
};
})();
