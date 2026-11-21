export default (module) => {
  "use strict";

  module.exports = function (e) {
    var t = [];
    return (
      (t.toString = function () {
        return this.map(function (t) {
          var n = "",
            i = void 0 !== t[5];
          return (
            t[4] && (n += "@supports (".concat(t[4], ") {")),
            t[2] && (n += "@media ".concat(t[2], " {")),
            i && (n += "@layer".concat(t[5].length > 0 ? " ".concat(t[5]) : "", " {")),
            (n += e(t)),
            i && (n += "}"),
            t[2] && (n += "}"),
            t[4] && (n += "}"),
            n
          );
        }).join("");
      }),
      (t.i = function (e, n, i, r, a) {
        "string" == typeof e && (e = [[null, e, void 0]]);
        var s = {};
        if (i)
          for (var o = 0; o < this.length; o++) {
            var l = this[o][0];
            null != l && (s[l] = !0);
          }
        for (var c = 0; c < e.length; c++) {
          var h = [].concat(e[c]);
          (i && s[h[0]]) ||
            (void 0 !== a &&
              (void 0 === h[5] ||
                (h[1] = "@layer".concat(h[5].length > 0 ? " ".concat(h[5]) : "", " {").concat(h[1], "}")),
              (h[5] = a)),
            n && (h[2] ? ((h[1] = "@media ".concat(h[2], " {").concat(h[1], "}")), (h[2] = n)) : (h[2] = n)),
            r &&
              (h[4]
                ? ((h[1] = "@supports (".concat(h[4], ") {").concat(h[1], "}")), (h[4] = r))
                : (h[4] = "".concat(r))),
            t.push(h));
        }
      }),
      t
    );
  };
};
