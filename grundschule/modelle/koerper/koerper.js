/* 3D-Modell „Mein Körper“: Organe und Skelett zum Herausnehmen. Betrachter: ../zerleg/zerleg.js, Herkunft der Formen: QUELLEN.md */
import { zerleg } from "../zerleg/zerleg.js";

const K = 0xeae0c8, KT = 0x6a4e34;
/* w: Weg beim Herausnehmen in mm [nach links aus Sicht der Person, hoch, vor] */
const organ = (t, a, f, sch, stoff, w) => ({ t, a, f, sch, stoff, w, wege: { beides: [w[0] * .8 + 830, w[1] * .8, w[2] + 60] } });   // „Zusammen“: neben das Skelett
const ORGANE = {
  gehirn: organ("Gehirn", "das", 0xdba79b, 0x6d2f2c, "feucht", [0, 170, 0]),
  luftroehre: organ("Luftröhre", "die", 0xe3cdb9, 0x8a4c40, "feucht", [0, 95, 40]),
  speiseroehre: organ("Speiseröhre", "die", 0xb8675c, 0x5a211d, "feucht", [75, 60, 0]),
  lunge_r: organ("Lunge", "die", 0xd98d88, 0x7a2f30, "matt", [-185, 35, 0]),
  lunge_l: organ("Lunge", "die", 0xd98d88, 0x7a2f30, "matt", [185, 35, 0]),
  herz: organ("Herz", "das", 0xa82a26, 0x3d0808, "feucht", [0, 0, 120]),
  leber: organ("Leber", "die", 0x7d2a1e, 0x2c0a07, "feucht", [-240, -30, 60]),
  galle: organ("Gallenblase", "die", 0x6d8a35, 0x26330f, "feucht", [-190, -115, 90]),
  magen: organ("Magen", "der", 0xd98c80, 0x6b2826, "feucht", [215, -15, 60]),
  niere_r: organ("Niere", "die", 0x8a2f26, 0x340c08, "feucht", [-215, -215, 0]),
  niere_l: organ("Niere", "die", 0x8a2f26, 0x340c08, "feucht", [215, -215, 0]),
  duenndarm: organ("Dünndarm", "der", 0xe39c94, 0x7a2f30, "feucht", [0, -30, 90]),
  dickdarm: organ("Dickdarm", "der", 0xc98579, 0x602823, "feucht", [0, -330, 0]),
  blase: organ("Blase", "die", 0xe3b77e, 0x7c4a22, "feucht", [185, -110, 0]),
};
const knochen = (t, a, w, mehr = {}) => ({ t, a, f: K, sch: KT, stoff: "knochen", w, ...mehr });
const paar = (id, t, a, [x, y, z], pl = a === "die" && /knochen$/.test(t)) => ({ [id + "_r"]: knochen(t, a, [-x, y, z], { pl }), [id + "_l"]: knochen(t, a, [x, y, z], { pl }) });
const KNOCHEN = {
  schaedel: knochen("Schädel", "der", [0, 130, 0], { mit: ["zaehne_o"] }), unterkiefer: knochen("Unterkiefer", "der", [0, 45, 60], { mit: ["zaehne_u"] }),
  wirbel: knochen("Wirbelsäule", "die", [0, 0, -120]), rippen: knochen("Rippen", "die", [-540, 60, 60], { bogen: 2.5, pl: true }), becken: knochen("Becken", "das", [0, -40, 40]),
  ...paar("schluessel", "Schlüsselbein", "das", [50, 45, 70]), ...paar("schulter", "Schulterblatt", "das", [70, 20, -60]), ...paar("oberarm", "Oberarmknochen", "der", [110, 0, 0]),
  ...paar("elle", "Elle", "die", [130, -50, 0]), ...paar("speiche", "Speiche", "die", [190, -50, 0]), ...paar("hand", "Handknochen", "die", [160, -120, 0]),
  ...paar("oberschenkel", "Oberschenkelknochen", "der", [60, -90, 0]), ...paar("knie", "Kniescheibe", "die", [55, -130, 80]), ...paar("schien", "Schienbein", "das", [55, -170, 0]),
  ...paar("waden", "Wadenbein", "das", [120, -170, 0]), ...paar("fuss", "Fußknochen", "die", [70, -240, 0]),
};
const o = Object.keys(ORGANE), k = Object.keys(KNOCHEN), rumpf = ["schaedel", "unterkiefer", "wirbel", "rippen", "becken", "schluessel_l", "schluessel_r", "schulter_l", "schulter_r"];
const PLAN = {
  titel: "Mein Körper", dateien: ["organe.bin", "skelett.bin"].map(d => new URL(d, import.meta.url).href), teile: { ...ORGANE, ...KNOCHEN },
  ansichten: [
    { k: "organe", t: "Organe", teile: o, geist: rumpf, setzen: true },
    { k: "skelett", t: "Skelett", teile: k },
    { k: "beides", t: "Zusammen", teile: [...k, ...o] },
  ],
  info: `<p>Tippe ein Teil an, um es herauszunehmen oder wieder einzusetzen.</p><p>Vorbild ist der Körper eines erwachsenen Mannes. Die Farben sind nachempfunden. Haut, Muskeln, Adern und Geschlechtsorgane fehlen.</p>
    <p>Skelett, Gehirn, Magen und Speiseröhre: <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, CC BY 4.0. Übrige Organe: <a href="https://humanatlas.io/3d-reference-library" target="_blank" rel="noopener">Human Reference Atlas</a>, HuBMAP, CC BY 4.0. Vereinfacht, eingepasst und eingefärbt.</p>`,
};
export const koerper = (feld, wahl) => zerleg(feld, PLAN, wahl);
