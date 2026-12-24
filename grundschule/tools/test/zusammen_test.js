// Mischen (gemeinsam/zusammen.js) ohne Browser prüfen: node tools/test/zusammen_test.js
const fs = require("fs"), path = require("path"), assert = require("assert");
global.Storage = class { getItem() { return null; } setItem() { } removeItem() { } };
global.localStorage = new Storage(); global.window = global; global.addEventListener = () => { }; global.document = {}; 
eval(fs.readFileSync(path.join(__dirname, "../../../gemeinsam/zusammen.js"), "utf8"));
global.location = { hash: "", href: "http://x/", pathname: "/", search: "" }; global.sessionStorage = new Storage();
global.Papierkorb = { eintragFassung: (art, e) => ({ id: art + "-" + e.id, art, e }) };
eval(fs.readFileSync(path.join(__dirname, "../../../gemeinsam/sync.js"), "utf8"));
const S = window.LernplattformSync, h = v => { const t = typeof v === "string" ? "s" + v : JSON.stringify(v); return t === undefined ? t : S.hash(t); };
const { mischen: m, mischenText: t } = window.Zusammen, P = "gsp.planungen";
const mt = (k, l, f, b, o) => JSON.parse(t(k, JSON.stringify(l), JSON.stringify(f), b && JSON.stringify(b), o));
const s = (id, x = {}) => ({ id, titel: id, geaendert: 1, ...x });
const faelle = {
  "verschiedene Stunden geändert": () => assert.deepEqual(mt(P, [s("a", { titel: "A2", geaendert: 2 }), s("b")], [s("a"), s("b", { titel: "B2", geaendert: 3 })], [s("a"), s("b")]).map(x => x.titel), ["A2", "B2"]),
  "beide legen neue an": () => assert.deepEqual(mt(P, [s("a"), s("x")], [s("a"), s("y")], [s("a")]).map(x => x.id).sort(), ["a", "x", "y"]),
  "löschen bleibt gelöscht": () => assert.deepEqual(mt(P, [s("b")], [s("a"), s("b"), s("c")], [s("a"), s("b")]).map(x => x.id), ["b", "c"]),
  "gelöscht gegen geändert: behalten": () => assert.deepEqual(mt(P, [s("b"), s("n")], [s("a", { titel: "neu" }), s("b")], [s("a"), s("b")]).map(x => x.id).sort(), ["a", "b", "n"]),
  "dieselbe Stunde: neuere gilt, ältere gemeldet": () => { const v = []; const e = mt(P, [s("a", { titel: "alt", geaendert: 5 })], [s("a", { titel: "neu", geaendert: 9 })], [s("a")], { verlierer: (a, x) => v.push(a, x.titel) }); assert.equal(e[0].titel, "neu"); assert.deepEqual(v, ["stunde", "alt"]); },
  "ohne gemeinsamen Stand: vereinigen": () => assert.equal(mt(P, [s("a")], [s("b")], undefined, { vor: "fern" }).length, 2),
  "Einheit: Stundenliste beider Seiten": () => assert.deepEqual(mt("gsp.einheiten", [s("e", { stunden: ["1", "2"], geaendert: 4 })], [s("e", { stunden: ["1", "3"], geaendert: 5 })], [s("e", { stunden: ["1"] })])[0].stunden.sort(), ["1", "2", "3"]),
  "Klasse: Kind hier, Einstellung dort": () => { const k = (kinder, laut) => ({ aktiv: "k", klassen: [{ id: "k", kinder, einst: { laut } }] }); assert.deepEqual(mt("gsp.klassenwerkzeuge", k([{ id: 1 }, { id: 2 }], 1), k([{ id: 1 }], 7), k([{ id: 1 }], 1)), k([{ id: 1 }, { id: 2 }], 7)); },
  "Stundenplan-Zeile nie als Menge": () => assert.deepEqual(m({ plan: ["mathe", "deutsch"] }, { plan: ["mathe", "kunst"] }, { plan: ["mathe", "sport"] }, {}).plan, ["mathe", "deutsch"]),
  "Umsortieren dort, Neues hier": () => assert.deepEqual(m([{ id: 1 }, { id: 2 }, { id: 3 }], [{ id: 2 }, { id: 1 }], [{ id: 1 }, { id: 2 }]).map(x => x.id), [2, 3, 1]),
  "leere Sicherungs-Zettel: fehlender Eintrag löscht nicht": () => { const F = "ls:lernplattform:zettelFest", x = "[{\"id\":\"z\"}]"; assert.equal(S.abgleichen({ [F]: x }, {}, { [F]: h(x) }, "lokal")[F], x); },
  "alte Sicherung laden bei Sync: nichts Neueres geht verloren": () => {
    const B1 = "db:gsp-arbeitsblatt\u0001blaetter\u0001", P1 = "ls:gsp.planungen", blatt = (id, text, g) => ({ id, name: id, text, geaendert: g });
    const bau = (blaetter, stunden) => ({ [P1]: JSON.stringify(stunden), ...Object.fromEntries(blaetter.map(x => [B1 + JSON.stringify(x.id), x])) });
    const namen = e => Object.keys(e).filter(k => k.startsWith(B1)).map(k => e[k].id + ":" + e[k].text).sort();
    const korb = e => Object.keys(e).filter(k => k.includes("gsp-papierkorb")).map(k => e[k].id).sort();
    // gemeinsamer Stand aller Geräte: neuer als die Sicherung; Gerät A hat noch etwas Ungesendetes
    const alt = bau([blatt("alt", "v1", 1)], [s("s1", { titel: "s1 v1" })]);
    const jetzt = bau([blatt("alt", "v2", 5), blatt("neu", "n", 6)], [s("s1", { titel: "s1 v2", geaendert: 5 }), s("neu", { geaendert: 6 })]);
    const hierA = { ...jetzt, [B1 + '"nurA"']: blatt("nurA", "a", 7) };
    const basis = Object.fromEntries(Object.entries(jetzt).map(([k, v]) => [k, h(v)]));
    const pruefe = e => { assert.deepEqual(namen(e), ["alt:v2", "neu:n", "nurA:a"]); assert.deepEqual(JSON.parse(e[P1]).map(x => x.titel).sort(), ["neu", "s1 v2"]); };
    // vorher: Sicherung ersetzt, gemeinsamer Stand bleibt → Neueres gilt als „hier gelöscht“ und verschwindet überall
    assert.equal(namen(S.abgleichen(alt, jetzt, basis, "lokal")).join(), "alt:v1");
    // Gerät A: laden, Stand davor dazumischen, dann wie beim Beitritt mit dem Server abgleichen, danach Gerät B
    const a1 = S.abgleichen(alt, hierA, {}, "fern"); pruefe(a1); assert.equal(korb(a1).length, 2);
    const server = S.abgleichen(a1, jetzt, {}, "fern"); pruefe(server);
    const b = S.abgleichen(jetzt, server, basis, "lokal"); pruefe(b); assert.equal(korb(b).length, 2);
    // in der Sicherung noch vorhanden, inzwischen gelöscht: kommt zurück
    assert.deepEqual(namen(S.abgleichen(alt, {}, {}, "fern")), ["alt:v1"]);
  },
  "kein JSON": () => assert.equal(t("gsp.x", "a", "b", "c", { vor: "fern" }), "b"),
};
let schlecht = 0; for (const [n, f] of Object.entries(faelle)) try { f(); console.log("ok  ", n); } catch (e) { schlecht++; console.log("FEHLER", n, e.message); }
process.exit(schlecht ? 1 : 0);
