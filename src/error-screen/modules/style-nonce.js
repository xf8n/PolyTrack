export default (module, exports, require) => {
  module.exports = function (e) {
    var t = require.nc;
    t && e.setAttribute("nonce", t);
  };
};
