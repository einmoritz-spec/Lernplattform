const { specht, gruenFluegel } = require("./_sth");
module.exports = (alt, kleid, X) => ({ ...specht(alt), schwinge: gruenFluegel(alt, X) });
