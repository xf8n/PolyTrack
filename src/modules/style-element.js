export default (module) => {
  "use strict";

  module.exports = function (e) {
    var t = document.createElement("style");
    return (e.setAttributes(t, e.attributes), e.insert(t, e.options), t);
  };
};
