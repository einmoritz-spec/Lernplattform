const { fluegel, specht } = require("./_sth");
/* gebänderter Flügel: durchlaufende weiße Querbinden statt Streifen je Feder */
module.exports = (alt, kleid, X) => ({
  ...specht(alt),
  schwinge: fluegel(alt, u => u > .1 && u < .86 && Math.sin(u * 82) > .45 ? "#e4e0d6" : "#1c1d21"),
});
