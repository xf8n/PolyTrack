export default (module) => {
  "use strict";

  module.exports = function (e) {
    if ("undefined" == typeof document)
      return {
        update: function () {},
        remove: function () {},
      };
    var t = e.insertStyleElement(e);
    return {
      update: function (n) {
        !(function (e, t, n) {
          var i = "";
          (n.supports && (i += "@supports (".concat(n.supports, ") {")),
            n.media && (i += "@media ".concat(n.media, " {")));
          var r = void 0 !== n.layer;
          (r && (i += "@layer".concat(n.layer.length > 0 ? " ".concat(n.layer) : "", " {")),
            (i += n.css),
            r && (i += "}"),
            n.media && (i += "}"),
            n.supports && (i += "}"));
          var a = n.sourceMap;
          (a &&
            "undefined" != typeof btoa &&
            (i += "\n/*# sourceMappingURL=data:application/json;base64,".concat(
              btoa(unescape(encodeURIComponent(JSON.stringify(a)))),
              " */",
            )),
            t.styleTagTransform(i, e, t.options));
        })(t, e, n);
      },
      remove: function () {
        !(function (e) {
          if (null === e.parentNode) return !1;
          e.parentNode.removeChild(e);
        })(t);
      },
    };
  };
};
