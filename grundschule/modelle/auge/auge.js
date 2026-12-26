/* 3D-Modell „Auge“: ganz und aufgeschnitten, zum Zerlegen. Betrachter: ../zerleg/zerleg.js, Herkunft und Änderungen: QUELLEN.md */
import { zerleg } from "../zerleg/zerleg.js";

/* w: Weg beim Auseinanderziehen in Blickrichtung, wie auf einer Schnur. Das Auge blickt nach links */
const teil = (t, a, f, sch, stoff, w, mehr = {}) => ({ t, a, f, sch, stoff, w, bogen: 0, ...mehr });
const TEILE = {
  hornhaut: teil("Hornhaut", "die", 0xcfe6f2, 0x6f94a8, "zahn", 330, { klar: .36 }),
  iris: teil("Regenbogenhaut", "die", 0xffffff, 0x1c3f60, "feucht", 255),
  ziliar: teil("Ziliarmuskel", "der", 0xa8483c, 0x47150f, "feucht", 190, { mit: ["faeden"], mitF: { faeden: 0xf0e6d8 } }),
  linse: teil("Linse", "die", 0xe4eef0, 0x8fa9b2, "zahn", 140, { klar: .62 }),
  glaskoerper: teil("Glaskörper", "der", 0xbfdcec, 0x7fa6bc, "zahn", 0, { klar: .3 }),
  netzhaut: teil("Netzhaut", "die", 0xffffff, 0x6e2a17, "matt", -165, { schmal: true }),
  aderhaut: teil("Aderhaut", "die", 0x8e2f2a, 0x35100d, "feucht", -325, { schmal: true }),
  lederhaut: teil("Lederhaut", "die", 0xf3eee6, 0xb79c8c, "zahn", -490, { schmal: true }),
  sehnerv: teil("Sehnerv", "der", 0xf3d98e, 0x8c6420, "matt", -640),
};
const satz = (art, mehr = {}) => Object.fromEntries(Object.entries(TEILE).map(([k, p]) => [art + "_" + k, { ...p, w: [-p.w, (art === "g" ? -.4 : -.55) * p.w, 0], hoch: [-.42 * p.w, -1.2 * p.w, 0], ...mehr[k], ...(p.mit ? { mit: p.mit.map(m => art + "_" + m), mitF: Object.fromEntries(Object.entries(p.mitF).map(([m, f]) => [art + "_" + m, f])) } : {}) }]));
const G = satz("g", { hornhaut: { klar: .22 }, linse: { zu: [0x04060a, .8] }, glaskoerper: { zu: [0x04060a, .9] } }), H = satz("h");
const PLAN = {
  titel: "Auge", dateien: [new URL("auge.bin", import.meta.url).href], teile: { ...H, ...G },
  ansichten: [{ k: "innen", t: "Aufgeschnitten", teile: Object.keys(H), az: -17, ho: 10, setzen: true }, { k: "ganz", t: "Ganz", teile: Object.keys(G), az: -48, ho: 6 }],
  info: `<p>Tippe ein Teil an, um es herauszunehmen oder wieder einzusetzen.</p><p>Das Loch in der Regenbogenhaut ist die Pupille. Durch sie fällt das Licht auf die Netzhaut. Der Ziliarmuskel hält die Linse an feinen Fäden und verändert ihre Form, damit wir nah und fern scharf sehen. Der helle Fleck in der Netzhaut ist der blinde Fleck, dort beginnt der Sehnerv.</p><p>Linkes Auge. Netzhaut und Aderhaut sind in Wirklichkeit viel dünner. Augenmuskeln, Lider und Adern fehlen, die Farben sind nachempfunden.</p>
    <p>Nach dem Auge aus dem <a href="https://humanatlas.io/3d-reference-library" target="_blank" rel="noopener">Human Reference Atlas</a>, HuBMAP, CC BY 4.0. Vereinfacht, aufgeschnitten und eingefärbt, Sehnerv ergänzt.</p>`,
};
export const auge = (feld, wahl) => zerleg(feld, PLAN, wahl);
