const { fluegel, specht } = require("./_sth");
/* dunkler Flügel, nur feine helle Fleckenreihen auf den Schwingen */
module.exports = (alt, kleid, X) => ({
  ...specht(alt),
  schwinge: fluegel(alt, (u, v, g) => u > .45 && v < .6 && (g === "HS" || g === "AS" || g === "TF") && Math.sin(u * 52) > .5 ? "#d6d4cc" : "#1c1c20"),
});
