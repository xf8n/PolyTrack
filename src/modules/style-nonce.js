export default (module, exports, require) => {
  "use strict";

  module.exports = function (e) {
    var t = require.nc;
    t && e.setAttribute("nonce", t);
  };
};
