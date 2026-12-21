// Mischen (gemeinsam/zusammen.js) ohne Browser prüfen: node tools/test/zusammen_test.js
const fs = require("fs"), path = require("path"), assert = require("assert");
global.Storage = class { getItem() { return null; } setItem() { } removeItem() { } };
global.localStorage = new Storage(); global.window = global; global.addEventListener = () => { }; global.document = {}; 
eval(fs.readFileSync(path.join(__dirname, "../../../gemeinsam/zusammen.js"), "utf8"));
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
  "kein JSON": () => assert.equal(t("gsp.x", "a", "b", "c", { vor: "fern" }), "b"),
};
let schlecht = 0; for (const [n, f] of Object.entries(faelle)) try { f(); console.log("ok  ", n); } catch (e) { schlecht++; console.log("FEHLER", n, e.message); }
process.exit(schlecht ? 1 : 0);
