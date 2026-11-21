export default (module) => {
  module.exports = function (e) {
    var t = [];
    return (
      (t.toString = function () {
        return this.map(function (t) {
          var n = "",
            r = void 0 !== t[5];
          return (
            t[4] && (n += "@supports (".concat(t[4], ") {")),
            t[2] && (n += "@media ".concat(t[2], " {")),
            r && (n += "@layer".concat(t[5].length > 0 ? " ".concat(t[5]) : "", " {")),
            (n += e(t)),
            r && (n += "}"),
            t[2] && (n += "}"),
            t[4] && (n += "}"),
            n
          );
        }).join("");
      }),
      (t.i = function (e, n, r, o, a) {
        "string" == typeof e && (e = [[null, e, void 0]]);
        var c = {};
        if (r)
          for (var i = 0; i < this.length; i++) {
            var s = this[i][0];
            null != s && (c[s] = !0);
          }
        for (var l = 0; l < e.length; l++) {
          var d = [].concat(e[l]);
          (r && c[d[0]]) ||
            (void 0 !== a &&
              (void 0 === d[5] ||
                (d[1] = "@layer".concat(d[5].length > 0 ? " ".concat(d[5]) : "", " {").concat(d[1], "}")),
              (d[5] = a)),
            n && (d[2] ? ((d[1] = "@media ".concat(d[2], " {").concat(d[1], "}")), (d[2] = n)) : (d[2] = n)),
            o &&
              (d[4]
                ? ((d[1] = "@supports (".concat(d[4], ") {").concat(d[1], "}")), (d[4] = o))
                : (d[4] = "".concat(o))),
            t.push(d));
        }
      }),
      t
    );
  };
};
