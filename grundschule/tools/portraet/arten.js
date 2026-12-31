/* Wie jede Art auf ihrem Bild in der Sammlung sitzt, steht, schwimmt oder fliegt. wahl(gruppe, id) → { wo, gier, neig, … } oder null (kein Bild)
   wo: ast, stamm, boden, wasser, flug · gier: 0 genau von der Seite, 90 von vorn · neig: Blick von oben · kd: Kopf drehen */
"use strict";
const zlib = require("zlib"), fs = require("fs"), path = require("path"), W = s => new Set(s.split(" "));
/* Säugetiere: Name des Modells → Name auf der Startseite, wo er abweicht (Gegenstück zu NAMEN in js/nah-saeuger3d.js) */
const NAMEN = { rotfuchs: "fuchs", "rotfuchs-winter": "fuchs-winter", "rotfuchs-jung": "fuchs-jung", feldhase: "hase", rothirsch: "hirsch", baummarder: "marder", fischotter: "otter", rehbock: "reh" };
/* Kleine Vögel, die lieber am Boden stehen, und große, die auf Ästen sitzen */
const BODEN = W("bachstelze gebirgsstelze schafstelze feldlerche ohrenlerche wiesenpieper strandpieper bergpieper steinschmaetzer schneeammer schneesperling wasseramsel dohle saatkraehe rabenkraehe nebelkraehe kolkrabe"), AST = W("eisvogel bienenfresser kuckuck hohltaube ringeltaube tuerkentaube sperber");
const kopf = d => { const b = zlib.gunzipSync(fs.readFileSync(d)); return JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0)).toString()); };
function wahl(g, id) {
  const art = id.split("-")[0];
  if (g === "tiere") return { gier: 28, ...{ eichhoernchen: { tat: "knabbern", gier: 22 }, feldhamster: { tat: ["maennchen", "aufrichten"], gier: 35 }, murmeltier: { tat: ["maennchen", "aufrichten"], gier: 35 }, schweinswal: { gier: 18 } }[art] };
  if (/-(wasser|flug)$/.test(id)) return null;
  const a = kopf(path.join(__dirname, "../../bilder/voegel/3d", id + ".v3d")), kl = a.wesen?.klettern;
  if (kl) return { wo: "stamm", kopf: kl, gier: -28 * kl, neig: 4 }; if (/^(mauersegler|alpensegler)$/.test(art)) return art === "alpensegler" ? { wo: "flug", gier: 25, neig: -38 } : { wo: "flug", gier: 25, neig: 58 }; /* Alpensegler von unten, sonst fehlt der weiße Bauch */
  if (a.bau === "schwimmer") return { wo: "wasser", gier: 24, neig: 6 }; if (a.bau === "eule") return { wo: "ast", gier: 56, neig: 3, kd: -.4 }; if (a.bau === "greif") return { wo: "ast", gier: 38, neig: 3 };
  if (art === "eisvogel") return { wo: "ast", gier: 14, neig: 4, fest: 1 }; /* langer flacher Kopf, wirkt schräg kugelig */
  if (a.gross) return { wo: AST.has(art) ? "ast" : "boden", gier: 26, neig: 5 }; return { wo: BODEN.has(art) ? "boden" : "ast", gier: 30, neig: 5 };
}
module.exports = { wahl, NAMEN };
